const DOH_TEMPLATES = {
  cloudflare: "https://cloudflare-dns.com/dns-query",
  google: "https://dns.google/dns-query",
  quad9: "https://dns.quad9.net/dns-query",
};

export function buildPolicyPreset(provider = "cloudflare") {
  const key = provider.trim().toLowerCase();
  return {
    ChromeVersion: "159.0.8154.113",
    DnsOverHttpsMode: "secure",
    DnsOverHttpsTemplates: DOH_TEMPLATES[key] ?? DOH_TEMPLATES.cloudflare,
    HighEfficiencyModeEnabled: true,
    HardwareAccelerationModeEnabled: true,
    SitePerProcess: true,
  };
}
