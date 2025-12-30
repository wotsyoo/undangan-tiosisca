const canvas = document.getElementById('glitterCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 1 + 0.3;
        // Variasi warna emas
        const colors = ['#d4af37', '#f9e27d', '#b8860b', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random();
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 150; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();

function openInvitation() {
    const wrapper = document.getElementById('envelope-wrapper');
    const container = document.querySelector('.envelope-container');
    const mainContent = document.getElementById('main-content');

    // Tambahkan class animasi buka
    container.classList.add('open');

    // Tunggu animasi amplop sedikit, lalu fade out seluruh cover
    setTimeout(() => {
        wrapper.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        
        // Inisialisasi ulang glitter setelah hidden dilepas
        init();
        animate();
    }, 1200);
    class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 1 + 0.3;
        // Variasi warna emas
        const colors = ['#d4af37', '#f9e27d', '#b8860b', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random();
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 150; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();
}

// Hapus pemanggilan init() dan animate() di baris paling bawah script.js lama 
// agar glitter tidak jalan di latar belakang sebelum amplop dibuka.