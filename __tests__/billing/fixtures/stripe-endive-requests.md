# Stripe request schemas for 2026-09-30.endive

`stripe-endive-requests.json` contains the path, query, and form schemas for the 30 operations called by the two Stripe adapters in `lib/billing`. The extraction retains parameter names, nesting, required fields, types, and enum values from Stripe’s [pinned OpenAPI spec](https://github.com/stripe/openapi/blob/bcfd59f49dcac84a84d63d304c62793dff6e5916/openapi/spec3.json). The upstream license is in [stripe-openapi-LICENSE.txt](stripe-openapi-LICENSE.txt).

Stripe’s [Node SDK](https://github.com/stripe/stripe-node/blob/master/src/StripeResource.ts) serializes v1 DELETE parameters in the query, including operations the spec models with a form. The validator checks those parameters against the form schema. Checkout’s documented mode and line-item constraints supplement the structural schema. [Checkout Sessions API reference](https://docs.stripe.com/api/checkout/sessions/create)

When adding a request, extract its operation from `paths`, preserve its request schemas, and exercise the adapter through the request contract test. For an API version change, update the fixture and test the adapters against the new revision before changing their version headers.
