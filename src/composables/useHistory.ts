import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useHistoryStore } from '../store/history';
import { useDivinationStore } from '../store/divination';
import { ElMessageBox } from 'element-plus';
import i18n from '../plugins/i18n';
import type { TarotCard } from '../types';

export function useHistory() {
  const router = useRouter();
  const historyStore = useHistoryStore();
  const divinationStore = useDivinationStore();

  const filterType = ref('');

  const filteredRecords = computed(() => {
    if (!filterType.value) {
      return historyStore.records;
    }
    return historyStore.records.filter(record => record.type === filterType.value);
  });

  const divinationTypes = computed(() => {
    return divinationStore.divinationTypes;
  });

  const getDivinationTypeName = (typeId: string) => {
    const type = divinationStore.getDivinationTypeById(typeId);
    return type ? type.name : typeId;
  };

  const getResultIcon = (typeId: string) => {
    const icons: Record<string, string> = {
      iChing: '🔮',
      tarot: '🃏',
      qianShi: '🎋',
      plumFlower: '🌸',
    };
    return icons[typeId] || '🔮';
  };

  const getTarotCardName = (card: TarotCard & { reversed?: boolean; name?: string }) => {
    // 如果卡片有name属性，直接使用
    if (card.name) {
      return card.name + (card.reversed ? ' (逆位)' : '');
    }

    // 大阿卡纳牌 (suit = -1)
    if (card.suit === -1) {
      const majorArcana = [
        '愚者',
        '魔术师',
        '女祭司',
        '皇后',
        '皇帝',
        '教皇',
        '恋人',
        '战车',
        '力量',
        '隐者',
        '命运之轮',
        '正义',
        '倒吊人',
        '死神',
        '节制',
        '恶魔',
        '塔',
        '星星',
        '月亮',
        '太阳',
        '审判',
        '世界',
      ];
      return (
        (majorArcana[card.number] || `大阿卡纳${card.number}`) + (card.reversed ? ' (逆位)' : '')
      );
    }

    // 小阿卡纳牌
    const suits = ['♣', '♦', '♥', '♠'];
    const suitSymbol = suits[card.suit] || '';

    let cardValue = '';
    if (card.number === 1) {
      cardValue = 'A';
    } else if (card.number > 1 && card.number <= 10) {
      cardValue = card.number.toString();
    } else {
      const names = ['J', 'Q', 'K'];
      cardValue = names[card.number - 11] || card.number.toString();
    }

    return `${suitSymbol}${cardValue}` + (card.reversed ? ' (逆位)' : '');
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-CN');
  };

  const viewDetails = (id: string) => {
    // 跳转到详情页面
    router.push(`/history/${id}`);
  };

  const removeRecord = (id: string) => {
    ElMessageBox.confirm(i18n.global.t('history.confirmDelete'), '确认删除', {
      confirmButtonText: i18n.global.t('history.yes'),
      cancelButtonText: i18n.global.t('history.no'),
      type: 'warning',
    })
      .then(() => {
        historyStore.removeRecord(id);
      })
      .catch(() => {
        // 用户取消删除
      });
  };

  const clearHistory = () => {
    ElMessageBox.confirm('确定要清空所有历史记录吗？', '确认清空', {
      confirmButtonText: i18n.global.t('history.yes'),
      cancelButtonText: i18n.global.t('history.no'),
      type: 'warning',
    })
      .then(() => {
        historyStore.clearHistory();
      })
      .catch(() => {
        // 用户取消清空
      });
  };

  const goHome = () => {
    router.push('/');
  };

  const refreshHistory = () => {
    // 重新加载历史记录
    historyStore.$reset();
  };

  return {
    filterType,
    filteredRecords,
    divinationTypes,
    getDivinationTypeName,
    getResultIcon,
    getTarotCardName,
    formatDate,
    viewDetails,
    removeRecord,
    clearHistory,
    goHome,
    refreshHistory,
  };
}