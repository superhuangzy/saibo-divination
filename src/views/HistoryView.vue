<template>
  <div class="history-view">
    <div class="content">
      <h1>历史记录</h1>
      
      <div v-if="history.length > 0" class="history-list">
        <div
          v-for="item in history"
          :key="item.id"
          class="history-item"
          @click="viewDetail(item.id)"
        >
          <div class="history-header">
            <h3>{{ getDivinationTypeName(item.type) }}</h3>
            <span class="history-date">{{ formatDate(item.timestamp) }}</span>
          </div>
          <div class="history-question" v-if="item.question">
            {{ item.question }}
          </div>
          <div class="history-preview">
            {{ getPreview(item) }}
          </div>
        </div>
      </div>
      
      <div v-else class="no-history">
        <p>暂无历史记录</p>
        <router-link to="/divination" class="button">开始占卜</router-link>
      </div>
      
      <!-- 返回按钮 -->
      <router-link to="/" class="button secondary">返回首页</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useHistoryStore } from '../store/history';

const router = useRouter();
const historyStore = useHistoryStore();

const history = computed(() => historyStore.history);

const getDivinationTypeName = (type: string) => {
  const types: Record<string, string> = {
    'yi-jing': '易经六十四卦',
    'tarot': '塔罗牌',
    'qian-shi': '签诗',
    'plum-blossom': '梅花易数'
  };
  return types[type] || type;
};

const formatDate = (timestamp: string) => {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getPreview = (item: any) => {
  switch (item.type) {
    case 'tarot':
      return `抽到了 ${item.result.cards.length} 张牌`;
    case 'yi-jing':
      return item.result.hexagram.name;
    case 'qian-shi':
      return `第 ${item.result.lottery.number} 签`;
    case 'plum-blossom':
      return `${item.result.upperTrigram.name} 上卦，${item.result.lowerTrigram.name} 下卦`;
    default:
      return '占卜结果';
  }
};

const viewDetail = (id: string) => {
  router.push(`/history/${id}`);
};
</script>

<style scoped>
.history-view {
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 80px;
}

.content {
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

h1 {
  color: #00f0ff;
  text-align: center;
  margin-bottom: 40px;
  font-size: 32px;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

.history-list {
  margin-bottom: 30px;
}

.history-item {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.history-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.2);
  border-color: #00f0ff;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.history-header h3 {
  color: #00f0ff;
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.history-date {
  color: #999;
  font-size: 14px;
}

.history-question {
  color: #ccc;
  margin-bottom: 10px;
  font-size: 14px;
  line-height: 1.4;
}

.history-preview {
  color: #999;
  font-size: 14px;
}

.no-history {
  text-align: center;
  padding: 60px 20px;
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  margin-bottom: 30px;
}

.no-history p {
  color: #ccc;
  margin-bottom: 30px;
  font-size: 16px;
}

.button {
  display: inline-block;
  background: linear-gradient(135deg, #00f0ff, #0066ff);
  color: #0c0c14;
  padding: 12px 24px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.3);
}

.button.secondary {
  background: rgba(30, 30, 60, 0.8);
  color: #00f0ff;
  border: 1px solid #00f0ff;
  margin-top: 20px;
}

.button.secondary:hover {
  background: rgba(0, 240, 255, 0.1);
}

@media (max-width: 768px) {
  .history-view {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .history-item {
    padding: 15px;
  }
  
  .history-header h3 {
    font-size: 16px;
  }
  
  .no-history {
    padding: 40px 20px;
  }
}
</style>