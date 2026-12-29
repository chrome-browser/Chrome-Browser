import { buildLaunchFlags } from "./flags.mjs";
import { buildPolicyPreset } from "./policy.mjs";

const args = process.argv.slice(2);
const cmd = args[0] ?? "flags";

function readArg(flag, fallback) {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (cmd === "policy") {
  const doh = readArg("--doh", "cloudflare");
  console.log(JSON.stringify(buildPolicyPreset(doh), null, 2));
} else {
  const gpu = readArg("--gpu", "d3d12");
  const memorySaver = readArg("--memory-saver", "balanced");
  const profile = readArg("--profile", "Default");
  console.log(JSON.stringify(buildLaunchFlags({ gpu, memorySaver, profile }), null, 2));
}
