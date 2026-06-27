/**
 * HEALTHTRACK UI/UX PORTFOLIO SHOWCASE - LOGIC CORE
 * Coordinates interactive view-switching, simulations, alerts, and WCAG overlay annotations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Sidebar Tab Switching & Header Routing
  // ==========================================================================
  const navButtons = document.querySelectorAll('.nav-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const sectionTitle = document.getElementById('current-section-title');
  const sectionDesc = document.getElementById('current-section-desc');

  const routeDetails = {
    foundations: {
      title: 'Design Foundations',
      desc: 'Accessible color systems, typography scale, spacing guidelines, and touch targets.'
    },
    mobile: {
      title: 'Mobile App Simulator',
      desc: 'High-fidelity mobile screens for iOS/Android with interactive WCAG annotations overlays.'
    },
    web: {
      title: 'Responsive Web Simulator',
      desc: 'Flexible desktop and tablet viewports including printable clinical health reports.'
    },
    components: {
      title: 'Component Library Playground',
      desc: 'Live interactive sandbox for accessible buttons, inputs, alerts, and notifications.'
    },
    comparison: {
      title: 'Platform Comparison Design',
      desc: 'Design considerations and justifications for structural deviations between Mobile and Web.'
    }
  };

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      // Update sidebar buttons
      navButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update content panels
      tabPanels.forEach(panel => panel.classList.remove('active'));
      const activePanel = document.getElementById(`panel-${tabId}`);
      if (activePanel) {
        activePanel.classList.add('active');
      }

      // Update headers
      if (routeDetails[tabId]) {
        sectionTitle.textContent = routeDetails[tabId].title;
        sectionDesc.textContent = routeDetails[tabId].desc;
      }

      // Special action: scroll to top of main content container on transition
      document.getElementById('main-content').scrollTop = 0;
    });
  });

  // ==========================================================================
  // 2. Global Accessibility Adjustments Bar
  // ==========================================================================
  let fontMultiplier = 1.0;
  const fontUpBtn = document.getElementById('showcase-font-up');
  const fontDownBtn = document.getElementById('showcase-font-down');
  const contrastBtn = document.getElementById('showcase-contrast-test');

  fontUpBtn.addEventListener('click', () => {
    if (fontMultiplier < 1.4) {
      fontMultiplier += 0.1;
      document.documentElement.style.setProperty('--showcase-font-size-multiplier', fontMultiplier.toFixed(1));
    }
  });

  fontDownBtn.addEventListener('click', () => {
    if (fontMultiplier > 0.85) {
      fontMultiplier -= 0.1;
      document.documentElement.style.setProperty('--showcase-font-size-multiplier', fontMultiplier.toFixed(1));
    }
  });

  contrastBtn.addEventListener('click', () => {
    const isPressed = contrastBtn.getAttribute('aria-pressed') === 'true';
    contrastBtn.setAttribute('aria-pressed', !isPressed);
    document.body.classList.toggle('high-contrast-mode');
  });

  // Showcase dark mode toggle (left sidebar footer)
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const sunIcon = themeToggleBtn.querySelector('.icon-sun');
  const moonIcon = themeToggleBtn.querySelector('.icon-moon');
  const themeLabel = themeToggleBtn.querySelector('.toggle-label');

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    if (isDark) {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'inline';
      themeLabel.textContent = 'Light Theme';
    } else {
      sunIcon.style.display = 'inline';
      moonIcon.style.display = 'none';
      themeLabel.textContent = 'Dark Theme';
    }
  });

  // ==========================================================================
  // 3. Section 1: Design Foundations Page
  // ==========================================================================
  // Color Vision Deficiency filter simulator
  const filterSelect = document.getElementById('color-blind-filter');
  const paletteGrid = document.querySelector('.color-palette-grid');

  // Insert SVG filters dynamically to enable color blindness simulations
  const svgFilterHtml = `
    <svg style="position: absolute; width: 0; height: 0;" aria-hidden="true">
      <defs>
        <!-- Protanopia (Red-blind) -->
        <filter id="filter-protanopia">
          <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
        <!-- Deuteranopia (Green-blind) -->
        <filter id="filter-deuteranopia">
          <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
        <!-- Tritanopia (Blue-blind) -->
        <filter id="filter-tritanopia">
          <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 1, 0" />
        </filter>
        <!-- Achromatopsia (Total color-blindness) -->
        <filter id="filter-achromatopsia">
          <feColorMatrix type="matrix" values="0.299, 0.587, 0.114, 0, 0, 0.299, 0.587, 0.114, 0, 0, 0.299, 0.587, 0.114, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
      </defs>
    </svg>
  `;
  document.body.insertAdjacentHTML('beforeend', svgFilterHtml);

  filterSelect.addEventListener('change', (e) => {
    const filterType = e.target.value;
    
    // Reset filters
    paletteGrid.classList.remove('protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia');
    
    if (filterType !== 'none') {
      paletteGrid.classList.add(filterType);
    }
  });

  // ==========================================================================
  // 4. Section 2: Mobile Application Simulator
  // ==========================================================================
  const mobileScreenSelects = document.querySelectorAll('input[name="mobile-screen-select"]');
  const mobileScreens = document.querySelectorAll('.mobile-screen-view');
  const mobileDarkModeCheckbox = document.getElementById('mobile-dark-mode');
  const mobileA11yCheckbox = document.getElementById('mobile-accessibility-overlay');
  const phoneFrame = document.querySelector('.phone-frame');
  const phoneScreenTarget = document.getElementById('phone-screen-target');
  const a11yDrawer = document.getElementById('mobile-a11y-info');
  const a11yEmptyMsg = a11yDrawer.querySelector('.empty-flow-msg');
  const a11yFlowContainer = a11yDrawer.querySelector('.flow-list-container');
  const a11yFlowList = a11yDrawer.querySelector('.flow-list');

  // Accessibility annotation records for mobile screens
  const mobileA11yData = {
    m1: [
      { order: 1, element: 'HealthTrack Title', role: 'Header (H3)', label: 'h3.screen-title', desc: 'Screen reader announcement: "Welcome to HealthTrack".' },
      { order: 2, element: 'Skip Link', role: 'Button', label: 'button.btn-skip', desc: 'Aria-label: "Skip onboarding registration process". Touch target width adjusted to 48px boundary spacing.' },
      { order: 3, element: 'Get Started', role: 'Button', label: 'button.btn-primary', desc: 'Focus styling triggers clear high-contrast border ring. Keypress "Enter" triggers dashboard setup.' }
    ],
    m2: [
      { order: 1, element: 'Profile Header', role: 'Header (H4)', label: 'h4.welcome-text', desc: 'Combines text greeting and date into a single structured reading stream.' },
      { order: 2, element: 'Notification Bell', role: 'Button', label: 'button.alert-bell-btn', desc: 'Aria-label: "3 new health notifications pending alert". Keeps badge content readable.' },
      { order: 3, element: 'Add Log Shortcut', role: 'Button', label: 'button.quick-action-btn:nth-child(1)', desc: 'Quick shortcut button with an explicit label. Minimum touch target height: 48px.' },
      { order: 4, element: 'Emergency Call', role: 'Button', label: 'button.quick-action-btn:nth-child(2)', desc: 'Aria-label: "Open medical contact numbers". Semantic high-contrast red icon indicator.' },
      { order: 5, element: 'Steps Log Card', role: 'Focus Group (tabindex=0)', label: '.steps-card', desc: 'Aria-label: "Steps metric card. 6,420 steps logged of 8,000 steps goal. 80 percent achieved". Announces progress natively without reading raw bar widths.' },
      { order: 6, element: 'Water Card', role: 'Focus Group (tabindex=0)', label: '.metrics-card:nth-child(2)', desc: 'Aria-label: "Water Intake card. 5 cups logged. Current volume: 1.25 liters".' },
      { order: 7, element: 'Sleep Card', role: 'Focus Group (tabindex=0)', label: '.metrics-card:nth-child(3)', desc: 'Aria-label: "Sleep Tracking card. 7.2 hours of sleep. Quality: Good".' },
      { order: 8, element: 'Mood Card', role: 'Focus Group (tabindex=0)', label: '.metrics-card:nth-child(4)', desc: 'Aria-label: "Mood Tracking card. Current mood logged: Good. Feeling calm and energized".' },
      { order: 9, element: 'Home Navigation', role: 'Tab Button', label: '.bottom-nav-item:nth-child(1)', desc: 'Aria-current="page". Announces as selected active panel tab.' },
      { order: 10, element: 'Log Form Tab', role: 'Tab Button', label: '.bottom-nav-item:nth-child(2)', desc: 'Aria-label: "Go to Daily logs entry form". Direct navigability.' },
      { order: 11, element: 'Reports Tab', role: 'Tab Button', label: '.bottom-nav-item:nth-child(3)', desc: 'Aria-label: "Go to Health progress reports and charts".' }
    ],
    m3: [
      { order: 1, element: 'Back Arrow', role: 'Button', label: 'button.btn-back', desc: 'Aria-label: "Go back to Dashboard Home". Returns keyboard focus directly to Screen M2.' },
      { order: 2, element: 'Steps Field Title', role: 'Form Label', label: 'label[for="mob-steps-input"]', desc: 'Implicit label associated with numerical input. Connects star (*) descriptor.' },
      { order: 3, element: 'Steps Numeric Input', role: 'Input Number', label: '#mob-steps-input', desc: 'Aria-describedby connects "mob-steps-helper" dynamically. Triggers physical numpad on mobile.' },
      { order: 4, element: 'Water Field Title', role: 'Form Label', label: 'label[for="mob-water-input"]', desc: 'Explicitly linked to ID water-input.' },
      { order: 5, element: 'Water Input Field', role: 'Input Number', label: '#mob-water-input', desc: 'Aria-describedby connects units conversion guide ("mob-water-helper").' },
      { order: 6, element: 'Sleep Field Title', role: 'Form Label', label: 'label[for="mob-sleep-input"]', desc: 'Linked to sleep numeric entry.' },
      { order: 7, element: 'Sleep Input Field', role: 'Input Number', label: '#mob-sleep-input', desc: 'Supports floating decimal entries (e.g. 7.5).' },
      { order: 8, element: 'Mood Field Title', role: 'Form Label Labeling', label: '#mob-mood-label', desc: 'Labels the custom range tracking group.' },
      { order: 9, element: 'Mood Range Slider', role: 'Input Range Slider', label: '#mob-mood-slider', desc: 'Custom tactile range slider. Aria-valuenow=3, Aria-valuetext="Neutral Mood". Readable via swipe actions.' },
      { order: 10, element: 'Meds Selection Label', role: 'Form Label', label: 'label[for="mob-meds-select"]', desc: 'Connects dropdown select element.' },
      { order: 11, element: 'Meds Select Menu', role: 'Combobox Select', label: '#mob-meds-select', desc: 'Large selection dropdown lists. Limits motor friction.' },
      { order: 12, element: 'Save Button', role: 'Button Submit', label: '.form-submit-btn', desc: 'Triggers validation loops. High-contrast color blocks.' }
    ],
    m4: [
      { order: 1, element: 'Reports Title', role: 'Header (H4)', label: 'h4.screen-title', desc: 'First header context.' },
      { order: 2, element: 'Weekly Tab Toggle', role: 'Tab Button', label: '#mob-tab-weekly', desc: 'Aria-selected="true", controls weekly visual panels.' },
      { order: 3, element: 'Monthly Tab Toggle', role: 'Tab Button', label: '#mob-tab-monthly', desc: 'Aria-selected="false", enables monthly reports panel.' },
      { order: 4, element: 'Visual Graph Wrapper', role: 'Image Graph Card', label: '#mobile-chart-viewport', desc: 'Aria-label: "Weekly steps bar chart. Showing Monday 6500...". Full details announced in text description below. Keyboard accessible focus allows navigation through bar components.' },
      { order: 5, element: 'Summary Card Title', role: 'Header (H5)', label: 'h5:nth-of-type(2)', desc: 'Announces detailed text summary section.' },
      { order: 6, element: 'A11y Text Summary', role: 'Paragraph Description', label: '.summary-para', desc: 'Provides semantic, written context of chart data points for visual screen readers.' }
    ]
  };

  function updateA11yDrawer(screenKey) {
    const records = mobileA11yData[screenKey];
    a11yFlowList.innerHTML = '';
    
    if (records && mobileA11yCheckbox.checked) {
      records.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
          <strong>[Focus #${item.order}] ${item.element}</strong> (${item.role})<br>
          <span style="color: var(--text-light); font-size: 12px;">Selector: <code>${item.label}</code></span><br>
          <span style="margin-top: 4px; display: block;">${item.desc}</span>
        `;
        a11yFlowList.appendChild(li);
      });
      a11yEmptyMsg.style.display = 'none';
      a11yFlowContainer.style.display = 'block';
    } else {
      a11yEmptyMsg.style.display = 'block';
      a11yFlowContainer.style.display = 'none';
    }
  }

  // Handle mobile screen routing
  mobileScreenSelects.forEach(radio => {
    radio.addEventListener('change', (e) => {
      const selectedScreen = e.target.value;
      
      mobileScreens.forEach(screen => screen.classList.remove('active'));
      const activeScreen = document.getElementById(`screen-${selectedScreen}`);
      if (activeScreen) {
        activeScreen.classList.add('active');
      }

      updateA11yDrawer(selectedScreen);
    });
  });

  // Mobile theme simulation
  mobileDarkModeCheckbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      phoneFrame.classList.add('phone-dark-mode');
    } else {
      phoneFrame.classList.remove('phone-dark-mode');
    }
  });

  // Mobile accessibility annotations overlay trigger
  mobileA11yCheckbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      phoneScreenTarget.classList.add('accessibility-active');
      a11yDrawer.classList.add('active');
    } else {
      phoneScreenTarget.classList.remove('accessibility-active');
      a11yDrawer.classList.remove('active');
    }
    
    // Get currently selected screen key
    const activeRadio = document.querySelector('input[name="mobile-screen-select"]:checked');
    if (activeRadio) {
      updateA11yDrawer(activeRadio.value);
    }
  });

  // Initialize details
  updateA11yDrawer('m1');

  // ==========================================================================
  // 5. Mobile Screen M3: Form Validation Simulation
  // ==========================================================================
  const mobForm = document.getElementById('mobile-health-form');
  const mobStepsInput = document.getElementById('mob-steps-input');
  const mobWaterInput = document.getElementById('mob-water-input');
  const mobStepsError = document.getElementById('mob-steps-error');
  const mobWaterError = document.getElementById('mob-water-error');
  const mobErrorSummary = document.getElementById('mobile-form-summary-box');
  const mobSuccessSummary = document.getElementById('mobile-form-success-box');

  mobForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let hasErrors = false;
    const errorsList = [];
    
    // Reset indicators
    mobStepsInput.classList.remove('error-input');
    mobWaterInput.classList.remove('error-input');
    mobStepsError.style.display = 'none';
    mobWaterError.style.display = 'none';
    mobErrorSummary.style.display = 'none';
    mobSuccessSummary.style.display = 'none';

    // Validate Steps
    const stepsVal = parseInt(mobStepsInput.value.trim());
    if (isNaN(stepsVal) || stepsVal < 0) {
      mobStepsInput.classList.add('error-input');
      mobStepsError.style.display = 'block';
      errorsList.push({ id: '#mob-steps-input', text: 'Steps walked must be a positive number' });
      hasErrors = true;
    }

    // Validate Water
    const waterVal = parseInt(mobWaterInput.value.trim());
    if (isNaN(waterVal) || waterVal <= 0) {
      mobWaterInput.classList.add('error-input');
      mobWaterError.style.display = 'block';
      errorsList.push({ id: '#mob-water-input', text: 'Water intake must be a positive number of cups' });
      hasErrors = true;
    }

    if (hasErrors) {
      // Build dynamic WCAG error summary lists
      const listContainer = mobErrorSummary.querySelector('ul');
      listContainer.innerHTML = '';
      
      errorsList.forEach(err => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = err.id;
        a.textContent = err.text;
        
        // Form keyboard click to error field focus helper
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          const targetEl = document.querySelector(err.id);
          if (targetEl) targetEl.focus();
        });
        
        li.appendChild(a);
        listContainer.appendChild(li);
      });

      mobErrorSummary.querySelector('h5').textContent = `Form Error: ${errorsList.length} field${errorsList.length > 1 ? 's' : ''} require correction`;
      mobErrorSummary.style.display = 'block';
      mobErrorSummary.focus(); // Shift focus for screen readers
    } else {
      mobSuccessSummary.style.display = 'block';
      mobSuccessSummary.focus();
      mobForm.reset();
    }
  });

  // Custom range accessibility indicator synchronization
  const moodSlider = document.getElementById('mob-mood-slider');
  const moodLabels = document.querySelectorAll('.slider-labels-row span');
  const moodTexts = ["Poor Mood", "Slightly Low Mood", "Neutral Mood", "Good Mood", "Excellent Mood"];

  moodSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    
    // Sync ARIA accessibility descriptors
    moodSlider.setAttribute('aria-valuenow', val);
    moodSlider.setAttribute('aria-valuetext', moodTexts[val - 1]);

    // Update labels highlights
    moodLabels.forEach((lbl, idx) => {
      if ((val <= 2 && idx === 0) || (val === 3 && idx === 1) || (val >= 4 && idx === 2)) {
        lbl.classList.add('active');
      } else {
        lbl.classList.remove('active');
      }
    });
  });

  // ==========================================================================
  // 6. Mobile Screen M4: SVG Interactive Chart Bars
  // ==========================================================================
  const chartBars = document.querySelectorAll('#mobile-chart-viewport .interactive-bar-group');
  const chartTooltip = document.getElementById('chart-tooltip-panel');
  const daysTranslation = {
    M: "Monday",
    Tu: "Tuesday",
    W: "Wednesday",
    Th: "Thursday",
    F: "Friday",
    Sa: "Saturday",
    Su: "Sunday"
  };

  chartBars.forEach(bar => {
    bar.addEventListener('click', () => {
      // Remove active class from siblings
      chartBars.forEach(b => {
        b.classList.remove('active');
        b.querySelector('rect').setAttribute('fill', b.getAttribute('data-value').includes('Goal Met') ? 'var(--color-success-500)' : 'var(--color-primary-500)');
      });

      // Activate current
      bar.classList.add('active');
      bar.querySelector('rect').setAttribute('fill', 'var(--color-primary-600)');
      
      const dayShort = bar.getAttribute('data-day');
      const valStr = bar.getAttribute('data-value');
      const fullDay = daysTranslation[dayShort] || dayShort;

      // Update interactive accessibility labels
      chartTooltip.innerHTML = `<strong>${fullDay} Detail:</strong> ${valStr}.`;
      
      // Update screen reader accessible image description
      const viewport = document.getElementById('mobile-chart-viewport');
      viewport.setAttribute('aria-label', `Weekly steps bar chart. Currently selected: ${fullDay} detailing ${valStr}.`);
    });
  });

  // ==========================================================================
  // 7. Section 3: Responsive Web Simulator
  // ==========================================================================
  const webScreenBtns = document.querySelectorAll('[data-web-screen]');
  const webScreens = document.querySelectorAll('.web-screen-view');
  const browserFrame = document.getElementById('browser-view-target');
  const viewportDesktopBtn = document.getElementById('btn-viewport-desktop');
  const viewportTabletBtn = document.getElementById('btn-viewport-tablet');
  const webA11yBtn = document.getElementById('web-accessibility-overlay-btn');

  // Switch Web screens W1-W3
  webScreenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const screenKey = btn.getAttribute('data-web-screen');
      
      webScreenBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      webScreens.forEach(scr => scr.classList.remove('active'));
      const targetScreen = document.getElementById(`screen-${screenKey}`);
      if (targetScreen) {
        targetScreen.classList.add('active');
      }

      // Update address bar text dynamically for high visual fidelity
      const urlText = browserFrame.querySelector('.url-text');
      if (screenKey === 'w1') urlText.textContent = 'https://healthtrack.org/dashboard';
      if (screenKey === 'w2') urlText.textContent = 'https://healthtrack.org/logs/new';
      if (screenKey === 'w3') urlText.textContent = 'https://healthtrack.org/reports/dossier_mrobinson';
    });
  });

  // Viewport togglers
  viewportDesktopBtn.addEventListener('click', () => {
    viewportDesktopBtn.classList.add('active');
    viewportTabletBtn.classList.remove('active');
    
    browserFrame.classList.remove('scaled-tablet');
    browserFrame.classList.add('scaled-desktop');
  });

  viewportTabletBtn.addEventListener('click', () => {
    viewportTabletBtn.classList.add('active');
    viewportDesktopBtn.classList.remove('active');
    
    browserFrame.classList.remove('scaled-desktop');
    browserFrame.classList.add('scaled-tablet');
  });

  // Enable initial scaled layout
  browserFrame.classList.add('scaled-desktop');

  // Trigger browser print
  const printDossierBtn = document.getElementById('btn-trigger-print');
  if (printDossierBtn) {
    printDossierBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // W2 Web Form validation simulation
  const webForm = document.getElementById('web-health-form');
  const webSystolic = document.getElementById('web-systolic-input');
  const webSteps = document.getElementById('web-steps-input');
  const webSystolicError = document.getElementById('web-systolic-error');
  const webStepsError = document.getElementById('web-steps-error');
  const webErrorSummary = document.getElementById('web-form-error-summary');

  webForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let hasErrors = false;
    const errorsList = [];

    // Reset styles
    webSystolic.classList.remove('error-input');
    webSteps.classList.remove('error-input');
    webSystolicError.style.display = 'none';
    webStepsError.style.display = 'none';
    webErrorSummary.style.display = 'none';

    // Validate Systolic (Safety limits: 90 - 180)
    const sysVal = parseInt(webSystolic.value.trim());
    if (isNaN(sysVal) || sysVal < 90 || sysVal > 180) {
      webSystolic.classList.add('error-input');
      webSystolicError.style.display = 'block';
      errorsList.push({ id: '#web-systolic-input', text: 'Systolic Blood Pressure must be a positive integer within safety limits (90 - 180)' });
      hasErrors = true;
    }

    // Validate Steps
    const stepsVal = parseInt(webSteps.value.trim());
    if (isNaN(stepsVal) || stepsVal < 0 || stepsVal > 60000) {
      webSteps.classList.add('error-input');
      webStepsError.style.display = 'block';
      errorsList.push({ id: '#web-steps-input', text: 'Steps logged cannot exceed 60,000 steps or be negative' });
      hasErrors = true;
    }

    if (hasErrors) {
      // Populate WCAG error summary lists
      const listContainer = webErrorSummary.querySelector('ol');
      listContainer.innerHTML = '';
      
      errorsList.forEach(err => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = err.id;
        a.textContent = err.text;
        
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          const targetEl = document.querySelector(err.id);
          if (targetEl) targetEl.focus();
        });
        
        li.appendChild(a);
        listContainer.appendChild(li);
      });

      webErrorSummary.style.display = 'block';
      webErrorSummary.focus();
    } else {
      spawnToast('success', 'Health Record Submitted', 'Web dashboard logs updated successfully.');
      webForm.reset();
    }
  });

  // Web accessibility simulation overlays
  webA11yBtn.addEventListener('click', () => {
    const isPressed = webA11yBtn.getAttribute('aria-pressed') === 'true';
    webA11yBtn.setAttribute('aria-pressed', !isPressed);
    webA11yBtn.classList.toggle('active');

    const browserScroll = document.getElementById('browser-scroll-container');
    browserScroll.classList.toggle('accessibility-active');
    
    // Add overlays inside the browser simulator
    if (browserScroll.classList.contains('accessibility-active')) {
      // Highlight landmark regions
      const landmarks = browserScroll.querySelectorAll('aside, header, main, fieldset, nav, footer');
      landmarks.forEach(lm => {
        lm.style.position = 'relative';
        lm.style.outline = '2px dashed var(--color-primary-600)';
      });
      spawnToast('info', 'Web Accessibility Annotations Active', 'Landmark layouts and aria roles outlined inside simulator.');
    } else {
      const landmarks = browserScroll.querySelectorAll('aside, header, main, fieldset, nav, footer');
      landmarks.forEach(lm => {
        lm.style.outline = 'none';
      });
    }
  });

  // ==========================================================================
  // 8. Section 4: Component Library Playground
  // ==========================================================================
  const sizeSelect = document.getElementById('btn-size-select');
  const sandboxButtons = document.querySelectorAll('.component-canvas .btn-showcase-row button');

  // Change sizes on select
  sizeSelect.addEventListener('change', (e) => {
    const selectedSize = e.target.value; // btn-sm, btn-md, btn-lg
    
    sandboxButtons.forEach(btn => {
      // Remove other sizes
      btn.classList.remove('btn-sm', 'btn-md', 'btn-lg');
      btn.classList.add(selectedSize);
    });
  });

  // Password visibility toggle
  const pwdInput = document.getElementById('input-demo-password');
  const pwdToggle = document.querySelector('.password-toggle-btn');

  pwdToggle.addEventListener('click', () => {
    const isPwd = pwdInput.type === 'password';
    pwdInput.type = isPwd ? 'text' : 'password';
    pwdToggle.textContent = isPwd ? 'Hide' : 'Show';
    pwdToggle.setAttribute('aria-label', isPwd ? 'Hide password in clear text' : 'Show password in clear text');
  });

  // Triggering live alerts
  const triggerInlineBtn = document.getElementById('trigger-inline-alert');
  const triggerBannerBtn = document.getElementById('trigger-banner-alert');
  const triggerToastBtn = document.getElementById('trigger-toast-alert');
  const alertContainer = document.getElementById('alerts-rendered-container');

  // Toggles inline warnings
  triggerInlineBtn.addEventListener('click', () => {
    const inlineCol = alertContainer.querySelector('.alert-sandbox-column');
    if (inlineCol.style.display === 'none') {
      inlineCol.style.display = 'flex';
      triggerInlineBtn.textContent = 'Hide Inline Alerts';
    } else {
      inlineCol.style.display = 'none';
      triggerInlineBtn.textContent = 'Show Inline Alerts';
    }
  });

  // Banner toggle simulation
  triggerBannerBtn.addEventListener('click', () => {
    // Look at W1 simulated dashboard banner alert
    const bannerAlert = document.querySelector('#screen-w1 .alert.banner');
    if (bannerAlert) {
      const isHidden = bannerAlert.style.display === 'none';
      bannerAlert.style.display = isHidden ? 'flex' : 'none';
      spawnToast(isHidden ? 'warning' : 'neutral', 'Banner Alert Toggled', isHidden ? 'Warning banner displayed on Web Dashboard.' : 'Warning banner hidden.');
    }
  });

  // Spawns pop-up toast alerts
  triggerToastBtn.addEventListener('click', () => {
    const types = ['success', 'warning', 'error', 'info', 'neutral'];
    const titles = ['Daily Goal Met', 'Adherence Warning', 'Critical Vital Check', 'Appointment Update', 'Database Sync'];
    const texts = [
      'You logged 8,000 steps today. Keep it up!',
      'Evening dose of Atorvastatin scheduled in 10 minutes.',
      'Blood pressure reading recorded as 135/88. Monitor closely.',
      'Dr. Thorne confirmed your next consultation for Friday at 10 AM.',
      'Sensor background check successfully completed.'
    ];

    const randomIdx = Math.floor(Math.random() * types.length);
    spawnToast(types[randomIdx], titles[randomIdx], texts[randomIdx]);
  });

  // Global toast spawner function
  function spawnToast(type, title, text) {
    const container = document.getElementById('toast-spawn-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `alert alert-${type}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
    
    // Choose icon
    let icon = 'ℹ';
    if (type === 'success') icon = '✔';
    if (type === 'warning') icon = '⚠️';
    if (type === 'error') icon = '✖';
    if (type === 'neutral') icon = '⚙';

    toast.innerHTML = `
      <span class="alert-icon" aria-hidden="true">${icon}</span>
      <div class="alert-content">
        <span class="alert-title">${title}</span>
        <span class="alert-text">${text}</span>
      </div>
      <button class="alert-close" aria-label="Close notification">&times;</button>
    `;

    // Connect close button
    const closeBtn = toast.querySelector('.alert-close');
    closeBtn.addEventListener('click', () => {
      toast.remove();
    });

    container.appendChild(toast);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'fadeOut 0.3s forwards';
        toast.addEventListener('animationend', () => toast.remove());
      }
    }, 4000);
  }

  // Dismiss inline alerts in playground
  const dismissBtns = document.querySelectorAll('.alert-close');
  dismissBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const alertBox = e.target.closest('.alert');
      if (alertBox && !alertBox.parentNode.classList.contains('toast-spawn-container')) {
        alertBox.style.display = 'none';
        spawnToast('neutral', 'Alert Dismissed', 'You closed a visual notification.');
      }
    });
  });
});
