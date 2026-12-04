import { readFileSync, writeFileSync } from "node:fs";

const [sourcePath, fixturePath, outputPath] = process.argv.slice(2);
const source = JSON.parse(readFileSync(sourcePath, "utf8"));
const fixture = JSON.parse(readFileSync(fixturePath, "utf8"));
if (source.info.version !== fixture.version) throw new Error("Stripe version mismatch");

const nodes = [];
const memo = new WeakMap();
const byValue = new Map();

function project(schema, depth) {
  if (!schema || depth < 1) return [];
  if (schema.$ref) return project(source.components.schemas[schema.$ref.split("/").at(-1)], depth);
  const variants = schema.anyOf ?? schema.oneOf ?? schema.allOf;
  if (variants) return [...new Set(variants.flatMap(variant => project(variant, depth)))];
  if (schema.items) return project(schema.items, depth);

  const cache = memo.get(schema) ?? new Map();
  memo.set(schema, cache);
  if (cache.has(depth)) return cache.get(depth);
  const expandable = schema["x-expandableFields"] ?? [];
  const fields = {};
  for (const [field, definition] of Object.entries(schema.properties ?? {})) {
    const children = [...new Set((definition["x-expansionResources"]?.oneOf ?? [definition])
      .flatMap(variant => project(variant, depth - 1)))];
    if (children.length) fields[field] = children;
  }
  const node = { ...(expandable.length ? { expandable } : {}), ...(Object.keys(fields).length ? { fields } : {}) };
  const key = JSON.stringify(node);
  if (key !== "{}" && !byValue.has(key)) byValue.set(key, nodes.push(node) - 1);
  const result = byValue.has(key) ? [byValue.get(key)] : [];
  cache.set(depth, result);
  return result;
}

const responses = {};
for (const [operation, request] of Object.entries(fixture.operations)) {
  if (!request.query?.properties.expand && !request.form?.properties.expand) continue;
  const [method, path] = operation.split(" ");
  const response = source.paths[path][method.toLowerCase()].responses["200"].content["application/json"].schema;
  responses[operation] = project(response, 4);
}

const result = "{\n  \"responses\": " + JSON.stringify(responses, null, 4).replace(/\n/g, "\n  ")
  + ",\n  \"nodes\": [\n" + nodes.map(node => "    " + JSON.stringify(node)).join(",\n") + "\n  ]\n}\n";
writeFileSync(outputPath, result);
console.log(Object.keys(responses).length + " operations, " + nodes.length + " nodes, " + result.length + " bytes");
