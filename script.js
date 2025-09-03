document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle functionality
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  }
  
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '☀️';
    } else {
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '🌙';
    }
  });

  // Navigation functionality
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navLinks.forEach(n => n.classList.remove('active'));
      link.classList.add('active');
      const target = document.querySelector(link.getAttribute('href'));
      target && target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Update active navigation link on scroll
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop;
      if (pageYOffset >= top - 120) {
        current = sec.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  });

  // Skills tabs functionality
  const tabButtons = document.querySelectorAll('.tab-button');
  const skillContents = document.querySelectorAll('.skill-content');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      skillContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const contentId = btn.getAttribute('data-tab') + '-content';
      document.getElementById(contentId)?.classList.add('active');
    });
  });

  // Initialize EmailJS
  (function() {
    emailjs.init("CFYlJJtKF7sw78Nk5");
  })();

  // Contact form functionality
  const contactForm = document.getElementById('contact-form');
  const statusMessage = document.getElementById('status-message');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      emailjs.sendForm('service_1w5yy7l', 'template_dj0mp5n', contactForm)
        .then(function() {
          statusMessage.textContent = 'Thank you for your message! I will get back to you soon.';
          statusMessage.className = 'status-message success';
          statusMessage.style.display = 'block';
          contactForm.reset();
        }, function(error) {
          statusMessage.textContent = 'Failed to send message. Please try again later or contact me directly.';
          statusMessage.className = 'status-message error';
          statusMessage.style.display = 'block';
          console.error('EmailJS Error:', error);
        })
        .finally(function() {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          
          setTimeout(function() {
            statusMessage.style.display = 'none';
          }, 5000);
        });
    });
  }

  // Animate progress bars when in viewport
  const progressBars = document.querySelectorAll('.progress-bar');
  const animateProgress = () => {
    progressBars.forEach(bar => {
      const rect = bar.getBoundingClientRect().top;
      const screen = window.innerHeight * .9;
      if (rect < screen) {
        bar.style.width = bar.style.width;
      }
    });
  };
  animateProgress();
  window.addEventListener('scroll', animateProgress);

  // Fade-in animation for elements
  const fades = document.querySelectorAll('.fade-in');
  const checkFade = () => {
    fades.forEach(el => {
      const rect = el.getBoundingClientRect().top;
      const screen = window.innerHeight * .9;
      if (rect < screen) {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  };
  checkFade();
  window.addEventListener('scroll', checkFade);

  // Mobile menu functionality
  const overlay = document.getElementById('overlay');
  const sideMenu = document.getElementById('side-menu');
  const sideClose = document.getElementById('side-close');
  const menuToggle = document.getElementById('menu-toggle');

  function openMenu() {
    overlay.classList.add('open');
    sideMenu.classList.add('open');
    menuToggle.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    sideMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    sideMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    sideMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', () => sideMenu.classList.contains('open') ? closeMenu() : openMenu());
  sideClose.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sideMenu.classList.contains('open')) closeMenu();
  });

  // Side menu navigation
  sideMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
      closeMenu();
    });
  });

  // Add smooth transition for section navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Enhanced Education Section - Add more information dynamically
  const educationSection = document.getElementById('education');
  if (educationSection) {
    const educationDetails = [
      {
        title: "Advanced Diploma in ICT in Applications Development",
        institution: "Walter Sisulu University",
        period: "2025 - Present",
        description: "Currently expanding my knowledge in advanced software development concepts, cloud computing, and enterprise application architecture.",
        achievements: ["Studying advanced algorithms", "Learning cloud deployment strategies", "Exploring AI integration in applications"]
      },
      {
        title: "Diploma in ICT in Applications Development",
        institution: "Walter Sisulu University",
        period: "2022 - 2024",
        description: "Graduated with Cum Laude honors, demonstrating excellence in software development principles and practices.",
        achievements: ["Cum Laude graduation", "Specialized in Java and .NET development", "Completed advanced database management course"]
      },
      {
        title: "National Senior Certificate",
        institution: "Dr Molefi Secondary School",
        period: "2015 - 2020",
        description: "Completed my high school education with focus on Mathematics and Physical Sciences.",
        achievements: ["Mathematics distinction", "Physical Sciences distinction", "Member of Science Club"]
      }
    ];

    const educationCards = educationSection.querySelectorAll('.education-card');
    
    educationCards.forEach((card, index) => {
      if (educationDetails[index]) {
        const detail = educationDetails[index];
        const content = card.querySelector('.education-content');
        
        // Add period
        const periodEl = document.createElement('p');
        periodEl.innerHTML = `<strong>Period:</strong> ${detail.period}`;
        content.appendChild(periodEl);
        
        // Add description
        const descriptionEl = document.createElement('p');
        descriptionEl.textContent = detail.description;
        content.appendChild(descriptionEl);
        
        // Add achievements
        const achievementsTitle = document.createElement('h4');
        achievementsTitle.textContent = "Key Achievements:";
        achievementsTitle.style.marginTop = "15px";
        content.appendChild(achievementsTitle);
        
        const achievementsList = document.createElement('ul');
        achievementsList.style.marginLeft = "20px";
        detail.achievements.forEach(achievement => {
          const li = document.createElement('li');
          li.textContent = achievement;
          achievementsList.appendChild(li);
        });
        content.appendChild(achievementsList);
      }
    });
  }

  // Make profile picture bigger
  const profileImg = document.querySelector('.profile-img');
  if (profileImg) {
    profileImg.style.maxWidth = '350px';
    profileImg.style.borderWidth = '6px';
  }
});