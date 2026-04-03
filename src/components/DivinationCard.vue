<template>
  <div
    class="divination-card"
    :class="{ disabled }"
    @click="handleClick"
  >
    <div class="card-content">
      <div class="card-icon">
        {{ icon }}
      </div>
      <h3 class="card-title">
        {{ title }}
      </h3>
      <p class="card-description">
        {{ description }}
      </p>
      <div class="card-process">
        {{ process }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  icon: string;
  title: string;
  description: string;
  process: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
});

const emit = defineEmits<{
  (e: 'click'): void;
}>();

const handleClick = () => {
  if (!props.disabled) {
    emit('click');
  }
};
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.divination-card {
  @include cyber-card();
  @include glass-effect(0.15);
  padding: $spacing-lg;
  text-align: center;
  cursor: pointer;
  transition: all $transition-normal ease;
  position: relative;
  overflow: hidden;

  &:hover:not(.disabled) {
    transform: translateY(-8px);
    box-shadow: $glow-combo;
    border-color: $neon-blue;
  }

  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: $transition-normal ease;
  }

  &:hover:not(.disabled)::before {
    left: 100%;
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
}

.card-title {
  @include gradient-text();
  margin-bottom: $spacing-sm;
  font-size: $font-lg;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);
}

.card-description {
  color: $text-secondary;
  margin-bottom: $spacing-md;
  font-size: $font-sm;
  line-height: 1.5;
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
