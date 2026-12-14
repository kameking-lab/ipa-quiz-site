import { Capacitor, registerPlugin } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

interface DeviceProtection {
  getLogin(): Promise<{ value?: string }>;
  setLogin(options: { value: string }): Promise<void>;
  clearLogin(): Promise<void>;
  protectFile(options: { path: string }): Promise<void>;
  writeProtected(options: { path: string; data: string }): Promise<void>;
}
let plugin: DeviceProtection | undefined;
export function deviceProtection() {
  return plugin ??= registerPlugin<DeviceProtection>("DeviceProtection");
}

// The browser adapter is only used for local preview/tests. A missing native
// plugin or unavailable protected data must propagate to the caller.
export async function writeProtected(path: string, data: string) {
  if (Capacitor.isNativePlatform()) return deviceProtection().writeProtected({ path, data });
  await Filesystem.writeFile({
    directory: path.startsWith("images/") ? Directory.Cache : Directory.Data,
    path, data, recursive: true, encoding: path.startsWith("exams/") ? Encoding.UTF8 : undefined,
  });
}
export async function protectFile(path: string) {
  if (Capacitor.isNativePlatform()) await deviceProtection().protectFile({ path });
}
