import { useEffect, useState } from "react";

const phrases = [
  "Hello there! What can I do for you?",
  "I do front-end development", "I do mobile apps", "I do back-end development",
  "I do SEO", "I speak HTML5", "I speak CSS3", "I speak Sass",
  "I speak JavaScript/ES6", "I speak TypeScript", "I speak EJS", "I speak JSX",
  "I speak Flutter", "I speak SQL", "I speak NoSQL",
];
const staticText = phrases[0];

export function useTypewriter(running: boolean) {
  const [text, setText] = useState(staticText);

  useEffect(() => {
    if (!running) return;
    let timer: number;
    let index = 0;
    let length = 0;
    let deleting = false;

    function tick() {
      const phrase = phrases[index];
      length += deleting ? -1 : 1;
      setText(phrase.slice(0, length));
      let delay = deleting ? 30 : 55;
      if (!deleting && length === phrase.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && length === 0) {
        index = (index + 1) % phrases.length;
        deleting = false;
        delay = 160;
      } else if (!deleting && index === 0 && length === "Hello there!".length) {
        delay = 500;
      }
      timer = window.setTimeout(tick, delay);
    }
    timer = window.setTimeout(tick, 1500);
    return () => window.clearTimeout(timer);
  }, [running]);

  return running ? text : staticText;
}
