import { Component, For, createSignal } from 'solid-js';
import styles from './FAQ.module.css';
import { FeatureIcon } from './Icons';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'What account types does Vesta support?',
    answer: 'Vesta supports Microsoft accounts through OAuth and a temporary Guest Mode for browsing the launcher without saving changes.'
  },
  {
    question: 'Can it handle modded instances?',
    answer: 'Yes. Instances can keep separate mods, resource packs, shader packs, configs, saves, Java settings, memory limits, and optional modpack linkage.'
  },
  {
    question: 'Which modloaders and sources are represented?',
    answer: 'The launcher docs and UI reference Fabric, Forge, NeoForge, Quilt, Modrinth, CurseForge, resource packs, shaders, datapacks, worlds, and launcher imports.'
  }
];

export const FAQ: Component = () => {
  return (
    <section class={styles.section}>
      <h2 class={styles.title}>Frequently Asked Questions</h2>
      <div class={styles.list}>
        <For each={FAQS}>
          {(item) => {
            const [isOpen, setIsOpen] = createSignal(false);
            return (
              <div class={styles.item}>
                <button 
                  class={styles.question} 
                  onClick={() => setIsOpen(!isOpen())}
                  aria-expanded={isOpen()}
                >
                  {item.question}
                  <FeatureIcon.Plus class={styles.arrow} classList={{ [styles.open]: isOpen() }} />
                </button>
                <div class={styles.answerWrapper} classList={{ [styles.show]: isOpen() }}>
                  <p class={styles.answer}>{item.answer}</p>
                </div>
              </div>
            );
          }}
        </For>
      </div>
    </section>
  );
};
