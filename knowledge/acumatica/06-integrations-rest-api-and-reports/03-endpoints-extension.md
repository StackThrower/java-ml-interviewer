# Integrations, REST API and Reports: Web service endpoints and extending them

## Endpoints
The Web Service Endpoints screen defines endpoints: entities, their fields, linked and detail entities, actions and their parameters, all mapped to screen objects. System endpoints (like `Default`) are versioned and shouldn't be modified directly.

## Extending an endpoint
To expose custom fields, custom screens or extra actions, create an endpoint that extends a system endpoint (for example, `CompanyExt` version `24.200.001` extending `Default/24.200.001`). Add fields to existing entities, add new entities mapped to custom screens, and add actions. Clients then call `/entity/CompanyExt/24.200.001/...`. Include the extended endpoint in the customization project so it deploys with the code.

## Mapping new entities
For custom screens, map entity fields to the screen's views and fields (top-level, details collections) and test with GET, PUT and actions. Key fields determine how PUT finds existing records.

## Versioning strategy
When upgrading Acumatica, new system endpoint versions appear; existing versions keep working for compatibility for several releases. Move integrations to newer versions deliberately, re-extending your endpoint on top of the new base.

## Generic custom fields vs endpoint extension
`$custom` works without endpoint changes but is less discoverable and less typed. Endpoint extension gives a proper contract, documented in the endpoint's OpenAPI (Swagger) description, which client generators can use.

## OpenAPI
Each endpoint provides a Swagger/OpenAPI description, useful for generating clients and documentation.

## Interview questions
- How do you expose a custom screen through REST?
- Why extend an endpoint instead of modifying `Default`?
- What happens to your integration when Acumatica releases a new endpoint version?
