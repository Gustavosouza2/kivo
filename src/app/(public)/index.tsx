import Track from "./steps/Track";

export const OnboardingScreen = () => {
  const steps = {
    1: <Track />,
  };

  return <>{steps[1]}</>;
};
