# Onboarding Specification

## Purpose
Define the onboarding experience for new users of the **Kivo** application.
The onboarding flow introduces the core features, requests required permissions and ensures the user can start using the app without unnecessary friction.

## Requirements

### Requirement: Present onboarding to first‑time users
The system **SHALL** display an onboarding sequence to a user who has never completed it before they can access the main app screens.

#### Scenario: First launch after registration
- **GIVEN** a user has just completed registration (or the app is launched for the first time on a fresh install)
- **WHEN** the app starts
- **THEN** show the onboarding flow consisting of three steps:
  1. **Welcome** – brief greeting and branding
  2. **Feature Overview** – highlight the three core features of Kivo (Explore, Track, Unlock)
  3. **Permissions** – request **Camera** and **Location** permissions needed for tracking
- **AND** the user can navigate **forward** and **backward** between steps.
- **AND** the user may **dismiss** the flow at any point; the dismissal is recorded as “onboarding completed”.

#### Scenario: Skip onboarding after completion
- **GIVEN** the user has already completed (or dismissed) the onboarding flow on a previous launch
- **WHEN** the app starts
- **THEN** navigate directly to the Home screen, bypassing the onboarding sequence.

### Requirement: Persist onboarding state
The system **SHALL** persist a flag indicating that onboarding has been completed (or dismissed) using a reliable storage mechanism (e.g., `AsyncStorage` or `SecureStore`).

#### Scenario: Persisted state survives app restarts
- **GIVEN** the onboarding‑completed flag is stored locally
- **WHEN** the user fully closes and later re‑opens the app
- **THEN** the onboarding flow is not shown again.

### Requirement: Accessibility
The onboarding UI **SHALL** be accessible:
- All text must have sufficient contrast.
- Buttons must have accessible labels.
- The flow must be navigable via screen readers.

#### Scenario: Screen reader navigation
- **GIVEN** a user with a screen reader enabled
- **WHEN** the onboarding flow is displayed
- **THEN** each step’s title, description and navigation buttons are announced correctly.

## Acceptance Criteria
- New installs show the three‑step onboarding flow exactly once.
- The onboarding‑completed flag persists across app restarts and updates.
- Skipping or completing onboarding immediately routes the user to the Home screen.
- The UI meets accessibility guidelines (WCAG AA minimum).
