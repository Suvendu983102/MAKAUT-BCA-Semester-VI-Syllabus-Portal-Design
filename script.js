// MAKAUT BCA Semester VI Portal - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // ===== DARK MODE / NIGHT VISION SETUP =====
    function setupDarkMode() {
        const themeBtn = document.querySelector('.btn-theme');
        const body = document.body;
        
        if (!themeBtn) return;
        
        // Check for saved theme or system preference
        const savedTheme = localStorage.getItem('makaut-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Apply theme
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            body.classList.add('dark-theme');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            themeBtn.title = 'Switch to Light Mode';
        } else {
            body.classList.remove('dark-theme');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            themeBtn.title = 'Switch to Dark Mode';
        }
        
        // Toggle theme on button click
        themeBtn.addEventListener('click', function() {
            body.classList.toggle('dark-theme');
            
            const isDarkMode = body.classList.contains('dark-theme');
            
            // Update button icon and title
            this.innerHTML = isDarkMode ? 
                '<i class="fas fa-sun"></i>' : 
                '<i class="fas fa-moon"></i>';
            this.title = isDarkMode ? 
                'Switch to Light Mode' : 
                'Switch to Dark Mode';
            
            // Add click animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            // Save preference
            localStorage.setItem('makaut-theme', isDarkMode ? 'dark' : 'light');
            
            // Update progress circles for dark mode
            updateProgressCircles();
        });
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('makaut-theme')) {
                if (e.matches) {
                    body.classList.add('dark-theme');
                    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
                } else {
                    body.classList.remove('dark-theme');
                    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
                }
                updateProgressCircles();
            }
        });
    }
    
    // ===== UPDATE PROGRESS CIRCLES FOR THEME =====
    function updateProgressCircles() {
        const progressCircles = document.querySelectorAll('.progress-circle');
        const isDarkMode = document.body.classList.contains('dark-theme');
        
        progressCircles.forEach(circle => {
            const progressValue = circle.parentElement.getAttribute('data-percent');
            if (circle.id.includes('java')) {
                circle.style.background = isDarkMode ?
                    `conic-gradient(var(--primary) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)` :
                    `conic-gradient(var(--primary) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)`;
            } else if (circle.id.includes('unix')) {
                circle.style.background = isDarkMode ?
                    `conic-gradient(var(--secondary) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)` :
                    `conic-gradient(var(--secondary) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)`;
            } else if (circle.id.includes('networking')) {
                circle.style.background = isDarkMode ?
                    `conic-gradient(var(--success) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)` :
                    `conic-gradient(var(--success) 0% ${progressValue}%, var(--bg-secondary) ${progressValue}% 100%)`;
            }
        });
    }
    
    // ===== NAVIGATION ACTIONS =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            
            // Update button icon
            this.innerHTML = isExpanded ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
            
            // Update aria label for accessibility
            this.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // ===== NAV LINK ACTIVE STATE =====
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default only for hash links
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu on link click
            if (window.innerWidth <= 768 && navMenu) {
                navMenu.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
    
    // ===== UPDATE ACTIVE NAV ON SCROLL =====
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavOnScroll);
    
    // ===== TAB SYSTEM =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active tab button
                tabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Show active tab pane
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                    if (pane.id === `${tabId}-tab`) {
                        pane.classList.add('active');
                        
                        // Add animation effect
                        pane.style.animation = 'none';
                        setTimeout(() => {
                            pane.style.animation = 'fadeIn 0.5s ease';
                        }, 10);
                    }
                });
                
                // Save active tab
                localStorage.setItem('activeTab', tabId);
            });
        });
        
        // Load saved tab
        const savedTab = localStorage.getItem('activeTab');
        if (savedTab) {
            const savedBtn = document.querySelector(`.tab-btn[data-tab="${savedTab}"]`);
            if (savedBtn) {
                savedBtn.click();
            }
        }
    }
    
    // ===== 3D CARD EFFECTS =====
    const cards3D = document.querySelectorAll('.card-3d');
    
    cards3D.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            if (window.innerWidth <= 768) return; // Disable on mobile
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            this.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        // Touch support for mobile
        card.addEventListener('touchmove', function(e) {
            if (e.touches.length === 1) {
                const touch = e.touches[0];
                const rect = this.getBoundingClientRect();
                const x = touch.clientX - rect.left;
                const y = touch.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateY = (x - centerX) / 50;
                const rotateX = (centerY - y) / 50;
                
                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(5px)`;
            }
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            this.style.transition = 'transform 0.5s ease';
        });
    });
    
    // ===== FLOATING CARDS ANIMATION =====
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add click handler
        card.addEventListener('click', function() {
            const subject = this.querySelector('h4').textContent;
            
            // Show toast notification
            showToast(`Opening ${subject} syllabus...`, 'info');
            
            // Add visual feedback
            this.style.transform = 'scale(1.2) rotate(5deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
            
            // Navigate to subject section
            const subjectId = subject.toLowerCase().replace(/\s+/g, '-');
            const targetSection = document.getElementById(subjectId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
        
        // Enhanced floating animation
        const floatHeight = 20;
        const floatDuration = 3 + (index * 0.5);
        
        card.style.animation = `float ${floatDuration}s ease-in-out infinite ${index * 0.5}s`;
        
        // Add glow effect on hover
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 20px var(--accent)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'var(--shadow-lg)';
        });
    });
    
    // ===== PROGRESS CIRCLES ANIMATION =====
    function animateProgressCircles() {
        const progressCircles = document.querySelectorAll('.circular-progress');
        
        progressCircles.forEach(circle => {
            const percent = circle.getAttribute('data-percent');
            const progressCircle = circle.querySelector('.progress-circle');
            const progressValue = circle.querySelector('.progress-value');
            const isDarkMode = document.body.classList.contains('dark-theme');
            
            // Set initial state
            progressCircle.style.background = isDarkMode ?
                `conic-gradient(var(--primary) 0% 0%, var(--bg-secondary) 0% 100%)` :
                `conic-gradient(var(--primary) 0% 0%, var(--bg-secondary) 0% 100%)`;
            progressValue.textContent = '0%';
            
            // Animate to target percentage
            let current = 0;
            const increment = 1;
            const intervalTime = 20;
            
            const interval = setInterval(() => {
                if (current >= percent) {
                    clearInterval(interval);
                    return;
                }
                
                current += increment;
                progressValue.textContent = `${current}%`;
                
                // Update gradient based on subject
                if (circle.id.includes('java')) {
                    progressCircle.style.background = isDarkMode ?
                        `conic-gradient(var(--primary) 0% ${current}%, var(--bg-secondary) ${current}% 100%)` :
                        `conic-gradient(var(--primary) 0% ${current}%, var(--bg-secondary) ${current}% 100%)`;
                } else if (circle.id.includes('unix')) {
                    progressCircle.style.background = isDarkMode ?
                        `conic-gradient(var(--secondary) 0% ${current}%, var(--bg-secondary) ${current}% 100%)` :
                        `conic-gradient(var(--secondary) 0% ${current}%, var(--bg-secondary) ${current}% 100%)`;
                } else if (circle.id.includes('networking')) {
                    progressCircle.style.background = isDarkMode ?
                        `conic-gradient(var(--success) 0% ${current}%, var(--bg-secondary) ${current}% 100%)` :
                        `conic-gradient(var(--success) 0% ${current}%, var(--bg-secondary) ${current}% 100%)`;
                }
            }, intervalTime);
        });
    }
    
    // Trigger animation when in viewport
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressCircles();
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const progressSection = document.querySelector('.progress-section');
    if (progressSection) {
        progressObserver.observe(progressSection);
    }
    
    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleBackToTop);
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Add click animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }
    
    // ===== NOTIFICATION SYSTEM =====
    function setupNotifications() {
        const notificationBtn = document.querySelector('.btn-notification');
        if (!notificationBtn) return;
        
        // Check for new notifications every 30 seconds
        setInterval(checkNewNotifications, 30000);
        
        notificationBtn.addEventListener('click', function() {
            const badge = this.querySelector('.notification-badge');
            if (badge) {
                // Animate badge removal
                badge.style.transform = 'scale(0)';
                setTimeout(() => {
                    badge.remove();
                }, 300);
            }
            
            showNotificationPanel();
        });
    }
    
    function checkNewNotifications() {
        // Simulate checking for new notifications
        const hasNewNotifications = Math.random() > 0.7; // 30% chance
        const notificationBtn = document.querySelector('.btn-notification');
        
        if (hasNewNotifications && notificationBtn) {
            let badge = notificationBtn.querySelector('.notification-badge');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'notification-badge';
                badge.textContent = '1';
                badge.style.transform = 'scale(0)';
                notificationBtn.appendChild(badge);
                
                // Animate badge appearance
                setTimeout(() => {
                    badge.style.transform = 'scale(1)';
                    badge.style.transition = 'transform 0.3s ease';
                }, 10);
                
                // Show toast notification
                showToast('New notification received!', 'info');
            }
        }
    }
    
    function showNotificationPanel() {
        const notifications = [
            { 
                title: 'New Assignment Posted', 
                message: 'Java Web Application project due Jan 15',
                time: '10 minutes ago',
                read: false
            },
            { 
                title: 'Unix Lab Schedule Updated', 
                message: 'Lab session moved to Room 302',
                time: '1 hour ago',
                read: true
            },
            { 
                title: 'Networking Quiz Results', 
                message: 'Your quiz results are now available',
                time: '2 hours ago',
                read: true
            }
        ];
        
        // Create notification panel
        const panel = document.createElement('div');
        panel.className = 'notification-panel';
        panel.innerHTML = `
            <div class="notification-header">
                <h4>Notifications</h4>
                <button class="close-notifications"><i class="fas fa-times"></i></button>
            </div>
            <div class="notification-list">
                ${notifications.map(notif => `
                    <div class="notification-item ${notif.read ? 'read' : 'unread'}">
                        <div class="notification-icon">
                            <i class="fas fa-bell"></i>
                        </div>
                        <div class="notification-content">
                            <h5>${notif.title}</h5>
                            <p>${notif.message}</p>
                            <span class="notification-time">${notif.time}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification-panel {
                position: fixed;
                top: 80px;
                right: 20px;
                width: 350px;
                background: var(--bg-card);
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-xl);
                border: 1px solid var(--border-color);
                z-index: 1001;
                animation: slideDown 0.3s ease;
            }
            
            @keyframes slideDown {
                from { transform: translateY(-20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .notification-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                border-bottom: 1px solid var(--border-color);
            }
            
            .notification-header h4 {
                margin: 0;
                color: var(--text-primary);
            }
            
            .close-notifications {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                font-size: 1.25rem;
                transition: var(--transition-fast);
            }
            
            .close-notifications:hover {
                color: var(--danger);
                transform: rotate(90deg);
            }
            
            .notification-list {
                max-height: 400px;
                overflow-y: auto;
            }
            
            .notification-item {
                display: flex;
                gap: 1rem;
                padding: 1rem;
                border-bottom: 1px solid var(--border-color);
                transition: var(--transition-fast);
                cursor: pointer;
            }
            
            .notification-item:last-child {
                border-bottom: none;
            }
            
            .notification-item:hover {
                background: var(--bg-hover);
            }
            
            .notification-item.unread {
                background: rgba(var(--primary-rgb), 0.05);
            }
            
            .notification-icon {
                width: 40px;
                height: 40px;
                background: var(--gradient-primary);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                flex-shrink: 0;
            }
            
            .notification-content {
                flex: 1;
            }
            
            .notification-content h5 {
                margin: 0 0 0.25rem 0;
                font-size: 0.875rem;
                color: var(--text-primary);
            }
            
            .notification-content p {
                margin: 0 0 0.25rem 0;
                font-size: 0.75rem;
                color: var(--text-secondary);
            }
            
            .notification-time {
                font-size: 0.7rem;
                color: var(--text-secondary);
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(panel);
        
        // Close panel when clicking outside
        setTimeout(() => {
            document.addEventListener('click', function closePanel(e) {
                if (!panel.contains(e.target) && !document.querySelector('.btn-notification').contains(e.target)) {
                    panel.remove();
                    document.removeEventListener('click', closePanel);
                }
            });
        }, 10);
        
        // Close button
        panel.querySelector('.close-notifications').addEventListener('click', function() {
            panel.remove();
        });
    }
    
    // ===== TOAST NOTIFICATION SYSTEM =====
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        `;
        
        // Add styles
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: var(--bg-card);
                    border-radius: var(--border-radius);
                    padding: 1rem 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    box-shadow: var(--shadow-lg);
                    border-left: 4px solid var(--primary);
                    z-index: 1002;
                    animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
                    max-width: 400px;
                    border: 1px solid var(--border-color);
                }
                
                .toast-success {
                    border-left-color: var(--success);
                }
                
                .toast-error {
                    border-left-color: var(--danger);
                }
                
                .toast-info {
                    border-left-color: var(--info);
                }
                
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                
                .toast-content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                
                .toast-content i {
                    font-size: 1.25rem;
                }
                
                .toast-success .toast-content i {
                    color: var(--success);
                }
                
                .toast-error .toast-content i {
                    color: var(--danger);
                }
                
                .toast-info .toast-content i {
                    color: var(--info);
                }
                
                .toast-close {
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    cursor: pointer;
                    font-size: 1rem;
                    transition: var(--transition-fast);
                }
                
                .toast-close:hover {
                    color: var(--danger);
                    transform: scale(1.1);
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', function() {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                toast.remove();
            }, 300);
        });
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => {
                    if (toast.parentNode) toast.remove();
                }, 300);
            }
        }, 3000);
    }
    
    // ===== START LEARNING BUTTONS =====
    const startButtons = document.querySelectorAll('.btn-card');
    startButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.subject-card');
            const subject = card.querySelector('.subject-info h3').textContent;
            
            // Add loading effect
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            // Simulate loading
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Show success toast
                showToast(`Starting ${subject} learning module...`, 'success');
                
                // Navigate to syllabus
                const subjectId = subject.toLowerCase().includes('java') ? 'java' : 
                                subject.toLowerCase().includes('unix') ? 'unix' : 
                                'networking';
                
                // Activate corresponding tab
                const tabBtn = document.querySelector(`.tab-btn[data-tab="${subjectId}"]`);
                if (tabBtn) {
                    tabBtn.click();
                    
                    // Scroll to syllabus section
                    setTimeout(() => {
                        document.getElementById('syllabus').scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 100);
                }
            }, 1500);
        });
    });
    
    // ===== RESOURCE BUTTONS =====
    const resourceButtons = document.querySelectorAll('.btn-resource');
    resourceButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const resourceType = this.closest('.resource-card').querySelector('h3').textContent;
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show loading message
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening...';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                showToast(`Opening ${resourceType} resources...`, 'success');
                
                // Simulate opening resource
                switch(resourceType) {
                    case 'Textbooks':
                        window.open('https://www.amazon.com/s?k=java+programming+books', '_blank');
                        break;
                    case 'Video Lectures':
                        window.open('https://www.youtube.com/results?search_query=java+tutorial', '_blank');
                        break;
                    case 'Code Repository':
                        window.open('https://github.com/search?q=java+examples', '_blank');
                        break;
                }
            }, 1000);
        });
    });
    
    // ===== ACHIEVEMENT ITEMS HOVER =====
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.achievement-icon');
            icon.style.transform = 'rotate(360deg) scale(1.1)';
            icon.style.transition = 'transform 0.5s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.achievement-icon');
            icon.style.transform = 'rotate(0) scale(1)';
        });
        
        // Click to view details
        item.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            const date = this.querySelector('.achievement-date').textContent;
            
            showToast(`${title} - ${description} (${date})`, 'info');
        });
    });
    
    // ===== SYLLABUS MODULE HOVER EFFECTS =====
    const tableRows = document.querySelectorAll('.table-row');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            const moduleNum = this.querySelector('.col-module strong');
            if (moduleNum) {
                moduleNum.style.transform = 'scale(1.2)';
                moduleNum.style.color = 'var(--secondary)';
                moduleNum.style.transition = 'all 0.3s ease';
            }
        });
        
        row.addEventListener('mouseleave', function() {
            const moduleNum = this.querySelector('.col-module strong');
            if (moduleNum) {
                moduleNum.style.transform = 'scale(1)';
                moduleNum.style.color = 'var(--primary)';
            }
        });
        
        // Click to highlight
        row.addEventListener('click', function() {
            tableRows.forEach(r => r.classList.remove('selected'));
            this.classList.add('selected');
            
            // Add selected style
            const style = document.createElement('style');
            style.textContent = `
                .table-row.selected {
                    background: var(--primary) !important;
                    color: white !important;
                }
                
                .table-row.selected * {
                    color: white !important;
                }
                
                .table-row.selected .topic-tag {
                    background: rgba(255, 255, 255, 0.2);
                    border-color: rgba(255, 255, 255, 0.3);
                }
            `;
            style.id = 'selected-style';
            
            // Remove previous style
            const prevStyle = document.getElementById('selected-style');
            if (prevStyle) prevStyle.remove();
            
            document.head.appendChild(style);
        });
    });
    
    // ===== DEADLINE ITEM CLICK =====
    const deadlineItems = document.querySelectorAll('.deadline-item');
    deadlineItems.forEach(item => {
        item.addEventListener('click', function() {
            const deadlineText = this.querySelector('.deadline-info h4').textContent;
            const description = this.querySelector('.deadline-info p').textContent;
            const status = this.querySelector('.deadline-status').textContent;
            
            // Show confirmation dialog
            if (confirm(`Deadline: ${deadlineText}\n\n${description}\n\nStatus: ${status}\n\nMark as completed?`)) {
                // Mark as completed
                this.style.opacity = '0.5';
                this.querySelector('.deadline-status').textContent = 'Completed';
                this.querySelector('.deadline-status').className = 'deadline-status normal';
                
                showToast('Deadline marked as completed!', 'success');
                
                // Remove after 2 seconds
                setTimeout(() => {
                    this.style.transition = 'all 0.5s ease';
                    this.style.transform = 'translateX(100%)';
                    this.style.opacity = '0';
                    
                    setTimeout(() => {
                        if (this.parentNode) this.remove();
                    }, 500);
                }, 2000);
            }
        });
    });
    
    // ===== INITIALIZE PAGE LOAD ANIMATIONS =====
    function initPageAnimations() {
        // Animate hero stats
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
            item.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
            item.style.opacity = '0';
        });
        
        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            .pulse {
                animation: pulse 2s infinite;
            }
        `;
        document.head.appendChild(style);
        
        // Add loading animation to page
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
    
    // ===== KEYBOARD SHORTCUTS =====
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', function(e) {
            // Ctrl + D for dark mode toggle
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                const themeBtn = document.querySelector('.btn-theme');
                if (themeBtn) themeBtn.click();
            }
            
            // Escape to close notifications
            if (e.key === 'Escape') {
                const notificationPanel = document.querySelector('.notification-panel');
                if (notificationPanel) notificationPanel.remove();
                
                const toast = document.querySelector('.toast');
                if (toast) toast.remove();
            }
            
            // Number keys for quick navigation
            if (e.key >= '1' && e.key <= '3') {
                const index = parseInt(e.key) - 1;
                const sections = ['#dashboard', '#syllabus', '#resources'];
                if (sections[index]) {
                    const target = document.querySelector(sections[index]);
                    if (target) {
                        window.scrollTo({
                            top: target.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        });
    }
    
    // ===== INITIALIZE ALL FUNCTIONALITIES =====
    function init() {
        setupDarkMode();
        setupNotifications();
        initPageAnimations();
        setupKeyboardShortcuts();
        toggleBackToTop(); // Initial check
        
        console.log('MAKAUT BCA Portal initialized successfully!');
        showToast('Welcome to MAKAUT BCA Semester VI Portal!', 'info');
    }
    
    // Start everything
    init();
});