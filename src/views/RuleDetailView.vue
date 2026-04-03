<template>
  <div class="rule-detail">
    <div class="content">
      <h1>{{ getRuleTitle(ruleType) }}</h1>
      
      <div class="rule-content">
        <!-- 易经规则 -->
        <div v-if="ruleType === 'yi-jing'" class="rule-section">
          <h2>易经六十四卦</h2>
          <p>易经是中国古代的经典著作，包含六十四卦，每卦由六个爻组成。通过投掷硬币或蓍草来生成卦象，然后根据卦辞和爻辞来解读。</p>
          <h3>占卜方法</h3>
          <ol>
            <li>集中注意力，思考你的问题</li>
            <li>系统会随机生成一个卦象</li>
            <li>根据卦象和爻辞进行解读</li>
          </ol>
        </div>
        
        <!-- 塔罗牌规则 -->
        <div v-else-if="ruleType === 'tarot'" class="rule-section">
          <h2>塔罗牌</h2>
          <p>塔罗牌是一种古老的占卜工具，包含78张牌，分为大阿卡那和小阿卡那。通过抽取牌组并根据牌面含义来解读问题。</p>
          <h3>牌阵选择</h3>
          <ul>
            <li><strong>单牌</strong>：简单直接的回答</li>
            <li><strong>三牌</strong>：过去、现在、未来</li>
            <li><strong>五牌</strong>：更详细的解读，包括指导建议</li>
          </ul>
        </div>
        
        <!-- 签诗规则 -->
        <div v-else-if="ruleType === 'qian-shi'" class="rule-section">
          <h2>签诗</h2>
          <p>签诗是传统的占卜方式，通过随机抽取签文来获得指导。每个签文都有特定的含义和解读。</p>
          <h3>占卜方法</h3>
          <ol>
            <li>集中注意力，思考你的问题</li>
            <li>系统会随机抽取一支签</li>
            <li>根据签文内容进行解读</li>
          </ol>
        </div>
        
        <!-- 梅花易数规则 -->
        <div v-else-if="ruleType === 'plum-blossom'" class="rule-section">
          <h2>梅花易数</h2>
          <p>梅花易数是宋代邵雍创立的占卜方法，通过数字和时间来生成卦象，然后进行解读。</p>
          <h3>占卜方法</h3>
          <ol>
            <li>集中注意力，思考你的问题</li>
            <li>系统会根据当前时间和随机数生成卦象</li>
            <li>根据卦象和动爻进行解读</li>
          </ol>
        </div>
        
        <!-- 未知规则 -->
        <div v-else class="rule-section">
          <h2>未知占卜类型</h2>
          <p>请选择有效的占卜类型。</p>
        </div>
      </div>
      
      <!-- 返回按钮 -->
      <router-link to="/" class="button">返回首页</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const ruleType = computed(() => route.params.type as string);

const getRuleTitle = (type: string) => {
  const titles: Record<string, string> = {
    'yi-jing': '易经六十四卦规则',
    'tarot': '塔罗牌规则',
    'qian-shi': '签诗规则',
    'plum-blossom': '梅花易数规则'
  };
  return titles[type] || '占卜规则';
};
</script>

<style scoped>
.rule-detail {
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

.rule-content {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  border-radius: 8px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1);
}

h2 {
  color: #00f0ff;
  margin-bottom: 20px;
  font-size: 24px;
  font-weight: 700;
}

h3 {
  color: #fff;
  margin-bottom: 15px;
  margin-top: 25px;
  font-size: 18px;
  font-weight: 600;
}

p {
  color: #ccc;
  margin-bottom: 20px;
  line-height: 1.6;
  font-size: 16px;
}

ol, ul {
  color: #ccc;
  margin-bottom: 20px;
  padding-left: 25px;
}

li {
  margin-bottom: 10px;
  line-height: 1.5;
}

strong {
  color: #00f0ff;
  font-weight: bold;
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

@media (max-width: 768px) {
  .rule-detail {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .rule-content {
    padding: 20px;
  }
  
  h2 {
    font-size: 20px;
  }
  
  h3 {
    font-size: 16px;
  }
  
  p {
    font-size: 14px;
  }
}
</style>