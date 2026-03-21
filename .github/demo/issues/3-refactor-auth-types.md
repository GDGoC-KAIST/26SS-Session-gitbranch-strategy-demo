# Issue #3: Refactor auth types

## Summary

Extract shared auth request and response types from implementation files.

## Why

This is the kind of low-risk structural change that should be reviewed separately from feature delivery.

## Acceptance Criteria

- Move shared auth types into a dedicated module
- Update imports to use the shared types
- Do not change product behavior in the same PR
