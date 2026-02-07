let startTime;
let timerInterval;
let elapsedTime = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const categorySelect = document.getElementById('category');
const logList = document.getElementById('log');

function timeToString(time) {
  let hh = Math.floor(time / 3600000);
  let mm = Math.floor((time % 3600000) / 60000);
  let ss = Math.floor((time % 60000) / 1000);
  return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`;
}

function start() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.innerHTML = timeToString(elapsedTime);
  }, 1000);
  
  startBtn.disabled = true;
  stopBtn.disabled = false;
  categorySelect.disabled = true;
}

function stop() {
  clearInterval(timerInterval);
  
  // Add to log
  const li = document.createElement('li');
  li.className = 'log-item';
  li.innerHTML = `
    <span class="log-category">${categorySelect.value}</span>
    <span>${timeToString(elapsedTime)}</span>
  `;
  logList.prepend(li);

  // Reset
  elapsedTime = 0;
  display.innerHTML = "00:00:00";
  startBtn.disabled = false;
  stopBtn.disabled = true;
  categorySelect.disabled = false;
}

startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
