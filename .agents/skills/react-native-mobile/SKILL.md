---
name: react-native-mobile
description: Builds and troubleshoots React Native mobile apps across Expo and Bare workflows. Use when creating mobile screens/features, fixing React Native build or runtime issues, or improving React Native app architecture and performance.
---

# React Native Mobile

## Quick Start

Use this workflow for React Native requests:

Task Progress:
- [ ] Step 1: Identify workflow and target platform
- [ ] Step 2: Gather context from existing app structure
- [ ] Step 3: Implement with React Native-safe patterns
- [ ] Step 4: Validate on relevant platform(s)
- [ ] Step 5: Report changes and verification clearly

## Step 1: Identify Workflow And Platform

1. Detect whether the project uses Expo, Bare, or both.
2. Confirm target platform(s): iOS, Android, or both.
3. Confirm request type:
   - New feature/screen
   - Bug fix
   - Architecture/refactor
   - Performance improvement

## Step 2: Gather Context

1. Inspect app entry points, navigation, theming, and shared UI primitives.
2. Reuse existing patterns for:
   - Routing/navigation
   - State management
   - API/data fetching
   - Styling and design tokens
3. Check platform-specific files before changing native behavior.

## Step 3: Implement Safely

### Feature work

1. Keep components small and composable.
2. Move heavy logic into hooks/utilities where practical.
3. Preserve accessibility:
   - Add labels and roles where needed
   - Ensure touch targets remain usable

### Bug fixes

1. Reproduce first.
2. Fix root cause, not just symptoms.
3. Add guards for null/undefined async data and race conditions.

### Architecture/refactor

1. Prefer incremental refactors over broad rewrites.
2. Avoid introducing new libraries unless clearly necessary.
3. Keep cross-platform behavior consistent and document exceptions.

## Step 4: Validate

Run only what is relevant to the change:

```bash
npm run lint
npm run typecheck
npm run test
```

If app runtime verification is needed, use the project's existing scripts (for example Expo start or platform run commands) and confirm behavior on affected platforms.

## Expo vs Bare Guidance

- **Expo-first**: Prefer Expo APIs/modules when available in Expo-managed apps.
- **Bare-first**: For Bare workflow, verify native dependencies and platform build implications before adding modules.
- **Shared rule**: Do not mix conflicting setup paths; keep install/config steps aligned to the active workflow.

## Output Format

Respond with checklist-style updates:

1. What changed
2. Why it changed
3. How it was verified
4. Any follow-up actions

## Additional Resources

- For concrete request examples, see [examples.md](examples.md).
