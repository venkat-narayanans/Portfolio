import React, { useState, useEffect, useRef } from 'react';

export interface TextTypeProps {
  text: string | string[];
  typingSpeed?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  loop?: boolean;
  className?: string;
  onAnimationComplete?: () => void;
}

export const TextType: React.FC<TextTypeProps> = ({
  text,
  typingSpeed = 75,
  pauseDuration = 1500,
  deletingSpeed = 40,
  showCursor = true,
  cursorCharacter = '|',
  loop,
  className = '',
  onAnimationComplete,
}) => {
  const textArray = Array.isArray(text) ? text : [text];
  const isLooping = loop !== undefined ? loop : textArray.length > 1;

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const hasFiredRef = useRef(false);

  // Reset completion ref if text changes
  useEffect(() => {
    hasFiredRef.current = false;
  }, [text]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fullText = textArray[currentTextIndex] || '';

    if (!isDeleting) {
      if (displayedText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length + 1));
        }, typingSpeed);
      } else if (!isLooping) {
        if (!hasFiredRef.current) {
          hasFiredRef.current = true;
          if (onAnimationComplete) {
            onAnimationComplete();
          }
        }
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex, textArray, typingSpeed, pauseDuration, deletingSpeed, isLooping, onAnimationComplete]);

  return (
    <span className={`inline-block ${className}`}>
      <span>{displayedText}</span>
      {showCursor && (
        <span className="animate-pulse font-normal ml-0.5 opacity-80 text-sky-400">
          {cursorCharacter}
        </span>
      )}
    </span>
  );
};

export default TextType;
