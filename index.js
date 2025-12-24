import { fetchJSON, renderProjects, fetchGitHubData } from './global.js';

// Bulletproof counter animation system
class CounterAnimator {
  constructor() {
    this.animatedCounters = new Set();
    this.init();
  }
  
  init() {
    // Wait for DOM and all async content to load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupCounters());
    } else {
      this.setupCounters();
    }
    
    // Also setup after a delay to catch dynamically loaded content
    setTimeout(() => this.setupCounters(), 1000);
  }
  
  setupCounters() {
    const counters = document.querySelectorAll('.stat-number, .metric-number');
    
    if (counters.length === 0) {
      console.warn('No counters found - retrying in 1 second');
      setTimeout(() => this.setupCounters(), 1000);
      return;
    }
    
    // Create intersection observer with generous settings
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animatedCounters.has(entry.target)) {
          this.animateCounter(entry.target);
          this.animatedCounters.add(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '100px'
    });
    
    // Observe all counters
    counters.forEach(counter => {
      const target = counter.getAttribute('data-target');
      if (target && !isNaN(parseInt(target))) {
        counter.textContent = '0'; // Ensure starting at 0
        observer.observe(counter);
      }
    });
    
    // Fallback: Force animation after 3 seconds if not triggered
    setTimeout(() => {
      counters.forEach(counter => {
        if (!this.animatedCounters.has(counter)) {
          this.animateCounter(counter);
        }
      });
    }, 3000);
  }
  
  animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    
    if (!target || isNaN(target)) {
      console.error('Invalid counter target:', counter);
      return;
    }
    
    const duration = 2000;
    const startTime = performance.now();
    const startValue = 0;
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth easing function
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easeOutCubic * target);
      
      counter.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        counter.textContent = target; // Ensure final value is exact
      }
    };
    
    requestAnimationFrame(animate);
  }
}

// Initialize the counter system
const counterAnimator = new CounterAnimator();

// Load and render projects for the new layout
const projects = await fetchJSON('./lib/projects.json');
const featuredProjects = projects.slice(0, 6); // Show more projects in the new grid

const projectsContainer = document.querySelector('.projects-grid');
if (projectsContainer) {
  renderProjectsNewLayout(featuredProjects, projectsContainer);
}

// New project rendering function for the updated design
function renderProjectsNewLayout(projects, container) {
  container.innerHTML = '';
  
  projects.forEach(project => {
    const projectCard = document.createElement('article');
    projectCard.className = 'project-card fade-in';
    
    const hasLink = project.link && project.link !== '#';
    
    projectCard.innerHTML = `
      <img src="${project.image}" alt="${project.title}" class="project-image">
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        ${hasLink ? `
          <div class="project-links">
            <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
              <span>View Project</span>
              <span>↗</span>
            </a>
          </div>
        ` : ''}
      </div>
    `;
    
    container.appendChild(projectCard);
  });
}

// GitHub stats are now integrated into the hero section, so we can remove this section
// The new design focuses on the main content without a separate GitHub stats section

// Animate skill bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-fill');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        observer.unobserve(entry.target);
      }
    });
  });
  
  skillBars.forEach(bar => observer.observe(bar));
}

// Modern scroll-based animations for the new layout
class ModernScrollAnimator {
  constructor() {
    this.observer = new IntersectionObserver(this.handleIntersect.bind(this), {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });
    
    this.initializeAnimations();
  }

  initializeAnimations() {
    // Add fade-in animation to all major elements
    const animatedElements = document.querySelectorAll(`
      .hero-content,
      .about-content,
      .experience-card,
      .project-card,
      .contact-content,
      .section-title
    `);

    animatedElements.forEach((el, index) => {
      el.classList.add('fade-in');
      // Add staggered delay for cards
      if (el.classList.contains('experience-card') || el.classList.contains('project-card')) {
        el.style.transitionDelay = `${index * 0.1}s`;
      }
      this.observer.observe(el);
    });
  }

  handleIntersect(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }
}

// Initialize all animations and interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize modern scroll animations
  new ModernScrollAnimator();
  
  // Add smooth scrolling to navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

  // Add navbar background on scroll
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.main-nav');
    if (window.scrollY > 100) {
      nav.style.background = 'rgba(255, 255, 255, 0.98)';
      nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      nav.style.background = 'rgba(255, 255, 255, 0.95)';
      nav.style.boxShadow = 'none';
    }
  });

  // Add active nav link highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});
