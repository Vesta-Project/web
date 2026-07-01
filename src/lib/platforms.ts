export type Platform = 'windows' | 'macos' | 'linux' | 'unknown';
export type Arch = 'x86_64' | 'aarch64' | 'unknown';

export interface PlatformInfo {
  platform: Platform;
  arch: Arch;
  label: string;
}

function labelFor(platform: Platform, arch: Arch) {
  const labels: Record<Platform, string> = {
    windows: 'Windows',
    macos: 'macOS',
    linux: 'Linux',
    unknown: 'Other'
  };

  const archLabels: Record<Arch, string> = {
    x86_64: 'x64',
    aarch64: 'ARM64',
    unknown: ''
  };

  return `${labels[platform]} ${archLabels[arch]}`.trim();
}

function platformFrom(value: string, userAgent: string): Platform {
  const platform = value.toLowerCase();
  if (platform.includes('win') || userAgent.includes('windows')) return 'windows';
  if (platform.includes('mac') || platform.includes('darwin') || userAgent.includes('mac os x')) return 'macos';
  if (platform.includes('linux') || userAgent.includes('linux')) return 'linux';
  return 'unknown';
}

function archFrom(value: string): Arch {
  const arch = value.toLowerCase();
  if (arch.includes('arm') || arch.includes('aarch64')) return 'aarch64';
  if (arch.includes('x86') || arch.includes('x64') || arch.includes('amd64') || arch.includes('win64')) return 'x86_64';
  return 'unknown';
}

export function getPlatformInfo(): PlatformInfo {
  if (typeof window === 'undefined') {
    return { platform: 'unknown', arch: 'unknown', label: 'Unknown' };
  }

  const userAgent = window.navigator.userAgent.toLowerCase();
  const navPlatform = window.navigator.platform || '';
  const platform = platformFrom(navPlatform, userAgent);
  const arch = archFrom(`${userAgent} ${navPlatform}`);

  return {
    platform,
    arch: arch === 'unknown' && platform !== 'unknown' ? 'x86_64' : arch,
    label: labelFor(platform, arch === 'unknown' && platform !== 'unknown' ? 'x86_64' : arch)
  };
}

export async function detectPlatformInfo(): Promise<PlatformInfo> {
  const fallback = getPlatformInfo();
  const userAgentData = (navigator as Navigator & {
    userAgentData?: {
      platform?: string;
      architecture?: string;
      getHighEntropyValues?: (hints: string[]) => Promise<{ platform?: string; architecture?: string; bitness?: string }>;
    };
  }).userAgentData;

  if (!userAgentData?.getHighEntropyValues) return fallback;

  try {
    const data = await userAgentData.getHighEntropyValues(['platform', 'architecture', 'bitness']);
    const platform = platformFrom(data.platform || userAgentData.platform || '', navigator.userAgent.toLowerCase());
    const arch = archFrom(`${data.architecture || ''} ${data.bitness || ''}`);
    const resolvedPlatform = platform === 'unknown' ? fallback.platform : platform;
    const resolvedArch = arch === 'unknown' ? fallback.arch : arch;
    return { platform: resolvedPlatform, arch: resolvedArch, label: labelFor(resolvedPlatform, resolvedArch) };
  } catch {
    return fallback;
  }
}
