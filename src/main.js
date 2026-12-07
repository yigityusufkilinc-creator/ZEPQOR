import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#top"><span class="brand-mark">Z</span><span>ZEPQOR</span></a>
      <nav class="nav"><a href="#features">Özellikler</a><a href="#how">Nasıl çalışır?</a><a href="#download">İndir</a></nav>
      <a class="nav-cta" href="#download">Keşfet <span>↗</span></a>
    </header>
    <main id="top">
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow"><span class="pulse"></span> YENİ NESİL AI ÇALIŞMA ALANI</div>
          <h1>Bütün yapay zekân.<br /><span>Tek bir merkezde.</span></h1>
          <p class="hero-copy">Yerel ve bulut tabanlı yapay zekâ modellerini tek bir çalışma alanında buluştur. Kontrol sende, seçenekler senin.</p>
          <div class="hero-actions"><a class="button button-primary" href="#download">ZEPQOR'u keşfet <span>→</span></a><a class="button button-ghost" href="#features">Neler sunuyor? <span>↓</span></a></div>
          <div class="hero-note"><span class="dot"></span> Community sürümü ücretsiz olarak planlanıyor.</div>
        </div>
        <div class="visual">
          <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
          <div class="visual-card">
            <div class="visual-head"><span class="window-dots"><i></i><i></i><i></i></span><span>ZEPQOR / WORKSPACE</span><b>● LIVE</b></div>
            <div class="visual-body"><div class="side-rail"><span class="rail-active">✳</span><span>⌘</span><span>◫</span><span>⚙</span></div>
              <div class="chat-area"><div class="model-label">MODEL SEÇİMİ <span>MANUEL</span></div><div class="model-pills"><span class="selected">OpenAI</span><span>Gemini</span><span>Ollama</span></div>
                <div class="bubble bubble-user">Bir fikri projeye dönüştürmeme yardım et.</div><div class="bubble bubble-ai"><span class="ai-icon">Z</span><div><b>Hazırım.</b><br />Hangi modelle devam etmek istersin?</div></div><div class="fake-input">Mesajını yaz... <span>↑</span></div>
              </div>
            </div>
          </div>
          <div class="float-tag tag-local"><span>◉</span> Yerel modeller</div><div class="float-tag tag-cloud"><span>✦</span> Bulut modelleri</div>
        </div>
        <div class="hero-bottom"><span>01 / DAHA FAZLA KONTROL</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section class="intro section-wrap" id="features">
        <div class="section-kicker">01 — NEDEN ZEPQOR?</div>
        <div class="intro-grid"><h2>Model kalabalığına<br /><em>son ver.</em></h2><p>Farklı sağlayıcılar, farklı araçlar ve ayrı sohbetler arasında kaybolma. ZEPQOR, desteklenen yapay zekâ modellerini tek bir yerde yönetebilmen için tasarlanıyor.</p></div>
        <div class="feature-grid">
          <article class="feature-card feature-large"><div class="feature-icon">⌘</div><span class="card-index">01 / BAĞLANTI</span><h3>Yerel + bulut</h3><p>Ollama gibi yerel çözümlerle bulut sağlayıcılarını aynı çalışma alanında kullan.</p><div class="feature-art"><span>LOCAL</span><i>＋</i><span>CLOUD</span></div></article>
          <article class="feature-card"><div class="feature-icon">◈</div><span class="card-index">02 / KONTROL</span><h3>Seçim sende</h3><p>Kullanacağın modeli kendin seç. Otomatik yönlendirmeye mecbur değilsin.</p></article>
          <article class="feature-card"><div class="feature-icon">▤</div><span class="card-index">03 / DÜZEN</span><h3>Sohbet geçmişi</h3><p>Konuşmalarını tek bir merkezde düzenli şekilde takip et.</p></article>
          <article class="feature-card feature-wide"><div class="feature-icon">⌑</div><span class="card-index">04 / GİZLİLİK</span><h3>Anahtarların üzerinde kontrol</h3><p>Sağlayıcı bağlantılarını kendi ayarların üzerinden yönet. API anahtarlarını paylaşma; yalnızca resmî ve güvenilir kaynaklardan indir.</p><div class="privacy-stamp">CONTROL<br />YOUR DATA</div></article>
        </div>
      </section>
      <section class="manifesto"><div class="manifesto-inner"><div class="section-kicker">02 — ZEPQOR FELSEFESİ</div><p>Yapay zekâ araçları çoğalıyor.<br /><strong>Onları yönetmek karmaşıklaşmak zorunda değil.</strong></p><span>DAHA AZ DAĞINIKLIK. DAHA ÇOK ODAK.</span></div></section>
      <section class="how section-wrap" id="how"><div class="section-kicker">03 — NASIL ÇALIŞIR?</div><h2>Başlamak için<br /><em>üç adım.</em></h2>
        <div class="steps"><article><span>01</span><div><h3>Bağlantını kur</h3><p>Desteklenen yerel veya bulut sağlayıcını yapılandır.</p></div></article><article><span>02</span><div><h3>Modelini seç</h3><p>İhtiyacına uygun modeli kendin belirle.</p></div></article><article><span>03</span><div><h3>Üretmeye başla</h3><p>Sohbetlerini ve çalışmalarını tek merkezden sürdür.</p></div></article></div>
      </section>
      <section class="download-section" id="download"><div class="download-content"><div class="eyebrow"><span class="pulse"></span> ZEPQOR COMMUNITY</div><h2>Kontrolü eline al.</h2><p>ZEPQOR'un güncel sürüm ve indirme bağlantıları burada yayınlanacak.</p><div class="download-actions"><span class="button button-primary button-disabled">Windows — Yakında</span><span class="button button-ghost button-disabled">Android — Yakında</span></div><small>İndirme bağlantıları yayınlandığında bu bölüm güncellenecek.</small></div></section>
    </main>
    <footer class="footer"><a class="brand" href="#top"><span class="brand-mark">Z</span><span>ZEPQOR</span></a><span>Yapay zekâ, tek bir merkezde.</span><span>© <span id="year"></span> ZEPQOR Community</span></footer>
  </div>
`
document.querySelector('#year').textContent = new Date().getFullYear()
