<template>
  <div class="divination-process">
    <div class="cyber-header">
      <h1 class="cyber-title">
        {{ currentDivination?.name }}
      </h1>
      <p class="cyber-subtitle">
        {{ currentDivination?.process }}
      </p>
    </div>

    <div class="content">
      <div class="process-container">
        <div
          ref="animationAreaRef"
          class="animation-area"
        >
          <DivinationStart
            v-if="!isProcessing"
            @start="startDivination"
            @home="goHome"
          />
          <div
            v-else
            class="processing"
          >
            <AnimationSelector
              :type-id="typeId"
              @tarot-complete="onTarotComplete"
              @i-ching-complete="onIChingComplete"
              @qian-shi-complete="onQianShiComplete"
              @plum-flower-complete="onPlumFlowerComplete"
              @animation-start="handleAnimationStart"
              @animation-complete="handleAnimationComplete"
              @particle-complete="handleParticleComplete"
            />
            <ProgressBar
              v-if="!hasSpecialAnimation"
              :progress="progress"
            />
          </div>
        </div>
        <QuestionInput v-model="userQuestion" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useDivination } from '../composables/useDivination';
import { useAnimation } from '../composables/useAnimation';
import DivinationStart from '../components/divination/DivinationStart.vue';
import QuestionInput from '../components/divination/QuestionInput.vue';
import ProgressBar from '../components/divination/ProgressBar.vue';
import AnimationSelector from '../components/divination/AnimationSelector.vue';

const route = useRoute();
const router = useRouter();
const animationAreaRef = ref<HTMLElement | null>(null);

const {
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
  goHome,
  handleAnimationStart,
  handleAnimationComplete,
  handleParticleComplete,
} = useDivination();

const {
  fadeIn,
  initAnimationController,
} = useAnimation();

watch(() => route.params.type, newType => {
  if (!newType) router.push('/divination');
});

onMounted(() => {
  if (animationAreaRef.value) {
    fadeIn(animationAreaRef.value);
    initAnimationController(animationAreaRef.value);
  }
});
</script>

<style scoped lang="scss">
.divination-process {
  min-height: 100vh;
  padding: 2rem 1rem;
}

.cyber-header {
  text-align: center;
  margin-bottom: 2rem;
}

.content {
  display: flex;
  justify-content: center;
}

.process-container {
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.animation-area {
  width: 100%;
  min-height: 400px;
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.processing {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

@media (max-width: 768px) {
  .divination-process { padding: 1rem; }
  .animation-area { min-height: 350px; }
}
</style>