<template>
  <div class="home">
    <!-- 3D背景 -->
    <div class="home-3d-background">
      <CyberAnimation />
    </div>

    <!-- 主要内容 -->
    <div class="content">
      <div class="intro-card">
        <h2>{{ $t('home.welcome') }}</h2>
        <p>{{ $t('home.description') }}</p>
        <router-link
          to="/divination"
          class="cyber-button"
        >
          {{ $t('home.startBtn') }}
        </router-link>
        <!-- 添加测试页面链接 -->
        <!-- 隐藏塔罗牌动画测试按钮 -->
        <!-- <router-link to="/tarot-test" class="cyber-button secondary" style="margin-left: 1rem;">塔罗牌动画测试</router-link> -->
      </div>

      <div class="features">
        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'yi-jing' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🔮
          </div>
          <h3>易经六十四卦</h3>
          <p>传统易经算卦方法</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'tarot' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🃏
          </div>
          <h3>塔罗牌</h3>
          <p>78张塔罗牌随机抽取</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'qian-shi' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🎋
          </div>
          <h3>签诗</h3>
          <p>传统签诗的数字化抽取</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'plum-blossom' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🔢
          </div>
          <h3>梅花易数</h3>
          <p>基于数字和时间的算卦方法</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CyberAnimation from '../components/CyberAnimation.vue';
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.home-3d-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.3;
}

.home {
  padding: $spacing-xl;
  min-height: 100vh;
  background: $gradient-cyber;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: $spacing-3xl;

  @include respond-to(sm) {
    padding: $spacing-md;
    padding-top: $spacing-2xl;
  }
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  width: 100%;
}

.intro-card {
  @include cyber-card();
  @include glass-effect(0.15);
  padding: $spacing-xl;
  text-align: center;
  margin-bottom: $spacing-xl;
  box-shadow: $glow-purple;

  @include respond-to(sm) {
    padding: $spacing-lg;
  }
}

.intro-card h2 {
  @include gradient-text();
  margin-bottom: $spacing-md;
  font-size: $font-2xl;
  font-weight: 700;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
}

.intro-card p {
  color: $text-secondary;
  margin-bottom: $spacing-xl;
  font-size: $font-md;
  line-height: 1.7;

  @include respond-to(sm) {
    font-size: $font-sm;
  }
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $spacing-xl;

  @include respond-to(sm) {
    grid-template-columns: 1fr;
    gap: $spacing-md;
  }
}

.feature-card {
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  padding: $spacing-lg;
  text-align: center;
  transition: all $transition-normal ease;
  text-decoration: none;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $glow-combo;
    border-color: $neon-blue;
  }

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.feature-icon {
  font-size: $font-4xl;
  margin-bottom: $spacing-md;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  transition: all $transition-normal ease;

  .feature-card:hover & {
    transform: scale(1.1);
    text-shadow: 0 0 20px rgba($neon-pink, 0.8);
  }

  @include respond-to(sm) {
    font-size: $font-3xl;
  }
}

.feature-card h3 {
  @include gradient-text();
  margin-bottom: $spacing-sm;
  font-size: $font-lg;
  font-weight: 700;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.feature-card p {
  color: $text-secondary;
  font-size: $font-sm;
  line-height: 1.5;

  @include respond-to(sm) {
    font-size: $font-xs;
  }
}
</style>
