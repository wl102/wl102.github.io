/**
 * wl102.github.io — Interactive Portfolio Controller
 * Bilingual (ZH/EN), Dark/Light Theme, Live GitHub Telemetry with Graceful Fallback
 */

(function () {
  'use strict';

  const GITHUB_USER = 'wl102';
  const API_BASE = 'https://api.github.com';

  const LANG_COLORS = {
    Go: '#00ADD8',
    Python: '#3572A5',
    C: '#64748B',
    CSS: '#563D7C',
    PHP: '#4F5D95',
    JavaScript: '#F1E05A',
    TypeScript: '#3178C6',
    HTML: '#E34C26',
    Shell: '#89E051',
    Rust: '#DEA584',
    default: '#8B949E'
  };

  // Curated snapshot fallback so the site renders completely even under API rate limits
  const FALLBACK_USER = {
    login: 'wl102',
    name: 'lian.wang',
    location: 'China',
    avatar_url: 'https://avatars.githubusercontent.com/u/170310237?v=4',
    public_repos: 15,
    followers: 2
  };

  const FALLBACK_REPOS = [
    {
      name: 'Ion',
      html_url: 'https://github.com/wl102/Ion',
      description: 'Ion is an autonomous-agent framework purpose-built for cybersecurity penetration testing.',
      language: 'Python',
      stargazers_count: 4,
      fork: false,
      pushed_at: '2026-07-18T13:01:06Z'
    },
    {
      name: 'bitcask',
      html_url: 'https://github.com/wl102/bitcask',
      description: '使用 Go 编写的分布式 KV 存储引擎（Bitcask + HashiCorp Raft）',
      language: 'Go',
      stargazers_count: 0,
      fork: false,
      pushed_at: '2026-08-23T09:25:40Z'
    },
    {
      name: 'learn-claude-code',
      html_url: 'https://github.com/wl102/learn-claude-code',
      description: 'Coding Agent harness & execution loop practice using OpenAI-compatible APIs.',
      language: 'Python',
      stargazers_count: 0,
      fork: false,
      pushed_at: '2026-04-10T09:13:11Z'
    },
    {
      name: 'wl102.github.io',
      html_url: 'https://github.com/wl102/wl102.github.io',
      description: 'Minimalist modern personal homepage & live GitHub portfolio.',
      language: 'CSS',
      stargazers_count: 0,
      fork: false,
      pushed_at: '2026-12-13T00:00:00Z'
    },
    {
      name: '1brc-go',
      html_url: 'https://github.com/wl102/1brc-go',
      description: 'One Billion Row Challenge exploration in Go.',
      language: 'Go',
      stargazers_count: 0,
      fork: false,
      pushed_at: '2024-11-15T07:55:22Z'
    },
    {
      name: 'wl102',
      html_url: 'https://github.com/wl102/wl102',
      description: 'GitHub profile README with bespoke dark/light SVG architecture.',
      language: null,
      stargazers_count: 0,
      fork: false,
      pushed_at: '2026-12-13T00:00:00Z'
    }
  ];

  const FEATURED_SPECS = [
    {
      repo: 'Ion',
      badge: { zh: '旗舰项目', en: 'FLAGSHIP' },
      tagline: {
        zh: '自主网络安全渗透测试 Agent 框架',
        en: 'Autonomous Cybersecurity Penetration Agent'
      },
      desc: {
        zh: '突破单一 ReAct 循环，将渗透测试工作流抽象为动态攻击 DAG、子代理编排、三层渐进式 Skill 披露与端到端可观测性。',
        en: 'Models real pentest workflows as first-class primitives: dynamic attack DAG, sub-agent orchestration, progressive skill disclosure, and end-to-end observability.'
      },
      tags: ['Attack DAG', 'Sub-Agents', 'Skills'],
      language: 'Python',
      url: 'https://github.com/wl102/Ion'
    },
    {
      repo: 'bitcask',
      displayName: 'bitcask · Corn',
      badge: { zh: '分布式存储', en: 'DISTRIBUTED KV' },
      tagline: {
        zh: 'Go 编写的分布式 KV 存储引擎',
        en: 'Distributed KV Storage Engine in Go'
      },
      desc: {
        zh: '底层实现带 CRC32 校验与自动 Compaction 的 Bitcask 追加写引擎，上层集成 HashiCorp Raft 实现 Leader 选举、快照与线性一致读。',
        en: 'Append-only Bitcask engine with CRC32 crash recovery and auto-compaction, replicated across nodes via HashiCorp Raft with snapshots and linearizable reads.'
      },
      tags: ['Bitcask', 'HashiCorp Raft', 'Linearizable Read'],
      language: 'Go',
      url: 'https://github.com/wl102/bitcask'
    },
    {
      repo: 'learn-claude-code',
      badge: { zh: 'Agent 架构', en: 'AGENT HARNESS' },
      tagline: {
        zh: 'Coding Agent 执行框架与工具编排实践',
        en: 'Coding Agent Harness & Tool Loop Exploration'
      },
      desc: {
        zh: '围绕 OpenAI 兼容接口拆解与实践现代编码 Agent 的上下文管理、工具调用循环与安全执行边界。',
        en: 'Hands-on architectural study of coding agent execution loops, tool orchestration, and OpenAI-compatible harness design.'
      },
      tags: ['Agent Loop', 'Tool Use', 'OpenAI API'],
      language: 'Python',
      url: 'https://github.com/wl102/learn-claude-code'
    },
    {
      repo: '1brc-go',
      badge: { zh: '性能优化', en: 'PERFORMANCE' },
      tagline: {
        zh: '十亿行数据挑战 Go 高性能实现探索',
        en: 'One Billion Row Challenge in Go'
      },
      desc: {
        zh: '聚焦高吞吐文件读取、并发分片处理与零拷贝解析思路，探索 Go 在计算与 I/O 密集场景下的性能边界。',
        en: 'Exploring high-throughput file processing, concurrency, and low-allocation parsing in Go under heavy I/O and CPU pressure.'
      },
      tags: ['Concurrency', 'I/O Tuning', 'Systems'],
      language: 'Go',
      url: 'https://github.com/wl102/1brc-go'
    }
  ];

  const I18N = {
    zh: {
      'nav.focus': '专注领域',
      'nav.projects': '精选项目',
      'nav.stack': '技术栈',
      'nav.repos': '开源索引',
      'hero.badge': '后端工程师 · Go · AI Agents · 安全工程',
      'hero.headline': '构建自主安全 Agent 与高可靠分布式系统。',
      'hero.desc': '专注于 Go 分布式存储引擎、自主网络安全渗透 Agent 框架以及高性能后端系统。崇尚清晰的系统抽象、可观测性与极简工程美学。',
      'hero.ctaGithub': '访问 GitHub 主页',
      'hero.ctaProjects': '浏览精选项目',
      'metrics.repos': '公开仓库',
      'metrics.stars': '获得星标',
      'metrics.followers': '关注者',
      'focus.title': '专注领域',
      'focus.subtitle': '把底层系统工程思维与现代 AI Agent 编排结合在一起。',
      'focus.c1Title': '自主安全渗透 Agent',
      'focus.c1Desc': '将渗透测试工作流建模为一等公民：动态攻击 DAG、多子代理协同编排、渐进式 Skill 披露与端到端执行可观测性。',
      'focus.c2Title': '分布式 KV 存储引擎',
      'focus.c2Desc': '基于追加写 Bitcask 日志、CRC32 崩溃校验与自动 Compaction，结合 HashiCorp Raft 实现多节点共识、快照同步与线性一致读。',
      'focus.c3Title': '高性能后端与底层机制',
      'focus.c3Desc': '热衷并发编程、内存与 I/O 性能调优以及 Linux 系统底层探索，追求低耦合、可测试且长期可维护的工程实现。',
      'projects.title': '精选项目',
      'projects.subtitle': '代表性的开源项目与核心工程实践，实时同步 GitHub 状态。',
      'stack.title': '技术栈与工具',
      'stack.subtitle': '日常主力语言、分布式组件与 Agent 工程工具链。',
      'stack.languages': '编程语言',
      'stack.systems': '系统与存储',
      'stack.agents': 'AI 与安全',
      'stack.infra': '工程基础设施',
      'repos.title': '开源索引与统计',
      'repos.subtitle': '来自 GitHub 公开仓库的语言分布与最新活跃记录。',
      'repos.filterOriginal': '原创项目',
      'repos.filterAll': '全部仓库',
      'repos.langMix': '主要语言分布',
      'repos.syncing': '正在同步 GitHub…',
      'repos.synced': '已与 GitHub 实时同步',
      'repos.cached': '已展示本地快照数据',
      'repos.noDesc': '暂无简介',
      'repos.fork': 'Fork',
      'footer.top': '返回顶部 ↑'
    },
    en: {
      'nav.focus': 'Focus',
      'nav.projects': 'Projects',
      'nav.stack': 'Stack',
      'nav.repos': 'Index',
      'hero.badge': 'Backend Engineer · Go · AI Agents · Security',
      'hero.headline': 'Building autonomous security agents & distributed storage systems.',
      'hero.desc': 'Focused on Go distributed KV engines, autonomous penetration testing agent frameworks, and resilient backend systems — guided by clean abstractions, observability, and minimalist craft.',
      'hero.ctaGithub': 'Visit GitHub Profile',
      'hero.ctaProjects': 'Explore Projects',
      'metrics.repos': 'Public Repos',
      'metrics.stars': 'Total Stars',
      'metrics.followers': 'Followers',
      'focus.title': 'Core Focus',
      'focus.subtitle': 'Combining systems-level engineering rigor with modern AI agent orchestration.',
      'focus.c1Title': 'Autonomous Security Agents',
      'focus.c1Desc': 'Modeling penetration testing as first-class primitives: dynamic attack DAGs, multi-agent orchestration, progressive skill disclosure, and end-to-end observability.',
      'focus.c2Title': 'Distributed KV Storage',
      'focus.c2Desc': 'Append-only Bitcask storage with CRC32 crash recovery and auto-compaction, backed by HashiCorp Raft consensus, snapshots, and linearizable reads.',
      'focus.c3Title': 'Backend & Systems Craft',
      'focus.c3Desc': 'Passionate about concurrency, I/O & memory performance tuning, Linux internals, and clean, maintainable software architecture.',
      'projects.title': 'Selected Projects',
      'projects.subtitle': 'Flagship open-source projects hydrated live from GitHub.',
      'stack.title': 'Technical Stack',
      'stack.subtitle': 'Core languages, distributed storage primitives, and agent tooling.',
      'stack.languages': 'Languages',
      'stack.systems': 'Systems & Storage',
      'stack.agents': 'AI & Security',
      'stack.infra': 'Engineering & Infra',
      'repos.title': 'Open Source Index',
      'repos.subtitle': 'Language distribution and recent public repositories from GitHub.',
      'repos.filterOriginal': 'Original',
      'repos.filterAll': 'All Repos',
      'repos.langMix': 'Language Distribution',
      'repos.syncing': 'Syncing with GitHub…',
      'repos.synced': 'Live synced with GitHub',
      'repos.cached': 'Showing cached snapshot',
      'repos.noDesc': 'No description provided',
      'repos.fork': 'Fork',
      'footer.top': 'Back to top ↑'
    }
  };

  let state = {
    lang: getInitialLang(),
    filter: 'original',
    user: FALLBACK_USER,
    repos: FALLBACK_REPOS,
    synced: false
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem('wl102-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    return 'zh';
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLangColor(lang) {
    return LANG_COLORS[lang] || LANG_COLORS.default;
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = state.lang === 'zh' ? 'EN' : '中文';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    const syncEl = document.getElementById('sync-status');
    if (syncEl) {
      syncEl.textContent = state.synced ? t('repos.synced') : t('repos.cached');
    }

    renderFeatured();
    renderRepoList();
  }

  function renderProfile() {
    const u = state.user || FALLBACK_USER;
    const totalStars = state.repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const avatarEl = document.getElementById('avatar');
    const nameEl = document.getElementById('profile-name');
    const locEl = document.getElementById('profile-location');
    const reposEl = document.getElementById('hero-repos');
    const starsEl = document.getElementById('hero-stars');
    const followersEl = document.getElementById('hero-followers');

    if (avatarEl && u.avatar_url) avatarEl.src = u.avatar_url;
    if (nameEl && u.name) nameEl.textContent = u.name;
    if (locEl && u.location) locEl.textContent = u.location;
    if (reposEl) reposEl.textContent = String(u.public_repos ?? state.repos.length);
    if (starsEl) starsEl.textContent = String(totalStars);
    if (followersEl) followersEl.textContent = String(u.followers ?? 0);
  }

  function renderFeatured() {
    const container = document.getElementById('featured-grid');
    if (!container) return;

    const repoMap = new Map(state.repos.map((r) => [r.name.toLowerCase(), r]));

    container.innerHTML = FEATURED_SPECS.map((spec) => {
      const live = repoMap.get(spec.repo.toLowerCase());
      const stars = live ? live.stargazers_count : 0;
      const lang = (live && live.language) || spec.language;
      const url = (live && live.html_url) || spec.url;
      const title = spec.displayName || spec.repo;

      return `
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="featured-card spotlight-card">
          <div class="featured-head">
            <div class="featured-title-wrap">
              <div class="featured-title-row">
                <h3 class="featured-name">${escapeHtml(title)}</h3>
                <span class="featured-badge">${escapeHtml(spec.badge[state.lang])}</span>
              </div>
              <div class="featured-tagline">${escapeHtml(spec.tagline[state.lang])}</div>
            </div>
            <span class="featured-arrow" aria-hidden="true">↗</span>
          </div>

          <p class="featured-desc">${escapeHtml(spec.desc[state.lang])}</p>

          <div class="featured-meta">
            <div class="featured-tags">
              ${spec.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}
            </div>
            <div class="featured-stats">
              ${lang ? `<span class="lang-chip"><span class="dot" style="background:${getLangColor(lang)}"></span>${escapeHtml(lang)}</span>` : ''}
              <span class="star-chip">★ ${stars}</span>
            </div>
          </div>
        </a>
      `;
    }).join('');

    bindSpotlights(container);
  }

  function renderLanguageDistribution() {
    const barEl = document.getElementById('lang-bar');
    const legendEl = document.getElementById('lang-legend');
    if (!barEl || !legendEl) return;

    const counts = {};
    state.repos.forEach((r) => {
      if (r.language) {
        counts[r.language] = (counts[r.language] || 0) + 1;
      }
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, c]) => sum + c, 0) || 1;

    barEl.innerHTML = entries
      .map(([lang, count]) => {
        const pct = ((count / total) * 100).toFixed(1);
        return `<div class="lang-segment" style="width:${pct}%;background:${getLangColor(lang)}" title="${escapeHtml(lang)}: ${pct}%"></div>`;
      })
      .join('');

    legendEl.innerHTML = entries
      .map(([lang, count]) => {
        const pct = Math.round((count / total) * 100);
        return `
          <span class="lang-legend-item">
            <span class="dot" style="background:${getLangColor(lang)}"></span>
            <span>${escapeHtml(lang)}</span>
            <span style="color:var(--text-muted)">${pct}%</span>
          </span>
        `;
      })
      .join('');
  }

  function renderRepoList() {
    const listEl = document.getElementById('repo-list');
    if (!listEl) return;

    const filtered = state.repos
      .filter((r) => (state.filter === 'original' ? !r.fork : true))
      .slice(0, 12);

    listEl.innerHTML = filtered
      .map((repo) => {
        const desc = repo.description || t('repos.noDesc');
        const date = formatDate(repo.pushed_at);
        return `
          <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="repo-row">
            <div class="repo-main">
              <div class="repo-title-line">
                <span class="repo-name">${escapeHtml(repo.name)}</span>
                ${repo.fork ? `<span class="fork-pill">${escapeHtml(t('repos.fork'))}</span>` : ''}
              </div>
              <p class="repo-desc">${escapeHtml(desc)}</p>
            </div>
            <div class="repo-meta">
              ${repo.language ? `<span class="lang-chip"><span class="dot" style="background:${getLangColor(repo.language)}"></span>${escapeHtml(repo.language)}</span>` : ''}
              <span class="star-chip">★ ${repo.stargazers_count || 0}</span>
              ${date ? `<span>${escapeHtml(date)}</span>` : ''}
            </div>
          </a>
        `;
      })
      .join('');
  }

  function bindSpotlights(root) {
    (root || document).querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  function setupInteractions() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('wl102-theme', next); } catch (_) {}
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem('wl102-lang', state.lang); } catch (_) {}
        applyI18n();
      });
    }

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextFilter = tab.getAttribute('data-filter');
        if (!nextFilter || nextFilter === state.filter) return;
        state.filter = nextFilter;
        document.querySelectorAll('.filter-tab').forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        renderRepoList();
      });
    });

    bindSpotlights(document);

    // Scroll reveal observer
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  async function hydrateFromGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`${API_BASE}/users/${GITHUB_USER}`),
        fetch(`${API_BASE}/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
      ]);

      if (userRes.ok) {
        state.user = await userRes.json();
      }
      if (reposRes.ok) {
        const list = await reposRes.json();
        if (Array.isArray(list) && list.length > 0) {
          state.repos = list;
          state.synced = true;
        }
      }
    } catch (_) {
      state.synced = false;
    }

    renderProfile();
    renderFeatured();
    renderLanguageDistribution();
    renderRepoList();

    const syncEl = document.getElementById('sync-status');
    if (syncEl) {
      syncEl.textContent = state.synced ? t('repos.synced') : t('repos.cached');
    }
  }

  // Boot immediately with fallback data for instant first paint, then hydrate live
  setupInteractions();
  renderProfile();
  renderLanguageDistribution();
  applyI18n();
  hydrateFromGitHub();
})();
