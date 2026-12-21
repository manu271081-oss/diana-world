/* Teatro de chistes, Diana World 2.9 */
(() => {
  'use strict';
  const jokes = [
 [
  "🐟",
  "¿Qué hace un pez en el ordenador?",
  "¡Nada por internet!"
 ],
 [
  "🐮",
  "¿Qué lees si una vaca te cuenta su vida?",
  "¡Una muu-moria!"
 ],
 [
  "🐱",
  "¿Cómo se despiden dos gatos?",
  "¡Hasta miañana!"
 ],
 [
  "🐘",
  "¿Por qué los elefantes no usan el ordenador?",
  "¡Porque les da miedo el ratón!"
 ],
 [
  "🦆",
  "¿Qué hace un pato con una pata levantada?",
  "¡Si levanta las dos, se cae!"
 ],
 [
  "🦉",
  "¿Qué le dice un búho a otro cuando llaman a la puerta?",
  "¿Quién? ¿Quién?"
 ],
 [
  "🐧",
  "¿Cómo va un pingüino a una fiesta elegante?",
  "¡De esmoquin, como siempre!"
 ],
 [
  "🐌",
  "¿Qué le dice un caracol a otro en una carrera?",
  "No corras tanto, que vamos con la casa a cuestas."
 ],
 [
  "🐝",
  "¿Qué hace una abeja en el gimnasio?",
  "¡Zum-ba!"
 ],
 [
  "🦖",
  "¿Cómo se llama un dinosaurio que duerme mucho?",
  "¡Dino-rmido!"
 ],
 [
  "🍅",
  "¿Qué le dice un tomate a otro en una carrera?",
  "¡Corre, que nos hacen salsa!"
 ],
 [
  "🥔",
  "¿Qué hace una patata en la playa?",
  "¡Se pone morena y acaba frita!"
 ],
 [
  "🍋",
  "¿Por qué el limón no quiso contar un chiste?",
  "¡Porque estaba de humor ácido!"
 ],
 [
  "🍇",
  "¿Qué le dice una uva verde a una morada?",
  "¡Respira, por favor!"
 ],
 [
  "🥚",
  "¿Por qué no puedes contarle un secreto a un huevo?",
  "¡Porque acaba cascándolo!"
 ],
 [
  "🍞",
  "¿Qué le dice una tostada a otra en la tostadora?",
  "¡Agárrate, que despegamos!"
 ],
 [
  "🥛",
  "¿Qué le dice una taza triste a otra?",
  "¿Me echas una manita? ¡Es que solo tengo un asa!"
 ],
 [
  "🧀",
  "¿Qué dice el queso cuando le hacen una foto?",
  "¿Y yo qué digo? ¿Patata?"
 ],
 [
  "📚",
  "¿Por qué el libro de mates estaba preocupado?",
  "¡Porque tenía muchos problemas!"
 ],
 [
  "✏️",
  "¿Por qué el lápiz sacó buena nota?",
  "¡Porque tenía una punta de listo!"
 ],
 [
  "🧦",
  "¿Qué se dicen dos calcetines al salir de la lavadora?",
  "¡Qué suerte! ¡Esta vez hemos vuelto los dos!"
 ],
 [
  "🚦",
  "¿Qué le dice un semáforo a un coche?",
  "¡No me mires, que me estoy cambiando!"
 ],
 [
  "🕒",
  "¿Por qué el reloj fue al gimnasio?",
  "¡Para ponerse en hora!"
 ],
 [
  "👟",
  "¿Qué le dice una zapatilla a la otra?",
  "¡No te desates de la risa!"
 ],
 [
  "🚪",
  "¿Qué le dice una puerta a otra?",
  "¡No te cierres en banda!"
 ],
 [
  "🌧️",
  "¿Qué le dice una nube a otra antes de llover?",
  "¡Tengo ganas de hacer pis!"
 ],
 [
  "🌙",
  "¿Qué le dice la Luna al Sol cuando amanece?",
  "Te toca. ¡Yo me voy a la cama!"
 ],
 [
  "☃️",
  "¿Qué le dice un muñeco de nieve a otro?",
  "¿Tú también hueles a zanahoria?"
 ],
 [
  "🫧",
  "¿Por qué la pompa de jabón no contó el final del chiste?",
  "¡Porque se partió de risa!"
 ],
 [
  "🎈",
  "¿Qué le dice un globo a otro en el desierto?",
  "¡Cuidado con el cactuuuus!"
 ]
];
  const key = 'dianaChistes29';
  const IDs = jokes.map((_, i) => i);
  let favorites = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) favorites = new Set(saved.filter(i => IDs.includes(i)));
  } catch {}
  const shuffle = ids => {
    const result = [...ids];
    for (let i = result.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [result[i], result[k]] = [result[k], result[i]];
    }
    return result;
  };
  let round = shuffle(IDs), cursor = 0;
  window.dwChistes29 = function () {
    const desc = 'Piensa el final y toca «Ver el remate» cuando quieras.';
    show('🎭 Teatro de chistes', '', desc, []);
    const scene = $('scene');
    scene.classList.add('dw29scene');
    const el = (type, cls, message, parent) => {
      const node = document.createElement(type);
      node.className = cls;
      if (message) node.textContent = message;
      parent.append(node);
      return node;
    };
    const stage = el('section', 'dw29stage', '', scene);
    stage.setAttribute('aria-label', 'Escenario del teatro');
    const live = el('div', 'dw29live', '', stage);
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    const number = el('div', 'dw29number', '', live);
    const star = el('div', 'dw29star', '', live);
    star.setAttribute('aria-hidden', 'true');
    const question = el('p', 'dw29question', '', live);
    const answer = el('p', 'dw29answer', '', live);
    const controls = el('div', 'dw29controls', '', stage);
    const revealBtn = control(controls, '✨ Ver el remate', () => {
      if (id() == null) return;
      revealed = true;
      render();
      if (speakBtn && !speakBtn.hidden) speakBtn.focus();
      else nextBtn.focus();
    });
    revealBtn.classList.add('dw29primary');
    const speech = window.speechSynthesis;
    const speakBtn = control(controls, '🔊 Escuchar', () => {
      const current = id();
      if (current == null || !speech || !window.SpeechSynthesisUtterance) return;
      speech.cancel();
      const phrase = new SpeechSynthesisUtterance(jokes[current][revealed ? 2 : 1]);
      const voices = speech.getVoices().filter(v => /^es(?:-|_)/i.test(v.lang));
      phrase.voice = voices.find(v => v.voiceURI === S.storyVoice) ||
        voices.find(v => /^es-ES$/i.test(v.lang) && /premium|enhanced|mejorada|natural/i.test(v.name)) ||
        voices.find(v => /^es-ES$/i.test(v.lang)) || voices[0] || null;
      phrase.lang = phrase.voice?.lang || 'es-ES';
      phrase.rate = 0.94;
      speech.speak(phrase);
    });
    const favBtn = control(controls, '☆ Guardar', () => {
      const current = id();
      if (current == null) return;
      if (favorites.has(current)) favorites.delete(current); else favorites.add(current);
      try { localStorage.setItem(key, JSON.stringify([...favorites])); } catch {}
      if (favoriteMode && !favorites.has(current)) {
        const previous = list.indexOf(current);
        list = [...favorites];
        favCursor = Math.min(previous, Math.max(0, list.length - 1));
        revealed = false;
        speech?.cancel();
      }
      render();
      if (favBtn.hidden) modeBtn.focus();
    });
    const nextBtn = control(controls, 'Otro chiste ➜', () => {
      if (favoriteMode && !list.length) return;
      if (favoriteMode) favCursor = (favCursor + 1) % list.length;
      else if (++cursor === round.length) {
        const last = round.at(-1);
        round = shuffle(IDs);
        if (round[0] === last) [round[0], round[1]] = [round[1], round[0]];
        cursor = 0;
      }
      revealed = false;
      speech?.cancel();
      render();
      revealBtn.focus();
    });
    const modeBtn = control(controls, '⭐ Mis favoritos', () => {
      favoriteMode = !favoriteMode;
      favCursor = 0;
      list = [...favorites];
      revealed = false;
      speech?.cancel();
      render();
    });
    let favoriteMode = false, list = [], favCursor = 0, revealed = false;
    function id() { return favoriteMode ? list[favCursor] : round[cursor]; }
    function render() {
      const current = id(), joke = jokes[current];
      number.textContent = favoriteMode
        ? (joke ? 'Favorito ' + (favCursor + 1) + ' de ' + list.length : 'El rincón de los favoritos')
        : 'Chiste ' + (cursor + 1) + ' de ' + jokes.length;
      star.textContent = joke ? joke[0] : '⭐';
      question.textContent = joke ? joke[1] : 'Tus chistes favoritos aparecerán aquí.';
      answer.textContent = revealed && joke ? joke[2] + ' 🎉' : '';
      answer.hidden = !revealed || !joke;
      revealBtn.hidden = !joke || revealed;
      speakBtn.hidden = !joke || !speech || !window.SpeechSynthesisUtterance;
      speakBtn.textContent = revealed ? '🔊 Oír el remate' : '🔊 Escuchar';
      favBtn.hidden = !joke;
      favBtn.textContent = favorites.has(current) ? '★ Guardado' : '☆ Guardar';
      favBtn.setAttribute('aria-pressed', String(favorites.has(current)));
      nextBtn.hidden = !joke || (favoriteMode && list.length === 1);
      modeBtn.textContent = favoriteMode ? '🎭 Todos los chistes' : '⭐ Mis favoritos';
      $('desc').textContent = joke ? desc : 'Pulsa «☆ Guardar» en los chistes que más te hagan reír.';
    }
    control($('actions'), '🌳 Bosque', forest20);
    render();
  };
})();
