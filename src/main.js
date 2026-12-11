import './style.css'

const GITHUB_URL = 'https://github.com/yigityusufkilinc-creator/ZEPQOR'

/* Inline SVG icon set (stroke-based, inherits currentColor) */
const ICONS = {
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  nodes: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.2 7.2 10.8 16M15.8 7.2 13.2 16M8.5 6h7"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-12Z"/><path d="M7 13h10M7 16.5h6"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  external: '<path d="M7 17 17 7M9 7h8v8"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  windows: '<path d="M4 5.5 11 4.5v7H4v-6ZM13 4.2 20 3v8.5h-7V4.2ZM4 13h7v7l-7-1v-6ZM13 13h7v8l-7-1.2V13Z"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
}

const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`

const brand = (label = 'ZEPQOR ana sayfa') =>
  `<a class="brand" href="#top" aria-label="${label}"><span class="brand-mark" aria-hidden="true">Z</span><span class="brand-word">ZEPQOR</span></a>`

const app = document.querySelector('#app')

app.innerHTML = `
  <a class="skip-link" href="#main">İçeriğe atla</a>
  <div class="site-shell">
    <div class="ambient" aria-hidden="true">
      <span class="ambient-glow glow-a"></span>
      <span class="ambient-glow glow-b"></span>
      <span class="ambient-grid"></span>
    </div>

    <header class="topbar" data-topbar>
      <div class="topbar-inner">
        ${brand()}
        <nav class="nav" id="primary-nav" aria-label="Ana menü">
          <a href="#features">Özellikler</a>
          <a href="#v10">V10 yol haritası</a>
          <a href="#download">İndir</a>
          <a class="nav-cta nav-cta-mobile" href="${GITHUB_URL}" target="_blank" rel="noreferrer">GitHub ${icon('external', 'icon icon-sm')}</a>
        </nav>
        <a class="nav-cta" href="${GITHUB_URL}" target="_blank" rel="noreferrer">${icon('github', 'icon icon-sm')} GitHub ${icon('external', 'icon icon-sm')}</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Menüyü aç">
          <span></span><span></span>
        </button>
      </div>
    </header>

    <main id="main">
      <span id="top" class="anchor-top" aria-hidden="true"></span>

      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-content">
          <div class="eyebrow hero-in" style="--d:0"><span class="pulse" aria-hidden="true"></span> YEREL VE BULUT YAPAY ZEKÂ · TEK MERKEZ</div>
          <h1 id="hero-title" class="hero-in" style="--d:1">Yapay zekâ<br /><span class="accent-serif">senin kontrolünde.</span></h1>
          <p class="hero-copy hero-in" style="--d:2">Farklı yapay zekâ sağlayıcılarını, modellerini ve çalışma araçlarını tek bir masaüstü deneyiminde bir araya getirmeyi hedefleyen özgür ve kullanıcı odaklı bir AI çalışma alanı.</p>
          <div class="hero-actions hero-in" style="--d:3">
            <a class="button button-primary" href="#download">İndirme durumunu gör ${icon('arrowRight', 'icon icon-sm')}</a>
            <a class="button button-ghost" href="#features">ZEPQOR'u tanı ${icon('arrowDown', 'icon icon-sm')}</a>
          </div>
          <div class="hero-note hero-in" style="--d:4"><span class="dot" aria-hidden="true"></span> ZEPQOR V10 aktif geliştirme sürecinde.</div>
        </div>

        <div class="visual hero-in" style="--d:2" role="img" aria-label="ZEPQOR arayüz konsept önizlemesi: model seçimi ve sohbet alanı">
          <div class="visual-orbit orbit-one"></div>
          <div class="visual-orbit orbit-two"></div>
          <div class="visual-card">
            <div class="visual-head">
              <span class="window-dots"><i></i><i></i><i></i></span>
              <span class="visual-path">ZEPQOR / WORKSPACE</span>
              <b>V10 PREVIEW</b>
            </div>
            <div class="visual-body">
              <div class="side-rail">
                <span class="rail-active">${icon('spark')}</span>
                <span>${icon('chat')}</span>
                <span>${icon('layers')}</span>
                <span>${icon('settings')}</span>
              </div>
              <div class="chat-area">
                <div class="model-label">MODEL SEÇİMİ <span>MANUEL</span></div>
                <div class="model-pills"><span class="selected">OpenAI</span><span>Gemini</span><span>Ollama</span></div>
                <div class="bubble bubble-user">Yerel ve bulut modellerimi tek yerden yönetebilir miyim?</div>
                <div class="bubble bubble-ai"><span class="ai-icon">Z</span><div><b>Kontrol sende.</b><br />Bağlantılarını ve tercih ettiğin modeli kendin yönet.</div></div>
                <div class="fake-input">Mesajını yaz... <span>${icon('arrowUp', 'icon icon-sm')}</span></div>
              </div>
            </div>
          </div>
          <div class="float-tag tag-local"><span class="tag-dot"></span> Yerel modeller</div>
          <div class="float-tag tag-cloud"><span class="tag-dot"></span> Bulut modelleri</div>
        </div>

        <div class="hero-bottom" aria-hidden="true"><span>01 / KONTROL SENDE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section class="intro section-wrap" id="features" aria-labelledby="features-title">
        <div class="section-kicker" data-reveal>01 — ZEPQOR NEDİR?</div>
        <div class="intro-grid" data-reveal>
          <h2 id="features-title">Dağınık araçlar yerine<br /><em>tek çalışma alanı.</em></h2>
          <p>ZEPQOR; yerel modelleri ve bulut sağlayıcılarını aynı masaüstü deneyiminde buluşturma fikriyle geliştiriliyor. Hangi modeli kullanacağına, hangi bağlantıyı kuracağına ve çalışma şeklini nasıl yöneteceğine sen karar verirsin.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card feature-large" data-reveal>
            <div class="feature-top"><div class="feature-icon">${icon('nodes')}</div><span class="card-index">01 / MODEL ÖZGÜRLÜĞÜ</span></div>
            <h3>Yerel + bulut</h3>
            <p>Ollama ile yerel modelleri; OpenAI, Gemini ve Groq gibi bulut sağlayıcılarını tek merkezden kullanma yaklaşımı.</p>
            <div class="feature-art" aria-hidden="true"><span>LOCAL</span><i>+</i><span>CLOUD</span></div>
          </article>
          <article class="feature-card" data-reveal style="--rd:1">
            <div class="feature-top"><div class="feature-icon">${icon('target')}</div><span class="card-index">02 / KULLANICI KONTROLÜ</span></div>
            <h3>Modelini sen seç</h3>
            <p>İhtiyacına uygun sağlayıcıyı ve modeli kendin belirle. Seçim senin kontrolünde.</p>
          </article>
          <article class="feature-card" data-reveal style="--rd:2">
            <div class="feature-top"><div class="feature-icon">${icon('folder')}</div><span class="card-index">03 / ÇALIŞMA ALANI</span></div>
            <h3>Sohbetlerini düzenle</h3>
            <p>Konuşmalarını tek bir yerde tutmaya ve çalışmalarını düzenli sürdürmeye odaklan.</p>
          </article>
          <article class="feature-card feature-wide" data-reveal style="--rd:1">
            <div class="feature-wide-copy">
              <div class="feature-top"><div class="feature-icon">${icon('shield')}</div><span class="card-index">04 / GİZLİLİK VE GÜVENLİK</span></div>
              <h3>Bağlantıların üzerinde kontrol</h3>
              <p>API anahtarlarını ve sağlayıcı bağlantılarını dikkatle yönetmeye odaklanan bir yaklaşım. Gizlilik ve kullanıcı kontrolü, ZEPQOR'un temel tasarım ilkeleri.</p>
            </div>
            <div class="privacy-stamp" aria-hidden="true">${icon('lock', 'icon stamp-icon')}<span>CONTROL<br />YOUR DATA</span></div>
          </article>
        </div>
      </section>

      <section class="manifesto" aria-label="ZEPQOR felsefesi">
        <div class="manifesto-inner" data-reveal>
          <div class="section-kicker">02 — ZEPQOR FELSEFESİ</div>
          <p>Yapay zekâ araçları çoğalıyor.<br /><strong>Onları yönetmek karmaşıklaşmak zorunda değil.</strong></p>
          <span class="manifesto-tag">DAHA AZ DAĞINIKLIK. DAHA ÇOK KONTROL.</span>
        </div>
      </section>

      <section class="how section-wrap" id="how" aria-labelledby="how-title">
        <div class="section-kicker" data-reveal>03 — NASIL ÇALIŞIR?</div>
        <h2 id="how-title" data-reveal>Çalışma akışın<br /><em>senin elinde.</em></h2>
        <ol class="steps steps-flow">
          <li data-reveal><span class="step-num">01</span><div><h3>Bağlantını yapılandır</h3><p>Kullanmak istediğin yerel veya bulut sağlayıcısını ayarla.</p></div></li>
          <li data-reveal style="--rd:1"><span class="step-num">02</span><div><h3>Modelini belirle</h3><p>İşine uygun modeli seç ve kontrolü elinde tut.</p></div></li>
          <li data-reveal style="--rd:2"><span class="step-num">03</span><div><h3>Çalışmaya başla</h3><p>Yapay zekâ destekli çalışmalarını tek bir merkezden yürüt.</p></div></li>
        </ol>
      </section>

      <section class="roadmap section-wrap" id="v10" aria-labelledby="v10-title">
        <div class="section-kicker" data-reveal>04 — GELİŞTİRME GÜNCELLEMESİ</div>
        <div class="intro-grid" data-reveal>
          <h2 id="v10-title">V10 ile<br /><em>daha fazlası.</em></h2>
          <p>ZEPQOR V10 geliştiriliyor. Yeni altyapı ve yönetim özellikleri aşamalı olarak hazırlanıyor; tamamlanmamış özellikler hazırmış gibi sunulmuyor.</p>
        </div>
        <ol class="roadmap-list">
          <li data-reveal><span class="step-num">01</span><div><h3>Güvenli eklenti altyapısı</h3><p>Eklenti paketlerini güvenli biçimde ele alma ve izinleri kullanıcı kontrolüne bırakma çalışmaları.</p></div><b class="status status-progress">GELİŞTİRİLİYOR</b></li>
          <li data-reveal style="--rd:1"><span class="step-num">02</span><div><h3>Eklenti Merkezi</h3><p>Eklentileri görüntüleme, yönetme ve izinlerini kontrol etme deneyimi.</p></div><b class="status status-progress">GELİŞTİRİLİYOR</b></li>
          <li data-reveal style="--rd:2"><span class="step-num">03</span><div><h3>MCP bağlantı yönetimi</h3><p>Harici araç ve servis bağlantılarını yönetmeye yönelik geliştirme planı.</p></div><b class="status status-planned">YOL HARİTASINDA</b></li>
        </ol>
      </section>

      <section class="download-section section-wrap" id="download" aria-labelledby="download-title">
        <div class="download-panel" data-reveal>
          <div class="download-content">
            <div class="eyebrow"><span class="pulse" aria-hidden="true"></span> ZEPQOR COMMUNITY</div>
            <h2 id="download-title">Yakında <em>seninle.</em></h2>
            <p>ZEPQOR V10 geliştirme aşamasında. Resmî indirme paketi hazır olduğunda bağlantılar bu sayfada yayınlanacak.</p>
            <div class="download-actions">
              <span class="button button-primary button-disabled" role="link" aria-disabled="true">${icon('windows', 'icon icon-sm')} Windows — Henüz hazır değil</span>
              <a class="button button-ghost" href="${GITHUB_URL}" target="_blank" rel="noreferrer">Web sitesi kaynak kodu ${icon('external', 'icon icon-sm')}</a>
            </div>
            <small>${icon('shield', 'icon icon-sm')} Güvenliğin için yalnızca bu sayfada duyurulan resmî indirme bağlantılarını kullan.</small>
          </div>
          <div class="download-mark" aria-hidden="true">Z</div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-inner">
        ${brand('ZEPQOR — sayfa başına dön')}
        <span class="footer-tagline">Yapay zekâ, tek merkezde.</span>
        <a class="footer-link" href="${GITHUB_URL}" target="_blank" rel="noreferrer">GitHub ${icon('external', 'icon icon-sm')}</a>
        <span class="footer-copy">© <span id="year"></span> ZEPQOR Community</span>
      </div>
    </footer>
  </div>
`

document.querySelector('#year').textContent = new Date().getFullYear()

/* ---------- Progressive enhancements ---------- */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Header: solid background once the page scrolls
const topbar = document.querySelector('[data-topbar]')
const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 12)
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle')
const setMenu = (open) => {
  topbar.classList.toggle('menu-open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç')
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
document.querySelectorAll('#primary-nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
  }
})
window.matchMedia('(min-width: 821px)').addEventListener('change', (e) => e.matches && setMenu(false))

// Scroll reveal
const revealEls = document.querySelectorAll('[data-reveal]')
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'))
} else {
  document.documentElement.classList.add('js-reveal')
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target
          el.classList.add('is-visible')
          io.unobserve(el)
          // Drop the stagger delay once revealed so hover states respond instantly
          el.addEventListener('transitionend', () => el.style.setProperty('--rd', '0'), { once: true })
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  revealEls.forEach((el) => io.observe(el))
}

// Pointer-following highlight on feature cards (fine pointers only)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.feature-card, .download-panel').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    })
  })
}
