// DOM Content Loaded Event
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all functionality
  initNavigation()
  initTypewriter()
  initSmoothScrolling()
  initScrollEffects()
  initHoverEffects()
})

// Navigation functionality
function initNavigation() {
  const navToggle = document.getElementById("navToggle")
  const navMenu = document.getElementById("navMenu")
  const navLinks = document.querySelectorAll(".nav-link")

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")

      // Animate hamburger menu
      const spans = navToggle.querySelectorAll("span")
      spans.forEach((span, index) => {
        if (navMenu.classList.contains("active")) {
          if (index === 0) span.style.transform = "rotate(45deg) translate(5px, 5px)"
          if (index === 1) span.style.opacity = "0"
          if (index === 2) span.style.transform = "rotate(-45deg) translate(7px, -6px)"
        } else {
          span.style.transform = "none"
          span.style.opacity = "1"
        }
      })
    })
  }

  // Close mobile menu when clicking on links
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active")
        const spans = navToggle.querySelectorAll("span")
        spans.forEach((span) => {
          span.style.transform = "none"
          span.style.opacity = "1"
        })
      }
    })
  })

  // Active link highlighting based on scroll position
  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]")
    const scrollPos = window.scrollY + 100

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const sectionId = section.getAttribute("id")
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`)

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => link.classList.remove("active"))
        if (navLink) navLink.classList.add("active")
      }
    })
  })
}

// Typewriter effect for hero section
function initTypewriter() {
  const typewriterElement = document.getElementById("typewriter")
  if (!typewriterElement) return

  const roles = [
    "IT Student",
    "Social Media Management",
    "UI/UX Designer",
    "AI Enthusiast",
    "Cyber Security Enthusiast",
  ]

  let currentRoleIndex = 0
  let currentCharIndex = 0
  let isDeleting = false
  let typeSpeed = 100
  const deleteSpeed = 50
  const pauseTime = 2000

  function typeWriter() {
    const currentRole = roles[currentRoleIndex]

    if (isDeleting) {
      // Deleting characters
      typewriterElement.textContent = currentRole.substring(0, currentCharIndex - 1)
      currentCharIndex--
      typeSpeed = deleteSpeed

      if (currentCharIndex === 0) {
        isDeleting = false
        currentRoleIndex = (currentRoleIndex + 1) % roles.length
        typeSpeed = 500 // Pause before typing next role
      }
    } else {
      // Typing characters
      typewriterElement.textContent = currentRole.substring(0, currentCharIndex + 1)
      currentCharIndex++
      typeSpeed = 100

      if (currentCharIndex === currentRole.length) {
        isDeleting = true
        typeSpeed = pauseTime // Pause before deleting
      }
    }

    setTimeout(typeWriter, typeSpeed)
  }

  // Start the typewriter effect
  typeWriter()
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]')
  const heroButtons = document.querySelectorAll('.btn[href^="#"]')
  ;[...navLinks, ...heroButtons].forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href").substring(1)
      const targetSection = document.getElementById(targetId)

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80 // Account for fixed nav

        // Use both CSS smooth scrolling and JS fallback
        if ("scrollBehavior" in document.documentElement.style) {
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          })
        } else {
          // Fallback for older browsers
          const startPosition = window.pageYOffset
          const distance = offsetTop - startPosition
          const duration = 800
          let start = null

          function step(timestamp) {
            if (!start) start = timestamp
            const progress = timestamp - start
            const progressPercentage = Math.min(progress / duration, 1)

            window.scrollTo(0, startPosition + distance * easeInOutCubic(progressPercentage))

            if (progress < duration) {
              window.requestAnimationFrame(step)
            }
          }

          window.requestAnimationFrame(step)
        }
      }
    })
  })
}

// Scroll effects and animations
function initScrollEffects() {
  // Fade in animation for sections
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe sections for fade-in effect
  const sections = document.querySelectorAll("section")
  sections.forEach((section) => {
    section.style.opacity = "0"
    section.style.transform = "translateY(30px)"
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(section)
  })

  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const hero = document.querySelector(".hero")

    if (hero) {
      const rate = scrolled * -0.5
      hero.style.transform = `translateY(${rate}px)`
    }
  })

  // Navbar background opacity on scroll
  const nav = document.querySelector(".nav")
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.style.background = "rgba(8, 8, 20, 0.95)"
    } else {
      nav.style.background = "rgba(8, 8, 20, 0.9)"
    }
  })
}

// Utility function for debouncing scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
}

// Hover effects for interactive elements
function initHoverEffects() {
  // Skill tags hover effect
  const skillTags = document.querySelectorAll(".skill-tag")
  skillTags.forEach((tag) => {
    tag.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
      this.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)"
    })

    tag.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
      this.style.boxShadow = "none"
    })
  })

  // Achievement cards hover effect
  const achievementCards = document.querySelectorAll(".achievement-card")
  achievementCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.3)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.boxShadow = "none"
    })
  })

  // Button ripple effect
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.width = ripple.style.height = size + "px"
      ripple.style.left = x + "px"
      ripple.style.top = y + "px"
      ripple.classList.add("ripple")

      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })
}

// Add CSS for ripple effect
const style = document.createElement("style")
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--primary);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`
document.head.appendChild(style)

// Performance optimization: Throttle scroll events
const throttledScrollHandler = debounce(() => {
  // Any additional scroll-based functionality can be added here
}, 16) // ~60fps

window.addEventListener("scroll", throttledScrollHandler)

// Accessibility improvements
document.addEventListener("keydown", (e) => {
  // ESC key closes mobile menu
  if (e.key === "Escape") {
    const navMenu = document.getElementById("navMenu")
    const navToggle = document.getElementById("navToggle")

    if (navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active")
      const spans = navToggle.querySelectorAll("span")
      spans.forEach((span) => {
        span.style.transform = "none"
        span.style.opacity = "1"
      })
    }
  }
})

// Initialize loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  document.body.style.transition = "opacity 0.3s ease"

  setTimeout(() => {
    document.body.style.opacity = "1"
  }, 100)
})
