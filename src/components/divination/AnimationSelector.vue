<template>
  <div class="animation-selector">
    <!-- 根据算卦类型显示不同的动画 -->
    <div
      v-if="typeId === 'tarot'"
      class="tarot-animation"
    >
      <EnhancedTarotCardAnimation
        :card-count="3"
        :enable-enhanced-animation="true"
        :particle-effects="true"
        animation-speed="normal"
        @complete="onTarotComplete"
        @animation-start="handleAnimationStart"
        @animation-complete="handleAnimationComplete"
        @particle-complete="handleParticleComplete"
      />
    </div>

    <div
      v-else-if="typeId === 'iChing'"
      class="iching-animation"
    >
      <IChingAnimation @complete="onIChingComplete" />
    </div>

    <div
      v-else-if="typeId === 'qianShi'"
      class="qianshi-animation"
    >
      <QianShiAnimation @complete="onQianShiComplete" />
    </div>

    <div
      v-else-if="typeId === 'plumFlower'"
      class="plumflower-animation"
    >
      <PlumFlowerAnimation @complete="onPlumFlowerComplete" />
    </div>

    <!-- 默认3D动画 -->
    <Cyber3DAnimation v-else />
  </div>
</template>

<script setup lang="ts">
import Cyber3DAnimation from '../Cyber3DAnimation.vue';
import EnhancedTarotCardAnimation from '../EnhancedTarotCardAnimation.vue';
import QianShiAnimation from '../QianShiAnimation.vue';
import PlumFlowerAnimation from '../PlumFlowerAnimation.vue';
import IChingAnimation from '../IChingAnimation.vue';
import type { TarotCard } from '../../types';

defineProps<{
  typeId: string;
}>();

const emit = defineEmits<{
  tarotComplete: [cards: (TarotCard & { reversed: boolean; meaning?: string })[]];
  iChingComplete: [result: {
    yao: number[];
    changingLines: boolean[];
    hexagramNumber: number;
  }];
  qianShiComplete: [qianNumber: number];
  plumFlowerComplete: [result: {
    upperYao: number[];
    lowerYao: number[];
    hexagramNumber: number;
  }];
  animationStart: [];
  animationComplete: [];
  particleComplete: [];
}>();

const onTarotComplete = (cards: (TarotCard & { reversed: boolean; meaning?: string })[]) => {
  emit('tarotComplete', cards);
};

const onIChingComplete = (result: {
  yao: number[];
  changingLines: boolean[];
  hexagramNumber: number;
}) => {
  emit('iChingComplete', result);
};

const onQianShiComplete = (qianNumber: number) => {
  emit('qianShiComplete', qianNumber);
};

const onPlumFlowerComplete = (result: {
  upperYao: number[];
  lowerYao: number[];
  hexagramNumber: number;
}) => {
  emit('plumFlowerComplete', result);
};

const handleAnimationStart = () => {
  emit('animationStart');
};

const handleAnimationComplete = () => {
  emit('animationComplete');
};

const handleParticleComplete = () => {
  emit('particleComplete');
};
</script>

<style scoped lang="scss">
.animation-selector {
  width: 100%;
  height: 100%;
}

.tarot-animation,
.iching-animation,
.qianshi-animation,
.plumflower-animation {
  width: 100%;
  height: 400px;
  margin-bottom: 20px;
}

.iching-animation {
  height: 500px; /* 调整为合适的高度 */
}

.qianshi-animation {
  width: 100%;
  height: 550px; /* 增加高度以提供更多空间 */
  margin-bottom: 20px;
}

@media (max-width: 768px) {
  .tarot-animation,
  .qianshi-animation,
  .plumflower-animation {
    height: 350px;
  }

  .iching-animation {
    height: 400px; /* 移动端调整为合适的高度 */
  }
}
</style>