import { Component } from 'solid-js';
import launcherImage from '../assets/launcher-image.webp';
import styles from './LauncherPreview.module.css';

export const LauncherPreview: Component = () => {
  return (
    <div class={styles.container}>
      <div class={styles.previewFrame}>
        <div class={styles.glassInner}>
          <img
            src={launcherImage}
            alt="Vesta Launcher screenshot"
            class={styles.launcherImage}
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};
