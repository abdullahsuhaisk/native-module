import { NativeModules, Platform } from 'react-native';

const LINKING_ERROR =
  `The package 'react-native-legacy-library' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const LegacyLibrary = NativeModules.LegacyLibrary
  ? NativeModules.LegacyLibrary
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

export function multiply(a: number, b: number): Promise<number> {
  return LegacyLibrary.multiply(a, b);
}

// DeviceInfo methods
export function getDeviceName(): Promise<string> {
  return LegacyLibrary.getDeviceName();
}

export function getSystemVersion(): Promise<string> {
  return LegacyLibrary.getSystemVersion();
}

export function getBatteryLevel(): Promise<number> {
  return LegacyLibrary.getBatteryLevel();
}

export function getDeviceId(): Promise<string> {
  return LegacyLibrary.getDeviceId();
}

export function getModel(): Promise<string> {
  return LegacyLibrary.getModel();
}
