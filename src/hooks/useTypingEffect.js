import { useEffect, useState } from "react";

/* Types each word, pauses, deletes it, then moves to the next. */
export default function useTypingEffect(words) {
  const [text, setText] = useState("");

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (!deleting) {
        setText(currentWord.substring(0, charIndex + 1));
        charIndex++;

        if (charIndex === currentWord.length) {
          deleting = true;
          timer = setTimeout(typeEffect, 1300);
          return;
        }
      } else {
        setText(currentWord.substring(0, charIndex - 1));
        charIndex--;

        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      timer = setTimeout(typeEffect, deleting ? 60 : 100);
    }

    typeEffect();

    return () => clearTimeout(timer);
  }, [words]);

  return text;
}
