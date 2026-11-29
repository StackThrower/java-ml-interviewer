# Core Java and OOP: equals and hashCode

## The contract
`equals` must be reflexive, symmetric, transitive, consistent, and return false for `null`. If `a.equals(b)` is true, then `a.hashCode() == b.hashCode()` must also be true. The reverse is not required: two unequal objects may share a hash code (a collision). Overriding `equals` without `hashCode` breaks every hash-based collection.

## Why HashMap and HashSet break
Hash collections first pick a bucket using `hashCode`, then compare candidates with `equals`. If equal objects have different hash codes, a lookup goes to the wrong bucket and `contains` returns false even though an "equal" element is present. If a field used in `hashCode` is mutated after the object is inserted, the element is stranded in the old bucket: it cannot be found or removed, which also leaks memory.

## Writing a correct implementation
Use the same significant fields in both methods. Compare with `Objects.equals` for nullable fields and `Double.compare` for doubles. Combine fields with `Objects.hash(...)` or a manual `31 * h + field` loop. Decide between `getClass() != o.getClass()` (strict, safe with subclasses) and `instanceof` (allows subclass equality but can break symmetry if a subclass adds state). Records generate both methods from their components automatically.

## Interview questions
- What happens if you override `equals` but not `hashCode`?
- Why should key fields be immutable?
- Is `instanceof` or `getClass()` better in `equals`?

## What a strong answer includes
The full contract, the bucket-then-equals lookup explanation, the mutation pitfall, and a mention of records or IDE/Lombok generation. A red flag is believing equal hash codes imply equal objects.
