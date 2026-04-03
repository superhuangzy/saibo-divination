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
.history-view {
  padding: 2rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c14 0%, #141428 100%);
}

.cyber-header {
  text-align: center;
  margin-bottom: 3rem;
}

.cyber-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(90deg, #bc13fe, #00f0ff, #ff00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 10px rgba(188, 19, 254, 0.5);
  margin-bottom: 1rem;
}

.cyber-subtitle {
  font-size: 1.2rem;
  color: #00f0ff;
  text-shadow: 0 0 5px rgba(0, 240, 255, 0.5);
}

.history-container {
  max-width: 1000px;
  margin: 0 auto;
}

.filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(20, 20, 40, 0.7);
  border: 1px solid #00f0ff;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.filter-group label {
  color: #ff00ff;
  font-weight: bold;
}

.filter-group select {
  background: rgba(8, 8, 16, 0.7);
  border: 1px solid #bc13fe;
  border-radius: 5px;
  padding: 0.5rem;
  color: #00f0ff;
}

.filter-group select:focus {
  outline: none;
  border-color: #00f0ff;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

.cyber-button {
  padding: 12px 25px;
  background: linear-gradient(90deg, #bc13fe, #00f0ff);
  color: #0c0c14;
  font-weight: bold;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 15px rgba(188, 19, 254, 0.5);
}

.cyber-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 20px rgba(188, 19, 254, 0.8);
}

.cyber-button.secondary {
  background: transparent;
  border: 1px solid #00f0ff;
  color: #00f0ff;
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
}

.cyber-button.secondary:hover {
  background: rgba(0, 240, 255, 0.1);
  box-shadow: 0 5px 20px rgba(0, 240, 255, 0.5);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.history-item {
  background: rgba(20, 20, 40, 0.7);
  border: 1px solid #bc13fe;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 0 15px rgba(188, 19, 254, 0.2);
}

.item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(188, 19, 254, 0.3);
}

.item-type {
  color: #ff00ff;
  font-weight: bold;
}

.item-date {
  color: #00f0ff;
  font-size: 0.9rem;
}

.item-content {
  display: flex;
  margin-bottom: 1rem;
}

.item-icon {
  font-size: 2rem;
  margin-right: 1rem;
}

.item-details {
  flex: 1;
}

.item-question,
.item-result,
.item-interpretation {
  color: #00f0ff;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.item-question strong,
.item-result strong,
.item-interpretation strong {
  color: #ff00ff;
}

.tarot-history-list {
  list-style-type: none;
  padding: 0;
  margin: 0.2rem 0;
}

.tarot-history-list li {
  margin-bottom: 0.2rem;
}

.item-actions {
  display: flex;
  gap: 1rem;
}

.cyber-button.small {
  padding: 8px 15px;
  font-size: 0.9rem;
}

.no-records {
  text-align: center;
  color: #00f0ff;
  font-size: 1.2rem;
  padding: 3rem;
}
</style>
