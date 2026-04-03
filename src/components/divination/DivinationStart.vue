<template>
  <div class="start-prompt">
    <p>准备开始算卦...</p>
    <button
      class="cyber-button"
      @click="startDivination"
    >
      {{ $t('divination.askBtn') }}
    </button>
    <button
      class="cyber-button secondary"
      style="margin-left: 1rem"
      @click="goHome"
    >
      {{ $t('divination.backBtn') }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  // 无props
}>();

const emit = defineEmits<{
  start: [];
  home: [];
}>();

const startDivination = () => {
  emit('start');
};

const goHome = () => {
  emit('home');
};
</script>

<style scoped lang="scss">
.start-prompt {
  text-align: center;
  padding: 2rem;
}

.start-prompt p {
  font-size: 1.2rem;
  color: #00f0ff;
  margin-bottom: 2rem;
}
</style>