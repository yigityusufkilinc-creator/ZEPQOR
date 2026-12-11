import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="ZEPQOR ana sayfa"><span class="brand-mark">Z</span><span>ZEPQOR</span></a>
      <nav class="nav" aria-label="Ana menü">
        <a href="#features">Özellikler</a><a href="#v10">V10 yol haritası</a><a href="#download">İndir</a>
      </nav>
      <a class="nav-cta" href="https://github.com/yigityusufkilinc-creator/ZEPQOR" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow"><span class="pulse"></span> YEREL VE BULUT YAPAY ZEKÂ · TEK MERKEZ</div>
          <h1>Yapay zekâ<br /><span>senin kontrolünde.</span></h1>
          <p class="hero-copy">Farklı yapay zekâ sağlayıcılarını, modellerini ve çalışma araçlarını tek bir masaüstü deneyiminde bir araya getirmeyi hedefleyen özgür ve kullanıcı odaklı bir AI çalışma alanı.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#download">İndirme durumunu gör <span>→</span></a>
            <a class="button button-ghost" href="#features">ZEPQOR'u tanı <span>↓</span></a>
          </div>
          <div class="hero-note"><span class="dot"></span> ZEPQOR V10 aktif geliştirme sürecinde.</div>
        </div>

        <div class="visual" aria-label="ZEPQOR arayüz konsept önizlemesi">
          <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
          <div class="visual-card">
            <div class="visual-head"><span class="window-dots"><i></i><i></i><i></i></span><span>ZEPQOR / WORKSPACE</span><b>V10 PREVIEW</b></div>
            <div class="visual-body"><div class="side-rail"><span class="rail-active">✳</span><span>⌘</span><span>◫</span><span>⚙</span></div>
              <div class="chat-area"><div class="model-label">MODEL SEÇİMİ <span>MANUEL</span></div><div class="model-pills"><span class="selected">OpenAI</span><span>Gemini</span><span>Ollama</span></div>
                <div class="bubble bubble-user">Yerel ve bulut modellerimi tek yerden yönetebilir miyim?</div>
                <div class="bubble bubble-ai"><span class="ai-icon">Z</span><div><b>Kontrol sende.</b><br />Bağlantılarını ve tercih ettiğin modeli kendin yönet.</div></div>
                <div class="fake-input">Mesajını yaz... <span>↑</span></div>
              </div>
            </div>
          </div>
          <div class="float-tag tag-local"><span>◉</span> Yerel modeller</div><div class="float-tag tag-cloud"><span>✦</span> Bulut modelleri</div>
        </div>
        <div class="hero-bottom"><span>01 / KONTROL SENDE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section class="intro section-wrap" id="features">
        <div class="section-kicker">01 — ZEPQOR NEDİR?</div>
        <div class="intro-grid">
          <h2>Dağınık araçlar yerine<br /><em>tek çalışma alanı.</em></h2>
          <p>ZEPQOR; yerel modelleri ve bulut sağlayıcılarını aynı masaüstü deneyiminde buluşturma fikriyle geliştiriliyor. Hangi modeli kullanacağına, hangi bağlantıyı kuracağına ve çalışma şeklini nasıl yöneteceğine sen karar verirsin.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card feature-large">
            <div class="feature-icon">⌘</div><span class="card-index">01 / MODEL ÖZGÜRLÜĞÜ</span>
            <h3>Yerel + bulut</h3>
            <p>Ollama ile yerel modelleri; OpenAI, Gemini ve Groq gibi bulut sağlayıcılarını tek merkezden kullanma yaklaşımı.</p>
            <div class="feature-art"><span>LOCAL</span><i>＋</i><span>CLOUD</span></div>
          </article>
          <article class="feature-card">
            <div class="feature-icon">◈</div><span class="card-index">02 / KULLANICI KONTROLÜ</span>
            <h3>Modelini sen seç</h3>
            <p>İhtiyacına uygun sağlayıcıyı ve modeli kendin belirle. Seçim senin kontrolünde.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">▤</div><span class="card-index">03 / ÇALIŞMA ALANI</span>
            <h3>Sohbetlerini düzenle</h3>
            <p>Konuşmalarını tek bir yerde tutmaya ve çalışmalarını düzenli sürdürmeye odaklan.</p>
          </article>
          <article class="feature-card feature-wide">
            <div class="feature-icon">⌑</div><span class="card-index">04 / GİZLİLİK VE GÜVENLİK</span>
            <h3>Bağlantıların üzerinde kontrol</h3>
            <p>API anahtarlarını ve sağlayıcı bağlantılarını dikkatle yönetmeye odaklanan bir yaklaşım. Gizlilik ve kullanıcı kontrolü, ZEPQOR'un temel tasarım ilkeleri.</p>
            <div class="privacy-stamp">CONTROL<br />YOUR DATA</div>
          </article>
        </div>
      </section>

      <section class="manifesto"><div class="manifesto-inner">
        <div class="section-kicker">02 — ZEPQOR FELSEFESİ</div>
        <p>Yapay zekâ araçları çoğalıyor.<br /><strong>Onları yönetmek karmaşıklaşmak zorunda değil.</strong></p>
        <span>DAHA AZ DAĞINIKLIK. DAHA ÇOK KONTROL.</span>
      </div></section>

      <section class="how section-wrap" id="how">
        <div class="section-kicker">03 — NASIL ÇALIŞIR?</div><h2>Çalışma akışın<br /><em>senin elinde.</em></h2>
        <div class="steps">
          <article><span>01</span><div><h3>Bağlantını yapılandır</h3><p>Kullanmak istediğin yerel veya bulut sağlayıcısını ayarla.</p></div></article>
          <article><span>02</span><div><h3>Modelini belirle</h3><p>İşine uygun modeli seç ve kontrolü elinde tut.</p></div></article>
          <article><span>03</span><div><h3>Çalışmaya başla</h3><p>Yapay zekâ destekli çalışmalarını tek bir merkezden yürüt.</p></div></article>
        </div>
      </section>

      <section class="roadmap section-wrap" id="v10">
        <div class="section-kicker">04 — GELİŞTİRME GÜNCELLEMESİ</div>
        <div class="intro-grid">
          <h2>V10 ile<br /><em>daha fazlası.</em></h2>
          <p>ZEPQOR V10 geliştiriliyor. Yeni altyapı ve yönetim özellikleri aşamalı olarak hazırlanıyor; tamamlanmamış özellikler hazırmış gibi sunulmuyor.</p>
        </div>
        <div class="steps roadmap-steps">
          <article><span>01</span><div><h3>Güvenli eklenti altyapısı</h3><p>Eklenti paketlerini güvenli biçimde ele alma ve izinleri kullanıcı kontrolüne bırakma çalışmaları.</p></div><b class="status-progress">GELİŞTİRİLİYOR</b></article>
          <article><span>02</span><div><h3>Eklenti Merkezi</h3><p>Eklentileri görüntüleme, yönetme ve izinlerini kontrol etme deneyimi.</p></div><b class="status-progress">GELİŞTİRİLİYOR</b></article>
          <article><span>03</span><div><h3>MCP bağlantı yönetimi</h3><p>Harici araç ve servis bağlantılarını yönetmeye yönelik geliştirme planı.</p></div><b class="status-planned">YOL HARİTASINDA</b></article>
        </div>
      </section>

      <section class="download-section" id="download">
        <div class="download-content">
          <div class="eyebrow"><span class="pulse"></span> ZEPQOR COMMUNITY</div>
          <h2>Yakında seninle.</h2>
          <p>ZEPQOR V10 geliştirme aşamasında. Resmî indirme paketi hazır olduğunda bağlantılar bu sayfada yayınlanacak.</p>
          <div class="download-actions">
            <span class="button button-primary button-disabled" aria-disabled="true">Windows — Henüz hazır değil</span>
            <a class="button button-ghost" href="https://github.com/yigityusufkilinc-creator/ZEPQOR" target="_blank" rel="noreferrer">Web sitesi kaynak kodu <span>↗</span></a>
          </div>
          <small>Güvenliğin için yalnızca bu sayfada duyurulan resmî indirme bağlantılarını kullan.</small>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="brand" href="#top"><span class="brand-mark">Z</span><span>ZEPQOR</span></a>
      <span>Yapay zekâ, tek merkezde.</span>
      <a href="https://github.com/yigityusufkilinc-creator/ZEPQOR" target="_blank" rel="noreferrer">GitHub ↗</a>
      <span>© <span id="year"></span> ZEPQOR Community</span>
    </footer>
  </div>
`

document.querySelector('#year').textContent = new Date().getFullYear()
