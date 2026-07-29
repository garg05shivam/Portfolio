/* ==========================================================================
   Shivam Garg Portfolio - Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Profile Image Scanner ---
    const profileImg = document.getElementById('profileImage');
    if (profileImg) {
        const candidateSources = [
            'images/profile.jpg',
            'images/profile.png',
            'images/profile.jpeg',
            'images/profile.webp',
            'images/profile.JPG',
            'images/profile.PNG',
            'images/profile.JPEG',
            'images/profile_picture.jpg',
            'images/profile_picture.png',
            'images/profile_placeholder.svg'
        ];

        let sourceIndex = 0;
        function tryNextImage() {
            if (sourceIndex < candidateSources.length) {
                const nextSrc = candidateSources[sourceIndex++];
                const img = new Image();
                img.onload = () => {
                    profileImg.src = nextSrc;
                };
                img.onerror = () => {
                    tryNextImage();
                };
                img.src = nextSrc + '?t=' + new Date().getTime(); // Prevents aggressive caching
            }
        }
        tryNextImage();
    }

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Close menu when clicking link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // --- Toast Notification Helper ---
    const toast = document.getElementById('toast');
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // --- Copy to Clipboard ---
    function copyTextToClipboard(text, successMessage) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(() => {
                showToast(successMessage);
            }).catch(err => {
                fallbackCopyTextToClipboard(text, successMessage);
            });
        } else {
            fallbackCopyTextToClipboard(text, successMessage);
        }
    }

    function fallbackCopyTextToClipboard(text, successMessage) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(successMessage);
        } catch (err) {
            showToast('Failed to copy');
        }
        document.body.removeChild(textArea);
    }

    // Email & Phone Buttons
    const copyEmailQuickBtn = document.getElementById('copyEmailQuickBtn');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyPhoneBtn = document.getElementById('copyPhoneBtn');

    if (copyEmailQuickBtn) {
        copyEmailQuickBtn.addEventListener('click', () => {
            copyTextToClipboard('garg05shivam@gmail.com', 'Copied Email: garg05shivam@gmail.com');
        });
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            copyTextToClipboard('garg05shivam@gmail.com', 'Copied Email: garg05shivam@gmail.com');
        });
    }

    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener('click', () => {
            copyTextToClipboard('+917009967412', 'Copied Phone: +91-7009967412');
        });
    }

    // --- Skills Filter Functionality ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Contact Form Handler ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message Sent! Shivam will get back to you soon.');
            contactForm.reset();
        });
    }

    // --- Dynamic Navbar Elevation on Scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(9, 12, 20, 0.92)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(11, 15, 25, 0.75)';
            navbar.style.boxShadow = 'none';
        }
    });

});
