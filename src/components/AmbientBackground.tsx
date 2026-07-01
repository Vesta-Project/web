import { Component } from "solid-js";
import styles from "./AmbientBackground.module.css";

const AmbientBackground: Component = () => (
	<div class={styles.root} aria-hidden="true">
		<div class={styles.base} />
		<div class={`${styles.orb} ${styles.orbTeal}`} />
		<div class={`${styles.orb} ${styles.orbCyan}`} />
		<div class={`${styles.orb} ${styles.orbOrange}`} />
		<div class={`${styles.orb} ${styles.orbPurple}`} />
		<div class={styles.grid} />
	</div>
);

export default AmbientBackground;
