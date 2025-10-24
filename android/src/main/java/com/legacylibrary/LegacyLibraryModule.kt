package com.legacylibrary

import android.os.Build
import android.content.Context
import android.os.BatteryManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise

class LegacyLibraryModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String {
    return NAME
  }

  // Example method
  // See https://reactnative.dev/docs/native-modules-android
  @ReactMethod
  fun multiply(a: Double, b: Double, promise: Promise) {
    promise.resolve(a * b)
  }

  // DeviceInfo methods
  @ReactMethod
  fun getDeviceName(promise: Promise) {
    try {
      val deviceName = "${Build.MANUFACTURER} ${Build.MODEL}"
      promise.resolve(deviceName)
    } catch (e: Exception) {
      promise.reject("DEVICE_NAME_ERROR", "Failed to get device name", e)
    }
  }

  @ReactMethod
  fun getSystemVersion(promise: Promise) {
    try {
      promise.resolve(Build.VERSION.RELEASE)
    } catch (e: Exception) {
      promise.reject("SYSTEM_VERSION_ERROR", "Failed to get system version", e)
    }
  }

  @ReactMethod
  fun getBatteryLevel(promise: Promise) {
    try {
      val batteryManager = reactApplicationContext.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
      val batteryLevel = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
      promise.resolve(batteryLevel.toDouble() / 100.0)
    } catch (e: Exception) {
      promise.reject("BATTERY_ERROR", "Failed to get battery level", e)
    }
  }

  @ReactMethod
  fun getDeviceId(promise: Promise) {
    try {
      promise.resolve(Build.ID)
    } catch (e: Exception) {
      promise.reject("DEVICE_ID_ERROR", "Failed to get device ID", e)
    }
  }

  @ReactMethod
  fun getModel(promise: Promise) {
    try {
      promise.resolve(Build.MODEL)
    } catch (e: Exception) {
      promise.reject("MODEL_ERROR", "Failed to get model", e)
    }
  }

  companion object {
    const val NAME = "LegacyLibrary"
  }
}
