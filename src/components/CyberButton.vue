<template>
  <button
    class="cyber-button"
    :class="[variant, size, { disabled }]"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :aria-disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  ariaLabel: '',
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

.cyber-button {
  @include cyber-button();
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  letter-spacing: 0.5px;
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

/* Disabled state */
.cyber-button.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

/* Focus effect */
.cyber-button:focus-visible {
  outline: 3px solid $neon-blue;
  outline-offset: 3px;
}
</style>
