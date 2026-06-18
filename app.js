function validateHeight(v) {
  if (!v && v !== 0) return '';
  if (v < 50) return 'рост не может быть меньше 50 см';
  if (v > 250) return 'рост не может быть больше 250 см';
  return null;
}

function validateWeight(v) {
  if (!v && v !== 0) return '';
  if (v < 20) return 'вес не может быть меньше 20 кг';
  if (v > 300) return 'вес не может быть больше 300 кг';
  return null;
}

function calc() {
  var hInput = document.getElementById('height');
  var wInput = document.getElementById('weight');
  var hHint = document.getElementById('h-hint');
  var wHint = document.getElementById('w-hint');
  var val = document.getElementById('bmi-val');
  var cat = document.getElementById('bmi-cat');

  var hRaw = hInput.value;
  var wRaw = wInput.value;

  var h = hRaw !== '' ? parseFloat(hRaw) : null;
  var w = wRaw !== '' ? parseFloat(wRaw) : null;

  var hErr = h !== null ? validateHeight(h) : '';
  var wErr = w !== null ? validateWeight(w) : '';

  hHint.textContent = hErr || '';
  wHint.textContent = wErr || '';
  hInput.classList.toggle('error', hErr !== null && hErr !== '');
  wInput.classList.toggle('error', wErr !== null && wErr !== '');

  var ready = h !== null && w !== null && hErr === null && wErr === null;

  if (!ready) {
    val.textContent = '—';
    cat.textContent = '';
    val.style.color = '#839958';
    cat.style.color = '#839958';
    return;
  }

  var bmi = w / ((h / 100) * (h / 100));
  val.textContent = bmi.toFixed(1);

  var label, color;
  if (bmi < 16) {
    label = 'Выраженный дефицит массы';
    color = '#A32D2D';
  } else if (bmi < 18.5) {
    label = 'Недостаточная масса тела';
    color = '#D85A30';
  } else if (bmi < 25) {
    label = 'Норма';
    color = '#3B6D11';
  } else if (bmi < 30) {
    label = 'Избыточная масса тела';
    color = '#BA7517';
  } else if (bmi < 35) {
    label = 'Ожирение I степени';
    color = '#E24B4A';
  } else if (bmi < 40) {
    label = 'Ожирение II степени';
    color = '#A32D2D';
  } else {
    label = 'Ожирение III степени';
    color = '#501313';
  }

  val.style.color = color;
  cat.style.color = color;
  cat.textContent = label;
}