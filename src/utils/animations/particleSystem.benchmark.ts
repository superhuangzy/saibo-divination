import { ParticleSystem, ParticleConfig } from './particleSystem';

// 性能基准测试
const runBenchmark = () => {
  // 创建测试容器
  const container = document.createElement('div');
  container.style.width = '500px';
  container.style.height = '500px';
  container.style.position = 'relative';
  document.body.appendChild(container);

  // 测试配置
  const config: ParticleConfig = {
    type: 'firework',
    count: 50,
    duration: 2,
    color: ['#ff00ff', '#00f0ff', '#bc13fe', '#ffff00'],
    size: { min: 2, max: 5 },
  };

  // 测试次数
  const testCount = 10;
  let totalTime = 0;

  console.log('开始性能基准测试...');

  // 运行测试
  const runTest = (iteration: number) => {
    if (iteration >= testCount) {
      // 计算平均时间
      const averageTime = totalTime / testCount;
      console.log(`测试完成！`);
      console.log(`平均时间: ${averageTime.toFixed(2)}ms`);
      console.log(`总运行时间: ${totalTime.toFixed(2)}ms`);
      
      // 清理
      document.body.removeChild(container);
      return;
    }

    const startTime = performance.now();
    const system = new ParticleSystem(container);
    
    // 创建粒子效果
    system.create(config);

    // 等待粒子效果完成
    setTimeout(() => {
      system.destroy();
      const endTime = performance.now();
      const duration = endTime - startTime;
      totalTime += duration;
      console.log(`测试 ${iteration + 1}/${testCount}: ${duration.toFixed(2)}ms`);
      
      // 运行下一次测试
      setTimeout(() => runTest(iteration + 1), 500);
    }, config.duration * 1000 + 500);
  };

  runTest(0);
};

// 导出测试函数
export { runBenchmark };

// 如果在浏览器环境中直接运行
if (typeof window !== 'undefined') {
  // 等待DOM加载完成
  window.addEventListener('DOMContentLoaded', runBenchmark);
}
