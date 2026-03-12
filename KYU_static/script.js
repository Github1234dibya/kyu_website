/**
 * Shared logic for KYU Static Website
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. NAVBAR SCROLL EFFECT
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('navbar--scrolled');
        } else {
            header.classList.remove('navbar--scrolled');
        }
    });

    // 2. MOBILE MENU
    const mobileMenu = document.querySelector('.mobile-menu');
    const hamburger = document.querySelector('.navbar__hamburger');
    const closeMenu = document.querySelector('.mobile-menu__close');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');

    if (hamburger && mobileMenu && closeMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('mobile-menu--open');
            document.body.style.overflow = 'hidden';
        });

        const closeFunc = () => {
            mobileMenu.classList.remove('mobile-menu--open');
            document.body.style.overflow = '';
        };

        closeMenu.addEventListener('click', closeFunc);
        mobileLinks.forEach(link => link.addEventListener('click', closeFunc));
    }

    // 3. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Find index of element among siblings for delay
                const parent = entry.target.parentElement;
                if (parent) {
                    const siblings = Array.from(parent.querySelectorAll('.reveal'));
                    const idx = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${(idx % 4) * 0.08}s`;
                }
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));

    // 4. MOUSE TILT (Hero Card)
    const heroInner = document.querySelector('.hero');
    if (heroInner) {
        heroInner.addEventListener('mousemove', (e) => {
            const rect = heroInner.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            heroInner.style.setProperty('--rotate-x', `${rotateX}deg`);
            heroInner.style.setProperty('--rotate-y', `${rotateY}deg`);
        });

        heroInner.addEventListener('mouseleave', () => {
            heroInner.style.setProperty('--rotate-x', `0deg`);
            heroInner.style.setProperty('--rotate-y', `0deg`);
        });
    }

    // 5. THREE.JS BACKGROUND (Only on Home Page)
    const canvasMount = document.querySelector('.hero__three-canvas');
    if (canvasMount && typeof THREE !== 'undefined') {
        initThree(canvasMount);
    }
});

function initThree(mount) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.015,
        color: '#7A6B5A',
        transparent: true,
        opacity: 0.5,
        blending: THREE.NormalBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
    });

    const animate = () => {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.position.x += (mouseX - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (-mouseY - particlesMesh.position.y) * 0.05;
        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
