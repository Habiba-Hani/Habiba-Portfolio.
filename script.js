
// 1. Smooth Scrolling for Navigation Links

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});


// 2. Change Navbar Background When Scrolling

const navbar = document.querySelector('nav');

window.addEventListener('scroll', function() {

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

});


// 3. Reveal Sections When Scrolling

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function(section) {
    observer.observe(section);
});


// 4. Update Footer Year Automatically

const year = new Date().getFullYear();

const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.textContent =
        '© ' + year + ' Habiba Hani Mohamed. All Rights Reserved.';
}
