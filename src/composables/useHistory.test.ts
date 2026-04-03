import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useHistory } from './useHistory';

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

vi.mock('element-plus', () => ({
  ElMessageBox: {
    confirm: vi.fn().mockResolvedValue(true),
  },
}));

describe('useHistory composable', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.clear();
  });

  it('should have empty records initially', () => {
    const { filteredRecords } = useHistory();
    expect(filteredRecords.value).toEqual([]);
  });

  it('should filter records by type', () => {
    const { filterType, filteredRecords } = useHistory();
    
    filterType.value = 'tarot';
    expect(filteredRecords.value).toEqual([]);
    
    filterType.value = 'iChing';
    expect(filteredRecords.value).toEqual([]);
  });

  it('should format date correctly', () => {
    const { formatDate } = useHistory();
    
    const timestamp = new Date('2024-01-15T10:30:00').getTime();
    const formatted = formatDate(timestamp);
    
    expect(formatted).toContain('2024');
  });

  it('should return correct result icon', () => {
    const { getResultIcon } = useHistory();
    
    expect(getResultIcon('iChing')).toBe('🔮');
    expect(getResultIcon('tarot')).toBe('🃏');
    expect(getResultIcon('qianShi')).toBe('🎋');
    expect(getResultIcon('plumFlower')).toBe('🌸');
    expect(getResultIcon('unknown')).toBe('🔮');
  });

  it('should have divination types available', () => {
    const { divinationTypes } = useHistory();
    
    expect(divinationTypes.value.length).toBeGreaterThan(0);
    expect(divinationTypes.value.some(t => t.id === 'tarot')).toBe(true);
    expect(divinationTypes.value.some(t => t.id === 'iChing')).toBe(true);
  });
});
