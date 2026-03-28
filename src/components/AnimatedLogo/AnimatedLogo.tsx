import { useEffect } from "react";
import { Image, View } from "react-native";
import Animated, {
  Easing,
  FadeIn,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const AnimatedImage = Animated.createAnimatedComponent(Image);
const AnimatedView = Animated.createAnimatedComponent(View);

interface AnimatedLogoProps {
  size?: number;
  variant?: "full" | "icon" | "minimal";
}

export function AnimatedLogo({
  size = 120,
  variant = "full",
}: AnimatedLogoProps) {
  // Main logo values
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.3);
  const skewX = useSharedValue(0);

  // Speed lines
  const speedLine1 = useSharedValue(0);
  const speedLine2 = useSharedValue(0);
  const speedLine3 = useSharedValue(0);
  const speedLine4 = useSharedValue(0);

  // Glow effect
  const glowOpacity = useSharedValue(0);
  const glowScale = useSharedValue(0.5);

  // Particles
  const particle1 = useSharedValue(0);
  const particle2 = useSharedValue(0);
  const particle3 = useSharedValue(0);
  const particle1Y = useSharedValue(0);
  const particle2Y = useSharedValue(0);
  const particle3Y = useSharedValue(0);

  // Bounce phase
  const bouncePhase = useSharedValue(0);

  useEffect(() => {
    // === ENTRANCE ANIMATION SEQUENCE ===

    // 1. Initial appear with bounce
    scale.value = withSequence(
      withTiming(0.3, { duration: 0 }),
      withTiming(1.2, { duration: 400, easing: Easing.out(Easing.back(2)) }),
      withTiming(0.95, { duration: 200 }),
      withTiming(1, { duration: 150 }),
    );

    opacity.value = withTiming(1, { duration: 300 });

    // 2. Glow pulse after entrance
    glowOpacity.value = withDelay(
      600,
      withSequence(
        withTiming(0.8, { duration: 400 }),
        withTiming(0.3, { duration: 400 }),
        withRepeat(
          withSequence(
            withTiming(0.6, { duration: 1500 }),
            withTiming(0.3, { duration: 1500 }),
          ),
          -1,
          true,
        ),
      ),
    );

    glowScale.value = withDelay(
      600,
      withSequence(
        withTiming(1.2, { duration: 400 }),
        withRepeat(
          withSequence(
            withTiming(1.1, { duration: 1500 }),
            withTiming(1, { duration: 1500 }),
          ),
          -1,
          true,
        ),
      ),
    );

    // 3. Running bounce (subtle)
    bouncePhase.value = withDelay(
      800,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 150, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 150, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false,
      ),
    );

    // 4. Dash forward animation
    const startDash = () => {
      translateX.value = withSequence(
        withTiming(20, { duration: 100, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 600, easing: Easing.out(Easing.exp) }),
      );

      skewX.value = withSequence(
        withTiming(-10, { duration: 100 }),
        withTiming(0, { duration: 300 }),
      );

      // Trigger particles
      particle1.value = 0;
      particle1Y.value = 0;
      particle1.value = withSequence(
        withTiming(1, { duration: 50 }),
        withTiming(0, { duration: 400 }),
      );
      particle1Y.value = withSequence(
        withTiming(-5, { duration: 50 }),
        withTiming(-20, { duration: 400 }),
      );

      setTimeout(() => {
        particle2.value = 0;
        particle2Y.value = 0;
        particle2.value = withSequence(
          withTiming(0.8, { duration: 50 }),
          withTiming(0, { duration: 450 }),
        );
        particle2Y.value = withSequence(
          withTiming(8, { duration: 50 }),
          withTiming(25, { duration: 450 }),
        );
      }, 50);

      setTimeout(() => {
        particle3.value = 0;
        particle3Y.value = 0;
        particle3.value = withSequence(
          withTiming(0.6, { duration: 50 }),
          withTiming(0, { duration: 350 }),
        );
        particle3Y.value = withSequence(
          withTiming(-12, { duration: 50 }),
          withTiming(-30, { duration: 350 }),
        );
      }, 100);
    };

    // Initial dash
    setTimeout(() => startDash(), 1200);

    // Repeated dashes
    const dashInterval = setInterval(() => {
      startDash();
    }, 4000);

    // === SPEED LINES ANIMATION ===
    speedLine1.value = withDelay(
      1000,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 200 }),
          withTiming(0, { duration: 100 }),
        ),
        -1,
        true,
      ),
    );

    speedLine2.value = withDelay(
      1100,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 250 }),
          withTiming(0, { duration: 150 }),
        ),
        -1,
        true,
      ),
    );

    speedLine3.value = withDelay(
      1200,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 180 }),
          withTiming(0, { duration: 120 }),
        ),
        -1,
        true,
      ),
    );

    speedLine4.value = withDelay(
      1050,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 220 }),
          withTiming(0, { duration: 180 }),
        ),
        -1,
        true,
      ),
    );

    return () => clearInterval(dashInterval);
  });

  // Logo style with bounce and skew
  const logoStyle = useAnimatedStyle(() => {
    const bounce = interpolate(bouncePhase.value, [0, 1], [0, -6]);
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: bounce + translateY.value },
        { scale: scale.value },
        { skewX: `${skewX.value}deg` },
      ],
      opacity: opacity.value,
    };
  });

  // Glow style
  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: glowScale.value }],
  }));

  // Speed line styles
  const line1Style = useAnimatedStyle(() => ({
    opacity: speedLine1.value * 0.7,
    width: interpolate(speedLine1.value, [0, 1], [0, 35]),
  }));

  const line2Style = useAnimatedStyle(() => ({
    opacity: speedLine2.value * 0.5,
    width: interpolate(speedLine2.value, [0, 1], [0, 50]),
  }));

  const line3Style = useAnimatedStyle(() => ({
    opacity: speedLine3.value * 0.6,
    width: interpolate(speedLine3.value, [0, 1], [0, 25]),
  }));

  const line4Style = useAnimatedStyle(() => ({
    opacity: speedLine4.value * 0.4,
    width: interpolate(speedLine4.value, [0, 1], [0, 40]),
  }));

  // Particle styles
  const particle1Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: -15 },
      { translateY: particle1Y.value },
      { scale: particle1.value },
    ],
    opacity: particle1.value,
  }));

  const particle2Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: -20 },
      { translateY: particle2Y.value },
      { scale: particle2.value },
    ],
    opacity: particle2.value,
  }));

  const particle3Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: -10 },
      { translateY: particle3Y.value },
      { scale: particle3.value },
    ],
    opacity: particle3.value,
  }));

  return (
    <AnimatedView
      entering={FadeIn.duration(200)}
      style={{ alignItems: "center", justifyContent: "center" }}
    >
      {/* Glow behind logo */}
      <AnimatedView
        style={[
          {
            position: "absolute",
            width: size * 1.3,
            height: size * 1.3,
            borderRadius: size * 0.65,
            backgroundColor: "rgba(0, 255, 136, 0.15)",
            shadowColor: "#00FF88",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 30,
            elevation: 20,
          },
          glowStyle,
        ]}
      />

      {/* Speed lines container */}
      {variant === "full" && (
        <View
          style={{
            position: "absolute",
            left: -size * 0.5,
            top: "50%",
            transform: [{ translateY: -8 }],
          }}
        >
          <AnimatedView
            style={[
              {
                height: 3,
                backgroundColor: "#00FF88",
                borderRadius: 2,
                marginBottom: 8,
              },
              line1Style,
            ]}
          />
          <AnimatedView
            style={[
              {
                height: 4,
                backgroundColor: "#00FF88",
                borderRadius: 2,
                marginBottom: 10,
                marginLeft: 8,
              },
              line2Style,
            ]}
          />
          <AnimatedView
            style={[
              {
                height: 2,
                backgroundColor: "#00FF88",
                borderRadius: 2,
                marginBottom: 12,
              },
              line3Style,
            ]}
          />
          <AnimatedView
            style={[
              {
                height: 3,
                backgroundColor: "#00FF88",
                borderRadius: 2,
                marginLeft: 15,
              },
              line4Style,
            ]}
          />
        </View>
      )}

      {/* Particles */}
      {variant === "full" && (
        <>
          <AnimatedView
            style={[
              {
                position: "absolute",
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: "#00FF88",
                left: size * 0.1,
                top: "45%",
              },
              particle1Style,
            ]}
          />
          <AnimatedView
            style={[
              {
                position: "absolute",
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: "#00FF88",
                left: size * 0.15,
                top: "55%",
              },
              particle2Style,
            ]}
          />
          <AnimatedView
            style={[
              {
                position: "absolute",
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: "#00FF88",
                left: size * 0.12,
                top: "38%",
              },
              particle3Style,
            ]}
          />
        </>
      )}

      {/* Main logo */}
      <AnimatedImage
        source={require("../../../assets/images/kivo-logo.png")}
        style={[
          { width: size, height: size, resizeMode: "contain" },
          logoStyle,
        ]}
      />
    </AnimatedView>
  );
}
