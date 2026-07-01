import { JSX } from "solid-js";
import { Title, Meta, Link } from "@solidjs/meta";
import AmbientBackground from "./AmbientBackground";
import styles from "./PageLayout.module.css";

interface PageLayoutProps {
	children: JSX.Element;
	title: string;
	description?: string;
}

export default function PageLayout(props: PageLayoutProps) {
	return (
		<main class={styles.landingPage}>
			<Title>{props.title}</Title>
			<Meta name="description" content={props.description || "The next generation Minecraft launcher built with Rust. High performance, modern UI, and advanced modding features."} />

			<Meta property="og:title" content={props.title} />
			<Meta property="og:description" content={props.description || "The next generation Minecraft launcher built with Rust."} />
			<Meta property="og:type" content="website" />
			<Meta property="og:image" content="/vesta.png" />
			<Meta name="twitter:card" content="summary_large_image" />
			<Meta name="twitter:title" content={props.title} />
			<Meta name="twitter:description" content={props.description || "The next generation Minecraft launcher built with Rust."} />
			<Meta name="twitter:image" content="/vesta.png" />

			<Link rel="icon" type="image/x-icon" href="/favicon.ico" />
			<Link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
			<Link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

			<AmbientBackground />
			{props.children}
		</main>
	);
}
