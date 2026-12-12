/* ============================================
   PC USTA - AI Chat Module (with offline fallback)
   ============================================ */

const AIChat = {
  messages: [],
  isTyping: false,

  // Offline knowledge base for common issues
  offlineResponses: {
    slow: {
      uz: `Kompyuter sekin ishlashi odatda quyidagi sabablarga bog'liq:

1. **Kam RAM** — Task Manager (Ctrl+Shift+Esc) da Memory yuklamasini tekshiring. 80%+ bo'lsa, RAM oshirish kerak.
2. **Ko'p startup dasturlari** — Settings → Apps → Startup dan keraksizlarini o'chiring.
3. **HDD disk** — SSD ga o'tish eng katta tezlik beradi.
4. **Virus/malware** — Windows Defender to'liq skanerini ishga tushiring.

**Xavfsizlik:** Registry ni o'zgartirish yoki tizim fayllarini o'chirishdan oldin ehtiyot bo'ling. Noto'g'ri amal tizimni buzishi mumkin.

Qo'shimcha ma'lumot kerakmi? RAM hajmi va disk turini ayting.`,
      ru: `Медленная работа компьютера обычно связана с:

1. **Мало RAM** — проверьте загрузку памяти в Диспетчере задач.
2. **Много программ в автозагрузке** — отключите ненужные в Параметры → Приложения → Автозагрузка.
3. **HDD вместо SSD** — переход на SSD даёт наибольший прирост.
4. **Вирусы** — запустите полное сканирование Windows Defender.

**Безопасность:** Не изменяйте реестр и не удаляйте системные файлы без необходимости.`,
      en: `Slow PC performance is usually caused by:

1. **Low RAM** — Check Memory usage in Task Manager (Ctrl+Shift+Esc).
2. **Too many startup apps** — Disable unnecessary ones in Settings → Apps → Startup.
3. **HDD instead of SSD** — Switching to SSD gives the biggest speed boost.
4. **Malware** — Run a full Windows Defender scan.

**Safety:** Do not modify the registry or delete system files unless you know what you're doing.`
    },
    overheat: {
      uz: `Qizib ketish muammosi:

1. Chang tozalash — kompyuterni o'chirib, siqilgan havo bilan tozalang.
2. Laptopni yumshoq sirtga qo'ymang — havo oqimi to'siladi.
3. Termal pastani 2-3 yilda bir yangilang.
4. Haroratni HWMonitor yoki Core Temp bilan kuzating (CPU 90°C+ xavfli).

**Ogohlantirish:** Korpusni ochish kafolatni bekor qilishi mumkin. Agar kafolat bor bo'lsa, servisga boring.`,
      ru: `Проблема перегрева:

1. Очистка от пыли сжатым воздухом.
2. Не ставьте ноутбук на мягкую поверхность.
3. Меняйте термопасту раз в 2–3 года.
4. Следите за температурой (CPU выше 90°C опасно).`,
      en: `Overheating issues:

1. Clean dust with compressed air (power off first).
2. Don't place laptop on soft surfaces.
3. Replace thermal paste every 2–3 years.
4. Monitor temps — CPU over 90°C is risky.`
    },
    internet: {
      uz: `Internet ishlamasa:

1. Router/modemni 30 soniya o'chirib yoqing.
2. Boshqa qurilmada internet ishlayaptimi? Agar yo'q — provayder muammosi.
3. CMD da: \`ipconfig /release\` keyin \`ipconfig /renew\`
4. Network reset: Settings → Network → Status → Network reset.
5. Tarmoq drayverini yangilang.

**Xavfli buyruqlar:** \`netsh\` buyruqlarini ehtiyotkorlik bilan ishlating.`,
      ru: `Если нет интернета:

1. Перезагрузите роутер (30 сек выкл).
2. Проверьте на других устройствах.
3. В CMD: ipconfig /release и ipconfig /renew
4. Сброс сети в параметрах Windows.`,
      en: `No internet:

1. Power cycle router for 30 seconds.
2. Check if other devices have internet.
3. In CMD: ipconfig /release then ipconfig /renew
4. Network reset in Windows Settings.`
    },
    bsod: {
      uz: `Blue Screen (BSOD) yechimi:

1. Xatolik kodini yozib qo'ying (masalan MEMORY_MANAGEMENT).
2. Safe Mode da yuklang.
3. Oxirgi drayverni Roll Back qiling.
4. Windows Memory Diagnostic ishga tushiring.
5. sfc /scannow (Administrator CMD).

**Muhim:** Diskni formatlash yoki Registry ni tozalashni avtomatik qilmang — avval zaxira nusxa oling.`,
      ru: `Решение BSOD:

1. Запишите код ошибки.
2. Загрузитесь в Safe Mode.
3. Откатите последний драйвер.
4. Запустите диагностику памяти Windows.
5. sfc /scannow от имени администратора.`,
      en: `BSOD fix:

1. Note the error code.
2. Boot into Safe Mode.
3. Roll back recent drivers.
4. Run Windows Memory Diagnostic.
5. sfc /scannow in admin CMD.`
    },
    default: {
      uz: `Muammongizni tushundim. Aniqroq yordam berish uchun quyidagilarni ayting:

• Qurilma turi (laptop/desktop)
• Windows versiyasi
• Muammo qachon boshlangan
• Xatolik xabari yoki kodi bormi?

Hozircha **Smart Diagnostika** bo'limidan foydalanishingiz mumkin — u savol-javob orqali aniq yechim beradi.

**Xavfsizlik eslatmasi:** Men hech qachon diskni formatlash, Registry ni o'zgartirish yoki antivirusni o'chirishni avtomatik tavsiya qilmayman. Bunday amallar uchun alohida ogohlantirish beraman.`,
      ru: `Я понял вашу проблему. Для более точной помощи укажите:

• Тип устройства
• Версию Windows
• Когда началась проблема
• Есть ли код ошибки?

Пока можете воспользоваться разделом **Умная диагностика**.

**Безопасность:** Я никогда не рекомендую автоматически форматировать диск или отключать защиту.`,
      en: `I understand your issue. For more precise help, please tell me:

• Device type (laptop/desktop)
• Windows version
• When the problem started
• Any error code?

You can also use the **Smart Diagnostics** section for guided troubleshooting.

**Safety:** I never automatically recommend formatting disks, editing the registry, or disabling antivirus.`
    }
  },

  detectTopic(text) {
    const t = text.toLowerCase();
    if (t.includes('sekin') || t.includes('slow') || t.includes('тормоз') || t.includes('медленно')) return 'slow';
    if (t.includes('qizi') || t.includes('overheat') || t.includes('перегрев') || t.includes('горяч')) return 'overheat';
    if (t.includes('internet') || t.includes('wifi') || t.includes('wi-fi') || t.includes('сеть') || t.includes('tarmoq')) return 'internet';
    if (t.includes('bsod') || t.includes('blue screen') || t.includes('синий экран') || t.includes('ko\'k ekran')) return 'bsod';
    return 'default';
  },

  getResponse(userText) {
    const topic = this.detectTopic(userText);
    const responses = this.offlineResponses[topic] || this.offlineResponses.default;
    return responses[Language.current] || responses.uz;
  },

  addMessage(role, text) {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    const div = document.createElement('div');
    div.className = `message ${role}`;
    if (role === 'ai') {
      div.innerHTML = `<div class="ai-label">AI USTA</div><div style="white-space:pre-wrap;">${this.escapeHtml(text)}</div>`;
    } else {
      div.textContent = text;
    }
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    this.messages.push({ role, text });
  },

  showTyping() {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = 'message ai';
    div.id = 'typing-indicator';
    div.innerHTML = `<div class="ai-label">AI USTA</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  },

  hideTyping() {
    document.getElementById('typing-indicator')?.remove();
  },

  escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code style="background:var(--bg-secondary);padding:2px 6px;border-radius:4px;font-size:0.9em;">$1</code>');
  },

  async send() {
    const input = document.getElementById('chat-input');
    const text = input?.value?.trim();
    if (!text || this.isTyping) return;

    this.addMessage('user', text);
    input.value = '';
    this.isTyping = true;
    this.showTyping();

    // Simulate thinking delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));

    this.hideTyping();
    const response = this.getResponse(text);
    this.addMessage('ai', response);
    this.isTyping = false;

    // Save to local history
    App.storage.set('ai_chat', this.messages.slice(-40));
  },

  newChat() {
    this.messages = [];
    const container = document.getElementById('chat-messages');
    if (container) {
      container.innerHTML = `
        <div class="message ai">
          <div class="ai-label">AI USTA</div>
          <div data-i18n="ai_welcome">${Language.t('ai_welcome')}</div>
        </div>
      `;
    }
    App.storage.remove('ai_chat');
  },

  init() {
    const input = document.getElementById('chat-input');
    if (!input) return;

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.send();
      }
    });

    // Auto-resize
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 140) + 'px';
    });

    // Restore history
    const saved = App.storage.get('ai_chat', []);
    if (saved.length) {
      const container = document.getElementById('chat-messages');
      container.innerHTML = '';
      saved.forEach(m => this.addMessage(m.role, m.text));
      this.messages = saved;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => AIChat.init());
window.AIChat = AIChat;
