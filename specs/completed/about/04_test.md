# Test: About Page

## Test cases

### Case 1: Returns HTML with title
- **Input:** `aboutPage()`
- **Expected:** The string contains `<h1>About</h1>`
- **Type:** unit
- **File:** `tests/pages/about.test.ts`

### Case 2: Includes link to Home
- **Input:** `aboutPage()`
- **Expected:** The string contains `href="#/"`
- **Type:** unit

### Case 3: Correct CSS structure
- **Input:** `aboutPage()`
- **Expected:** The root HTML is a `<section class="page">`
- **Type:** unit

## Edge cases
None — it is a pure function with no inputs.

## Results

| Case | Status | Date |
|------|--------|------|
| Case 1 | pass | 2026-03-21 |
| Case 2 | pass | 2026-03-21 |
| Case 3 | pass | 2026-03-21 |
