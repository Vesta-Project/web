import { createEffect, createResource, createSignal, For, onCleanup, onMount, Show } from "solid-js";
import { Portal } from "solid-js/web";
import { Motion, Presence } from "solid-motionone";
import { AppleIcon, LinuxIcon, WindowsIcon } from "../components/Icons";
import { detectPlatformInfo, getPlatformInfo } from "../lib/platforms";
import { fetchLatestRelease, getPlatformKey } from "../lib/releases";
import styles from "../routes/index.module.css";

const VisuallyHidden = (props: { children: any }) => (
    <span 
        style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: '0',
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            borderWidth: '0'
        }}
    >
        {props.children}
    </span>
);

export default function CtaGroup() {
    const [platformInfo, setPlatformInfo] = createSignal(getPlatformInfo());
    const [latestRelease] = createResource(fetchLatestRelease);
    const [showOtherPlatforms, setShowOtherPlatforms] = createSignal(false);

    onMount(() => {
        detectPlatformInfo().then(setPlatformInfo);
    });

    const getPrimaryDownload = () => {
        const release = latestRelease();
        if (!release) return null;
        const key = getPlatformKey(platformInfo().platform, platformInfo().arch);
        return release.platforms[key] || null;
    };

    const downloadUrl = () => getPrimaryDownload()?.url;
    const platformGroups = () => {
        const release = latestRelease();
        if (!release) return [];

        return [
            { title: "Windows", icon: WindowsIcon, prefix: "windows", meta: "Installer" },
            { title: "macOS", icon: AppleIcon, prefix: "darwin", meta: "Installer" },
            { title: "Linux", icon: LinuxIcon, prefix: "linux", meta: "AppImage" }
        ].map(group => ({
            ...group,
            builds: Object.entries(release.platforms).filter(([key]) => key.startsWith(group.prefix))
        }));
    };

    const archLabel = (key: string) => {
        const arch = key.split('-')[1];
        if (key.startsWith('darwin')) return arch === 'aarch64' ? 'Apple Silicon' : 'Intel';
        return arch === 'aarch64' ? 'ARM64' : 'x64';
    };

    createEffect(() => {
        if (!showOtherPlatforms()) return;

        const previousOverflow = document.body.style.overflow;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setShowOtherPlatforms(false);
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);

        onCleanup(() => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        });
    });

    return (
        <>
            <div class={styles.ctaGroup}>
                <Show when={!latestRelease.loading} fallback={
                    <div class={styles.loadingDownload}>Connecting to release server...</div>
                }>
                    <Show when={latestRelease()} fallback={
                        <button class={styles.primaryBtn} onClick={() => setShowOtherPlatforms(true)}>
                            View All Versions
                        </button>
                    }>
                        <Show when={downloadUrl()} fallback={
                            <div class={styles.unavailablePlatform}>
                                <p>No direct download for your platform yet.</p>
                                <button class={styles.secondaryBtn} onClick={() => setShowOtherPlatforms(true)}>
                                    View All Versions
                                </button>
                            </div>
                        }>
                            <a 
                                href={downloadUrl()!} 
                                class={styles.primaryBtn}
                                download=""
                            >
                                <span class={styles.platformIcon}>
                                    <Show when={platformInfo().platform === 'windows'}><WindowsIcon /></Show>
                                    <Show when={platformInfo().platform === 'macos'}><AppleIcon /></Show>
                                    <Show when={platformInfo().platform === 'linux'}><LinuxIcon /></Show>
                                </span>
                                Download for {platformInfo().label}
                            </a>

                            <Show when={latestRelease()}>
                                <button 
                                    class={styles.secondaryBtn}
                                    onClick={() => setShowOtherPlatforms(true)}
                                >
                                    Other platforms
                                </button>
                            </Show>
                        </Show>
                    </Show>
                </Show>
            </div>

            {/* Other Platforms Dialog */}
            <Portal>
                <Presence>
                    <Show when={showOtherPlatforms()}>
                        <Motion
                            tag="div"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22, easing: "ease-out" }}
                            class={styles.dialogOverlay}
                            onClick={() => setShowOtherPlatforms(false)}
                        >
                            <VisuallyHidden>
                                <h2>Other Platforms</h2>
                            </VisuallyHidden>
                            <Motion
                                tag="div"
                                initial={{ scale: 0.94, opacity: 0, y: 16 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.97, opacity: 0, y: 12 }}
                                transition={{ duration: 0.24, easing: [0.22, 1, 0.36, 1] }}
                                class={styles.dialog}
                                role="dialog"
                                aria-modal="true"
                                aria-label="Download Vesta"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div class={styles.dialogHeader}>
                                    <h2 class={styles.dialogTitle}>Other platforms</h2>
                                </div>
                                <Show when={latestRelease()} fallback={<p>Loading release data...</p>}>
                                    <div class={styles.platformGrid}>
                                        <For each={platformGroups()}>
                                            {(group) => (
                                                <div class={styles.platformGroup}>
                                                    <div class={styles.platformGroupTitle}>
                                                        <span class={styles.dialogPlatformIcon}>{group.icon({})}</span> {group.title}
                                                    </div>
                                                    <div class={styles.platformLinks}>
                                                        <For each={group.builds}>
                                                            {([key, data]) => (
                                                                <a href={data.url} class={styles.platformLink}>
                                                                    <span class={styles.platformName}>{archLabel(key)}</span>
                                                                    <span class={styles.platformMeta}>{group.meta}</span>
                                                                </a>
                                                            )}
                                                        </For>
                                                    </div>
                                                </div>
                                            )}
                                        </For>
                                    </div>
                                </Show>
                                <button class={styles.closeBtn} onClick={() => setShowOtherPlatforms(false)}>Close</button>
                            </Motion>
                        </Motion>
                    </Show>
                </Presence>
            </Portal>
        </>
    );
}

export function DirectDownloadButton(props: { class?: string; children: any }) {
    const [platformInfo, setPlatformInfo] = createSignal(getPlatformInfo());
    const [latestRelease] = createResource(fetchLatestRelease);

    onMount(() => {
        detectPlatformInfo().then(setPlatformInfo);
    });

    const downloadUrl = () => {
        const release = latestRelease();
        if (!release) return null;
        const key = getPlatformKey(platformInfo().platform, platformInfo().arch);
        return release.platforms[key]?.url || null;
    };

    return (
        <Show
            when={downloadUrl()}
            fallback={<a class={props.class} href="#install">{props.children}</a>}
        >
            {(url) => (
                <a class={props.class} href={url()} download="">
                    {props.children}
                </a>
            )}
        </Show>
    );
}
