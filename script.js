/**
 * Ghumna Jaam Travels - Pure Vanilla JS Controller
 * Includes: Multi-Step Finder, Live Interactive Cost Calculator, Masonry Setup, 
 * Custom Slider Engine, Lightbox, Dynamic Package Filters, and State Management.
 */

// Package Database
const packagesData = [
  {
    id: "everest-classic",
    title: "Everest Base Camp Elite",
    location: "Solukhumbu, Nepal",
    duration: "14 Days",
    rating: 5.0,
    price: 2100,
    category: "adventure",
    companion: ["solo", "friends"],
    budget: "mid",
    durationFilter: "medium",
    adventure: "hard",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pokhara-leisure",
    title: "Pokhara Leisure Escapade",
    location: "Kaski, Nepal",
    duration: "6 Days",
    rating: 4.8,
    price: 850,
    category: "family",
    companion: ["couple", "family"],
    budget: "budget",
    durationFilter: "short",
    adventure: "easy",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "mustang-jeep",
    title: "Mustang Hidden Kingdom",
    location: "Mustang, Nepal",
    duration: "10 Days",
    rating: 4.9,
    price: 1800,
    category: "luxury",
    companion: ["solo", "friends", "couple"],
    budget: "mid",
    durationFilter: "medium",
    adventure: "moderate",
    image: "https://images.unsplash.com/photo-1623492701902-e71216c14e9f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "chitwan-wild",
    title: "Chitwan Wilderness Lodge",
    location: "Chitwan, Nepal",
    duration: "5 Days",
    rating: 4.7,
    price: 950,
    category: "budget",
    companion: ["family", "couple"],
    budget: "budget",
    durationFilter: "short",
    adventure: "easy",
    image: "https://images.unsplash.com/photo-1583143874828-de3d288be51a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "lumbini-peace",
    title: "Sacred Lumbini Odyssey",
    location: "Lumbini, Nepal",
    duration: "4 Days",
    rating: 4.9,
    price: 750,
    category: "spiritual",
    companion: ["solo", "couple", "family"],
    budget: "budget",
    durationFilter: "short",
    adventure: "easy",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80"
  }
];

// Blog Database
const blogPosts = [
  {
    title: "acclimatization Safety in the High Himalayas",
    date: "July 12, 2026",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
    link: "#"
  },
  {
    title: "A Complete Guide to Mustang's Sky Caves",
    date: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1623492701902-e71216c14e9f?auto=format&fit=crop&w=600&q=80",
    link: "#"
  },
  {
    title: "Essential Gear Checklist for Autumn Treks",
    date: "May 15, 2026",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
    link: "#"
  }
];

// Gallery Database
const galleryImages = [
  { src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80", title: "Pokhara Reflection" },
  { src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80", title: "Everest Base Camp" },
  { src: "https://images.unsplash.com/photo-1623492701902-e71216c14e9f?auto=format&fit=crop&w=600&q=80", title: "Upper Mustang Ridge" },
  { src: "https://images.unsplash.com/photo-1583143874828-de3d288be51a?auto=format&fit=crop&w=600&q=80", title: "Chitwan Elephant Encounter" }
];

document.addEventListener("DOMContentLoaded", () => {
  // --- Loading Screen Fade-out ---
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
  });
  // Fallback in case load event takes too long
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
  }, 1800);

  // --- Scroll Progress Bar ---
  window.addEventListener("scroll", () => {
    const scrollProgress = document.getElementById("scrollProgress");
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
  });

  // --- Sticky Navigation Background Scroll & ScrollSpy ---
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // ScrollSpy active link highlighting
    let currentId = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(currentId)) {
        link.classList.add("active");
      }
    });
  });

  // --- Mobile Navigation Menu ---
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
    // Toggle bar rotations
    const bars = hamburger.querySelectorAll(".bar");
    if (hamburger.classList.contains("active")) {
      bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
    } else {
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    }
  });

  // Close mobile navigation menu on clicking a link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      const bars = hamburger.querySelectorAll(".bar");
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    });
  });

  // --- Theme Toggle (Dark Mode Support) ---
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleMobile = document.getElementById("themeToggleMobile");

  const switchTheme = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const targetTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", targetTheme);
    const iconClass = targetTheme === "dark" ? "fa-sun" : "fa-moon";
    themeToggle.innerHTML = `<i class="fas ${iconClass}"></i>`;
    themeToggleMobile.innerHTML = `<i class="fas ${iconClass}"></i>`;
  };

  themeToggle.addEventListener("click", switchTheme);
  themeToggleMobile.addEventListener("click", switchTheme);

  // --- Typing Text Hero Effect ---
  const typingWords = ["A Memory in the Making.", "A Transformative Escape.", "Explore Wilderness.", "Custom Safaris."];
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const backspaceSpeed = 50;
  const delayBetweenWords = 1500;
  const typingTextEl = document.getElementById("typingText");

  const type = () => {
    const currentWord = typingWords[wordIdx];
    if (isDeleting) {
      typingTextEl.innerHTML = currentWord.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typingTextEl.innerHTML = currentWord.substring(0, charIdx + 1);
      charIdx++;
    }

    if (!isDeleting && charIdx === currentWord.length) {
      isDeleting = true;
      setTimeout(type, delayBetweenWords);
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % typingWords.length;
      setTimeout(type, 300);
    } else {
      setTimeout(type, isDeleting ? backspaceSpeed : typingSpeed);
    }
  };
  type();

  // --- Render Packages dynamically with Filtering ---
  const packageGrid = document.getElementById("packageGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const renderPackages = (category = "all") => {
    packageGrid.innerHTML = "";
    const filtered = category === "all" ? packagesData : packagesData.filter(p => p.category === category);
    
    filtered.forEach(p => {
      const card = document.createElement("div");
      card.className = "package-card scroll-reveal";
      card.innerHTML = `
        <div class="package-img">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <span class="package-tag">${p.category}</span>
        </div>
        <div class="package-content">
          <div class="package-meta">
            <span><i class="fas fa-clock"></i> ${p.duration}</span>
            <span><i class="fas fa-map-marker-alt"></i> ${p.location}</span>
          </div>
          <h3 class="package-title">${p.title}</h3>
          <div class="package-rating">
            <i class="fas fa-star"></i> ${p.rating.toFixed(1)} (Based on authentic guest feedback)
          </div>
          <div class="package-footer">
            <div class="package-price">
              <span>Per Guest</span>
              <strong>$${p.price}</strong>
            </div>
            <a href="#booking" class="btn btn-secondary ripple select-pkg-btn" data-id="${p.id}" data-price="${p.price}">Book Now</a>
          </div>
        </div>
      `;
      packageGrid.appendChild(card);
    });
    bindPackageSelectButtons();
  };

  renderPackages();

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPackages(btn.dataset.filter);
    });
  });

  // --- Interactive Journey Finder Steps ---
  const finderSteps = document.querySelectorAll(".finder-step");
  const finderPrevBtn = document.getElementById("finderPrev");
  const finderNextBtn = document.getElementById("finderNext");
  const finderResetBtn = document.getElementById("finderReset");
  const finderResult = document.getElementById("finderResult");
  let currentStep = 1;

  const updateFinderUI = () => {
    finderSteps.forEach(step => {
      step.classList.remove("active");
      if (parseInt(step.dataset.step) === currentStep) {
        step.classList.add("active");
      }
    });

    // Control States
    if (currentStep === 1) {
      finderPrevBtn.disabled = true;
    } else {
      finderPrevBtn.disabled = false;
    }

    if (currentStep === 4) {
      finderNextBtn.innerText = "Match Journey";
    } else if (currentStep > 4) {
      finderNextBtn.classList.add("hidden");
      finderPrevBtn.classList.add("hidden");
      finderResetBtn.classList.remove("hidden");
    } else {
      finderNextBtn.classList.remove("hidden");
      finderPrevBtn.classList.remove("hidden");
      finderResetBtn.classList.add("hidden");
      finderNextBtn.innerText = "Next";
    }
  };

  finderNextBtn.addEventListener("click", () => {
    if (currentStep < 4) {
      currentStep++;
      updateFinderUI();
    } else if (currentStep === 4) {
      // Process recommendation output dynamically
      currentStep++;
      processFinderRecommendation();
      updateFinderUI();
    }
  });

  finderPrevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateFinderUI();
    }
  });

  finderResetBtn.addEventListener("click", () => {
    currentStep = 1;
    finderResult.innerHTML = "";
    document.getElementById("finderForm").reset();
    updateFinderUI();
  });

  const processFinderRecommendation = () => {
    const companion = document.querySelector('input[name="companion"]:checked').value;
    const budget = document.querySelector('input[name="budget"]:checked').value;
    const duration = document.querySelector('input[name="duration"]:checked').value;
    const adventure = document.querySelector('input[name="adventure"]:checked').value;

    // Multi-criteria logical scoring
    let bestMatch = packagesData[0];
    let topScore = -1;

    packagesData.forEach(pkg => {
      let currentScore = 0;
      if (pkg.companion.includes(companion)) currentScore += 3;
      if (pkg.budget === budget) currentScore += 2;
      if (pkg.durationFilter === duration) currentScore += 2;
      if (pkg.adventure === adventure) currentScore += 3;

      if (currentScore > topScore) {
        topScore = currentScore;
        bestMatch = pkg;
      }
    });

    finderResult.innerHTML = `
      <div class="finder-result-card">
        <span class="sub-heading">Your Ideal Match</span>
        <h4>${bestMatch.title}</h4>
        <p class="text-white-muted">${bestMatch.location} | Perfect for your travel style and preferences.</p>
        <div class="margin-top-md">
          <a href="#booking" class="btn btn-secondary select-pkg-btn" data-id="${bestMatch.id}" data-price="${bestMatch.price}">Instantly Book ($${bestMatch.price})</a>
        </div>
      </div>
    `;
    bindPackageSelectButtons();
  };

  // --- Dynamic Secure Booking Form Cost Calculator ---
  const bookPackage = document.getElementById("bookPackage");
  const bookGuests = document.getElementById("bookGuests");
  const calcTourName = document.getElementById("calcTourName");
  const calcGuestCount = document.getElementById("calcGuestCount");
  const calcTotalCost = document.getElementById("calcTotalCost");

  const calculateTotalBookingCost = () => {
    const selectedOption = bookPackage.options[bookPackage.selectedIndex];
    if (!selectedOption || selectedOption.value === "") {
      calcTourName.innerText = "Select Package Below";
      calcGuestCount.innerText = "0";
      calcTotalCost.innerText = "0";
      return;
    }

    const pricePerPerson = parseFloat(selectedOption.dataset.price);
    const guests = parseInt(bookGuests.value) || 1;
    const total = pricePerPerson * guests;

    calcTourName.innerText = selectedOption.text.split(" ($")[0];
    calcGuestCount.innerText = guests;
    
    // Dynamic progressive counter on cost output
    let startVal = 0;
    const duration = 400;
    const stepTime = 10;
    const increment = Math.ceil(total / (duration / stepTime));

    const stepCounter = setInterval(() => {
      startVal += increment;
      if (startVal >= total) {
        calcTotalCost.innerText = total.toLocaleString();
        clearInterval(stepCounter);
      } else {
        calcTotalCost.innerText = startVal.toLocaleString();
      }
    }, stepTime);
  };

  bookPackage.addEventListener("change", calculateTotalBookingCost);
  bookGuests.addEventListener("input", calculateTotalBookingCost);

  function bindPackageSelectButtons() {
    document.querySelectorAll(".select-pkg-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = btn.dataset.id;
        // Adjust select option
        bookPackage.value = id;
        calculateTotalBookingCost();
        // Redirect to booking section smoothly
        window.location.hash = "booking";
      });
    });
  }

  // --- Accordion Expand/Collapse Logic ---
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = item.querySelector(".accordion-content");
      
      if (item.classList.contains("active")) {
        content.style.maxHeight = null;
        item.classList.remove("active");
      } else {
        // Collapse all others
        document.querySelectorAll(".accordion-item").forEach(otherItem => {
          otherItem.classList.remove("active");
          otherItem.querySelector(".accordion-content").style.maxHeight = null;
        });
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  // --- Double-Linked Loop Testimonial Slider Cloning & Intersection Observers ---
  const sliderTrack = document.getElementById("sliderTrack");
  const testimonials = sliderTrack.querySelectorAll(".testimonial-card");
  
  // Clone cards to achieve continuous endless layout
  testimonials.forEach(card => {
    const clone = card.cloneNode(true);
    sliderTrack.appendChild(clone);
  });
  // Perform second iteration clone for super high-resolution desktop loops
  testimonials.forEach(card => {
    const clone = card.cloneNode(true);
    sliderTrack.appendChild(clone);
  });

  // --- Masonry Gallery Construction & Responsive Lightbox Engine ---
  const galleryMasonry = document.getElementById("galleryMasonry");
  
  galleryImages.forEach((img, idx) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `<img src="${img.src}" alt="${img.title}" data-index="${idx}" loading="lazy">`;
    galleryMasonry.appendChild(item);
  });

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let activeGalleryIdx = 0;

  const openLightbox = (index) => {
    activeGalleryIdx = index;
    lightboxImg.src = galleryImages[index].src;
    lightboxCaption.innerText = galleryImages[index].title;
    lightboxModal.classList.add("active");
  };

  galleryMasonry.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG") {
      const idx = parseInt(e.target.dataset.index);
      openLightbox(idx);
    }
  });

  lightboxClose.addEventListener("click", () => lightboxModal.classList.remove("active"));
  lightboxPrev.addEventListener("click", () => {
    activeGalleryIdx = (activeGalleryIdx - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(activeGalleryIdx);
  });
  lightboxNext.addEventListener("click", () => {
    activeGalleryIdx = (activeGalleryIdx + 1) % galleryImages.length;
    openLightbox(activeGalleryIdx);
  });

  // Close lightbox on click outside the image
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove("active");
  });

  // --- Render Blog Feed dynamically ---
  const blogGrid = document.getElementById("blogGrid");
  blogPosts.forEach(post => {
    const card = document.createElement("div");
    card.className = "blog-card scroll-reveal";
    card.innerHTML = `
      <div class="blog-img">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
      </div>
      <div class="blog-content">
        <span class="blog-date">${post.date}</span>
        <h3>${post.title}</h3>
        <p>Expert tips from wilderness guides and local experts for safety and premium comfort.</p>
        <a href="${post.link}" class="blog-link">Read More <i class="fas fa-arrow-right"></i></a>
      </div>
    `;
    blogGrid.appendChild(card);
  });

  // --- Stat Counters Animation ---
  const counterSection = document.getElementById("counterSection");
  let countersAnimated = false;

  const animateCounters = () => {
    const stats = document.querySelectorAll(".stat-number");
    stats.forEach(stat => {
      const target = parseInt(stat.dataset.target);
      const increment = Math.ceil(target / 100);
      let count = 0;

      const updateCount = () => {
        count += increment;
        if (count >= target) {
          stat.innerText = target.toLocaleString() + "+";
        } else {
          stat.innerText = count.toLocaleString();
          setTimeout(updateCount, 15);
        }
      };
      updateCount();
    });
  };

  const observerOptions = { threshold: 0.5 };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
      }
    });
  }, observerOptions);

  counterObserver.observe(counterSection);

  // --- Fade/Slide In Animations on Scroll ---
  const animatedElements = document.querySelectorAll(".scroll-reveal");
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        animationObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    animationObserver.observe(el);
  });

  // --- Form Validation Actions ---
  const mainBookingForm = document.getElementById("mainBookingForm");
  const contactForm = document.getElementById("contactForm");

  mainBookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your custom expedition booking has been submitted securely. Our luxury coordinators will contact you within 2 hours.");
    mainBookingForm.reset();
    calculateTotalBookingCost();
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message received! Your tailor-made travel request is on the desk of our travel specialists.");
    contactForm.reset();
  });

  // --- Back to Top Controller ---
  const backToTopBtn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTopBtn.style.display = "flex";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
