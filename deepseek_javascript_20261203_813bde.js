const APPS = [
  { id: 'notepad', name: 'Блокнот', icon: '📝', w: 450, h: 350 },
  { id: 'files', name: 'Файлы', icon: '📁', w: 500, h: 350 },
  { id: 'calculator', name: 'Калькулятор', icon: '🧮', w: 300, h: 400 },
  { id: 'settings', name: 'Настройки', icon: '⚙️', w: 400, h: 300 },
  { id: 'terminal', name: 'Терминал', icon: '💻', w: 550, h: 300 },
  { id: 'store', name: 'Магазин', icon: '🛒', w: 600, h: 400 },
  { id: 'recycle', name: 'Корзина', icon: '🗑️', w: 400, h: 300 },
  { id: 'browser', name: 'Браузер', icon: '🌐', w: 700, h: 450 }
];

let zIndex = 100;

// ВХОД И ВЫХОД
document.getElementById('login-btn').onclick = () => {
  const pin = document.getElementById('login-pin').value;
  if (pin.length < 4) { alert('PIN должен быть минимум 4 символа!'); return; }
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('desktop-screen').classList.add('active');
  renderDesktop();
  updateClock();
  setInterval(updateClock, 1000);
};

document.getElementById('power-btn').onclick = () => {
  if (confirm('Выключить Swerep?')) {
    document.querySelectorAll('.window').forEach(w => w.remove());
    document.getElementById('desktop-screen').classList.remove('active');
    document.getElementById('login-screen').classList.remove('hidden');
  }
};

// СТОЛ
function renderDesktop() {
  const container = document.getElementById('desktop-icons');
  container.innerHTML = '';
  APPS.forEach(app => {
    const el = document.createElement('div');
    el.className = 'icon';
    el.innerHTML = `<div class="icon-img">${app.icon}</div><div class="icon-label">${app.name}</div>`;
    el.ondblclick = () => openApp(app.id);
    container.appendChild(el);
  });
}

// ПУСК
document.getElementById('start-btn').onclick = (e) => {
  e.stopPropagation();
  document.getElementById('start-menu').classList.toggle('open');
};
document.addEventListener('click', (e) => {
  if (!e.target.closest('#start-menu') && !e.target.closest('#start-btn')) {
    document.getElementById('start-menu').classList.remove('open');
  }
});
document.querySelectorAll('.start-item').forEach(item => {
  item.onclick = () => openApp(item.dataset.app);
});

// ОКНА
function openApp(id) {
  document.getElementById('start-menu').classList.remove('open');
  const app = APPS.find(a => a.id === id);
  if (!app) return;

  const win = document.createElement('div');
  win.className = 'window';
  win.style.width = app.w + 'px';
  win.style.height = app.h + 'px';
  win.style.left = (Math.random() * 50 + 50) + 'px';
  win.style.top = (Math.random() * 50 + 50) + 'px';
  win.style.zIndex = ++zIndex;

  win.innerHTML = `
    <div class="window-header">
      <span>${app.icon} ${app.name}</span>
      <button class="window-close">✕</button>
    </div>
    <div class="window-content" id="content-${id}"></div>
  `;

  const header = win.querySelector('.window-header');
  let isDragging = false, startX, startY, startLeft, startTop;
  header.onmousedown = (e) => {
    isDragging = true; startX = e.clientX; startY = e.clientY;
    startLeft = win.offsetLeft; startTop = win.offsetTop;
    win.style.zIndex = ++zIndex;
  };
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    win.style.left = (startLeft + e.clientX - startX) + 'px';
    win.style.top = (startTop + e.clientY - startY) + 'px';
  });
  document.addEventListener('mouseup', () => isDragging = false);
  win.querySelector('.window-close').onclick = () => win.remove();

  document.getElementById('windows-container').appendChild(win);
  fillApp(id);
}

// ЛОГИКА ПРИЛОЖЕНИЙ
function fillApp(id) {
  const el = document.getElementById(`content-${id}`);
  
  if (id === 'notepad') {
    el.innerHTML = `<textarea class="notepad" placeholder="Введите текст..."></textarea>`;
    el.style.padding = '0';
  }
  else if (id === 'files') {
    el.innerHTML = `
      <div style="margin-bottom:10px; color:#fff">C:\\Users\\Admin</div>
      <div class="file-row">📁 Документы</div>
      <div class="file-row">📁 Загрузки</div>
      <div class="file-row">📄 readme.txt</div>
    `;
  }
  else if (id === 'calculator') {
    el.innerHTML = `
      <div class="calc-grid">
        <div class="calc-display" id="calc-screen">0</div>
        <button class="calc-btn" onclick="calcInput('7')">7</button>
        <button class="calc-btn" onclick="calcInput('8')">8</button>
        <button class="calc-btn" onclick="calcInput('9')">9</button>
        <button class="calc-btn" onclick="calcInput('/')">/</button>
        <button class="calc-btn" onclick="calcInput('4')">4</button>
        <button class="calc-btn" onclick="calcInput('5')">5</button>
        <button class="calc-btn" onclick="calcInput('6')">6</button>
        <button class="calc-btn" onclick="calcInput('*')">*</button>
        <button class="calc-btn" onclick="calcInput('1')">1</button>
        <button class="calc-btn" onclick="calcInput('2')">2</button>
        <button class="calc-btn" onclick="calcInput('3')">3</button>
        <button class="calc-btn" onclick="calcInput('-')">-</button>
        <button class="calc-btn" onclick="calcInput('0')">0</button>
        <button class="calc-btn" onclick="calcInput('.')">.</button>
        <button class="calc-btn" onclick="calcInput('=')">=</button>
        <button class="calc-btn" onclick="calcInput('+')">+</button>
      </div>
    `;
  }
  else if (id === 'settings') {
    el.innerHTML = `
      <div style="margin-bottom: 15px;">Тема оформления</div>
      <button class="calc-btn" style="width:100%; margin-bottom:10px" onclick="document.body.style.background='#fff'; alert('Светлая тема (демо)')">Светлая</button>
      <button class="calc-btn" style="width:100%" onclick="document.body.style.background='#000'; alert('Тёмная тема')">Тёмная</button>
    `;
  }
  else if (id === 'terminal') {
    el.innerHTML = `
      <div class="term-log" id="term-log">Swerep OS Terminal v1.0\n> </div>
      <input class="term-input" id="term-inp" autofocus>
    `;
    setTimeout(() => {
      const inp = document.getElementById('term-inp');
      inp.focus();
      inp.onkeydown = (e) => {
        if (e.key === 'Enter') {
          const cmd = inp.value;
          const log = document.getElementById('term-log');
          log.innerText += cmd + '\n';
          if (cmd === 'help') log.innerText += 'Доступно: help, clear, version\n';
          else if (cmd === 'clear') log.innerText = '> ';
          else if (cmd === 'version') log.innerText += 'Swerep OS 1.0 (Build 20261203)\n';
          else if (cmd !== '') log.innerText += `Команда не найдена: ${cmd}\n`;
          log.innerText += '> ';
          inp.value = '';
        }
      };
    }, 10);
  }
  else if (id === 'store') {
    el.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <div style="background:#222; padding:15px; border-radius:8px; text-align:center;">
          <div style="font-size:30px">🎵</div><div>Плеер</div><button class="calc-btn" style="margin-top:10px; padding:5px 10px; font-size:12px">Установить</button>
        </div>
        <div style="background:#222; padding:15px; border-radius:8px; text-align:center;">
          <div style="font-size:30px">📷</div><div>Камера</div><button class="calc-btn" style="margin-top:10px; padding:5px 10px; font-size:12px">Установить</button>
        </div>
      </div>
    `;
  }
  else if (id === 'recycle') {
    el.innerHTML = `<div style="color:#666; text-align:center; margin-top:40px;">Корзина пуста</div>`;
  }
  else if (id === 'browser') {
    el.innerHTML = `
      <iframe src="https://example.com" style="width:100%; height:100%; border:none; background:#fff;"></iframe>
    `;
    el.style.padding = '0';
  }
}

// КАЛЬКУЛЯТОР
let calcStr = '';
function calcInput(char) {
  const screen = document.getElementById('calc-screen');
  if (!screen) return;
  if (char === '=') {
    try { calcStr = eval(calcStr).toString(); } catch { calcStr = 'Ошибка'; }
  } else {
    if (calcStr === 'Ошибка') calcStr = '';
    calcStr += char;
  }
  screen.innerText = calcStr || '0';
}

// ЧАСЫ
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}