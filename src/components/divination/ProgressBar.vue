<template>
  <div class="progress-info">
    <p>{{ $t('divination.processing') }}</p>
    <div class="progress-bar">
      <div
        class="progress-fill"
        :style="{ width: progress + '%' }"
      />
    </div>
    <p class="progress-text">
      {{ Math.round(progress) }}%
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  progress: number;
}>();
</script>

<style scoped lang="scss">
.progress-info {
  text-align: center;
  margin-top: 2rem;
  width: 80%;
}

.progress-info p {
  color: #00f0ff;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.progress-bar {
  width: 100%;
  height: 10px;
  background: rgba(8, 8, 16, 0.7);
  border: 1px solid #bc13fe;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 1rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #bc13fe, #00f0ff);
  transition: width 0.3s ease;
}

.progress-text {
  color: #ff00ff;
  font-weight: bold;
}
</style>