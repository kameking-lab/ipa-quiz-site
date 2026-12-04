# Stripe request schemas for 2026-09-30.endive

`stripe-endive-requests.json` contains the path, query, and form schemas for the 30 operations called by the two Stripe adapters in `lib/billing`. The extraction retains parameter names, nesting, required fields, types, and enum values from Stripe’s [pinned OpenAPI spec](https://github.com/stripe/openapi/blob/bcfd59f49dcac84a84d63d304c62793dff6e5916/openapi/spec3.json). The upstream license is in [stripe-openapi-LICENSE.txt](stripe-openapi-LICENSE.txt).

Stripe’s [Node SDK](https://github.com/stripe/stripe-node/blob/master/src/StripeResource.ts) serializes v1 DELETE parameters in the query, including operations the spec models with a form. The validator checks those parameters against the form schema. Checkout’s documented mode and line-item constraints supplement the structural schema. [Checkout Sessions API reference](https://docs.stripe.com/api/checkout/sessions/create)

The validator enforces the [page size range](https://docs.stripe.com/api/pagination) and checks [response expansion paths](https://docs.stripe.com/api/expanding_objects) using `stripe-endive-expansions.json`. That fixture projects the pinned response schemas to expandable fields and their parent paths up to four levels. Regenerate it from the same downloaded `spec3.json` and request fixture.

```sh
node __tests__/billing/fixtures/extract-stripe-expansions.mjs spec3.json __tests__/billing/fixtures/stripe-endive-requests.json __tests__/billing/fixtures/stripe-endive-expansions.json
```

When adding a request, extract its operation from `paths`, preserve its request schemas, and exercise the adapter through the request contract test. For an API version change, update the fixture and test the adapters against the new revision before changing their version headers.
