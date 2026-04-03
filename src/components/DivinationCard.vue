<template>
  <div 
    class="divination-card"
    :class="{ disabled: disabled }"
    @click="$emit('click')"
    :disabled="disabled"
  >
    <div class="card-icon">
      {{ icon }}
    </div>
    <h3 class="card-title">{{ title }}</h3>
    <p class="card-description">{{ description }}</p>
    <div class="card-process">{{ process }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  process: {
    type: String,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

defineEmits(['click']);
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
  border-radius: $radius-xl;

  &:hover:not(.disabled) {
    transform: translateY(-8px);
    box-shadow: $glow-combo;
    border-color: $neon-blue;
  }

  &.disabled {
    opacity: $opacity-disabled;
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

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.card-icon {
  font-size: $font-4xl;
  margin-bottom: $spacing-md;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  transition: all $transition-normal ease;
  @include hover-scale(1.1);

  .divination-card:hover & {
    transform: scale(1.1);
    text-shadow: 0 0 20px rgba($neon-pink, 0.8);
  }

  @include respond-to(sm) {
    font-size: $font-3xl;
  }
}

.card-title {
  @include gradient-text();
  margin-bottom: $spacing-sm;
  font-size: $font-lg;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);
  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.card-description {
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
  @include respond-to(sm) {
    font-size: $font-xs;
    padding: $spacing-xs;
  }
}

/* Focus effect */
.divination-card:focus-visible {
  outline: 3px solid $neon-blue;
  outline-offset: 3px;
  transform: translateY(-5px);
  box-shadow: $glow-combo;
}

/* Active effect */
.divination-card:active:not(.disabled) {
  transform: translateY(0);
  box-shadow: $glow-purple;
}
</style>