/** @type {Detox.DetoxConfig} */
module.exports = {
  logger: {
    level: process.env.CI ? "debug" : "info",
  },
  testRunner: {
    args: {
      config: "e2e/jest.config.js",
      // "retries" não pode ficar aqui — o Detox passaria como --retries pro Jest
      // que não reconhece esse flag. Sem retries por ora.
    },
    jest: {
      setupTimeout: 120000,
    },
  },
  apps: {
    "android.debug": {
      type: "android.apk",
      // Em CI: DETOX_APP_BINARY_PATH aponta para o APK baixado do EAS
      // Localmente: APK gerado pelo Gradle
      binaryPath:
        process.env.DETOX_APP_BINARY_PATH ||
        "android/app/build/outputs/apk/debug/app-debug.apk",
      build:
        "cd android && ./gradlew assembleDebug assembleAndroidTest -DtestBuildType=debug",
      intent: {
        action: "android.intent.action.MAIN",
        componentName: "com.yourapp/com.yourapp.MainActivity",
      },
    },
    "ios.debug": {
      type: "ios.app",
      binaryPath: "ios/build/Build/Products/Debug-iphonesimulator/YourApp.app",
      build:
        "xcodebuild -workspace ios/YourApp.xcworkspace -scheme YourApp -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build | xcpretty",
    },
  },
  devices: {
    emulator: {
      type: "android.emulator",
      device: {
        avdName: "Pixel_7_API_34",
      },
    },
    simulator: {
      type: "ios.simulator",
      device: {
        type: "iPhone 15",
      },
    },
  },
  configurations: {
    "android.emu.debug": {
      device: "emulator",
      app: "android.debug",
    },
    "ios.sim.debug": {
      device: "simulator",
      app: "ios.debug",
    },
  },
};
