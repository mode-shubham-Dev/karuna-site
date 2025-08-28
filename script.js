// Magic button functionality
document.addEventListener("DOMContentLoaded", () => {
  const magicButton = document.getElementById("magicBtn")
  const heartsContainer = document.getElementById("heartsContainer")
  const magicModal = document.getElementById("magicModal")
  const closeModal = document.getElementById("closeModal")
  const magicTextInput = document.getElementById("magicTextInput")
  const createMagicTextBtn = document.getElementById("createMagicText")
  const magicTextDisplay = document.getElementById("magicTextDisplay")

  // Heart symbols array
  const heartSymbols = ["💖", "💕", "💗", "💝", "💘", "💞", "💓", "💟", "❤️", "🧡", "💛", "💚", "💙", "💜", "🤍", "🖤"]

  magicButton.addEventListener("click", () => {
    magicModal.classList.add("active")
    magicTextInput.focus()
  })

  closeModal.addEventListener("click", () => {
    magicModal.classList.remove("active")
    magicTextInput.value = ""
  })

  // Close modal when clicking outside
  magicModal.addEventListener("click", (e) => {
    if (e.target === magicModal) {
      magicModal.classList.remove("active")
      magicTextInput.value = ""
    }
  })

  createMagicTextBtn.addEventListener("click", () => {
    const text = magicTextInput.value.trim()
    if (text) {
      displayMagicText(text)
      magicModal.classList.remove("active")
      magicTextInput.value = ""
      createMagicEffect()
      createFloatingHearts()
      createMagicFlowers()
    }
  })

  function displayMagicText(text) {
    // Clear any existing magic text
    magicTextDisplay.innerHTML = ""

    // Create magic text element
    const magicText = document.createElement("div")
    magicText.className = "magic-text"
    magicText.textContent = text

    // Create sparkles container
    const sparklesContainer = document.createElement("div")
    sparklesContainer.className = "magic-text-sparkles"

    // Add sparkles around the text
    for (let i = 0; i < 12; i++) {
      const sparkle = document.createElement("div")
      sparkle.className = "text-sparkle"
      sparkle.innerHTML = "✨"
      sparkle.style.left = Math.random() * 100 + "%"
      sparkle.style.top = Math.random() * 100 + "%"
      sparkle.style.animationDelay = Math.random() * 2 + "s"
      sparklesContainer.appendChild(sparkle)
    }

    magicTextDisplay.appendChild(magicText)
    magicTextDisplay.appendChild(sparklesContainer)

    // Remove after animation completes
    setTimeout(() => {
      magicTextDisplay.innerHTML = ""
    }, 4000)
  }

  function createMagicFlowers() {
    const flowersContainer = document.getElementById("flowersContainer")
    const flowerSymbols = ["🌸", "🌺", "🌻", "🌷", "🌹", "💐", "🌼", "🏵️"]

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const flower = document.createElement("div")
        flower.className = "flower"
        flower.innerHTML = flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)]
        flower.style.left = Math.random() * 100 + "%"
        flower.style.animationDelay = Math.random() * 2 + "s"
        flower.style.animationDuration = Math.random() * 4 + 6 + "s"

        flowersContainer.appendChild(flower)

        setTimeout(() => {
          flower.remove()
        }, 8000)
      }, i * 200)
    }
  }

  // Create magic sparkle effect
  function createMagicEffect() {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        createSparkle()
      }, i * 100)
    }
  }

  // Create individual sparkle
  function createSparkle() {
    const sparkle = document.createElement("div")
    sparkle.innerHTML = "✨"
    sparkle.style.position = "fixed"
    sparkle.style.left = Math.random() * window.innerWidth + "px"
    sparkle.style.top = Math.random() * window.innerHeight + "px"
    sparkle.style.fontSize = Math.random() * 20 + 15 + "px"
    sparkle.style.pointerEvents = "none"
    sparkle.style.zIndex = "1000"
    sparkle.style.animation = "sparkleAnimation 2s ease-out forwards"

    document.body.appendChild(sparkle)

    setTimeout(() => {
      sparkle.remove()
    }, 2000)
  }

  // Create floating hearts
  function createFloatingHearts() {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        createHeart()
      }, i * 150)
    }
  }

  // Create individual heart
  function createHeart() {
    const heart = document.createElement("div")
    heart.className = "heart"
    heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)]

    // Random position
    heart.style.left = Math.random() * (window.innerWidth - 50) + "px"
    heart.style.top = window.innerHeight + "px"

    // Random animation duration
    heart.style.animationDuration = Math.random() * 2 + 2 + "s"

    heartsContainer.appendChild(heart)

    // Remove heart after animation
    setTimeout(() => {
      heart.remove()
    }, 4000)
  }

  // Add button click effect
  function addButtonClickEffect() {
    magicButton.style.transform = "scale(0.95)"
    setTimeout(() => {
      magicButton.style.transform = ""
    }, 150)
  }

  // Add sparkle animation keyframes dynamically
  const style = document.createElement("style")
  style.textContent = `
        @keyframes sparkleAnimation {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `
  document.head.appendChild(style)

  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = "smooth"

  // Add intersection observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = "running"
      }
    })
  }, observerOptions)

  // Observe all animated elements
  const animatedElements = document.querySelectorAll(".image-card, .quote-box")
  animatedElements.forEach((el) => {
    observer.observe(el)
  })

  // Add mouse move parallax effect for particles
  document.addEventListener("mousemove", (e) => {
    const particles = document.querySelectorAll(".particle")
    const mouseX = e.clientX / window.innerWidth
    const mouseY = e.clientY / window.innerHeight

    particles.forEach((particle, index) => {
      const speed = (index + 1) * 0.5
      const x = (mouseX - 0.5) * speed
      const y = (mouseY - 0.5) * speed

      particle.style.transform = `translate(${x}px, ${y}px)`
    })
  })
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  document.body.style.transition = "opacity 0.5s ease"

  setTimeout(() => {
    document.body.style.opacity = "1"
  }, 100)
})
