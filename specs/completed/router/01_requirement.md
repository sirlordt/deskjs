# Feature: SPA Router

## Status
- [x] Requirement complete
- [x] Design complete
- [x] Implementation complete
- [x] Tests passing

## Description
The user needs to navigate between pages without reloading the browser. Navigation must work via hash URLs (`#/route`) to avoid dependency on a backend server.

## Acceptance criteria

- [x] Navigate between registered routes without page reload
- [x] Update the `#app` container content when the route changes
- [x] Show a 404 page if the route is not registered
- [x] Support navigation via links (`<a href="#/route">`)
- [x] Support programmatic navigation (`router.navigate('/route')`)
- [x] Resolve the initial route on page load

## Constraints
- No external dependencies (vanilla TS)
- Hash-based routing (no History API) to work without a server

## Dependencies
None. This is a base feature.
