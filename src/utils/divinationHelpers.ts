import { allTarotCards } from './divinationAlgorithms/tarot';
import { TAROT } from '../constants';
import type { DivinationResult } from '../types';

export const generateResult = (type: string): DivinationResult => {
  switch (type) {
    case 'iChing':
      return {
        hexagram: Math.floor(Math.random() * 64) + 1,
        changingLines: Array.from({ length: 6 }, () => Math.random() > 0.5),
      };
    case 'tarot':
      return {
        cards: Array.from({ length: 3 }, () => {
          const randomCard = allTarotCards[Math.floor(Math.random() * allTarotCards.length)];
          return { ...randomCard, reversed: Math.random() < TAROT.REVERSED_CHANCE };
        }),
      };
    case 'qianShi':
      return { signNumber: Math.floor(Math.random() * 100) + 1 };
    case 'plumFlower':
      const upperYao = Array.from({ length: 3 }, () => Math.floor(Math.random() * 2));
      const lowerYao = Array.from({ length: 3 }, () => Math.floor(Math.random() * 2));
      const hexagramBinary = upperYao.concat(lowerYao).join('');
      const hexagramNumber = parseInt(hexagramBinary, 2) + 1;
      return { upperYao, lowerYao, hexagram: hexagramNumber };
    default:
      return { data: 'result' };
  }
};

export const generateInterpretation = (): string => {
  const interpretations = [
    '这是一个积极的征象，预示着成功和好运即将到来。保持积极的心态，机会就在眼前。',
    '需要保持耐心，时机成熟时自然会有所收获。不要急躁，顺应自然的节奏。',
    '建议您多关注内心的声音，答案就在您心中。静下心来思考，您会找到方向。',
    '这是一个转折点，需要做出重要的决定。仔细权衡利弊，相信您的直觉。',
    '保持积极的心态，困难只是暂时的。坚持下去，光明就在前方。',
  ];
  return interpretations[Math.floor(Math.random() * interpretations.length)];
};