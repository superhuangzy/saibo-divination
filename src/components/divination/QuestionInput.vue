<template>
  <div class="question-input">
    <label for="question">{{ $t('divination.question') }}：</label>
    <textarea
      id="question"
      v-model="modelValue"
      :placeholder="$t('divination.question') + '（可选）'"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string;
}>();

const modelValue = defineModel<string>();
</script>

<style scoped lang="scss">
.question-input {
  width: 100%;
  max-width: 600px;
}

.question-input label {
  display: block;
  margin-bottom: 0.5rem;
  color: #00f0ff;
  font-weight: bold;
}

.question-input textarea {
  width: 100%;
  min-height: 100px;
  background: rgba(8, 8, 16, 0.7);
  border: 1px solid #bc13fe;
  border-radius: 5px;
  padding: 1rem;
  color: #00f0ff;
  font-family: inherit;
  resize: vertical;
}

.question-input textarea:focus {
  outline: none;
  border-color: #00f0ff;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.5);
}
</style>