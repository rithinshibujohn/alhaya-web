document.addEventListener('DOMContentLoaded', function() {

    // --- HERO SLIDESHOW LOGIC ---
    let heroIndex = 0;
    showHeroSlides();

    function showHeroSlides() {
        let i;
        const slides = document.querySelectorAll(".slide");
        
        // Hide all slides
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        
        // Increment index and reset if it exceeds the number of slides
        heroIndex++;
        if (heroIndex > slides.length) {
            heroIndex = 1;
        }
        
        // Display the current slide
        slides[heroIndex - 1].style.display = "block";
        
        // Change slide every 5 seconds
        setTimeout(showHeroSlides, 5000); 
    }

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
