import { clientOnly } from "@solidjs/start";
import { For } from "solid-js";
import CurseForgeIcon from "../assets/curseforge.svg";
import FabricLogo from "../assets/fabricmc-logo-colored.svg";
import ForgeLogo from "../assets/forge-logo-colored.svg";
import featureCrash from "../assets/feature-crash.svg?url";
import featureImport from "../assets/feature-import.svg?url";
import featureInstances from "../assets/feature-instance-stack.svg?url";
import featureResources from "../assets/feature-resources.svg?url";
import featureTheming from "../assets/feature-theming.svg?url";
import featureUpdates from "../assets/feature-updates.svg?url";
import { DiscordIcon, FeatureIcon, GithubIcon, XIcon, YoutubeIcon } from "../components/Icons";
import { LauncherPreview } from "../components/LauncherPreview";
import { PlaySection, type PlayPillar } from "../components/PlaySection";
import ModrinthIcon from "../assets/modrinth.svg";
import NeoForgeLogo from "../assets/neoforged-logo-colored.svg";
import PageLayout from "../components/PageLayout";
import QuiltLogo from "../assets/quiltmc-logo-colored.svg";
import styles from "./index.module.css";

const CtaGroup = clientOnly(() => import("../components/CtaGroup"));
const DirectDownloadButton = clientOnly(() => import("../components/CtaGroup").then((mod) => ({ default: mod.DirectDownloadButton })));

const LOADERS = [
	{ name: "Fabric", icon: FabricLogo },
	{ name: "Forge", icon: ForgeLogo },
	{ name: "NeoForge", icon: NeoForgeLogo },
	{ name: "Quilt", icon: QuiltLogo }
];

const PLAY_PILLARS: PlayPillar[] = [
	{
		title: "Instances",
		tagline: "Keep mods, saves, configs, Java, and memory separate for each setup.",
		chips: ["Isolated folders", "Per-instance settings"],
		icon: "Stack",
		image: featureInstances,
		imageAlt: "Instance management in Vesta",
		tone: "teal",
		wide: true
	},
	{
		title: "Browse resources",
		tagline: "Find modpacks, mods, shaders, worlds, and resource packs from Modrinth and CurseForge.",
		chips: ["Mods", "Packs", "Shaders"],
		icon: "Mod",
		image: featureResources,
		imageAlt: "Resource browsing in Vesta",
		tone: "orange"
	},
	{
		title: "Advanced theming",
		tagline: "Use presets and appearance controls without digging through files.",
		chips: ["Presets", "Appearance"],
		icon: "Theme",
		image: featureTheming,
		imageAlt: "Theme customization in Vesta",
		tone: "blue"
	},
	{
		title: "Crash detection",
		tagline: "When a launch fails, Vesta helps you understand what happened.",
		chips: ["Launch failures", "Recovery"],
		icon: "Crash",
		image: featureCrash,
		imageAlt: "Crash recovery in Vesta",
		tone: "violet"
	},
	{
		title: "Safer updates",
		tagline: "Update modpacks while protecting the changes you made locally.",
		chips: ["Staged updates", "Local changes"],
		icon: "Download",
		image: featureUpdates,
		imageAlt: "Modpack updates in Vesta",
		tone: "teal"
	}
];

export default function Home() {
	return (
		<PageLayout title="Vesta Launcher | Modern Minecraft Launcher">
			<nav class={styles.nav} aria-label="Primary">
				<a href="/" class={styles.navBrand} aria-label="Vesta home">
					<img src="/vesta-full.png" alt="" />
				</a>
				<div class={styles.navActions}>
					<a href="https://github.com/vesta-project/launcher" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class={styles.navIcon}>
						<GithubIcon width={18} height={18} />
					</a>
					<a href="https://discord.gg/mgP9H568U5" target="_blank" rel="noopener noreferrer" aria-label="Discord" class={styles.navIcon}>
						<DiscordIcon width={18} height={18} />
					</a>
					<a href="https://x.com/vestalauncher" target="_blank" rel="noopener noreferrer" aria-label="X" class={styles.navIcon}>
						<XIcon width={17} height={17} />
					</a>
					<a href="https://www.youtube.com/@vestaproject" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class={styles.navIcon}>
						<YoutubeIcon width={19} height={19} />
					</a>
				</div>
			</nav>

			<section class={styles.heroContent}>
				<div class={styles.mainCta}>
					<h1 class={styles.title}>The launcher for modded Minecraft.</h1>
					<p class={styles.subtitle}>
						Manage instances, install packs, browse resources, and launch cleanly across Windows, macOS, and Linux.
					</p>
					<div id="install" class={styles.installPanel}>
						<CtaGroup />
					</div>
				</div>
				<div class={styles.heroPreview}>
					<div class={styles.heroReveal}>
						<LauncherPreview />
					</div>
				</div>
			</section>

			<section class={styles.playSection} aria-labelledby="play-heading">
				<header class={styles.sectionHeader}>
					<p class={styles.sectionEyebrow}>Features</p>
					<h2 id="play-heading">Everything modded Minecraft needs.</h2>
					<p class={styles.sectionLead}>Concrete tools for installing, organizing, updating, and fixing your setup.</p>
				</header>
				<PlaySection pillars={PLAY_PILLARS} />
				<p class={styles.featureMore}>and many more</p>
			</section>

			<section class={styles.ecosystemSection} aria-label="Resource platforms">
				<article class={styles.browseCard}>
					<div class={styles.browseCopy}>
						<h2>Download from the best platforms.</h2>
						<p>Modpacks, resource packs, shaders, worlds, and mods from Modrinth and CurseForge.</p>
					</div>
					<div class={styles.browseLogos}>
						<a href="https://modrinth.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Modrinth">
							<ModrinthIcon class={styles.modrinthLogo} />
						</a>
						<a href="https://www.curseforge.com/minecraft" target="_blank" rel="noopener noreferrer" aria-label="Open CurseForge">
							<CurseForgeIcon class={styles.curseForgeLogo} />
						</a>
					</div>
				</article>
			</section>

			<section class={`${styles.loaderSection} ${styles.sectionCenter}`}>
				<h2>Supports all major modloaders.</h2>
				<div class={styles.loaderGrid}>
					<For each={LOADERS}>
						{(loader) => (
							<div class={styles.loaderCard}>
								<loader.icon aria-hidden="true" />
								<span>{loader.name}</span>
							</div>
						)}
					</For>
				</div>
			</section>

			<section class={styles.importSection} aria-labelledby="import-heading">
				<div class={styles.importBand}>
					<div class={styles.importCopy}>
						<p class={styles.sectionEyebrow}>Migrate in seconds</p>
						<h2 id="import-heading">Move into Vesta fast.</h2>
						<p>Bring existing worlds, mods, packs, and settings from your current launcher without starting over.</p>
						<DirectDownloadButton class={styles.importSupport}>Download now</DirectDownloadButton>
					</div>
					<div class={styles.importVisual} aria-hidden="true">
						<img src={featureImport} alt="" loading="lazy" decoding="async" />
					</div>
				</div>
			</section>

			<footer class={styles.footer}>
				<div class={styles.footerBrand}>
					<img src="/vesta-full.png" alt="Vesta" />
					<p>Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.</p>
					<p>© {new Date().getFullYear()} Vesta Project</p>
				</div>
				<div class={styles.footerLinks}>
					<div>
						<h3>Platform</h3>
						<a href="#install">Download</a>
						<a href="https://github.com/vesta-project/launcher/releases" target="_blank" rel="noopener noreferrer">Releases</a>
					</div>
					<div>
						<h3>Community</h3>
						<a href="https://discord.gg/mgP9H568U5" target="_blank" rel="noopener noreferrer">Discord</a>
						<a href="https://github.com/vesta-project/launcher" target="_blank" rel="noopener noreferrer">GitHub</a>
						<a href="https://x.com/vestalauncher" target="_blank" rel="noopener noreferrer">X</a>
						<a href="https://www.youtube.com/@vestaproject" target="_blank" rel="noopener noreferrer">YouTube</a>
					</div>
					<div>
						<h3>Legal</h3>
						<span>Open source</span>
						<span>Local-first data</span>
					</div>
				</div>
			</footer>
		</PageLayout>
	);
}
