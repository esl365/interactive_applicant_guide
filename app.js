// ===== State Management =====
const AppState = {
  key: 'kk_application_state',

  getDefault() {
    return {
      language: 'en',
      visaStatus: null,
      contractEndDate: null,
      checklist: {
        coverLetter: false,
        photos: false,
        cv: false,
        video: false,
        references: false
      },
      lastUpdated: null
    };
  },

  load() {
    const saved = localStorage.getItem(this.key);
    return saved ? JSON.parse(saved) : this.getDefault();
  },

  save(data) {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(this.key, JSON.stringify(data));
  },

  reset() {
    localStorage.removeItem(this.key);
    location.reload();
  }
};

let state = AppState.load();

// ===== Visa Policy Content =====
const visaPolicies = {
  e2_completion: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">E-2 Contract Completion</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>You can exit and return to Korea <strong>within your grace period</strong> (typically 30 days after contract end), but <strong>before your ARC expires</strong>.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>Inform the Immigration official at Incheon Airport that you will return.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span><strong class="text-red-700">DO NOT hand in your ARC</strong> if you plan to return!</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Your new contract MUST start <strong>BEFORE</strong> your ARC expiry date.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Visit Immigration to transfer employment <strong>ON the expiry date</strong> of your valid ARC.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">E-2 계약 완료</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span><strong>유예기간 내</strong> (보통 계약 종료 후 30일)이면서 <strong>ARC 만료일 전</strong>에 한국을 출국했다가 돌아올 수 있습니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>인천공항 출입국 관리관에게 돌아올 것임을 알려야 합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span class="text-red-700"><strong>돌아올 계획이라면 ARC를 제출하지 마세요!</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>새 계약은 ARC 만료일 <strong>이전에</strong> 시작해야 합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>유효한 ARC 만료일 <strong>당일에</strong> 출입국관리사무소를 방문하여 고용 이전 신고를 해야 합니다.</span>
          </li>
        </ul>
      </div>
    `
  },
  lor: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">Letter of Release (LoR)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>You can transfer to a new employer while your current visa is still valid.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>Visit Immigration with your LoR and new contract to transfer your employment.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Complete the transfer <strong>before</strong> your current ARC expires.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">고용주 동의서 (LoR)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>현재 비자가 유효한 동안 새 고용주로 이전할 수 있습니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>LoR과 새 계약서를 가지고 출입국관리사무소를 방문하여 고용 이전 신고를 하세요.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>현재 ARC가 만료되기 <strong>전에</strong> 이전을 완료해야 합니다.</span>
          </li>
        </ul>
      </div>
    `
  },
  exit_return: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">Exit & Return (within 90 days)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>You <strong>don't need new apostilled documents</strong> if you return within 90 days!</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span>You MUST be back in Korea and report new employment <strong>BEFORE the 90th day</strong>.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span>If you enter after ARC expires, you'll be a tourist and <strong>cannot apply for visa in Korea</strong>.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span><strong>It's illegal to search for jobs on a tourist visa</strong> - you need D-10 for that.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">90일 이내 출국 & 재입국</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>90일 이내에 돌아오면 <strong>새 아포스티유 서류가 필요 없습니다!</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span><strong>90일 전에</strong> 한국에 돌아와서 출입국관리사무소에 새 고용을 신고해야 합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span>ARC 만료 후 입국하면 관광객으로 입국하게 되어 <strong>한국에서 비자 신청이 불가능</strong>합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span><strong>관광 비자로 구직 활동을 하는 것은 불법입니다</strong> - D-10이 필요합니다.</span>
          </li>
        </ul>
      </div>
    `
  },
  new_e2: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">New E-2 from Abroad (90+ days)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>The 90-day period starts from the date you exit Korea on your E-2 visa. If you stay outside Korea for more than 90 days, you will need a <strong>new police clearance certificate</strong> for your new E-2 visa application.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>Apply for your E-2 visa at the Korean embassy/consulate in your home country.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Processing time varies by location - plan accordingly.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">해외에서 새 E-2 (90일 이상)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>90일 기간은 E-2 비자로 한국을 출국한 날부터 시작됩니다. 해외 체류가 90일을 초과하면 새 E-2 비자 신청을 위해 <strong>새로운 범죄경력증명서</strong>가 필요합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>본국의 한국 대사관/영사관에서 E-2 비자를 신청하세요.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>처리 시간은 지역에 따라 다릅니다 - 그에 맞게 계획하세요.</span>
          </li>
        </ul>
      </div>
    `
  },
  d10: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">D-10 Job Seeking Visa</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span class="text-red-700"><strong>It's ILLEGAL to work on a D-10!</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>You are responsible for accommodation (proof required) and <strong>100% of NHI contributions</strong>.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>If you sign a contract, convert from D-10 to E-2 <strong>before</strong> starting work.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>If abroad on D-10 and sign a contract, return <strong>well in advance</strong> to convert your visa.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">D-10 구직 비자</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-red-600 text-xl">✗</span>
            <span class="text-red-700"><strong>D-10으로 일하는 것은 불법입니다!</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>숙소 (증명 필요)와 <strong>국민건강보험료 100%</strong>에 대한 책임이 있습니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>계약을 체결하면 근무 시작 <strong>전에</strong> D-10에서 E-2로 변경해야 합니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>해외에서 D-10 상태로 계약을 체결하면, 비자 변경을 위해 <strong>충분한 시간 여유를 두고</strong> 돌아오세요.</span>
          </li>
        </ul>
      </div>
    `
  },
  f_visa: {
    en: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">F-2 / F-4 / F-5 Visas (Long-term Residents)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>F-2, F-4, and F-5 visa holders generally have <strong>more flexibility</strong> in employment.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>You can work without the same restrictions as E-2 visa holders.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Make sure your F-2, F-4, or F-5 visa status is current and valid.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>Some F-2, F-4, or F-5 visas may require additional work permits - check with Immigration.</span>
          </li>
        </ul>
      </div>
    `,
    ko: `
      <div class="space-y-4">
        <h3 class="font-bold text-lg text-amber-900">F-2 / F-4 / F-5 비자 (장기 체류자)</h3>
        <ul class="space-y-3">
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>F-2, F-4, F-5 비자 소지자는 일반적으로 취업에 <strong>더 많은 유연성</strong>이 있습니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-green-600 text-xl">✓</span>
            <span>E-2 비자 소지자와 같은 제한 없이 일할 수 있습니다.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>F-2, F-4 또는 F-5 비자 상태가 최신이고 유효한지 확인하세요.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-amber-600 text-xl">!</span>
            <span>일부 F-2, F-4 또는 F-5 비자는 추가 취업 허가가 필요할 수 있습니다 - 출입국관리사무소에 확인하세요.</span>
          </li>
        </ul>
      </div>
    `
  }
};

// ===== Scroll Telling System =====
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Also make stagger children visible
      const staggerChildren = entry.target.querySelectorAll('.stagger-children');
      staggerChildren.forEach(child => child.classList.add('visible'));

      // Update step indicator
      updateStepIndicator(entry.target.id);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '-50px'
});

// Initialize scroll observer for all sections
function initScrollObserver() {
  document.querySelectorAll('.scroll-section').forEach(section => {
    scrollObserver.observe(section);
  });
}

// Update scroll progress bar
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById('scroll-progress').style.width = scrollPercent + '%';
}

// Update step indicator dots
function updateStepIndicator(sectionId) {
  document.querySelectorAll('.step-dot').forEach(dot => {
    dot.classList.remove('active');
    if (dot.dataset.section === sectionId) {
      dot.classList.add('active');
    }
  });
}

// Scroll to specific section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize scroll observer
  initScrollObserver();

  // Scroll progress listener
  window.addEventListener('scroll', updateScrollProgress);

  // Apply saved language
  if (state.language === 'ko') {
    applyLanguage('ko');
    document.getElementById('lang-icon').textContent = '🇰🇷';
    document.getElementById('lang-text').textContent = 'KO';
  }

  // Restore visa selection
  if (state.visaStatus) {
    const visaInput = document.querySelector(`input[value="${state.visaStatus}"]`);
    if (visaInput) {
      visaInput.checked = true;
      const card = visaInput.closest('.visa-card');
      card.classList.add('selected');
      card.querySelector('.check-dot').style.opacity = '1';
      showSectionsAfterVisa();
      updatePolicyContent();
    }
  }

  // Restore contract end date
  if (state.contractEndDate) {
    document.getElementById('contract-end-date').value = state.contractEndDate;
    updateDday();
  }

  // Restore checklist
  Object.keys(state.checklist).forEach(item => {
    if (state.checklist[item]) {
      markAsComplete(item, false);
    }
  });

  updateProgress();

  // Add visa selection listeners
  document.querySelectorAll('input[name="visa"]').forEach(input => {
    input.addEventListener('change', handleVisaSelection);
  });

  // Trigger initial section visibility
  setTimeout(() => {
    document.getElementById('section-visa').classList.add('visible');
    document.querySelector('#section-visa .stagger-children').classList.add('visible');
  }, 500);
});

// ===== Language Toggle =====
function toggleLanguage() {
  const newLang = state.language === 'en' ? 'ko' : 'en';
  state.language = newLang;
  AppState.save(state);

  applyLanguage(newLang);

  // Update button
  document.getElementById('lang-icon').textContent = newLang === 'en' ? '🇺🇸' : '🇰🇷';
  document.getElementById('lang-text').textContent = newLang.toUpperCase();

  // Update policy content if visa is selected
  if (state.visaStatus) {
    updatePolicyContent();
  }
}

function applyLanguage(lang) {
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      el.textContent = text;
    }
  });
}

// ===== Visa Selection =====
function handleVisaSelection(e) {
  // Update UI - remove previous selection
  document.querySelectorAll('.visa-card').forEach(card => {
    card.classList.remove('selected');
    card.querySelector('.check-dot').style.opacity = '0';
  });

  // Add selection to current
  const card = e.target.closest('.visa-card');
  card.classList.add('selected');
  card.querySelector('.check-dot').style.opacity = '1';

  // Save state
  state.visaStatus = e.target.value;
  AppState.save(state);

  // Show sections with animation
  showSectionsAfterVisa();
  updatePolicyContent();

  // Scroll to policy section
  setTimeout(() => {
    scrollToSection('section-policy');
  }, 300);
}

function showSectionsAfterVisa() {
  const hiddenSections = document.querySelectorAll('.hidden-until-visa');
  hiddenSections.forEach((section, index) => {
    setTimeout(() => {
      section.classList.remove('hidden-until-visa');
      section.style.display = 'block';
    }, index * 100);
  });
}

function updatePolicyContent() {
  const policy = visaPolicies[state.visaStatus];
  if (policy) {
    const content = document.getElementById('policy-content');
    content.innerHTML = policy[state.language];
    content.classList.add('fade-in');
  }
}

// ===== D-Day Counter =====
function updateDday() {
  const dateInput = document.getElementById('contract-end-date');
  const display = document.getElementById('dday-display');
  const countEl = document.getElementById('dday-count');

  if (!dateInput.value) {
    display.classList.add('hidden');
    return;
  }

  const endDate = new Date(dateInput.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = endDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  countEl.textContent = diffDays;
  display.classList.remove('hidden');

  // Add animation
  display.style.animation = 'none';
  display.offsetHeight; // Trigger reflow
  display.style.animation = 'popIn 0.5s ease';

  // Save state
  state.contractEndDate = dateInput.value;
  AppState.save(state);
}

// ===== Checklist =====
function toggleAccordion(item) {
  const itemEl = document.querySelector(`[data-item="${item}"]`);
  const content = itemEl.querySelector('.accordion-content');
  const arrow = itemEl.querySelector('.accordion-arrow');

  // Close all other accordions
  document.querySelectorAll('.accordion-content.open').forEach(el => {
    if (el !== content) {
      el.classList.remove('open');
      el.closest('.checklist-item').querySelector('.accordion-arrow').style.transform = '';
    }
  });

  content.classList.toggle('open');
  arrow.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : '';
}

function toggleComplete(item) {
  if (state.checklist[item]) {
    markAsIncomplete(item);
  } else {
    markAsComplete(item, true);
  }
  updateProgress();
}

function markAsComplete(item, save = true) {
  const itemEl = document.querySelector(`[data-item="${item}"]`);
  const icon = itemEl.querySelector('.item-icon');
  const checkMark = icon.querySelector('.check-mark');

  itemEl.classList.add('completed');
  icon.classList.add('bg-green-500', 'border-green-500');
  icon.classList.remove('border-gray-300');
  checkMark.classList.remove('hidden');

  if (save) {
    state.checklist[item] = true;
    AppState.save(state);
  }
}

function markAsIncomplete(item) {
  const itemEl = document.querySelector(`[data-item="${item}"]`);
  const icon = itemEl.querySelector('.item-icon');
  const checkMark = icon.querySelector('.check-mark');

  itemEl.classList.remove('completed');
  icon.classList.remove('bg-green-500', 'border-green-500');
  icon.classList.add('border-gray-300');
  checkMark.classList.add('hidden');

  state.checklist[item] = false;
  AppState.save(state);
}

function updateProgress() {
  const total = Object.keys(state.checklist).length;
  const completed = Object.values(state.checklist).filter(Boolean).length;
  const percentage = Math.round((completed / total) * 100);

  // Update text
  document.getElementById('progress-text').textContent = percentage + '%';

  // Update arc with animation
  const arc = document.getElementById('progress-arc');
  arc.setAttribute('stroke-dasharray', `${percentage}, 100`);
}

// ===== FAQ =====
function toggleFaq(button) {
  const content = button.nextElementSibling;
  const arrow = button.querySelector('.faq-arrow');

  // Close all other FAQs
  document.querySelectorAll('.faq-content.open').forEach(el => {
    if (el !== content) {
      el.classList.remove('open');
      el.previousElementSibling.querySelector('.faq-arrow').style.transform = '';
    }
  });

  content.classList.toggle('open');
  arrow.style.transform = content.classList.contains('open') ? 'rotate(180deg)' : '';
}

// ===== Email Template =====
function generateEmailTemplate() {
  const visaLabels = {
    e2_completion: 'E-2 Contract Completion (No Exit)',
    lor: 'Letter of Release (LoR)',
    exit_return: 'Exit & Return (within 90 days)',
    new_e2: 'New E-2 from Abroad (Previously Worked on an E-2)',
    d10: 'D-10 Job Seeking Visa',
    f_visa: 'F-2 / F-4 / F-5 Visa'
  };

  const visaStatus = visaLabels[state.visaStatus] || '[Your visa status]';
  const contractEnd = state.contractEndDate || '[Your contract end date]';

  const template = `Subject: ESL Teacher Application - [Your Name]

Dear Annalise,

Thank you for your time. Please find my application materials below.

═══════════════════════════════════════
ABOUT ME
═══════════════════════════════════════
• Name: [Your full name]
• Nationality: [Your country]
• Current location: [City, Korea / Abroad]

═══════════════════════════════════════
VISA STATUS
═══════════════════════════════════════
• Status: ${visaStatus}
• Contract completion date: ${contractEnd}
• Plan to exit Korea upon completion: [Yes/No]

═══════════════════════════════════════
PREFERENCES
═══════════════════════════════════════
• Locations: [List ALL areas you would consider]
• Age group: [Kindergarten/Elementary OR Elementary/Middle]
• Preferred start date: [Date]

═══════════════════════════════════════
CURRENT/LAST POSITION
═══════════════════════════════════════
• School name: [School name]
• Location: [City]
• Period: [Start date] - [End date]
• Final salary: [Amount] KRW

═══════════════════════════════════════
ATTACHED DOCUMENTS
═══════════════════════════════════════
☑ Cover letter
☑ Two professional photos
☑ Updated CV (with all Korea employment)
☑ Introduction video (15-20 seconds)
☐ Reference letters (if available)

═══════════════════════════════════════
PREVIOUS INTERVIEWS
═══════════════════════════════════════
[List any schools you've already interviewed with, or "None"]

Best regards,
[Your Name]
[Your Phone Number]
[Your Email]`;

  document.getElementById('email-content').textContent = template;
  document.getElementById('email-template').classList.remove('hidden');

  // Update mailto link
  const subject = encodeURIComponent('ESL Teacher Application - [Your Name]');
  const body = encodeURIComponent(template);
  document.getElementById('mailto-link').href = `mailto:jobs@esl365.com?subject=${subject}&body=${body}`;

  // Scroll to show template
  document.getElementById('email-template').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyEmailTemplate() {
  const template = document.getElementById('email-content').textContent;
  navigator.clipboard.writeText(template).then(() => {
    // Show feedback
    const btn = event.target.closest('button');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>Copied!</span> ✓';
    btn.classList.add('text-green-600');
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.classList.remove('text-green-600');
    }, 2000);
  });
}

// ===== Copy Email Address =====
function copyEmail(container) {
  const email = 'jobs@esl365.com';
  const feedbackEl = container.querySelector('.copy-feedback');
  const iconEl = container.querySelector('.copy-icon');

  navigator.clipboard.writeText(email).then(() => {
    // Show feedback
    if (feedbackEl && iconEl) {
      iconEl.classList.add('hidden');
      feedbackEl.classList.remove('hidden');

      // Reset after animation
      setTimeout(() => {
        feedbackEl.classList.add('hidden');
        iconEl.classList.remove('hidden');
      }, 2000);
    }
  }).catch(err => {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);

    if (feedbackEl && iconEl) {
      iconEl.classList.add('hidden');
      feedbackEl.classList.remove('hidden');
      setTimeout(() => {
        feedbackEl.classList.add('hidden');
        iconEl.classList.remove('hidden');
      }, 2000);
    }
  });
}

// ===== Reset (for testing) =====
function resetApp() {
  if (confirm('Reset all progress? This cannot be undone.')) {
    AppState.reset();
  }
}
