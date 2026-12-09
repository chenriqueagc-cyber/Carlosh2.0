import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';

gsap.registerPlugin(GSAPSplitText);

export function SplitText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;

    // Conserva os espaços como nós de texto durante a animação.
    const words = text.split(' ').map((word) => {
      const span = document.createElement('span');
      span.className = 'name-word';
      span.textContent = word;
      return span;
    });
    el.replaceChildren(...words.flatMap((word, index) => index ? [' ', word] : [word]));
    const split = GSAPSplitText.create(words, {
      type: 'chars', charsClass: 'name-letter', tag: 'span', aria: 'none',
    });
    split.chars.forEach((letter, index) => {
      (letter as HTMLElement).style.setProperty('--letter', String(index));
    });
    const restore = () => {
      split.revert();
      el.textContent = text;
      el.removeEventListener('animationend', onEnd);
      preference.removeEventListener('change', restore);
    };
    const onEnd = (event: AnimationEvent) => {
      if (event.target === split.chars.at(-1)) restore();
    };
    el.addEventListener('animationend', onEnd);
    preference.addEventListener('change', restore);
    return restore;
  }, [text]);

  return <span ref={ref}>{text}</span>;
}
