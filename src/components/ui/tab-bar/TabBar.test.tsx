import { fireEvent, render } from "@testing-library/react-native";

import * as GlassEffect from "expo-glass-effect";
import * as Haptics from "expo-haptics";
import { router, usePathname } from "expo-router";

import { TabBar } from ".";

jest.mock("react-native-reanimated", () => ({
  __esModule: true,
  default: {
    createAnimatedComponent: (Component: unknown) => Component,
  },
  useAnimatedStyle: (factory: () => unknown) => factory(),
  useSharedValue: (value: unknown) => ({ value }),
  withSpring: (value: unknown) => value,
}));

jest.mock("expo-router", () => ({
  router: {
    replace: jest.fn(),
  },
  usePathname: jest.fn(),
}));

jest.mock("expo-haptics", () => ({
  ImpactFeedbackStyle: {
    Light: "Light",
  },
  impactAsync: jest.fn(),
}));

jest.mock("expo-glass-effect", () => {
  const { View } = require("react-native");

  return {
    GlassView: ({ children, ...props }: { children: React.ReactNode }) => (
      <View testID="glass-surface" {...props}>
        {children}
      </View>
    ),
    isGlassEffectAPIAvailable: jest.fn(),
  };
});

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ bottom: 24, left: 0, right: 0, top: 0 }),
}));

const mockedUsePathname = jest.mocked(usePathname);
const mockedReplace = jest.mocked(router.replace);
const mockedImpactAsync = jest.mocked(Haptics.impactAsync);
const mockedIsGlassEffectAPIAvailable = jest.mocked(
  GlassEffect.isGlassEffectAPIAvailable,
);

describe("TabBar", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedUsePathname.mockReturnValue("/home");
    mockedImpactAsync.mockResolvedValue(undefined);
    mockedIsGlassEffectAPIAvailable.mockReturnValue(false);
  });

  it("renders tabs and marks the current route as selected", () => {
    const { getByLabelText, getByText } = render(<TabBar />);

    expect(getByLabelText("Home").props.accessibilityState).toEqual({
      selected: true,
    });
    expect(getByLabelText("Treino").props.accessibilityState).toEqual({
      selected: false,
    });
    expect(getByLabelText("Perfil").props.accessibilityState).toEqual({
      selected: false,
    });
    expect(getByText("Home").props.className).toContain("text-primary");
  });

  it("does not navigate or trigger haptics when pressing the active tab", () => {
    const { getByLabelText } = render(<TabBar />);

    fireEvent.press(getByLabelText("Home"));

    expect(mockedImpactAsync).not.toHaveBeenCalled();
    expect(mockedReplace).not.toHaveBeenCalled();
  });

  it("triggers light haptics and navigates when pressing an inactive tab", () => {
    const { getByLabelText } = render(<TabBar />);

    fireEvent.press(getByLabelText("Treino"));

    expect(mockedImpactAsync).toHaveBeenCalledWith(
      Haptics.ImpactFeedbackStyle.Light,
    );
    expect(mockedReplace).toHaveBeenCalledWith("/track");
  });

  it("keeps navigation working when haptics is unavailable", () => {
    mockedImpactAsync.mockRejectedValueOnce(new Error("Haptics unavailable"));

    const { getByLabelText } = render(<TabBar />);

    fireEvent.press(getByLabelText("Perfil"));

    expect(mockedReplace).toHaveBeenCalledWith("/profile");
  });
});
