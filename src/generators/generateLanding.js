import { inferFeatures, inferTechStack } from './inferFeatures';

/**
 * 生成完整的 Landing Page HTML 字符串
 * @param {string} name          - 项目名称
 * @param {string} description   - 项目描述
 * @param {Object} options       - { template, demoUrl, githubUrl }
 * @returns {string} 完整 HTML
 */
export function generateLandingHTML(name, description, options = {}) {
  const {
    template = 'dark-modern',
    demoUrl = '#',
    githubUrl = 'https://github.com',
  } = options;

  const features = inferFeatures(name, description);
  const techStack = inferTechStack(name, description);
  const year = new Date().getFullYear();

  // 根据项目名推断主色
  const hash = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const hues = [250, 260, 270, 280, 200, 220, 340, 160];
  const hue = hues[hash % hues.length];

  switch (template) {
    case 'vercel':   return vercelTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl);
    case 'apple':    return appleTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl);
    case 'saas':     return saasTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl);
    case 'dark-modern':
    default:         return darkModernTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl);
  }
}

/* ════════════════════════════════════════════════
   共享工具函数
   ════════════════════════════════════════════════ */

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function iconSVG(name) {
  const icons = {
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10"/><path d="M12 6v6l4 2"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 0 0 20"/><circle cx="8.5" cy="8.5" r="1.5"/><circle cx="15.5" cy="8.5" r="1.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 11v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    'bar-chart': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    'refresh-cw': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4l.5-2.5L5 7l4 2.5L9 12z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 12 15 2 8.5 12 2"/><polyline points="2 15.5 12 22 22 15.5"/></svg>',
    package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.79 0l-8-4a2 2 0 0 1-1.1-1.8V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z"/><polyline points="2.32 6.16 12 11 21.68 6.16"/><line x1="12" y1="22.76" x2="12" y2="11"/></svg>',
  };
  return icons[name] || icons.sparkles;
}

function featureCardsHTML(features, hue) {
  return features.map((f, i) => `
        <div class="card" style="animation-delay:${i * 0.1}s">
          <div class="card-icon">${iconSVG(f.icon)}</div>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.desc)}</p>
        </div>`).join('\n');
}

function techStackHTML(techStack, hue) {
  return techStack.map(t =>
    `<span class="tech-badge">${esc(t)}</span>`
  ).join('\n');
}


/* ════════════════════════════════════════════════
   模板 1：Dark Modern（保留原风格）
   暗色渐变 + 玻璃卡片
   ════════════════════════════════════════════════ */

function darkModernTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#09090b;color:#f4f4f5;line-height:1.6;-webkit-font-smoothing:antialiased}
  .container{max-width:960px;margin:0 auto;padding:0 24px}

  nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
  .logo{font-weight:700;font-size:18px;letter-spacing:-.02em;color:#fff}
  .nav-links{display:flex;gap:24px;list-style:none}
  .nav-links a{color:#a1a1aa;text-decoration:none;font-size:14px;transition:color .2s}
  .nav-links a:hover{color:#fff}

  .hero{text-align:center;padding:100px 0 80px}
  .hero-badge{display:inline-block;padding:6px 16px;border-radius:999px;
    background:hsla(${hue},70%,55%,.12);color:hsl(${hue},70%,65%);
    font-size:13px;font-weight:500;margin-bottom:24px}
  .hero h1{font-size:clamp(36px,6vw,64px);font-weight:800;letter-spacing:-.03em;
    line-height:1.1;margin-bottom:20px;
    background:linear-gradient(135deg,#fff 30%,hsl(${hue},60%,70%) 100%);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero p{font-size:18px;color:#a1a1aa;max-width:560px;margin:0 auto 36px;line-height:1.7}
  .btn-group{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
  .btn{padding:12px 28px;border-radius:12px;font-size:15px;font-weight:600;
    text-decoration:none;transition:all .2s;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px}
  .btn-primary{background:#fff;color:#09090b}
  .btn-primary:hover{background:#e4e4e7;transform:translateY(-1px);box-shadow:0 8px 30px rgba(0,0,0,.4)}
  .btn-secondary{background:rgba(255,255,255,.06);color:#d4d4d8;border:1px solid rgba(255,255,255,.08)}
  .btn-secondary:hover{background:rgba(255,255,255,.1);color:#fff}

  .section{padding:80px 0}
  .section-label{text-align:center;font-size:13px;font-weight:600;letter-spacing:.08em;
    color:hsl(${hue},60%,60%);text-transform:uppercase;margin-bottom:12px}
  .section-title{text-align:center;font-size:clamp(26px,4vw,40px);font-weight:700;
    letter-spacing:-.02em;margin-bottom:48px}

  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
  .card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);
    border-radius:16px;padding:28px;transition:all .3s;
    animation:cardIn .5s ease-out both}
  .card:hover{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.1);
    transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.3)}
  .card-icon{width:40px;height:40px;border-radius:10px;
    background:hsla(${hue},60%,55%,.15);display:flex;align-items:center;
    justify-content:center;margin-bottom:16px;color:hsl(${hue},60%,65%)}
  .card-icon svg{width:20px;height:20px}
  .card h3{font-size:17px;font-weight:600;letter-spacing:-.01em;margin-bottom:8px}
  .card p{font-size:14px;color:#a1a1aa;line-height:1.65}

  .tech-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}
  .tech-badge{padding:6px 16px;border-radius:999px;font-size:13px;font-weight:500;
    background:rgba(255,255,255,.05);color:#a1a1aa;border:1px solid rgba(255,255,255,.08)}

  .screenshot{padding:60px 0 80px}
  .shot-placeholder{background:linear-gradient(135deg,rgba(255,255,255,.02),rgba(255,255,255,.04));
    border:1px solid rgba(255,255,255,.06);border-radius:16px;
    aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;
    color:#52525b;font-size:15px}

  .cta{text-align:center;padding:80px 0 100px}
  .cta h2{font-size:clamp(26px,4vw,40px);font-weight:700;letter-spacing:-.02em;margin-bottom:16px}
  .cta p{color:#a1a1aa;margin-bottom:32px;font-size:16px}

  footer{text-align:center;padding:32px 0;color:#52525b;font-size:13px;
    border-top:1px solid rgba(255,255,255,.04)}

  @keyframes cardIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .hero{animation:fadeIn .8s ease-out}

  @media(max-width:640px){
    .hero{padding:60px 0 48px}
    .hero h1{font-size:32px}
    .section{padding:48px 0}
    .grid{grid-template-columns:1fr}
  }
</style>
</head>
<body>
<div class="container">
  <nav>
    <div class="logo">${esc(name)}</div>
    <ul class="nav-links">
      <li><a href="#features">Features</a></li>
      <li><a href="#tech">Tech Stack</a></li>
      <li><a href="${githubUrl}" target="_blank">GitHub</a></li>
    </ul>
  </nav>

  <section class="hero">
    <div class="hero-badge">✨ Now Available</div>
    <h1>${esc(name)}</h1>
    <p>${esc(description)}</p>
    <div class="btn-group">
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">🚀 Live Demo</a>
      <a href="${githubUrl}" class="btn btn-secondary" target="_blank">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        GitHub
      </a>
    </div>
  </section>

  <section class="section" id="features">
    <div class="section-label">Features</div>
    <h2 class="section-title">精心打磨每一个细节</h2>
    <div class="grid">${featureCardsHTML(features, hue)}</div>
  </section>

  <section class="section" id="tech">
    <div class="section-label">Tech Stack</div>
    <h2 class="section-title">技术栈</h2>
    <div class="tech-stack">${techStackHTML(techStack, hue)}</div>
  </section>

  <section class="screenshot" id="demo">
    <div class="section-label">Preview</div>
    <h2 class="section-title">一睹为快</h2>
    <div class="shot-placeholder">
      <span>🖥️ Screenshot coming soon</span>
    </div>
  </section>

  <section class="cta">
    <h2>准备好开始了吗？</h2>
    <p>开源免费，几分钟即可上手。</p>
    <a href="${githubUrl}" class="btn btn-primary" target="_blank">⭐ Star on GitHub</a>
  </section>

  <footer>
    <p>© ${year} ${esc(name)}. Made with ❤️ and open source.</p>
  </footer>
</div>
</body>
</html>`;
}


/* ════════════════════════════════════════════════
   模板 2：Vercel 风
   纯黑背景 + 几何装饰 + 开发者风格
   ════════════════════════════════════════════════ */

function vercelTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#000;color:#fafafa;line-height:1.6;-webkit-font-smoothing:antialiased}
  .container{max-width:1040px;margin:0 auto;padding:0 24px}

  /* 背景几何装饰 */
  body::before{content:'';position:fixed;top:-50%;left:-50%;width:200%;height:200%;
    background:radial-gradient(circle at 30% 20%,hsla(${hue},60%,50%,.06) 0%,transparent 50%),
               radial-gradient(circle at 70% 60%,hsla(${hue+40},60%,50%,.04) 0%,transparent 50%),
               radial-gradient(circle at 50% 80%,hsla(${hue-30},60%,50%,.05) 0%,transparent 50%);
    pointer-events:none;z-index:0}
  .container{position:relative;z-index:1}

  nav{display:flex;align-items:center;justify-content:space-between;padding:24px 0}
  .logo{font-weight:800;font-size:18px;letter-spacing:-.03em;color:#fff;
    display:flex;align-items:center;gap:8px}
  .logo-dot{width:8px;height:8px;border-radius:50%;background:hsl(${hue},70%,55%)}
  .nav-links{display:flex;gap:32px;list-style:none}
  .nav-links a{color:#888;text-decoration:none;font-size:14px;font-weight:500;transition:color .2s}
  .nav-links a:hover{color:#fafafa}

  .hero{padding:120px 0 80px;text-align:center}
  .hero h1{font-size:clamp(42px,7vw,72px);font-weight:800;letter-spacing:-.04em;
    line-height:1.05;margin-bottom:24px;color:#fff}
  .hero h1 span{background:linear-gradient(135deg,hsl(${hue},70%,60%),hsl(${hue+30},70%,65%));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero p{font-size:18px;color:#888;max-width:600px;margin:0 auto 40px;line-height:1.7}
  .btn-group{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .btn{padding:12px 28px;border-radius:8px;font-size:14px;font-weight:600;
    text-decoration:none;transition:all .2s;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px}
  .btn-primary{background:#fafafa;color:#000}
  .btn-primary:hover{background:#fff;transform:translateY(-1px);box-shadow:0 20px 40px rgba(0,0,0,.5)}
  .btn-secondary{background:rgba(255,255,255,.05);color:#ccc;border:1px solid rgba(255,255,255,.1)}
  .btn-secondary:hover{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)}

  .section{padding:80px 0}
  .section-label{font-size:12px;font-weight:600;letter-spacing:.1em;color:hsl(${hue},60%,55%);text-transform:uppercase;margin-bottom:16px}
  .section-title{font-size:clamp(24px,4vw,36px);font-weight:700;letter-spacing:-.03em;margin-bottom:16px;color:#fafafa}
  .section-desc{font-size:16px;color:#888;margin-bottom:48px;max-width:500px}

  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
  .card{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);
    border-radius:12px;padding:32px;transition:all .3s;animation:cardIn .5s ease-out both}
  .card:hover{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);transform:translateY(-2px)}
  .card-icon{width:36px;height:36px;display:flex;align-items:center;justify-content:center;
    margin-bottom:20px;color:hsl(${hue},60%,55%)}
  .card-icon svg{width:22px;height:22px}
  .card h3{font-size:16px;font-weight:600;letter-spacing:-.01em;margin-bottom:8px;color:#fafafa}
  .card p{font-size:14px;color:#888;line-height:1.6}

  .tech-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}
  .tech-badge{padding:5px 14px;border-radius:6px;font-size:12px;font-weight:500;
    background:rgba(255,255,255,.03);color:#888;border:1px solid rgba(255,255,255,.06);
    font-family:'SF Mono','Fira Code','JetBrains Mono',monospace}

  .demo-section{padding:60px 0 80px;text-align:center}
  .demo-card{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);
    border-radius:16px;padding:60px 24px;max-width:600px;margin:0 auto}
  .demo-card svg{color:#555;margin-bottom:16px}

  .cta{text-align:center;padding:80px 0 100px}
  .cta-box{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);
    border-radius:16px;padding:48px 24px;max-width:500px;margin:0 auto}
  .cta-box h2{font-size:24px;font-weight:700;letter-spacing:-.02em;margin-bottom:12px}
  .cta-box p{color:#888;margin-bottom:28px;font-size:15px}

  footer{text-align:center;padding:32px 0;color:#555;font-size:13px;
    border-top:1px solid rgba(255,255,255,.04)}

  @keyframes cardIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .hero{animation:fadeIn .8s ease-out}

  @media(max-width:640px){
    .hero{padding:80px 0 48px}
    .hero h1{font-size:36px}
    .section{padding:48px 0}
    .grid{grid-template-columns:1fr}
    .nav-links{display:none}
  }
</style>
</head>
<body>
<div class="container">
  <nav>
    <div class="logo"><span class="logo-dot"></span>${esc(name)}</div>
    <ul class="nav-links">
      <li><a href="#features">Features</a></li>
      <li><a href="#tech">Tech Stack</a></li>
      <li><a href="${githubUrl}" target="_blank">GitHub</a></li>
    </ul>
  </nav>

  <section class="hero">
    <h1>Build faster with<br><span>${esc(name)}</span></h1>
    <p>${esc(description)}</p>
    <div class="btn-group">
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">▶ Live Demo</a>
      <a href="${githubUrl}" class="btn btn-secondary" target="_blank">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        View on GitHub
      </a>
    </div>
  </section>

  <section class="section" id="features">
    <div class="section-label">Features</div>
    <h2 class="section-title">Everything you need</h2>
    <p class="section-desc">精心设计的每一个功能，为开发者而生。</p>
    <div class="grid">${featureCardsHTML(features, hue)}</div>
  </section>

  <section class="section" id="tech">
    <div class="section-label">Tech Stack</div>
    <h2 class="section-title">Built with modern tools</h2>
    <div class="tech-stack">${techStackHTML(techStack, hue)}</div>
  </section>

  <section class="demo-section" id="demo">
    <div class="demo-card">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
      <h3 style="font-weight:600;margin-bottom:8px">See it in action</h3>
      <p style="color:#888;font-size:14px;margin-bottom:24px">体验完整的 Demo 演示</p>
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">🚀 Launch Demo</a>
    </div>
  </section>

  <section class="cta">
    <div class="cta-box">
      <h2>Ready to ship?</h2>
      <p>Deploy your project with confidence. Open source, MIT licensed.</p>
      <a href="${githubUrl}" class="btn btn-primary" target="_blank">⭐ Star on GitHub</a>
    </div>
  </section>

  <footer>
    <p>© ${year} ${esc(name)}. Built with ❤️</p>
  </footer>
</div>
</body>
</html>`;
}


/* ════════════════════════════════════════════════
   模板 3：Apple 风
   白色背景 + 极简 + 大标题
   ════════════════════════════════════════════════ */

function appleTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#f5f5f7;color:#1d1d1f;line-height:1.6;-webkit-font-smoothing:antialiased}
  .container{max-width:980px;margin:0 auto;padding:0 24px}

  nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
  .logo{font-weight:700;font-size:20px;letter-spacing:-.02em;color:#1d1d1f}
  .nav-links{display:flex;gap:28px;list-style:none}
  .nav-links a{color:#86868b;text-decoration:none;font-size:13px;font-weight:500;transition:color .2s}
  .nav-links a:hover{color:#1d1d1f}

  .hero{text-align:center;padding:120px 0 60px}
  .hero-badge{display:inline-block;padding:5px 14px;border-radius:999px;
    background:#e8e8ed;color:#86868b;font-size:12px;font-weight:600;margin-bottom:32px;letter-spacing:.02em}
  .hero h1{font-size:clamp(40px,7vw,80px);font-weight:700;letter-spacing:-.04em;
    line-height:1.05;margin-bottom:28px;color:#1d1d1f}
  .hero h1 em{font-style:normal;background:linear-gradient(135deg,#0071e3,#5ac8fa);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero p{font-size:20px;color:#86868b;max-width:520px;margin:0 auto 40px;line-height:1.5;font-weight:400}
  .btn-group{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
  .btn{padding:14px 32px;border-radius:999px;font-size:15px;font-weight:500;
    text-decoration:none;transition:all .2s;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px}
  .btn-primary{background:#0071e3;color:#fff}
  .btn-primary:hover{background:#0077ed;transform:scale(1.02)}
  .btn-secondary{background:transparent;color:#0071e3;border:1.5px solid #0071e3}
  .btn-secondary:hover{background:rgba(0,113,227,.06)}

  .section{padding:80px 0}
  .section-label{text-align:center;font-size:11px;font-weight:600;letter-spacing:.1em;
    color:#0071e3;text-transform:uppercase;margin-bottom:16px}
  .section-title{text-align:center;font-size:clamp(28px,4vw,48px);font-weight:700;
    letter-spacing:-.03em;margin-bottom:12px;color:#1d1d1f}
  .section-sub{text-align:center;font-size:17px;color:#86868b;margin-bottom:56px}

  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
  .card{background:#fff;border-radius:20px;padding:36px 28px;
    box-shadow:0 1px 3px rgba(0,0,0,.04),0 4px 16px rgba(0,0,0,.03);
    transition:all .4s cubic-bezier(.25,.1,.25,1);
    animation:cardIn .6s ease-out both}
  .card:hover{transform:translateY(-4px);box-shadow:0 8px 40px rgba(0,0,0,.08)}
  .card-icon{width:44px;height:44px;border-radius:14px;
    background:linear-gradient(135deg,#0071e3,#5ac8fa);display:flex;align-items:center;
    justify-content:center;margin-bottom:20px;color:#fff}
  .card-icon svg{width:22px;height:22px}
  .card h3{font-size:18px;font-weight:600;letter-spacing:-.01em;margin-bottom:8px;color:#1d1d1f}
  .card p{font-size:15px;color:#86868b;line-height:1.6}

  .tech-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}
  .tech-badge{padding:7px 18px;border-radius:999px;font-size:13px;font-weight:500;
    background:#e8e8ed;color:#1d1d1f}

  .demo-card{background:#fff;border-radius:24px;padding:80px 24px;text-align:center;max-width:640px;margin:0 auto;
    box-shadow:0 1px 3px rgba(0,0,0,.04),0 8px 32px rgba(0,0,0,.04)}

  .cta{text-align:center;padding:80px 0 100px}
  .cta h2{font-size:clamp(28px,4vw,48px);font-weight:700;letter-spacing:-.03em;margin-bottom:16px}
  .cta p{color:#86868b;margin-bottom:36px;font-size:18px}

  footer{text-align:center;padding:28px 0;color:#86868b;font-size:12px;
    border-top:1px solid #d2d2d7}

  @keyframes cardIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .hero{animation:fadeIn .8s ease-out}

  @media(max-width:640px){
    .hero{padding:80px 0 40px}
    .hero h1{font-size:34px}
    .section{padding:48px 0}
    .grid{grid-template-columns:1fr}
    .nav-links{display:none}
  }
</style>
</head>
<body>
<div class="container">
  <nav>
    <div class="logo">${esc(name)}</div>
    <ul class="nav-links">
      <li><a href="#features">Features</a></li>
      <li><a href="#tech">Tech</a></li>
      <li><a href="${githubUrl}" target="_blank">GitHub</a></li>
    </ul>
  </nav>

  <section class="hero">
    <div class="hero-badge">NOW AVAILABLE</div>
    <h1>${esc(name)}<br><em>Supercharged.</em></h1>
    <p>${esc(description)}</p>
    <div class="btn-group">
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">▶ Try Live Demo</a>
      <a href="${githubUrl}" class="btn btn-secondary" target="_blank">View on GitHub ↗</a>
    </div>
  </section>

  <section class="section" id="features">
    <div class="section-label">Features</div>
    <h2 class="section-title">Simplicity meets power.</h2>
    <p class="section-sub">每一个功能都经过精心设计，让复杂变得简单。</p>
    <div class="grid">${featureCardsHTML(features, hue)}</div>
  </section>

  <section class="section" id="tech">
    <div class="section-label">Technology</div>
    <h2 class="section-title">Modern stack.</h2>
    <p class="section-sub">使用业界领先的技术构建。</p>
    <div class="tech-stack">${techStackHTML(techStack, hue)}</div>
  </section>

  <section class="section" id="demo">
    <div class="demo-card">
      <h3 style="font-weight:600;font-size:22px;margin-bottom:12px">See it in action</h3>
      <p style="color:#86868b;margin-bottom:32px;font-size:15px">亲自体验 ${esc(name)} 的强大功能</p>
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">Launch Demo →</a>
    </div>
  </section>

  <section class="cta">
    <h2>Ready to get started?</h2>
    <p>开源免费，几分钟即可上手。</p>
    <a href="${githubUrl}" class="btn btn-primary" target="_blank">⭐ Star on GitHub</a>
  </section>

  <footer>
    <p>© ${year} ${esc(name)}. All rights reserved.</p>
  </footer>
</div>
</body>
</html>`;
}


/* ════════════════════════════════════════════════
   模板 4：SaaS 风
   蓝紫渐变 + 白色功能卡片 + 强 CTA
   ════════════════════════════════════════════════ */

function saasTemplate(name, description, features, techStack, year, hue, demoUrl, githubUrl) {
  const heroHue = 250; // 蓝紫渐变
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(name)} — ${esc(description)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#fff;color:#1a1a2e;line-height:1.6;-webkit-font-smoothing:antialiased}

  /* 渐变 Hero 区 */
  .hero-wrap{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 40%,#0f3460 70%,#533483 100%);color:#fff;position:relative;overflow:hidden}
  .hero-wrap::before{content:'';position:absolute;top:-100px;right:-100px;width:400px;height:400px;
    border-radius:50%;background:rgba(120,100,255,.15);filter:blur(80px);pointer-events:none}
  .hero-wrap::after{content:'';position:absolute;bottom:-150px;left:-100px;width:500px;height:500px;
    border-radius:50%;background:rgba(80,150,255,.1);filter:blur(100px);pointer-events:none}
  .hero-inner{position:relative;z-index:1}

  .container{max-width:1000px;margin:0 auto;padding:0 24px}

  nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0;position:relative;z-index:1}
  .logo{font-weight:700;font-size:18px;letter-spacing:-.02em;color:#fff;display:flex;align-items:center;gap:8px}
  .logo-icon{width:28px;height:28px;border-radius:8px;background:rgba(255,255,255,.15);
    display:flex;align-items:center;justify-content:center;font-size:14px}
  .nav-links{display:flex;gap:28px;list-style:none}
  .nav-links a{color:rgba(255,255,255,.7);text-decoration:none;font-size:14px;font-weight:500;transition:color .2s}
  .nav-links a:hover{color:#fff}

  .hero{text-align:center;padding:100px 24px 90px}
  .hero-badge{display:inline-block;padding:6px 16px;border-radius:999px;
    background:rgba(255,255,255,.12);color:rgba(255,255,255,.9);
    font-size:13px;font-weight:500;margin-bottom:28px;backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.1)}
  .hero h1{font-size:clamp(34px,6vw,60px);font-weight:800;letter-spacing:-.04em;
    line-height:1.1;margin-bottom:20px;color:#fff}
  .hero h1 span{background:linear-gradient(135deg,#a78bfa,#60a5fa);-webkit-background-clip:text;
    -webkit-text-fill-color:transparent;background-clip:text}
  .hero p{font-size:18px;color:rgba(255,255,255,.7);max-width:560px;margin:0 auto 40px;line-height:1.7}
  .btn-group{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
  .btn{padding:14px 32px;border-radius:10px;font-size:15px;font-weight:600;
    text-decoration:none;transition:all .2s;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px}
  .btn-primary{background:#fff;color:#1a1a2e}
  .btn-primary:hover{background:#f0f0ff;transform:translateY(-2px);box-shadow:0 12px 40px rgba(0,0,0,.3)}
  .btn-secondary{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(10px)}
  .btn-secondary:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.25)}

  .section{padding:80px 0}
  .section-label{text-align:center;font-size:13px;font-weight:700;letter-spacing:.08em;
    color:#7c3aed;text-transform:uppercase;margin-bottom:12px}
  .section-title{text-align:center;font-size:clamp(26px,4vw,40px);font-weight:800;
    letter-spacing:-.03em;margin-bottom:12px;color:#1a1a2e}
  .section-sub{text-align:center;font-size:17px;color:#6b7280;margin-bottom:56px}

  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
  .card{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:32px 28px;
    transition:all .35s;animation:cardIn .5s ease-out both;position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,#7c3aed,#3b82f6);opacity:0;transition:opacity .3s}
  .card:hover::before{opacity:1}
  .card:hover{transform:translateY(-4px);box-shadow:0 12px 48px rgba(0,0,0,.08);border-color:#d1d5db}
  .card-icon{width:44px;height:44px;border-radius:12px;
    background:linear-gradient(135deg,#ede9fe,#dbeafe);display:flex;align-items:center;
    justify-content:center;margin-bottom:20px;color:#7c3aed}
  .card-icon svg{width:22px;height:22px}
  .card h3{font-size:17px;font-weight:700;letter-spacing:-.01em;margin-bottom:8px;color:#1a1a2e}
  .card p{font-size:14px;color:#6b7280;line-height:1.65}

  .tech-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}
  .tech-badge{padding:8px 20px;border-radius:10px;font-size:13px;font-weight:600;
    background:#f3f4f6;color:#4b5563}

  .demo-section{padding:60px 0 80px}
  .demo-box{background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);
    border-radius:24px;padding:80px 24px;text-align:center;max-width:640px;margin:0 auto;color:#fff}
  .demo-box h3{font-weight:700;font-size:24px;margin-bottom:8px}
  .demo-box p{color:rgba(255,255,255,.7);margin-bottom:32px}

  .cta-box{background:linear-gradient(135deg,#7c3aed,#3b82f6);border-radius:24px;padding:64px 24px;
    text-align:center;max-width:800px;margin:0 auto 80px;color:#fff}
  .cta-box h2{font-size:clamp(26px,4vw,36px);font-weight:800;letter-spacing:-.02em;margin-bottom:12px}
  .cta-box p{color:rgba(255,255,255,.85);margin-bottom:36px;font-size:16px}
  .btn-white{padding:14px 36px;border-radius:10px;font-size:15px;font-weight:600;
    text-decoration:none;transition:all .2s;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px;
    background:#fff;color:#7c3aed}
  .btn-white:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(0,0,0,.2)}

  footer{text-align:center;padding:32px 0;color:#9ca3af;font-size:13px;border-top:1px solid #e5e7eb}

  @keyframes cardIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  .hero{animation:fadeIn .8s ease-out}

  @media(max-width:640px){
    .hero{padding:60px 24px 48px}
    .hero h1{font-size:30px}
    .section{padding:48px 0}
    .grid{grid-template-columns:1fr}
    .nav-links{display:none}
  }
</style>
</head>
<body>
<div class="hero-wrap">
  <div class="hero-inner">
    <div class="container">
      <nav>
        <div class="logo"><div class="logo-icon">✦</div>${esc(name)}</div>
        <ul class="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#tech">Stack</a></li>
          <li><a href="${githubUrl}" target="_blank">GitHub</a></li>
        </ul>
      </nav>
    </div>
    <section class="hero">
      <div class="hero-badge">🎉 Now Available</div>
      <h1>Supercharge your workflow<br>with <span>${esc(name)}</span></h1>
      <p>${esc(description)}</p>
      <div class="btn-group">
        <a href="${demoUrl}" class="btn btn-primary" target="_blank">🚀 Start free trial</a>
        <a href="${githubUrl}" class="btn btn-secondary" target="_blank">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          View on GitHub
        </a>
      </div>
    </section>
  </div>
</div>

<div class="container">
  <section class="section" id="features">
    <div class="section-label">Features</div>
    <h2 class="section-title">Powerful features, simple pricing</h2>
    <p class="section-sub">我们提供你所需的一切，让开发变得简单而高效。</p>
    <div class="grid">${featureCardsHTML(features, hue)}</div>
  </section>

  <section class="section" id="tech">
    <div class="section-label">Technology</div>
    <h2 class="section-title">Built with the best tools</h2>
    <p class="section-sub">使用业界领先技术栈构建。</p>
    <div class="tech-stack">${techStackHTML(techStack, hue)}</div>
  </section>

  <section class="demo-section" id="demo">
    <div class="demo-box">
      <h3>See the magic ✨</h3>
      <p>点击下方按钮，体验 ${esc(name)} 的完整 Demo</p>
      <a href="${demoUrl}" class="btn btn-primary" target="_blank">▶ Launch Live Demo</a>
    </div>
  </section>

  <div class="cta-box">
    <h2>Ready to get started?</h2>
    <p>Join thousands of developers already using ${esc(name)}. Free and open source forever.</p>
    <a href="${githubUrl}" class="btn-white" target="_blank">⭐ Star us on GitHub</a>
  </div>

  <footer>
    <p>© ${year} ${esc(name)}. Made with ❤️ · MIT License</p>
  </footer>
</div>
</body>
</html>`;
}
