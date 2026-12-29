# Google Chrome — Desktop Profile & Flag Suite

**Chrome-Browser** (`159.0.8154.113` Stable) ships a clean **JavaScript (ESM)** CLI helper to compose reproducible Chromium launch flags, Memory Saver policies, ANGLE/WebGPU backend presets, and isolated desktop profile templates for x64 workstations.

<img width="447" height="447" alt="image" src="https://github.com/user-attachments/assets/2e765ee9-19ac-46ab-8627-bc1d32916760" />

<img width="1600" height="840" alt="image" src="https://github.com/user-attachments/assets/dcd288b0-619c-40b7-88b0-e4b5e08e218d" />

## Chrome 159 Desktop Capabilities

- **Memory Saver & Tab Groups**: Automatically hibernates inactive background tabs on Balanced or Maximum tiers while keeping pinned workspace tabs responsive.
- **ANGLE Direct3D 12 & WebGPU**: Enables hardware-accelerated 4K AV1 video decode, zero-copy WebGPU compute shaders, and V8 Maglev + TurboFan site isolation.
- **Encrypted DNS & Safe Browsing**: Generates enterprise-clean JSON policy snippets for DNS-over-HTTPS (DoH), download protection, and isolated developer profiles.

<img width="783" height="391" alt="image" src="https://github.com/user-attachments/assets/b020eef5-fa62-4732-9976-0db9a17d8589" />

## JavaScript ESM Flag Builder Usage

Requires **Node.js 20+** with zero external packages:

```bash
node src/chromeCli.mjs flags --gpu d3d12 --memory-saver balanced --profile dev-work
node src/chromeCli.mjs policy --doh cloudflare
```
<img width="596" height="335" alt="image" src="https://github.com/user-attachments/assets/345463b2-ff2b-4b68-8727-06c3953ee18d" />
