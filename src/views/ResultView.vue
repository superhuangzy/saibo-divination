<template>
  <div class="result-view">
    <div class="content">
      <h1>占卜结果</h1>
      
      <div v-if="result" class="result-card">
        <!-- 问题显示 -->
        <div v-if="result.question" class="question-section">
          <h2>您的问题</h2>
          <p>{{ result.question }}</p>
        </div>
        
        <!-- 结果显示 -->
        <div class="result-content">
          <h2>占卜结果</h2>
          
          <!-- 塔罗牌结果 -->
          <div v-if="result.type === 'tarot'" class="tarot-result">
            <div class="cards">
              <div
                v-for="(card, index) in result.result.cards"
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
              <h3>解读</h3>
              <pre>{{ result.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 易经结果 -->
          <div v-else-if="result.type === 'yi-jing'" class="yi-jing-result">
            <div class="hexagram">
              <h3>{{ result.result.hexagram.name }}</h3>
              <div class="hexagram-symbol">{{ result.result.hexagram.symbol }}</div>
            </div>
            <div class="interpretation">
              <h3>解读</h3>
              <pre>{{ result.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 签诗结果 -->
          <div v-else-if="result.type === 'qian-shi'" class="qian-shi-result">
            <div class="lottery">
              <h3>{{ result.result.lottery.name }}</h3>
              <div class="lottery-number">第{{ result.result.lottery.number }}签</div>
            </div>
            <div class="interpretation">
              <h3>签文</h3>
              <pre>{{ result.result.lottery.content }}</pre>
              <h3>解读</h3>
              <pre>{{ result.result.interpretation }}</pre>
            </div>
          </div>
          
          <!-- 梅花易数结果 -->
          <div v-else-if="result.type === 'plum-blossom'" class="plum-blossom-result">
            <div class="numbers">
              <h3>梅花易数</h3>
              <p>上卦: {{ result.result.upperTrigram.name }}</p>
              <p>下卦: {{ result.result.lowerTrigram.name }}</p>
              <p>动爻: {{ result.result.movingLine }}</p>
            </div>
            <div class="interpretation">
              <h3>解读</h3>
              <pre>{{ result.result.interpretation }}</pre>
            </div>
          </div>
        </div>
        
        <!-- 操作按钮 -->
        <div class="action-buttons">
          <router-link to="/" class="button">返回首页</router-link>
          <router-link to="/divination" class="button secondary">再次占卜</router-link>
        </div>
      </div>
      
      <div v-else class="no-result">
        <p>暂无占卜结果</p>
        <router-link to="/divination" class="button">开始占卜</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDivinationStore } from '../store/divination';

const divinationStore = useDivinationStore();
const result = computed(() => divinationStore.currentResult);
</script>

<style scoped>
.result-view {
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

.result-card {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1);
}

h2 {
  color: #00f0ff;
  margin-bottom: 15px;
  font-size: 20px;
  font-weight: 600;
}

h3 {
  color: #fff;
  margin-bottom: 10px;
  font-size: 18px;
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

.hexagram h3 {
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

.lottery h3 {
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

.no-result {
  text-align: center;
  padding: 60px 20px;
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
}

.no-result p {
  color: #ccc;
  margin-bottom: 30px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .result-view {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .result-card {
    padding: 20px;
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