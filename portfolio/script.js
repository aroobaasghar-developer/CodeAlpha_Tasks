/* ============================================ */
/* AROOBA ASGHAR - PORTFOLIO JAVASCRIPT       */
/* ============================================ */

$(document).ready(function() {
    
    // ============================================
    // AOS ANIMATION INITIALIZATION
    // ============================================
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        disable: function() {
            // Disable AOS on mobile for better performance
            return window.innerWidth < 768;
        }
    });
    
    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    function handleNavbarScroll() {
        if ($(window).scrollTop() > 50) {
            $('#mainNav').addClass('scrolled');
        } else {
            $('#mainNav').removeClass('scrolled');
        }
    }
    
    $(window).on('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Check on page load
    
    // ============================================
    // SMOOTH SCROLLING FOR NAV LINKS
    // ============================================
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        var target = $(this.getAttribute('href'));
        
        if (target.length) {
            var offset = target.offset().top - 80; // Account for fixed navbar
            
            $('html, body').animate({
                scrollTop: offset
            }, 800, 'easeInOutCubic');
            
            // Close mobile menu if open
            var navbarCollapse = $('.navbar-collapse');
            if (navbarCollapse.hasClass('show')) {
                navbarCollapse.collapse('hide');
            }
        }
    });
    
    // ============================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================
    function highlightActiveNav() {
        var scrollPos = $(window).scrollTop() + 100;
        
        $('section').each(function() {
            var section = $(this);
            var sectionTop = section.offset().top;
            var sectionBottom = sectionTop + section.outerHeight();
            var sectionId = section.attr('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                $('.nav-link').removeClass('active');
                $('.nav-link[href="#' + sectionId + '"]').addClass('active');
            }
        });
        
        // Highlight Home when at top
        if (scrollPos < 100) {
            $('.nav-link').removeClass('active');
            $('.nav-link[href="#home"]').addClass('active');
        }
    }
    
    $(window).on('scroll', highlightActiveNav);
    highlightActiveNav(); // Check on page load
    
    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    function handleBackToTop() {
        if ($(window).scrollTop() > 500) {
            $('#backToTop').addClass('show');
        } else {
            $('#backToTop').removeClass('show');
        }
    }
    
    $(window).on('scroll', handleBackToTop);
    
    $('#backToTop').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'easeInOutCubic');
    });
    
    // ============================================
    // SKILL PROGRESS BAR ANIMATION
    // ============================================
    function animateSkillBars() {
        $('.skill-progress').each(function() {
            var $bar = $(this);
            var $card = $bar.closest('.skill-card');
            var cardTop = $card.offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();
            
            if (windowBottom > cardTop + 50 && $bar.width() === 0) {
                var width = $bar.data('width');
                $bar.animate({
                    width: width
                }, 1200, 'easeOutCubic');
            }
        });
    }
    
    $(window).on('scroll', animateSkillBars);
    animateSkillBars(); // Check on page load
    
    // ============================================
    // CONTACT FORM HANDLING
    // ============================================
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        var $form = $(this);
        var $submitBtn = $form.find('.submit-btn');
        var $successMsg = $('#formSuccess');
        
        // Get form values
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var subject = $('#subject').val().trim();
        var message = $('#message').val().trim();
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Email validation regex
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show loading state
        $submitBtn.prop('disabled', true);
        $submitBtn.html('<i class="fas fa-spinner fa-spin me-2"></i>Preparing...');
        
        var body = 'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message;
        var mailtoLink = 'mailto:aroobaasghar37@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        
        window.location.href = mailtoLink;
        
        setTimeout(function() {
            $form.addClass('d-none');
            $successMsg.removeClass('d-none').hide().fadeIn(500);
            $form[0].reset();
            $submitBtn.prop('disabled', false);
            $submitBtn.html('<i class="fas fa-paper-plane me-2"></i>Send Message');
        }, 1000);
    });
    
    // ============================================
    // PROJECT CARD HOVER EFFECTS
    // ============================================
    $('.project-card').on('mouseenter', function() {
        $(this).find('.project-link').each(function(index) {
            $(this).delay(index * 100).queue(function(next) {
                $(this).addClass('show');
                next();
            });
        });
    }).on('mouseleave', function() {
        $(this).find('.project-link').removeClass('show');
    });
    
    // ============================================
    // TYPING EFFECT FOR HERO (Optional Enhancement)
    // ============================================
    function typeWriter(element, text, speed) {
        var i = 0;
        element.text('');
        
        function type() {
            if (i < text.length) {
                element.text(element.text() + text.charAt(i));
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Uncomment to enable typing effect on hero subtitle
    // typeWriter($('.hero-subtitle'), 'Frontend Developer', 100);
    
    // ============================================
    // COUNTER ANIMATION (for stats if needed)
    // ============================================
    function animateCounter($element, target, duration) {
        var start = 0;
        var increment = target / (duration / 16);
        var current = start;
        
        var timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            $element.text(Math.floor(current));
        }, 16);
    }
    
    // ============================================
    // PARALLAX EFFECT FOR HERO SHAPES
    // ============================================
    $(window).on('scroll', function() {
        var scrolled = $(window).scrollTop();
        var rate = scrolled * 0.3;
        
        $('.shape-1').css('transform', 'translateY(' + rate + 'px) rotate(' + (scrolled * 0.1) + 'deg)');
        $('.shape-2').css('transform', 'translateY(' + (rate * 0.5) + 'px) rotate(' + (-scrolled * 0.05) + 'deg)');
    });
    
    // ============================================
    // NAVBAR LINK HOVER EFFECT
    // ============================================
    $('.nav-link').on('mouseenter', function() {
        $(this).css('transform', 'translateY(-2px)');
    }).on('mouseleave', function() {
        $(this).css('transform', 'translateY(0)');
    });
    
    // ============================================
    // PRELOADER (Optional - can be added to HTML)
    // ============================================
    // $(window).on('load', function() {
    //     $('.preloader').fadeOut(500);
    // });
    
    // ============================================
    // SCROLL REVEAL FOR SECTIONS (Fallback)
    // ============================================
    function revealOnScroll() {
        $('.section-title, .section-tag, .section-line').each(function() {
            var $element = $(this);
            var elementTop = $element.offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();
            
            if (windowBottom > elementTop + 50) {
                $element.addClass('revealed');
            }
        });
    }
    
    $(window).on('scroll', revealOnScroll);
    revealOnScroll();
    
    // ============================================
    // CUSTOM EASING FUNCTIONS
    // ============================================
    $.easing.easeInOutCubic = function(x, t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    };
    
    $.easing.easeOutCubic = function(x, t, b, c, d) {
        return c * ((t = t / d - 1) * t * t + 1) + b;
    };
    
    // ============================================
    // COPYRIGHT YEAR
    // ============================================
    $('#year').text(new Date().getFullYear());
    
    // ============================================
    // MOBILE MENU CLOSE ON LINK CLICK
    // ============================================
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });
    
    // ============================================
    // LAZY LOADING ENHANCEMENT
    // ============================================
    $('img[loading="lazy"]').each(function() {
        var $img = $(this);
        $img.on('load', function() {
            $(this).addClass('loaded');
        });
    });
    
    // ============================================
    // FORM INPUT FOCUS EFFECTS
    // ============================================
    $('.form-control').on('focus', function() {
        $(this).closest('.form-group').find('.form-icon').css('color', 'var(--primary-color)');
    }).on('blur', function() {
        $(this).closest('.form-group').find('.form-icon').css('color', 'var(--gray-light)');
    });
    
    // ============================================
    // CONSOLE WELCOME MESSAGE
    // ============================================
    console.log('%c Arooba Asghar - Frontend Developer Portfolio ', 
        'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
    console.log('%c Built with HTML, CSS, Bootstrap, Tailwind CSS & jQuery ', 
        'color: #6366f1; font-size: 12px;');
    
});

// ============================================
// WINDOW LOAD EVENTS
// ============================================
$(window).on('load', function() {
    // Refresh AOS after all images load
    AOS.refresh();
    
    // Trigger skill bar animations after page load
    setTimeout(function() {
        $(window).trigger('scroll');
    }, 500);
});

// ============================================
// RESIZE HANDLER
// ============================================
$(window).on('resize', function() {
    // Refresh AOS on resize
    AOS.refresh();
});