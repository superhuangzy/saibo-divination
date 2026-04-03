<template>
  <div class="history-detail">
    <div class="content">
      <h1>历史记录详情</h1>
      
      <div v-if="historyItem" class="history-card">
        <!-- 基本信息 -->
        <div class="history-header">
          <h2>{{ getDivinationTypeName(historyItem.type) }}</h2>
          <span class="history-date">{{ formatDate(historyItem.timestamp) }}</span>
        </div>
        
        <!-- 问题显示 -->
        <div v-if="historyItem.question" class="question-section">
          <h3>您的问题</h3>
          <p>{{ historyItem.question }}</p>
        </div>
        
        <!-- 结果显示 -->
        <div class="result-content">
          <h3>占卜结果</h3>
          
          <!-- 塔罗牌结果 -->
          <div v-if="historyItem.type === 'tarot'" class="tarot-result">
            <div class="cards">
              <div
                v-for="(card, index) in historyItem.result.cards"
                :key="index"
                class="tarot-card"
              >
                <div class="card-name">
                  {{ card.name }}
                  <span v-if="card.reversed" class="reversed">逆位</span>
                </div>
                <div class="card-meaning">{{ card.meaning }}</div>
              </div>
            </div>
            <div class="interpretation">
              <h4>解读</h4>
              <pre>{{ historyItem.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 易经结果 -->
          <div v-else-if="historyItem.type === 'yi-jing'" class="yi-jing-result">
            <div class="hexagram">
              <h4>{{ historyItem.result.hexagram.name }}</h4>
              <div class="hexagram-symbol">{{ historyItem.result.hexagram.symbol }}</div>
            </div>
            <div class="interpretation">
              <h4>解读</h4>
              <pre>{{ historyItem.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 签诗结果 -->
          <div v-else-if="historyItem.type === 'qian-shi'" class="qian-shi-result">
            <div class="lottery">
              <h4>{{ historyItem.result.lottery.name }}</h4>
              <div class="lottery-number">第{{ historyItem.result.lottery.number }}签</div>
            </div>
            <div class="interpretation">
              <h4>签文</h4>
              <pre>{{ historyItem.result.lottery.content }}</pre>
              <h4>解读</h4>
              <pre>{{ historyItem.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 梅花易数结果 -->
          <div v-else-if="historyItem.type === 'plum-blossom'" class="plum-blossom-result">
            <div class="numbers">
              <h4>梅花易数</h4>
              <p>上卦: {{ historyItem.result.upperTrigram.name }}</p>
              <p>下卦: {{ historyItem.result.lowerTrigram.name }}</p>
              <p>动爻: {{ historyItem.result.movingLine }}</p>
            </div>
            <div class="interpretation">
              <h4>解读</h4>
              <pre>{{ historyItem.result.interpretation }}</pre>
            </div>
          </div>
        </div>
        
        <!-- 操作按钮 -->
        <div class="action-buttons">
          <router-link to="/history" class="button">返回历史记录</router-link>
          <router-link to="/" class="button secondary">返回首页</router-link>
        </div>
      </div>
      
      <div v-else class="no-history">
        <p>历史记录不存在</p>
        <router-link to="/history" class="button">返回历史记录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useHistoryStore } from '../store/history';

const route = useRoute();
const router = useRouter();
const historyStore = useHistoryStore();

const historyId = computed(() => route.params.id as string);
const historyItem = computed(() => historyStore.getHistoryItem(historyId.value));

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
</script>

<style scoped>
.history-detail {
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 80px;
}

.content {
  max-width: 1000px;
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

.history-card {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1);
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #333;
}

.history-header h2 {
  color: #00f0ff;
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.history-date {
  color: #999;
  font-size: 14px;
}

h3 {
  color: #fff;
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
}

h4 {
  color: #00f0ff;
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
}

.question-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #333;
}

.question-section p {
  color: #ccc;
  font-size: 16px;
  line-height: 1.5;
}

.result-content {
  margin-bottom: 30px;
}

/* 塔罗牌结果样式 */
.tarot-result .cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.tarot-card {
  background: rgba(30, 30, 60, 0.8);
  border: 1px solid #444;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
}

.card-name {
  color: #00f0ff;
  font-weight: bold;
  margin-bottom: 10px;
}

.card-name .reversed {
  color: #ff4080;
  font-size: 14px;
  margin-left: 10px;
}

.card-meaning {
  color: #ccc;
  font-size: 14px;
  line-height: 1.4;
}

/* 易经结果样式 */
.hexagram {
  text-align: center;
  margin-bottom: 30px;
}

.hexagram h4 {
  color: #00f0ff;
  margin-bottom: 10px;
}

.hexagram-symbol {
  font-size: 48px;
  color: #fff;
  line-height: 1.2;
}

/* 签诗结果样式 */
.lottery {
  text-align: center;
  margin-bottom: 30px;
}

.lottery h4 {
  color: #00f0ff;
  margin-bottom: 5px;
}

.lottery-number {
  color: #ccc;
  font-size: 14px;
}

/* 梅花易数结果样式 */
.numbers {
  margin-bottom: 30px;
}

.numbers p {
  color: #ccc;
  margin-bottom: 5px;
}

/* 解读样式 */
.interpretation {
  background: rgba(30, 30, 60, 0.6);
  border: 1px solid #444;
  border-radius: 8px;
  padding: 20px;
}

.interpretation pre {
  color: #ccc;
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-wrap;
  font-family: 'Arial', sans-serif;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 15px;
  margin-top: 30px;
  justify-content: center;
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
}

.button.secondary:hover {
  background: rgba(0, 240, 255, 0.1);
}

.no-history {
  text-align: center;
  padding: 60px 20px;
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
}

.no-history p {
  color: #ccc;
  margin-bottom: 30px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .history-detail {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .history-card {
    padding: 20px;
  }
  
  .history-header h2 {
    font-size: 20px;
  }
  
  .tarot-result .cards {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .button {
    width: 100%;
    text-align: center;
  }
}
</style>