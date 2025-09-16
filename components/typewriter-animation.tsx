
'use client';

import { useState, useEffect } from 'react';

interface TypewriterAnimationProps {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export default function TypewriterAnimation({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
  className = ''
}: TypewriterAnimationProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausing, setIsPausing] = useState(false);

  useEffect(() => {
    const targetText = texts[currentTextIndex];
    
    if (isPausing) {
      const pauseTimeout = setTimeout(() => {
        setIsPausing(false);
        setIsDeleting(true);
      }, pauseDuration);
      
      return () => clearTimeout(pauseTimeout);
    }

    if (!isDeleting && currentText !== targetText) {
      // Typing
      const typingTimeout = setTimeout(() => {
        setCurrentText(targetText.slice(0, currentText.length + 1));
      }, typingSpeed);
      
      return () => clearTimeout(typingTimeout);
    } else if (!isDeleting && currentText === targetText) {
      // Pause before deleting
      setIsPausing(true);
    } else if (isDeleting && currentText !== '') {
      // Deleting
      const deletingTimeout = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1));
      }, deletingSpeed);
      
      return () => clearTimeout(deletingTimeout);
    } else if (isDeleting && currentText === '') {
      // Move to next text
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }
  }, [currentText, currentTextIndex, isDeleting, isPausing, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse text-luxury-gold">|</span>
    </span>
  );
}
