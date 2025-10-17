// Utility: clamp
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

// Page load animations
document.addEventListener('DOMContentLoaded', () => {
  // Initialize interactive elements first
  initializeInteractiveElements();
  
  // Then add animations
  setTimeout(() => {
    animateCards();
    setupScrollReveal();
  }, 100);
});

function initializeInteractiveElements() {
  // Initialize theme toggle first
  initializeThemeToggle();
  
  // Remove any existing progress overlays
  setTimeout(() => {
    const existingOverlays = document.querySelectorAll('.slider-progress-overlay');
    existingOverlays.forEach(overlay => overlay.remove());
  }, 100);
  
  // Add quiz page animations
  setTimeout(() => {
    const quizQuestions = document.querySelectorAll('.quiz-form .q');
    quizQuestions.forEach((question, index) => {
      question.style.opacity = '0';
      question.style.transform = 'translateY(30px)';
      setTimeout(() => {
        question.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        question.style.opacity = '1';
        question.style.transform = 'translateY(0)';
      }, index * 150);
    });
    
    // Add radio button animations
    const radioButtons = document.querySelectorAll('.quiz-form input[type="radio"]');
    radioButtons.forEach(radio => {
      radio.addEventListener('change', function() {
        const label = this.closest('label');
        label.style.transform = 'scale(1.02)';
        label.style.background = 'color-mix(in srgb, var(--sky), transparent 85%)';
        setTimeout(() => {
          label.style.transform = 'scale(1)';
        }, 200);
      });
    });
  }, 200);
  
  // Add homepage animations
  setTimeout(() => {
    // Animate stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      setTimeout(() => {
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * 100);
    });
    
    // Animate feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      setTimeout(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 500 + index * 150);
    });
    
    // Animate CTA section
    const ctaContent = document.querySelector('.cta-content');
    if (ctaContent) {
      ctaContent.style.opacity = '0';
      ctaContent.style.transform = 'translateY(30px)';
      setTimeout(() => {
        ctaContent.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        ctaContent.style.opacity = '1';
        ctaContent.style.transform = 'translateY(0)';
      }, 1200);
    }
  }, 300);
  
  // Initialize all interactive elements without animation interference
  const pace = document.getElementById('pace');
  const paceVal = document.getElementById('paceVal');
  const c = document.getElementById('kpiComprehension');
  const e = document.getElementById('kpiEngagement');
  const q = document.getElementById('kpiEquity');
  
  if (pace && paceVal && c && e && q) {
    function updateAdaptive(v) {
      const paceStr = v < 33 ? 'Slow' : (v > 66 ? 'Fast' : 'Medium');
      paceVal.textContent = paceStr;
      const comp = 80 - Math.abs(50 - v) * 0.9;
      const eng = 60 + Math.sin(v/100 * Math.PI) * 30;
      const eqt = 50 + (50 - Math.abs(50 - v)) * 0.6;
      c.style.width = clamp(comp, 5, 100) + '%';
      e.style.width = clamp(eng, 5, 100) + '%';
      q.style.width = clamp(eqt, 5, 100) + '%';
    }
    pace.addEventListener('input', e => updateAdaptive(Number(e.target.value)));
    updateAdaptive(Number(pace.value));
  }
  
  // Healthcare risk demo
  const symBoxes = document.querySelectorAll('.sym');
  const riskScore = document.getElementById('riskScore');
  const recommendation = document.getElementById('recommendation');
  
  if (symBoxes.length > 0 && riskScore && recommendation) {
    function updateTriage() {
      let score = 0;
      symBoxes.forEach(cb => { if (cb.checked) score += 20; });
      riskScore.textContent = score;
      const rec = score >= 60 ? 'Seek medical care/online consultation immediately'
                : score >= 40 ? 'Recommend clinic visit or remote consultation'
                : score > 0 ? 'Monitor at home and self-manage' : '—';
      recommendation.textContent = rec;
    }
    symBoxes.forEach(cb => cb.addEventListener('change', updateTriage));
    updateTriage();
  }
  
  // Life management demo
  const priority = document.getElementById('priority');
  const priorityVal = document.getElementById('priorityVal');
  const scheduleList = document.getElementById('scheduleList');
  const homeEnergy = document.getElementById('homeEnergy');
  const travelCO2 = document.getElementById('travelCO2');
  
  if (priority && priorityVal && scheduleList && homeEnergy && travelCO2) {
    function updateLife(v) {
      priorityVal.textContent = `${100 - v}/${v}`;
      const plan = v > 60
        ? ['06:30 Morning Run 30min','08:30 Focused Work Block','12:00 Light Lunch + Walk','15:00 Pomodoro Sprint','20:00 Family/Reading']
        : v < 40
        ? ['07:30 Commute','09:00 Meetings/Output','12:30 Lunch','18:00 Workout 20min','21:00 Review + Tomorrow\'s List']
        : ['07:00 Stretching','09:00 Deep Work','12:00 Lunch Break Walk','17:30 Meal Prep','21:30 Light Meditation'];
      scheduleList.innerHTML = plan.map(i => `<li>${i}</li>`).join('');
      const e = 200 - (v - 50) * 1.2;
      const c = v > 50 ? 0.8 : 1.6;
      homeEnergy.textContent = Math.max(80, Math.round(e)) + ' kWh/month (est.)';
      travelCO2.textContent = c.toFixed(1) + ' kg/day';
    }
    priority.addEventListener('input', e => updateLife(Number(e.target.value)));
    updateLife(Number(priority.value));
  }
  
  // Quiz
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ans = { q1: 'b', q2: 'b', q3: 'a' };
      let score = 0;
      Object.entries(ans).forEach(([k, v]) => {
        const checked = document.querySelector(`input[name=${k}]:checked`);
        if (checked && checked.value === v) score += 1;
      });
      const out = document.getElementById('quizResult');
      if (out) {
        // Add submission animation
        const submitBtn = quizForm.querySelector('.cta.small');
        if (submitBtn) {
          submitBtn.style.transform = 'scale(0.95)';
          submitBtn.textContent = 'Submitting...';
          setTimeout(() => {
            submitBtn.style.transform = 'scale(1)';
            submitBtn.textContent = 'Submit';
          }, 1000);
        }
        
        // Animate result appearance
        out.style.opacity = '0';
        out.style.transform = 'translateY(20px)';
        out.textContent = `Score: ${score}/3  —  ${score === 3 ? 'Excellent!' : 'Keep exploring and try again.'}`;
        
        setTimeout(() => {
          out.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          out.style.opacity = '1';
          out.style.transform = 'translateY(0)';
        }, 100);
      }
    });
  }
}

function animateCards() {
  const cards = document.querySelectorAll('.card, .lab-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

function setupScrollReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease-out';
    observer.observe(section);
  });
}

// Header interactions
function initializeThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      localStorage.setItem('theme', isDark ? 'light' : 'dark');
    });
  }
  // Persist theme
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
}

// Hero CTA
const startExploring = document.getElementById('startExploring');
if (startExploring) {
  startExploring.addEventListener('click', (e) => {
    // Add click animation
    e.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
      e.target.style.transform = '';
    }, 150);
  });
}

// Fancy hover for cards: track mouse position to drive radial highlight
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
  });
  
  // Add click ripple effect
  card.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: radial-gradient(circle, rgba(94, 211, 243, 0.3) 0%, transparent 70%);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
      z-index: 1;
    `;
    
    card.style.position = 'relative';
    card.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Modal logic
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalDemo = document.getElementById('modalDemo');

function openModal({ title, desc, demo }) {
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalDemo.innerHTML = '';
  if (demo) modalDemo.appendChild(demo);
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Scenario content map
const scenarioContent = {
  education: {
    title: 'Education · Adaptive Learning & Equity Support',
    desc: 'AI adjusts content and feedback in real-time based on learner pace and accessibility needs, helping students with learning difficulties receive equitable support.',
    demo: () => {
      const wrap = document.createElement('div');
      wrap.innerHTML = '<p><strong>Example:</strong> Select a learner profile to view recommended strategies.</p>';
      const select = document.createElement('select');
      select.innerHTML = '<option value="balanced">Average Student</option><option value="slow">Slower Pace</option><option value="adhd">Attention Challenges</option><option value="lowResource">Limited Resources</option>';
      const out = document.createElement('div');
      out.style.marginTop = '8px';
      function render() {
        const v = select.value;
        const map = {
          balanced: 'Balanced Progress · Daily Quizzes · Timely Feedback',
          slow: 'Reduced Information Density · More Examples & Visuals · Extended Response Time',
          adhd: 'Short Tasks · High Interaction · Clear Goals & Rewards',
          lowResource: 'Offline Packages · Low-Bandwidth Mode · Text-to-Speech/Simplified Reading'
        };
        out.textContent = 'Recommended Strategy: ' + map[v];
      }
      select.addEventListener('change', render);
      render();
      wrap.appendChild(select);
      wrap.appendChild(out);
      return wrap;
    }
  },
  healthcare: {
    title: 'Healthcare · Prevention & Diagnostic Assistance',
    desc: 'Through multimodal data early screening and risk stratification, AI provides clinical reference recommendations, improving efficiency and helping underserved areas access services.',
    demo: () => {
      const wrap = document.createElement('div');
      wrap.innerHTML = '<p><strong>Example:</strong> Risk factor dial (for demonstration).</p>';
      const slider = document.createElement('input');
      slider.type = 'range'; slider.min = 0; slider.max = 100; slider.value = 30;
      const label = document.createElement('div');
      label.style.marginTop = '8px';
      function render() {
        const v = Number(slider.value);
        let advice = 'Monitor at home, drink water and rest.';
        if (v > 70) advice = 'Recommend seeking medical care or online consultation immediately.';
        else if (v > 40) advice = 'Recommend in-person clinic visit or remote consultation.';
        label.textContent = `Risk Score: ${v} · Recommendation: ${advice}`;
      }
      slider.addEventListener('input', render);
      render();
      wrap.appendChild(slider);
      wrap.appendChild(label);
      return wrap;
    }
  },
  lifemgmt: {
    title: 'Life Management · Time & Energy Optimization',
    desc: 'AI helps balance health, work, and low-carbon living, generating personalized schedules and estimating energy consumption and carbon footprint.',
    demo: () => {
      const wrap = document.createElement('div');
      wrap.innerHTML = '<p><strong>Example:</strong> Select commuting method to view carbon footprint (demonstration).</p>';
      const sel = document.createElement('select');
      sel.innerHTML = '<option value="walk">Walking/Cycling</option><option value="bus">Public Transit</option><option value="ev">Electric Vehicle</option><option value="ice">Gasoline Car</option>';
      const out = document.createElement('div'); out.style.marginTop = '8px';
      const map = { walk: 0, bus: 1, ev: 0.5, ice: 3 };
      function render(){ const v = map[sel.value]; out.textContent = `Estimated Travel CO₂ (kg/day): ${v}`; }
      sel.addEventListener('change', render); render();
      wrap.appendChild(sel); wrap.appendChild(out);
      return wrap;
    }
  },
  creativity: {
    title: 'Creativity · Human-AI Collaboration',
    desc: 'AI becomes a sketching partner and storytelling companion, helping people with different ability backgrounds collaborate in creation.',
    demo: () => {
      const wrap = document.createElement('div');
      wrap.innerHTML = '<p><strong>Example:</strong> Enter a theme to generate three creative directions (demonstration).</p>';
      const input = document.createElement('input'); input.placeholder = 'e.g., Campus Environmental Campaign';
      const btn = document.createElement('button'); btn.textContent = 'Generate Ideas'; btn.className = 'cta small'; btn.style.marginLeft = '8px';
      const out = document.createElement('ul'); out.style.marginTop = '10px';
      btn.addEventListener('click', () => {
        const topic = (input.value || 'your theme').slice(0, 30);
        out.innerHTML = `<li>Visual: Create low-poly style stickers with ${topic}</li>
                         <li>Narrative: Use "A Day in the Future" as a thread to connect ${topic}</li>
                         <li>Interactive: Passersby scan QR codes to vote, lighting up real-time data visualization</li>`;
      });
      wrap.appendChild(input); wrap.appendChild(btn); wrap.appendChild(out);
      return wrap;
    }
  }
};

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.scenario;
    const conf = scenarioContent[key];
    if (conf) {
      openModal({ title: conf.title, desc: conf.desc, demo: conf.demo() });
    }
  });
  card.addEventListener('keypress', (e) => { if (e.key === 'Enter') card.click(); });
});

// ===== Interaction Lab Logic =====
// All interactive logic is now handled in initializeInteractiveElements() function above
