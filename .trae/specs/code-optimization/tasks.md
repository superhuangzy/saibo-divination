# Cyber Fortune Telling - 代码优化与功能增强实施计划

## [ ] Task 1: 修复签诗数据
- **Priority**: P0
- **Depends On**: None
- **Description**: 
  - 分析当前签诗数据的重复情况
  - 补充完整、真实的100首签诗数据
  - 确保每首签诗有独特的内容、解释和寓意
  - 编写单元测试验证签诗数据的完整性和唯一性
- **Acceptance Criteria Addressed**: AC-1
- **Test Requirements**:
  - `programmatic` TR-1.1: validateQianShiData() 函数通过所有检查
  - `programmatic` TR-1.2: 100首签诗编号连续且唯一（1-100）
  - `programmatic` TR-1.3: 每首签诗的内容、解释、寓意字段不为空
  - `human-judgement` TR-1.4: 签诗内容符合传统文化，无明显错误
- **Notes**: 由于签诗数据需要专业的传统文化知识，可能需要外部资源支持

## [x] Task 2: 完善TypeScript类型定义
- **Priority**: P0
- **Depends On**: None
- **Description**: 
  - 创建 src/types/ 目录
  - 定义塔罗牌接口 (TarotCard, TarotSpread)
  - 定义签诗接口 (QianShiPoem)
  - 定义占卜结果接口 (DivinationResult, DivinationDetails)
  - 替换 DivinationProcess.vue 中的 any 类型
  - 运行 TypeScript 编译检查
- **Acceptance Criteria Addressed**: AC-2
- **Test Requirements**:
  - `programmatic` TR-2.1: tsc --noEmit 无错误
  - `programmatic` TR-2.2: 代码中无显式的 any 类型（除了必要的情况）
  - `human-judgement` TR-2.3: 类型定义清晰、完整、易于理解

## [x] Task 3: 提取公共常量
- **Priority**: P1
- **Depends On**: None
- **Description**: 
  - 创建 src/constants/ 目录
  - 提取占卜图标映射到 DIVINATION_ICONS
  - 提取存储限制常量 (MAX_HISTORY_RECORDS, MAX_PARTICLES)
  - 提取动画时长常量
  - 提取塔罗牌逆位概率常量
  - 更新所有使用这些常量的文件
- **Acceptance Criteria Addressed**: AC-3
- **Test Requirements**:
  - `programmatic` TR-3.1: 所有魔法数字已替换为常量
  - `human-judgement` TR-3.2: 常量命名清晰，用途明确
  - `programmatic` TR-3.3: 应用可以正常编译和运行

## [x] Task 4: 添加ESLint和Prettier配置
- **Priority**: P1
- **Depends On**: None
- **Description**: 
  - 安装 ESLint 相关依赖
  - 安装 Prettier 相关依赖
  - 创建 .eslintrc.cjs 配置文件
  - 创建 .prettierrc 配置文件
  - 创建 .eslintignore 和 .prettierignore
  - 添加 npm scripts (lint, format)
  - 运行 lint 并修复现有问题
- **Acceptance Criteria Addressed**: AC-6
- **Test Requirements**:
  - `programmatic` TR-6.1: npm run lint 可以正常运行
  - `programmatic` TR-6.2: npm run format 可以正常运行
  - `programmatic` TR-6.3: 无 lint 错误
  - `human-judgement` TR-6.4: 代码风格统一

## [ ] Task 5: 拆分 DivinationProcess 组件
- **Priority**: P1
- **Depends On**: Task 3
- **Description**: 
  - 创建 components/divination/ 目录
  - 拆分出 DivinationStart 组件（开始界面）
  - 拆分出 QuestionInput 组件（问题输入）
  - 拆分出 ProgressBar 组件（进度条）
  - 拆分出 AnimationSelector 组件（动画选择器）
  - 重构 DivinationProcess 使用这些子组件
- **Acceptance Criteria Addressed**: AC-4
- **Test Requirements**:
  - `human-judgement` TR-4.1: DivinationProcess.vue 不超过200行
  - `human-judgement` TR-4.2: 子组件职责清晰，可复用
  - `programmatic` TR-4.3: 所有功能正常工作
  - `programmatic` TR-4.4: 无编译错误

## [ ] Task 6: 粒子系统性能优化
- **Priority**: P1
- **Depends On**: Task 3
- **Description**: 
  - 实现粒子对象池类 (ParticlePool)
  - 预分配粒子DOM元素
  - 复用粒子而非频繁创建/销毁
  - 更新 ParticleSystem 使用对象池
  - 编写性能基准测试
- **Acceptance Criteria Addressed**: AC-5
- **Test Requirements**:
  - `programmatic` TR-5.1: 性能基准测试显示至少20%提升
  - `programmatic` TR-5.2: 粒子效果视觉上无变化
  - `human-judgement` TR-5.3: 代码逻辑清晰，易于维护
  - `programmatic` TR-5.4: 无内存泄漏

## [ ] Task 7: 使用Composables重构业务逻辑
- **Priority**: P2
- **Depends On**: Task 2, Task 3
- **Description**: 
  - 创建 src/composables/ 目录
  - 实现 useDivination composable（占卜流程）
  - 实现 useHistory composable（历史记录管理）
  - 实现 useAnimation composable（动画控制）
  - 更新相关组件使用这些 composables
- **Acceptance Criteria Addressed**: AC-7
- **Test Requirements**:
  - `human-judgement` TR-7.1: Composables 职责清晰，可复用
  - `human-judgement` TR-7.2: 组件代码更简洁
  - `programmatic` TR-7.3: 所有功能正常工作
  - `programmatic` TR-7.4: 无类型错误

## [ ] Task 8: 添加Pinia状态持久化
- **Priority**: P2
- **Depends On**: Task 2
- **Description**: 
  - 创建 src/plugins/ 目录
  - 实现 persistedState Pinia 插件
  - 在 main.ts 中注册插件
  - 测试状态持久化功能
- **Acceptance Criteria Addressed**: AC-8
- **Test Requirements**:
  - `programmatic` TR-8.1: 刷新页面后用户设置保持不变
  - `programmatic` TR-8.2: 刷新页面后历史记录保持不变
  - `human-judgement` TR-8.3: 持久化逻辑清晰
  - `programmatic` TR-8.4: 无错误

## [ ] Task 9: 添加国际化(i18n)支持
- **Priority**: P2
- **Depends On**: None
- **Description**: 
  - 安装 vue-i18n@9
  - 创建 src/locales/ 目录
  - 创建 zh-CN.json（中文翻译）
  - 创建 en-US.json（英文翻译）
  - 配置 i18n 并在 main.ts 中注册
  - 更新组件使用 $t() 替代硬编码文本
- **Acceptance Criteria Addressed**: AC-9
- **Test Requirements**:
  - `human-judgement` TR-9.1: 可以切换中英文
  - `human-judgement` TR-9.2: 翻译准确、自然
  - `programmatic` TR-9.3: 无遗漏文本
  - `programmatic` TR-9.4: 无编译错误

## [ ] Task 10: 实现历史记录导出/导入
- **Priority**: P2
- **Depends On**: Task 2, Task 7
- **Description**: 
  - 创建 src/utils/exportImport.ts
  - 实现 exportHistory() 函数
  - 实现 importHistory() 函数
  - 在 HistoryView 中添加导出/导入按钮
  - 测试导出和导入功能
- **Acceptance Criteria Addressed**: AC-10
- **Test Requirements**:
  - `programmatic` TR-10.1: 可以导出为JSON文件
  - `programmatic` TR-10.2: 可以从JSON文件导入
  - `programmatic` TR-10.3: 导入的数据正确显示
  - `human-judgement` TR-10.4: 用户体验良好

## [ ] Task 11: 增强可访问性
- **Priority**: P2
- **Depends On**: Task 4
- **Description**: 
  - 为所有交互元素添加 ARIA 标签
  - 确保键盘导航完整
  - 添加键盘快捷键支持
  - 测试屏幕阅读器兼容性
- **Acceptance Criteria Addressed**: NFR-6
- **Test Requirements**:
  - `human-judgement` TR-11.1: 所有按钮可以通过键盘访问
  - `human-judgement` TR-11.2: 屏幕阅读器可以正确读取内容
  - `programmatic` TR-11.3: 无键盘陷阱
  - `human-judgement` TR-11.4: 焦点指示清晰

## [ ] Task 12: 增加测试覆盖
- **Priority**: P2
- **Depends On**: Task 1, Task 2, Task 6
- **Description**: 
  - 安装 Vitest 和 Vue Test Utils
  - 为算卦算法添加单元测试
  - 为 composables 添加单元测试
  - 为关键组件添加测试
  - 配置 CI/CD 自动运行测试
- **Acceptance Criteria Addressed**: NFR-2
- **Test Requirements**:
  - `programmatic` TR-12.1: 所有单元测试通过
  - `programmatic` TR-12.2: 测试覆盖率至少60%
  - `human-judgement` TR-12.3: 测试用例有意义
  - `programmatic` TR-12.4: 测试运行快速可靠
