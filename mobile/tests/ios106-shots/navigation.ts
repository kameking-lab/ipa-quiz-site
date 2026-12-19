export * from "../../src/shims/navigation";

export function notFound(): never {
  throw new Error("Missing exam in the screenshot catalog");
}
