# Web Backends: FastAPI and Django — Pydantic v2 models and validation

## Models
```python
class OrderIn(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    sku: str = Field(min_length=3, max_length=32)
    quantity: int = Field(gt=0, le=1000)
    email: EmailStr
    notes: str | None = None
```
Pydantic v2's core is written in Rust (`pydantic-core`), making it several times faster than v1. Parse with `OrderIn.model_validate(data)` or `model_validate_json(raw)` (faster, skips the dict step). Serialize with `model_dump()` / `model_dump_json()`, using `exclude_none`, `by_alias` and `include`/`exclude`.

## Coercion vs strict mode
By default Pydantic coerces compatible input (`"5"` becomes `5` for an `int` field). `strict=True` (per field or model) rejects such conversions, which is useful for APIs where type confusion should be an error.

## Validators
- `@field_validator("sku")` for one field (mode `before` runs on raw input, `after` on the parsed value).
- `@model_validator(mode="after")` for cross-field rules (end date after start date).
- `Annotated[str, AfterValidator(fn)]` for reusable validated types.
- `@computed_field` for derived values included in serialization.

## Other features
Aliases (`Field(alias="userId")`, `alias_generator=to_camel`), discriminated unions (`Field(discriminator="type")`) for polymorphic payloads, `TypeAdapter` to validate non-model types like `list[OrderIn]`, `from_attributes=True` to build models from ORM objects, and JSON Schema generation (used by FastAPI's OpenAPI docs and LLM structured outputs).

## v1 to v2 migration
`dict()` → `model_dump()`, `parse_obj` → `model_validate`, `@validator` → `@field_validator`, `Config` class → `model_config`, `orm_mode` → `from_attributes`.

## Interview questions
- How would you validate that `end_date > start_date`?
- Strict vs lax mode?
- What are discriminated unions for?
