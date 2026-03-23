# AI 塔罗牌占卜网站

一个神秘华丽的塔罗牌占卜网站，集成了 Deepseek AI 提供个性化的占卜解读。

## 功能特性

- 🔮 **3张卡牌翻牌动画** - 流畅的3D翻转效果
- ✨ **AI智能解读** - 基于Deepseek API生成个性化占卜解读
- 🌌 **星空背景** - 动态闪烁的星空动画
- 💜 **华丽设计** - 深紫色主题配金色纹理
- 📱 **响应式布局** - 支持桌面、平板、手机
- ⚡ **Vite快速开发** - 快速热更新和构建

## 项目结构

```
├── src/
│   ├── components/          # Vue组件
│   │   ├── StarfieldBackground.vue
│   │   ├── TarotCard.vue
│   │   ├── CardDeck.vue
│   │   ├── QuestionInput.vue
│   │   ├── ResultPanel.vue
│   │   └── Header.vue
│   ├── services/            # 业务逻辑
│   │   ├── ai-service.js    # Deepseek API调用
│   │   └── divination-service.js  # 占卜逻辑
│   ├── data/
│   │   └── tarot-cards.json # 78张塔罗牌数据
│   ├── styles/              # 样式文件
│   │   ├── variables.css
│   │   ├── animations.css
│   │   └── styles.css
│   ├── App.vue              # 主应用
│   └── main.js              # 入口
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 到 `.env.local`：

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入你的 Deepseek API 密钥：

```
VITE_DEEPSEEK_API_KEY=sk_xxxxxxxxxxxxx
VITE_DEEPSEEK_API_URL=https://api.deepseek.com/v1
VITE_DEEPSEEK_MODEL=deepseek-chat
```

### 3. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 `http://localhost:5173`

### 4. 构建生产版本

```bash
npm run build
```

生成的 `dist/` 文件夹包含所有静态文件，可直接部署到阿里云等服务器。

## 使用流程

1. **输入问题** - 在输入框中输入你的问题（例如："我最近的事业运如何？"）
2. **开始占卜** - 点击"开始占卜"按钮
3. **观看翻牌** - 3张塔罗牌将依次翻转，展示占卜结果
4. **阅读解读** - AI生成的个性化占卜解读会显示在卡牌下方
5. **再占一次** - 可以点击"再占一次"进行新的占卜

## 部署到阿里云

### 方法1：使用 SSH 上传文件

```bash
# 1. 打包项目
npm run build

# 2. 上传到阿里云
scp -r dist/* root@your_server_ip:/var/www/tarot-divination/

# 3. 配置 Nginx（示例）
# /etc/nginx/sites-available/tarot
server {
    listen 80;
    server_name your_domain.com;
    root /var/www/tarot-divination;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 配置环境变量（如需后端处理API密钥）
    location /api/ {
        proxy_pass https://api.deepseek.com;
    }
}
```

### 方法2：使用阿里云OSS + CDN

1. 打包项目：`npm run build`
2. 上传 `dist/` 到阿里云 OSS
3. 配置 CDN 加速
4. 配置环境变量（在 HTML 中或后端服务中）

## 技术栈

- **框架** - Vue 3 (Composition API)
- **构建工具** - Vite
- **样式** - CSS 3 (变量、Grid、Flexbox、Animations)
- **动画** - CSS 3D Transform + Keyframes
- **AI** - Deepseek API
- **部署** - Nginx / 阿里云

## 核心功能说明

### StarfieldBackground.vue

- 生成200个随机星点
- 每个星点独立闪烁动画
- 固定背景，不影响滚动

### TarotCard.vue

- CSS 3D Transform 实现翻牌效果
- `perspective` + `rotateY` 创建逼真的3D翻转
- 悬停缩放效果

### AI解读生成

- 发送用户问题 + 抽到的3张牌信息到 Deepseek API
- API返回个性化的占卜解读
- 错误处理和重试机制

## 环境变量说明

| 变量名                  | 说明             | 示例                          |
| ----------------------- | ---------------- | ----------------------------- |
| `VITE_DEEPSEEK_API_KEY` | Deepseek API密钥 | `sk_xxxxx`                    |
| `VITE_DEEPSEEK_API_URL` | Deepseek API端点 | `https://api.deepseek.com/v1` |
| `VITE_DEEPSEEK_MODEL`   | 使用的模型       | `deepseek-chat`               |

## 常见问题

### Q: API密钥在客户端暴露了怎么办？

**A:** 为了安全考虑，建议在部署时：

1. 创建后端服务代理 API 调用
2. 在后端存储 API 密钥
3. 前端通过后端接口调用

### Q: 如何修改塔罗牌的解读内容？

**A:** 编辑 `src/data/tarot-cards.json` 中的牌牌信息即可。

### Q: 支持其他语言吗？

**A:** 可以修改 Deepseek 的 prompt 来支持其他语言，或在组件中添加国际化库。

## 许可证

MIT

## 联系方式

如有问题或建议，欢迎提出 Issue 或 PR。

---

✨ **祝你体验神秘的塔罗占卜之旅！** ✨
