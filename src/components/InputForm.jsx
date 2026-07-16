import React, { useState, useEffect, useRef } from 'react';

const templates = [
  {
    id: 'dark-modern',
    name: 'Dark Modern',
    desc: 'Developer focused dark theme',
    gradient: 'from-zinc-800 via-zinc-900 to-black',
    accent: 'bg-violet-500',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    desc: 'Minimal black, geometric',
    gradient: 'from-black via-zinc-950 to-black',
    accent: 'bg-white',
  },
  {
    id: 'apple',
    name: 'Apple',
    desc: 'Clean white, large type',
    gradient: 'from-gray-100 via-white to-gray-50',
    accent: 'bg-blue-500',
  },
  {
    id: 'saas',
    name: 'SaaS',
    desc: 'Startup landing page style',
    gradient: 'from-indigo-900 via-purple-900 to-indigo-800',
    accent: 'bg-purple-400',
  },
];

const examples = [
  { name: 'FlowBoard', desc: '极简看板工具，拖拽管理任务，实时团队协作' },
  { name: 'PixelSnap', desc: 'AI 驱动的截图标注工具，一键生成设计稿' },
  { name: 'CodeVault', desc: '开发者代码片段管理器，支持全文搜索与云端同步' },
];

const STEPS = [
  'Analyzing project…',
  'Generating structure…',
  'Designing landing page…',
  'Writing README…',
];

export default function InputForm({
  projectName, setProjectName,
  description, setDescription,
  template, setTemplate,
  onGenerate, loading,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const stepTimer = useRef(null);

  // 管理分步进度
  useEffect(() => {
    if (loading) {
      setStepIndex(0);
      let i = 0;
      stepTimer.current = setInterval(() => {
        i++;
        if (i < STEPS.length) {
          setStepIndex(i);
        } else {
          clearInterval(stepTimer.current);
        }
      }, 500);
    } else {
      clearInterval(stepTimer.current);
      setStepIndex(0);
    }
    return () => clearInterval(stepTimer.current);
  }, [loading]);

  const handleGenerate = () => {
    if (!projectName.trim() || !description.trim()) return;
    onGenerate();
  };

  return (
    <div className="flex flex-col justify-center min-h-[600px]">

      {/* ════ 模板选择 ════ */}
      <div>
        <p className="text-xs text-[#888] mb-3 font-medium" style={{ letterSpacing: '0.04em' }}>
          TEMPLATE
        </p>
        <div className="grid grid-cols-4 gap-3">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className="group text-left"
            >
              {/* 缩略图 */}
              <div
                className={`w-full aspect-[4/3] rounded-lg bg-gradient-to-br ${t.gradient} mb-2
                  relative overflow-hidden transition-all duration-200
                  ${template === t.id
                    ? 'ring-1 ring-white/30 ring-offset-1 ring-offset-[#050505]'
                    : 'ring-1 ring-white/[0.06] opacity-70 hover:opacity-100 group-hover:ring-white/[0.12]'
                  }`}
              >
                {/* 迷你内容示意 */}
                <div className="absolute top-2 left-2 right-2 flex items-center gap-1.5">
                  <div className={`w-1 h-1 rounded-full ${t.accent}`} />
                  <div className="w-4 h-0.5 rounded bg-current opacity-20" />
                </div>
                <div className="absolute bottom-2 left-2 flex flex-col gap-1">
                  <div className={`h-1 rounded ${t.accent} w-12 opacity-60`} />
                  <div className="h-0.5 rounded bg-current opacity-10 w-8" />
                </div>
              </div>
              {/* 名称 */}
              <p className={`text-[11px] font-medium leading-tight transition-colors duration-200 ${
                template === t.id ? 'text-white' : 'text-[#888]'
              }`}>
                {t.name}
              </p>
              <p className="text-[10px] text-[#555] leading-tight mt-0.5 hidden sm:block">
                {t.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* ════ 输入区 ════ */}
      <div className="mt-12 space-y-8">
        <div>
          <p className="text-xs text-[#888] mb-3 font-medium" style={{ letterSpacing: '0.04em' }}>
            PROJECT NAME
          </p>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="e.g. FlowBoard"
            className="w-full bg-transparent text-xl font-semibold text-white placeholder-[#333]
                       outline-none border-none py-1 transition-colors duration-200"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
        </div>

        <div>
          <p className="text-xs text-[#888] mb-3 font-medium" style={{ letterSpacing: '0.04em' }}>
            DESCRIPTION
          </p>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A short description of your project…"
            rows={2}
            maxLength={200}
            className="w-full bg-transparent text-[15px] text-[#aaa] placeholder-[#333]
                       outline-none border-none resize-none py-1 leading-relaxed
                       transition-colors duration-200"
            onKeyDown={(e) => e.key === 'Enter' && e.metaKey && handleGenerate()}
          />
          {description.length >= 180 && (
            <p className="text-[11px] text-amber-600 mt-1">{description.length}/200</p>
          )}
        </div>
      </div>

      {/* ════ 生成按钮 + 分步进度 ════ */}
      <div className="mt-10">
        <button
          onClick={handleGenerate}
          disabled={loading || !projectName.trim() || !description.trim()}
          className="px-6 py-2.5 rounded-full text-sm font-medium
                     bg-white text-[#050505]
                     hover:bg-[#ddd]
                     disabled:opacity-20 disabled:cursor-not-allowed
                     transition-all duration-200
                     flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-3.5 h-3.5 rounded-full border-2 border-[#050505]/20 border-t-[#050505] animate-spin" />
              Generating
            </>
          ) : (
            'Generate'
          )}
        </button>

        {/* 分步进度 */}
        {loading && (
          <div className="mt-4 space-y-1.5">
            {STEPS.map((step, i) => {
              const done = i < stepIndex;
              const current = i === stepIndex;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 text-[12px] transition-all duration-500 ${
                    done
                      ? 'text-[#555] line-through'
                      : current
                        ? 'text-[#aaa]'
                        : 'text-[#333]'
                  }`}
                >
                  <span className="w-3.5 text-center flex-shrink-0">
                    {done ? '✓' : current ? '•' : '·'}
                  </span>
                  <span>{step}</span>
                  {current && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-ping ml-auto" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ════ 示例 ════ */}
      <div className="mt-10 flex items-center gap-2 text-xs text-[#444]">
        <span>Try</span>
        {examples.map((ex, i) => (
          <span key={ex.name} className="flex items-center gap-2">
            <button
              onClick={() => { setProjectName(ex.name); setDescription(ex.desc); }}
              className="hover:text-[#888] transition-colors duration-200 underline underline-offset-4 decoration-[#222] hover:decoration-[#555]"
            >
              {ex.name}
            </button>
            {i < examples.length - 1 && <span className="text-[#222]">·</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
