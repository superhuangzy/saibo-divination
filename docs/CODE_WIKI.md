# Cyber Fortune Telling - Code Wiki

## 目录

1. [项目概述](#项目概述)
2. [技术栈](#技术栈)
3. [项目架构](#项目架构)
4. [目录结构](#目录结构)
5. [核心模块详解](#核心模块详解)
6. [关键类与函数说明](#关键类与函数说明)
7. [依赖关系图](#依赖关系图)
8. [运行与构建方式](#运行与构建方式)
9. [开发规范](#开发规范)

---

## 项目概述

**Cyber Fortune Telling（赛博算卦）** 是一个融合传统文化与现代科技的算卦应用。项目采用 Vue 3 + TypeScript + Vite 构建，提供赛博朋克风格的用户界面和丰富的动画效果。

### 核心功能

| 功能模块 | 描述 |
|---------|------|
| 易经六十四卦 | 基于六爻算法实现的传统易经占卜 |
| 塔罗牌 | 78张塔罗牌随机抽取，支持正位/逆位解读 |
| 签诗 | 传统100首签诗的数字化抽取 |
| 梅花易数 | 基于数字和时间的算卦方法 |

### 设计特色

- 赛博朋克风格UI设计
- 丰富的动画效果（GSAP驱动）
- 粒子系统特效
- 响应式布局，支持移动端

---

## 技术栈

### 前端框架

| 技术 | 版本 | 用途 |
|-----|------|------|
| Vue | 3.5.21 | 前端框架（Composition API） |
| TypeScript | 5.8.3 | 类型安全 |
| Vite | 7.1.6 | 构建工具 |

### 状态管理与路由

| 技术 | 版本 | 用途 |
|-----|------|------|
| Pinia | 2.3.1 | 状态管理 |
| Vue Router | 4.5.1 | 路由管理 |

### UI与动画

| 技术 | 版本 | 用途 |
|-----|------|------|
| Element Plus | 2.11.3 | UI组件库 |
| GSAP | 3.13.0 | 动画库 |
| Three.js | 0.180.0 | 3D渲染 |
| Sass | 1.92.1 | CSS预处理器 |

### 工具库

| 技术 | 版本 | 用途 |
|-----|------|------|
| Axios | 1.12.2 | HTTP请求 |

---

## 项目架构

### 整体架构图

```mermaid
graph TB
    subgraph "视图层 (Views)"
        A[HomeView]
        B[DivinationSelect]
        C[DivinationProcess]
        D[ResultView]
        E[HistoryView]
    end

    subgraph "组件层 (Components)"
        F[Animation Components]
        G[UI Components]
        H[Divination Components]
    end

    subgraph "状态管理层 (Store)"
        I[divination.ts]
        J[history.ts]
        K[user.ts]
    end

    subgraph "业务逻辑层 (Utils)"
        L[Divination Algorithms]
        M[Animation Controllers]
        N[Helpers]
    end

    subgraph "数据层 (Data)"
        O[hexagrams.ts]
    end

    A --> F
    B --> G
    C --> H
    C --> F
    D --> H
    
    C --> I
    C --> J
    E --> J
    
    H --> L
    F --> M
    L --> O
    
    I --> L
    J --> N
```

### 分层设计

```
┌─────────────────────────────────────────────────────────────┐
│                      视图层 (Views)                          │
│  HomeView / DivinationSelect / DivinationProcess / Result   │
├─────────────────────────────────────────────────────────────┤
│                     组件层 (Components)                      │
│   动画组件 / UI组件 / 占卜组件 / 结果展示组件                  │
├─────────────────────────────────────────────────────────────┤
│                    状态管理层 (Store)                        │
│         Pinia Store (divination / history / user)           │
├─────────────────────────────────────────────────────────────┤
│                    业务逻辑层 (Utils)                        │
│      算卦算法 / 动画控制器 / 粒子系统 / 辅助函数               │
├─────────────────────────────────────────────────────────────┤
│                      数据层 (Data)                           │
│              易经64卦数据 / 塔罗牌数据 / 签诗数据              │
└─────────────────────────────────────────────────────────────┘
```

---

## 目录结构

```
/workspace
├── public/                     # 静态资源
│   └── vite.svg
├── src/                        # 源代码目录
│   ├── assets/                 # 资源文件
│   │   └── vue.svg
│   ├── components/             # Vue组件
│   │   ├── Cyber3DAnimation.vue      # 3D赛博动画
│   │   ├── CyberAnimation.vue        # 2D赛博动画
│   │   ├── CyberButton.vue           # 赛博风格按钮
│   │   ├── CyberHeader.vue           # 导航头部
│   │   ├── DivinationCard.vue        # 占卜卡片
│   │   ├── DivinationIcons.vue       # 占卜图标
│   │   ├── EnhancedTarotCardAnimation.vue  # 增强版塔罗牌动画
│   │   ├── HexagramDetail.vue        # 卦象详情
│   │   ├── HistoryList.vue           # 历史记录列表
│   │   ├── IChingAnimation.vue       # 易经动画
│   │   ├── PlumFlowerAnimation.vue   # 梅花易数动画
│   │   ├── QianShiAnimation.vue      # 签诗动画
│   │   ├── ResultDisplay.vue         # 结果展示
│   │   └── TarotCardAnimation.vue    # 塔罗牌动画
│   ├── data/                   # 数据文件
│   │   └── hexagrams.ts              # 易经64卦完整数据
│   ├── router/                 # 路由配置
│   │   └── index.ts
│   ├── store/                  # Pinia状态管理
│   │   ├── index.ts                  # 类型定义
│   │   ├── divination.ts             # 占卜状态
│   │   ├── history.ts                # 历史记录状态
│   │   └── user.ts                   # 用户设置状态
│   ├── styles/                 # 样式文件
│   │   ├── global.scss               # 全局样式
│   │   ├── mixins.scss               # Sass混入
│   │   └── variables.scss            # 样式变量
│   ├── utils/                  # 工具函数
│   │   ├── animations/               # 动画工具
│   │   │   ├── animationController.ts
│   │   │   ├── cyberEffects.ts
│   │   │   └── particleSystem.ts
│   │   ├── divinationAlgorithms/     # 算卦算法
│   │   │   ├── iChing.ts             # 易经算法
│   │   │   ├── tarot.ts              # 塔罗牌算法
│   │   │   ├── qianShi.ts            # 签诗算法
│   │   │   └── plumFlower.ts         # 梅花易数算法
│   │   └── helpers/                  # 辅助函数
│   │       ├── formatter.ts          # 格式化工具
│   │       └── storage.ts            # 存储工具
│   ├── views/                  # 页面视图
│   │   ├── DivinationProcess.vue     # 占卜过程页
│   │   ├── DivinationSelect.vue      # 占卜选择页
│   │   ├── HistoryDetailView.vue     # 历史详情页
│   │   ├── HistoryView.vue           # 历史记录页
│   │   ├── HomeView.vue              # 首页
│   │   ├── ResultView.vue            # 结果页
│   │   └── RuleDetailView.vue        # 规则详情页
│   ├── App.vue                 # 根组件
│   └── main.ts                 # 应用入口
├── docs/                       # 文档目录
├── package.json                # 项目配置
├── vite.config.ts              # Vite配置
├── tsconfig.json               # TypeScript配置
├── Dockerfile                  # Docker配置
└── docker-compose.yml          # Docker Compose配置
```

---

## 核心模块详解

### 1. 路由模块 (Router)

**文件**: [src/router/index.ts](file:///workspace/src/router/index.ts)

路由配置采用 Vue Router 4，支持懒加载和导航守卫。

#### 路由表

| 路由路径 | 名称 | 组件 | 描述 |
|---------|------|------|------|
| `/` | Home | HomeView | 首页 |
| `/divination` | DivinationSelect | DivinationSelect | 选择占卜方式 |
| `/divination/:type/process` | DivinationProcess | DivinationProcess | 占卜过程 |
| `/divination/:type/result` | DivinationResult | ResultView | 占卜结果 |
| `/history` | History | HistoryView | 历史记录 |
| `/history/:id` | HistoryDetail | HistoryDetailView | 历史详情 |
| `/rule/:type` | RuleDetail | RuleDetailView | 规则详情 |

#### 导航守卫

```typescript
router.afterEach((to) => {
  setTitle(to)  // 根据路由自动设置页面标题
})
```

---

### 2. 状态管理模块 (Store)

#### 2.1 占卜状态 (DivinationStore)

**文件**: [src/store/divination.ts](file:///workspace/src/store/divination.ts)

```typescript
interface DivinationState {
  currentResult: DivinationRecord | null
  divinationTypes: DivinationType[]
}
```

**Actions**:
- `setResult(result)`: 设置当前占卜结果
- `getDivinationTypeById(id)`: 根据ID获取占卜类型

#### 2.2 历史记录状态 (HistoryStore)

**文件**: [src/store/history.ts](file:///workspace/src/store/history.ts)

```typescript
interface HistoryState {
  records: DivinationRecord[]
}
```

**Actions**:
- `addRecord(record)`: 添加历史记录
- `removeRecord(id)`: 删除历史记录
- `clearHistory()`: 清空历史

**Getters**:
- `recordCount`: 记录总数
- `getRecordsByType(type)`: 按类型筛选记录

#### 2.3 用户状态 (UserStore)

**文件**: [src/store/user.ts](file:///workspace/src/store/user.ts)

```typescript
interface UserState {
  settings: UserSettings  // 主题、动画、通知设置
}
```

---

### 3. 算卦算法模块

#### 3.1 易经算法 (IChing)

**文件**: [src/utils/divinationAlgorithms/iChing.ts](file:///workspace/src/utils/divinationAlgorithms/iChing.ts)

**核心函数**: `performIChingDivination()`

**算法流程**:
1. 抛掷三枚硬币6次，生成六爻
2. 根据硬币和判断爻类型（老阴、老阳、少阴、少阳）
3. 计算卦象编号（二进制转换）
4. 返回卦象信息和变爻解释

```typescript
// 爻类型判断
sum === 6  // 老阴爻（变爻）- - o
sum === 7  // 少阳爻（不变爻）---
sum === 8  // 少阴爻（不变爻）- -
sum === 9  // 老阳爻（变爻）--- o
```

#### 3.2 塔罗牌算法 (Tarot)

**文件**: [src/utils/divinationAlgorithms/tarot.ts](file:///workspace/src/utils/divinationAlgorithms/tarot.ts)

**核心函数**: `performTarotDivination(question?, spread)`

**牌组构成**:
- 大阿卡那牌: 22张
- 权杖: 14张
- 圣杯: 14张
- 宝剑: 14张
- 星币: 14张
- **总计: 78张**

**牌阵类型**:
| 牌阵 | 牌数 | 位置含义 |
|-----|------|---------|
| single | 1 | 核心牌 |
| three | 3 | 过去、现在、未来 |
| five | 5 | 过去、现在、未来、指导建议、可能结果 |

#### 3.3 签诗算法 (QianShi)

**文件**: [src/utils/divinationAlgorithms/qianShi.ts](file:///workspace/src/utils/divinationAlgorithms/qianShi.ts)

**核心函数**: `performQianShiDivination()`

**数据结构**:
```typescript
interface QianShiPoem {
  number: number      // 签号 (1-100)
  title: string       // 签名
  content: string     // 签诗内容
  explanation: string // 签诗解释
  meaning: string     // 寓意
  rank: string        // 等级（上签/中签/下签）
}
```

#### 3.4 梅花易数算法 (PlumFlower)

**文件**: [src/utils/divinationAlgorithms/plumFlower.ts](file:///workspace/src/utils/divinationAlgorithms/plumFlower.ts)

**核心函数**: `performPlumFlowerDivination(firstNumber, secondNumber)`

**算法原理**:
1. 根据输入数字生成上卦三爻
2. 根据第二个数字生成下卦三爻
3. 组合上下卦形成完整卦象
4. 返回卦象编号和解读

---

### 4. 动画模块

#### 4.1 动画控制器 (AnimationController)

**文件**: [src/utils/animations/animationController.ts](file:///workspace/src/utils/animations/animationController.ts)

**类定义**:
```typescript
class AnimationController {
  shuffleAnimation(duration?)    // 洗牌动画
  drawCardAnimation(element, targetX, targetY, rotation, duration?)  // 抽牌动画
  flipCardAnimation(element, duration?)  // 翻牌动画
  completeAnimation(cards)       // 完成动画
  destroy()                      // 销毁控制器
}
```

#### 4.2 粒子系统 (ParticleSystem)

**文件**: [src/utils/animations/particleSystem.ts](file:///workspace/src/utils/animations/particleSystem.ts)

**粒子类型**:
| 类型 | 效果描述 | 颜色方案 |
|-----|---------|---------|
| sparkle | 星光闪烁 | 青色、紫色、粉色 |
| magic | 魔法光效 | 紫色、青色、黄色 |
| glow | 发光效果 | 青色、紫色 |
| firework | 烟花效果 | 多彩 |

**核心类**:
- `Particle`: 单个粒子实体
- `ParticleSystem`: 粒子系统管理器
- `createParticleEffect()`: 工厂函数

---

### 5. 辅助工具模块

#### 5.1 存储工具 (Storage)

**文件**: [src/utils/helpers/storage.ts](file:///workspace/src/utils/helpers/storage.ts)

**主要函数**:
| 函数 | 描述 |
|-----|------|
| `saveToStorage<T>(key, data)` | 保存数据到localStorage |
| `loadFromStorage<T>(key, defaultValue)` | 从localStorage读取数据 |
| `addHistoryRecord(record)` | 添加历史记录（限制100条） |
| `removeHistoryRecord(id)` | 删除历史记录 |
| `clearHistory()` | 清空历史记录 |
| `isStorageAvailable()` | 检查localStorage可用性 |

#### 5.2 格式化工具 (Formatter)

**文件**: [src/utils/helpers/formatter.ts](file:///workspace/src/utils/helpers/formatter.ts)

**主要函数**:
| 函数 | 描述 |
|-----|------|
| `formatDateTime(timestamp)` | 格式化日期时间 |
| `formatDate(timestamp)` | 格式化日期 |
| `formatTime(timestamp)` | 格式化时间 |
| `truncateText(text, maxLength)` | 截断文本 |
| `generateId()` | 生成随机ID |
| `generateUUID()` | 生成UUID |
| `deepClone<T>(obj)` | 深拷贝对象 |
| `debounce(func, wait)` | 防抖函数 |
| `throttle(func, limit)` | 节流函数 |

---

## 关键类与函数说明

### 数据模型定义

**文件**: [src/store/index.ts](file:///workspace/src/store/index.ts)

```typescript
// 用户设置模型
interface UserSettings {
  theme: 'dark' | 'light'
  animations: boolean
  notifications: boolean
}

// 占卜记录模型
interface DivinationRecord {
  id: string
  type: string
  question: string
  result: any
  timestamp: number
  interpretation: string
  details: object
}

// 占卜类型模型
interface DivinationType {
  id: string
  name: string
  description: string
  icon: string
  process: string
}
```

### 易经卦象数据模型

**文件**: [src/data/hexagrams.ts](file:///workspace/src/data/hexagrams.ts)

```typescript
interface Hexagram {
  number: number        // 卦序 (1-64)
  name: string          // 英文名
  chineseName: string   // 中文名
  description: string   // 描述
  judgment: string      // 卦辞
  image: string         // 象辞
  lines: string[]       // 六爻爻辞
}
```

**导出函数**:
- `getHexagramByNumber(number)`: 根据编号获取卦象
- `getHexagramInterpretation(number)`: 获取卦象解释
- `getLineInterpretation(number, lineIndex)`: 获取爻辞解释

---

## 依赖关系图

### 模块依赖关系

```mermaid
graph LR
    subgraph "入口"
        A[main.ts]
    end

    subgraph "视图层"
        B[Views]
    end

    subgraph "组件层"
        C[Components]
    end

    subgraph "状态层"
        D[Pinia Store]
    end

    subgraph "算法层"
        E[Divination Algorithms]
    end

    subgraph "数据层"
        F[hexagrams.ts]
    end

    subgraph "工具层"
        G[Helpers]
    end

    A --> B
    A --> D
    B --> C
    B --> D
    C --> E
    C --> G
    D --> G
    E --> F
```

### 组件依赖关系

```mermaid
graph TB
    A[App.vue] --> B[CyberHeader]
    A --> C[RouterView]
    
    D[HomeView] --> E[CyberAnimation]
    
    F[DivinationProcess] --> G[EnhancedTarotCardAnimation]
    F --> H[IChingAnimation]
    F --> I[QianShiAnimation]
    F --> J[PlumFlowerAnimation]
    F --> K[Cyber3DAnimation]
    
    G --> L[AnimationController]
    G --> M[ParticleSystem]
```

### 算法模块依赖

```mermaid
graph TB
    A[iChing.ts] --> B[hexagrams.ts]
    C[plumFlower.ts] --> B
    
    D[tarot.ts] --> E[内置牌组数据]
    F[qianShi.ts] --> G[内置签诗数据]
    
    H[DivinationProcess.vue] --> A
    H --> C
    H --> D
    H --> F
```

---

## 运行与构建方式

### 环境要求

- Node.js >= 16.x
- npm >= 8.x

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

启动开发服务器，默认地址: `http://localhost:5173`

### 生产构建

```bash
npm run build
```

构建产物输出到 `dist/` 目录

### 预览生产版本

```bash
npm run preview
```

### Docker部署

```bash
# 构建镜像
docker build -t cyber-fortune-telling .

# 使用Docker Compose
docker-compose up -d
```

### 项目脚本

| 命令 | 描述 |
|-----|------|
| `npm run dev` | 启动开发服务器（支持热重载） |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |

---

## 开发规范

### 代码风格

- 使用 TypeScript 进行类型安全开发
- Vue 组件采用 Composition API (`<script setup>`)
- 样式使用 Sass 预处理器
- 不添加代码注释（除非特别要求）

### 命名规范

| 类型 | 规范 | 示例 |
|-----|------|------|
| 组件文件 | PascalCase | `HomeView.vue` |
| 工具文件 | camelCase | `animationController.ts` |
| 样式文件 | camelCase | `variables.scss` |
| Vue组件名 | PascalCase | `<CyberHeader />` |
| 函数名 | camelCase | `performDivination()` |
| 常量 | UPPER_SNAKE_CASE | `STORAGE_KEYS` |
| 接口/类型 | PascalCase | `DivinationRecord` |

### 目录规范

- `components/`: 可复用的Vue组件
- `views/`: 页面级Vue组件
- `store/`: Pinia状态管理
- `utils/`: 工具函数和业务逻辑
- `data/`: 静态数据文件
- `styles/`: 全局样式文件

### 安全规范

- API密钥等敏感信息使用 `.env` 文件管理
- 不要将 `.env` 文件提交到版本控制

### 浏览器支持

| 浏览器 | 最低版本 |
|-------|---------|
| Chrome | 60+ |
| Firefox | 60+ |
| Safari | 12+ |
| Edge | 79+ |

---

## 附录

### 赛博朋克配色方案

**文件**: [src/styles/variables.scss](file:///workspace/src/styles/variables.scss)

| 变量名 | 颜色值 | 用途 |
|-------|--------|------|
| `$neon-purple` | #bc13fe | 霓虹紫 |
| `$neon-blue` | #00f0ff | 霓虹蓝 |
| `$neon-pink` | #ff00ff | 霓虹粉 |
| `$neon-green` | #39ff14 | 霓虹绿 |
| `$neon-yellow` | #ffff00 | 霓虹黄 |
| `$cyber-dark` | #0c0c14 | 深色背景 |
| `$cyber-panel` | #141428 | 面板背景 |

### 许可证

MIT License

---

*文档生成日期: 2026-04-03*
