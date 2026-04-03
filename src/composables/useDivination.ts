import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDivinationStore } from '../store/divination';
import { useHistoryStore } from '../store/history';
import { generateResult, generateInterpretation } from '../utils/divinationHelpers';
import { allTarotCards } from '../utils/divinationAlgorithms/tarot';
import type { DivinationResult, DivinationDetails, TarotCard, DivinationRecord } from '../types';

export function useDivination() {
  const route = useRoute();
  const router = useRouter();
  const divinationStore = useDivinationStore();
  const historyStore = useHistoryStore();

  const typeId = computed(() => route.params.type as string);
  const userQuestion = ref('');
  const isProcessing = ref(false);
  const progress = ref(0);
  const divinationResult = ref<DivinationResult | null>(null);
  const divinationDetails = ref<DivinationDetails | null>(null);

  const hasSpecialAnimation = computed(() => {
    return ['tarot', 'iChing', 'qianShi', 'plumFlower'].includes(typeId.value);
  });

  const currentDivination = computed(() => {
    if (!typeId.value) return null;
    return divinationStore.getDivinationTypeById(typeId.value);
  });

  const startDivination = () => {
    if (!typeId.value) {
      router.push('/divination');
      return;
    }

    isProcessing.value = true;
    progress.value = 0;
    divinationResult.value = null;
    divinationDetails.value = null;

    if (!hasSpecialAnimation.value) {
      const progressInterval = setInterval(() => {
        progress.value += Math.random() * 10;
        if (progress.value >= 100) {
          progress.value = 100;
          clearInterval(progressInterval);
        }
      }, 200);

      setTimeout(() => {
        clearInterval(progressInterval);
        completeDivination();
      }, 5000);
    }
  };

  const onTarotComplete = async (cards: (TarotCard & { reversed: boolean; meaning?: string })[]) => {
    const { performTarotDivination } = await import('../utils/divinationAlgorithms/tarot');
    divinationResult.value = { cards };
    const tarotResult = performTarotDivination(userQuestion.value, 'three');

    const updatedCards = cards.map(card => {
      const originalCard = allTarotCards.find(c => c.number === card.number);
      return {
        ...card,
        meaning: card.reversed
          ? originalCard?.reversed || '逆位含义未知'
          : originalCard?.meaning || card.meaning,
      };
    });

    divinationDetails.value = {
      cards: updatedCards,
      interpretation: tarotResult.interpretation,
    };

    setTimeout(() => completeDivination(), 2000);
  };

  const onIChingComplete = async (result: { yao: number[]; changingLines: boolean[]; hexagramNumber: number }) => {
    const { getHexagramByNumber } = await import('../data/hexagrams');
    divinationResult.value = {
      hexagram: result.hexagramNumber,
      changingLines: result.changingLines,
    };

    const hexagramData = getHexagramByNumber(result.hexagramNumber);
    divinationDetails.value = {
      yao: result.yao,
      changingLines: result.changingLines,
      hexagramData,
    };

    setTimeout(() => completeDivination(), 2000);
  };

  const onQianShiComplete = async (qianNumber: number) => {
    const { performQianShiDivination } = await import('../utils/divinationAlgorithms/qianShi');
    divinationResult.value = { signNumber: qianNumber };
    const fullResult = performQianShiDivination();
    divinationDetails.value = { poemData: fullResult.poem };
    setTimeout(() => completeDivination(), 2000);
  };

  const onPlumFlowerComplete = async (result: { upperYao: number[]; lowerYao: number[]; hexagramNumber: number }) => {
    const { performPlumFlowerDivination } = await import('../utils/divinationAlgorithms/plumFlower');
    const firstNumber = result.upperYao[0] === 1 ? 3 : 1 + (result.upperYao[1] === 1 ? 30 : 10) + (result.upperYao[2] === 1 ? 300 : 100);
    const secondNumber = result.lowerYao[0] === 1 ? 3 : 1 + (result.lowerYao[1] === 1 ? 30 : 10) + (result.lowerYao[2] === 1 ? 300 : 100);

    const plumFlowerResult = performPlumFlowerDivination(firstNumber, secondNumber);
    divinationResult.value = {
      upperYao: result.upperYao,
      lowerYao: result.lowerYao,
      hexagram: result.hexagramNumber,
    };

    divinationDetails.value = {
      upperYao: result.upperYao,
      lowerYao: result.lowerYao,
      hexagramName: plumFlowerResult.hexagramName,
      hexagramImage: plumFlowerResult.hexagramImage,
      interpretation: plumFlowerResult.interpretation,
    };

    setTimeout(() => completeDivination(), 2000);
  };

  const completeDivination = () => {
    if (!typeId.value) {
      router.push('/divination');
      return;
    }

    let finalResult = divinationResult.value;
    if (typeId.value === 'tarot' && divinationDetails.value?.cards) {
      finalResult = { cards: divinationDetails.value.cards };
    } else if (!finalResult) {
      finalResult = generateResult(typeId.value);
      if (typeId.value === 'tarot' && finalResult.cards) {
        finalResult.cards = finalResult.cards.map(card => {
          const originalCard = allTarotCards.find(c => c.number === card.number);
          return {
            ...card,
            meaning: card.reversed
              ? originalCard?.reversed || '逆位含义未知'
              : originalCard?.meaning || card.meaning,
          };
        });
      }
    }

    const result: DivinationRecord = {
      id: Date.now().toString(),
      type: typeId.value,
      question: userQuestion.value,
      result: finalResult,
      timestamp: Date.now(),
      interpretation: generateInterpretation(),
      details: divinationDetails.value || {},
    };

    divinationStore.setResult(result);
    historyStore.addRecord(result);
    router.push(`/divination/${typeId.value}/result`);
  };

  const goHome = () => router.push('/divination');

  const handleAnimationStart = () => console.log('塔罗牌动画开始');
  const handleAnimationComplete = () => console.log('塔罗牌动画完成');
  const handleParticleComplete = () => console.log('粒子效果完成');

  return {
    typeId,
    userQuestion,
    isProcessing,
    progress,
    hasSpecialAnimation,
    currentDivination,
    startDivination,
    onTarotComplete,
    onIChingComplete,
    onQianShiComplete,
    onPlumFlowerComplete,
    completeDivination,
    goHome,
    handleAnimationStart,
    handleAnimationComplete,
    handleParticleComplete,
  };
}