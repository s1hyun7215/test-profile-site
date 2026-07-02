// ========== 모바일 메뉴 토글 ==========

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    hamburgerIcon.textContent = mobileMenu.classList.contains('hidden') ? '☰' : '✕';
});

// 메뉴 링크 클릭 시 모바일 메뉴 닫기
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.textContent = '☰';
    });
});

// ========== 헤더 스크롤 상태 ==========

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ========== IntersectionObserver - 스크롤 등장 애니메이션 ==========

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// scroll-fade-in 클래스를 가진 모든 섹션을 관찰
const fadeInElements = document.querySelectorAll('.scroll-fade-in');
fadeInElements.forEach(element => {
    observer.observe(element);
});

// ========== 부드러운 앵커 링크 (추가 기능) ==========

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== 페이지 로드 시 스크롤 최상단으로 ==========

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});
