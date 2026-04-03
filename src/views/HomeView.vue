<template>
  <div class="home">
    <div class="content">
      <div class="intro-card">
        <h2>欢迎使用赛博占卜</h2>
        <p>探索古老的占卜智慧，结合现代科技的力量，为您提供精准的人生指导。</p>
        <router-link
          to="/divination"
          class="button"
        >
          开始占卜
        </router-link>
      </div>

      <div class="features">
        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'yi-jing' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🔮
          </div>
          <h3>易经六十四卦</h3>
          <p>传统易经算卦方法</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'tarot' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🃏
          </div>
          <h3>塔罗牌</h3>
          <p>78张塔罗牌随机抽取</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'qian-shi' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🎋
          </div>
          <h3>签诗</h3>
          <p>传统签诗的数字化抽取</p>
        </router-link>

        <router-link
          :to="{ name: 'RuleDetail', params: { type: 'plum-blossom' } }"
          class="feature-card"
        >
          <div class="feature-icon">
            🔢
          </div>
          <h3>梅花易数</h3>
          <p>基于数字和时间的算卦方法</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.home {
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 80px;
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.intro-card {
  background: rgba(20, 20, 40, 0.8);
  border: 1px solid #333;
  padding: 40px;
  text-align: center;
  margin-bottom: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1);
}

.intro-card h2 {
  color: #00f0ff;
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

.intro-card p {
  color: #ccc;
  margin-bottom: 30px;
  font-size: 16px;
  line-height: 1.7;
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

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.feature-card {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  padding: 30px;
  text-align: center;
  transition: all 0.3s ease;
  text-decoration: none;
  border-radius: 8px;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.2);
  border-color: #00f0ff;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

.feature-card h3 {
  color: #00f0ff;
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 700;
}

.feature-card p {
  color: #ccc;
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .home {
    padding: 20px;
    padding-top: 60px;
  }
  
  .intro-card {
    padding: 30px;
  }
  
  .intro-card h2 {
    font-size: 24px;
  }
  
  .features {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .feature-card {
    padding: 20px;
  }
}
</style>