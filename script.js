// ============ APPS DEFINITION ============
const APPS = {
  about: { name: 'Про Сімбу', icon: '🐱', desktop: true, mobile: true },
  calc: { name: 'Калькулятор', icon: '🧮', desktop: true, mobile: true },
  notes: { name: 'Нотатки', icon: '📝', desktop: true, mobile: true },
  settings: { name: 'Налаштування', icon: '⚙️', desktop: true, mobile: true },
  weather: { name: 'Погода', icon: '🌤️', desktop: true, mobile: true },
  files: { name: 'Файли', icon: '📁', desktop: true, mobile: true },
  browser: { name: 'Браузер', icon: '🌐', desktop: true, mobile: true },
  gallery: { name: 'Галерея', icon: '🖼️', desktop: true, mobile: true },
  music: { name: 'Музика', icon: '🎵', desktop: true, mobile: true },
  camera: { name: 'Камера', icon: '📷', desktop: false, mobile: true },
  phone: { name: 'Телефон', icon: '📞', desktop: false, mobile: true },
  messages: { name: 'Повідомлення', icon: '💬', desktop: false, mobile: true },
  clock: { name: 'Годинник', icon: '⏰', desktop: true, mobile: true },
  store: { name: 'Meow Store', icon: '🛍️', desktop: true, mobile: true },
  gameMouse: { name: 'Полювання', icon: '🐭', desktop: true, mobile: true },
  gameYarn: { name: 'Клубочки', icon: '🧶', desktop: true, mobile: true },
  gameReflex: { name: 'Рефлекс', icon: '⚡', desktop: true, mobile: true },
};

// ============ STATE ============
let openWindows = {};
let zCounter = 10;
let activeWindow = null;
let currentMobileApp = null;

// ============ BOOT ============
// Faster boot: hide as soon as DOM is ready, max 1.2s
const bootEl = document.getElementById('boot');
const hideBoot = () => bootEl.classList.add('hidden');
const bootTimer = setTimeout(hideBoot, 1200);
if (document.readyState === 'complete') {
  clearTimeout(bootTimer);
  hideBoot();
} else {
  window.addEventListener('load', () => {
    clearTimeout(bootTimer);
    hideBoot();
  });
}

// ============ LOCK ============
function updateLockTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  document.getElementById('lockTime').textContent = `${h}:${m}`;
  const days = ['неділя','понеділок','вівторок','середа','четвер','п\'ятниця','субота'];
  const months = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
  document.getElementById('lockDate').textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
}
updateLockTime();
setInterval(updateLockTime, 1000);

document.getElementById('lock').addEventListener('click', () => {
  document.getElementById('lock').classList.add('hidden');
});

// ============ CLOCK UPDATE ============
function updateClocks() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const timeStr = `${h}:${m}`;
  const dateStr = `${String(now.getDate()).padStart(2,'0')}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getFullYear()}`;
  document.getElementById('tbTime').textContent = timeStr;
  document.getElementById('tbDate').textContent = dateStr;
  document.getElementById('mStatusTime').textContent = timeStr;
  document.getElementById('mTime').textContent = timeStr;
  const hour = now.getHours();
  let greet = 'Доброї ночі';
  if (hour >= 5 && hour < 12) greet = 'Доброго ранку';
  else if (hour >= 12 && hour < 18) greet = 'Доброго дня';
  else if (hour >= 18 && hour < 23) greet = 'Доброго вечора';
  document.getElementById('mGreeting').textContent = `${greet}, Сімба! 🐾`;
}
updateClocks();
setInterval(updateClocks, 1000);

// ============ RENDER APPS ============
function renderDesktopIcons() {
  const container = document.getElementById('desktopIcons');
  container.innerHTML = '';
  ['about','files','browser','notes','calc','weather','gallery','store','gameMouse','gameYarn','gameReflex'].forEach(id => {
    const app = APPS[id];
    const el = document.createElement('div');
    el.className = 'desktop-icon';
    el.innerHTML = `<div class="ico">${app.icon}</div><div class="lbl">${app.name}</div>`;
    el.addEventListener('dblclick', () => openApp(id));
    el.addEventListener('click', (e) => {
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      el.classList.add('selected');
      e.stopPropagation();
    });
    container.appendChild(el);
  });
}

function renderStartMenu() {
  const container = document.getElementById('startApps');
  container.innerHTML = '';
  Object.keys(APPS).filter(k => APPS[k].desktop).forEach(id => {
    const app = APPS[id];
    const el = document.createElement('div');
    el.className = 'start-app';
    el.dataset.name = app.name.toLowerCase();
    el.innerHTML = `<div class="sa-ico">${app.icon}</div><div class="sa-lbl">${app.name}</div>`;
    el.addEventListener('click', () => {
      openApp(id);
      document.getElementById('startMenu').classList.remove('open');
    });
    container.appendChild(el);
  });
}

function renderMobileApps() {
  const container = document.getElementById('mobileApps');
  const dock = document.getElementById('dock');
  container.innerHTML = '';
  dock.innerHTML = '';
  const dockApps = ['phone','messages','browser','camera'];
  const mainApps = Object.keys(APPS).filter(k => APPS[k].mobile && !dockApps.includes(k));
  mainApps.forEach(id => {
    const app = APPS[id];
    const el = document.createElement('div');
    el.className = 'mobile-app';
    el.innerHTML = `<div class="ma-ico">${app.icon}</div><div class="ma-lbl">${app.name}</div>`;
    el.addEventListener('click', () => openMobileApp(id));
    container.appendChild(el);
  });
  dockApps.forEach(id => {
    const app = APPS[id];
    const el = document.createElement('div');
    el.className = 'mobile-app';
    el.innerHTML = `<div class="ma-ico">${app.icon}</div>`;
    el.addEventListener('click', () => openMobileApp(id));
    dock.appendChild(el);
  });
}

renderDesktopIcons();
renderStartMenu();
renderMobileApps();

// ============ START MENU ============
document.getElementById('startBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  document.getElementById('startMenu').classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#startMenu') && !e.target.closest('#startBtn')) {
    document.getElementById('startMenu').classList.remove('open');
  }
  if (!e.target.closest('.desktop-icon')) {
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
  }
});
document.getElementById('startSearch').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#startApps .start-app').forEach(el => {
    el.style.display = el.dataset.name.includes(q) ? '' : 'none';
  });
});
document.getElementById('powerBtn').addEventListener('click', () => {
  if (confirm('Вимкнути SimbaOS?')) {
    document.body.style.background = '#000';
    document.getElementById('os').style.display = 'none';
    setTimeout(() => {
      document.body.innerHTML = '<div style="position:fixed;inset:0;background:#000;display:flex;align-items:center;justify-content:center;color:#555;font-family:sans-serif;text-align:center;padding:20px;">Симба каже: На добраніч! 🐱💤<br><br><small style="color:#333">Натисніть F5 для перезавантаження</small></div>';
    }, 300);
  }
});

// ============ APP CONTENT ============
function getAppContent(id) {
  switch(id) {
    case 'about': return `
      <div class="app-about">
        <div class="about-avatar">🐱</div>
        <div class="about-name">Сімба</div>
        <div class="about-tag">Маскот SimbaOS • Рижий кіт-король</div>
        <div class="about-card">
          <h4>👋 Привіт!</h4>
          <p>Я — Сімба, рижий пухнастий маскот операційної системи SimbaOS. Моя місія — робити ваш день яскравішим, як моє руде хутро!</p>
        </div>
        <div class="about-card">
          <h4>🦁 Про SimbaOS</h4>
          <p>SimbaOS — це сучасна операційна система, яка автоматично адаптується до вашого пристрою. На комп'ютері вона працює як класичний десктоп з вікнами, а на телефоні — як зручний мобільний інтерфейс.</p>
        </div>
        <div class="about-card">
          <h4>✨ Фішки</h4>
          <p>• Автоматична адаптація під екран<br>• Вбудований калькулятор<br>• Нотатки з збереженням<br>• Погода, галерея, файли<br>• Міні-ігри: Полювання, Клубочки, Рефлекс<br>• І, звісно, багато муркотіння 🐾</p>
        </div>
        <div class="about-card">
          <h4>📊 Версія</h4>
          <p>SimbaOS v2.0 "Meow Edition"<br>Збірка: 2026.12.05<br>Ядро: Purrrnel 6.1</p>
        </div>
      </div>`;
    case 'calc': return `
      <div class="app-calc">
        <div class="calc-display" id="calcDisplay">0</div>
        <div class="calc-grid">
          <button class="calc-btn op" data-v="C">C</button>
          <button class="calc-btn op" data-v="⌫">⌫</button>
          <button class="calc-btn op" data-v="%">%</button>
          <button class="calc-btn op" data-v="/">÷</button>
          <button class="calc-btn" data-v="7">7</button>
          <button class="calc-btn" data-v="8">8</button>
          <button class="calc-btn" data-v="9">9</button>
          <button class="calc-btn op" data-v="*">×</button>
          <button class="calc-btn" data-v="4">4</button>
          <button class="calc-btn" data-v="5">5</button>
          <button class="calc-btn" data-v="6">6</button>
          <button class="calc-btn op" data-v="-">−</button>
          <button class="calc-btn" data-v="1">1</button>
          <button class="calc-btn" data-v="2">2</button>
          <button class="calc-btn" data-v="3">3</button>
          <button class="calc-btn op" data-v="+">+</button>
          <button class="calc-btn" data-v="±">±</button>
          <button class="calc-btn" data-v="0">0</button>
          <button class="calc-btn" data-v=".">.</button>
          <button class="calc-btn eq" data-v="=">=</button>
        </div>
      </div>`;
    case 'notes':
      const notes = JSON.parse(localStorage.getItem('simba_notes') || '[]');
      return `
        <div class="app-notes">
          <div class="notes-list" id="notesList">
            ${notes.length === 0 ? '<div style="text-align:center;opacity:0.5;padding:40px;">Немає нотаток 📝<br><small>Створіть першу!</small></div>' :
              notes.map((n,i) => `<div class="note-item" data-i="${i}"><div class="note-title">${escapeHtml(n.title || 'Без назви')}</div><div class="note-preview">${escapeHtml(n.text.substring(0,60))}</div></div>`).join('')}
          </div>
          <input type="text" class="note-editor title-ed" id="noteTitle" placeholder="Назва нотатки...">
          <textarea class="note-editor text-ed" id="noteText" placeholder="Текст нотатки..."></textarea>
          <div class="note-actions">
            <button class="btn" id="noteSave">💾 Зберегти</button>
            <button class="btn secondary" id="noteNew">➕ Нова</button>
            <button class="btn secondary" id="noteDel">🗑️ Видалити</button>
          </div>
        </div>`;
    case 'settings': return `
      <div class="app-settings">
        <div class="settings-group">
          <h3>Сімба</h3>
          <div class="setting-item">
            <div class="si-ico">🐱</div>
            <div class="si-label">Обліковий запис Сімби</div>
            <div style="opacity:0.5;font-size:12px;">simba@meow.os</div>
          </div>
        </div>
        <div class="settings-group">
          <h3>Система</h3>
          <div class="setting-item">
            <div class="si-ico">🔔</div>
            <div class="si-label">Сповіщення</div>
            <div class="toggle on" data-toggle="notif"></div>
          </div>
          <div class="setting-item">
            <div class="si-ico">🌙</div>
            <div class="si-label">Нічний режим</div>
            <div class="toggle" data-toggle="night"></div>
          </div>
          <div class="setting-item">
            <div class="si-ico">🔊</div>
            <div class="si-label">Звуки муркотіння</div>
            <div class="toggle on" data-toggle="purr"></div>
          </div>
          <div class="setting-item">
            <div class="si-ico">🎨</div>
            <div class="si-label">Тема оформлення</div>
            <div style="opacity:0.5;font-size:12px;">Руда 🧡</div>
          </div>
        </div>
        <div class="settings-group">
          <h3>Про систему</h3>
          <div class="setting-item">
            <div class="si-ico">ℹ️</div>
            <div class="si-label">SimbaOS v2.0 Meow Edition</div>
          </div>
          <div class="setting-item">
            <div class="si-ico">🔄</div>
            <div class="si-label">Оновлення системи</div>
            <div style="opacity:0.5;font-size:12px;">Актуально ✓</div>
          </div>
        </div>
      </div>`;
    case 'weather': return `
      <div class="app-weather">
        <div class="weather-main">
          <div style="font-size:60px;">🌤️</div>
          <div class="weather-temp">+18°</div>
          <div class="weather-cond">Сонячно з хмарками</div>
          <div class="weather-loc">📍 Котяче Місто, Сімбаленд</div>
        </div>
        <h3 style="margin-bottom:10px;font-size:14px;opacity:0.7;">Прогноз на тиждень</h3>
        <div class="weather-forecast">
          <div class="forecast-day"><div class="fd-day">Сьогодні</div><div class="fd-ico">🌤️</div><div class="fd-temp">+18°</div></div>
          <div class="forecast-day"><div class="fd-day">Нед</div><div class="fd-ico">☀️</div><div class="fd-temp">+22°</div></div>
          <div class="forecast-day"><div class="fd-day">Пон</div><div class="fd-ico">🌧️</div><div class="fd-temp">+14°</div></div>
          <div class="forecast-day"><div class="fd-day">Вів</div><div class="fd-ico">⛅</div><div class="fd-temp">+16°</div></div>
        </div>
        <div style="margin-top:20px;padding:16px;background:rgba(255,140,60,0.15);border-radius:12px;">
          <div style="font-size:13px;opacity:0.7;margin-bottom:6px;">🐾 Порада від Сімби</div>
          <div style="font-size:14px;">Чудова погода для того, щоб подрімати на сонечку! 😸</div>
        </div>
      </div>`;
    case 'files': return `
      <div class="app-files">
        <div class="files-path">📁 /home/simba/</div>
        <div class="files-grid">
          <div class="file-item"><div class="fi-ico">📁</div><div class="fi-name">Документи</div></div>
          <div class="file-item"><div class="fi-ico">📁</div><div class="fi-name">Зображення</div></div>
          <div class="file-item"><div class="fi-ico">📁</div><div class="fi-name">Музика</div></div>
          <div class="file-item"><div class="fi-ico">📁</div><div class="fi-name">Відео</div></div>
          <div class="file-item"><div class="fi-ico">📁</div><div class="fi-name">Завантаження</div></div>
          <div class="file-item"><div class="fi-ico">📄</div><div class="fi-name">readme.txt</div></div>
          <div class="file-item"><div class="fi-ico">🐱</div><div class="fi-name">simba.jpg</div></div>
          <div class="file-item"><div class="fi-ico">🎵</div><div class="fi-name">purr.mp3</div></div>
          <div class="file-item"><div class="fi-ico">📊</div><div class="fi-name">mice_count.xlsx</div></div>
        </div>
      </div>`;
    case 'browser': return `
      <div class="app-browser">
        <div class="browser-bar">
          <input type="text" class="browser-url" value="https://simba.os/meow">
        </div>
        <div class="browser-content">
          <h2>🐱 Ласкаво просимо на Simba.OS!</h2>
          <p>Це офіційний веб-портал Сімби — вашого улюбленого маскота SimbaOS.</p>
          <p><strong>Новини:</strong></p>
          <p>🎉 <strong>SimbaOS 2.0 Meow Edition</strong> вже доступна! Нова версія отримала покращений інтерфейс, нові додатки та ще більше муркотіння.</p>
          <p>🐾 Сімба радий бачити вас тут. Не забудьте погодувати котика віртуальними ласощами!</p>
          <p style="margin-top:20px;padding:16px;background:#fff5eb;border-radius:8px;border-left:4px solid #ff7043;">
            <em>"Кожен день — це новий день для пригод, сну та смачної їжі!" — Сімба 🦁</em>
          </p>
        </div>
      </div>`;
    case 'gallery':
      const colors = ['#ff7043','#ffb347','#d95a1e','#ff9a56','#c94a1a','#e87a2f','#ff8a3d','#b85a1a'];
      const emojis = ['🐱','🐾','🦁','🐟','🧶','🎀','🌅','🐭'];
      return `<div class="app-gallery"><div class="gallery-grid">` +
        Array.from({length: 12}).map((_,i) =>
          `<div class="gallery-item" style="background:linear-gradient(135deg, ${colors[i%colors.length]}, ${colors[(i+3)%colors.length]});">${emojis[i%emojis.length]}</div>`
        ).join('') + `</div></div>`;
    case 'music': return `
      <div style="padding:20px;">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="width:180px;height:180px;margin:0 auto;border-radius:16px;background:linear-gradient(135deg,#ff7043,#ffb347);display:flex;align-items:center;justify-content:center;font-size:80px;box-shadow:0 10px 40px rgba(255,112,67,0.4);">🎵</div>
          <div style="font-size:20px;font-weight:600;margin-top:16px;">Purr-fect Melody</div>
          <div style="opacity:0.6;font-size:13px;">Сімба & The Lions</div>
        </div>
        <div style="background:rgba(255,255,255,0.05);padding:12px;border-radius:8px;margin-bottom:12px;">
          <div style="height:4px;background:rgba(255,255,255,0.1);border-radius:2px;position:relative;">
            <div style="position:absolute;top:0;left:0;bottom:0;width:35%;background:#ff7043;border-radius:2px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11px;opacity:0.6;">
            <span>1:23</span><span>3:45</span>
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:20px;font-size:28px;">
          <span style="cursor:pointer;opacity:0.7;">⏮️</span>
          <span style="cursor:pointer;width:56px;height:56px;border-radius:50%;background:#ff7043;display:flex;align-items:center;justify-content:center;font-size:24px;">▶️</span>
          <span style="cursor:pointer;opacity:0.7;">⏭️</span>
        </div>
        <div style="margin-top:24px;">
          <h3 style="font-size:14px;opacity:0.7;margin-bottom:10px;">Плейлист</h3>
          <div style="background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;margin-bottom:6px;display:flex;gap:10px;align-items:center;">
            <span>🎵</span><div style="flex:1;"><div style="font-size:13px;">Meow Mix Classic</div><div style="font-size:11px;opacity:0.6;">3:20</div></div>
          </div>
          <div style="background:rgba(255,140,60,0.2);padding:10px;border-radius:8px;margin-bottom:6px;display:flex;gap:10px;align-items:center;">
            <span>🎵</span><div style="flex:1;"><div style="font-size:13px;">Purr-fect Melody</div><div style="font-size:11px;opacity:0.6;">3:45</div></div><span style="color:#ffb347;">♪</span>
          </div>
          <div style="background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;margin-bottom:6px;display:flex;gap:10px;align-items:center;">
            <span>🎵</span><div style="flex:1;"><div style="font-size:13px;">Cat Nap Lullaby</div><div style="font-size:11px;opacity:0.6;">4:12</div></div>
          </div>
        </div>
      </div>`;
    case 'camera': return `
      <div style="padding:20px;text-align:center;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <div style="width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#2a1a0a,#000);display:flex;align-items:center;justify-content:center;font-size:80px;margin-bottom:20px;">📷</div>
        <div style="font-size:18px;font-weight:600;margin-bottom:8px;">Камера Сімби</div>
        <div style="opacity:0.6;font-size:13px;margin-bottom:20px;">Готово ловити мишей на фото 🐭</div>
        <button class="btn" style="padding:12px 32px;font-size:14px;">📸 Зробити знімок</button>
      </div>`;
    case 'phone': return `
      <div style="padding:16px;">
        <input type="text" placeholder="Введіть номер..." style="width:100%;padding:14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:#fff;font-size:18px;text-align:center;margin-bottom:16px;outline:none;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;">
          ${['1','2','3','4','5','6','7','8','9','*','0','#'].map(n =>
            `<div style="aspect-ratio:1;background:rgba(255,255,255,0.08);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer;">${n}</div>`
          ).join('')}
        </div>
        <div style="display:flex;justify-content:center;gap:20px;">
          <div style="width:60px;height:60px;border-radius:50%;background:#4caf50;display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer;">📞</div>
        </div>
      </div>`;
    case 'messages': return `
      <div style="padding:16px;">
        <div style="padding:12px;background:rgba(255,255,255,0.05);border-radius:10px;margin-bottom:8px;display:flex;gap:12px;align-items:center;">
          <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#ffb347,#ff7043);display:flex;align-items:center;justify-content:center;">🐱</div>
          <div style="flex:1;"><div style="font-weight:600;font-size:14px;">Мама-Киця</div><div style="font-size:12px;opacity:0.6;">Пообідай, любий! 🐟</div></div>
          <div style="font-size:11px;opacity:0.5;">12:30</div>
        </div>
        <div style="padding:12px;background:rgba(255,140,60,0.15);border-radius:10px;margin-bottom:8px;display:flex;gap:12px;align-items:center;">
          <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#9c27b0,#e91e63);display:flex;align-items:center;justify-content:center;">🦊</div>
          <div style="flex:1;"><div style="font-weight:600;font-size:14px;">Наала-Лисичка</div><div style="font-size:12px;opacity:0.6;">Мяу! Як справи?</div></div>
          <div style="font-size:11px;opacity:0.5;">11:45</div>
        </div>
        <div style="padding:12px;background:rgba(255,255,255,0.05);border-radius:10px;margin-bottom:8px;display:flex;gap:12px;align-items:center;">
          <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#4caf50,#2e7d32);display:flex;align-items:center;justify-content:center;">🐭</div>
          <div style="flex:1;"><div style="font-weight:600;font-size:14px;">Міккі</div><div style="font-size:12px;opacity:0.6;">Давай не будемо...</div></div>
          <div style="font-size:11px;opacity:0.5;">Вчора</div>
        </div>
      </div>`;
    case 'clock':
      return `<div style="padding:20px;text-align:center;">
        <div style="font-size:72px;font-weight:200;margin:20px 0;" class="live-clock">--:--:--</div>
        <div style="opacity:0.7;margin-bottom:30px;" class="live-date">—</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">
          <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:12px;">
            <div style="font-size:24px;margin-bottom:6px;">⏰</div>
            <div style="font-size:13px;">Будильник</div>
            <div style="font-size:11px;opacity:0.6;margin-top:4px;">07:00 — Підйом!</div>
          </div>
          <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:12px;">
            <div style="font-size:24px;margin-bottom:6px;">⏱️</div>
            <div style="font-size:13px;">Таймер</div>
            <div style="font-size:11px;opacity:0.6;margin-top:4px;">Для сну: 20 хв</div>
          </div>
        </div>
      </div>`;
    case 'store': return `
      <div style="padding:16px;">
        <div style="background:linear-gradient(135deg,#ff7043,#ffb347);padding:20px;border-radius:16px;margin-bottom:16px;text-align:center;">
          <div style="font-size:40px;">🛍️</div>
          <div style="font-size:20px;font-weight:600;margin-top:8px;">Meow Store</div>
          <div style="opacity:0.9;font-size:13px;">Найкращі додатки для Сімби</div>
        </div>
        <h3 style="font-size:14px;opacity:0.7;margin-bottom:10px;">Популярні</h3>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${[
            {i:'🐟',n:'Fish Finder',d:'Знаходь найсмачнішу рибку'},
            {i:'🧶',n:'Yarn Master',d:'Гра з клубочками'},
            {i:'😴',n:'Nap Timer Pro',d:'Ідеальний час для сну'},
            {i:'🐭',n:'Mouse Chase',d:'Весела гра в полювання'},
          ].map(a => `
            <div style="background:rgba(255,255,255,0.05);padding:12px;border-radius:10px;display:flex;gap:12px;align-items:center;">
              <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#ffb347,#ff7043);display:flex;align-items:center;justify-content:center;font-size:24px;">${a.i}</div>
              <div style="flex:1;"><div style="font-weight:600;font-size:14px;">${a.n}</div><div style="font-size:11px;opacity:0.6;">${a.d}</div></div>
              <button class="btn" style="padding:6px 14px;font-size:12px;">Встановити</button>
            </div>
          `).join('')}
        </div>
      </div>`;

    // ============ GAME: MOUSE CHASE ============
    case 'gameMouse': return `
      <div class="game-container" id="gameMouseContainer">
        <div class="game-header">
          <div class="game-stat">
            <div class="game-stat-value" id="mouseScore">0</div>
            <div class="game-stat-label">Спіймано</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="mouseTime">30</div>
            <div class="game-stat-label">Секунд</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="mouseBest">${localStorage.getItem('simba_mouse_best') || 0}</div>
            <div class="game-stat-label">Рекорд</div>
          </div>
        </div>
        <div class="game-area" id="mouseArea">
          <div class="mouse-grid-overlay"></div>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;">
            <div style="font-size:64px;margin-bottom:12px;">🐭</div>
            <div style="font-size:18px;font-weight:600;margin-bottom:8px;">Полювання на мишей!</div>
            <div style="font-size:13px;opacity:0.7;margin-bottom:20px;">Клікай по мишах, поки вони не втекли. У тебе 30 секунд!</div>
            <button class="game-btn" id="mouseStartBtn">▶ Почати полювання</button>
          </div>
        </div>
      </div>`;

    // ============ GAME: YARN MATCH ============
    case 'gameYarn': return `
      <div class="game-container" id="gameYarnContainer">
        <div class="game-header">
          <div class="game-stat">
            <div class="game-stat-value" id="yarnMoves">0</div>
            <div class="game-stat-label">Рухів</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="yarnPairs">0/8</div>
            <div class="game-stat-label">Пари</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="yarnBest">${localStorage.getItem('simba_yarn_best') || '—'}</div>
            <div class="game-stat-label">Рекорд</div>
          </div>
        </div>
        <div class="game-area" id="yarnArea">
          <div class="yarn-grid" id="yarnGrid"></div>
        </div>
        <div style="text-align:center;margin-top:12px;">
          <button class="game-btn" id="yarnRestartBtn">🔄 Нова гра</button>
        </div>
      </div>`;

    // ============ GAME: CAT REFLEX ============
    case 'gameReflex': return `
      <div class="game-container" id="gameReflexContainer">
        <div class="game-header">
          <div class="game-stat">
            <div class="game-stat-value" id="reflexLast">—</div>
            <div class="game-stat-label">Останній (мс)</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="reflexBest">${localStorage.getItem('simba_reflex_best') || '—'}</div>
            <div class="game-stat-label">Рекорд (мс)</div>
          </div>
          <div class="game-stat">
            <div class="game-stat-value" id="reflexAvg">—</div>
            <div class="game-stat-label">Середній</div>
          </div>
        </div>
        <div class="reflex-zone" id="reflexZone">
          <div class="reflex-emoji">🐱</div>
          <div class="reflex-text">Котячий Рефлекс</div>
          <div class="reflex-subtext">Натисни, щоб почати. Чекай зелений сигнал — і тапай якнайшвидше!</div>
        </div>
        <div class="reflex-history" id="reflexHistory"></div>
      </div>`;

    default: return `<div style="padding:40px;text-align:center;opacity:0.6;">Додаток у розробці 🐾</div>`;
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ============ DESKTOP WINDOWS ============
function openApp(id) {
  const app = APPS[id];
  if (!app) return;
  if (openWindows[id]) {
    const w = openWindows[id];
    w.el.classList.remove('minimized');
    focusWindow(id);
    return;
  }
  const el = document.createElement('div');
  el.className = 'window';
  const w = Math.min(600, window.innerWidth - 100);
  const h = Math.min(450, window.innerHeight - 150);
  el.style.width = w + 'px';
  el.style.height = h + 'px';
  el.style.left = (50 + Object.keys(openWindows).length * 30) + 'px';
  el.style.top = (40 + Object.keys(openWindows).length * 30) + 'px';
  el.style.zIndex = ++zCounter;
  el.innerHTML = `
    <div class="win-title">
      <span class="wt-ico">${app.icon}</span>
      <span class="wt-text">${app.name}</span>
      <div class="win-ctrls">
        <div class="win-ctrl min" title="Згорнути">—</div>
        <div class="win-ctrl max" title="Розгорнути">▢</div>
        <div class="win-ctrl close" title="Закрити">✕</div>
      </div>
    </div>
    <div class="win-body">${getAppContent(id)}</div>
  `;
  document.getElementById('desktopView').appendChild(el);
  openWindows[id] = { app, el, zIndex: zCounter };
  makeDraggable(el, id);
  setupWindowControls(el, id);
  setupAppInteractions(el, id);
  renderTaskbar();
  focusWindow(id);
}

function focusWindow(id) {
  if (!openWindows[id]) return;
  const w = openWindows[id];
  w.el.style.zIndex = ++zCounter;
  activeWindow = id;
  renderTaskbar();
}

function closeWindow(id) {
  if (!openWindows[id]) return;
  // Cleanup game intervals
  if (id === 'gameMouse' && window._mouseInterval) { clearInterval(window._mouseInterval); window._mouseInterval = null; }
  if (id === 'gameMouse' && window._mouseSpawn) { clearInterval(window._mouseSpawn); window._mouseSpawn = null; }
  if (id === 'clock' && window._clockInterval) { clearInterval(window._clockInterval); window._clockInterval = null; }
  openWindows[id].el.remove();
  delete openWindows[id];
  renderTaskbar();
}

function renderTaskbar() {
  const c = document.getElementById('taskbarApps');
  c.innerHTML = '';
  Object.keys(openWindows).forEach(id => {
    const w = openWindows[id];
    const el = document.createElement('div');
    el.className = 'taskbar-app' + (activeWindow === id && !w.el.classList.contains('minimized') ? ' active' : '');
    el.innerHTML = `<span class="ta-ico">${w.app.icon}</span><span>${w.app.name}</span>`;
    el.addEventListener('click', () => {
      if (w.el.classList.contains('minimized')) {
        w.el.classList.remove('minimized');
        focusWindow(id);
      } else if (activeWindow === id) {
        w.el.classList.add('minimized');
        renderTaskbar();
      } else {
        focusWindow(id);
      }
    });
    c.appendChild(el);
  });
}

function makeDraggable(el, id) {
  const title = el.querySelector('.win-title');
  let sx, sy, wx, wy, dragging = false;
  title.addEventListener('mousedown', (e) => {
    if (e.target.closest('.win-ctrl')) return;
    if (el.classList.contains('maximized')) return;
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    wx = el.offsetLeft; wy = el.offsetTop;
    focusWindow(id);
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    el.style.left = (wx + e.clientX - sx) + 'px';
    el.style.top = Math.max(0, wy + e.clientY - sy) + 'px';
  });
  document.addEventListener('mouseup', () => dragging = false);
  el.addEventListener('mousedown', () => focusWindow(id));
}

function setupWindowControls(el, id) {
  el.querySelector('.win-ctrl.close').addEventListener('click', (e) => {
    e.stopPropagation();
    closeWindow(id);
  });
  el.querySelector('.win-ctrl.min').addEventListener('click', (e) => {
    e.stopPropagation();
    el.classList.add('minimized');
    renderTaskbar();
  });
  el.querySelector('.win-ctrl.max').addEventListener('click', (e) => {
    e.stopPropagation();
    if (el.classList.contains('maximized')) {
      el.classList.remove('maximized');
      el.style.left = el.dataset.px;
      el.style.top = el.dataset.py;
      el.style.width = el.dataset.pw;
      el.style.height = el.dataset.ph;
    } else {
      el.dataset.px = el.style.left;
      el.dataset.py = el.style.top;
      el.dataset.pw = el.style.width;
      el.dataset.ph = el.style.height;
      el.classList.add('maximized');
      el.style.left = '0';
      el.style.top = '0';
      el.style.width = '100%';
      el.style.height = 'calc(100% - 48px)';
    }
  });
  el.querySelector('.win-title').addEventListener('dblclick', () => {
    el.querySelector('.win-ctrl.max').click();
  });
}

// ============ APP INTERACTIONS ============
function setupAppInteractions(container, id) {
  if (id === 'calc') setupCalc(container);
  if (id === 'notes') setupNotes(container);
  if (id === 'settings') setupSettings(container);
  if (id === 'clock') setupLiveClock(container);
  if (id === 'gameMouse') setupGameMouse(container);
  if (id === 'gameYarn') setupGameYarn(container);
  if (id === 'gameReflex') setupGameReflex(container);
}

function setupCalc(root) {
  const display = root.querySelector('#calcDisplay');
  let expr = '';
  root.querySelectorAll('.calc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.v;
      if (v === 'C') { expr = ''; display.textContent = '0'; }
      else if (v === '⌫') { expr = expr.slice(0,-1); display.textContent = expr || '0'; }
      else if (v === '=') {
        try {
          const r = Function('"use strict";return (' + expr.replace(/%/g,'/100') + ')')();
          display.textContent = r;
          expr = String(r);
        } catch(e) { display.textContent = 'Помилка'; expr = ''; }
      }
      else if (v === '±') {
        if (expr) {
          expr = expr.startsWith('-') ? expr.slice(1) : '-' + expr;
          display.textContent = expr;
        }
      }
      else { expr += v; display.textContent = expr; }
    });
  });
}

function setupNotes(root) {
  let editIdx = -1;
  const titleInp = root.querySelector('#noteTitle');
  const textInp = root.querySelector('#noteText');
  function load() {
    const notes = JSON.parse(localStorage.getItem('simba_notes') || '[]');
    const list = root.querySelector('#notesList');
    if (notes.length === 0) {
      list.innerHTML = '<div style="text-align:center;opacity:0.5;padding:40px;">Немає нотаток 📝<br><small>Створіть першу!</small></div>';
    } else {
      list.innerHTML = notes.map((n,i) => `<div class="note-item" data-i="${i}"><div class="note-title">${escapeHtml(n.title || 'Без назви')}</div><div class="note-preview">${escapeHtml(n.text.substring(0,60))}</div></div>`).join('');
      list.querySelectorAll('.note-item').forEach(el => {
        el.addEventListener('click', () => {
          const i = +el.dataset.i;
          const notes = JSON.parse(localStorage.getItem('simba_notes') || '[]');
          titleInp.value = notes[i].title || '';
          textInp.value = notes[i].text || '';
          editIdx = i;
        });
      });
    }
  }
  root.querySelector('#noteSave').addEventListener('click', () => {
    const notes = JSON.parse(localStorage.getItem('simba_notes') || '[]');
    const note = { title: titleInp.value, text: textInp.value };
    if (editIdx >= 0) notes[editIdx] = note;
    else notes.push(note);
    localStorage.setItem('simba_notes', JSON.stringify(notes));
    titleInp.value = ''; textInp.value = ''; editIdx = -1;
    load();
  });
  root.querySelector('#noteNew').addEventListener('click', () => {
    titleInp.value = ''; textInp.value = ''; editIdx = -1;
  });
  root.querySelector('#noteDel').addEventListener('click', () => {
    if (editIdx < 0) return;
    const notes = JSON.parse(localStorage.getItem('simba_notes') || '[]');
    notes.splice(editIdx, 1);
    localStorage.setItem('simba_notes', JSON.stringify(notes));
    titleInp.value = ''; textInp.value = ''; editIdx = -1;
    load();
  });
}

function setupSettings(root) {
  root.querySelectorAll('.toggle').forEach(t => {
    t.addEventListener('click', () => t.classList.toggle('on'));
  });
}

function setupLiveClock(root) {
  const el = root.querySelector('.live-clock');
  const d = root.querySelector('.live-date');
  if (!el) return;
  function upd() {
    const n = new Date();
    el.textContent = `${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}:${String(n.getSeconds()).padStart(2,'0')}`;
    const months = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
    d.textContent = `${n.getDate()} ${months[n.getMonth()]} ${n.getFullYear()}`;
  }
  upd();
  const iv = setInterval(() => {
    if (!document.body.contains(el)) { clearInterval(iv); return; }
    upd();
  }, 1000);
}

// ============ GAME: MOUSE CHASE ============
function setupGameMouse(root) {
  const area = root.querySelector('#mouseArea');
  const scoreEl = root.querySelector('#mouseScore');
  const timeEl = root.querySelector('#mouseTime');
  const bestEl = root.querySelector('#mouseBest');
  const startBtn = root.querySelector('#mouseStartBtn');
  if (!area || !startBtn) return;

  let score = 0;
  let timeLeft = 30;
  let running = false;
  const mouseEmojis = ['🐭','🐁','🐀'];

  function spawnMouse() {
    if (!running) return;
    const rect = area.getBoundingClientRect();
    const m = document.createElement('div');
    m.className = 'mouse-target';
    m.textContent = mouseEmojis[Math.floor(Math.random() * mouseEmojis.length)];
    const maxX = Math.max(0, rect.width - 56);
    const maxY = Math.max(0, rect.height - 56);
    m.style.left = (Math.random() * maxX) + 'px';
    m.style.top = (Math.random() * maxY) + 'px';
    m.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!running) return;
      if (m.classList.contains('caught')) return;
      m.classList.add('caught');
      score++;
      scoreEl.textContent = score;
      setTimeout(() => m.remove(), 300);
    });
    area.appendChild(m);
    // Mouse escapes after 1.5-2.5s
    const escapeTime = 1500 + Math.random() * 1000;
    setTimeout(() => {
      if (m.parentNode && !m.classList.contains('caught')) {
        m.style.transition = 'opacity 0.3s, transform 0.3s';
        m.style.opacity = '0';
        m.style.transform = 'scale(0.3)';
        setTimeout(() => m.remove(), 300);
      }
    }, escapeTime);
  }

  function startGame() {
    if (running) return;
    running = true;
    score = 0;
    timeLeft = 30;
    scoreEl.textContent = '0';
    timeEl.textContent = '30';
    // Clear area except overlay
    area.querySelectorAll('.mouse-target').forEach(m => m.remove());
    const intro = area.querySelector('div:not(.mouse-grid-overlay)');
    if (intro && !intro.classList.contains('mouse-target')) intro.remove();

    // Timer
    window._mouseInterval = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);

    // Spawn mice
    spawnMouse();
    window._mouseSpawn = setInterval(() => {
      if (running) spawnMouse();
    }, 700);
  }

  function endGame() {
    running = false;
    clearInterval(window._mouseInterval);
    clearInterval(window._mouseSpawn);
    window._mouseInterval = null;
    window._mouseSpawn = null;

    // Save best
    const best = parseInt(localStorage.getItem('simba_mouse_best') || '0');
    if (score > best) {
      localStorage.setItem('simba_mouse_best', String(score));
      bestEl.textContent = score;
    }

    // Show results
    const results = document.createElement('div');
    results.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:rgba(0,0,0,0.6);z-index:10;animation:mouseAppear 0.3s ease-out;';
    results.innerHTML = `
      <div style="font-size:64px;margin-bottom:12px;">${score >= 20 ? '🏆' : score >= 10 ? '🎉' : '🐱'}</div>
      <div style="font-size:24px;font-weight:700;margin-bottom:8px;">${score >= 20 ? 'Неймовірно!' : score >= 10 ? 'Чудово!' : 'Непогано!'}</div>
      <div style="font-size:16px;opacity:0.8;margin-bottom:20px;">Ти спіймав <strong style="color:#ffb347;">${score}</strong> мишей!</div>
      <button class="game-btn" id="mousePlayAgain">🔄 Грати ще</button>
    `;
    area.appendChild(results);
    results.querySelector('#mousePlayAgain').addEventListener('click', () => {
      results.remove();
      startGame();
    });
  }

  startBtn.addEventListener('click', startGame);
}

// ============ GAME: YARN MATCH ============
function setupGameYarn(root) {
  const grid = root.querySelector('#yarnGrid');
  const movesEl = root.querySelector('#yarnMoves');
  const pairsEl = root.querySelector('#yarnPairs');
  const bestEl = root.querySelector('#yarnBest');
  const restartBtn = root.querySelector('#yarnRestartBtn');
  if (!grid) return;

  const symbols = ['🐱','🐾','🐟','🧶','🎀','🐭','🦁','🐻'];
  let cards = [];
  let flipped = [];
  let matched = 0;
  let moves = 0;
  let locked = false;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function initGame() {
    grid.innerHTML = '';
    cards = [];
    flipped = [];
    matched = 0;
    moves = 0;
    locked = false;
    movesEl.textContent = '0';
    pairsEl.textContent = '0/8';

    const deck = shuffle([...symbols, ...symbols]);
    deck.forEach((sym, idx) => {
      const card = document.createElement('div');
      card.className = 'yarn-card';
      card.dataset.symbol = sym;
      card.dataset.idx = idx;
      card.innerHTML = `
        <div class="yarn-front">❓</div>
        <div class="yarn-back">${sym}</div>
      `;
      card.addEventListener('click', () => flipCard(card));
      grid.appendChild(card);
      cards.push(card);
    });
  }

  function flipCard(card) {
    if (locked) return;
    if (card.classList.contains('flipped')) return;
    if (card.classList.contains('matched')) return;
    if (flipped.length >= 2) return;

    card.classList.add('flipped');
    flipped.push(card);

    if (flipped.length === 2) {
      moves++;
      movesEl.textContent = moves;
      const [a, b] = flipped;
      if (a.dataset.symbol === b.dataset.symbol) {
        // Match!
        setTimeout(() => {
          a.classList.add('matched');
          b.classList.add('matched');
          matched++;
          pairsEl.textContent = `${matched}/8`;
          flipped = [];
          if (matched === 8) {
            endYarnGame();
          }
        }, 400);
      } else {
        // No match
        locked = true;
        setTimeout(() => {
          a.classList.remove('flipped');
          b.classList.remove('flipped');
          flipped = [];
          locked = false;
        }, 900);
      }
    }
  }

  function endYarnGame() {
    const best = parseInt(localStorage.getItem('simba_yarn_best') || '999');
    if (moves < best) {
      localStorage.setItem('simba_yarn_best', String(moves));
      bestEl.textContent = moves;
    }
    setTimeout(() => {
      const msg = document.createElement('div');
      msg.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:rgba(0,0,0,0.7);z-index:10;border-radius:12px;';
      msg.innerHTML = `
        <div style="font-size:64px;margin-bottom:12px;">🎊</div>
        <div style="font-size:22px;font-weight:700;margin-bottom:8px;">Всі пари знайдено!</div>
        <div style="font-size:15px;opacity:0.8;margin-bottom:20px;">Ти впорався за <strong style="color:#ffb347;">${moves}</strong> рухів</div>
        <button class="game-btn" id="yarnPlayAgain">🔄 Ще раз</button>
      `;
      grid.parentNode.appendChild(msg);
      msg.querySelector('#yarnPlayAgain').addEventListener('click', () => {
        msg.remove();
        initGame();
      });
    }, 500);
  }

  restartBtn.addEventListener('click', initGame);
  initGame();
}

// ============ GAME: CAT REFLEX ============
function setupGameReflex(root) {
  const zone = root.querySelector('#reflexZone');
  const lastEl = root.querySelector('#reflexLast');
  const bestEl = root.querySelector('#reflexBest');
  const avgEl = root.querySelector('#reflexAvg');
  const historyEl = root.querySelector('#reflexHistory');
  if (!zone) return;

  let state = 'idle'; // idle, waiting, ready, result
  let readyTime = 0;
  let waitTimeout = null;
  let results = [];

  function setState(newState) {
    state = newState;
    zone.classList.remove('waiting', 'ready', 'result');
    if (newState !== 'idle') zone.classList.add(newState);
  }

  function updateStats() {
    if (results.length === 0) {
      avgEl.textContent = '—';
    } else {
      const avg = Math.round(results.reduce((a,b) => a+b, 0) / results.length);
      avgEl.textContent = avg;
    }
  }

  function renderHistory() {
    historyEl.innerHTML = results.slice(-8).map(r => {
      let cls = 'reflex-chip';
      if (r < 250) cls += ' fast';
      else if (r < 400) cls += ' medium';
      else cls += ' slow';
      return `<div class="${cls}">${r}мс</div>`;
    }).join('');
  }

  function startWaiting() {
    setState('waiting');
    zone.innerHTML = `
      <div class="reflex-emoji">🙈</div>
      <div class="reflex-text">Чекай...</div>
      <div class="reflex-subtext">Не натискай! Чекай зелений сигнал 🟢</div>
    `;
    const delay = 1500 + Math.random() * 3000;
    waitTimeout = setTimeout(() => {
      if (state !== 'waiting') return;
      setState('ready');
      readyTime = performance.now();
      zone.innerHTML = `
        <div class="reflex-emoji">🟢</div>
        <div class="reflex-text">ТАПАЙ!</div>
        <div class="reflex-subtext">Якомога швидше!</div>
      `;
    }, delay);
  }

  zone.addEventListener('click', () => {
    if (state === 'idle' || state === 'result') {
      results = [];
      renderHistory();
      startWaiting();
    } else if (state === 'waiting') {
      // Too early!
      clearTimeout(waitTimeout);
      setState('result');
      zone.innerHTML = `
        <div class="reflex-emoji">😿</div>
        <div class="reflex-text">Зарано!</div>
        <div class="reflex-subtext">Ти натиснув before зелений сигнал. Спробуй ще раз!</div>
        <div style="margin-top:16px;font-size:12px;opacity:0.6;">Натисни, щоб спробувати знову</div>
      `;
    } else if (state === 'ready') {
      const reactionTime = Math.round(performance.now() - readyTime);
      results.push(reactionTime);
      setState('result');

      lastEl.textContent = reactionTime;

      // Save best
      const best = parseInt(localStorage.getItem('simba_reflex_best') || '9999');
      if (reactionTime < best) {
        localStorage.setItem('simba_reflex_best', String(reactionTime));
        bestEl.textContent = reactionTime;
      }

      updateStats();
      renderHistory();

      let emoji = '🐱';
      let msg = 'Непогано!';
      if (reactionTime < 200) { emoji = '⚡'; msg = 'Блискавично!'; }
      else if (reactionTime < 300) { emoji = '🔥'; msg = 'Дуже швидко!'; }
      else if (reactionTime < 400) { emoji = '🐱'; msg = 'Добре!'; }
      else if (reactionTime < 600) { emoji = '😺'; msg = 'Нормально'; }
      else { emoji = '😴'; msg = 'Ти спав?'; }

      zone.innerHTML = `
        <div class="reflex-emoji">${emoji}</div>
        <div class="reflex-text">${msg}</div>
        <div class="reflex-subtext" style="font-size:28px;font-weight:700;color:#ffb347;margin:8px 0;">${reactionTime} мс</div>
        <div style="font-size:12px;opacity:0.6;">Натисни, щоб спробувати ще раз</div>
      `;
    }
  });

  // Cleanup on close
  const cleanup = () => {
    if (waitTimeout) clearTimeout(waitTimeout);
  };
  zone.dataset.cleanup = 'true';
  zone._cleanup = cleanup;
}

// ============ MOBILE APP ============
function openMobileApp(id) {
  const app = APPS[id];
  if (!app) return;
  currentMobileApp = id;
  document.getElementById('masTitle').textContent = app.name;
  document.getElementById('masBody').innerHTML = getAppContent(id);
  document.getElementById('mobileAppScreen').classList.add('open');
  const screen = document.getElementById('mobileAppScreen');
  setupAppInteractions(screen, id);
}

function closeMobileApp() {
  // Cleanup game intervals
  if (currentMobileApp === 'gameMouse') {
    if (window._mouseInterval) { clearInterval(window._mouseInterval); window._mouseInterval = null; }
    if (window._mouseSpawn) { clearInterval(window._mouseSpawn); window._mouseSpawn = null; }
  }
  document.getElementById('mobileAppScreen').classList.remove('open');
  currentMobileApp = null;
}

document.getElementById('masBack').addEventListener('click', closeMobileApp);
document.getElementById('navBack').addEventListener('click', () => {
  if (currentMobileApp) closeMobileApp();
  else if (document.getElementById('notifShade').classList.contains('open')) {
    document.getElementById('notifShade').classList.remove('open');
  }
});
document.getElementById('navHome').addEventListener('click', () => {
  closeMobileApp();
  document.getElementById('notifShade').classList.remove('open');
});
document.getElementById('navRecent').addEventListener('click', () => {
  alert('🐱 Нещодавні додатки:\n\n• Сімба каже: Поки що порожньо!\n• Час погратись з SimbaOS 🐾');
});

// Notification shade
let touchStartY = 0;
const mobileView = document.getElementById('mobileView');
mobileView.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
});
mobileView.addEventListener('touchend', (e) => {
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (touchStartY < 40 && dy > 60) {
    document.getElementById('notifShade').classList.add('open');
  }
});
document.getElementById('statusBar').addEventListener('click', () => {
  document.getElementById('notifShade').classList.toggle('open');
});
document.querySelectorAll('.qs-tile').forEach(t => {
  t.addEventListener('click', () => t.classList.toggle('active'));
});

// Brightness slider
const bs = document.querySelector('.brightness-slider');
if (bs) {
  let dragging = false;
  const updateBr = (x) => {
    const r = bs.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100));
    bs.querySelector('.brightness-fill').style.width = p + '%';
  };
  bs.addEventListener('mousedown', (e) => { dragging = true; updateBr(e.clientX); });
  document.addEventListener('mousemove', (e) => { if (dragging) updateBr(e.clientX); });
  document.addEventListener('mouseup', () => dragging = false);
  bs.addEventListener('touchstart', (e) => { dragging = true; updateBr(e.touches[0].clientX); });
  document.addEventListener('touchmove', (e) => { if (dragging) updateBr(e.touches[0].clientX); });
  document.addEventListener('touchend', () => dragging = false);
}