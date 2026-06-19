import { useState, useEffect } from 'react';

export function useTypingEffect(words: string[], typingSpeed = 80, deletingSpeed = 50, pauseDuration = 2000) {
  const [currentWord, setCurrentWord] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentWord(word.substring(0, currentWord.length + 1));
        if (currentWord.length === word.length) {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        setCurrentWord(word.substring(0, currentWord.length - 1));
        if (currentWord.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentWord, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return currentWord;
}
