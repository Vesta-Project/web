import { For, onCleanup, onMount, createSignal } from "solid-js";
import { FeatureIcon } from "./Icons";
import styles from "./PlaySection.module.css";

export type PlayPillar = {
	title: string;
	tagline: string;
	chips: string[];
	icon: keyof typeof FeatureIcon;
	image: string;
	imageAlt: string;
	tone: "teal" | "blue" | "violet" | "orange";
	wide?: boolean;
};

interface PlaySectionProps {
	pillars: PlayPillar[];
}

function FeatureRow(props: { pillar: PlayPillar }) {
	const [inView, setInView] = createSignal(false);
	let rowEl: HTMLElement | undefined;

	onMount(() => {
		if (typeof IntersectionObserver === "undefined") {
			setInView(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				setInView(true);
				observer.disconnect();
			},
			{ threshold: 0.32, rootMargin: "0px 0px -8% 0px" }
		);

		if (rowEl) observer.observe(rowEl);
		onCleanup(() => observer.disconnect());
	});

	return (
		<article
			ref={rowEl}
			classList={{
				[styles.card]: true,
				[styles[props.pillar.tone]]: true,
				[styles.wide]: !!props.pillar.wide,
				[styles.inView]: inView()
			}}
		>
			<div class={styles.copy}>
				<div class={styles.copyLead}>
					<div class={styles.heading}>
						<span class={styles.icon} aria-hidden="true">
							{FeatureIcon[props.pillar.icon]({ width: 22, height: 22 })}
						</span>
						<h3>{props.pillar.title}</h3>
					</div>
					<p class={styles.tagline}>{props.pillar.tagline}</p>
				</div>
				<ul class={styles.chips} aria-label={`${props.pillar.title} highlights`}>
					<For each={props.pillar.chips}>
						{(chip) => <li>{chip}</li>}
					</For>
				</ul>
			</div>
			<div class={styles.visual}>
				<img src={props.pillar.image} alt={props.pillar.imageAlt} loading="lazy" decoding="async" />
			</div>
		</article>
	);
}

export function PlaySection(props: PlaySectionProps) {
	return (
		<div class={styles.list}>
			<For each={props.pillars}>{(pillar) => <FeatureRow pillar={pillar} />}</For>
		</div>
	);
}
