/**
 * 万宁旅行指南 - 交互脚本
 * 清新自然风格，玻璃海主题
 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initScrollAnimations();
    initSmoothScroll();
    initMobileMenu();
    initBackToTop();
});

/**
 * 导航栏滚动效果
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateNavbar() {
        const currentScrollY = window.scrollY;
        
        // 滚动时添加阴影
        if (currentScrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        }

        // 隐藏/显示导航栏（向下滚动隐藏，向上滚动显示）
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });

    // 导航链接高亮当前区域
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });
}

/**
 * 滚动动画效果
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.overview-card, .timeline-item, .spot-card, .food-category, ' +
        '.tip-card, .alternative-item, .transport-card, .budget-row'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

/**
 * 平滑滚动
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // 关闭移动端菜单
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

/**
 * 移动端菜单
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // 点击菜单外部关闭
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

/**
 * 返回顶部按钮
 */
function initBackToTop() {
    // 创建返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', '返回顶部');
    document.body.appendChild(backToTopBtn);

    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #0066b3 0%, #20b2aa 100%);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(32, 178, 170, 0.4);
            z-index: 999;
        }
        
        .back-to-top:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(32, 178, 170, 0.5);
        }
        
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        @media (max-width: 768px) {
            .back-to-top {
                width: 44px;
                height: 44px;
                font-size: 20px;
                bottom: 20px;
                right: 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // 显示/隐藏按钮
    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 时间线展开/收起功能
 */
document.querySelectorAll('.timeline-item').forEach(item => {
    const content = item.querySelector('.event-content');
    if (content) {
        content.addEventListener('click', function(e) {
            // 如果点击的是链接或按钮，不触发
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
                return;
            }
            
            this.classList.toggle('expanded');
        });
    }
});

/**
 * 卡片悬停音效（可选）
 * 注意：需要用户交互后才能播放音频
 */
function initHoverSound() {
    // 创建音频上下文（需要用户交互后初始化）
    let audioContext = null;
    
    function playHoverSound() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }

    // 点击页面任意位置后启用音效
    document.addEventListener('click', function initAudio() {
        document.querySelectorAll('.spot-card, .tip-card, .overview-card').forEach(card => {
            card.addEventListener('mouseenter', playHoverSound);
        });
        document.removeEventListener('click', initAudio);
    }, { once: true });
}

/**
 * 添加当前时间显示
 */
function initCurrentTime() {
    const timeDisplay = document.createElement('div');
    timeDisplay.className = 'current-time';
    
    const style = document.createElement('style');
    style.textContent = `
        .current-time {
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            padding: 10px 16px;
            border-radius: 50px;
            font-size: 14px;
            color: #0066b3;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            z-index: 998;
            font-weight: 500;
        }
        
        @media (max-width: 768px) {
            .current-time {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(timeDisplay);

    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit'
        });
        timeDisplay.textContent = `🕐 ${timeString}`;
    }

    updateTime();
    setInterval(updateTime, 1000);
}

// 初始化时间显示
initCurrentTime();

/**
 * 页面加载完成后的欢迎动画
 */
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // 添加加载完成样式
    const style = document.createElement('style');
    style.textContent = `
        body.loaded .hero-content {
            animation: fadeInUp 1s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

/**
 * 键盘导航支持
 */
document.addEventListener('keydown', function(e) {
    // ESC 关闭移动端菜单
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

/**
 * 打印优化
 */
window.addEventListener('beforeprint', function() {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('printing');
});

// 添加打印样式
const printStyle = document.createElement('style');
printStyle.textContent = `
    @media print {
        .navbar,
        .back-to-top,
        .current-time,
        .hamburger {
            display: none !important;
        }
        
        .hero {
            min-height: auto;
            padding: 40px 0;
        }
        
        .section {
            padding: 30px 0;
            page-break-inside: avoid;
        }
        
        .timeline-item {
            page-break-inside: avoid;
        }
        
        .spot-card,
        .tip-card {
            page-break-inside: avoid;
        }
    }
`;
document.head.appendChild(printStyle);

console.log('🌊 万宁旅行指南已加载完成！祝旅途愉快！');
