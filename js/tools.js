/* ============================================
   PC USTA - PC Tools Module
   ============================================ */

const Tools = {
  list: [
    { id: 'resolution', name: 'tool_resolution', icon: 'monitor' },
    { id: 'ip', name: 'tool_ip', icon: 'globe' },
    { id: 'keyboard', name: 'tool_keyboard', icon: 'keyboard' },
    { id: 'mouse', name: 'tool_mouse', icon: 'mouse' },
    { id: 'cpu', name: 'tool_cpu', icon: 'cpu' },
    { id: 'ram', name: 'tool_ram', icon: 'memory' },
    { id: 'windows', name: 'tool_windows', icon: 'windows' },
    { id: 'storage', name: 'tool_storage', icon: 'harddrive' },
    { id: 'filesize', name: 'tool_filesize', icon: 'file' },
    { id: 'pixel', name: 'tool_pixel', icon: 'grid' },
    { id: 'health', name: 'tool_health', icon: 'check' },
  ],

  icons: {
    monitor: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    globe: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    keyboard: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M10 14h4M16 14h.01"/></svg>',
    mouse: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/></svg>',
    cpu: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    memory: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 19v-3M10 19v-3M14 19v-3M18 19v-3"/><rect x="2" y="4" width="20" height="12" rx="2"/></svg>',
    windows: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    harddrive: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/></svg>',
    file: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    grid: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>',
  },

  open(id) {
    const panel = document.getElementById('tool-panel');
    if (!panel) return;
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const renderers = {
      resolution: () => this.renderResolution(panel),
      ip: () => this.renderIP(panel),
      keyboard: () => this.renderKeyboard(panel),
      mouse: () => this.renderMouse(panel),
      cpu: () => this.renderCPU(panel),
      ram: () => this.renderRAM(panel),
      windows: () => this.renderWindows(panel),
      storage: () => this.renderStorage(panel),
      filesize: () => this.renderFileSize(panel),
      pixel: () => this.renderPixel(panel),
      health: () => this.renderHealth(panel),
    };

    (renderers[id] || (() => { panel.innerHTML = '<p>Tool not found</p>'; }))();
  },

  renderResolution(panel) {
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_resolution')}</h3>
      <div class="preview-grid" style="grid-template-columns:1fr 1fr;">
        <div class="preview-card"><div class="label">Screen</div><div class="value">${screen.width} × ${screen.height}</div></div>
        <div class="preview-card"><div class="label">Available</div><div class="value">${screen.availWidth} × ${screen.availHeight}</div></div>
        <div class="preview-card"><div class="label">Color Depth</div><div class="value">${screen.colorDepth} bit</div></div>
        <div class="preview-card"><div class="label">Pixel Ratio</div><div class="value">${window.devicePixelRatio}x</div></div>
      </div>
      <p class="text-secondary mt-2" style="font-size:0.9rem;">Bu ma'lumotlar brauzer Web API orqali olingan.</p>
    `;
  },

  async renderIP(panel) {
    panel.innerHTML = `<h3 class="mb-2">${Language.t('tool_ip')}</h3><div class="spinner" style="margin:2rem auto;"></div>`;
    try {
      const res = await fetch('https://api.ipify.org?format=json');
      const data = await res.json();
      panel.innerHTML = `
        <h3 class="mb-2">${Language.t('tool_ip')}</h3>
        <div class="preview-card" style="text-align:center;padding:2rem;">
          <div class="label">Public IP</div>
          <div class="value" style="font-size:2rem;color:var(--accent);">${data.ip}</div>
        </div>
        <p class="text-secondary mt-2" style="font-size:0.85rem;">IP manzil tashqi API orqali aniqlandi.</p>
      `;
    } catch {
      panel.innerHTML = `<h3>${Language.t('tool_ip')}</h3><p class="text-secondary">IP aniqlab bo'lmadi. Internet aloqasini tekshiring.</p>`;
    }
  },

  renderKeyboard(panel) {
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_keyboard')}</h3>
      <p class="text-secondary mb-2">Har qanday tugmani bosing — u pastda ko'rinadi.</p>
      <div id="key-display" style="min-height:80px;background:var(--bg-secondary);border-radius:12px;padding:1.5rem;text-align:center;font-size:1.5rem;font-weight:700;border:1px solid var(--border);">
        Tugmani bosing...
      </div>
      <div id="key-log" style="margin-top:1rem;max-height:150px;overflow-y:auto;font-size:0.85rem;color:var(--text-muted);"></div>
    `;
    const display = document.getElementById('key-display');
    const log = document.getElementById('key-log');
    const handler = (e) => {
      e.preventDefault();
      display.textContent = e.key === ' ' ? 'Space' : e.key;
      display.style.color = 'var(--accent)';
      log.innerHTML = `<div>${new Date().toLocaleTimeString()} — key: <strong>${e.key}</strong> | code: ${e.code}</div>` + log.innerHTML;
    };
    window.addEventListener('keydown', handler);
    panel.dataset.cleanup = 'keyboard';
    // Store for cleanup
    this._keyHandler = handler;
  },

  renderMouse(panel) {
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_mouse')}</h3>
      <div id="mouse-area" style="height:250px;background:var(--bg-secondary);border-radius:12px;border:2px dashed var(--border);position:relative;overflow:hidden;cursor:crosshair;">
        <div id="mouse-dot" style="width:16px;height:16px;background:var(--accent);border-radius:50%;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 20px var(--accent-glow);"></div>
      </div>
      <div class="preview-grid mt-2" style="grid-template-columns:1fr 1fr 1fr;">
        <div class="preview-card"><div class="label">X</div><div class="value" id="mx">0</div></div>
        <div class="preview-card"><div class="label">Y</div><div class="value" id="my">0</div></div>
        <div class="preview-card"><div class="label">Clicks</div><div class="value" id="mc">0</div></div>
      </div>
    `;
    const area = document.getElementById('mouse-area');
    const dot = document.getElementById('mouse-dot');
    let clicks = 0;
    area.addEventListener('mousemove', (e) => {
      const rect = area.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      dot.style.left = x + 'px';
      dot.style.top = y + 'px';
      document.getElementById('mx').textContent = Math.round(x);
      document.getElementById('my').textContent = Math.round(y);
    });
    area.addEventListener('click', () => {
      clicks++;
      document.getElementById('mc').textContent = clicks;
    });
  },

  renderCPU(panel) {
    const cores = navigator.hardwareConcurrency || 'N/A';
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_cpu')}</h3>
      <div class="preview-card" style="text-align:center;padding:2rem;">
        <div class="label">Logical CPU Cores</div>
        <div class="value" style="font-size:2.5rem;color:var(--accent);">${cores}</div>
      </div>
      <p class="text-secondary mt-2" style="font-size:0.85rem;">Brauzer faqat mantiqiy yadrolar sonini ko'rsatadi. Aniq model uchun Task Manager yoki CPU-Z ishlating.</p>
    `;
  },

  renderRAM(panel) {
    const mem = navigator.deviceMemory;
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_ram')}</h3>
      <div class="preview-card" style="text-align:center;padding:2rem;">
        <div class="label">Approximate Device Memory</div>
        <div class="value" style="font-size:2.5rem;color:var(--accent);">${mem ? mem + ' GB' : 'N/A'}</div>
      </div>
      <p class="text-secondary mt-2" style="font-size:0.85rem;">Bu taxminiy qiymat (Chrome/Edge). Aniq RAM uchun Task Manager dan foydalaning.</p>
    `;
  },

  renderWindows(panel) {
    const ua = navigator.userAgent;
    let os = 'Unknown';
    if (ua.includes('Windows NT 10')) os = 'Windows 10 / 11';
    else if (ua.includes('Windows NT 6.3')) os = 'Windows 8.1';
    else if (ua.includes('Windows NT 6.1')) os = 'Windows 7';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'Linux';
    else if (ua.includes('Android')) os = 'Android';

    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_windows')}</h3>
      <div class="preview-card"><div class="label">Detected OS</div><div class="value">${os}</div></div>
      <div class="preview-card mt-1"><div class="label">User Agent</div><div style="font-size:0.8rem;word-break:break-all;color:var(--text-secondary);">${ua}</div></div>
      <p class="text-secondary mt-2" style="font-size:0.85rem;">Aniq Windows versiyasi uchun: Win+R → winver</p>
    `;
  },

  renderStorage(panel) {
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_storage')}</h3>
      <div class="form-group">
        <label class="form-label">Qiymat</label>
        <input type="number" class="form-input" id="stor-val" value="1" min="0">
      </div>
      <div class="form-group">
        <label class="form-label">Dan</label>
        <select class="form-select" id="stor-from">
          <option value="1">Bytes</option>
          <option value="1024">KB</option>
          <option value="1048576" selected>MB</option>
          <option value="1073741824">GB</option>
          <option value="1099511627776">TB</option>
        </select>
      </div>
      <button class="btn btn-primary" onclick="Tools.convertStorage()">Convert</button>
      <div id="stor-result" class="mt-3"></div>
    `;
  },

  convertStorage() {
    const val = parseFloat(document.getElementById('stor-val').value) || 0;
    const from = parseFloat(document.getElementById('stor-from').value);
    const bytes = val * from;
    const units = [
      { n: 'Bytes', d: 1 },
      { n: 'KB', d: 1024 },
      { n: 'MB', d: 1048576 },
      { n: 'GB', d: 1073741824 },
      { n: 'TB', d: 1099511627776 },
    ];
    document.getElementById('stor-result').innerHTML = units.map(u =>
      `<div class="preview-card mb-1"><div class="label">${u.n}</div><div class="value">${(bytes / u.d).toFixed(4)}</div></div>`
    ).join('');
  },

  renderFileSize(panel) {
    this.renderStorage(panel); // same converter
  },

  renderPixel(panel) {
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_pixel')}</h3>
      <p class="text-secondary mb-2">Rangni tanlang — o'lik pixel (qora/yoniq) ni topish uchun butun ekranni to'ldiradi. ESC bilan chiqing.</p>
      <div class="flex gap-2" style="flex-wrap:wrap;">
        ${['#000000','#FFFFFF','#FF0000','#00FF00','#0000FF','#FFFF00','#FF00FF','#00FFFF'].map(c =>
          `<button class="btn" style="background:${c};width:48px;height:48px;border:2px solid var(--border);border-radius:8px;" onclick="Tools.fullscreenColor('${c}')"></button>`
        ).join('')}
      </div>
    `;
  },

  fullscreenColor(color) {
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;inset:0;background:${color};z-index:9999;cursor:pointer;`;
    el.onclick = () => el.remove();
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { el.remove(); document.removeEventListener('keydown', esc); }
    });
    document.body.appendChild(el);
  },

  renderHealth(panel) {
    const checks = [
      { t: 'Windows Update tekshirildi', tip: 'Settings → Windows Update' },
      { t: 'Antivirus yangilangan', tip: 'Windows Security' },
      { t: 'Disk tozalash bajarildi', tip: 'Disk Cleanup' },
      { t: 'Startup dasturlari kamaytirildi', tip: 'Task Manager → Startup' },
      { t: 'Drayverlar yangilangan', tip: 'Device Manager' },
      { t: 'Backup sozlangan', tip: 'File History / OneDrive' },
      { t: 'Temp fayllar tozalangan', tip: '%temp% papkasini tozalash' },
      { t: 'Harorat normal', tip: 'HWMonitor bilan tekshirish' },
    ];
    panel.innerHTML = `
      <h3 class="mb-2">${Language.t('tool_health')}</h3>
      <p class="text-secondary mb-2">Belgilang — PC sog'ligini kuzating:</p>
      ${checks.map((c, i) => `
        <label style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem;background:var(--bg-secondary);border-radius:10px;margin-bottom:0.5rem;cursor:pointer;border:1px solid var(--border);">
          <input type="checkbox" style="width:18px;height:18px;accent-color:var(--accent);">
          <div>
            <div style="font-weight:500;">${c.t}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">${c.tip}</div>
          </div>
        </label>
      `).join('')}
    `;
  },

  renderList() {
    const container = document.getElementById('tools-list');
    if (!container) return;
    container.innerHTML = this.list.map(t => `
      <div class="card tool-card hover-lift" onclick="Tools.open('${t.id}')" id="${t.id}">
        <div class="icon">${this.icons[t.icon] || this.icons.monitor}</div>
        <h4 data-i18n="${t.name}">${Language.t(t.name)}</h4>
      </div>
    `).join('');
  },

  init() {
    this.renderList();
    // Deep link
    const hash = location.hash.slice(1);
    if (hash && this.list.find(t => t.id === hash)) {
      setTimeout(() => this.open(hash), 300);
    }
  }
};

document.addEventListener('DOMContentLoaded', () => Tools.init());
window.Tools = Tools;
