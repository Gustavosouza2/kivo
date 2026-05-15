# E2E Testing

This project uses Detox for device automation and Jest as the runner for the
onboarding end-to-end tests.

## Test Stack

- Detox controls the Android emulator or iOS simulator.
- Jest runs the Detox specs with `jest-circus`.
- Babel transpiles TypeScript test files with `@babel/preset-typescript`.
- The current Jest E2E configuration only runs `onboarding.e2e.ts`.

Relevant files:

- `.detoxrc.js`
- `e2e/jest.config.js`
- `e2e/tests/onboarding.e2e.ts`
- `e2e/helpers/onboarding.helpers.ts`

## Commands

Android:

```sh
npm run detox:build:android
npm run detox:test:android
```

iOS:

```sh
npm run detox:build:ios
npm run detox:test:ios
```

Aliases:

```sh
npm test
npm run e2e:test
```

Both aliases currently run the Android Detox configuration.

## Detox Configuration

`.detoxrc.js` defines two debug app targets:

- `android.debug`, using `android/app/build/outputs/apk/debug/app-debug.apk`
- `ios.debug`, using `ios/build/Build/Products/Debug-iphonesimulator/kivo.app`

Device configurations:

- `android.emu.debug` uses the Android emulator named `Pixel_7_API_34`.
- `ios.sim.debug` uses the simulator configured by UUID.

On Android, the configuration also reverses port `8081` for Metro.

## Jest Configuration

`e2e/jest.config.js` configures:

- `testRunner: "jest-circus/runner"`
- `testTimeout: 120000`
- `testRegex: "onboarding\\.e2e\\.ts$"`
- Detox setup, teardown, environment, and reporter
- TypeScript transformation through `babel-jest`

Because the regex is specific to `onboarding.e2e.ts`, new E2E files will not run
unless the regex is expanded or the new file matches that exact pattern.

## Onboarding Helpers

`e2e/helpers/onboarding.helpers.ts` centralizes Detox selectors and flow helpers.

The `onboarding` object maps elements by `testID`, including:

- account fields: name, email, password, and continue button
- body metrics fields: age, height, weight, and continue button
- goals fields: distance, days per week, and create account button
- navigation: onboarding back button
- toasts: success and error

Navigation helpers:

- `launchAppAndNavigateToOnboarding()` starts the app from a clean state, skips
  the intro, opens the create-account flow, and waits for the account fields.
- `goToAccountStep()` tries to open directly through `kivo:///onboarding`; if
  the account step does not appear quickly, it falls back to the intro/login
  path.
- `goToBodyMetricsStep()` opens the account step, fills valid account data, and
  advances to body metrics.
- `goToGoalsStep()` opens body metrics, fills valid body metrics data, and
  advances to goals.

Fill and completion helpers:

- `fillAccountStep()`
- `fillBodyMetricsStep()`
- `fillGoalsStep()`
- `completeAccountStep()`
- `completeBodyMetricsStep()`

The iOS-only `dismissSavePasswordIfNeeded()` helper handles save-password
prompts in English and Portuguese.

## Current Onboarding Coverage

The onboarding spec is organized into four groups.

### Account Step

Covers:

- account step fields are visible
- invalid email does not advance
- weak password does not advance
- name shorter than 3 characters does not advance
- valid data advances to Body Metrics

Default valid data used by the helpers:

- name: `João Silva`
- email: `joao@example.com`
- password: `Senha@123`

The tested validation matches the current schema:

- name must be at least 3 characters
- email must be valid
- password must have at least 8 characters, one number, one uppercase letter,
  and one symbol

### Body Metrics Step

Covers:

- empty fields do not advance
- age `0` does not advance
- age `999` does not advance
- height `99` does not advance
- height `301` does not advance
- weight `29` does not advance
- weight `501` does not advance
- valid metrics advance to Goals

Current schema limits:

- age: `1` to `150`
- height: `100` to `300`
- weight: `30` to `500`

The test name `age above the maximum (999)` describes an invalid value above the
maximum, but `999` is not the real schema limit. The real maximum is `150`.

### Goals Step

Covers:

- empty fields do not create an account
- distance `0` does not create an account
- distance `1000` does not create an account
- days per week `0` does not create an account
- days per week `8` does not create an account
- create account button is visible with valid goals
- back returns to Body Metrics

Current schema limits:

- goal distance: `1` to `999`
- days per week: `1` to `7`

The `create account button is visible with valid goals` test only checks button
visibility after valid input. It does not tap the button and does not validate
Firebase, Convex, secure storage, post-submit navigation, success toast, or
error toast.

### Navigation and Persistence

Covers:

- Account -> Body Metrics -> Goals navigation
- back from Goals returns to Body Metrics
- back from Body Metrics returns to Account
- account data persists when returning from Body Metrics
- body metrics data persists when returning from Goals

The persistence assertions check field values after moving back between steps.
They do not cover persistence after restarting the app.

## Negative Assertion Strategy

The tests use `assertDoesNotAdvance()` for invalid states. This helper:

1. taps the provided button
2. waits briefly
3. checks whether an element from the next screen appears
4. fails if that next-screen element becomes visible

This proves that the user cannot advance to the next step. It does not directly
prove that the button has the native `disabled` state.

That distinction matters because a future implementation could keep the button
enabled and block the action inside `onPress`; the tests would still pass as
long as the screen does not advance.

## Timing and Stability Notes

The suite mixes Detox `waitFor()` calls with fixed `sleep()` calls. The sleeps
give React state, form validation, keyboard behavior, and routes time to settle,
but they also slow down the suite and can hide race conditions.

`device.disableSynchronization()` is called after launching the app. This can
reduce false waits caused by long-running app work, but it also means tests must
explicitly wait for UI state with `waitFor()`.

The helpers relaunch the app with `delete: true` in most setup paths. This keeps
tests isolated, but increases runtime because each setup starts from a clean app
state.

## Known Gaps

- No test submits the final account-creation flow with valid goals.
- No test validates real Firebase or Convex success and failure behavior.
- No test verifies the error toast on account creation failure.
- No test verifies the success toast on a successful submission.
- No test directly checks the native `disabled` state of invalid buttons.
- There are no exact valid boundary tests, such as age `150`, height `100`,
  height `300`, weight `30`, weight `500`, distance `999`, and days `7`.
- No persistence test covers app restart or storage-level persistence.
- Only `onboarding.e2e.ts` is selected by the current Jest regex.
