<template>
  <div class="result-view">
    <Cyber3DAnimation />
    <div class="result-container">
      <div
        v-if="typeId === 'iChing'"
        class="iChing-result"
      >
        <h2>{{ $t('result.title') }}</h2>
        <div class="hexagram-display">
          <div class="hexagram-name">
            {{ (currentResult?.details as any)?.hexagramData?.chineseName }}
          </div>
          <div class="hexagram-image">
            {{ (currentResult?.details as any)?.hexagramData?.name }}
          </div>
        </div>
        <div class="yao-details">
          <div
            v-for="(yao, index) in (currentResult?.details as any)?.yao"
            :key="index"
            class="yao-item"
          >
            <div class="yao-position">
              {{ getYaoPosition(index, yao) }}
            </div>
            <div class="yao-type">
              {{ getYaoTypeText(yao) }}
            </div>
            <div
              v-if="(currentResult?.details as any)?.changingLines?.[index]"
              class="yao-changing"
            >
              变爻
            </div>
          </div>
        </div>
        <div class="hexagram-detail-section">
          <h3>卦辞</h3>
          <p>{{ (currentResult?.details as any)?.hexagramData?.judgment }}</p>
          <h3>爻辞</h3>
          <div
            v-for="(yao, index) in (currentResult?.details as any)?.yao"
            :key="index"
            class="yao-line"
          >
            <div class="yao-line-title">
              {{ getYaoPosition(index, yao) }}：
            </div>
            <div class="yao-line-content">
              {{ getLineInterpretationContent((currentResult?.details as any)?.hexagramData?.number, index) }}
            </div>
          </div>
          <h3>象传</h3>
          <p>{{ (currentResult?.details as any)?.hexagramData?.image }}</p>
        </div>
      </div>
      <div
        v-else-if="typeId === 'tarot'"
        class="tarot-result"
      >
        <h2>{{ $t('result.title') }}</h2>
        <div class="tarot-cards">
          <div
            v-for="(card, index) in (currentResult?.details as any)?.cards"
            :key="index"
            class="tarot-card-result"
          >
            <div class="card-symbol">
              {{ getCardSymbol(card) }}
            </div>
            <div class="card-name">
              {{ getTarotCardName(card) }}
            </div>
            <div class="card-meaning">
              {{ getCardMeaning(card) }}
            </div>
          </div>
        </div>
        <div class="interpretation">
          <h3>{{ $t('result.interpretation') }}</h3>
          <p v-html="formatInterpretation((currentResult?.details as any)?.interpretation)" />
        </div>
      </div>
      <div
        v-else-if="typeId === 'qianShi'"
        class="qianShi-result"
      >
        <h2>{{ $t('result.title') }}</h2>
        <div class="poem-result">
          <div
            class="poem-rank"
            :class="getRankClass((currentResult?.details as any)?.poemData?.rank)"
          >
            {{ getRankText((currentResult?.details as any)?.poemData?.rank) }}
          </div>
          <div class="poem-title">
            <h3>{{ (currentResult?.details as any)?.poemData?.title }}</h3>
          </div>
          <div class="poem-content">
            <h3>签诗</h3>
            <p>{{ (currentResult?.details as any)?.poemData?.content }}</p>
          </div>
          <div class="poem-meaning">
            <h3>解签</h3>
            <p>{{ (currentResult?.details as any)?.poemData?.meaning }}</p>
          </div>
        </div>
      </div>
      <div
        v-else-if="typeId === 'plumFlower'"
        class="plumFlower-result"
      >
        <h2>{{ $t('result.title') }}</h2>
        <div class="plum-flower-result">
          <div class="hexagram-display">
            <div class="hexagram-name">
              {{ (currentResult?.details as any)?.hexagramName }}
            </div>
            <div class="hexagram-image">
              {{ (currentResult?.details as any)?.hexagramImage }}
            </div>
          </div>
          <div class="interpretation">
            <h3>{{ $t('result.interpretation') }}</h3>
            <p>{{ (currentResult?.details as any)?.interpretation }}</p>
          </div>
        </div>
      </div>
      <div
        v-else
        class="no-result"
      >
        <h2>无结果</h2>
        <p>未找到占卜结果</p>
      </div>
    </div>
    <div class="result-actions">
      <button
        class="action-btn"
        @click="saveToHistory"
      >
        {{ $t('result.saveBtn') }}
      </button>
      <button
        class="action-btn"
        @click="shareResult"
      >
        {{ $t('result.shareBtn') }}
      </button>
      <button
        class="action-btn"
        @click="divineAgain"
      >
        {{ $t('result.newDivinationBtn') }}
      </button>
      <button
        class="action-btn"
        @click="goHome"
      >
        {{ $t('divination.backBtn') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDivinationStore } from '../store/divination';
import { useHistoryStore } from '../store/history';
import Cyber3DAnimation from '../components/Cyber3DAnimation.vue';
import { ElMessage } from 'element-plus';
import { allTarotCards } from '../utils/divinationAlgorithms/tarot';
import {
  getHexagramInterpretation,
  getLineInterpretation,
  getLineInterpretationContent,
} from '../data/hexagrams';

const route = useRoute();
const router = useRouter();
const divinationStore = useDivinationStore();
const historyStore = useHistoryStore();

// 从路由参数和store中获取typeId
const typeId = computed(() => {
  // 优先使用路由参数
  const routeType = route.params.type as string;
  if (routeType) {
    return routeType;
  }

  // 如果路由参数不存在，尝试从结果中获取
  const resultType = divinationStore.currentResult?.type;
  if (resultType) {
    return resultType;
  }

  // 如果都不存在，返回默认值
  return '';
});

const currentResult = computed(() => {
  return divinationStore.currentResult;
});

const getYaoPosition = (index: number, yao: number) => {
  // 首先尝试从爻辞中提取爻位名称
  const hexagramNumber = (currentResult.value?.details as any)?.hexagramData?.number;
  if (hexagramNumber) {
    const lineInterpretation = getLineInterpretation(hexagramNumber, index);
    if (lineInterpretation && lineInterpretation !== '未找到对应的爻辞信息。') {
      // 从爻辞中提取爻位名称（例如："初九：屦校灭趾，无咎。"中的"初九"）
      const colonIndex = lineInterpretation.indexOf('：');
      if (colonIndex > 0) {
        return lineInterpretation.substring(0, colonIndex);
      }
    }
  }

  // 如果无法从爻辞中提取，则使用默认逻辑
  const positions = [
    yao === 0 ? '初六' : '初九', // 第一爻
    yao === 0 ? '六二' : '九二', // 第二爻
    yao === 0 ? '六三' : '九三', // 第三爻
    yao === 0 ? '六四' : '九四', // 第四爻
    yao === 0 ? '六五' : '九五', // 第五爻
    yao === 0 ? '上六' : '上九', // 第六爻
  ];

  // 确保index在有效范围内，防止显示第七爻
  if (index >= 0 && index < positions.length) {
    return positions[index];
  }
  // 如果index超出范围，返回空字符串而不是显示第七爻
  return '';
};

const getYaoTypeText = (yao: number) => {
  return yao === 0 ? '阴爻' : '阳爻';
};

const getCardSymbol = (card: any) => {
  // 根据卡牌编号判断花色
  if (!card || !card.number) return '📜';

  // 大阿卡那牌 (0-21)
  if (card.number >= 0 && card.number <= 21) {
    return '⭐';
  }
  // 权杖 (22-35)
  else if (card.number >= 22 && card.number <= 35) {
    return '🪄';
  }
  // 圣杯 (36-49)
  else if (card.number >= 36 && card.number <= 49) {
    return '🍷';
  }
  // 宝剑 (50-63)
  else if (card.number >= 50 && card.number <= 63) {
    return '⚔️';
  }
  // 星币 (64-77)
  else if (card.number >= 64 && card.number <= 77) {
    return '🪙';
  }

  // 默认返回
  return '📜';
};

const getTarotCardName = (card: any) => {
  // 检查卡牌是否存在
  if (!card) return '未知卡牌';

  // 如果卡牌有名称，直接返回
  if (card.name) {
    // 如果是逆位，添加逆位标识
    return card.reversed ? `${card.name} (逆位)` : card.name;
  }

  // 如果没有名称，返回默认值
  return '未知卡牌';
};

const getCardMeaning = (card: any) => {
  // 检查卡牌是否存在
  if (!card) return '未知含义';

  // 如果是逆位，返回逆位含义
  if (card.reversed === true) {
    // 查找原始卡牌数据中的逆位含义
    const originalCard = allTarotCards.find(c => c.number === card.number);
    if (originalCard && originalCard.reversed) {
      return originalCard.reversed;
    }
    return '逆位含义未知';
  }

  // 否则返回正位含义
  if (card.meaning) {
    return card.meaning;
  }

  // 如果当前卡牌没有含义字段，查找原始卡牌数据
  const originalCard = allTarotCards.find(c => c.number === card.number);
  return originalCard ? originalCard.meaning : '含义未知';
};

const formatInterpretation = (interpretation: string) => {
  if (!interpretation) return '';

  // 将解读文本中的换行符转换为HTML换行
  return interpretation.replace(/\n/g, '<br>');
};

// 签诗相关方法
const getRankClass = (rank: string) => {
  const rankClasses: Record<string, string> = {
    上签: 'rank-very-good',
    中签: 'rank-neutral',
    下签: 'rank-bad',
  };
  return rankClasses[rank] || 'rank-neutral';
};

const getRankText = (rank: string) => {
  // 如果rank存在，直接返回
  if (rank) return rank;

  // 如果没有rank，尝试从poemData中推断等级
  if (
    currentResult.value &&
    currentResult.value.details &&
    (currentResult.value.details as any).poemData
  ) {
    const poemData = (currentResult.value.details as any).poemData;
    const meaning = poemData.meaning || '';

    // 根据含义内容推断等级
    if (meaning.includes('大吉') || meaning.includes('上上')) {
      return '上签';
    } else if (meaning.includes('吉') || meaning.includes('顺利')) {
      return '上签';
    } else if (meaning.includes('中吉') || meaning.includes('平稳')) {
      return '中签';
    } else if (meaning.includes('凶') || meaning.includes('困难')) {
      return '下签';
    } else if (meaning.includes('大凶')) {
      return '下签';
    }
  }

  // 如果无法推断，返回默认值
  return '未知等级';
};

const saveToHistory = () => {
  if (!currentResult.value) {
    return;
  }
  historyStore.addRecord(currentResult.value);
  // 显示保存成功提示
  ElMessage.success('已保存到历史记录');
};

const shareResult = () => {
  // 实现分享功能
  ElMessage.info('分享功能开发中');
};

const divineAgain = () => {
  // 修正路由路径，添加/process后缀
  router.push(`/divination/${typeId.value}/process`);
};

const goHome = () => {
  router.push('/');
};
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.result-view {
  position: relative;
  min-height: 100vh;
  padding: $spacing-xl;
  background: $gradient-cyber;
  color: $text-primary;
  padding-top: $spacing-3xl;

  @include respond-to(sm) {
    padding: $spacing-md;
    padding-top: $spacing-2xl;
  }
}

.result-container {
  max-width: 800px;
  margin: 0 auto;
  padding: $spacing-xl;
  @include cyber-card();
  @include glass-effect(0.15);
  border-radius: $radius-xl;
  box-shadow: $glow-purple;

  @include respond-to(sm) {
    padding: $spacing-lg;
  }
}

h2 {
  @include gradient-text();
  margin-bottom: $spacing-xl;
  text-align: center;
  font-size: $font-2xl;
  font-weight: 700;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);

  @include respond-to(sm) {
    font-size: $font-xl;
  }
}

h3 {
  @include gradient-text();
  margin-top: $spacing-lg;
  margin-bottom: $spacing-md;
  font-size: $font-lg;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.hexagram-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-lg;
  padding: $spacing-md;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  box-shadow: $glow-blue;

  @include respond-to(sm) {
    flex-direction: column;
    gap: $spacing-md;
    text-align: center;
  }
}

.hexagram-name,
.hexagram-image {
  font-size: $font-lg;
  font-weight: bold;
  color: $neon-blue;
  text-shadow: 0 0 10px rgba($neon-blue, 0.5);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.yao-details {
  margin-bottom: $spacing-lg;
}

.yao-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-md;
  margin-bottom: $spacing-sm;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  transition: all $transition-normal ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: $glow-combo;
  }

  @include respond-to(sm) {
    flex-direction: column;
    gap: $spacing-sm;
    text-align: center;
  }
}

.yao-position {
  font-weight: bold;
  color: $neon-pink;
  text-shadow: 0 0 8px rgba($neon-pink, 0.5);
}

.yao-type {
  color: $text-secondary;
}

.yao-changing {
  color: $neon-yellow;
  font-weight: bold;
  font-size: $font-sm;
  padding: $spacing-xs $spacing-sm;
  background: rgba($neon-yellow, 0.1);
  border-radius: $radius-full;
  border: 1px solid rgba($neon-yellow, 0.3);
  box-shadow: 0 0 10px rgba($neon-yellow, 0.2);
}

.yao-line {
  display: flex;
  flex-direction: column;
  margin-bottom: $spacing-md;
  padding: $spacing-md;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;

  @include respond-to(sm) {
    padding: $spacing-sm;
  }
}

.yao-line-title {
  font-weight: bold;
  margin-bottom: $spacing-sm;
  color: $neon-pink;
  text-shadow: 0 0 8px rgba($neon-pink, 0.5);
}

.yao-line-content {
  flex: 1;
  line-height: 1.6;
  color: $text-primary;
}

.tarot-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-lg;

  @include respond-to(sm) {
    grid-template-columns: 1fr;
    gap: $spacing-md;
  }
}

.tarot-card-result {
  padding: $spacing-lg;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all $transition-normal ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: $glow-combo;
  }

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.card-symbol {
  font-size: $font-3xl;
  margin-bottom: $spacing-sm;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);

  @include respond-to(sm) {
    font-size: $font-2xl;
  }
}

.card-name {
  font-weight: bold;
  margin-bottom: $spacing-sm;
  font-size: $font-md;
  color: $neon-blue;
  text-shadow: 0 0 10px rgba($neon-blue, 0.5);
}

.card-meaning {
  font-size: $font-sm;
  color: $text-secondary;
  line-height: 1.4;
  text-align: left;
}

.poem-result {
  margin-bottom: $spacing-lg;
}

.poem-rank {
  padding: $spacing-md;
  margin-bottom: $spacing-lg;
  border-radius: $radius-lg;
  text-align: center;
  font-weight: bold;
  font-size: $font-lg;
  text-shadow: 0 0 15px rgba($neon-yellow, 0.6);
  border: 1px solid rgba($neon-yellow, 0.3);
  box-shadow: 0 0 20px rgba($neon-yellow, 0.2);
}

.rank-very-good {
  background: rgba($neon-green, 0.1);
  color: $neon-green;
  border-color: rgba($neon-green, 0.3);
  box-shadow: 0 0 20px rgba($neon-green, 0.2);
}

.rank-good {
  background: rgba($neon-blue, 0.1);
  color: $neon-blue;
  border-color: rgba($neon-blue, 0.3);
  box-shadow: 0 0 20px rgba($neon-blue, 0.2);
}

.rank-neutral {
  background: rgba($neon-yellow, 0.1);
  color: $neon-yellow;
  border-color: rgba($neon-yellow, 0.3);
  box-shadow: 0 0 20px rgba($neon-yellow, 0.2);
}

.rank-bad {
  background: rgba($neon-pink, 0.1);
  color: $neon-pink;
  border-color: rgba($neon-pink, 0.3);
  box-shadow: 0 0 20px rgba($neon-pink, 0.2);
}

.rank-very-bad {
  background: rgba($neon-red, 0.1);
  color: $neon-red;
  border-color: rgba($neon-red, 0.3);
  box-shadow: 0 0 20px rgba($neon-red, 0.2);
}

.poem-title {
  padding: $spacing-lg;
  margin-bottom: $spacing-lg;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  text-align: center;
  box-shadow: $glow-blue;
}

.poem-title h3 {
  @include gradient-text();
  margin: 0;
  font-size: $font-xl;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);

  @include respond-to(sm) {
    font-size: $font-lg;
  }
}

.poem-content,
.poem-meaning {
  padding: $spacing-lg;
  margin-bottom: $spacing-lg;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.interpretation {
  padding: $spacing-lg;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  margin-top: $spacing-lg;
  box-shadow: $glow-purple;

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.interpretation h3 {
  @include gradient-text();
  margin-bottom: $spacing-md;
  text-align: center;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
}

.interpretation p {
  white-space: pre-line;
  line-height: 1.6;
  color: $text-primary;
}

.result-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: $spacing-md;
  margin-top: $spacing-xl;

  @include respond-to(sm) {
    flex-direction: column;
    align-items: center;
  }
}

.action-btn {
  @include cyber-button();
  padding: $spacing-sm $spacing-lg;
  font-size: $font-sm;
  border-radius: $radius-full;
  cursor: pointer;
  transition: all $transition-normal ease;
  font-weight: 700;
  letter-spacing: 0.5px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: $glow-combo;
  }

  @include respond-to(sm) {
    width: 80%;
    text-align: center;
  }
}

.no-result {
  text-align: center;
  padding: $spacing-2xl;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-lg;
  box-shadow: $glow-purple;
}
</style>
