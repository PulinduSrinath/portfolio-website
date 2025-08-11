function hamburg(){
    const navbar = document.querySelector(".dropdown")
    navbar.style.transform = "translateY(0px)"
}

function cancel(){
    const navbar = document.querySelector(".dropdown")
    navbar.style.transform = "translateY(-500px)"
}

// Typewriter Effect
const texts = [
    "DEVELOPER",
    "DESIGNER"
]

let speed = 100;
const textElements = document.querySelector(".typewriter-text");

let textIndex = 0;
let characterIndex = 0;

function typeWriter(){
    if (characterIndex < texts[textIndex].length){
        textElements.innerHTML += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, speed); 
    }
    else{
        setTimeout(eraseText, 1000)
    }
}

function eraseText(){
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML = textElements.innerHTML.slice(0,-1);
        setTimeout(eraseText, 50)
    }
    else{
        textIndex = (textIndex + 1) % texts.length;
        characterIndex = 0;
        setTimeout(typeWriter, 500)
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
});

// Mobile navigation dropdown links
document.querySelectorAll('.dropdown a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    // Close mobile menu
    const navbar = document.querySelector(".dropdown");
    navbar.style.transform = "translateY(-500px)";
    
    // Smooth scroll to section
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back to Top Button
const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
      }
      
      // Create mailto link
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoLink = `mailto:pulindusrinath1201@gmail.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Reset form
      this.reset();
      
      // Show success message
      alert('Thank you for your message! Your email client should now open with the pre-filled message.');
    });
  }
});

// Hire Me Button Handler
document.addEventListener('DOMContentLoaded', function() {
  const hireMeBtn = document.querySelector('.btn1 button');
  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', function() {
      // Scroll to contact section
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});

// Progress Bar Animation
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-bar');
  
  progressBars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0%';
    
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
}

// Trigger progress bar animation when skills section is in view
const skillsSection = document.querySelector('.skills-section');
let skillsAnimated = false;

if (skillsSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !skillsAnimated) {
        animateProgressBars();
        skillsAnimated = true;
      }
    });
  }, { threshold: 0.5 });

  observer.observe(skillsSection);
}

// Enhanced scroll behavior for better user experience
let isScrolling = false;

window.addEventListener('scroll', () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      // Update active navigation
      updateActiveNavigation();
      
      // Update back to top button
      updateBackToTopButton();
      
      isScrolling = false;
    });
    isScrolling = true;
  }
});

function updateActiveNavigation() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav .links a');
  const dropdownLinks = document.querySelectorAll('.dropdown a');
  
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100; // Offset for fixed header
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  // Update main navigation
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === currentSection) {
      link.classList.add('active');
    }
  });
  
  // Update dropdown navigation
  dropdownLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === currentSection) {
      link.classList.add('active');
    }
  });
}

function updateBackToTopButton() {
  const backToTopButton = document.getElementById('back-to-top');
  if (backToTopButton) {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  }
}

// Projects Section Animations
function animateProjectCards() {
  const projectCards = document.querySelectorAll('.project-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// Enhanced about section animations
function animateAboutCards() {
  const infoCards = document.querySelectorAll('.info-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  }, { threshold: 0.3 });

  infoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// Resume cards animations
function animateResumeCards() {
  const resumeCards = document.querySelectorAll('.resume-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 200);
      }
    });
  }, { threshold: 0.2 });

  resumeCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(card);
  });
}

// Image floating animation enhancement
function enhanceImageAnimations() {
  const imageElement = document.querySelector('.main-container .image');
  
  if (imageElement) {
    // Add subtle floating animation
    let floatDirection = 1;
    
    setInterval(() => {
      if (!imageElement.matches(':hover')) {
        floatDirection *= -1;
        imageElement.style.transform = `translateY(${floatDirection * 10}px)`;
      }
    }, 3000);
  }
}

// Initialize all animations and interactions
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all animations
  animateAboutCards();
  animateResumeCards();
  animateProjectCards();
  enhanceImageAnimations();
  
  // Info card interactions
  const infoCards = document.querySelectorAll('.info-card');
  infoCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.background = 'rgba(255, 175, 1, 0.08)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.background = 'rgba(255, 255, 255, 0.05)';
    });
  });
  
  // Resume card hover effects
  const resumeCards = document.querySelectorAll('.resume-card');
  resumeCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.background = 'rgba(255, 175, 1, 0.08)';
    });
    
    card.addEventListener('mouseleave', function() {
      if (!this.classList.contains('education-main')) {
        this.style.background = 'rgba(255, 255, 255, 0.05)';
      } else {
        this.style.background = 'rgba(255, 175, 1, 0.05)';
      }
    });
  });
  
  // Handle project links
  const projectLinks = document.querySelectorAll('.project-link');
  projectLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        console.log('Project link clicked - add actual URL here');
      }
    });
  });
  
  // Download button interactions
  const downloadBtns = document.querySelectorAll('.download-btn');
  downloadBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Enhanced tech tag hover effects
  const techTags = document.querySelectorAll('.tech-tag');
  techTags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Parallax effect for background elements
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.bg-circle');
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.2);
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
});

// CSS animations for resume items
const style = document.createElement('style');
style.textContent = `
  .resume-card {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .info-card {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .resume-card:hover {
    transform: translateY(-8px) !important;
  }
  
  .education-main:hover {
    transform: translateY(-10px) !important;
    box-shadow: 0 20px 40px rgba(255, 175, 1, 0.2) !important;
  }
`;
document.head.appendChild(style);

// Initialize typewriter effect when page loads
window.onload = function() {
  if (textElements) {
    typeWriter();
  }
};