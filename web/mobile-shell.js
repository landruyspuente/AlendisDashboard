/* Alendis — mobile shell (≤768px): sidebar becomes a drawer, page scrolls naturally.
   Load AFTER the page markup: <script src="mobile-shell.js"></script>
   Skips pages with no .sidebar (Checkout, Analyzing) — they only get the responsive CSS. */
(function () {
  var css = '\
.mob-burger{display:none;width:36px;height:36px;flex-shrink:0;border:1px solid var(--border);border-radius:var(--r-md,8px);background:var(--surface,#fff);color:var(--text-1);cursor:pointer;align-items:center;justify-content:center;padding:0}\
.topbar-brand{display:none;align-items:center;flex-shrink:0;text-decoration:none}\
.topbar-brand img{display:block;height:20px;width:auto}\
.nav-scrim{display:none;position:fixed;inset:0;background:rgba(12,12,14,0.5);z-index:19;opacity:0;transition:opacity .2s ease}\
@media (max-width:768px){\
html,body{height:auto;min-height:100%;overflow-x:hidden}\
.shell{display:block;height:auto;min-height:100vh;overflow:visible}\
.main{display:block;height:auto;overflow:visible}\
.content,.content-area,.analysis-body,.video-panel,.split{overflow:visible;height:auto;flex:none}\
.split{display:block}\
.mob-burger{display:flex}\
.topbar{position:sticky;top:0;z-index:18;padding:0 12px;gap:6px}\
.topbar-brand{display:flex}\
.topbar-search{display:none}\
.topbar-title{font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;max-width:26vw}\
.topbar-dot{display:none}\
.topbar-action{width:30px;height:30px}\
.topbar>*{flex-shrink:0}\
.topbar-back{max-width:38vw;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\
.ai-topbar-btn{width:36px;height:36px;padding:0;justify-content:center;overflow:hidden}\
.ai-topbar-btn span,.ai-topbar-btn .atb-tx{display:none}\
.page-toolbar,.toolbar,.toolbar-row{flex-wrap:wrap;gap:8px}\
.toolbar-search{flex:1 1 100%;min-width:0;order:-1}\
.add-horse-btn,.new-btn{flex:0 0 auto}\
.ai-btn{width:36px;height:36px;padding:0;justify-content:center;background:rgba(154,87,53,0.10);border:1px solid rgba(154,87,53,0.30);border-radius:var(--r-md,8px)}\
.ai-btn img{width:17px!important;height:17px!important;filter:none!important;background:#9A5735;-webkit-mask:url(../assets/brand/icon-white.svg) center/contain no-repeat;mask:url(../assets/brand/icon-white.svg) center/contain no-repeat}\
.ai-btn-tx{display:none}\
.help-btn{width:36px;height:36px}\
.user-avatar{width:30px;height:30px;font-size:11px}\
.sidebar{display:flex!important;position:fixed;top:0;left:0;height:100vh;height:100dvh;width:min(84vw,270px);z-index:20;transform:translateX(-100%);transition:transform .24s cubic-bezier(.4,0,.2,1);box-shadow:0 0 40px rgba(0,0,0,.4)}\
body.nav-open .sidebar{transform:translateX(0)}\
body.nav-open .nav-scrim{display:block;opacity:1}\
body.nav-open{overflow:hidden}\
.content,.content-area,.analysis-body{padding-left:16px;padding-right:16px}\
.summary-bar{display:grid;grid-template-columns:1fr 1fr;gap:0}\
.summary-stat{padding:13px 0}\
.summary-stat+.summary-stat::before{display:none}\
.summary-stat-inner,.summary-stat:first-child .summary-stat-inner{padding:0 12px}\
.analysis-tabs,.va-tabs,.filter-row,.chip-row,.toolbar-right,.horse-tabs,.tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}\
.analysis-tabs::-webkit-scrollbar,.filter-row::-webkit-scrollbar,.horse-tabs::-webkit-scrollbar,.tabs::-webkit-scrollbar{display:none}\
.horse-tab,.tab{flex:0 0 auto}\
.analysis-tab{flex:0 0 auto}\
.topbar-action,.ai-topbar-btn{flex-shrink:0}\
}\
@media (max-width:480px){\
.content,.content-area,.analysis-body{padding-left:13px;padding-right:13px}\
}';

  var st = document.createElement('style');
  st.id = 'al-mobile-shell';
  st.textContent = css;
  document.head.appendChild(st);

  var topbar = document.querySelector('.topbar');
  var shell = document.querySelector('.shell');
  if (!topbar || !shell || !document.querySelector('.sidebar')) return;

  if (!shell.querySelector('.nav-scrim')) {
    var scrim = document.createElement('div');
    scrim.className = 'nav-scrim';
    scrim.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    shell.insertBefore(scrim, shell.firstChild);
  }

  if (!topbar.querySelector('.mob-burger')) {
    var burger = document.createElement('button');
    burger.className = 'mob-burger';
    burger.setAttribute('aria-label', 'Menu');
    burger.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
    burger.addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    topbar.insertBefore(burger, topbar.firstChild);
  }

  /* Pages with a back link keep it as the mobile identity — no logo needed there. */
  if (!topbar.querySelector('.topbar-brand') && !topbar.querySelector('.topbar-back')) {
    var brand = document.createElement('a');
    brand.className = 'topbar-brand';
    brand.href = 'Dashboard.html';
    brand.setAttribute('aria-label', 'Alendis');
    brand.innerHTML = '<img src="../assets/brand/logo-black.svg" alt="Alendis"/>';
    topbar.insertBefore(brand, topbar.querySelector('.mob-burger').nextSibling);
  }

  /* Close the drawer when a nav destination is picked. */
  document.querySelectorAll('.sidebar .nav-item, .sidebar a').forEach(function (el) {
    el.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  });
})();
