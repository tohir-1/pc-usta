/* ============================================
   PC USTA - Auth Module (LocalStorage demo + Firebase-ready)
   ============================================ */

const Auth = {
  currentUser: null,

  init() {
    this.currentUser = App.storage.get('user', null);
    this.updateUI();
  },

  register(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name')?.value?.trim();
    const email = document.getElementById('reg-email')?.value?.trim().toLowerCase();
    const pass = document.getElementById('reg-password')?.value;
    const pass2 = document.getElementById('reg-password2')?.value;

    if (!name || !email || !pass) {
      App.toast('Barcha maydonlarni to\'ldiring', 'error');
      return false;
    }
    if (pass !== pass2) {
      App.toast('Parollar mos kelmaydi', 'error');
      return false;
    }
    if (pass.length < 6) {
      App.toast('Parol kamida 6 belgi bo\'lishi kerak', 'error');
      return false;
    }

    // Local demo users
    const users = App.storage.get('users', []);
    if (users.find(u => u.email === email)) {
      App.toast('Bu email allaqachon ro\'yxatdan o\'tgan', 'error');
      return false;
    }

    const user = {
      id: Date.now().toString(),
      name,
      email,
      password: btoa(pass), // simple encoding for demo only — NOT secure
      role: 'user',
      createdAt: new Date().toISOString(),
      lang: Language.current,
      theme: localStorage.getItem('pcusta_theme') || 'dark'
    };

    users.push(user);
    App.storage.set('users', users);

    // Auto login
    const { password, ...safeUser } = user;
    App.storage.set('user', safeUser);
    this.currentUser = safeUser;
    App.toast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!', 'success');
    setTimeout(() => location.href = 'index.html', 800);
    return false;
  },

  login(e) {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value?.trim().toLowerCase();
    const pass = document.getElementById('login-password')?.value;

    if (!email || !pass) {
      App.toast('Email va parolni kiriting', 'error');
      return false;
    }

    const users = App.storage.get('users', []);
    const user = users.find(u => u.email === email && u.password === btoa(pass));

    if (!user) {
      App.toast('Email yoki parol noto\'g\'ri', 'error');
      return false;
    }

    const { password, ...safeUser } = user;
    App.storage.set('user', safeUser);
    this.currentUser = safeUser;
    App.toast('Xush kelibsiz, ' + user.name + '!', 'success');
    setTimeout(() => location.href = 'index.html', 800);
    return false;
  },

  logout() {
    App.storage.remove('user');
    this.currentUser = null;
    App.toast('Chiqdingiz', 'info');
    location.href = 'index.html';
  },

  isLoggedIn() {
    return !!this.currentUser;
  },

  isAdmin() {
    return this.currentUser?.role === 'admin';
  },

  updateUI() {
    // Can be extended to show profile button instead of login
  }
};

document.addEventListener('DOMContentLoaded', () => Auth.init());
window.Auth = Auth;
