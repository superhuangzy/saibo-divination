<template>
  <button
    :class="[
      'cyber-button',
      variant,
      size,
      { disabled: disabled }
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineProps({
  variant: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'medium'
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

.cyber-button {
  @include cyber-button();
  font-family: $font-family;
  font-weight: 700;
  letter-spacing: 0.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  position: relative;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: all $transition-slow ease;
    z-index: -1;
  }

  &:hover:not(.disabled)::before {
    left: 100%;
  }
}

/* Variants */
.cyber-button.primary {
  @include cyber-button();
}

.cyber-button.secondary {
  background: transparent;
  border: 1px solid $neon-blue;
  color: $neon-blue;
  box-shadow: 0 0 20px rgba($neon-blue, 0.3);

  &:hover:not(.disabled) {
    background: rgba($neon-blue, 0.1);
    box-shadow: 0 0 30px rgba($neon-blue, 0.5);
    transform: translateY(-3px);
  }
}

.cyber-button.ghost {
  background: transparent;
  border: 1px solid $neon-purple;
  color: $neon-purple;
  box-shadow: 0 0 20px rgba($neon-purple, 0.2);

  &:hover:not(.disabled) {
    background: rgba($neon-purple, 0.1);
    box-shadow: 0 0 30px rgba($neon-purple, 0.3);
    transform: translateY(-3px);
  }
}

.cyber-button.danger {
  background: linear-gradient(135deg, $neon-red, $neon-orange);
  color: $text-dark;
  box-shadow: 0 0 20px rgba($neon-red, 0.4);

  &:hover:not(.disabled) {
    box-shadow: 0 0 30px rgba($neon-red, 0.6);
    transform: translateY(-3px);
  }
}

.cyber-button.success {
  background: linear-gradient(135deg, $neon-green, $neon-cyan);
  color: $text-dark;
  box-shadow: 0 0 20px rgba($neon-green, 0.4);

  &:hover:not(.disabled) {
    box-shadow: 0 0 30px rgba($neon-green, 0.6);
    transform: translateY(-3px);
  }
}

/* Sizes */
.cyber-button.small {
  padding: $spacing-sm $spacing-lg;
  font-size: $font-sm;
  border-radius: $radius-full;
}

.cyber-button.medium {
  padding: $spacing-md $spacing-xl;
  font-size: $font-md;
  border-radius: $radius-full;
}

.cyber-button.large {
  padding: $spacing-lg $spacing-2xl;
  font-size: $font-lg;
  border-radius: $radius-full;
}

.cyber-button.xlarge {
  padding: $spacing-xl $spacing-3xl;
  font-size: $font-xl;
  border-radius: $radius-full;
}

/* Disabled state */
.cyber-button.disabled {
  opacity: $opacity-disabled;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* Focus effect */
.cyber-button:focus-visible {
  outline: 3px solid $neon-blue;
  outline-offset: 3px;
  box-shadow: $glow-combo;
}

/* Loading state */
.cyber-button.loading {
  position: relative;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    margin: -10px 0 0 -10px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: $text-primary;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  & > * {
    visibility: hidden;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive adjustments */
@include respond-to(sm) {
  .cyber-button {
    font-size: $font-sm;
  }

  .cyber-button.small {
    padding: $spacing-xs $spacing-md;
    font-size: $font-xs;
  }

  .cyber-button.medium {
    padding: $spacing-sm $spacing-lg;
    font-size: $font-sm;
  }

  .cyber-button.large {
    padding: $spacing-md $spacing-xl;
    font-size: $font-md;
  }

  .cyber-button.xlarge {
    padding: $spacing-lg $spacing-2xl;
    font-size: $font-lg;
  }
}
</style>