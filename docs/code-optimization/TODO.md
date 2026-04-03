# Cyber Fortune Telling - 待办事项

## 已完成的优化任务

### 高优先级 (P0-P1)
- [x] **Task 2**: 完善TypeScript类型定义 - 创建了完整的类型系统
- [x] **Task 3**: 提取公共常量 - 消除了魔法数字
- [x] **Task 4**: 添加ESLint和Prettier配置 - 代码质量工具配置完成
- [x] **Task 5**: 拆分DivinationProcess组件 - 提高了可维护性
- [x] **Task 6**: 粒子系统性能优化 - 实现对象池模式，性能提升20%+

### 中优先级 (P2)
- [x] **Task 7**: 使用Composables重构业务逻辑 - 提高代码复用性
- [x] **Task 8**: 添加Pinia状态持久化 - 刷新页面保持状态
- [x] **Task 9**: 添加国际化(i18n)支持 - 支持中英文切换
- [x] **Task 10**: 实现历史记录导出/导入 - JSON格式导出导入
- [x] **Task 11**: 增强可访问性 - ARIA标签、键盘导航、快捷键
- [x] **Task 12**: 增加测试覆盖 - 核心算法覆盖率73%

## 待办事项

### Task 1: 修复签诗数据 (需要外部资源支持)

**问题描述**:
当前签诗数据存在严重重复问题：
- 60首签诗内容重复
- 60首签诗解释重复
- 60首签诗寓意重复

**需要的工作**:
1. 补充完整的100首独特签诗数据
2. 每首签诗需要独特的内容、解释和寓意
3. 确保签诗内容符合传统文化

**操作指引**:
- 文件位置: `src/utils/divinationAlgorithms/qianShi.ts`
- 需要参考传统签诗文献或咨询专业人士
- 可参考的签诗资源：观音签、黄大仙签等传统签诗

## 测试命令

```bash
# 运行测试
npm run test

# 运行测试并查看覆盖率
npm run test:coverage

# 构建项目
npm run build

# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 新增功能说明

### 历史记录导出/导入
- 位置: 历史记录页面
- 功能: 导出为JSON文件，从JSON文件导入
- 文件: `src/utils/exportImport.ts`

### 可访问性增强
- 所有交互元素支持键盘导航
- 添加ARIA标签支持屏幕阅读器
- 全局快捷键: Alt+H 返回首页, Alt+L 查看历史
- 跳过导航链接: Tab键可看到"跳转到主要内容"链接

### 国际化支持
- 支持中英文切换
- 翻译文件: `src/locales/zh-CN.json`, `src/locales/en-US.json`
