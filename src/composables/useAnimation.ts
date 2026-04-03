import { ref, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { AnimationController } from '../utils/animations/animationController';

export function useAnimation() {
  const animationArea = ref<HTMLElement | null>(null);
  const animationController = ref<AnimationController | null>(null);
  const isAnimating = ref(false);

  const initAnimationController = (container: HTMLElement) => {
    animationArea.value = container;
    animationController.value = new AnimationController(container);
  };

  const shuffleAnimation = async (duration: number = 1.5) => {
    if (!animationController.value) return;
    isAnimating.value = true;
    try {
      await animationController.value.shuffleAnimation(duration);
    } finally {
      isAnimating.value = false;
    }
  };

  const drawCardAnimation = async (
    element: HTMLElement,
    targetX: number,
    targetY: number,
    rotation: number,
    duration: number = 0.8
  ) => {
    if (!animationController.value) return;
    isAnimating.value = true;
    try {
      await animationController.value.drawCardAnimation(element, targetX, targetY, rotation, duration);
    } finally {
      isAnimating.value = false;
    }
  };

  const flipCardAnimation = async (element: HTMLElement, duration: number = 0.8) => {
    if (!animationController.value) return;
    isAnimating.value = true;
    try {
      await animationController.value.flipCardAnimation(element, duration);
    } finally {
      isAnimating.value = false;
    }
  };

  const completeAnimation = async (cards: HTMLElement[]) => {
    if (!animationController.value) return;
    isAnimating.value = true;
    try {
      await animationController.value.completeAnimation(cards);
    } finally {
      isAnimating.value = false;
    }
  };

  const fadeIn = (element: HTMLElement, duration: number = 1) => {
    gsap.from(element, {
      duration,
      opacity: 0,
      y: 50,
      ease: 'power2.out',
    });
  };

  const fadeOut = (element: HTMLElement, duration: number = 0.5) => {
    return new Promise<void>(resolve => {
      gsap.to(element, {
        duration,
        opacity: 0,
        y: -50,
        ease: 'power2.in',
        onComplete: resolve,
      });
    });
  };

  const pulseAnimation = (element: HTMLElement, duration: number = 2) => {
    gsap.to(element, {
      scale: 1.05,
      duration: duration / 2,
      yoyo: true,
      repeat: -1,
      ease: 'power1.inOut',
    });
  };

  const stopPulseAnimation = (element: HTMLElement) => {
    gsap.killTweensOf(element);
    gsap.to(element, {
      scale: 1,
      duration: 0.3,
      ease: 'power1.out',
    });
  };

  onUnmounted(() => {
    if (animationController.value) {
      animationController.value.destroy();
    }
  });

  return {
    animationArea,
    isAnimating,
    initAnimationController,
    shuffleAnimation,
    drawCardAnimation,
    flipCardAnimation,
    completeAnimation,
    fadeIn,
    fadeOut,
    pulseAnimation,
    stopPulseAnimation,
  };
}