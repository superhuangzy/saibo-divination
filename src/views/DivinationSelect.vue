<template>
  <div class="divination-select" role="main">
    <div class="cyber-header">
      <h1 class="cyber-title">
        {{ $t('divination.selectTitle') }}
      </h1>
      <p class="cyber-subtitle">
        选择您想要体验的算卦类型
      </p>
    </div>

    <div class="content">
      <div
        class="divination-grid"
        role="list"
        aria-label="算卦类型选择"
      >
        <div
          v-for="type in divinationTypes"
          :key="type.id"
          class="divination-card"
          role="listitem"
          tabindex="0"
          :aria-label="`${$t(`divination.${type.id}`)} - ${type.description}`"
          @click="selectDivination(type.id)"
          @keydown.enter="selectDivination(type.id)"
          @keydown.space.prevent="selectDivination(type.id)"
        >
          <div class="card-icon" aria-hidden="true">
            {{ getIcon(type.id) }}
          </div>
          <h3>{{ $t(`divination.${type.id}`) }}</h3>
          <p>{{ type.description }}</p>
          <div class="card-process">
            {{ type.process }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useDivinationStore } from '../store/divination';
import { DIVINATION_ICONS } from '../constants';

const router = useRouter();
const store = useDivinationStore();

const divinationTypes = ref(store.divinationTypes);

const selectDivination = (typeId: string) => {
  router.push(`/divination/${typeId}/process`);
};

const getIcon = (typeId: string) => {
  return DIVINATION_ICONS[typeId as keyof typeof DIVINATION_ICONS] || '🔮';
};
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.divination-select {
  padding: $spacing-xl;
  min-height: 100vh;
  background: $gradient-cyber;
  padding-top: $spacing-3xl;

  @include respond-to(sm) {
    padding: $spacing-md;
    padding-top: $spacing-2xl;
  }
}

.cyber-header {
  text-align: center;
  margin-bottom: $spacing-xl;
}

.cyber-title {
  @include gradient-text();
  font-size: $font-2xl;
  font-weight: 700;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  margin-bottom: $spacing-md;

  @include respond-to(sm) {
    font-size: $font-xl;
  }
}

.cyber-subtitle {
  color: $neon-blue;
  font-size: $font-lg;
  text-shadow: 0 0 10px rgba($neon-blue, 0.6);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.divination-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $spacing-xl;
  max-width: 1200px;
  margin: 0 auto;

  @include respond-to(sm) {
    gap: $spacing-md;
  }
}

.divination-card {
  @include cyber-card();
  @include glass-effect(0.15);
  padding: $spacing-lg;
  text-align: center;
  cursor: pointer;
  transition: all $transition-normal ease;
  box-shadow: $glow-purple;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $glow-combo;
    border-color: $neon-blue;
  }

  &:focus-visible {
    outline: 3px solid $neon-blue;
    outline-offset: 3px;
    transform: translateY(-8px);
    box-shadow: $glow-combo;
    border-color: $neon-blue;
  }

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.card-icon {
  font-size: $font-4xl;
  margin-bottom: $spacing-md;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  transition: all $transition-normal ease;

  .divination-card:hover & {
    transform: scale(1.1);
    text-shadow: 0 0 20px rgba($neon-pink, 0.8);
  }

  @include respond-to(sm) {
    font-size: $font-3xl;
  }
}

.divination-card h3 {
  @include gradient-text();
  margin-bottom: $spacing-md;
  font-size: $font-lg;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.divination-card p {
  color: $text-secondary;
  margin-bottom: $spacing-md;
  font-size: $font-sm;
  line-height: 1.5;

  @include respond-to(sm) {
    font-size: $font-xs;
  }
}

.card-process {
  color: $neon-yellow;
  font-size: $font-xs;
  padding: $spacing-xs $spacing-sm;
  background: rgba($neon-blue, 0.1);
  border-radius: $radius-lg;
  border: 1px solid rgba($neon-blue, 0.3);
  display: inline-block;
  box-shadow: 0 0 10px rgba($neon-blue, 0.2);
}
</style>
