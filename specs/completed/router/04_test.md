# Test: SPA Router

## Test cases

### Case 1: Resolves registered route
- **Input:** Hash changes to `#/about`
- **Expected:** The container shows the HTML from aboutPage()
- **Type:** integration
- **File:** `tests/router.test.ts`

### Case 2: Shows 404 for unregistered route
- **Input:** Hash changes to `#/nonexistent`
- **Expected:** The container shows "404"
- **Type:** integration

### Case 3: Resolves initial route without hash
- **Input:** Page loads without hash in the URL
- **Expected:** Resolves to `/` and shows homePage()
- **Type:** integration

### Case 4: Programmatic navigation
- **Input:** `router.navigate('/about')`
- **Expected:** `window.location.hash` changes to `#/about`
- **Type:** unit

### Case 5: Error if container does not exist
- **Input:** `new Router('nonexistent')`
- **Expected:** Throws Error with message "Container #nonexistent not found"
- **Type:** unit

## Edge cases
- Empty hash (`#`) should resolve to `/`
- Multiple rapid hash changes should resolve correctly

## Results

| Case | Status | Date |
|------|--------|------|
| Case 1 | pass | 2026-03-21 |
| Case 2 | pass | 2026-03-21 |
| Case 3 | pass | 2026-03-21 |
| Case 4 | pass | 2026-03-21 |
| Case 5 | pass | 2026-03-21 |
