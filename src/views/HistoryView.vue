<template>
  <div class="history-view" role="main">
    <div class="cyber-header">
      <h1 class="cyber-title">
        {{ $t('history.title') }}
      </h1>
      <p class="cyber-subtitle">
        查看您的算卦历史
      </p>
    </div>

    <div class="content">
      <div class="history-container">
        <!-- 筛选器 -->
        <div class="filters" role="search">
          <div class="filter-group">
            <label for="type-filter">{{ $t('history.type') }}:</label>
            <select
              id="type-filter"
              v-model="filterType"
              aria-label="筛选算卦类型"
            >
              <option value="">
                全部
              </option>
              <option
                v-for="type in divinationTypes"
                :key="type.id"
                :value="type.id"
              >
                {{ $t(`divination.${type.id}`) }}
              </option>
            </select>
          </div>

          <div class="filter-actions">
            <button
              class="cyber-button secondary"
              aria-label="导出历史记录"
              @click="exportHistory"
            >
              导出记录
            </button>
            <button
              class="cyber-button secondary"
              aria-label="导入历史记录"
              @click="triggerFileInput"
              style="margin-left: 1rem"
            >
              导入记录
            </button>
            <input
              ref="fileInput"
              type="file"
              accept=".json"
              style="display: none"
              aria-hidden="true"
              @change="handleFileImport"
            >
            <button
              class="cyber-button secondary"
              aria-label="清空所有历史记录"
              @click="clearHistory"
              style="margin-left: 1rem"
            >
              清空记录
            </button>
            <button
              class="cyber-button secondary"
              style="margin-left: 1rem"
              aria-label="返回首页"
              @click="goHome"
            >
              {{ $t('divination.backBtn') }}
            </button>
          </div>
        </div>

        <!-- 历史记录列表 -->
        <div
          class="history-list"
          role="list"
          aria-label="历史记录列表"
        >
          <div
            v-for="record in filteredRecords"
            :key="record.id"
            class="history-item"
            role="listitem"
            tabindex="0"
            :aria-label="`${$t(`divination.${record.type}`)} - ${formatDate(record.timestamp)}`"
          >
            <div class="item-header">
              <div class="item-type">
                {{ $t(`divination.${record.type}`) }}
              </div>
              <div class="item-date">
                {{ formatDate(record.timestamp) }}
              </div>
            </div>

            <div class="item-content">
              <div class="item-icon" aria-hidden="true">
                {{ getResultIcon(record.type) }}
              </div>
              <div class="item-details">
                <div
                  v-if="record.question"
                  class="item-question"
                >
                  <strong>{{ $t('history.question') }}:</strong> {{ record.question }}
                </div>
                <div
                  v-if="record.result"
                  class="item-result"
                >
                  <strong>{{ $t('result.title') }}:</strong>
                  <span v-if="record.type === 'tarot'">
                    <ul class="tarot-history-list">
                      <li
                        v-for="(card, index) in record.result.cards"
                        :key="index"
                      >
                        {{ getTarotCardName(card) }}
                      </li>
                    </ul>
                  </span>
                  <span v-else-if="record.type === 'iChing'">
                    卦象编号: {{ record.result.hexagram }}
                  </span>
                  <span v-else-if="record.type === 'qianShi'">
                    签号: {{ record.result.signNumber }}
                  </span>
                  <span v-else-if="record.type === 'plumFlower'">
                    卦象编号: {{ record.result.hexagram }}
                  </span>
                </div>
                <div class="item-interpretation">
                  <strong>{{ $t('result.interpretation') }}:</strong> {{ record.interpretation }}
                </div>
              </div>
            </div>

            <div class="item-actions">
              <button
                class="cyber-button small"
                :aria-label="`查看${$t(`divination.${record.type}`)}详情`"
                @click="viewDetails(record.id)"
              >
                {{ $t('history.viewBtn') }}
              </button>
              <button
                class="cyber-button small secondary"
                :aria-label="`删除此记录`"
                @click="removeRecord(record.id)"
              >
                {{ $t('history.deleteBtn') }}
              </button>
            </div>
          </div>

          <div
            v-if="filteredRecords.length === 0"
            class="no-records"
            role="status"
          >
            <p>{{ $t('history.empty') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useHistory } from '../composables/useHistory';
import { exportHistory as exportHistoryUtil, importHistory as importHistoryUtil } from '../utils/exportImport';

const fileInput = ref<HTMLInputElement | null>(null);

const {
  filterType,
  filteredRecords,
  divinationTypes,
  getDivinationTypeName,
  getResultIcon,
  getTarotCardName,
  formatDate,
  viewDetails,
  removeRecord,
  clearHistory,
  goHome,
  refreshHistory,
} = useHistory();

const exportHistory = () => {
  exportHistoryUtil();
};

const triggerFileInput = () => {
  fileInput.value?.click();
};

const handleFileImport = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  
  if (file) {
    const success = await importHistoryUtil(file);
    if (success) {
      // 刷新历史记录
      refreshHistory();
      alert('导入成功！');
    }
  }
  
  // 重置文件输入
  target.value = '';
};
</script>

<style scoped lang="scss">
@import '../styles/variables';
@import '../styles/mixins';

.history-view {
  padding: $spacing-xl;
  min-height: 100vh;
  background: $gradient-cyber;
  padding-top: $spacing-3xl;

  @include respond-to(sm) {
    padding: $spacing-md;
    padding-top: $spacing-2xl;
  }
}

.cyber-header {
  text-align: center;
  margin-bottom: $spacing-xl;
}

.cyber-title {
  @include gradient-text();
  font-size: $font-2xl;
  font-weight: 700;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  margin-bottom: $spacing-md;

  @include respond-to(sm) {
    font-size: $font-xl;
  }
}

.cyber-subtitle {
  color: $neon-blue;
  font-size: $font-lg;
  text-shadow: 0 0 10px rgba($neon-blue, 0.6);

  @include respond-to(sm) {
    font-size: $font-md;
  }
}

.history-container {
  max-width: 1000px;
  margin: 0 auto;
}

.filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-xl;
  padding: $spacing-lg;
  margin-bottom: $spacing-xl;
  box-shadow: $glow-blue;
  flex-wrap: wrap;
  gap: $spacing-md;

  @include respond-to(sm) {
    flex-direction: column;
    align-items: stretch;
  }
}

.filter-group {
  display: flex;
  align-items: center;
  gap: $spacing-md;

  @include respond-to(sm) {
    justify-content: center;
  }
}

.filter-group label {
  color: $neon-pink;
  font-weight: bold;
  text-shadow: 0 0 8px rgba($neon-pink, 0.5);
}

.filter-group select {
  background: rgba($cyber-darker, 0.8);
  border: 1px solid $neon-purple;
  border-radius: $radius-lg;
  padding: $spacing-sm $spacing-md;
  color: $neon-blue;
  font-family: inherit;
  font-size: $font-sm;
  transition: all $transition-normal ease;
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: $neon-blue;
    box-shadow: $glow-blue;
    transform: translateY(-2px);
  }

  &::placeholder {
    color: $text-muted;
  }
}

.filter-actions {
  display: flex;
  gap: $spacing-sm;
  flex-wrap: wrap;

  @include respond-to(sm) {
    justify-content: center;
  }
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.history-item {
  @include cyber-card();
  @include glass-effect(0.15);
  border-radius: $radius-xl;
  padding: $spacing-lg;
  box-shadow: $glow-purple;
  transition: all $transition-normal ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: $glow-combo;
  }

  @include respond-to(sm) {
    padding: $spacing-md;
  }
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-md;
  padding-bottom: $spacing-sm;
  border-bottom: 1px solid rgba($neon-purple, 0.3);

  @include respond-to(sm) {
    flex-direction: column;
    gap: $spacing-sm;
    text-align: center;
  }
}

.item-type {
  @include gradient-text();
  font-weight: bold;
  text-shadow: 0 0 10px rgba($neon-purple, 0.5);
}

.item-date {
  color: $neon-blue;
  font-size: $font-sm;
  text-shadow: 0 0 8px rgba($neon-blue, 0.5);
}

.item-content {
  display: flex;
  margin-bottom: $spacing-md;
  gap: $spacing-md;

  @include respond-to(sm) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

.item-icon {
  font-size: $font-3xl;
  text-shadow: 0 0 15px rgba($neon-purple, 0.6);
  transition: all $transition-normal ease;

  .history-item:hover & {
    transform: scale(1.1) rotate(5deg);
    text-shadow: 0 0 20px rgba($neon-pink, 0.8);
  }

  @include respond-to(sm) {
    font-size: $font-2xl;
  }
}

.item-details {
  flex: 1;
}

.item-question,
.item-result,
.item-interpretation {
  color: $text-primary;
  margin-bottom: $spacing-sm;
  line-height: 1.5;
  background: rgba($cyber-darker, 0.5);
  padding: $spacing-sm;
  border-radius: $radius-lg;
  border: 1px solid rgba($neon-blue, 0.2);
  box-shadow: 0 0 10px rgba($neon-blue, 0.1);
}

.item-question strong,
.item-result strong,
.item-interpretation strong {
  color: $neon-pink;
  text-shadow: 0 0 8px rgba($neon-pink, 0.5);
}

.tarot-history-list {
  list-style-type: none;
  padding: 0;
  margin: $spacing-xs 0;
}

.tarot-history-list li {
  margin-bottom: $spacing-xs;
  color: $neon-blue;
  text-shadow: 0 0 5px rgba($neon-blue, 0.3);
}

.item-actions {
  display: flex;
  gap: $spacing-sm;
  flex-wrap: wrap;

  @include respond-to(sm) {
    justify-content: center;
  }
}

.no-records {
  text-align: center;
  color: $neon-blue;
  font-size: $font-lg;
  padding: $spacing-2xl;
  @include cyber-card('secondary');
  @include glass-effect(0.1);
  border-radius: $radius-xl;
  box-shadow: $glow-purple;
  text-shadow: 0 0 10px rgba($neon-blue, 0.6);
}
</style>
