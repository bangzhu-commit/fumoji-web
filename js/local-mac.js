// Mac keyboard support and integer scaling; the game engine and data are unchanged.
(function () {
  const keys = {ArrowUp:1, ArrowDown:2, ArrowLeft:3, ArrowRight:4,
    BracketLeft:5, BracketRight:6, Enter:7, NumpadEnter:7, Escape:8, Space:8};
  const held = new Set();
  function gameKey(event, down) {
    const key = keys[event.code];
    const target = event.target;
    if (!key || event.metaKey || event.ctrlKey || event.altKey ||
        target?.matches?.('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    if (down) held.add(key); else held.delete(key);
    const callback = down ? window.fmjSendKeyDown : window.fmjSendKeyUp;
    if (typeof callback === 'function') callback(key);
  }
  document.addEventListener('keydown', event => gameKey(event, true));
  document.addEventListener('keyup', event => gameKey(event, false));
  window.addEventListener('blur', () => {
    if (typeof window.fmjSendKeyUp === 'function') held.forEach(window.fmjSendKeyUp);
    held.clear();
  });

  window.localClassicLayout = function () {
    const app = document.getElementById('app');
    const lcd = document.getElementById('lcd');
    if (!app || !lcd) return;
    const scale = Math.max(1, Math.min(2,
      Math.floor((window.innerWidth - 32) / 320),
      Math.floor((window.innerHeight - 210) / 192)));
    const styles = {position:'fixed', width:`${320 * scale}px`, height:`${192 * scale}px`,
      left:'50%', top:`${Math.max(28, Math.floor((window.innerHeight - 192 * scale - 150) / 2))}px`,
      transform:'translateX(-50%)', margin:'0', padding:'0'};
    Object.entries(styles).forEach(([key,value]) => app.style.setProperty(key,value,'important'));
    lcd.style.setProperty('width','100%','important');
    lcd.style.setProperty('height','100%','important');
    lcd.style.setProperty('transform','none','important');
  };
  function ready() {
    const hint = document.createElement('div');
    hint.id = 'local-key-hint';
    hint.textContent = 'v2 黑白扩展版　方向键：移动　Enter：确认　Esc / 空格：取消　[ ]：翻页';
    document.body.appendChild(hint);
    window.localClassicLayout();
    setTimeout(window.localClassicLayout,150);
  }
  window.addEventListener('DOMContentLoaded',ready);
  window.addEventListener('resize',window.localClassicLayout);
})();
