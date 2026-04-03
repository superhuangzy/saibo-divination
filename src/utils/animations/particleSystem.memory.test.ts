import { ParticleSystem, ParticleConfig } from './particleSystem';

// 内存泄漏测试
const runMemoryTest = () => {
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
    duration: 1,
    color: ['#ff00ff', '#00f0ff', '#bc13fe', '#ffff00'],
    size: { min: 2, max: 5 },
  };

  // 测试次数
  const testCount = 100;
  let testIteration = 0;

  console.log('开始内存泄漏测试...');

  // 运行测试
  const runTest = () => {
    if (testIteration >= testCount) {
      console.log('内存泄漏测试完成！');
      console.log(`共运行 ${testCount} 次测试`);
      
      // 清理
      document.body.removeChild(container);
      
      // 输出内存使用情况
      if (performance && performance.memory) {
        const memory = performance.memory;
        console.log('内存使用情况:');
        console.log(`已使用内存: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)} MB`);
        console.log(`总内存: ${(memory.totalJSHeapSize / 1024 / 1024).toFixed(2)} MB`);
        console.log(`内存限制: ${(memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2)} MB`);
      }
      
      return;
    }

    const system = new ParticleSystem(container);
    
    // 创建粒子效果
    system.create(config);

    // 等待粒子效果完成
    setTimeout(() => {
      system.destroy();
      testIteration++;
      
      if (testIteration % 10 === 0) {
        console.log(`已完成 ${testIteration}/${testCount} 次测试`);
        
        // 输出内存使用情况
        if (performance && performance.memory) {
          const memory = performance.memory;
          console.log(`内存使用: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)} MB`);
        }
      }
      
      // 运行下一次测试
      runTest();
    }, config.duration * 1000 + 100);
  };

  runTest();
};

// 导出测试函数
export { runMemoryTest };

// 如果在浏览器环境中直接运行
if (typeof window !== 'undefined') {
  // 等待DOM加载完成
  window.addEventListener('DOMContentLoaded', runMemoryTest);
}
