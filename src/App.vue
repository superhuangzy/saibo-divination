<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { RouterView, useRouter } from 'vue-router';

const router = useRouter();

const handleGlobalKeydown = (event: KeyboardEvent) => {
  // Alt+H: 返回首页
  if (event.altKey && event.key === 'h') {
    event.preventDefault();
    router.push('/');
  }
  // Alt+H: 查看历史记录
  if (event.altKey && event.key === 'l') {
    event.preventDefault();
    router.push('/history');
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
});
</script>

<template>
  <div class="app">
    <a
      href="#main-content"
      class="skip-link"
    >
      跳转到主要内容
    </a>
    <main
      id="main-content"
      role="main"
    >
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: #0c0c14;
  color: #ffffff;
  min-height: 100vh;
}

.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c14 0%, #141428 100%);
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #00f0ff;
  color: #0c0c14;
  padding: 8px 16px;
  z-index: 100;
  text-decoration: none;
  font-weight: bold;
  border-radius: 0 0 4px 0;
}

.skip-link:focus {
  top: 0;
}
</style>