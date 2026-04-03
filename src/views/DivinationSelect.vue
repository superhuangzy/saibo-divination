<template>
  <div class="divination-select">
    <div class="content">
      <h1>选择占卜方式</h1>
      <p>请选择您想要使用的占卜方法</p>
      
      <div class="divination-types">
        <div
          v-for="type in divinationTypes"
          :key="type.id"
          class="divination-card"
          @click="selectDivination(type.id)"
        >
          <div class="divination-icon">{{ type.icon }}</div>
          <h3>{{ type.name }}</h3>
          <p>{{ type.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const divinationTypes = [
  {
    id: 'yi-jing',
    name: '易经六十四卦',
    description: '传统易经算卦方法，通过爻辞解读人生运势',
    icon: '🔮'
  },
  {
    id: 'tarot',
    name: '塔罗牌',
    description: '78张塔罗牌随机抽取，揭示内心与未来',
    icon: '🃏'
  },
  {
    id: 'qian-shi',
    name: '签诗',
    description: '传统签诗的数字化抽取，提供人生指导',
    icon: '🎋'
  },
  {
    id: 'plum-blossom',
    name: '梅花易数',
    description: '基于数字和时间的算卦方法，快速解读',
    icon: '🔢'
  }
];

const selectDivination = (type: string) => {
  router.push(`/divination/${type}`);
};
</script>

<style scoped>
.divination-select {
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

h1 {
  color: #00f0ff;
  text-align: center;
  margin-bottom: 10px;
  font-size: 32px;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

p {
  color: #ccc;
  text-align: center;
  margin-bottom: 40px;
  font-size: 16px;
}

.divination-types {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.divination-card {
  background: rgba(20, 20, 40, 0.6);
  border: 1px solid #333;
  padding: 30px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
  border-radius: 8px;
}

.divination-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.2);
  border-color: #00f0ff;
}

.divination-icon {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}

.divination-card h3 {
  color: #00f0ff;
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 700;
}

.divination-card p {
  color: #ccc;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .divination-select {
    padding: 20px;
    padding-top: 60px;
  }
  
  h1 {
    font-size: 28px;
  }
  
  .divination-types {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .divination-card {
    padding: 20px;
  }
}
</style>