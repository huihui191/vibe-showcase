# Vibe Showcase

> 输入项目名 + 一句话描述，自动生成 Landing Page + README.md，一键部署到 GitHub Pages。

---

## ✨ Features

- ** 一键生成展示页** — Apple/Linear/Vercel 极简风格，暗色渐变 + 玻璃卡片
- ** 智能推断功能亮点** — 根据项目描述关键词自动匹配 3-5 个 Feature
- ** 自动生成 README** — 标准 GitHub 开源项目格式，含 Tech Stack 推断
- ** GitHub Pages 部署** — 接入 Octokit API，一键创建仓库并部署上线
- ** 实时预览** — 左右分栏，即时预览生成的 Landing Page 和 Markdown

---

## 🛠 Tech Stack

| 层级 | 技术 |
|------|------|
| Frontend | React 18 · Vite 5 · Tailwind CSS 3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Backend | Express · Octokit (GitHub REST API) |

---

## 🚀 Getting Started

```bash
# 1. 克隆项目
git clone https://github.com/your-username/vibe-showcase.git
cd vibe-showcase

# 2. 安装依赖
npm install

# 3. 启动前端开发服务器
npm run dev
# → http://localhost:5173

# 4. （可选）启动后端 API 服务器
npm run server
# → http://localhost:3001
```

---

## 📖 使用方式

### 生成展示页

1. 在浏览器打开 `http://localhost:5173`
2. 输入项目名称 + 一句话描述
3. 点击「生成展示页」
4. 切换 Tab 预览 Landing Page / README
5. 复制代码或下载文件

### 部署到 GitHub Pages

1. 生成展示页后，准备好 [GitHub Personal Access Token](https://github.com/settings/tokens)（需要 `repo` 权限）
2. 启动后端：`npm run server`
3. 在界面中填入 Token 并点击部署
4. 等待几秒，获得 GitHub Pages URL

---

## 📁 项目结构

```
vibe-showcase/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx                    # 入口
│   ├── App.jsx                     # 主应用（分栏布局 + 预览）
│   ├── index.css                   # Tailwind + 自定义样式
│   ├── components/
│   │   └── InputForm.jsx           # 输入表单组件
│   └── generators/
│       ├── generateLanding.js      # Landing Page HTML 生成器
│       ├── generateReadme.js       # README.md 生成器
│       └── inferFeatures.js        # 关键词 → Feature 推断引擎
├── server/
│   ├── index.js                    # Express 服务器
│   └── deploy.js                   # GitHub Pages 部署（Octokit REST）
└── README.md
```

---

## 📄 License

MIT · Made with ❤️
