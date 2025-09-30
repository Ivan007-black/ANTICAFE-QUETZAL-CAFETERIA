// Main JavaScript file for Anticafé Quetzal website
// Handles animations, interactions, and dynamic effects for all pages

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all animations and interactions
  initializeAnimations()
  initializeNavbar()
  initializeCarousel()
  initializeScrollEffects()
  initializeParallax()
  initializeGallery()
  initializeMenuInteractions()

  // Add loading animation
  addLoadingAnimation()

  // Add floating elements
  addFloatingElements()

  // Initialize smooth scrolling
  initializeSmoothScrolling()
})

// Loading Animation
function addLoadingAnimation() {
  const body = document.body
  body.style.opacity = "0"
  body.style.transition = "opacity 1s ease-in-out"

  setTimeout(() => {
    body.style.opacity = "1"
  }, 100)
}

// Navbar Animations
function initializeNavbar() {
  const navbar = document.querySelector(".custom-navbar")
  const navLinks = document.querySelectorAll(".nav-link")

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      navbar.style.background = "linear-gradient(135deg, rgba(139, 69, 19, 0.95) 0%, rgba(160, 82, 45, 0.95) 100%)"
      navbar.style.backdropFilter = "blur(15px)"
    } else {
      navbar.style.background = "linear-gradient(135deg, #8B4513 0%, #A0522D 100%)"
      navbar.style.backdropFilter = "blur(10px)"
    }
  })

  // Nav links hover effect
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) scale(1.05)"
    })

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(-2px) scale(1)"
    })
  })
}

// Carousel Enhancements
function initializeCarousel() {
  const carousel = document.querySelector("#heroCarousel")
  if (!carousel) return

  // Add custom indicators
  const carouselInner = carousel.querySelector(".carousel-inner")
  const slides = carouselInner.querySelectorAll(".carousel-item")

  // Create custom indicators
  const indicatorsContainer = document.createElement("div")
  indicatorsContainer.className = "carousel-indicators-custom"
  indicatorsContainer.style.cssText = `
        position: absolute;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 15px;
        z-index: 10;
    `

  slides.forEach((slide, index) => {
    const indicator = document.createElement("div")
    indicator.className = `indicator ${index === 0 ? "active" : ""}`
    indicator.style.cssText = `
            width: 15px;
            height: 15px;
            border-radius: 50%;
            background: ${index === 0 ? "#FFE4B5" : "rgba(255, 228, 181, 0.5)"};
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid #FFE4B5;
        `

    indicator.addEventListener("click", () => {
      const bsCarousel = window.bootstrap.Carousel.getOrCreateInstance(carousel)
      bsCarousel.to(index)
    })

    indicatorsContainer.appendChild(indicator)
  })

  carousel.appendChild(indicatorsContainer)

  // Update indicators on slide change
  carousel.addEventListener("slide.bs.carousel", (e) => {
    const indicators = indicatorsContainer.querySelectorAll(".indicator")
    indicators.forEach((indicator, index) => {
      if (index === e.to) {
        indicator.style.background = "#FFE4B5"
        indicator.style.transform = "scale(1.2)"
      } else {
        indicator.style.background = "rgba(255, 228, 181, 0.5)"
        indicator.style.transform = "scale(1)"
      }
    })
  })
}

// Scroll Effects and Animations
function initializeScrollEffects() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"

        // Add special effects for different elements
        if (entry.target.classList.contains("service-card")) {
          setTimeout(() => {
            entry.target.style.transform = "translateY(0) scale(1)"
          }, 200)
        }

        if (entry.target.classList.contains("menu-card")) {
          entry.target.style.animation = "bounceIn 0.8s ease-out"
        }
      }
    })
  }, observerOptions)

  // Observe elements
  const elementsToAnimate = document.querySelectorAll(
    ".service-card, .menu-card, .gallery-item, .floating-card, .pricing-card",
  )
  elementsToAnimate.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(50px)"
    el.style.transition = "all 0.6s ease-out"
    observer.observe(el)
  })
}

// Parallax Effects
function initializeParallax() {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const parallaxElements = document.querySelectorAll(".hero-slide::before, .gallery-hero::before, .menu-hero::before")

    parallaxElements.forEach((element) => {
      const speed = 0.5
      element.style.transform = `translateY(${scrolled * speed}px)`
    })
  })
}

// Gallery Interactions
function initializeGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item")

  galleryItems.forEach((item) => {
    // Add hover sound effect (visual feedback)
    item.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 30px 60px rgba(139, 69, 19, 0.4)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.boxShadow = "0 15px 35px rgba(139, 69, 19, 0.2)"
    })
  })

  const imageModal = document.getElementById("imageModal")
  if (imageModal) {
    imageModal.addEventListener("show.bs.modal", (event) => {
      const button = event.relatedTarget

      // Buscar la imagen dentro del elemento clickeado
      const imgElement = button.querySelector("img")
      const imageSrc = imgElement ? imgElement.src : button.getAttribute("data-image")
      const title = button.getAttribute("data-title")

      const modalImage = document.getElementById("modalImage")

      if (modalImage && imageSrc) {
        modalImage.src = imageSrc
        modalImage.alt = title || "Imagen"
      }
    })

    imageModal.addEventListener("hidden.bs.modal", () => {
      // Force remove all backdrop elements
      const backdrops = document.querySelectorAll(".modal-backdrop")
      backdrops.forEach((backdrop) => {
        backdrop.remove()
      })

      // Reset modal content
      const modalImage = document.getElementById("modalImage")
      if (modalImage) modalImage.src = ""

      // Force restore body scroll and remove modal classes
      document.body.style.overflow = ""
      document.body.style.paddingRight = ""
      document.body.classList.remove("modal-open")

      // Remove any lingering modal-related styles
      document.documentElement.style.overflow = ""

      // Force a reflow to ensure changes take effect
      void document.body.offsetHeight
    })

    imageModal.addEventListener("click", (e) => {
      if (e.target === imageModal || e.target.classList.contains("modal")) {
        const bsModal = window.bootstrap.Modal.getInstance(imageModal)
        if (bsModal) {
          bsModal.hide()
        }
      }
    })

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && imageModal.classList.contains("show")) {
        const bsModal = window.bootstrap.Modal.getInstance(imageModal)
        if (bsModal) {
          bsModal.hide()
        }
      }
    })
  }

  // Handle video modal
  const videoModal = document.getElementById("videoModal")
  if (videoModal) {
    let currentVideoElement = null
    let currentIframe = null

    videoModal.addEventListener("show.bs.modal", (event) => {
      const button = event.relatedTarget
      const videoSrc = button.getAttribute("data-video")
      const title = button.getAttribute("data-title")
      const description = button.getAttribute("data-description")

      const modalVideo = document.getElementById("modalVideo")
      const modalTitle = document.getElementById("videoModalLabel")
      const modalVideoTitle = document.getElementById("modalVideoTitle")
      const modalVideoDescription = document.getElementById("modalVideoDescription")

      stopAllVideos()

      if (videoSrc.includes("youtube.com") || videoSrc.includes("youtu.be")) {
        // Para videos de YouTube
        let embedUrl = videoSrc
        if (videoSrc.includes("watch?v=")) {
          const videoId = videoSrc.split("watch?v=")[1].split("&")[0]
          embedUrl = `https://www.youtube.com/embed/${videoId}`
        }
        modalVideo.src = embedUrl + "?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&controls=1"
        modalVideo.style.display = "block"
        currentIframe = modalVideo

        // Ocultar elemento video si existe
        const videoElement = modalVideo.parentNode.querySelector("video")
        if (videoElement) {
          videoElement.style.display = "none"
        }
      } else {
        let videoElement = modalVideo.parentNode.querySelector("#modalVideoElement")
        if (!videoElement) {
          videoElement = document.createElement("video")
          videoElement.controls = true
          videoElement.autoplay = true
          videoElement.muted = false
          videoElement.preload = "metadata"
          videoElement.style.width = "100%"
          videoElement.style.height = "100%"
          videoElement.id = "modalVideoElement"
          videoElement.style.borderRadius = "10px"
          videoElement.style.backgroundColor = "#000"
          videoElement.style.objectFit = "contain"
          modalVideo.parentNode.appendChild(videoElement)
        }

        videoElement.src = videoSrc
        videoElement.style.display = "block"
        videoElement.load()

        videoElement.addEventListener("loadedmetadata", () => {
          console.log("[v0] Video metadata loaded, attempting to play")
          videoElement.play().catch((e) => {
            console.log("[v0] Error al reproducir video:", e)
            // Intentar reproducir sin autoplay si falla
            videoElement.autoplay = false
          })
        })

        videoElement.addEventListener("canplay", () => {
          console.log("[v0] Video can play")
        })

        videoElement.addEventListener("error", (e) => {
          console.log("[v0] Error en video:", e)
        })

        currentVideoElement = videoElement
        modalVideo.style.display = "none"
      }

      modalTitle.textContent = title
      if (modalVideoTitle) modalVideoTitle.textContent = title
      if (modalVideoDescription) modalVideoDescription.textContent = description
    })

    function stopAllVideos() {
      console.log("[v0] Stopping all videos")

      if (currentIframe) {
        currentIframe.src = ""
        currentIframe = null
      }

      if (currentVideoElement) {
        currentVideoElement.pause()
        currentVideoElement.currentTime = 0
        currentVideoElement.src = ""
        currentVideoElement.load()
        currentVideoElement = null
      }

      const modalVideo = document.getElementById("modalVideo")
      const videoElement = document.getElementById("modalVideoElement")

      if (modalVideo) {
        modalVideo.src = ""
      }

      if (videoElement) {
        videoElement.pause()
        videoElement.currentTime = 0
        videoElement.src = ""
        videoElement.load()
      }

      const allIframes = document.querySelectorAll('iframe[src*="youtube"]')
      allIframes.forEach((iframe) => {
        iframe.src = ""
      })
    }

    // Eventos para detener videos
    videoModal.addEventListener("hide.bs.modal", stopAllVideos)
    videoModal.addEventListener("hidden.bs.modal", stopAllVideos)

    // Detener video cuando se hace click en botones de cerrar
    const closeButtons = videoModal.querySelectorAll('[data-bs-dismiss="modal"]')
    closeButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        stopAllVideos()
        const bsModal = window.bootstrap.Modal.getInstance(videoModal)
        if (bsModal) {
          bsModal.hide()
        }
      })
    })

    // Detener video con tecla Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && videoModal.classList.contains("show")) {
        stopAllVideos()
        const bsModal = window.bootstrap.Modal.getInstance(videoModal)
        if (bsModal) {
          bsModal.hide()
        }
      }
    })

    // Detener video al hacer click fuera del modal
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) {
        stopAllVideos()
        const bsModal = window.bootstrap.Modal.getInstance(videoModal)
        if (bsModal) {
          bsModal.hide()
        }
      }
    })
  }
}

// Menu Interactions
function initializeMenuInteractions() {
  const menuCards = document.querySelectorAll(".menu-card")

  menuCards.forEach((card) => {
    // Add ripple effect on click
    card.addEventListener("click", function (e) {
      const ripple = document.createElement("div")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(205, 133, 63, 0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `

      this.style.position = "relative"
      this.appendChild(ripple)

      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple)
        }
      }, 600)
    })

    // Add floating animation
    let floatDirection = 1
    setInterval(
      () => {
        if (card.matches(":hover")) return

        floatDirection *= -1
        card.style.transform = `translateY(${floatDirection * 3}px)`
      },
      2000 + Math.random() * 1000,
    )
  })
}

// Floating Elements Animation
function addFloatingElements() {
  // Create floating coffee beans
  for (let i = 0; i < 5; i++) {
    const bean = document.createElement("div")
    bean.innerHTML = "☕"
    bean.style.cssText = `
            position: fixed;
            font-size: 20px;
            color: rgba(139, 69, 19, 0.1);
            pointer-events: none;
            z-index: 1;
            animation: float ${5 + Math.random() * 3}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `

    document.body.appendChild(bean)
  }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
}

// Initialize Animations
function initializeAnimations() {
  // Add CSS animations dynamically
  const style = document.createElement("style")
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            50% {
                transform: translateY(-20px) rotate(180deg);
            }
        }
        
        @keyframes bounceIn {
            0% {
                transform: scale(0.3) translateY(50px);
                opacity: 0;
            }
            50% {
                transform: scale(1.05) translateY(-10px);
            }
            70% {
                transform: scale(0.9) translateY(0px);
            }
            100% {
                transform: scale(1) translateY(0px);
                opacity: 1;
            }
        }
        
        @keyframes shimmer {
            0% {
                background-position: -200% 0;
            }
            100% {
                background-position: 200% 0;
            }
        }
        
        .shimmer-effect {
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            background-size: 200% 100%;
            animation: shimmer 2s ease-in-out infinite;
        }
    `

  document.head.appendChild(style)
}

// Add interactive cursor effects
document.addEventListener("mousemove", (e) => {
  // Create trailing effect
  const trail = document.createElement("div")
  trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #CD853F, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 3}px;
        top: ${e.clientY - 3}px;
        animation: fadeOut 1s ease-out forwards;
    `

  document.body.appendChild(trail)

  setTimeout(() => {
    if (trail.parentNode) {
      trail.parentNode.removeChild(trail)
    }
  }, 1000)
})

// Add fade out animation for cursor trail
const fadeOutStyle = document.createElement("style")
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`
document.head.appendChild(fadeOutStyle)

// Performance optimization
let ticking = false

function updateAnimations() {
  // Update any continuous animations here
  ticking = false
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateAnimations)
    ticking = true
  }
}

// Optimize scroll events
window.addEventListener("scroll", requestTick)

// Add resize handler for responsive animations
window.addEventListener("resize", () => {
  // Recalculate animations on resize
  const elements = document.querySelectorAll(".animated-element")
  elements.forEach((el) => {
    el.style.transition = "none"
    setTimeout(() => {
      el.style.transition = ""
    }, 100)
  })
})

console.log("🎉 Anticafé Quetzal website loaded successfully! ☕")
