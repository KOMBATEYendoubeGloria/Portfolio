// ==== NAVIGATION MOBILE ====
function toggleMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks');
  
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
}

// Fermer le menu mobile quand on clique sur un lien
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.getElementById('navLinks');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
  
  // Fermer le menu si on clique en dehors
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
});

// ==== ANIMATIONS POUR LES BARRES DE COMPÉTENCES ====
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  skillBars.forEach(bar => {
    const targetWidth = bar.getAttribute('data-width');
    if (targetWidth) {
      bar.style.setProperty('--target-width', targetWidth + '%');
      
      // Animation avec un délai pour chaque barre
      setTimeout(() => {
        bar.style.width = targetWidth + '%';
      }, 300);
    }
  });
}

// Observer pour déclencher les animations quand la section est visible
function setupSkillsObserver() {
  const skillsSection = document.querySelector('.skills-page');
  
  if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars();
          observer.unobserve(entry.target); // Ne déclencher qu'une fois
        }
      });
    }, {
      threshold: 0.3
    });
    
    observer.observe(skillsSection);
  }
}

// ==== VALIDATION DU FORMULAIRE DE CONTACT ====
function setupContactForm() {
  const form = document.getElementById("contactForm");
  
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      
      // Réinitialiser les messages d'erreur
      const errorElements = document.querySelectorAll('.error');
      errorElements.forEach(elem => elem.textContent = '');
      
      // Récupérer les valeurs
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject') ? document.getElementById('subject').value.trim() : '';
      const message = document.getElementById('message').value.trim();
      
      let hasError = false;
      
      // Validation du nom
      if (name.length < 2) {
        const nameError = document.getElementById('nameError');
        if (nameError) {
          nameError.textContent = 'Le nom doit contenir au moins 2 caractères.';
        }
        hasError = true;
      }
      
      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        const emailError = document.getElementById('emailError');
        if (emailError) {
          emailError.textContent = 'Veuillez saisir un email valide.';
        }
        hasError = true;
      }
      
      // Validation du sujet (si présent)
      if (subject && subject.length < 5) {
        const subjectError = document.getElementById('subjectError');
        if (subjectError) {
          subjectError.textContent = 'Le sujet doit contenir au moins 5 caractères.';
        }
        hasError = true;
      }
      
      // Validation du message
      if (message.length < 10) {
        const messageError = document.getElementById('messageError');
        if (messageError) {
          messageError.textContent = 'Le message doit contenir au moins 10 caractères.';
        }
        hasError = true;
      }
      
      // Si pas d'erreur, afficher un message de succès
      if (!hasError) {
        const successMessage = document.getElementById('successMessage');
        const responseMessage = document.getElementById('response');
        
        const successText = "✅ Merci pour votre message ! Je vous répondrai bientôt.";
        
        if (successMessage) {
          successMessage.textContent = successText;
          successMessage.style.color = '#51cf66';
        } else if (responseMessage) {
          responseMessage.textContent = successText;
          responseMessage.style.color = '#51cf66';
        }
        
        // Réinitialiser le formulaire
        form.reset();
        
        // Masquer le message de succès après 5 secondes
        setTimeout(() => {
          if (successMessage) {
            successMessage.textContent = '';
          } else if (responseMessage) {
            responseMessage.textContent = '';
          }
        }, 5000);
        
        // Animation de soumission réussie
        const submitBtn = form.querySelector('.btn, button[type="submit"]');
        if (submitBtn) {
          const originalText = submitBtn.textContent;
          submitBtn.textContent = '✅ Envoyé !';
          submitBtn.style.background = '#51cf66';
          
          setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '#00d4aa';
          }, 2000);
        }
      }
    });
  }
}

//  ANIMATIONS D'ENTRÉE POUR LES CARTES 
function setupCardAnimations() {
  const cards = document.querySelectorAll('.project-card, .skill-box');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100); // Délai progressif pour chaque carte
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
}

//  EFFET DE PARALLAXE POUR L'ILLUSTRATION HERO 
function setupParallaxEffect() {
  const heroIllustration = document.querySelector('.hero-illustration');
  
  if (heroIllustration) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.3;
      
      heroIllustration.style.transform = `translateY(${rate}px)`;
    });
  }
}

//  EFFET DE FRAPPE POUR LE TITRE HERO 
function setupTypewriterEffect() {
  const heroTitle = document.querySelector('.hero-text h1');
  
  if (heroTitle && window.innerWidth > 768) { // Seulement sur desktop
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    heroTitle.style.opacity = '1';
    
    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        heroTitle.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }
    
    // Démarrer l'effet après un petit délai
    setTimeout(typeWriter, 1000);
  }
}

// SMOOTH SCROLL POUR LES LIENS
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

//  ANIMATIONS AU HOVER POUR LES PROJETS 
function setupProjectHoverEffects() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
      this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
  });
}

// GESTION DES ERREURS ET PERFORMANCE
function setupErrorHandling() {
  window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
  });
  
  // Lazy loading pour les images si nécessaire
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  }
}

// INITIALISATION 
document.addEventListener("DOMContentLoaded", function() {
  // Initialiser tous les modules
  setupContactForm();
  setupSkillsObserver();
  setupCardAnimations();
  setupParallaxEffect();
  setupTypewriterEffect();
  setupSmoothScroll();
  setupProjectHoverEffects();
  setupErrorHandling();
  
  // Ajouter une classe pour indiquer que le JS est chargé
  document.body.classList.add('js-loaded');
  
  // Animation d'entrée générale
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});

// ==== GESTION DU REDIMENSIONNEMENT ====
let resizeTimer;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function() {
    // Recalculer les animations si nécessaire
    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length > 0 && window.innerWidth <= 768) {
      // Réinitialiser les animations sur mobile
      skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        if (width) {
          bar.style.width = width + '%';
        }
      });
    }
  }, 250);
});

// ==== GESTION DE LA PERFORMANCE ====
// Optimisation des animations avec requestAnimationFrame
function optimizeAnimations() {
  let ticking = false;
  
  function updateAnimations() {
    // Ici on peut ajouter des animations optimisées
    ticking = false;
  }
  
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateAnimations);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestTick);
}

// Initialiser les optimisations
if (window.requestAnimationFrame) {
  optimizeAnimations();
}
