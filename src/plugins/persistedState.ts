import type { PiniaPluginContext } from 'pinia';

/**
 * Pinia 状态持久化插件
 * - 在 localStorage 中存储状态
 * - 应用启动时从 localStorage 恢复状态
 * - 状态变化时自动保存到 localStorage
 */
export function persistedState() {
  return (context: PiniaPluginContext) => {
    const { store } = context;
    const storeKey = `pinia_${store.$id}`;

    // 从 localStorage 恢复状态
    const savedState = localStorage.getItem(storeKey);
    if (savedState) {
      try {
        store.$patch(JSON.parse(savedState));
      } catch (error) {
        console.error('Failed to restore state from localStorage:', error);
      }
    }

    // 监听状态变化，自动保存到 localStorage
    store.$subscribe((mutation, state) => {
      localStorage.setItem(storeKey, JSON.stringify(state));
    });
  };
}
