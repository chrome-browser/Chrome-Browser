export function buildLaunchFlags({ gpu = "d3d12", memorySaver = "balanced", profile = "Default" } = {}) {
  const angle = ["d3d12", "vulkan", "d3d11"].includes(gpu.toLowerCase()) ? gpu.toLowerCase() : "d3d12";
  const flags = [
    `--profile-directory=${profile}`,
    `--use-angle=${angle}`,
    "--enable-unsafe-webgpu",
    "--enable-features=VaapiVideoDecoder,MemorySaverMode",
    "--disable-background-timer-throttling=false",
  ];
  if (memorySaver === "maximum") {
    flags.push("--high-efficiency-mode-default-state=2");
  }
  return {
    channel: "Stable",
    version: "159.0.8154.113",
    angleBackend: angle,
    memorySaverTier: memorySaver,
    flags,
  };
}
