// --- Mobile Navigation Toggle ---
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    // Change menu toggle icon representation (e.g. rotate spans or change background)
    const spans = menuToggle.querySelectorAll('span');
    if (mainNav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close nav menu when clicking a link (mobile)
  const navLinks = mainNav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

// --- Typing Animation (Hero Section) ---
const typingText = document.getElementById('typingText');
const roles = ['Frontend Developer', 'UI/UX Creator', 'Problem Solver', 'Tech Innovator'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  if (!typingText) return;
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typingText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50; // Deleting is faster
  } else {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 150; // Typing is slower
  }

  // Handle word completion or deletion completion
  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    typingSpeed = 2000; // Pause at the end of the word
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 500; // Small pause before starting the next word
  }

  setTimeout(typeEffect, typingSpeed);
}

// Start typing animation on load
document.addEventListener('DOMContentLoaded', () => {
  typeEffect();
});

// --- Active Nav Link Highlight on Scroll ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
  let currentSectionId = '';
  const scrollPosition = window.scrollY + 200; // offset for nav header

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${currentSectionId}`) {
      item.classList.add('active');
    }
  });
});

// --- Skills Progress Bar Animation ---
const skillsSection = document.getElementById('skills');
const progressBars = document.querySelectorAll('.skill-progress-bar');

if (skillsSection && progressBars.length > 0) {
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBars.forEach(bar => {
          const value = bar.getAttribute('data-value');
          bar.style.width = value + '%';
        });
        // Once animated, disconnect observer to avoid repeat animations
        skillsObserver.disconnect();
      }
    });
  }, { threshold: 0.15 });

  skillsObserver.observe(skillsSection);
}

// --- Project Filtering ---
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons and add to clicked
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filterValue === 'all' || category === filterValue) {
        card.style.display = 'flex';
        // Add subtle entrance animation
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// --- Contact Form Submission ---
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate submission
    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '보내는 중...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = '전송 완료!';
      formMessage.textContent = '성공적으로 메시지가 전송되었습니다. 곧 연락해 드리겠습니다!';
      formMessage.classList.add('success');
      formMessage.style.display = 'block';
      contactForm.reset();

      // Reset button state after a few seconds
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        formMessage.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}
