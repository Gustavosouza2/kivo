import { by, device, element, waitFor } from "detox";

export const onboarding = {
  introSkipButton: () => element(by.id("intro-skip-button")),
  loginCreateAccountLink: () => element(by.id("login-create-account-link")),
  savePasswordSaveButton: () => element(by.text("Save")),
  savePasswordSalvarButton: () => element(by.text("Salvar")),
  savePasswordNotNowButton: () => element(by.text("Not Now")),
  savePasswordAgoraNaoButton: () => element(by.text("Agora Não")),

  backButton: () => element(by.id("onboarding-back-button")),

  nameInput: () => element(by.id("onboarding-account-name-input")),
  emailInput: () => element(by.id("onboarding-account-email-input")),
  passwordInput: () => element(by.id("onboarding-account-password-input")),
  accountContinueButton: () =>
    element(by.id("onboarding-account-continue-button")),

  ageInput: () => element(by.id("onboarding-body-age-input")),
  heightInput: () => element(by.id("onboarding-body-height-input")),
  weightInput: () => element(by.id("onboarding-body-weight-input")),
  bodyMetricsContinueButton: () =>
    element(by.id("onboarding-body-continue-button")),

  distanceInput: () => element(by.id("onboarding-goals-distance-input")),
  daysInput: () => element(by.id("onboarding-goals-days-input")),
  createAccountButton: () => element(by.id("onboarding-create-account-button")),

  successToast: () => element(by.id("onboarding-success-toast")),
  errorToast: () => element(by.id("onboarding-error-toast")),
};

export async function sleep(ms = 800) {
  await new Promise((r) => setTimeout(r, ms));
}

async function dismissSavePasswordIfNeeded() {
  if (device.getPlatform() !== "ios") return;

  const savePasswordButtons = [
    onboarding.savePasswordSaveButton(),
    onboarding.savePasswordSalvarButton(),
    onboarding.savePasswordNotNowButton(),
    onboarding.savePasswordAgoraNaoButton(),
  ];

  try {
    for (const savePasswordButton of savePasswordButtons) {
      try {
        await waitFor(savePasswordButton).toBeVisible().withTimeout(1500);
        await savePasswordButton.tap();
        await sleep();
        return;
      } catch {}
    }
  } catch {}
}

export async function launchAppAndNavigateToOnboarding() {
  await device.launchApp({ delete: true, newInstance: true });
  await device.disableSynchronization();
  await waitFor(onboarding.introSkipButton()).toBeVisible().withTimeout(15000);
  await onboarding.introSkipButton().tap();
  await sleep();
  await waitFor(onboarding.loginCreateAccountLink())
    .toBeVisible()
    .withTimeout(10000);
  await sleep(800);
  await onboarding.loginCreateAccountLink().tap();
  await waitFor(onboarding.nameInput()).toBeVisible().withTimeout(15000);
  await sleep();
}

export async function goToAccountStep() {
  await device.launchApp({
    delete: true,
    newInstance: true,
    url: "kivo:///onboarding",
  });
  await device.disableSynchronization();
  try {
    await waitFor(onboarding.nameInput()).toBeVisible().withTimeout(2500);
  } catch {
    await waitFor(onboarding.introSkipButton())
      .toBeVisible()
      .withTimeout(15000);
    await onboarding.introSkipButton().tap();
    await waitFor(onboarding.loginCreateAccountLink())
      .toBeVisible()
      .withTimeout(10000);
    await sleep(800);
    await onboarding.loginCreateAccountLink().tap();
  }
  await waitFor(onboarding.nameInput()).toBeVisible().withTimeout(15000);
  await sleep(800);
}

export async function goToBodyMetricsStep() {
  await goToAccountStep();
  await fillAccountStep();
  await onboarding.passwordInput().tapReturnKey();
  await sleep(500);
  await onboarding.accountContinueButton().tap();
  await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(10000);
  await dismissSavePasswordIfNeeded();
  await sleep(800);
}

export async function goToGoalsStep() {
  await goToBodyMetricsStep();
  await fillBodyMetricsStep();
  await onboarding.bodyMetricsContinueButton().tap();
  await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(10000);
  await sleep(800);
}

export async function fillAccountStep(opts?: {
  name?: string;
  email?: string;
  password?: string;
}) {
  await onboarding.nameInput().replaceText(opts?.name ?? "João Silva");
  await onboarding.emailInput().replaceText(opts?.email ?? "joao@example.com");
  await onboarding.passwordInput().replaceText(opts?.password ?? "Senha@123");
  await sleep(600);
}

export async function fillBodyMetricsStep(opts?: {
  age?: string;
  height?: string;
  weight?: string;
}) {
  await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(5000);
  await onboarding.ageInput().replaceText(opts?.age ?? "28");
  await onboarding.heightInput().replaceText(opts?.height ?? "175");
  await onboarding.weightInput().replaceText(opts?.weight ?? "70");
  await sleep(600);
}

export async function fillGoalsStep(opts?: {
  distance?: string;
  days?: string;
}) {
  await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(5000);
  await onboarding.distanceInput().replaceText(opts?.distance ?? "10");
  await onboarding.daysInput().replaceText(opts?.days ?? "3");
  await sleep(600);
}

export async function completeAccountStep(
  opts?: Parameters<typeof fillAccountStep>[0],
) {
  await fillAccountStep(opts);
  await onboarding.passwordInput().tapReturnKey();
  await sleep(500);
  await onboarding.accountContinueButton().tap();
  await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(10000);
  await dismissSavePasswordIfNeeded();
  await sleep(800);
}

export async function completeBodyMetricsStep(
  opts?: Parameters<typeof fillBodyMetricsStep>[0],
) {
  await fillBodyMetricsStep(opts);
  await onboarding.bodyMetricsContinueButton().tap();
  await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(10000);
  await sleep(800);
}
