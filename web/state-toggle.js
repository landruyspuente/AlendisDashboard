/* Alendis demo state toggle — New user / Returning user.
   Reuses the page's own applyUserState(); URL ?state= wins over the stored pick.
   DEMO ARTIFACT: remove this file + its <script> tag to ship. */
(function () {
  var KEY = 'alendis-state';
  var VALID = { 'new': 1, 'returning': 1 };

  function stored() {
    try { var v = localStorage.getItem(KEY); return VALID[v] ? v : null; } catch (e) { return null; }
  }
  function fromUrl() {
    var v = new URLSearchParams(location.search).get('state');
    return VALID[v] ? v : (v === 'first' ? 'new' : null);
  }

  var css = '\
#al-state-toggle{position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:8px;padding:6px 7px 6px 10px;border-radius:9999px;background:#1F1F1F;border:1px solid rgba(255,255,255,0.12);box-shadow:0 8px 24px rgba(0,0,0,0.28);font-family:var(--font-sans,Inter,sans-serif)}\
#al-state-toggle .ast-demo{font:700 8.5px/1 var(--font-sans,Inter,sans-serif);letter-spacing:1.1px;color:rgba(255,255,255,0.42);border:1px solid rgba(255,255,255,0.18);border-radius:4px;padding:3px 4px}\
#al-state-toggle .ast-seg{display:flex;gap:2px;padding:2px;border-radius:9999px;background:rgba(255,255,255,0.07)}\
#al-state-toggle .ast-btn{flex:0 0 auto;border:0;cursor:pointer;background:transparent;color:rgba(255,255,255,0.5);font:600 10.5px/1 var(--font-sans,Inter,sans-serif);padding:6px 10px;border-radius:9999px;transition:background 120ms,color 120ms}\
#al-state-toggle .ast-btn:hover{color:#fff}\
#al-state-toggle[data-state="new"] .ast-btn[data-v="new"]{background:#fff;color:#111}\
#al-state-toggle[data-state="returning"] .ast-btn[data-v="returning"]{background:#9A5735;color:#fff}\
@media (max-width:768px){#al-state-toggle{right:12px;bottom:12px}}\
@media print{#al-state-toggle{display:none}}';

  function apply(state, pushUrl) {
    try { localStorage.setItem(KEY, state); } catch (e) {}
    var el = document.getElementById('al-state-toggle');
    if (el) el.setAttribute('data-state', state);
    if (typeof window.applyUserState === 'function') window.applyUserState(state);
    if (pushUrl) {
      try {
        var u = new URL(location.href);
        u.searchParams.set('state', state);
        history.replaceState(null, '', u);
      } catch (e) {}
    }
  }

  function mount() {
    if (typeof window.applyUserState !== 'function') return;

    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var el = document.createElement('div');
    el.id = 'al-state-toggle';
    el.innerHTML = '<span class="ast-demo">DEMO</span>'
      + '<span class="ast-seg"><button class="ast-btn" data-v="new">New user</button>'
      + '<button class="ast-btn" data-v="returning">Returning</button></span>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.ast-btn');
      if (b) apply(b.dataset.v, true);
    });
    document.body.appendChild(el);

    /* URL wins, then the last pick, then New. */
    apply(fromUrl() || stored() || 'new', false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
