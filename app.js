// Здесь меняются названия, даты и фотографии обеих вечеринок.
// Фотографии Unsplash сохранены рядом с HTML, чтобы афиша работала автономно.
const events = [
  {name: 'NEON PULSE', day: 28, image: 'pulse.jpg', theme: 'purple'},
  {name: 'ACID WAVE', day: 29, image: 'wave.jpg', theme: 'green'}
];
const time = '18:00 — 21:00';
const price = 450;
const place = 'Клуб New Prospect (ТЦ Гостиный двор)';
const description = 'УФА ПРИВЕТ! СОВСЕМ НЕДАВНО МЫ С ВАМИ ПРОВЕЛИ ПЕРВЫЙ ИВЕНТ ГДЕ НАВЕЛИ ОЧЕНЬ МНОГО ШУМА🥳 ИСПРАВИЛИ ВСЕ ОШИБКИ И РЕШИЛИ СДЕЛАТЬ ДЛЯ ВАС СРАЗУ 2 ДНЯ НАСТОЯЩЕГО ВЕСЕЛЬЯ. ТАК ЖЕ БУДЕТ ДЕЙСТВОВАТЬ РАННИЙ ВХОД, ЗА ЧАС ДО САМОГО МЕРОПРИЯТИЯ, ВСЕ ОЧЕНЬ ЛЕГКО И УДОБНО, ЖДЕМ ВАС НА САМЫХ КЛАССНЫХ ВЕЧЕРИНКАХ УЖЕ В ЭТИ ВЫХОДНЫЕ🤍';
const cards = document.querySelector('#cards');
const dialog = document.querySelector('#detail');
const order = document.querySelector('#order');
const statusLine = document.querySelector('#status');
function poster(event) {
  return `<div class="poster ${event.theme}" aria-hidden="true"><img src="${event.image}" alt=""><div class="ink"></div><span class="date">${event.day}<small>НОЯ</small></span><span class="star">✳</span><strong>${event.name.replace(' ', '<br>')}</strong><div class="strip"><span>Aura.UFA</span><span>УФА / ${time}</span></div></div>`;
}
function metadata(event) {
  return `<div class="meta"><span>◷</span> ${event.day} ноября · ${time}</div><div class="meta"><span>⌖</span> ${place}</div>`;
}
for (const event of events) {
  const button = document.createElement('button');
  button.className = 'card';
  button.innerHTML = poster(event) + `<div class="body"><h2>${event.name}</h2>${metadata(event)}<div class="buy"><b>${price} ₽</b><span class="cta">Подробнее / Купить билет ↗</span></div></div>`;
  button.onclick = () => showDetails(event);
  cards.append(button);
}
function showDetails(event) {
  order.reset();
  order.hidden = true;
  statusLine.textContent = '';
  document.querySelector('#info').innerHTML = poster(event) + `<h1 id="detailTitle">${event.name}</h1>${metadata(event)}<p>Парни: до 18 лет | Девушки: без ограничений</p><p>${description}</p><p>ОДЕВАЕМСЯ КРАСИВО, БУДЕТ ФОТОГРАФ</p><ul class="highlights"><li><strong>Молодежный плейлист с самыми свежими новинками💯</strong></li><li><strong>Фирменная печать❤️</strong></li><li><strong>Безалкогольный бар🍸</strong></li><li><strong>Кухня💖</strong></li></ul><p><em>ждем именно тебя</em>🫶</p><div class="buy"><b>${price} ₽</b><button class="cta" id="ticket">Купить билет ↗</button></div>`;
  document.querySelector('#ticket').onclick = () => {
    order.hidden = false;
    updateTotal();
    order.elements.quantity.focus();
    order.scrollIntoView({block:'start'});
  };
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('locked');
}
function updateTotal() {
  const quantity = order.elements.quantity;
  document.querySelector('#pay').textContent = quantity.validity.valid ? 'Оплатить ' + quantity.valueAsNumber * price + ' ₽' : 'Оплатить';
  statusLine.textContent = '';
}
order.oninput = updateTotal;
order.onsubmit = event => {
  event.preventDefault();
  statusLine.textContent = 'Демонстрационная форма. Оплата пока недоступна. Заказ не отправлен.';
};
document.querySelector('#close').onclick = () => dialog.close();
dialog.onclose = () => document.body.classList.remove('locked');
