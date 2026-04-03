<template>
  <div class="result-display">
    <div class="result-header">
      <div class="result-icon">
        {{ icon }}
      </div>
      <h2 class="result-title">
        {{ title }}
      </h2>
    </div>

    <div class="result-content">
      <div class="result-main">
        <slot name="result" />
      </div>

      <div class="result-interpretation">
        <h3>解读</h3>
        <p>{{ interpretation }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  icon: string;
  title: string;
  interpretation: string;
}

defineProps<Props>();
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.result-display {
  @include cyber-card();
  @include glass-effect(0.2);
  padding: $spacing-xl;
  box-shadow: $glow-purple;
  border-radius: $radius-xl;
}

.result-header {
  display: flex;
  align-items: center;
  margin-bottom: $spacing-xl;
  padding-bottom: $spacing-md;
  border-bottom: 1px solid rgba($neon-purple, 0.3);
  border-radius: $radius-lg;
}

.result-icon {
  font-size: $font-4xl;
  margin-right: $spacing-lg;
  text-shadow: 0 0 20px rgba($neon-purple, 0.7);
  transition: all $transition-normal ease;

  .result-display:hover & {
    transform: scale(1.1) rotate(5deg);
    text-shadow: 0 0 25px rgba($neon-pink, 0.9);
  }
}

.result-title {
  @include gradient-text();
  font-size: $font-2xl;
  margin: 0;
  font-weight: 700;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
}

.result-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.result-main {
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  padding: $spacing-lg;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: $radius-lg;
  box-shadow: $glow-blue;
}

.result-interpretation h3 {
  @include gradient-text();
  margin-bottom: $spacing-md;
  font-size: $font-xl;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);
}

.result-interpretation p {
  color: $text-primary;
  line-height: 1.7;
  font-size: $font-md;
  background: rgba($cyber-darker, 0.5);
  padding: $spacing-md;
  border-radius: $radius-lg;
  border: 1px solid rgba($neon-blue, 0.2);
  box-shadow: 0 0 15px rgba($neon-blue, 0.1);
}

@include respond-to(sm) {
  .result-display {
    padding: $spacing-lg;
  }

  .result-header {
    flex-direction: column;
    text-align: center;
    gap: $spacing-md;
  }

  .result-icon {
    margin-right: 0;
    font-size: $font-3xl;
  }

  .result-title {
    font-size: $font-xl;
  }

  .result-main {
    min-height: 150px;
    padding: $spacing-md;
  }
}
</style>
