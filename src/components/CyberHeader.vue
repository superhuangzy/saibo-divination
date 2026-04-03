<template>
  <header class="cyber-header">
    <div class="header-content">
      <router-link
        to="/"
        class="logo-text"
      >
        {{ $t('app.title') }}
      </router-link>

      <div class="nav-container">
        <nav class="navigation">
          <router-link
            to="/"
            class="nav-link"
            :class="{ active: isActive('/') }"
          >
            {{ $t('common.home') }}
          </router-link>

          <router-link
            to="/divination"
            class="nav-link"
            :class="{ active: isActive('/divination') }"
          >
            算卦
          </router-link>

          <router-link
            to="/history"
            class="nav-link"
            :class="{ active: isActive('/history') }"
          >
            {{ $t('common.history') }}
          </router-link>
        </nav>

        <div class="language-selector">
          <button
            class="language-btn"
            @click="toggleLanguage"
          >
            {{ currentLanguage }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import i18n from '../plugins/i18n';

const route = useRoute();

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/';
  }
  return route.path.startsWith(path);
};

const currentLanguage = computed(() => {
  return i18n.global.locale.value === 'zh-CN' ? '中文' : 'English';
});

const toggleLanguage = () => {
  const newLanguage = i18n.global.locale.value === 'zh-CN' ? 'en-US' : 'zh-CN';
  i18n.global.locale.value = newLanguage;
  localStorage.setItem('language', newLanguage);
  // 重新加载页面以更新 Element Plus 语言
  window.location.reload();
};
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.cyber-header {
  background: rgba($cyber-darker, 0.95);
  border-bottom: 1px solid $neon-purple;
  padding: $spacing-md 0;
  box-shadow: 0 0 20px rgba($neon-purple, 0.4);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 $spacing-lg;

  @include respond-to(sm) {
    flex-direction: column;
    gap: $spacing-md;
    padding: 0 $spacing-md;
  }
}

.logo-text {
  font-size: $font-2xl;
  font-weight: 700;
  @include gradient-text();
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  transition: all $transition-normal ease;

  &:hover {
    text-shadow: 0 0 20px rgba($neon-pink, 0.8);
    transform: scale(1.05);
  }

  @include respond-to(sm) {
    font-size: $font-xl;
  }
}

.navigation {
  display: flex;
  gap: $spacing-xl;

  @include respond-to(sm) {
    gap: $spacing-md;
    flex-wrap: wrap;
    justify-content: center;
  }
}

.nav-link {
  color: $neon-blue;
  text-decoration: none;
  font-weight: 500;
  padding: $spacing-sm $spacing-md;
  border-radius: $radius-lg;
  transition: all $transition-normal ease;
  position: relative;
  white-space: nowrap;
  @include glass-effect(0.1);

  &:hover {
    color: $neon-pink;
    text-shadow: 0 0 8px rgba($neon-pink, 0.7);
    box-shadow: 0 0 15px rgba($neon-pink, 0.3);
    transform: translateY(-2px);
  }

  &.active {
    background: rgba($neon-purple, 0.2);
    color: $neon-pink;
    box-shadow: 0 0 15px rgba($neon-purple, 0.4);
  }

  &.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 2px;
    background: $gradient-accent;
    box-shadow: 0 0 10px rgba($neon-purple, 0.5);
  }

  @include respond-to(sm) {
    font-size: $font-sm;
    padding: $spacing-xs $spacing-sm;
  }
}

.nav-container {
  display: flex;
  align-items: center;
  gap: $spacing-xl;

  @include respond-to(sm) {
    flex-direction: column;
    gap: $spacing-md;
    width: 100%;
  }
}

.language-selector {
  display: flex;
  align-items: center;
}

.language-btn {
  @include cyber-button($bg-color: transparent, $text-color: $neon-blue);
  padding: $spacing-sm $spacing-md;
  font-size: $font-sm;
  border-radius: $radius-lg;
  background: rgba($neon-purple, 0.2);
  border: 1px solid $neon-purple;
  color: $neon-blue;

  &:hover {
    background: rgba($neon-purple, 0.3);
    color: $neon-pink;
    box-shadow: 0 0 15px rgba($neon-purple, 0.5);
    transform: translateY(-2px);
  }

  @include respond-to(sm) {
    padding: $spacing-xs $spacing-sm;
    font-size: $font-xs;
  }
}
</style>
