<template>
  <div class="divination-process">
    <div class="content">
      <h1>{{ getDivinationTitle(divinationType) }}</h1>
      
      <!-- 问题输入 -->
      <div class="question-section">
        <h2>请输入您的问题</h2>
        <textarea
          v-model="question"
          placeholder="请输入您想要占卜的问题..."
          class="question-input"
        ></textarea>
      </div>
      
      <!-- 占卜选项 -->
      <div v-if="divinationType === 'tarot'" class="options-section">
        <h2>选择牌阵</h2>
        <div class="tarot-spreads">
          <button
            v-for="spread in tarotSpreads"
            :key="spread.value"
            class="spread-button"
            :class="{ active: selectedSpread === spread.value }"
            @click="selectedSpread = spread.value"
          >
            {{ spread.label }}
          </button>
        </div>
      </div>
      
      <!-- 开始占卜按钮 -->
      <button
        class="start-button"
        @click="startDivination"
        :disabled="isProcessing"
      >
        {{ isProcessing ? '占卜中...' : '开始占卜' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDivinationStore } from '../store/divination';
import { performTarotDivination } from '../utils/divinationAlgorithms/tarot';
import { performIChingDivination } from '../utils/divinationAlgorithms/iChing';
import { performQianShiDivination } from '../utils/divinationAlgorithms/qianShi';
import { getHexagramByNumber, getHexagramInterpretation } from '../data/hexagrams';

const route = useRoute();
const router = useRouter();
const divinationStore = useDivinationStore();

const divinationType = computed(() => route.params.type as string);
const question = ref('');
const isProcessing = ref(false);

// 塔罗牌牌阵选项
const tarotSpreads = [
  { value: 'single', label: '单牌' },
  { value: 'three', label: '三牌' },
  { value: 'five', label: '五牌' }
];
const selectedSpread = ref('three');

const getDivinationTitle = (type: string) => {
  const titles: Record<string, string> = {
    'yi-jing': '易经六十四卦',
    'tarot': '塔罗牌',
    'qian-shi': '签诗',
    'plum-blossom': '梅花易数'
  };
  return titles[type] || '占卜';
};

// 执行梅花易数占卜
const performPlumBlossomDivination = (firstNumber: number, secondNumber: number) => {
  // 生成上卦的三个爻
  const upperYao = [
    firstNumber % 3 === 0 ? 1 : 0,
    Math.floor(firstNumber / 10) % 3 === 0 ? 1 : 0,
    Math.floor(firstNumber / 100) % 3 === 0 ? 1 : 0,
  ];

  // 生成下卦的三个爻
  const lowerYao = [
    secondNumber % 3 === 0 ? 1 : 0,
    Math.floor(secondNumber / 10) % 3 === 0 ? 1 : 0,
    Math.floor(secondNumber / 100) % 3 === 0 ? 1 : 0,
  ];

  // 计算卦象编号
  const upperBinary = upperYao.map(y => y.toString()).join('');
  const lowerBinary = lowerYao.map(y => y.toString()).join('');
  const hexagramBinary = upperBinary + lowerBinary;
  const hexagramNumber = parseInt(hexagramBinary, 2) + 1;

  // 获取卦象信息
  const hexagram = getHexagramByNumber(hexagramNumber);

  // 生成卦象图像（爻位表示）
  const generateHexagramImage = (upperYao: number[], lowerYao: number[]) => {
    const getYaoSymbol = (yao: number) => {
      return yao === 1 ? '━━━━━' : '━ ━ ━';
    };

    // 上卦
    const upperTrigram = upperYao.map(yao => getYaoSymbol(yao)).join('\n');

    // 下卦
    const lowerTrigram = lowerYao.map(yao => getYaoSymbol(yao)).join('\n');

    return `${upperTrigram}\n${lowerTrigram}`;
  };

  const hexagramImage = generateHexagramImage(upperYao, lowerYao);

  // 获取卦象解读
  const interpretation = getHexagramInterpretation(hexagramNumber);

  return {
    upperYao,
    lowerYao,
    hexagramNumber,
    hexagramName: hexagram ? hexagram.chineseName : `第${hexagramNumber}卦`,
    hexagramImage,
    interpretation,
  };
};

const startDivination = async () => {
  isProcessing.value = true;
  
  try {
    let result: any;
    
    switch (divinationType.value) {
      case 'tarot':
        result = performTarotDivination(question.value, selectedSpread.value as any);
        break;
      case 'yi-jing':
        result = performIChingDivination();
        break;
      case 'qian-shi':
        result = performQianShiDivination();
        break;
      case 'plum-blossom':
        // 为梅花易数生成两个随机数
        const firstNumber = Math.floor(Math.random() * 1000);
        const secondNumber = Math.floor(Math.random() * 1000);
        result = performPlumBlossomDivination(firstNumber, secondNumber);
        break;
      default:
        throw new Error('未知的占卜类型');
    }
    
    // 保存结果到store
    divinationStore.setResult({
      type: divinationType.value,
      question: question.value,
      result: result,
      timestamp: new Date().toISOString()
    });
    
    // 跳转到结果页面
    router.push('/result');
  } catch (error) {
    console.error('占卜过程中发生错误:', error);
    alert('占卜过程中发生错误，请重试');
  } finally {
    isProcessing.value = false;
  }
};
</script>

<style scoped>
.divination-process {
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 80px;
}

.content {
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

h1 {
  color: #00f0ff;
  text-align: center;
  margin-bottom: 40px;
  font-size: 32px;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

h2 {
  color: #fff;
  margin-bottom: 15px;
  font-size: 20px;
  font-weight: 600;
}

.question-section {
  margin-bottom: 40px;
}

.question-input {
  width: 100%;
  padding: 20px;
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  color: #fff;
  font-size: 16px;
  resize: vertical;
  min-height: 120px;
}

.question-input::placeholder {
  color: #999;
}

.options-section {
  margin-bottom: 40px;
}

.tarot-spreads {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.spread-button {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  padding: 10px 20px;
  border-radius: 4px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}

.spread-button:hover {
  border-color: #00f0ff;
}

.spread-button.active {
  background: linear-gradient(135deg, #00f0ff, #0066ff);
  color: #0c0c14;
  font-weight: bold;
}

.start-button {
  display: block;
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #00f0ff, #0066ff);
  color: #0c0c14;
  border: none;
  border-radius: 4px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
}

.start-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.3);
}

.start-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .divination-process {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .question-input {
    padding: 15px;
    min-height: 100px;
  }
  
  .start-button {
    padding: 12px;
    font-size: 16px;
  }
}
</style>