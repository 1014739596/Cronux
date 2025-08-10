(function(){
  // State
  let startTime = 0;
  let elapsed = 0; // in ms
  let timerId = null;
  const msToDisplay = (ms) => {
    const totalCentis = Math.floor(ms/10);
    const centis = totalCentis % 100;
    const totalSeconds = Math.floor(totalCentis/100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds/60);
    return {minutes, seconds, centis};
  };

  // Elements
  const $min = document.getElementById('minutes');
  const $sec = document.getElementById('seconds');
  const $cen = document.getElementById('centis');
  const $start = document.getElementById('startBtn');
  const $stop = document.getElementById('stopBtn');
  const $reset = document.getElementById('resetBtn');
  const $lap = document.getElementById('lapBtn');
  const $laps = document.getElementById('laps');

  function updateDisplay(ms){
    const t = msToDisplay(ms);
    $min.textContent = String(t.minutes).padStart(2,'0');
    $sec.textContent = String(t.seconds).padStart(2,'0');
    $cen.textContent = String(t.centis).padStart(2,'0');
  }

  function tick(){
    const now = performance.now();
    elapsed = now - startTime;
    updateDisplay(elapsed);
    timerId = requestAnimationFrame(tick);
  }

  function start(){
    if(timerId) return; // already running
    startTime = performance.now() - elapsed;
    timerId = requestAnimationFrame(tick);
    $start.disabled = true; $start.setAttribute('aria-pressed','true');
  }

  function stop(){
    if(!timerId) return;
    cancelAnimationFrame(timerId);
    timerId = null;
    // keep elapsed as-is
    $start.disabled = false; $start.setAttribute('aria-pressed','false');
  }

  function reset(){
    stop();
    elapsed = 0;
    updateDisplay(0);
    $laps.innerHTML = '';
  }

  function lap(){
    const t = msToDisplay(elapsed);
    const label = `${String(t.minutes).padStart(2,'0')}:${String(t.seconds).padStart(2,'0')}.${String(t.centis).padStart(2,'0')}`;
    const li = document.createElement('li');
    li.textContent = `${$laps.children.length + 1}. ${label}`;
    $laps.prepend(li);
  }

  // Events
  $start.addEventListener('click', start);
  $stop.addEventListener('click', stop);
  $reset.addEventListener('click', reset);
  $lap.addEventListener('click', lap);

  // Keyboard shortcuts: Space toggles start/stop, R resets
  window.addEventListener('keydown', function(e){
    if(e.code === 'Space'){
      e.preventDefault();
      if(timerId) stop(); else start();
    } else if(e.key.toLowerCase() === 'r'){
      reset();
    }
  });

  // Initialize
  updateDisplay(0);
})();
