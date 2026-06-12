/**
 * Cybersecurity Portfolio - Interactive Scripting
 * Author: Mujahudeen
 * Technology Stack: jQuery, Vanilla JS & Web Audio API
 */

$(document).ready(function() {

  // ==========================================================================
  // 1. Audio System (Synthetic Web Audio API)
  // ==========================================================================
  let audioCtx = null;
  let soundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playSynthSound(freq, duration, type = 'sine', volume = 0.05) {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context error: ", e);
    }
  }

  // Audio sounds presets
  const soundEffects = {
    keyClick: () => playSynthSound(900, 0.04, 'triangle', 0.03),
    accessGranted: () => {
      playSynthSound(440, 0.1, 'sine', 0.06);
      setTimeout(() => playSynthSound(880, 0.2, 'sine', 0.06), 100);
    },
    error: () => {
      playSynthSound(150, 0.3, 'sawtooth', 0.08);
    },
    success: () => {
      playSynthSound(587.33, 0.08, 'sine', 0.05);
      setTimeout(() => playSynthSound(698.46, 0.08, 'sine', 0.05), 80);
      setTimeout(() => playSynthSound(880.00, 0.25, 'sine', 0.06), 160);
    },
    hover: () => playSynthSound(600, 0.03, 'sine', 0.02)
  };

  // Sound toggle button click
  $('#audioToggleBtn').on('click', function() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      initAudio();
      $('#audioIcon').removeClass('fa-volume-xmark').addClass('fa-volume-high text-success');
      $('#audioLabel').text('Synth: ON').addClass('text-success');
      soundEffects.accessGranted();
    } else {
      $('#audioIcon').removeClass('fa-volume-high text-success').addClass('fa-volume-xmark');
      $('#audioLabel').text('Synth: OFF').removeClass('text-success');
    }
  });

  // Attach hover sounds to all cyber-buttons and cards
  $('.cyber-btn, .cyber-card, .nav-link, .filter-btn, .social-btn').on('mouseenter', function() {
    if (soundEnabled) soundEffects.hover();
  });


  // ==========================================================================
  // 2. Matrix Rain Background Animation
  // ==========================================================================
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');

  let columns = [];
  const fontSize = 14;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*+-/[]{}<>".split("");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const numColumns = Math.floor(canvas.width / fontSize) + 1;
    columns = Array(numColumns).fill(1).map(() => Math.random() * -100);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(2, 2, 4, 0.08)'; // Semi-transparent black to create trailing effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px 'Fira Code', monospace`;

    for (let i = 0; i < columns.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = columns[i] * fontSize;

      // Color shifts: green gradients, occasionally cyan / blue dots
      const colorRand = Math.random();
      if (colorRand > 0.98) {
        ctx.fillStyle = '#00f0ff'; // Neon Cyan
      } else if (colorRand > 0.96) {
        ctx.fillStyle = '#0066ff'; // Neon Blue
      } else {
        ctx.fillStyle = '#00ff66'; // Neon Green
      }

      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        columns[i] = 0;
      }
      columns[i]++;
    }
  }

  let matrixInterval = setInterval(drawMatrix, 35);


  // ==========================================================================
  // 3. Loader Console Screen Simulation
  // ==========================================================================
  const loaderLogs = [
    "SYS: INITIALIZING SECURE SESSION DECRYPT...",
    "SYS: HANDSHAKE PROTOCOL SHIFTING -> TLS 1.3",
    "SYS: KERNEL MODULE LOADED [OK]",
    "SYS: SCANNING INTEGRITY FOR PORTFOLIO TARGETS...",
    "SYS: DECRYPTING ABOUT_ME_DOSSIER [SECTOR_A]",
    "SYS: FETCHING EXPERTISE_MATRIX AND SERVICES...",
    "SYS: LOADING LIVEWIRE TRAINING LOGS...",
    "SYS: CHECKING WEB CRITICAL CERTIFICATES...",
    "SYS: BYPASSING FIREWALL REPOSITORIES... GRANTED",
    "SYS: PORTAL DECRYPTION COMPLETE! INITIALIZING USER UI."
  ];

  let currentLogIdx = 0;
  const consoleContainer = document.getElementById('loader-console');
  const progressFill = document.getElementById('loader-progress');
  const loaderStatusText = document.getElementById('loader-status');

  function triggerLoaderSequence() {
    if (currentLogIdx < loaderLogs.length) {
      const line = document.createElement('div');
      line.className = 'loader-line';
      line.innerHTML = `<span style="color: var(--neon-cyan)">[+]</span> ${loaderLogs[currentLogIdx]}`;
      consoleContainer.appendChild(line);
      consoleContainer.scrollTop = consoleContainer.scrollHeight;

      // Update progress fill
      const percent = Math.floor(((currentLogIdx + 1) / loaderLogs.length) * 100);
      progressFill.style.width = `${percent}%`;
      loaderStatusText.innerText = `DECRYPTING MODULES... ${percent}%`;

      currentLogIdx++;
      
      // Calculate dynamic timeout
      const randTimeout = 120 + Math.random() * 220;
      setTimeout(triggerLoaderSequence, randTimeout);
    } else {
      // Finished
      loaderStatusText.innerText = "ACCESS GRANTED. REDIRECTING...";
      loaderStatusText.style.color = "var(--neon-green)";
      
      if (soundEnabled) soundEffects.accessGranted();

      setTimeout(function() {
        $('#hacker-loader').fadeOut(800, function() {
          $(this).remove();
          // Trigger type animation on entry
          startTypeAnimation();
        });
      }, 700);
    }
  }

  // Start the loader sequences
  triggerLoaderSequence();


  // ==========================================================================
  // 4. Hero Section Typing Effect
  // ==========================================================================
  const roles = [
    "Cybersecurity Trainer",
    "Ethical Hacker",
    "Full Stack MERN Developer",
    "AI Development Architect"
  ];
  let roleIdx = 0;
  let textCharIdx = 0;
  let isDeleting = false;
  const typeContainer = document.getElementById('typing-text');

  function startTypeAnimation() {
    if (!typeContainer) return;
    const currentFullText = roles[roleIdx];

    if (isDeleting) {
      typeContainer.innerText = currentFullText.substring(0, textCharIdx - 1);
      textCharIdx--;
    } else {
      typeContainer.innerText = currentFullText.substring(0, textCharIdx + 1);
      textCharIdx++;
    }

    let typeSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && textCharIdx === currentFullText.length) {
      typeSpeed = 1800; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && textCharIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typeSpeed = 400; // Brief pause before typing next
    }

    setTimeout(startTypeAnimation, typeSpeed);
  }


  // ==========================================================================
  // 5. Interactive Terminal Shell Interpreter
  // ==========================================================================
  const terminalInput = document.getElementById('terminal-input');
  const terminalContent = document.getElementById('terminal-content');

  if (terminalInput) {
    terminalInput.addEventListener('keydown', function(e) {
      if (soundEnabled) soundEffects.keyClick();
      
      if (e.key === 'Enter') {
        const cmd = this.value.trim().toLowerCase();
        this.value = '';
        executeTerminalCommand(cmd);
      }
    });

    // Prevent losing focus on terminal body click
    $('#hero-terminal').on('click', function() {
      terminalInput.focus();
    });
  }

  function printLine(text, typeClass = '') {
    const line = document.createElement('div');
    line.className = `term-line ${typeClass}`;
    line.innerHTML = text;
    // Insert before the input row
    const inputRow = terminalContent.querySelector('.term-input-row');
    terminalContent.insertBefore(line, inputRow);
    terminalContent.scrollTop = terminalContent.scrollHeight;
  }

  function executeTerminalCommand(cmd) {
    // Print user command entry
    printLine(`<span class="term-prompt">guest@mujahudeen:~$</span> <span class="term-cyan">${escapeHtml(cmd)}</span>`);

    if (cmd === '') return;

    switch (cmd) {
      case 'help':
        printLine('Available security commands:', 'term-dim');
        printLine('  <span class="term-green">about</span>       - Reveal dossier information on Mujahudeen');
        printLine('  <span class="term-green">skills</span>      - Scan technical capability values');
        printLine('  <span class="term-green">services</span>    - Output details of solutions provided');
        printLine('  <span class="term-green">projects</span>    - List repository operations & apps');
        printLine('  <span class="term-green">experience</span>  - Reveal professional history timeline');
        printLine('  <span class="term-green">contact</span>     - Display communication nodes');
        printLine('  <span class="term-green">sysinfo</span>     - Retrieve hardware/environment statistics');
        printLine('  <span class="term-green">clear</span>       - Clear shell dashboard logs');
        printLine('  <span class="term-green">matrix</span>      - Toggle background matrix simulation');
        break;

      case 'about':
        printLine('DOSSIER: Mujahudeen', 'term-dim');
        printLine('Current Role: Cybersecurity Trainer at Livewire');
        printLine('Education   : BCA - TBML College');
        printLine('Focus Area  : Ethical Hacking, Network Security, MERN Stack Architect, Artificial Intelligence integration.');
        break;

      case 'skills':
        printLine('SCANNING EXPERTISE MATRIX...', 'term-dim');
        printLine('  Ethical Hacking: [███████████████████-] 95%');
        printLine('  MERN Stack     : [██████████████████--] 92%');
        printLine('  NetSec         : [██████████████████--] 88%');
        printLine('  Python & AI    : [████████████████----] 80%');
        break;

      case 'services':
        printLine('SOLUTIONS REGISTERED:', 'term-dim');
        printLine('  - Cybersecurity Training');
        printLine('  - Ethical Hacking Labs Design');
        printLine('  - Secure MERN Web Apps');
        printLine('  - AI Scripting & Auditing');
        break;

      case 'projects':
        printLine('ACTIVE PROJECT CATALOG:', 'term-dim');
        printLine('  [1] Aegis Pentest CTF Sandbox (Kali Linux/Docker)');
        printLine('  [2] Valkyrie Secure Dashboard (MERN Stack)');
        printLine('  [3] Cerberus Log Parser AI (Python/ML)');
        printLine('  [4] Sentinel Port Scanner (Socket Scan Tool)');
        break;

      case 'experience':
        printLine('CHRONICLE OUTLINE:', 'term-dim');
        printLine('  2024-PRES : Cybersecurity Trainer @ Livewire');
        printLine('              - Mentored 500+ students, built target labs.');
        printLine('  2021-2024 : BCA Undergraduate @ TBML College');
        printLine('              - Web architectures, crypto fundamentals.');
        break;

      case 'contact':
        printLine('COMMUNICATION TARGET NODES:', 'term-dim');
        printLine('  Email   : mujahudeen@example.com');
        printLine('  LinkedIn: linkedin.com/in/mujahudeen-sec');
        printLine('  GitHub  : github.com/mujahudeen-git');
        break;

      case 'sysinfo':
        printLine('RETRIEVING CLIENT NODE DATA...', 'term-dim');
        printLine(`  UA   : ${navigator.userAgent.substring(0, 50)}...`);
        printLine(`  RES  : ${window.screen.width}x${window.screen.height}`);
        printLine(`  PORT : 443 (SECURE HTTPS)`);
        printLine(`  LAT  : 32ms (SIMULATED NODE CONNECT)`);
        break;

      case 'clear':
        // Keep only input prompt
        const lines = terminalContent.querySelectorAll('.term-line');
        lines.forEach(l => l.remove());
        break;

      case 'matrix':
        if (matrixInterval) {
          clearInterval(matrixInterval);
          matrixInterval = null;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          printLine('MATRIX STREAM SHUTDOWN [DISABLED]', 'term-red');
        } else {
          matrixInterval = setInterval(drawMatrix, 35);
          printLine('MATRIX STREAM DECRYPTED [ENABLED]', 'term-green');
        }
        break;

      default:
        if (soundEnabled) soundEffects.error();
        printLine(`Command not found: '${escapeHtml(cmd)}'. Type 'help' for support.`, 'term-red');
    }
  }

  function escapeHtml(string) {
    return String(string).replace(/[&<>"'`=\/]/g, function(s) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
        '/': '&#x2F;',
        '=': '&#x3D;'
      }[s];
    });
  }


  // ==========================================================================
  // 6. Navigation Scroll & Scroll Top System
  // ==========================================================================
  $(window).on('scroll', function() {
    // Navbar styling toggle
    if ($(window).scrollTop() > 50) {
      $('.cyber-navbar').addClass('navbar-scrolled');
      $('#scrollTopBtn').addClass('visible');
    } else {
      $('.cyber-navbar').removeClass('navbar-scrolled');
      $('#scrollTopBtn').removeClass('visible');
    }
    
    // Active Navigation Highlighting
    const scrollPos = $(window).scrollTop() + 150;
    $('section').each(function() {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');
      
      if (scrollPos >= top && scrollPos <= bottom) {
        $('.navbar-nav .nav-link').removeClass('active');
        $(`.navbar-nav .nav-link[href="#${id}"]`).addClass('active');
      }
    });
  });

  // Smooth Scroll on nav click
  $('.navbar-nav a, .cyber-btn, .navbar-brand').on('click', function(e) {
    const targetHref = $(this).attr('href');
    
    if (targetHref && targetHref.startsWith('#')) {
      e.preventDefault();
      const offset = 85;
      const targetElement = $(targetHref);
      
      if (targetElement.length) {
        $('html, body').animate({
          scrollTop: targetElement.offset().top - offset
        }, 800);
      }
    }
  });

  // Return to top button action
  $('#scrollTopBtn').on('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 800);
  });


  // ==========================================================================
  // 7. Interactive Counters & Scroll Reveal Observers
  // ==========================================================================
  
  // Custom scroll reveal system using IntersectionObserver
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // If it's a progress bar, animate its fill
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach(fill => {
          const targetPercent = fill.getAttribute('data-percent');
          fill.style.width = `${targetPercent}%`;
        });

        // If it contains numerical count counters, animate them
        const counters = entry.target.querySelectorAll('.counter-item');
        counters.forEach(counter => {
          if (!counter.classList.contains('counted')) {
            counter.classList.add('counted');
            animateCounter(counter);
          }
        });

        // Unobserve once animated
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  function animateCounter(counterElement) {
    const target = parseInt(counterElement.getAttribute('data-target'));
    const speed = 2000; // Animation duration in ms
    const increment = target / (speed / 16); // 60 FPS update
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counterElement.innerText = target + "+";
        clearInterval(timer);
      } else {
        counterElement.innerText = Math.floor(current);
      }
    }, 16);
  }


  // ==========================================================================
  // 8. Projects Tag Filter Layout (jQuery)
  // ==========================================================================
  $('.filter-btn').on('click', function() {
    if (soundEnabled) soundEffects.keyClick();
    
    // Toggle active filter button
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    const filterVal = $(this).attr('data-filter');

    if (filterVal === 'all') {
      $('.project-item').fadeOut(300).promise().done(function() {
        $('.project-item').fadeIn(300);
      });
    } else {
      $('.project-item').fadeOut(300).promise().done(function() {
        $(`.project-item.${filterVal}`).fadeIn(300);
      });
    }
  });


  // ==========================================================================
  // 9. Contact Form Validator & Transmission Emulation
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const alertContainer = document.getElementById('form-feedback-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const form = $(this);
      const submitBtn = $('#contact-submit-btn');

      // Bootstrap validation layout trigger
      if (!this.checkValidity()) {
        e.stopPropagation();
        form.addClass('was-validated');
        if (soundEnabled) soundEffects.error();
        return;
      }

      form.removeClass('was-validated');
      submitBtn.prop('disabled', true);
      
      // Simulate cryptographic packet sending sequence
      if (soundEnabled) soundEffects.keyClick();
      alertContainer.classList.remove('d-none');
      const alertBody = alertContainer.querySelector('div');
      
      alertBody.className = "p-3 border rounded text-center font-mono small border-info text-info";
      alertBody.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> ENCRYPTING DATA TRANSFERS...';

      let stage = 0;
      const progressSteps = [
        "ENCRYPTING PAYLOAD WITH AES-256...",
        "CONNECTING TO GATEWAY ROTATOR...",
        "TRANSMITTING DATA PACKET...",
        "TRANSMISSION VERIFIED. LINK STABLE!"
      ];

      const interval = setInterval(() => {
        if (stage < progressSteps.length) {
          alertBody.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-2"></i> ${progressSteps[stage]}`;
          stage++;
        } else {
          clearInterval(interval);
          
          if (soundEnabled) soundEffects.success();
          
          alertBody.className = "p-3 border rounded text-center font-mono small border-success text-success";
          alertBody.innerHTML = '<i class="fa-solid fa-circle-check me-2"></i> TRANSMISSION RECEIVED. CODES LOCKED.';
          
          // Clear inputs
          contactForm.reset();
          submitBtn.prop('disabled', false);

          // Alert disappears after a timeout
          setTimeout(() => {
            $(alertContainer).fadeOut(500, function() {
              $(this).addClass('d-none').show();
            });
          }, 4500);
        }
      }, 900);
    });
  }

});
