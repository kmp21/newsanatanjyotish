// ============================================
// FILE: js/timer-widget.js - UNIVERSAL COUNTDOWN TIMER
// ============================================

document.addEventListener("DOMContentLoaded", function() {
  console.log("⏰ Timer widget loaded");
  initializeAllTimers();
});

function initializeAllTimers() {
  // Find all timer elements
  const timers = document.querySelectorAll('[id^="timer-"], .countdown-timer[id]');
  
  if (timers.length === 0) {
      console.log("⏰ No timers found on this page");
      return;
  }
  
  console.log(`⏰ Found ${timers.length} timer(s)`);
  
  timers.forEach(timerElement => {
      const timerId = timerElement.id;
      if (!timerId) return;
      
      const pujaKey = timerId.replace('timer-', '');
      
      // Get target date from PUJAS or data attribute
      let targetDate = null;
      
      if (typeof PUJAS !== 'undefined' && PUJAS[pujaKey]) {
          targetDate = PUJAS[pujaKey].date;
          console.log(`📅 Timer ${timerId}: ${PUJAS[pujaKey].name} - ${targetDate}`);
      } else if (timerElement.dataset.date) {
          targetDate = timerElement.dataset.date;
      }
      
      if (targetDate) {
          startCountdown(timerElement, targetDate);
      }
  });
}

function startCountdown(timerElement, targetDate) {
  // Clear any existing interval
  if (timerElement.intervalId) {
      clearInterval(timerElement.intervalId);
  }
  
  function updateTimer() {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const distance = target - now;
      
      if (distance < 0) {
          // Timer expired
          timerElement.innerHTML = `
              <div style="background:#4CAF50; color:white; padding:10px; border-radius:8px; text-align:center;">
                  <i class="fas fa-bell"></i> Puja Started! Join Now
              </div>
          `;
          timerElement.classList.add('expired');
          clearInterval(timerElement.intervalId);
          return;
      }
      
      // Calculate time units
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Check if this is on booking page (compact) or template page (full)
      const isCompact = timerElement.classList.contains('compact-timer') || 
                       window.location.pathname.includes('puja-booking');
      
      if (isCompact) {
          // Compact timer for cards
          timerElement.innerHTML = `
              <div style="display:flex; justify-content:center; gap:12px; background:linear-gradient(135deg,#9B1C1C,#E67E22); color:white; padding:12px; border-radius:8px;">
                  <div style="text-align:center;"><span style="font-size:20px; font-weight:bold;">${days}</span><br><span style="font-size:11px;">Days</span></div>
                  <div style="text-align:center;"><span style="font-size:20px; font-weight:bold;">${hours}</span><br><span style="font-size:11px;">Hours</span></div>
                  <div style="text-align:center;"><span style="font-size:20px; font-weight:bold;">${minutes}</span><br><span style="font-size:11px;">Mins</span></div>
                  <div style="text-align:center;"><span style="font-size:20px; font-weight:bold;">${seconds}</span><br><span style="font-size:11px;">Secs</span></div>
              </div>
          `;
      } else {
          // Full timer for detail page
          timerElement.innerHTML = `
              <div style="display:flex; justify-content:center; gap:20px; background:linear-gradient(135deg,#9B1C1C,#E67E22); color:white; padding:20px; border-radius:12px;">
                  <div style="text-align:center; background:rgba(255,255,255,0.15); padding:10px; border-radius:8px; min-width:80px;">
                      <div style="font-size:36px; font-weight:bold; font-family:monospace;">${String(days).padStart(2,'0')}</div>
                      <div style="font-size:12px; text-transform:uppercase; opacity:0.9;">Days</div>
                  </div>
                  <div style="text-align:center; background:rgba(255,255,255,0.15); padding:10px; border-radius:8px; min-width:80px;">
                      <div style="font-size:36px; font-weight:bold; font-family:monospace;">${String(hours).padStart(2,'0')}</div>
                      <div style="font-size:12px; text-transform:uppercase; opacity:0.9;">Hours</div>
                  </div>
                  <div style="text-align:center; background:rgba(255,255,255,0.15); padding:10px; border-radius:8px; min-width:80px;">
                      <div style="font-size:36px; font-weight:bold; font-family:monospace;">${String(minutes).padStart(2,'0')}</div>
                      <div style="font-size:12px; text-transform:uppercase; opacity:0.9;">Mins</div>
                  </div>
                  <div style="text-align:center; background:rgba(255,255,255,0.15); padding:10px; border-radius:8px; min-width:80px;">
                      <div style="font-size:36px; font-weight:bold; font-family:monospace;">${String(seconds).padStart(2,'0')}</div>
                      <div style="font-size:12px; text-transform:uppercase; opacity:0.9;">Secs</div>
                  </div>
              </div>
          `;
      }
  }
  
  // Update immediately and then every second
  updateTimer();
  timerElement.intervalId = setInterval(updateTimer, 1000);
}

// Re-initialize timers when page content changes dynamically
const observer = new MutationObserver(function() {
  initializeAllTimers();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});