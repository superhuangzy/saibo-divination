// 导出/导入工具函数

import { loadDivinationHistory, saveDivinationHistory } from './helpers/storage';
import type { DivinationRecord } from '../store';

/**
 * 导出历史记录为JSON文件
 */
export const exportHistory = (): void => {
  try {
    const history = loadDivinationHistory([]);
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `cyber-fortune-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('导出历史记录时出错:', error);
    alert('导出历史记录失败，请重试');
  }
};

/**
 * 导入历史记录从JSON文件
 * @param file JSON文件
 * @returns Promise<boolean> 导入是否成功
 */
export const importHistory = (file: File): Promise<boolean> => {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const importedHistory = JSON.parse(e.target?.result as string) as DivinationRecord[];
          
          if (Array.isArray(importedHistory)) {
            // 验证导入的数据格式
            const validHistory = importedHistory.filter((item): item is DivinationRecord => {
              return typeof item === 'object' &&
                item !== null &&
                typeof item.id === 'string' &&
                typeof item.type === 'string' &&
                typeof item.question === 'string' &&
                typeof item.timestamp === 'number';
            });
            
            // 保存导入的历史记录
            saveDivinationHistory(validHistory);
            resolve(true);
          } else {
            throw new Error('Invalid history format');
          }
        } catch (error) {
          console.error('解析导入文件时出错:', error);
          alert('导入文件格式错误，请确保是有效的历史记录文件');
          resolve(false);
        }
      };
      
      reader.onerror = () => {
        console.error('读取文件时出错');
        alert('读取文件失败，请重试');
        resolve(false);
      };
      
      reader.readAsText(file);
    } catch (error) {
      console.error('导入历史记录时出错:', error);
      alert('导入历史记录失败，请重试');
      resolve(false);
    }
  });
};
