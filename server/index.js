/**
 * Vibe Showcase — Express 后端
 * 处理 GitHub Pages 部署
 *
 * 启动: node server/index.js
 * 端口: 3001
 */
import express from 'express';
import cors from 'cors';
import { deployToGitHub } from './deploy.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// 健康检查
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * POST /api/deploy
 * Body: { githubToken, projectName, description, landingHTML, readmeMD }
 * 返回 GitHub Pages URL
 */
app.post('/api/deploy', async (req, res) => {
  try {
    const { githubToken, projectName, description, landingHTML, readmeMD } = req.body;

    if (!githubToken) return res.status(400).json({ error: 'GitHub Token 缺失' });
    if (!projectName) return res.status(400).json({ error: '项目名称缺失' });
    if (!landingHTML && !readmeMD) return res.status(400).json({ error: '内容缺失' });

    const result = await deployToGitHub({
      token: githubToken,
      name: projectName,
      description,
      landingHTML,
      readmeMD,
    });

    res.json({ success: true, url: result.url, repoUrl: result.repoUrl });
  } catch (err) {
    console.error('Deploy error:', err);
    res.status(500).json({ error: err.message || '部署失败' });
  }
});

app.listen(PORT, () => {
  console.log(`  Vibe Showcase server running on http://localhost:${PORT}`);
});
