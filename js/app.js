/* ==========================================================================
   Shree Jana Kalyan Secondary School
   Alpine.js Bilingual Store (Nepali default, English on toggle) + HTMX Hooks
   ========================================================================== */

document.addEventListener('alpine:init', () => {
  const savedLang = (() => {
    try {
      const val = localStorage.getItem('sjkss_lang');
      return val === 'en' || val === 'ne' ? val : 'ne';
    } catch {
      return 'ne';
    }
  })();

  Alpine.store('i18n', {
    lang: savedLang,

    init() {
      this.syncDocument();
    },

    setLang(newLang) {
      this.lang = newLang === 'en' ? 'en' : 'ne';
      try {
        localStorage.setItem('sjkss_lang', this.lang);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      this.syncDocument();
    },

    toggle() {
      this.setLang(this.lang === 'ne' ? 'en' : 'ne');
    },

    syncDocument() {
      document.documentElement.lang = this.lang;
      document.title =
        this.lang === 'ne'
          ? 'श्री जन कल्याण माध्यमिक विद्यालय | बेशिसहर, लमजुङ्ग'
          : 'Shree Jana Kalyan Secondary School | Besishahar, Lamjung';
    },

    pick(neText, enText) {
      return this.lang === 'ne' ? neText : enText;
    },
  });

  Alpine.store('i18n').init();

  Alpine.data('schoolApp', () => ({
    mobileMenuOpen: false,
    scrolled: false,
    noticeFilter: 'all',
    programModalOpen: false,
    lightboxOpen: false,
    lightboxImg: '',
    lightboxCaption: '',
    admissionSubmitted: false,
    form: {
      studentName: '',
      guardianName: '',
      phone: '',
      grade: '6',
      message: '',
    },

    init() {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 24;
      });
      if (window.lucide) {
        window.lucide.createIcons();
      }
    },

    openLightbox(src, neCaption, enCaption) {
      this.lightboxImg = src;
      this.lightboxCaption = this.$store.i18n.pick(neCaption, enCaption);
      this.lightboxOpen = true;
    },

    submitAdmission() {
      if (!this.form.studentName.trim() || !this.form.phone.trim()) {
        return;
      }
      this.admissionSubmitted = true;
      this.$nextTick(() => {
        if (window.lucide) window.lucide.createIcons();
      });
    },

    resetForm() {
      this.admissionSubmitted = false;
      this.form = {
        studentName: '',
        guardianName: '',
        phone: '',
        grade: '6',
        message: '',
      };
    },
  }));
});

/* Re-render Lucide icons whenever HTMX swaps new partial HTML into the DOM */
document.addEventListener('htmx:afterSwap', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

document.addEventListener('htmx:afterSettle', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* Graceful fallback if opened directly over file:// where XHR to partials is blocked by CORS */
const FILE_PROTOCOL_FALLBACKS = {
  'partials/notices-all.html': `
    <div class="notice-item"><div>
      <span class="notice-badge urgent"><i data-lucide="bell-ring" width="13" height="13"></i><span x-text="$store.i18n.pick('अत्यावश्यक सूचना', 'Urgent Notice')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('दोस्रो त्रैमासिक परीक्षा २०८३ को समय तालिका प्रकाशन', 'Second Terminal Examination 2083 Schedule Published')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('कक्षा १ देखि १२ सम्मको दोस्रो त्रैमासिक परीक्षा मंसिर २५ गतेदेखि बिहान १०:०० बजेबाट सञ्चालन हुनेछ।', 'Second terminal examinations for Grades 1–12 begin on Mangsir 25 at 10:00 AM.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १९', 'Dec 5, 2026')"></span></span></div>
    </div></div>
    <div class="notice-item"><div>
      <span class="notice-badge admission"><i data-lucide="graduation-cap" width="13" height="13"></i><span x-text="$store.i18n.pick('भर्ना तथा छात्रवृत्ति', 'Admissions & Scholarship')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('शैक्षिक सत्र २०८४ का लागि पूर्व–भर्ना तथा जेहेनदार छात्रवृत्ति आवेदन खुला', 'Pre-Admission & Merit Scholarship Applications Open for 2084')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('दलित, जनजाति, विपन्न तथा जेहेनदार विद्यार्थीहरूका लागि निःशुल्क पाठ्यपुस्तक र छात्रवृत्ति फारम वितरण भइरहेको छ।', 'Free textbooks and scholarship forms are open for deserving, Dalit, Janajati, and underprivileged students.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १५', 'Dec 1, 2026')"></span></span></div>
    </div></div>
    <div class="notice-item"><div>
      <span class="notice-badge event"><i data-lucide="trophy" width="13" height="13"></i><span x-text="$store.i18n.pick('अतिरिक्त क्रियाकलाप', 'Co-curricular Event')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('५५औँ वार्षिकोत्सव, अभिभावक दिवस तथा खेलकुद सप्ताह तयारी बैठक', '55th Anniversary, Parents Day & Sports Week Preparation')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('शिक्षक–अभिभावक संघ र विद्यालय व्यवस्थापन समितिको संयुक्त बैठक पुस ४ गते शुक्रबार दिउँसो १:०० बजे बस्नेछ।', 'Joint meeting of PTA and SMC will be held on Friday, Poush 4 at 1:00 PM.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १२', 'Nov 28, 2026')"></span></span></div>
    </div></div>`,
  'partials/notices-exam.html': `
    <div class="notice-item"><div>
      <span class="notice-badge urgent"><i data-lucide="bell-ring" width="13" height="13"></i><span x-text="$store.i18n.pick('परीक्षा तालिका', 'Exam Schedule')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('दोस्रो त्रैमासिक परीक्षा २०८३ को समय तालिका प्रकाशन', 'Second Terminal Examination 2083 Schedule Published')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('कक्षा १ देखि १२ सम्मको दोस्रो त्रैमासिक परीक्षा मंसिर २५ गतेदेखि बिहान १०:०० बजेबाट सञ्चालन हुनेछ।', 'Second terminal examinations for Grades 1–12 begin on Mangsir 25 at 10:00 AM.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १९', 'Dec 5, 2026')"></span></span></div>
    </div></div>
    <div class="notice-item"><div>
      <span class="notice-badge exam"><i data-lucide="file-check-2" width="13" height="13"></i><span x-text="$store.i18n.pick('एस.ई.ई. विशेष', 'SEE Notice')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('कक्षा १० एस.ई.ई. अतिरिक्त कोचिङ तथा प्रयोगात्मक कक्षा सञ्चालन', 'Grade 10 SEE Extra Coaching & Practical Classes')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('अंग्रेजी, गणित र विज्ञान विषयका अतिरिक्त तयारी कक्षाहरू प्रत्येक दिन बिहान ८:०० देखि ९:३० बजेसम्म सञ्चालन भइरहेका छन्।', 'Special preparation classes for English, Math & Science run daily 8:00–9:30 AM.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर ०८', 'Nov 24, 2026')"></span></span></div>
    </div></div>`,
  'partials/notices-admission.html': `
    <div class="notice-item"><div>
      <span class="notice-badge admission"><i data-lucide="graduation-cap" width="13" height="13"></i><span x-text="$store.i18n.pick('भर्ना तथा छात्रवृत्ति', 'Admissions & Scholarship')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('शैक्षिक सत्र २०८४ का लागि पूर्व–भर्ना तथा जेहेनदार छात्रवृत्ति आवेदन खुला', 'Pre-Admission & Merit Scholarship Applications Open for 2084')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('दलित, जनजाति, विपन्न तथा जेहेनदार विद्यार्थीहरूका लागि निःशुल्क पाठ्यपुस्तक र छात्रवृत्ति फारम वितरण भइरहेको छ।', 'Free textbooks and scholarship forms are open for deserving, Dalit, Janajati, and underprivileged students.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १५', 'Dec 1, 2026')"></span></span></div>
    </div></div>`,
  'partials/notices-event.html': `
    <div class="notice-item"><div>
      <span class="notice-badge event"><i data-lucide="trophy" width="13" height="13"></i><span x-text="$store.i18n.pick('अतिरिक्त क्रियाकलाप', 'Co-curricular Event')"></span></span>
      <h4 class="notice-title" x-text="$store.i18n.pick('५५औँ वार्षिकोत्सव, अभिभावक दिवस तथा खेलकुद सप्ताह तयारी बैठक', '55th Anniversary, Parents Day & Sports Week Preparation')"></h4>
      <p class="notice-desc" x-text="$store.i18n.pick('शिक्षक–अभिभावक संघ र विद्यालय व्यवस्थापन समितिको संयुक्त बैठक पुस ४ गते शुक्रबार दिउँसो १:०० बजे बस्नेछ।', 'Joint meeting of PTA and SMC will be held on Friday, Poush 4 at 1:00 PM.')"></p>
      <div class="notice-meta"><span><i data-lucide="calendar" width="14" height="14"></i><span x-text="$store.i18n.pick('२०८३ मंसिर १२', 'Nov 28, 2026')"></span></span></div>
    </div></div>`,
  'partials/program-ecd.html': `<h3 style="margin:0 0 0.5rem;" x-text="$store.i18n.pick('प्रारम्भिक बाल विकास तथा आधारभूत तह (ई.सी.डी.–५)', 'ECD & Primary Level (ECD–Grade 5)')"></h3><p x-text="$store.i18n.pick('खेलमैत्री सिकाइ, निःशुल्क पाठ्यपुस्तक र दिवा खाजा सुविधा। समय: बिहान १०:०० – दिउँसो ३:३० बजे।', 'Play-way learning, free textbooks & mid-day meal. Hours: 10:00 AM – 3:30 PM.')"></p>`,
  'partials/program-basic.html': `<h3 style="margin:0 0 0.5rem;" x-text="$store.i18n.pick('उच्च आधारभूत तह (कक्षा ६–८, BLE)', 'Upper Basic Level (Grades 6–8, BLE)')"></h3><p x-text="$store.i18n.pick('नेपाली/अंग्रेजी माध्यम, स्मार्ट कक्षा र कम्प्युटर प्रयोगशाला। समय: बिहान १०:०० – दिउँसो ४:०० बजे।', 'Bilingual medium, smart classrooms & computer lab. Hours: 10:00 AM – 4:00 PM.')"></p>`,
  'partials/program-secondary.html': `<h3 style="margin:0 0 0.5rem;" x-text="$store.i18n.pick('माध्यमिक तह (कक्षा ९–१०, SEE)', 'Secondary Level (Grades 9–10, SEE)')"></h3><p x-text="$store.i18n.pick('ऐच्छिक गणित, लेखाशास्त्र, कम्प्युटर र विज्ञान प्रयोगशाला तथा विशेष SEE तयारी कक्षा।', 'Optional Math, Accountancy, Computer Science, science labs & extra SEE coaching.')"></p>`,
  'partials/program-plustwo.html': `<h3 style="margin:0 0 0.5rem;" x-text="$store.i18n.pick('उच्च माध्यमिक तह (+२: विज्ञान, व्यवस्थापन, शिक्षा)', 'Plus Two (+2: Science, Management, Education)')"></h3><p x-text="$store.i18n.pick('प्रातःकालीन सत्र (बिहान ६:३० – ११:०० बजे)। SEE उत्कृष्ट नतिजाका आधारमा पूर्ण छात्रवृत्ति व्यवस्था।', 'Morning shift (6:30 AM – 11:00 AM). Merit-based scholarships available.')"></p>`,
};

document.addEventListener('htmx:sendError', (evt) => {
  if (window.location.protocol !== 'file:') return;
  const path = evt.detail?.pathInfo?.requestPath;
  const target = evt.detail?.target;
  if (path && target && FILE_PROTOCOL_FALLBACKS[path]) {
    target.innerHTML = FILE_PROTOCOL_FALLBACKS[path];
    if (window.lucide) window.lucide.createIcons();
  }
});
