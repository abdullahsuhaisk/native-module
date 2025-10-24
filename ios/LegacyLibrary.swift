import Foundation
import UIKit

@objc(LegacyLibrary)
class LegacyLibrary: NSObject {

  @objc(multiply:withB:withResolver:withRejecter:)
  func multiply(a: Float, b: Float, resolve:RCTPromiseResolveBlock,reject:RCTPromiseRejectBlock) -> Void {
    resolve(a*b)
  }
  
  // DeviceInfo methods
  @objc(getDeviceName:withRejecter:)
  func getDeviceName(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    let deviceName = "\(UIDevice.current.name)"
    resolve(deviceName)
  }
  
  @objc(getSystemVersion:withRejecter:)
  func getSystemVersion(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    let systemVersion = UIDevice.current.systemVersion
    resolve(systemVersion)
  }
  
  @objc(getBatteryLevel:withRejecter:)
  func getBatteryLevel(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    UIDevice.current.isBatteryMonitoringEnabled = true
    let batteryLevel = UIDevice.current.batteryLevel
    
    if batteryLevel < 0 {
      reject("BATTERY_ERROR", "Failed to get battery level", nil)
    } else {
      resolve(NSNumber(value: batteryLevel))
    }
    
    UIDevice.current.isBatteryMonitoringEnabled = false
  }
  
  @objc(getDeviceId:withRejecter:)
  func getDeviceId(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    if let deviceId = UIDevice.current.identifierForVendor?.uuidString {
      resolve(deviceId)
    } else {
      reject("DEVICE_ID_ERROR", "Failed to get device ID", nil)
    }
  }
  
  @objc(getModel:withRejecter:)
  func getModel(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    let model = UIDevice.current.model
    resolve(model)
  }
}
