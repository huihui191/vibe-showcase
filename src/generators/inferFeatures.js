/**
 * 根据项目描述关键词推断 3-5 个功能亮点
 */
const KEYWORD_MAP = [
  { keys: ['ai', 'machine learning', 'gpt', 'llm', 'openai', '智能'],
    feat: { title: 'AI 驱动', desc: '内置先进 AI 模型，自动化处理复杂任务，提升工作效率。', icon: 'sparkles' } },
  { keys: ['realtime', 'real-time', 'live', 'socket', '实时'],
    feat: { title: '实时同步', desc: '毫秒级数据推送，多人协作无缝衔接，信息永远最新。', icon: 'zap' } },
  { keys: ['responsive', 'mobile', 'phone', '响应式', '适配'],
    feat: { title: '全端适配', desc: '完美适配桌面、平板、手机，任何设备都有一流体验。', icon: 'smartphone' } },
  { keys: ['fast', 'performance', 'blazing', '高性能', '秒开'],
    feat: { title: '极速性能', desc: '毫秒级加载与响应，为每个交互精心优化，流畅不卡顿。', icon: 'gauge' } },
  { keys: ['design', 'ui', 'beautiful', 'modern', '好看', '设计'],
    feat: { title: '精致设计', desc: '现代极简美学，每个像素都经过打磨，赏心悦目。', icon: 'palette' } },
  { keys: ['secure', 'auth', 'login', '安全', '隐私', 'encrypt'],
    feat: { title: '安全可靠', desc: '端到端加密，完善的身份认证体系，数据安全无忧。', icon: 'shield' } },
  { keys: ['api', 'rest', 'graphql', '接口'],
    feat: { title: '开放 API', desc: '完善的 RESTful 接口，轻松与现有系统集成对接。', icon: 'code' } },
  { keys: ['database', 'storage', '数据', '存储'],
    feat: { title: '持久存储', desc: '可靠的数据持久化方案，支持云端同步与备份。', icon: 'database' } },
  { keys: ['collaborate', 'team', 'share', '协作'],
    feat: { title: '团队协作', desc: '多人实时协同编辑，评论与审批流程，高效团队合作。', icon: 'users' } },
  { keys: ['markdown', 'blog', '文档', 'content'],
    feat: { title: '内容为王', desc: '一流的编辑体验，Markdown 支持，内容创作从未如此流畅。', icon: 'edit' } },
  { keys: ['dashboard', 'analytics', 'chart', '分析'],
    feat: { title: '数据洞察', desc: '直观的可视化仪表板，关键指标一目了然。', icon: 'bar-chart' } },
  { keys: ['automation', 'workflow', '自动'],
    feat: { title: '智能自动化', desc: '自动化重复任务与工作流，释放创造力。', icon: 'refresh-cw' } },
  { keys: ['search', '搜索'],
    feat: { title: '强大搜索', desc: '全文检索与智能筛选，快速定位所需内容。', icon: 'search' } },
  { keys: ['theme', 'dark', '主题'],
    feat: { title: '主题定制', desc: '深色/浅色模式自由切换，个性化视觉体验。', icon: 'sun' } },
];

// 默认兜底功能
const DEFAULTS = [
  { title: '开箱即用', desc: '零配置启动，几分钟即可上手，文档详尽。', icon: 'rocket' },
  { title: '开源免费', desc: '完全开源，MIT 协议，社区驱动持续迭代。', icon: 'heart' },
  { title: '优雅架构', desc: '模块化设计，代码清晰可维护，便于扩展。', icon: 'layers' },
  { title: '丰富生态', desc: '插件化扩展机制，社区贡献海量集成方案。', icon: 'package' },
];

/**
 * 根据描述关键词推断技术栈
 */
export function inferTechStack(name, description) {
  const text = (name + ' ' + description).toLowerCase();
  const stack = new Set();

  if (text.includes('react') || text.includes('vite')) stack.add('React');
  if (text.includes('vue')) stack.add('Vue');
  if (text.includes('next')) stack.add('Next.js');
  if (text.includes('tailwind')) stack.add('Tailwind CSS');
  if (text.includes('typescript') || text.includes('ts')) stack.add('TypeScript');
  if (text.includes('node')) stack.add('Node.js');
  if (text.includes('python') || text.includes('flask') || text.includes('django')) stack.add('Python');
  if (text.includes('ai') || text.includes('gpt') || text.includes('llm')) stack.add('OpenAI');
  if (text.includes('database') || text.includes('sql')) stack.add('PostgreSQL');
  if (text.includes('mongodb')) stack.add('MongoDB');
  if (text.includes('docker')) stack.add('Docker');
  if (text.includes('api') || text.includes('rest')) stack.add('REST API');

  // 兜底
  if (stack.size === 0) stack.add('JavaScript');
  stack.add('Vite');

  return [...stack];
}

export function inferFeatures(name, description) {
  const text = (name + ' ' + description).toLowerCase();
  const matched = [];

  for (const entry of KEYWORD_MAP) {
    for (const kw of entry.keys) {
      if (text.includes(kw) && !matched.find(m => m.title === entry.feat.title)) {
        matched.push({ ...entry.feat });
        break;
      }
    }
  }

  // 至少 3 个，至多 5 个；不足用默认补
  const result = matched.slice(0, 5);
  while (result.length < 3) {
    const d = DEFAULTS[result.length % DEFAULTS.length];
    if (!result.find(r => r.title === d.title)) result.push({ ...d });
  }
  return result;
}
