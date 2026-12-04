import { expect } from "vitest";
import stripeSpec from "./fixtures/stripe-endive-requests.json";
import stripeExpansions from "./fixtures/stripe-endive-expansions.json";

type Schema = {
  type?: string;
  properties?: Record<string, Schema>; required?: string[]; additionalProperties?: Schema | false;
  items?: Schema; anyOf?: Schema[]; enum?: (string | number | boolean)[]; maxLength?: number;
};
type Operation = { path?: Record<string, Schema>; query?: Schema; form?: Schema };
type Value = string | Fields;
type Fields = Map<string, Value>;
type ExpansionNode = { expandable?: string[]; fields?: Partial<Record<string, number[]>> };
const expansionNodes: ExpansionNode[] = stripeExpansions.nodes;
const expansionRoots: Record<string, number[]> = stripeExpansions.responses;
const object: Schema = { type: "object", properties: {} };
const routes = Object.entries(stripeSpec.operations as unknown as Record<string, Operation>).map(([operation, schema]) => {
  const [method, path] = operation.split(" ");
  return { operation, method, pattern: new RegExp(`^${path.replace(/\{([^}]+)\}/g, "(?<$1>[^/]+)")}$`), schema };
});
export const stripeOperations = routes.map(route => route.operation);

function invalid(at: string, message: string): never { throw new Error(`${at}: ${message}`); }

function unpack(params: URLSearchParams): Fields {
  const fields: Fields = new Map();
  for (const [key, value] of params) {
    if (!/^[^\[\]]+(?:\[[^\[\]]*\])*$/.test(key)) invalid(key, "invalid parameter name");
    const parts = key.split("[").map(part => part.replace(/\]$/, ""));
    let target = fields;
    for (const part of parts.slice(0, -1)) {
      const nested = target.get(part) ?? new Map<string, Value>();
      if (typeof nested === "string" || !part) invalid(key, "conflicting parameter structure");
      target.set(part, nested);
      target = nested;
    }
    const leaf = parts.at(-1)! || String(target.size); // Stripe accepts repeated scalar keys such as expand[].
    if (target.has(leaf)) invalid(key, "duplicate parameter");
    target.set(leaf, value);
  }
  return fields;
}

function validate(value: Value, schema: Schema, at: string): void {
  if (schema.anyOf) {
    if (schema.anyOf.some(option => {
      try { validate(value, option, at); return true; } catch { return false; }
    })) return;
    invalid(at, "does not match any allowed type or value");
  }
  if (schema.type === "object" || schema.type === "array") {
    if (typeof value === "string") invalid(at, `expected ${schema.type}`);
    if (schema.type === "array") {
      for (let index = 0; index < value.size; index++) {
        const item = value.get(String(index));
        if (item === undefined) invalid(at, "invalid array index");
        validate(item, schema.items!, `${at}[${index}]`);
      }
    } else {
      for (const [key, field] of value) {
        const child = Object.hasOwn(schema.properties ?? {}, key) ? schema.properties![key] : schema.additionalProperties;
        if (!child) invalid(`${at}.${key}`, "unknown parameter");
        validate(field, child, `${at}.${key}`);
      }
      for (const key of schema.required ?? []) if (!value.has(key)) invalid(`${at}.${key}`, "required parameter");
    }
    return;
  }
  if (typeof value !== "string") invalid(at, `expected ${schema.type}`);
  let decoded: string | number | boolean = value;
  if (schema.type === "integer" || schema.type === "number") {
    const valid = schema.type === "integer" ? /^-?\d+$/.test(value) && Number.isSafeInteger(Number(value))
      : /^-?\d+(?:\.\d+)?$/.test(value) && Number.isFinite(Number(value));
    if (!valid) invalid(at, `expected ${schema.type}`);
    decoded = Number(value);
  }
  if (schema.type === "boolean") {
    if (value !== "true" && value !== "false") invalid(at, "expected boolean");
    decoded = value === "true";
  }
  if (schema.enum && !schema.enum.includes(decoded)) invalid(at, "invalid enum value");
  if (schema.maxLength !== undefined && [...value].length > schema.maxLength) invalid(at, "string too long");
}

function checkoutConstraints(form: Fields, at: string) {
  // Conditions documented by Stripe that are absent from the OpenAPI schema.
  // https://docs.stripe.com/api/checkout/sessions/create
  const mode = form.get("mode");
  const uiMode = form.get("ui_mode") ?? "hosted_page";
  const lines = form.get("line_items") as Fields | undefined;
  if ((mode === "payment" || mode === "subscription") && !lines?.size) invalid(at, "line_items required");
  for (const item of lines?.values() ?? []) {
    const line = item as Fields;
    if (line.has("price") === line.has("price_data")) invalid(at, "line item needs exactly one of price and price_data");
  }
  if ((form.has("subscription_data") && mode !== "subscription") || (form.has("payment_intent_data") && mode !== "payment"))
    invalid(at, "parameters incompatible with Checkout mode");
  if (form.has("customer_creation") && mode === "subscription") invalid(at, "customer_creation incompatible with Checkout mode");
  if (form.has("success_url") && uiMode !== "hosted_page") invalid(at, "success_url incompatible with Checkout UI mode");
  if (form.has("cancel_url") && uiMode !== "hosted_page") invalid(at, "cancel_url incompatible with Checkout UI mode");
  const trial = form.get("subscription_data") as Fields | undefined;
  if (trial?.has("trial_period_days") && trial.has("trial_end")) invalid(at, "trial_period_days and trial_end are mutually exclusive");
}

function expandable(nodes: number[], [field, ...rest]: string[]): boolean {
  return nodes.some(index => {
    const node = expansionNodes[index];
    if (rest.length === 0) return node.expandable?.includes(field);
    if (!node.fields || !Object.hasOwn(node.fields, field)) return false;
    return expandable(node.fields[field] ?? [], rest);
  });
}

function validateExpansion(params: Fields, operation: string) {
  const expansions = params.get("expand");
  if (!(expansions instanceof Map)) return;
  for (const value of expansions.values()) {
    const path = (value as string).split(".");
    if (path.length > 4 || !expandable(expansionRoots[operation] ?? [], path))
      invalid(operation, `response field is not expandable: ${value}`);
  }
}

export function validateStripeRequest(input: string | URL | Request, init?: RequestInit) {
  const url = new URL(String(input));
  const headers = new Headers(init?.headers);
  const request = `${init?.method ?? "GET"} ${url.pathname}`;
  if (url.origin !== "https://api.stripe.com") invalid(request, "unexpected API origin");
  if (headers.get("Stripe-Version") !== stripeSpec.version) invalid(request, "Stripe-Version differs from the pinned schema");
  for (const { operation, method, pattern, schema } of routes) {
    if (method !== (init?.method ?? "GET")) continue;
    const match = pattern.exec(url.pathname);
    if (!match) continue;
    for (const [key, value] of Object.entries(match.groups ?? {})) validate(decodeURIComponent(value), schema.path![key], `${operation} ${key}`);
    // Stripe's official clients send v1 DELETE parameters in the query even
    // when the OpenAPI operation describes them as a form request body.
    const query = schema.query ?? (method === "DELETE" ? schema.form : undefined);
    const queryParams = unpack(url.searchParams);
    validate(queryParams, query ?? object, `${operation} query`);
    const limit = queryParams.get("limit");
    if (typeof limit === "string" && (Number(limit) < 1 || Number(limit) > 100))
      invalid(operation, "limit must be between 1 and 100");
    if (queryParams.has("starting_after") && queryParams.has("ending_before"))
      invalid(operation, "starting_after and ending_before are mutually exclusive");
    if (init?.body !== undefined) {
      if (!(init.body instanceof URLSearchParams) || headers.get("Content-Type") !== "application/x-www-form-urlencoded")
        invalid(operation, "expected URL-encoded form");
    }
    const form = unpack((init?.body as URLSearchParams | undefined) ?? new URLSearchParams());
    validate(form, (method === "DELETE" ? undefined : schema.form) ?? object, `${operation} form`);
    validateExpansion(queryParams, operation);
    validateExpansion(form, operation);
    if (operation === "POST /v1/checkout/sessions") checkoutConstraints(form, operation);
    return operation;
  }
  invalid(request, "operation absent from the Stripe request fixture");
}

/** Validate before dispatching to the mock, including overrides that return early. */
export function checkedStripeFetch(respond: typeof fetch): typeof fetch {
  return (input, init) => {
    // Record a failure even when the adapter intentionally catches a request error.
    expect.soft(() => validateStripeRequest(input, init)).not.toThrow();
    return respond(input, init);
  };
}
