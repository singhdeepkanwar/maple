document.addEventListener('DOMContentLoaded', function() {

    // --- Responsive Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // --- Animate on Scroll ---
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('is-visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    }

    // --- Statistics Counter ---
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.getElementById('stats');
    let hasCounterAnimated = false;

    const runCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = 200; // Lower number is faster

        const updateCount = () => {
            const increment = target / speed;
            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };
    
    const handleCounterAnimation = () => {
         if (elementInView(statsSection) && !hasCounterAnimated) {
            counters.forEach(counter => runCounter(counter));
            hasCounterAnimated = true;
        }
    }
    
    // --- Run animations on load and on scroll ---
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
        handleCounterAnimation();
    });

    // Initial checks on page load for elements already in view
    handleScrollAnimation();
    handleCounterAnimation();

});