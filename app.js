const $ = (selector, root = document) => root.querySelector(selector);
const view = $('#view');
const config = window.APP_CONFIG || {};
const isConfigured = Boolean(config.SUPABASE_URL && config.SUPABASE_ANON_KEY);
let supabase = null;
let backendReady = false;
if (isConfigured) {
  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    supabase = createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
    backendReady = true;
  } catch (error) { console.warn('No se pudo cargar el cliente online:', error); }
}

const CATEGORIES = [
  { id: 'todo', label: 'Todas las categorías', emoji: '🎲' },
  { id: 'tecnologia', label: 'Tecnología', emoji: '📱' },
  { id: 'videojuegos', label: 'Videojuegos', emoji: '🎮' },
  { id: 'comida', label: 'Comida', emoji: '🍕' },
  { id: 'vehiculos', label: 'Vehículos', emoji: '🚗' },
  { id: 'hogar', label: 'Hogar', emoji: '🏠' },
  { id: 'moda', label: 'Moda', emoji: '👟' },
  { id: 'deportes', label: 'Deportes', emoji: '⚽' }
];

// Precios de juego ficticios y fijos para esta primera versión; no son cotizaciones actuales.
const ITEMS = [
  { id:'t1', name:'Teléfono inteligente', emoji:'📱', category:'tecnologia', description:'Un móvil de gama media con 128 GB.', price:349.99 },
  { id:'t2', name:'Auriculares inalámbricos', emoji:'🎧', category:'tecnologia', description:'Auriculares Bluetooth con cancelación de ruido.', price:129.90 },
  { id:'t3', name:'Televisor 55 pulgadas', emoji:'📺', category:'tecnologia', description:'Televisor 4K de 55 pulgadas.', price:499.00 },
  { id:'t4', name:'Portátil para estudiar', emoji:'💻', category:'tecnologia', description:'Portátil ligero con 16 GB de RAM.', price:799.00 },
  { id:'t5', name:'Reloj inteligente', emoji:'⌚', category:'tecnologia', description:'Reloj deportivo con GPS.', price:219.95 },
  { id:'v1', name:'Consola de videojuegos', emoji:'🎮', category:'videojuegos', description:'Consola de sobremesa de nueva generación.', price:549.99 },
  { id:'v2', name:'Mando inalámbrico', emoji:'🕹️', category:'videojuegos', description:'Mando inalámbrico para consola.', price:69.99 },
  { id:'v3', name:'Silla gaming', emoji:'🪑', category:'videojuegos', description:'Silla gaming con respaldo reclinable.', price:189.00 },
  { id:'v4', name:'Tarjeta gráfica', emoji:'🖥️', category:'videojuegos', description:'Tarjeta gráfica para PC gaming.', price:649.00 },
  { id:'v5', name:'Teclado mecánico', emoji:'⌨️', category:'videojuegos', description:'Teclado mecánico RGB.', price:89.95 },
  { id:'c1', name:'Pizza familiar', emoji:'🍕', category:'comida', description:'Pizza grande para compartir.', price:14.50 },
  { id:'c2', name:'Cafetera espresso', emoji:'☕', category:'comida', description:'Cafetera doméstica de cápsulas.', price:79.90 },
  { id:'c3', name:'Freidora de aire', emoji:'🍟', category:'comida', description:'Freidora de aire de 5 litros.', price:99.99 },
  { id:'c4', name:'Batidora de vaso', emoji:'🥤', category:'comida', description:'Batidora de vaso de 1,5 litros.', price:44.95 },
  { id:'c5', name:'Robot de cocina', emoji:'🍲', category:'comida', description:'Robot de cocina multifunción.', price:399.00 },
  { id:'a1', name:'Bicicleta de montaña', emoji:'🚵', category:'vehiculos', description:'Bicicleta MTB de aluminio.', price:699.00 },
  { id:'a2', name:'Patinete eléctrico', emoji:'🛴', category:'vehiculos', description:'Patinete eléctrico urbano.', price:449.00 },
  { id:'a3', name:'Moto de 125 cc', emoji:'🏍️', category:'vehiculos', description:'Motocicleta urbana nueva.', price:3299.00 },
  { id:'a4', name:'Coche deportivo', emoji:'🏎️', category:'vehiculos', description:'Coche deportivo compacto nuevo.', price:32900.00 },
  { id:'a5', name:'Bicicleta eléctrica', emoji:'🚲', category:'vehiculos', description:'Bicicleta eléctrica urbana.', price:1599.00 },
  { id:'h1', name:'Aspiradora robot', emoji:'🤖', category:'hogar', description:'Robot aspirador con mapeo.', price:279.00 },
  { id:'h2', name:'Sofá de tres plazas', emoji:'🛋️', category:'hogar', description:'Sofá de tela para salón.', price:899.00 },
  { id:'h3', name:'Lámpara de escritorio', emoji:'💡', category:'hogar', description:'Lámpara LED regulable.', price:34.90 },
  { id:'h4', name:'Colchón de matrimonio', emoji:'🛏️', category:'hogar', description:'Colchón de espuma viscoelástica.', price:549.00 },
  { id:'h5', name:'Aire acondicionado', emoji:'❄️', category:'hogar', description:'Equipo split para una habitación.', price:699.00 },
  { id:'m1', name:'Zapatillas deportivas', emoji:'👟', category:'moda', description:'Zapatillas para uso diario.', price:119.99 },
  { id:'m2', name:'Chaqueta de invierno', emoji:'🧥', category:'moda', description:'Chaqueta acolchada impermeable.', price:159.00 },
  { id:'m3', name:'Gafas de sol', emoji:'🕶️', category:'moda', description:'Gafas de sol con protección UV.', price:89.00 },
  { id:'m4', name:'Mochila', emoji:'🎒', category:'moda', description:'Mochila urbana para portátil.', price:59.95 },
  { id:'m5', name:'Reloj clásico', emoji:'⌚', category:'moda', description:'Reloj analógico de acero.', price:249.00 },
  { id:'d1', name:'Balón de fútbol', emoji:'⚽', category:'deportes', description:'Balón oficial de entrenamiento.', price:34.99 },
  { id:'d2', name:'Bicicleta estática', emoji:'🚴', category:'deportes', description:'Bicicleta estática para casa.', price:299.00 },
  { id:'d3', name:'Raqueta de tenis', emoji:'🎾', category:'deportes', description:'Raqueta de grafito para adulto.', price:149.00 },
  { id:'d4', name:'Tabla de surf', emoji:'🏄', category:'deportes', description:'Tabla de surf para principiantes.', price:399.00 },
  { id:'d5', name:'Set de pesas', emoji:'🏋️', category:'deportes', description:'Mancuernas ajustables para casa.', price:129.00 }
];

const BOT_NAMES = ['Luna', 'Dani', 'Alex'];
const BOT_SPREADS = [0.24, 0.16, 0.09];
let nickname = localStorage.getItem('pa_name') || 'Jugador';
let currentScreen = 'home';
let soloGame = null;
let remoteRoom = null;
let remotePlayers = [];
let remotePlayerId = null;
let realtimeChannel = null;
let resolvingRemoteRound = false;
let toastTimer = null;
let stats = loadStats();
let lastSoloResults = null;

function loadStats() {
  try { return JSON.parse(localStorage.getItem('pa_stats') || '{"played":0,"wins":0,"roundWins":0}'); }
  catch { return { played:0, wins:0, roundWins:0 }; }
}
function saveStats() { localStorage.setItem('pa_stats', JSON.stringify(stats)); updateHomeStats(); }
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function money(value) { return new Intl.NumberFormat('es-ES', { style:'currency', currency:'EUR' }).format(Number(value || 0)); }
function formatGuess(value) { return money(Number(value || 0)); }
function categoryName(id) { return CATEGORIES.find(c => c.id === id)?.label || 'Todas las categorías'; }
function getItem(category, previousId = null) {
  let pool = category === 'todo' ? ITEMS : ITEMS.filter(item => item.category === category);
  if (pool.length > 1 && previousId) pool = pool.filter(item => item.id !== previousId);
  return pool[Math.floor(Math.random() * pool.length)];
}
function notify(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function setView(html) { view.innerHTML = html; view.focus({ preventScroll:true }); }
function updateConnectionStatus() {
  const el = $('#connectionStatus');
  if (!backendReady) { el.classList.remove('online'); el.innerHTML = '<i></i> Modo individual'; return; }
  el.classList.add('online');
  el.innerHTML = '<i></i> Online preparado';
}
function updateHomeStats() {
  const el = $('#homeStatsText'); if (el) el.textContent = `${stats.played} partidas · ${stats.wins} victorias`;
}
function setActiveNav(name) {
  document.querySelectorAll('.nav-button').forEach(button => button.classList.toggle('active', button.dataset.nav === name));
}
function showHome() {
  currentScreen = 'home'; setActiveNav('home');
  setView(`
    <section class="hero-card home-view">
      <div class="hero-copy"><span class="eyebrow">EL RETO DEL PRECIO</span><h1>¿Cuánto crees<br/>que <em>cuesta?</em></h1><p>Un objeto. Un precio secreto. Una mesa llena de apuestas. ¡No te quedes sin vidas!</p><button class="primary-button large" id="homePlay">JUGAR <span>↗</span></button></div>
      <div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="price-tag"><span>¿?</span><small>PRECIO</small></div><div class="coin coin-a">€</div><div class="coin coin-b">€</div><div class="spark spark-a">✦</div><div class="spark spark-b">✧</div></div>
    </section>
    <section class="home-actions">
      <button class="feature-card" id="homeHow"><span class="feature-icon purple">?</span><span><b>Cómo se juega</b><small>Conoce las reglas</small></span><span class="arrow">→</span></button>
      <button class="feature-card" id="homeStats"><span class="feature-icon gold">★</span><span><b>Tus estadísticas</b><small>${stats.played} partidas · ${stats.wins} victorias</small></span><span class="arrow">→</span></button>
      <button class="feature-card" id="homeSettings"><span class="feature-icon blue">⚙</span><span><b>Ajustes</b><small>Nombre y preferencias</small></span><span class="arrow">→</span></button>
    </section><p class="footnote">Hecho para jugar con amigos. ¿Quién conoce mejor los precios?</p>
  `);
  $('#homePlay').onclick = showPlayModes;
  $('#homeHow').onclick = showRules;
  $('#homeStats').onclick = showStats;
  $('#homeSettings').onclick = showSettings;
}
function showPlayModes() {
  currentScreen = 'play'; setActiveNav('play');
  setView(`<div class="page-heading"><span class="eyebrow">ELIGE TU MESA</span><h2>¿Cómo quieres jugar?</h2><p>Entrena contra bots o reta a tus amigos en una sala online.</p></div>
    <div class="choice-grid">
      <button class="choice-card" id="chooseSolo"><span class="choice-emoji">🤖</span><strong>Individual</strong><small>Entra en una partida contra tres bots. Ideal para practicar.</small></button>
      <button class="choice-card" id="chooseMulti"><span class="choice-emoji">👥</span><strong>Multijugador</strong><small>Busca una sala pública o crea una sala privada para tus amigos.</small></button>
    </div><div class="panel"><h3>La regla de oro</h3><p class="muted small">El jugador más cercano al precio real gana la ronda. El más alejado pierde una vida. ¡Sobrevive hasta ser el último!</p></div>
    <button class="subtle-link" id="backHome">← Volver al menú</button>`);
  $('#chooseSolo').onclick = showSoloSetup;
  $('#chooseMulti').onclick = showMultiplayerMenu;
  $('#backHome').onclick = showHome;
}
function showSoloSetup() {
  currentScreen = 'solo-setup';
  setView(`<div class="page-heading"><span class="eyebrow">PARTIDA INDIVIDUAL</span><h2>Contra los bots</h2><p>Jugarás en una mesa de cuatro: tú y tres rivales controlados por el juego.</p></div>
    <div class="panel"><div class="form-grid">
      <div class="field"><label for="soloCategory">CATEGORÍA</label><select id="soloCategory">${CATEGORIES.map(c=>`<option value="${c.id}">${c.emoji} ${c.label}</option>`).join('')}</select></div>
      <div class="field"><label for="soloLives">VIDAS INICIALES</label><select id="soloLives"><option>3</option><option selected>5</option><option>10</option><option>20</option><option value="custom">Personalizar…</option></select></div>
      <div class="field hidden" id="soloCustomWrap"><label for="soloCustomLives">NÚMERO DE VIDAS</label><input id="soloCustomLives" type="number" min="1" max="100" value="7"></div>
    </div><div class="button-row"><button class="primary-button" id="startSolo">EMPEZAR PARTIDA ↗</button><button class="secondary-button" id="soloBack">Volver</button></div></div>`);
  $('#soloLives').onchange = e => $('#soloCustomWrap').classList.toggle('hidden', e.target.value !== 'custom');
  $('#startSolo').onclick = () => {
    let lives = $('#soloLives').value === 'custom' ? Number($('#soloCustomLives').value) : Number($('#soloLives').value);
    if (!Number.isInteger(lives) || lives < 1 || lives > 100) return notify('Elige entre 1 y 100 vidas.');
    startSolo($('#soloCategory').value, lives);
  };
  $('#soloBack').onclick = showPlayModes;
}
function showMultiplayerMenu() {
  currentScreen = 'multi-menu'; setView(`<div class="page-heading"><span class="eyebrow">MULTIJUGADOR ONLINE</span><h2>Juega con amigos</h2><p>Únete a una mesa que esté esperando o crea una privada y comparte el código.</p></div>
    ${!backendReady ? '<div class="inline-note">El modo online necesita conectar una base de datos gratuita de Supabase. El modo individual ya funciona. Sigue los pasos del archivo README incluido en el proyecto para activar las salas online.</div>' : ''}
    <div class="choice-grid"><button class="choice-card" id="searchServers"><span class="choice-emoji">🔎</span><strong>Buscar servidor</strong><small>Ver salas públicas o entrar con un código privado.</small></button><button class="choice-card" id="createServer"><span class="choice-emoji">➕</span><strong>Crear servidor</strong><small>Elige la categoría, el tamaño de la mesa y las vidas.</small></button></div>
    <button class="subtle-link" id="multiBack">← Volver a modos de juego</button>`);
  $('#searchServers').onclick = showServerSearch;
  $('#createServer').onclick = showCreateServer;
  $('#multiBack').onclick = showPlayModes;
}
function showCreateServer() {
  currentScreen = 'create-server';
  setView(`<div class="page-heading"><span class="eyebrow">NUEVA SALA</span><h2>Configura tu mesa</h2><p>El creador será el anfitrión y podrá empezar cuando estén todos listos.</p></div>
    ${!backendReady ? '<div class="inline-note">La creación online aún no está conectada. Completa la configuración de Supabase indicada en README para activar este botón.</div>' : ''}
    <div class="panel"><div class="form-grid">
      <div class="field"><label for="roomName">NOMBRE DE LA SALA</label><input id="roomName" maxlength="24" value="Mesa de ${escapeHTML(nickname)}" /></div>
      <div class="field"><label for="roomCapacity">JUGADORES EN LA MESA</label><select id="roomCapacity">${Array.from({length:11},(_,i)=>i+2).map(n=>`<option value="${n}" ${n===4?'selected':''}>${n} jugadores</option>`).join('')}</select></div>
      <div class="field"><label for="roomCategory">CATEGORÍA</label><select id="roomCategory">${CATEGORIES.map(c=>`<option value="${c.id}">${c.emoji} ${c.label}</option>`).join('')}</select></div>
      <div class="field"><label for="roomLives">VIDAS POR JUGADOR</label><select id="roomLives"><option>3</option><option selected>5</option><option>10</option><option>20</option><option value="custom">Personalizar…</option></select></div>
      <div class="field hidden" id="roomCustomWrap"><label for="roomCustomLives">VIDAS PERSONALIZADAS (1–100)</label><input id="roomCustomLives" type="number" min="1" max="100" value="7" /></div>
    </div><div class="toggle-row" style="margin-top:17px"><div><b style="font-size:13px">Sala pública</b><div class="muted small">Si la activas, aparecerá en Buscar servidor.</div></div><input class="toggle" id="roomPublic" type="checkbox" /></div>
    <div class="button-row"><button class="primary-button" id="createRoomNow" ${!backendReady?'disabled':''}>CREAR SALA ↗</button><button class="secondary-button" id="createBack">Volver</button></div></div>`);
  $('#roomLives').onchange = e => $('#roomCustomWrap').classList.toggle('hidden', e.target.value !== 'custom');
  $('#createRoomNow').onclick = createRemoteRoom;
  $('#createBack').onclick = showMultiplayerMenu;
}
function showServerSearch() {
  currentScreen = 'server-search';
  setView(`<div class="page-heading"><span class="eyebrow">ENCUENTRA UNA MESA</span><h2>Buscar servidor</h2><p>Las salas privadas no aparecen en la lista: necesitas el código que te pase el anfitrión.</p></div>
    <div class="panel"><div class="field"><label for="joinCode">CÓDIGO DE SALA PRIVADA</label><input id="joinCode" maxlength="6" placeholder="Ej. K7P9QX" style="text-transform:uppercase;letter-spacing:.18em;font-weight:800" /></div><div class="button-row"><button class="primary-button" id="joinByCode" ${!backendReady?'disabled':''}>ENTRAR CON CÓDIGO</button></div></div>
    <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h3 style="margin:0">Salas públicas</h3><button class="secondary-button" id="refreshServers">Actualizar</button></div><div id="publicServerList" class="server-list"><div class="empty-state">${backendReady?'Buscando salas…':'Conecta Supabase para buscar salas online.'}</div></div></div>
    <button class="subtle-link" id="searchBack">← Volver</button>`);
  $('#joinCode').addEventListener('input', e => e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,''));
  $('#joinByCode').onclick = () => joinRemoteRoom($('#joinCode').value.trim());
  $('#refreshServers').onclick = loadPublicRooms;
  $('#searchBack').onclick = showMultiplayerMenu;
  if (backendReady) loadPublicRooms();
}
function showRules() {
  currentScreen = 'rules';
  setView(`<div class="page-heading"><span class="eyebrow">REGLAS DE LA MESA</span><h2>Cómo se juega</h2><p>Las reglas son sencillas. Sobrevivir es lo difícil.</p></div>
    <div class="panel rule-list">
      <div class="rule"><span class="rule-number">1</span><p><b>Observa el objeto.</b><br/>Todos ven el mismo objeto y su categoría, pero no el precio.</p></div>
      <div class="rule"><span class="rule-number">2</span><p><b>Escribe tu apuesta.</b><br/>Cada jugador introduce cuánto cree que cuesta, en euros.</p></div>
      <div class="rule"><span class="rule-number">3</span><p><b>Gana quien más se acerque.</b><br/>Se compara cada respuesta con el precio secreto. La respuesta con menor diferencia gana la ronda.</p></div>
      <div class="rule"><span class="rule-number">4</span><p><b>El más alejado pierde una vida.</b><br/>Si hay empate en la mayor distancia, todos los empatados pierden una vida.</p></div>
      <div class="rule"><span class="rule-number">5</span><p><b>Último jugador en pie.</b><br/>Cuando te quedas sin vidas, quedas eliminado. Gana quien siga con vidas al final.</p></div>
    </div><div class="inline-note">Los precios de esta versión son valores fijos creados para el juego. No representan necesariamente precios reales de tiendas.</div>
    <button class="primary-button" id="rulesPlay" style="margin-top:17px">¡LO TENGO! JUGAR</button><br/><button class="subtle-link" id="rulesBack">← Volver al menú</button>`);
  $('#rulesPlay').onclick = showPlayModes; $('#rulesBack').onclick = showHome;
}
function showStats() {
  currentScreen = 'stats'; setActiveNav('stats');
  setView(`<div class="page-heading"><span class="eyebrow">TU PROGRESO</span><h2>Estadísticas</h2><p>Los récords de esta versión se guardan en este dispositivo.</p></div>
    <div class="stats-grid"><div class="stat-box"><strong>${stats.played}</strong><span>PARTIDAS</span></div><div class="stat-box"><strong>${stats.wins}</strong><span>VICTORIAS</span></div><div class="stat-box"><strong>${stats.roundWins}</strong><span>RONDAS GANADAS</span></div></div>
    <div class="panel"><h3>Consejo</h3><p class="muted small">No siempre gana quien apuesta más o menos. Piensa en el tipo de producto, sus materiales, su tamaño y para qué sirve.</p><button class="secondary-button" id="resetStats">Restablecer estadísticas</button></div>`);
  $('#resetStats').onclick = () => { if(confirm('¿Seguro que quieres borrar tus estadísticas de este dispositivo?')) { stats={played:0,wins:0,roundWins:0}; saveStats(); showStats(); } };
}
function showSettings() {
  currentScreen = 'settings'; setActiveNav('settings');
  setView(`<div class="page-heading"><span class="eyebrow">PERSONALIZACIÓN</span><h2>Ajustes</h2><p>Elige cómo apareces en la mesa.</p></div>
    <div class="panel"><div class="field"><label for="nicknameInput">TU NOMBRE DE JUGADOR</label><input id="nicknameInput" maxlength="18" value="${escapeHTML(nickname)}" placeholder="Escribe tu nombre" /></div><div class="button-row"><button class="primary-button" id="saveProfile">GUARDAR CAMBIOS</button></div></div>
    <div class="panel"><h3>Acerca del juego</h3><p class="muted small">El Precio al Milímetro · Prototipo 0.1<br/>Minijuego de estimación de precios. Diseñado para móvil y ordenador.</p></div>`);
  $('#saveProfile').onclick = () => { const name=$('#nicknameInput').value.trim(); if(name.length<2) return notify('El nombre debe tener al menos 2 caracteres.'); nickname=name.slice(0,18); localStorage.setItem('pa_name',nickname); notify('Nombre guardado.'); showSettings(); };
}
function startSolo(category, lives) {
  const names = [nickname, ...BOT_NAMES];
  soloGame = { mode:'solo', category, round:1, phase:'guess', item:getItem(category), used:[], players:names.map((name,i)=>({id:`p${i}`,name,isHuman:i===0,lives,active:true,guess:null,roundWins:0})), result:null, finished:false };
  soloGame.used.push(soloGame.item.id);
  renderSoloGame();
}
function getRemainingPlayers(players) { return players.filter(p=>p.active && p.lives>0); }
function hearts(lives) { return lives>0 ? `♥ ${lives}` : 'ELIMINADO'; }
function renderPlayers(players, localId = 'p0') {
  return `<div class="players-strip">${players.map(p=>`<div class="player-card ${p.id===localId?'you':''} ${!p.active?'out':''}"><div class="player-name">${p.id===localId?'★ ':''}${escapeHTML(p.name)}${p.id===localId?' (tú)':''}</div><div class="player-meta"><span class="lives">${p.active?`♥ ${p.lives}`:'Fuera'}</span><span>${p.roundWins||0} rondas</span></div></div>`).join('')}</div>`;
}
function renderSoloGame() {
  currentScreen='solo-game'; setActiveNav('play');
  if (!soloGame) return showPlayModes();
  const g=soloGame, item=g.item;
  if (g.phase==='guess') {
    const human=g.players[0];
    setView(`<div class="game-top"><span class="game-chip">RONDA ${g.round}</span><span class="game-chip">${escapeHTML(categoryName(g.category))}</span><span class="game-chip">${getRemainingPlayers(g.players).length} en la mesa</span></div>
      ${renderPlayers(g.players)}
      <section class="question-card"><span class="question-category">${escapeHTML(categoryName(item.category))}</span><div class="object-emoji">${item.emoji}</div><h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.description)}</p><p style="margin-top:12px;color:#d9d4fa">¿Cuál crees que es su precio?</p></section>
      <div class="panel"><div class="field"><label for="soloGuess">TU PRECIO (EN EUROS)</label><input class="guess-input" id="soloGuess" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Ej. 249,99" /></div><div class="guess-help">Puedes usar decimales. No podrás cambiar tu respuesta después de enviarla.</div><div class="button-row"><button class="primary-button" id="submitSoloGuess">CONFIRMAR PRECIO ↗</button><button class="secondary-button" id="quitSolo">Salir</button></div></div>`);
    $('#submitSoloGuess').onclick=submitSoloGuess;
    $('#soloGuess').addEventListener('keydown',e=>{if(e.key==='Enter')submitSoloGuess();});
    $('#quitSolo').onclick=()=>{if(confirm('¿Quieres abandonar esta partida?')){soloGame=null;showPlayModes();}};
  } else if (g.phase==='results') {
    const result=g.result;
    const banner=result.humanLost?`<div class="status-banner bad">Te has alejado más: pierdes una vida.</div>`:result.humanWon?`<div class="status-banner">¡Has ganado la ronda! Eres quien más se ha acercado.</div>`:`<div class="status-banner neutral">Esta ronda la gana ${escapeHTML(result.closestNames.join(', '))}.</div>`;
    setView(`<div class="game-top"><span class="game-chip">RONDA ${g.round} · RESULTADOS</span><span class="game-chip">Precio real: ${money(item.price)}</span></div>${renderPlayers(g.players)}
      <div class="panel"><h3>Resultado de la ronda</h3><p class="muted small">El precio secreto era <b style="color:var(--lime)">${money(item.price)}</b>.</p>${banner}<div class="results-list">${result.rows.map(row=>`<div class="result-row ${row.closest?'winner':''} ${row.furthest?'loser':''}"><b>${escapeHTML(row.name)} ${row.human?'(tú)':''}</b><span class="result-price">${money(row.guess)}</span><span class="result-diff">Diferencia: ${money(row.diff)}</span></div>`).join('')}</div></div>
      ${g.finished?`<div class="panel"><h3>${g.winner==='human'?'🏆 ¡Has ganado la partida!':'Partida terminada'}</h3><p class="muted small">${g.winner==='human'?'Has sobrevivido a todos los bots.':'Se acabaron tus vidas. ¡Inténtalo otra vez!'}</p><button class="primary-button" id="soloAgain">JUGAR OTRA VEZ</button> <button class="secondary-button" id="soloMenu">MENÚ</button></div>`:`<div class="button-row"><button class="primary-button" id="nextSoloRound">SIGUIENTE RONDA ↗</button><button class="secondary-button" id="quitSolo">Salir</button></div>`}`);
    if(g.finished){$('#soloAgain').onclick=()=>showSoloSetup();$('#soloMenu').onclick=()=>{soloGame=null;showHome();};}
    else{$('#nextSoloRound').onclick=nextSoloRound;$('#quitSolo').onclick=()=>{soloGame=null;showPlayModes();};}
  }
}
function parsePrice(value) {
  const normalized=String(value).trim().replace(',', '.');
  if(!normalized) return NaN;
  const amount=Number(normalized);
  return Number.isFinite(amount)&&amount>=0&&amount<=100000000?Math.round(amount*100)/100:NaN;
}
function botGuess(price, spread) {
  const sign=Math.random()<.5?-1:1;
  const pct=(.025+Math.random()*.95)*spread;
  const fixed=(Math.random()-.5)*Math.min(price*.08,30);
  return Math.max(0,Math.round((price*(1+sign*pct)+fixed)*100)/100);
}
function submitSoloGuess() {
  if(!soloGame||soloGame.phase!=='guess')return;
  const guess=parsePrice($('#soloGuess').value); if(!Number.isFinite(guess))return notify('Escribe un precio válido.');
  const g=soloGame; g.players[0].guess=guess;
  g.players.slice(1).forEach((bot,i)=>bot.guess=botGuess(g.item.price,BOT_SPREADS[i]));
  resolveSoloRound();
}
function resolveSoloRound() {
  const g=soloGame, active=getRemainingPlayers(g.players);
  const rows=active.map(p=>({...p,diff:Math.abs(p.guess-g.item.price)}));
  const min=Math.min(...rows.map(r=>r.diff)), max=Math.max(...rows.map(r=>r.diff));
  const closest=rows.filter(r=>Math.abs(r.diff-min)<.005), furthest=rows.filter(r=>Math.abs(r.diff-max)<.005);
  closest.forEach(r=>{const p=g.players.find(x=>x.id===r.id);p.roundWins++;});
  furthest.forEach(r=>{const p=g.players.find(x=>x.id===r.id);p.lives=Math.max(0,p.lives-1);if(p.lives===0)p.active=false;});
  const remaining=getRemainingPlayers(g.players);
  g.result={rows:rows.map(r=>({...r,closest:closest.some(c=>c.id===r.id),furthest:furthest.some(f=>f.id===r.id)})).sort((a,b)=>a.diff-b.diff),closestNames:closest.map(x=>x.name),humanLost:furthest.some(x=>x.id==='p0'),humanWon:closest.some(x=>x.id==='p0')};
  if(g.result.humanWon)stats.roundWins++;
  if(remaining.length<=1){g.finished=true;g.winner=remaining[0]?.id==='p0'?'human':remaining[0]?.name||'bots';g.result.humanLost=g.players[0].lives<=0;stats.played++;if(g.winner==='human')stats.wins++;saveStats();}
  g.phase='results';renderSoloGame();
}
function nextSoloRound() {
  const g=soloGame;
  if(g.finished)return;
  g.round++;g.item=getItem(g.category,g.item.id);g.used.push(g.item.id);
  g.players.forEach(p=>p.guess=null);
  g.phase='guess';g.result=null;renderSoloGame();
}
function makeCode(length=6) { const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let code='';for(let i=0;i<length;i++)code+=chars[Math.floor(Math.random()*chars.length)];return code; }
async function ensureSignedIn() {
  if(!supabase)throw new Error('El modo online todavía no está configurado.');
  const {data:{session},error}=await supabase.auth.getSession(); if(error)throw error;
  if(session?.user)return session.user;
  const {data,error:signError}=await supabase.auth.signInAnonymously(); if(signError)throw signError;
  return data.user;
}
async function createRemoteRoom() {
  try {
    const livesSelect=$('#roomLives').value;
    const lives=livesSelect==='custom'?Number($('#roomCustomLives').value):Number(livesSelect);
    const maxPlayers=Number($('#roomCapacity').value), category=$('#roomCategory').value;
    const roomName=$('#roomName').value.trim().slice(0,24)||`Mesa de ${nickname}`;
    if(!Number.isInteger(lives)||lives<1||lives>100)return notify('Las vidas deben estar entre 1 y 100.');
    const user=await ensureSignedIn();
    let created=null;
    for(let i=0;i<4&&!created;i++){
      const code=makeCode();
      const {data,error}=await supabase.from('rooms').insert({code,room_name:roomName,host_id:user.id,is_public:$('#roomPublic').checked,max_players:maxPlayers,category,starting_lives:lives,status:'waiting',phase:'lobby',round_number:0}).select().single();
      if(!error)created=data; else if(error.code !== '23505') throw error;
    }
    if(!created)throw new Error('No se pudo crear un código de sala. Inténtalo otra vez.');
    const {data:player,error:playerError}=await supabase.from('room_players').insert({room_id:created.id,user_id:user.id,nickname,lives,active:true,is_host:true,round_wins:0}).select().single();
    if(playerError)throw playerError;
    remoteRoom=created;remotePlayerId=player.id;localStorage.setItem('pa_room_id',created.id);
    await refreshRemoteRoom();subscribeToRoom();renderRemoteLobby();
  } catch(error) { console.error(error);notify(error.message||'No se pudo crear la sala.'); }
}
async function joinRemoteRoom(code) {
  if(!/^[A-Z0-9]{6}$/.test(code)){return notify('Escribe un código de 6 caracteres.');}
  try{
    const user=await ensureSignedIn();
    const {data,error}=await supabase.rpc('join_room_by_code',{p_code:code,p_nickname:nickname});
    if(error)throw error;
    const joined=Array.isArray(data)?data[0]:data;
    if(!joined?.room_id)throw new Error('No se pudo encontrar esa sala.');
    remotePlayerId=joined.player_id;localStorage.setItem('pa_room_id',joined.room_id);
    await refreshRemoteRoom(joined.room_id);subscribeToRoom();renderRemoteRoom();
  }catch(error){console.error(error);notify(error.message||'No se pudo entrar en la sala.');}
}
async function loadPublicRooms() {
  const container=$('#publicServerList'); if(!container)return;
  if(!supabase){container.innerHTML='<div class="empty-state">El modo online no está configurado todavía.</div>';return;}
  container.innerHTML='<div class="empty-state">Buscando salas…</div>';
  try{
    await ensureSignedIn();
    const {data,error}=await supabase.from('rooms').select('id,code,room_name,max_players,category,starting_lives,created_at').eq('is_public',true).eq('status','waiting').order('created_at',{ascending:false}).limit(20);
    if(error)throw error;
    if(!data.length){container.innerHTML='<div class="empty-state">No hay salas públicas abiertas. ¡Crea una o entra con un código privado!</div>';return;}
    const fragments=[];
    for(const room of data){
      const {count,error:countError}=await supabase.from('room_players').select('*',{count:'exact',head:true}).eq('room_id',room.id);
      fragments.push(`<div class="server-row"><div class="server-info"><b>${escapeHTML(room.room_name)}</b><small>${escapeHTML(categoryName(room.category))} · ${countError?'?':count}/${room.max_players} jugadores · ${room.starting_lives} vidas</small></div><button class="secondary-button" data-join-public="${room.code}">Entrar</button></div>`);
    }
    container.innerHTML=fragments.join('');container.querySelectorAll('[data-join-public]').forEach(button=>button.onclick=()=>joinRemoteRoom(button.dataset.joinPublic));
  }catch(error){console.error(error);container.innerHTML='<div class="empty-state">No se pudieron cargar las salas. Comprueba la configuración de Supabase.</div>';}
}
async function refreshRemoteRoom(roomId=remoteRoom?.id) {
  if(!roomId)throw new Error('No hay una sala seleccionada.');
  const [{data:room,error:roomError},{data:players,error:playersError}]=await Promise.all([
    supabase.from('rooms').select('*').eq('id',roomId).single(),
    supabase.from('room_players').select('*').eq('room_id',roomId).order('joined_at',{ascending:true})
  ]);
  if(roomError)throw roomError;if(playersError)throw playersError;
  remoteRoom=room;remotePlayers=players;
  const currentUser=(await supabase.auth.getUser()).data.user;
  const me=players.find(p=>p.user_id===currentUser?.id);
  if(me)remotePlayerId=me.id;
  return room;
}
function subscribeToRoom() {
  if(realtimeChannel)supabase.removeChannel(realtimeChannel);
  if(!remoteRoom)return;
  realtimeChannel=supabase.channel(`precio-room-${remoteRoom.id}`)
    .on('postgres_changes',{event:'*',schema:'public',table:'rooms',filter:`id=eq.${remoteRoom.id}`},async()=>{await refreshAndRenderRemote();})
    .on('postgres_changes',{event:'*',schema:'public',table:'room_players',filter:`room_id=eq.${remoteRoom.id}`},async()=>{await refreshAndRenderRemote();})
    .subscribe(status=>{if(status==='SUBSCRIBED')console.info('Sala conectada en tiempo real.');});
}
async function refreshAndRenderRemote() {
  try{await refreshRemoteRoom();renderRemoteRoom();if(remoteRoom.phase==='guess'&&remoteRoom.host_id===(await supabase.auth.getUser()).data.user?.id)await maybeResolveRemoteRound();}
  catch(error){console.error(error);}
}
function renderRemoteLobby() {
  if(!remoteRoom)return;
  currentScreen='remote-lobby';setActiveNav('play');
  const isHost=remoteRoom.host_id===remotePlayers.find(p=>p.id===remotePlayerId)?.user_id;
  const full=remotePlayers.length>=remoteRoom.max_players;
  setView(`<div class="page-heading"><span class="eyebrow">SALA ${remoteRoom.is_public?'PÚBLICA':'PRIVADA'}</span><h2>${escapeHTML(remoteRoom.room_name)}</h2><p>Comparte el código para que tus amigos entren a la misma mesa.</p></div>
    <div class="panel" style="text-align:center"><span class="muted small">CÓDIGO DE INVITACIÓN</span><div style="font:700 36px 'Space Grotesk';letter-spacing:.18em;color:var(--lime);margin:7px 0 12px">${remoteRoom.code}</div><button class="secondary-button" id="copyRoomCode">Copiar código</button> <button class="secondary-button" id="shareRoom">Compartir</button></div>
    <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">Jugadores</h3><span class="game-chip">${remotePlayers.length}/${remoteRoom.max_players}</span></div><div class="server-list">${remotePlayers.map(p=>`<div class="server-row"><div class="server-info"><b>${escapeHTML(p.nickname)} ${p.is_host?'👑':''}</b><small>${p.is_host?'Anfitrión':'Jugador'}</small></div><span class="lives">♥ ${p.lives}</span></div>`).join('')}</div></div>
    <div class="panel"><h3>Reglas de la sala</h3><p class="muted small">Categoría: <b>${escapeHTML(categoryName(remoteRoom.category))}</b><br/>Vidas iniciales: <b>${remoteRoom.starting_lives}</b><br/>Máximo de jugadores: <b>${remoteRoom.max_players}</b></p>${isHost?`<button class="primary-button" id="startRemoteGame" ${remotePlayers.length<2?'disabled':''}>EMPEZAR PARTIDA ↗</button><p class="muted small" style="margin:9px 0 0">Necesitas al menos 2 jugadores para empezar.</p>`:'<div class="inline-note">Esperando a que el anfitrión empiece la partida…</div>'}</div>
    <button class="subtle-link" id="leaveRoom">Salir de la sala</button>`);
  $('#copyRoomCode').onclick=()=>navigator.clipboard?.writeText(remoteRoom.code).then(()=>notify('Código copiado.')).catch(()=>notify(`Código: ${remoteRoom.code}`));
  $('#shareRoom').onclick=()=>{const text=`¡Únete a mi partida de El Precio al Milímetro! Código: ${remoteRoom.code}`;if(navigator.share)navigator.share({title:'El Precio al Milímetro',text}).catch(()=>{});else navigator.clipboard?.writeText(text).then(()=>notify('Invitación copiada.'));};
  if(isHost)$('#startRemoteGame').onclick=startRemoteGame;
  $('#leaveRoom').onclick=leaveRemoteRoom;
}
function renderRemoteRoom() {
  if(!remoteRoom)return;
  if(remoteRoom.phase==='lobby'||remoteRoom.status==='waiting')return renderRemoteLobby();
  currentScreen='remote-game';setActiveNav('play');
  const me=remotePlayers.find(p=>p.id===remotePlayerId);
  const isHost=remoteRoom.host_id===me?.user_id;
  const item=remoteRoom.current_item;
  if(!item)return renderRemoteLobby();
  if(remoteRoom.phase==='guess'||remoteRoom.phase==='resolving'){
    const submitted=me?.guess!==null&&me?.guess!==undefined;
    setView(`<div class="game-top"><span class="game-chip">RONDA ${remoteRoom.round_number}</span><span class="game-chip">${escapeHTML(categoryName(remoteRoom.category))}</span><span class="game-chip">${remotePlayers.filter(p=>p.active).length} en la mesa</span></div>${renderPlayers(remotePlayers.map(p=>({...p,name:p.nickname})),remotePlayerId)}
      <section class="question-card"><span class="question-category">${escapeHTML(categoryName(item.category))}</span><div class="object-emoji">${item.emoji}</div><h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.description)}</p><p style="margin-top:12px;color:#d9d4fa">¿Cuál crees que es su precio?</p></section>
      <div class="panel">${submitted?`<div class="status-banner neutral">Tu respuesta (${money(me.guess)}) está enviada. Esperando al resto de jugadores…</div>`:`<div class="field"><label for="remoteGuess">TU PRECIO (EN EUROS)</label><input class="guess-input" id="remoteGuess" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Ej. 249,99" /></div><div class="button-row"><button class="primary-button" id="submitRemoteGuess">CONFIRMAR PRECIO ↗</button></div>`}<p class="muted small" style="margin:12px 0 0">${remotePlayers.filter(p=>p.active&&p.guess!==null).length} de ${remotePlayers.filter(p=>p.active).length} respuestas recibidas.</p></div>
      ${isHost?'<p class="muted small">Como anfitrión, la ronda se resolverá cuando todos los jugadores activos hayan respondido.</p>':''}`);
    if(!submitted){$('#submitRemoteGuess').onclick=submitRemoteGuess;$('#remoteGuess').addEventListener('keydown',e=>{if(e.key==='Enter')submitRemoteGuess();});}
  } else if(remoteRoom.phase==='results'||remoteRoom.phase==='finished'){
    const result=remoteRoom.last_round_result||{};
    const rows=result.rows||[];
    const didLose=(result.furthest_ids||[]).includes(remotePlayerId);
    const didWin=(result.closest_ids||[]).includes(remotePlayerId);
    const banner=didLose?'<div class="status-banner bad">Te has alejado más: pierdes una vida.</div>':didWin?'<div class="status-banner">¡Has ganado la ronda! Eres quien más se ha acercado.</div>':'<div class="status-banner neutral">Ronda terminada. ¡Comprueba los resultados!</div>';
    setView(`<div class="game-top"><span class="game-chip">RONDA ${remoteRoom.round_number} · RESULTADOS</span><span class="game-chip">Precio real: ${money(item.price)}</span></div>${renderPlayers(remotePlayers.map(p=>({...p,name:p.nickname})),remotePlayerId)}
      <div class="panel"><h3>Resultado de la ronda</h3><p class="muted small">El precio secreto era <b style="color:var(--lime)">${money(item.price)}</b>.</p>${banner}<div class="results-list">${rows.map(r=>`<div class="result-row ${(result.closest_ids||[]).includes(r.player_id)?'winner':''} ${(result.furthest_ids||[]).includes(r.player_id)?'loser':''}"><b>${escapeHTML(r.nickname)}</b><span class="result-price">${money(r.guess)}</span><span class="result-diff">Diferencia: ${money(r.diff)}</span></div>`).join('')}</div></div>
      ${remoteRoom.phase==='finished'?`<div class="panel"><h3>${result.winner_id===remotePlayerId?'🏆 ¡Has ganado la partida!':'Partida terminada'}</h3><p class="muted small">${escapeHTML(result.winner_name||'La partida ha terminado.')}</p><button class="primary-button" id="remoteMenu">VOLVER AL MENÚ</button></div>`:isHost?'<button class="primary-button" id="remoteNextRound">SIGUIENTE RONDA ↗</button>':'<div class="inline-note">Esperando al anfitrión para empezar la siguiente ronda…</div>'}`);
    if(remoteRoom.phase==='finished')$('#remoteMenu').onclick=leaveRemoteRoom;
    else if(isHost)$('#remoteNextRound').onclick=startNextRemoteRound;
  }
}
async function startRemoteGame() {
  try{
    if(remotePlayers.length<2)return notify('Necesitas al menos 2 jugadores.');
    const item=getItem(remoteRoom.category);
    const {error}=await supabase.from('rooms').update({status:'playing',phase:'guess',round_number:1,current_item:item,last_round_result:null}).eq('id',remoteRoom.id);
    if(error)throw error;
    const {error:playerError}=await supabase.from('room_players').update({lives:remoteRoom.starting_lives,active:true,guess:null,round_wins:0}).eq('room_id',remoteRoom.id);
    if(playerError)throw playerError;
    await refreshRemoteRoom();renderRemoteRoom();
  }catch(error){console.error(error);notify(error.message||'No se pudo iniciar la partida.');}
}
async function submitRemoteGuess() {
  const amount=parsePrice($('#remoteGuess').value);if(!Number.isFinite(amount))return notify('Escribe un precio válido.');
  try{
    const {error}=await supabase.rpc('submit_guess',{p_room_id:remoteRoom.id,p_guess:amount});
    if(error)throw error;
    await refreshRemoteRoom();renderRemoteRoom();
    const me=remotePlayers.find(p=>p.id===remotePlayerId);
    if(me?.is_host)await maybeResolveRemoteRound();
  }catch(error){console.error(error);notify(error.message||'No se pudo enviar la respuesta.');}
}
async function maybeResolveRemoteRound() {
  if(resolvingRemoteRound||!remoteRoom||remoteRoom.phase!=='guess')return;
  const active=remotePlayers.filter(p=>p.active&&p.lives>0);
  if(!active.length||active.some(p=>p.guess===null||p.guess===undefined))return;
  resolvingRemoteRound=true;
  try{
    const item=remoteRoom.current_item;
    const rows=active.map(p=>({player_id:p.id,nickname:p.nickname,guess:Number(p.guess),diff:Math.abs(Number(p.guess)-Number(item.price))}));
    const min=Math.min(...rows.map(r=>r.diff)),max=Math.max(...rows.map(r=>r.diff));
    const closest=rows.filter(r=>Math.abs(r.diff-min)<.005),furthest=rows.filter(r=>Math.abs(r.diff-max)<.005);
    for(const row of closest){const p=remotePlayers.find(x=>x.id===row.player_id);await supabase.from('room_players').update({round_wins:(p.round_wins||0)+1}).eq('id',p.id);}
    for(const row of furthest){const p=remotePlayers.find(x=>x.id===row.player_id);const lives=Math.max(0,p.lives-1);await supabase.from('room_players').update({lives,active:lives>0}).eq('id',p.id);}
    await refreshRemoteRoom();
    const remaining=remotePlayers.filter(p=>p.active&&p.lives>0);
    const winner=remaining.length===1?remaining[0]:null;
    const result={rows:rows.sort((a,b)=>a.diff-b.diff),closest_ids:closest.map(r=>r.player_id),furthest_ids:furthest.map(r=>r.player_id),winner_id:winner?.id||null,winner_name:winner?.nickname||null};
    const {error}=await supabase.from('rooms').update({phase:winner?'finished':'results',status:winner?'finished':'playing',last_round_result:result}).eq('id',remoteRoom.id);
    if(error)throw error;
    await refreshRemoteRoom();renderRemoteRoom();
  }catch(error){console.error(error);notify('No se pudo calcular la ronda. El anfitrión puede volver a intentarlo.');}
  finally{resolvingRemoteRound=false;}
}
async function startNextRemoteRound() {
  try{
    const item=getItem(remoteRoom.category,remoteRoom.current_item?.id);
    const {error:playersError}=await supabase.from('room_players').update({guess:null}).eq('room_id',remoteRoom.id).eq('active',true);
    if(playersError)throw playersError;
    const {error}=await supabase.from('rooms').update({phase:'guess',round_number:remoteRoom.round_number+1,current_item:item,last_round_result:null}).eq('id',remoteRoom.id);
    if(error)throw error;
    await refreshRemoteRoom();renderRemoteRoom();
  }catch(error){console.error(error);notify(error.message||'No se pudo iniciar la siguiente ronda.');}
}
async function leaveRemoteRoom() {
  try{
    if(realtimeChannel){await supabase.removeChannel(realtimeChannel);realtimeChannel=null;}
    if(remoteRoom && remoteRoom.host_id === (await supabase.auth.getUser()).data.user?.id) {
      await supabase.from('rooms').delete().eq('id', remoteRoom.id);
    } else if(remotePlayerId) {
      await supabase.from('room_players').delete().eq('id',remotePlayerId);
    }
  }catch(error){console.warn(error);}
  remoteRoom=null;remotePlayers=[];remotePlayerId=null;localStorage.removeItem('pa_room_id');showHome();
}

// UI routing
$('#brandHome').onclick=()=>{if(remoteRoom)notify('Sal de la sala antes de volver al menú.');else showHome();};
$('#profileButton').onclick=showSettings;
document.querySelectorAll('.nav-button').forEach(button=>button.addEventListener('click',()=>{
  if(remoteRoom&&['remote-lobby','remote-game'].includes(currentScreen)){notify('Sal de la sala antes de cambiar de sección.');return;}
  if(button.dataset.nav==='home')showHome();if(button.dataset.nav==='play')showPlayModes();if(button.dataset.nav==='stats')showStats();if(button.dataset.nav==='settings')showSettings();
}));

async function init() {
  updateConnectionStatus();updateHomeStats();showHome();
  if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js').catch(console.warn);
  if(supabase){
    try{
      await ensureSignedIn();
      $('#connectionStatus').classList.add('online');$('#connectionStatus').innerHTML='<i></i> Online conectado';
      const savedRoom=localStorage.getItem('pa_room_id');
      if(savedRoom){try{await refreshRemoteRoom(savedRoom);subscribeToRoom();renderRemoteRoom();}catch{localStorage.removeItem('pa_room_id');}}
    }catch(error){console.error(error);$('#connectionStatus').innerHTML='<i></i> Online sin conexión';}
  }
}
init();
