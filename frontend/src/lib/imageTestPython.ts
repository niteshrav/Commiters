import { spawnSync } from "node:child_process";

export function runImageCheck(script: string, image: string, ...args: number[]): boolean {
  const python = process.env.IMAGE_TEST_PYTHON ?? (process.platform === "win32" ? "python" : "python3");
  const result = spawnSync(python, [script, image, ...args.map(String)], { encoding: "utf8" });
  if (result.error || result.signal || result.stderr || (result.status !== 0 && result.status !== 1)) {
    throw new Error(`Image check failed to run: ${result.error?.message ?? (result.stderr || result.signal || result.status)}`);
  }
  return result.status === 0;
}
