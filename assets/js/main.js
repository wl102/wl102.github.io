/**
 * wl102.github.io — 8-Bit Pixel Portfolio Controller
 * Bilingual (ZH/EN), Day/Night Pixel World Toggle, Cat Interaction, Live GitHub Sync
 */

(function () {
  'use strict';

  const GITHUB_USER = 'wl102';
  const API_BASE = 'https://api.github.com';

  const LANG_COLORS = {
    Go: '#00ADD8',
    Python: '#3572A5',
    C: '#94A3B8',
    CSS: '#A855F7',
    PHP: '#818CF8',
    JavaScript: '#FACC15',
    TypeScript: '#38BDF8',
    HTML: '#FB923C',
    Shell: '#4ADE80',
    Rust: '#DEA584',
    default: '#94A3B8'
  };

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
      description: 'Interactive 8-bit pixel boy & cat personal homepage.',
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
      description: 'GitHub profile README with 8-bit pixel boy & cat SVGs.',
      language: null,
      stargazers_count: 0,
      fork: false,
      pushed_at: '2026-12-13T00:00:00Z'
    }
  ];

  const FEATURED_SPECS = [
    {
      repo: 'Ion',
      badge: { zh: '主线任务', en: 'MAIN QUEST' },
      badgeClass: 'tag-amber',
      tagline: {
        zh: '自主网络安全渗透测试 Agent 框架',
        en: 'Autonomous Cybersecurity Penetration Agent'
      },
      desc: {
        zh: '突破单一 ReAct 循环，将渗透测试抽象为动态攻击 DAG、子代理编排、渐进式 Skill 披露与全链路可观测性。',
        en: 'Models real pentest workflows as dynamic attack DAGs, sub-agent orchestration, progressive skill disclosure, and end-to-end observability.'
      },
      tags: ['Attack DAG', 'Sub-Agents', 'Skills'],
      language: 'Python',
      url: 'https://github.com/wl102/Ion'
    },
    {
      repo: 'bitcask',
      displayName: 'bitcask · Corn',
      badge: { zh: '存储引擎', en: 'STORAGE ENGINE' },
      badgeClass: 'tag-cyan',
      tagline: {
        zh: 'Go 编写的分布式 KV 存储引擎',
        en: 'Distributed KV Storage Engine in Go'
      },
      desc: {
        zh: '底层带 CRC32 校验与自动 Compaction 的 Bitcask 追加写存储，上层基于 HashiCorp Raft 实现选举、快照与线性一致读。',
        en: 'Append-only Bitcask engine with CRC32 recovery and auto-compaction, replicated across nodes via HashiCorp Raft with snapshots and linearizable reads.'
      },
      tags: ['Bitcask', 'Raft', 'KV Store'],
      language: 'Go',
      url: 'https://github.com/wl102/bitcask'
    },
    {
      repo: 'learn-claude-code',
      badge: { zh: '支线探索', en: 'AGENT HARNESS' },
      badgeClass: 'tag-indigo',
      tagline: {
        zh: 'Coding Agent 执行框架与工具循环实践',
        en: 'Coding Agent Harness & Tool Loop'
      },
      desc: {
        zh: '围绕 OpenAI 兼容 API 拆解现代编码 Agent 的上下文循环、工具调用编排与执行边界设计。',
        en: 'Hands-on architectural study of coding agent execution loops, tool orchestration, and OpenAI-compatible harness design.'
      },
      tags: ['Agent Loop', 'Tool Use', 'LLM'],
      language: 'Python',
      url: 'https://github.com/wl102/learn-claude-code'
    },
    {
      repo: '1brc-go',
      badge: { zh: '极限调优', en: 'BENCHMARK' },
      badgeClass: 'tag-emerald',
      tagline: {
        zh: '十亿行数据挑战 Go 高性能实现探索',
        en: 'One Billion Row Challenge in Go'
      },
      desc: {
        zh: '围绕高吞吐文件读取、并发分片处理与低分配解析思路，探索 Go 在系统计算密集场景的性能上限。',
        en: 'Exploring high-throughput file reading, concurrency sharding, and low-allocation parsing in Go.'
      },
      tags: ['Concurrency', 'I/O', 'Go'],
      language: 'Go',
      url: 'https://github.com/wl102/1brc-go'
    }
  ];

  const I18N = {
    zh: {
      'hud.pet': '摸摸小猫',
      'hud.stage': '纯享动画',
      'hud.stageBack': '显示界面',
      'nav.focus': '01 技能树',
      'nav.projects': '02 任务志',
      'nav.stack': '03 装备栏',
      'nav.repos': '04 开源录',
      'hero.badge': 'PLAYER // 后端工程师 · GO · AI AGENTS · 安全',
      'hero.headline': '构建自主安全 Agent 与高可靠分布式系统。',
      'hero.desc': '专注于 Go 分布式存储引擎、自主网络安全渗透 Agent 框架与高性能后端架构。点击下方草地或「摸摸小猫」，可以和像素小男孩与小猫互动。',
      'hero.ctaGithub': '▶ 访问 GITHUB',
      'hero.ctaProjects': '浏览项目 ↓',
      'hero.hint': '▲ 点击草地召唤小猫 · 右下角可切换纯享动画 ▲',
      'metrics.repos': '公开仓库',
      'metrics.stars': '获得星标',
      'metrics.followers': '冒险伙伴',
      'focus.title': '核心技能树',
      'focus.c1Title': '自主安全渗透 Agent',
      'focus.c1Desc': '将渗透测试流程抽象为动态攻击 DAG、子代理编排、三层渐进式 Skill 披露与全链路执行可观测性。',
      'focus.c2Title': '分布式 KV 存储引擎',
      'focus.c2Desc': '底层实现带 CRC32 校验与自动 Compaction 的 Bitcask 追加写日志，上层基于 HashiCorp Raft 实现共识与线性一致读。',
      'focus.c3Title': '高性能后端与底层',
      'focus.c3Desc': '聚焦高并发服务、I/O 与内存性能调优以及 Linux 系统底层探索，坚持简洁清晰、可长期演进的工程实现。',
      'projects.title': '精选项目任务志',
      'stack.title': '技术装备栏',
      'stack.languages': '编程语言',
      'stack.systems': '系统与存储',
      'stack.agents': 'AI 与安全',
      'stack.infra': '工具与基础设施',
      'repos.title': '开源索引与统计',
      'repos.filterOriginal': '原创项目',
      'repos.filterAll': '全部仓库',
      'repos.langMix': '语言经验条',
      'repos.syncing': '正在同步 GitHub…',
      'repos.synced': 'LIVE · 已同步 GitHub',
      'repos.cached': 'SNAPSHOT · 本地快照',
      'repos.noDesc': '暂无简介',
      'repos.fork': 'FORK',
      'footer.top': 'TOP ↑'
    },
    en: {
      'hud.pet': 'PET CAT',
      'hud.stage': 'VIEW SCENE',
      'hud.stageBack': 'SHOW UI',
      'nav.focus': '01 SKILLS',
      'nav.projects': '02 QUESTS',
      'nav.stack': '03 GEAR',
      'nav.repos': '04 LOG',
      'hero.badge': 'PLAYER // BACKEND · GO · AI AGENTS · SECURITY',
      'hero.headline': 'Building autonomous security agents & distributed storage.',
      'hero.desc': 'Focused on Go distributed KV engines, autonomous penetration testing agents, and resilient backend systems. Click the pixel meadow or "PET CAT" to play with the boy and cat.',
      'hero.ctaGithub': '▶ GITHUB PROFILE',
      'hero.ctaProjects': 'QUEST LOG ↓',
      'hero.hint': '▲ CLICK MEADOW TO CALL THE CAT · TOGGLE PURE SCENE AT BOTTOM RIGHT ▲',
      'metrics.repos': 'REPOS',
      'metrics.stars': 'STARS',
      'metrics.followers': 'PARTY',
      'focus.title': 'Core Skill Tree',
      'focus.c1Title': 'Autonomous Security Agents',
      'focus.c1Desc': 'Modeling penetration testing as dynamic attack DAGs, multi-agent orchestration, progressive skill disclosure, and full observability.',
      'focus.c2Title': 'Distributed KV Storage',
      'focus.c2Desc': 'Append-only Bitcask logs with CRC32 crash recovery and auto-compaction, backed by HashiCorp Raft consensus and linearizable reads.',
      'focus.c3Title': 'Backend & Systems Craft',
      'focus.c3Desc': 'Passionate about high-concurrency services, I/O & memory performance tuning, Linux internals, and clean software architecture.',
      'projects.title': 'Selected Quests & Projects',
      'stack.title': 'Equipped Toolkit',
      'stack.languages': 'LANGUAGES',
      'stack.systems': 'SYSTEMS & STORAGE',
      'stack.agents': 'AI & SECURITY',
      'stack.infra': 'TOOLS & INFRA',
      'repos.title': 'Open Source Index',
      'repos.filterOriginal': 'ORIGINAL',
      'repos.filterAll': 'ALL REPOS',
      'repos.langMix': 'LANGUAGE EXP BAR',
      'repos.syncing': 'Syncing GitHub…',
      'repos.synced': 'LIVE · SYNCED GITHUB',
      'repos.cached': 'SNAPSHOT · CACHED',
      'repos.noDesc': 'No description provided',
      'repos.fork': 'FORK',
      'footer.top': 'TOP ↑'
    }
  };

  let state = {
    lang: getInitialLang(),
    filter: 'original',
    stageOnly: false,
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
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function updateThemeButtonLabel() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const el = document.getElementById('theme-label');
    if (el) el.textContent = theme === 'dark' ? '☀ DAY' : '☾ NIGHT';
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = state.lang === 'zh' ? 'EN' : '中文';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    const stageLabel = document.getElementById('stage-toggle-label');
    if (stageLabel) {
      stageLabel.textContent = state.stageOnly ? t('hud.stageBack') : t('hud.stage');
    }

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
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="rpg-panel project-card">
          <div class="project-head">
            <div>
              <div class="project-name-row">
                <h3 class="project-name">${escapeHtml(title)}</h3>
                <span class="pixel-tag ${spec.badgeClass}">${escapeHtml(spec.badge[state.lang])}</span>
              </div>
              <div class="project-tagline">${escapeHtml(spec.tagline[state.lang])}</div>
            </div>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </div>

          <p class="card-desc">${escapeHtml(spec.desc[state.lang])}</p>

          <div class="project-meta">
            <div class="tag-row">
              ${spec.tags.map((tag) => `<code>${escapeHtml(tag)}</code>`).join('')}
            </div>
            <div class="project-stats">
              ${lang ? `<span class="lang-chip"><span class="sq-dot" style="background:${getLangColor(lang)}"></span>${escapeHtml(lang)}</span>` : ''}
              <span class="star-chip">★ ${stars}</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderLanguageDistribution() {
    const barEl = document.getElementById('lang-bar');
    const legendEl = document.getElementById('lang-legend');
    if (!barEl || !legendEl) return;

    const counts = {};
    state.repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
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
            <span class="sq-dot" style="background:${getLangColor(lang)}"></span>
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
              ${repo.language ? `<span class="lang-chip"><span class="sq-dot" style="background:${getLangColor(repo.language)}"></span>${escapeHtml(repo.language)}</span>` : ''}
              <span class="star-chip">★ ${repo.stargazers_count || 0}</span>
              ${date ? `<span>${escapeHtml(date)}</span>` : ''}
            </div>
          </a>
        `;
      })
      .join('');
  }

  function setupInteractions() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateThemeButtonLabel();

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('wl102-pixel-theme', next); } catch (_) {}
        updateThemeButtonLabel();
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

    const petBtn = document.getElementById('pet-cat-btn');
    if (petBtn) {
      petBtn.addEventListener('click', () => {
        if (window.wl102PixelScene) window.wl102PixelScene.petCat();
      });
    }

    const stageBtn = document.getElementById('stage-toggle-btn');
    if (stageBtn) {
      stageBtn.addEventListener('click', () => {
        state.stageOnly = !state.stageOnly;
        document.body.classList.toggle('stage-only', state.stageOnly);
        const stageLabel = document.getElementById('stage-toggle-label');
        if (stageLabel) {
          stageLabel.textContent = state.stageOnly ? t('hud.stageBack') : t('hud.stage');
        }
      });
    }

    document.querySelectorAll('[data-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextFilter = tab.getAttribute('data-filter');
        if (!nextFilter || nextFilter === state.filter) return;
        state.filter = nextFilter;
        document.querySelectorAll('[data-filter]').forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        renderRepoList();
      });
    });
  }

  async function hydrateFromGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`${API_BASE}/users/${GITHUB_USER}`),
        fetch(`${API_BASE}/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
      ]);

      if (userRes.ok) state.user = await userRes.json();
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

  setupInteractions();
  renderProfile();
  renderLanguageDistribution();
  applyI18n();
  hydrateFromGitHub();
})();
