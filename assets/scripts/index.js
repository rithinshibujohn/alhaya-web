document.addEventListener('DOMContentLoaded', function() {
// --- HERO SLIDESHOW LOGIC ---
let heroIndex = 1; // Start with the first slide
let autoSlideTimeout; // Declare a variable to hold the timeout ID

// Get all slides and videos once
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const videos = document.querySelectorAll(".slide .background-video"); // Get all video elements

// Initial display of the first slide
showHeroSlides(heroIndex);

// Function to change slides based on n (1 for next, -1 for previous)
function plusHeroSlides(n) {
    clearTimeout(autoSlideTimeout); // Clear existing auto-slide timeout
    showHeroSlides(heroIndex += n);
}

// Function to go to a specific slide directly
function currentHeroSlide(n) {
    clearTimeout(autoSlideTimeout); // Clear existing auto-slide timeout
    showHeroSlides(heroIndex = n);
}

function showHeroSlides(n) {
    let i;

    // Handle index overflow/underflow for manual navigation
    if (n > slides.length) {
        heroIndex = 1;
    }
    if (n < 1) {
        heroIndex = slides.length;
    }

    // Hide all slides and pause all videos
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        // Pause the video and reset its time for the inactive slides
        if (videos[i]) { // Check if video element exists for this slide
            videos[i].pause();
            videos[i].currentTime = 0; // Rewind to start
        }
    }

    // Remove 'active' class from all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    // Display the current slide and mark the corresponding dot as active
    slides[heroIndex - 1].style.display = "block";
    dots[heroIndex - 1].classList.add("active");

    // Play the video for the active slide
    if (videos[heroIndex - 1]) { // Check if video element exists
        videos[heroIndex - 1].play();
    }

    // Clear any previous timeout before setting a new one
    clearTimeout(autoSlideTimeout);

    // Set timeout for automatic slide change every 5 seconds
    autoSlideTimeout = setTimeout(() => {
        showHeroSlides(heroIndex += 1);
    }, 5000);
}

// Optional: Pause slideshow on hover (now also pauses/resumes video)
const slideshowContainer = document.getElementById('hero');
slideshowContainer.addEventListener('mouseenter', () => {
    clearTimeout(autoSlideTimeout);

});
slideshowContainer.addEventListener('mouseleave', () => {
    autoSlideTimeout = setTimeout(() => {
        showHeroSlides(heroIndex += 1);
    }, 5000);
    // Resume the current video when mouse leaves
    if (videos[heroIndex - 1]) {
        videos[heroIndex - 1].play();
    }
});

    // --- MOBILE MENU TOGGLE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // --- TESTIMONIAL SLIDER LOGIC ---
    let testimonialIndex = 0;
    showTestimonialSlides(testimonialIndex);

    function plusTestimonialSlides(n) {
        showTestimonialSlides(testimonialIndex += n);
    }

    function currentTestimonialSlide(n) {
        showTestimonialSlides(testimonialIndex = n);
    }

    function showTestimonialSlides(n) {
        let i;
        let slides = document.getElementsByClassName("testimonial-slide");
        let dots = document.getElementsByClassName("dot");

        if (n >= slides.length) { testimonialIndex = 0 }
        if (n < 0) { testimonialIndex = slides.length - 1 }

        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }

        slides[testimonialIndex].style.display = "block";
        dots[testimonialIndex].className += " active";
    }

    // Attach event listeners
    document.querySelector('.slider-prev').addEventListener('click', function() {
        plusTestimonialSlides(-1);
    });

    document.querySelector('.slider-next').addEventListener('click', function() {
        plusTestimonialSlides(1);
    });

    // Add listeners for dots
    document.querySelectorAll('.slider-dots .dot').forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentTestimonialSlide(index);
        });
    });

    // Optional: Auto-slide testimonials
    setInterval(function() {
        plusTestimonialSlides(1);
    }, 5000);

});
