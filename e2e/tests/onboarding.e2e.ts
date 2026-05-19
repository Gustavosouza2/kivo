import { expect, waitFor } from "detox";
import {
  completeAccountStep,
  completeBodyMetricsStep,
  fillAccountStep,
  fillBodyMetricsStep,
  fillGoalsStep,
  goToAccountStep,
  goToBodyMetricsStep,
  goToGoalsStep,
  launchAppAndNavigateToOnboarding,
  onboarding,
  sleep,
} from "../helpers/onboarding.helpers";

async function assertDoesNotAdvance(
  tap: () => Promise<void>,
  nextScreenElement: Detox.NativeElement,
) {
  await tap();
  await sleep(1000);
  let advanced = false;
  try {
    await waitFor(nextScreenElement).toBeVisible().withTimeout(1500);
    advanced = true;
  } catch {
    advanced = false;
  }
  if (advanced) {
    throw new Error(
      "Button should be disabled but advanced to the next screen",
    );
  }
}

describe("Account Step", () => {
  beforeAll(async () => {
    await launchAppAndNavigateToOnboarding();
  });

  beforeEach(async () => {
    await goToAccountStep();
    await onboarding.nameInput().clearText();
    await onboarding.emailInput().clearText();
    await onboarding.passwordInput().clearText();
    await sleep();
  });

  it("renders the visible fields", async () => {
    await expect(onboarding.nameInput()).toBeVisible();
    await expect(onboarding.emailInput()).toBeVisible();
    await expect(onboarding.passwordInput()).toBeVisible();
    await expect(onboarding.accountContinueButton()).toBeVisible();
  });

  it("does not advance with an invalid email", async () => {
    await onboarding.nameInput().replaceText("John Smith");
    await onboarding.emailInput().replaceText("not-an-email");
    await onboarding.passwordInput().replaceText("Password@123");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.accountContinueButton().tap(),
      onboarding.ageInput(),
    );
  });

  it("does not advance with a weak password", async () => {
    await onboarding.nameInput().replaceText("John Smith");
    await onboarding.emailInput().replaceText("john@example.com");
    await onboarding.passwordInput().replaceText("weakpassword1");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.accountContinueButton().tap(),
      onboarding.ageInput(),
    );
  });

  it("does not advance with a very short name", async () => {
    await onboarding.nameInput().replaceText("Jo");
    await onboarding.emailInput().replaceText("john@example.com");
    await onboarding.passwordInput().replaceText("Password@123");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.accountContinueButton().tap(),
      onboarding.ageInput(),
    );
  });

  it("advances to Body Metrics with valid data", async () => {
    await fillAccountStep();
    await onboarding.passwordInput().tapReturnKey();
    await sleep(500);
    await onboarding.accountContinueButton().tap();
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(10000);
  });
});

describe("Body Metrics Step", () => {
  beforeAll(async () => {
    await goToBodyMetricsStep();
  });

  beforeEach(async () => {
    await onboarding.ageInput().clearText();
    await onboarding.heightInput().clearText();
    await onboarding.weightInput().clearText();
    await sleep();
  });

  it("does not advance with empty fields", async () => {
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with age 0", async () => {
    await onboarding.ageInput().replaceText("0");
    await onboarding.heightInput().replaceText("175");
    await onboarding.weightInput().replaceText("70");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with age above the maximum (999)", async () => {
    await onboarding.ageInput().replaceText("999");
    await onboarding.heightInput().replaceText("175");
    await onboarding.weightInput().replaceText("70");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with height below the minimum (99 cm)", async () => {
    await onboarding.ageInput().replaceText("28");
    await onboarding.heightInput().replaceText("99");
    await onboarding.weightInput().replaceText("70");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with height above the maximum (301 cm)", async () => {
    await onboarding.ageInput().replaceText("28");
    await onboarding.heightInput().replaceText("301");
    await onboarding.weightInput().replaceText("70");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with weight below the minimum (29 kg)", async () => {
    await onboarding.ageInput().replaceText("28");
    await onboarding.heightInput().replaceText("175");
    await onboarding.weightInput().replaceText("29");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("does not advance with weight above the maximum (501 kg)", async () => {
    await onboarding.ageInput().replaceText("28");
    await onboarding.heightInput().replaceText("175");
    await onboarding.weightInput().replaceText("501");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.bodyMetricsContinueButton().tap(),
      onboarding.distanceInput(),
    );
  });

  it("advances to Goals with valid metrics", async () => {
    await fillBodyMetricsStep();
    await onboarding.bodyMetricsContinueButton().tap();
    await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(10000);
    await expect(onboarding.createAccountButton()).toBeVisible();
  });
});

describe("Goals Step", () => {
  beforeEach(async () => {
    await goToGoalsStep();
    await onboarding.distanceInput().clearText();
    await onboarding.daysInput().clearText();
    await sleep();
  });

  it("does not advance with empty fields", async () => {
    await assertDoesNotAdvance(
      () => onboarding.createAccountButton().tap(),
      onboarding.successToast(),
    );
  });

  it("does not advance with distance 0", async () => {
    await onboarding.distanceInput().replaceText("0");
    await onboarding.daysInput().replaceText("3");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.createAccountButton().tap(),
      onboarding.successToast(),
    );
  });

  it("does not advance with distance above the maximum (1000)", async () => {
    await onboarding.distanceInput().replaceText("1000");
    await onboarding.daysInput().replaceText("3");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.createAccountButton().tap(),
      onboarding.successToast(),
    );
  });

  it("does not advance with days per week 0", async () => {
    await onboarding.distanceInput().replaceText("10");
    await onboarding.daysInput().replaceText("0");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.createAccountButton().tap(),
      onboarding.successToast(),
    );
  });

  it("does not advance with days per week above the maximum (8)", async () => {
    await onboarding.distanceInput().replaceText("10");
    await onboarding.daysInput().replaceText("8");
    await sleep();
    await assertDoesNotAdvance(
      () => onboarding.createAccountButton().tap(),
      onboarding.successToast(),
    );
  });

  it("create account button is visible with valid goals", async () => {
    await fillGoalsStep();
    await expect(onboarding.createAccountButton()).toBeVisible();
  });

  it("returns to Body Metrics when tapping Back", async () => {
    await onboarding.backButton().tap();
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(5000);
  });
});

describe("Navigation and persistence", () => {
  beforeEach(async () => {
    await goToAccountStep();
    await sleep();
  });

  it("goes through Account -> Body Metrics -> Goals correctly", async () => {
    await completeAccountStep();
    await expect(onboarding.ageInput()).toBeVisible();
    await completeBodyMetricsStep();
    await expect(onboarding.distanceInput()).toBeVisible();
    await expect(onboarding.createAccountButton()).toBeVisible();
  });

  it("Back from Goals returns to Body Metrics", async () => {
    await completeAccountStep();
    await completeBodyMetricsStep();
    await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(8000);
    await onboarding.backButton().tap();
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(5000);
  });

  it("Back from Body Metrics returns to Account", async () => {
    await completeAccountStep();
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(8000);
    await onboarding.backButton().tap();
    await waitFor(onboarding.nameInput()).toBeVisible().withTimeout(5000);
  });

  it("Account data persists when returning from Body Metrics", async () => {
    await completeAccountStep({
      name: "Mary Smith",
      email: "mary@example.com",
      password: "Password@456",
    });
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(8000);
    await onboarding.backButton().tap();
    await waitFor(onboarding.nameInput()).toBeVisible().withTimeout(5000);
    await expect(onboarding.nameInput()).toHaveValue("Mary Smith");
    await expect(onboarding.emailInput()).toHaveValue("mary@example.com");
  });

  it("Body Metrics data persists when returning from Goals", async () => {
    await completeAccountStep();
    await fillBodyMetricsStep({ age: "30", height: "180", weight: "80" });
    await onboarding.bodyMetricsContinueButton().tap();
    await waitFor(onboarding.distanceInput()).toBeVisible().withTimeout(8000);
    await onboarding.backButton().tap();
    await waitFor(onboarding.ageInput()).toBeVisible().withTimeout(5000);
    await expect(onboarding.ageInput()).toHaveValue("30");
    await expect(onboarding.heightInput()).toHaveValue("180");
    await expect(onboarding.weightInput()).toHaveValue("80");
  });
});
