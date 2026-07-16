import React, { useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, Toaster } from 'react-hot-toast';
import InputForm from './components/InputForm';
import { generateLandingHTML } from './generators/generateLanding';
import { generateReadmeMD } from './generators/generateReadme';

const FEATURES = [
  { title: 'AI Generated Pages', desc: '智能分析项目特点，自动生成精美 Landing Page' },
  { title: 'Smart README', desc: '根据项目描述自动生成标准开源项目文档' },
  { title: '4 Templates', desc: 'Dark Modern · Vercel · Apple · SaaS 四种视觉风格' },
  { title: 'Live Preview', desc: '实时预览生成结果，所见即所得' },
];

export default function App() {
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [template, setTemplate] = useState('dark-modern');
  const [activeTab, setActiveTab] = useState('landing');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState({ landing: '', readme: '' });
  const iframeRef = useRef(null);

  // Blob URL
  const demoUrl = useMemo(() => {
    if (!generated.landing) return '';
    const blob = new Blob([generated.landing], { type: 'text/html;charset=utf-8' });
    return URL.createObjectURL(blob);
  }, [generated.landing]);

  const handleGenerate = useCallback(() => {
    if (!projectName.trim() || !description.trim()) {
      toast.error('Please fill in both fields');
      return;
    }
    setLoading(true);

    setTimeout(() => {
      // 先生成 HTML（临时 demoUrl）
      const landingRaw = generateLandingHTML(projectName, description, {
        template,
        demoUrl: '#',
        githubUrl: 'https://github.com',
      });
      // 用 HTML 内容创建 Blob URL
      const blob = new Blob([landingRaw], { type: 'text/html;charset=utf-8' });
      const liveUrl = URL.createObjectURL(blob);
      // 用真实的 Blob URL 重新生成，Live Demo 按钮指向真实地址
      const landing = generateLandingHTML(projectName, description, {
        template,
        demoUrl: liveUrl,
        githubUrl: 'https://github.com',
      });
      const readme = generateReadmeMD(projectName, description);
      setGenerated({ landing, readme });
      setLoading(false);
    }, 2000);
  }, [projectName, description, template]);

  const handleCopyUrl = () => {
    if (!demoUrl) { toast.error('Generate a page first'); return; }
    navigator.clipboard.writeText(demoUrl).then(() => toast.success('URL copied'));
  };

  const handleExport = () => {
    const isLanding = activeTab === 'landing';
    const content = isLanding ? generated.landing : generated.readme;
    const filename = isLanding ? 'index.html' : 'README.md';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filename}`);
  };

  const handleOpenLiveDemo = () => {
    if (!demoUrl || !generated.landing) {
      toast('Please generate a showcase first', { icon: '💡' });
      return;
    }
    window.open(demoUrl, '_blank');
  };

  // 提取生成页面的 title
  const pageTitle = useMemo(() => {
    if (!generated.landing) return 'Project Preview';
    const m = generated.landing.match(/<title>(.*?)<\/title>/);
    return m ? m[1] : 'Project Preview';
  }, [generated.landing]);

  return (
    <div className="min-h-screen" style={{ background: '#050505' }}>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#111',
            color: '#888',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '10px',
            fontSize: '13px',
            boxShadow: 'none',
          },
        }}
      />

      {/* ════════ Header ════════ */}
      <header className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-base tracking-tight text-white">Vibe Showcase</span>
          <span className="text-[10px] text-[#555] bg-white/[0.03] px-1.5 py-0.5 rounded font-medium">v2</span>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] text-[#555] hover:text-[#888] transition-colors duration-200"
        >
          GitHub ↗
        </a>
      </header>

      {/* ════════ Main ════════ */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* ── 左栏 ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <InputForm
              projectName={projectName}
              setProjectName={setProjectName}
              description={description}
              setDescription={setDescription}
              template={template}
              setTemplate={setTemplate}
              onGenerate={handleGenerate}
              loading={loading}
            />
          </motion.div>

          {/* ── 右栏：预览窗口 ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:sticky lg:top-8"
          >
            <div className="preview-window flex flex-col min-h-[560px]">
              {/* macOS 窗口栏 */}
              <div className="flex items-center px-4 h-10 flex-shrink-0 border-b border-white/[0.04]">
                <div className="flex items-center gap-1.5 mr-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#34c759]" />
                </div>
                <p className="text-[11px] text-[#555] truncate">{pageTitle}</p>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-white/[0.04] flex-shrink-0">
                <button
                  onClick={() => setActiveTab('landing')}
                  className={`relative px-4 py-2 text-[11px] font-medium transition-colors duration-200 ${
                    activeTab === 'landing' ? 'text-[#ccc]' : 'text-[#555] hover:text-[#777]'
                  }`}
                >
                  Landing Page
                  {activeTab === 'landing' && (
                    <div className="absolute bottom-0 left-2 right-2 h-px bg-white/50 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('readme')}
                  className={`relative px-4 py-2 text-[11px] font-medium transition-colors duration-200 ${
                    activeTab === 'readme' ? 'text-[#ccc]' : 'text-[#555] hover:text-[#777]'
                  }`}
                >
                  README
                  {activeTab === 'readme' && (
                    <div className="absolute bottom-0 left-2 right-2 h-px bg-white/50 rounded-full" />
                  )}
                </button>
              </div>

              {/* 内容区 */}
              <div className="flex-1 relative bg-[#050505]">
                <AnimatePresence mode="wait">
                  {generated.landing ? (
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12 }}
                      className="absolute inset-0"
                    >
                      {activeTab === 'landing' ? (
                        <iframe
                          ref={iframeRef}
                          srcDoc={generated.landing}
                          title="Preview"
                          className="w-full h-full border-0"
                          sandbox="allow-scripts allow-popups"
                        />
                      ) : (
                        <div className="h-full overflow-auto p-5">
                          <pre className="text-[11px] font-mono text-[#666] whitespace-pre-wrap leading-relaxed">
                            {generated.readme}
                          </pre>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <p className="text-sm text-[#333]">
                        {loading ? 'Generating…' : 'Enter a project name to preview'}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 底部操作栏 */}
              <div className="flex items-center gap-4 px-4 h-10 border-t border-white/[0.04] flex-shrink-0">
                <button
                  onClick={handleCopyUrl}
                  className="text-[11px] text-[#555] hover:text-[#888] transition-colors duration-200"
                >
                  Copy URL
                </button>
                <button
                  onClick={handleExport}
                  className="text-[11px] text-[#555] hover:text-[#888] transition-colors duration-200"
                >
                  Export Code
                </button>
                <button
                  onClick={handleOpenLiveDemo}
                  className="text-[11px] text-[#888] hover:text-white transition-colors duration-200 ml-auto"
                >
                  Live Demo ↗
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ════════ Features ════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-24 pb-16 border-t border-white/[0.04]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.04] flex items-center justify-center mb-3">
                  <div className="w-2 h-2 rounded-sm bg-brand-500/70" />
                </div>
                <h3 className="text-[13px] font-semibold text-[#ccc] mb-1.5">{f.title}</h3>
                <p className="text-[11px] text-[#555] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
