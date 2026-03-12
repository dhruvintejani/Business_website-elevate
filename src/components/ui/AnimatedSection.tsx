import React from 'react';
import { cn } from '../../utils/cn';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

type AnimationType = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  animation = 'fade-up',
  delay = 0,
  className,
}) => {
  const { ref, isVisible } = useScrollAnimation();

  const animations: Record<AnimationType, string> = {
    'fade-up': 'animate-fade-in-up',
    'fade-in': 'animate-fade-in',
    'slide-left': 'animate-slide-in-left',
    'slide-right': 'animate-slide-in-right',
    'scale': 'animate-scale-in',
  };

  const delayClasses: Record<number, string> = {
    0: '',
    100: 'animation-delay-100',
    200: 'animation-delay-200',
    300: 'animation-delay-300',
    400: 'animation-delay-400',
    500: 'animation-delay-500',
    600: 'animation-delay-600',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'opacity-0',
        isVisible && animations[animation],
        isVisible && delayClasses[delay],
        className
      )}
      style={{ animationFillMode: 'forwards' }}
    >
      {children}
    </div>
  );
};
