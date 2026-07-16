import { inferFeatures, inferTechStack } from './inferFeatures';

/**
 * 生成标准 GitHub 风格的 README.md
 */
export function generateReadmeMD(name, description, githubUrl = 'https://github.com') {
  const features = inferFeatures(name, description);
  const year = new Date().getFullYear();

  const featureList = features.map(f =>
    `- **${f.title}** — ${f.desc}`
  ).join('\n');

  // 从描述推断技术栈（使用共享的 inferTechStack）
  const techStack = inferTechStack(name, description);
  const techBadges = techStack.map(t =>
    `![${t}](https://img.shields.io/badge/-${encodeURIComponent(t)}-333?style=flat&logo=${t.toLowerCase()})`
  ).join(' ');

  return `# ${name}

> ${description}

${techBadges}

---

## ✨ Features

${featureList}

---

## 📸 Screenshot

![${name} Screenshot](./screenshot.png)

---

## 🛠 Tech Stack

${techStack.map(t => `- **${t}**`).join('\n')}

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- npm / pnpm / yarn

### Installation

\`\`\`bash
git clone ${githubUrl}/${name.toLowerCase().replace(/\s+/g, '-')}.git
cd ${name.toLowerCase().replace(/\s+/g, '-')}
npm install
npm run dev
\`\`\`

---

## 📖 Usage

\`\`\`bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\`\`\`

---

## 🎥 Demo

[Live Demo](${githubUrl})

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!
Feel free to check the [issues page](${githubUrl}/issues).

1. Fork the Project
2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your Changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the Branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See \`LICENSE\` for more information.

---

<p align="center">Made with ❤️ · © ${year} ${name}</p>
`;
}

