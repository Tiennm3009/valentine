// Các câu chữ tiếng Việt để rơi
const messages = [
    'Happy Valentine Twan',
    'Anh yêu Twan',
    'Twan ơi',
    'Mãi mãi bên Twan',
    'Yêu Twan mỗi ngày',
    'Love Twan forever',
    'I love you Twan',
    'Be mine Twan',
    'Cùng Twan viết tương lai',
    'Trọn đời yêu Twan',
    'Chúc Twan Valentine vui vẻ',
    'Twan là người anh yêu nhất',
    'Anh và Twan mãi yêu nhau',
    'Tình yêu dành cho Twan',
    'Forever yours Twan',
    'My Valentine Twan',
    'Twan là tình yêu của đời anh',
    'Twan hoàn thiện cuộc đời anh',
    'Twan là tất cả',
    'Anh thuộc về Twan',
    'Yêu Twan vô cùng',
    'Yêu Twan nhiều lắm',
    'Anh thương Twan',
    'Forever Twan and me',
    'Yêu Twan chân thành',
    'Twan is my only one',
    'Twan là duy nhất',
    'Twan & anh together',
    'Bên Twan trọn đời',
    'Twan & Me forever'
];

const icons = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞', '💌', '🌹', '💐', '🌸', '🌺', '🌷', '✨', '🎀'];

// Audio elements
const bgMusic = document.getElementById('bgMusic');
const clickSound = document.getElementById('clickSound');

// Xử lý click vào trái tim
document.getElementById('mainHeart').addEventListener('click', function(e) {
    const screen1 = document.getElementById('screen1');
    const screenLoading = document.getElementById('screen-loading');
    const heartContainer = this.parentElement;
    
    // Phát âm thanh click
    if (clickSound.src) {
        clickSound.currentTime = 0;
        clickSound.play().catch(err => console.log('Click sound error:', err));
    }
    
    // Thêm hiệu ứng burst
    heartContainer.classList.add('burst');
    
    // Tạo particles bay ra
    createHeartParticles(e);
    
    // Chuyển sang màn hình loading sau 0.8s
    setTimeout(() => {
        screen1.classList.remove('active');
        screenLoading.classList.add('active');
        
        // Bắt đầu loading progress
        startLoadingProgress();
    }, 800);
});

// Hàm xử lý loading progress
function startLoadingProgress() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const loadingMessage = document.getElementById('loadingMessage');
    
    const milestones = [
        { percent: 0, message: 'Đang khởi động trái tim…', pauseDuration: 1000 },
        { percent: 10, message: 'Tìm thấy em rồi 💕', pauseDuration: 1000 },
        { percent: 30, message: 'Nụ cười của em đã tải xong', pauseDuration: 1000 },
        { percent: 50, message: 'Trái tim anh bắt đầu rung động', pauseDuration: 1000 },
        { percent: 70, message: 'Yêu em nhiều hơn mỗi giây', pauseDuration: 1000 },
        { percent: 90, message: 'Không thể ngừng nhớ em', pauseDuration: 1000 },
        { percent: 100, message: 'Yêu em mãi mãi ❤️', pauseDuration: 1000 }
    ];
    
    let currentMilestoneIndex = 0;
    
    function animateToNextMilestone() {
        if (currentMilestoneIndex >= milestones.length) return;
        
        const currentMilestone = milestones[currentMilestoneIndex];
        const startProgress = currentMilestoneIndex === 0 ? 0 : milestones[currentMilestoneIndex - 1].percent;
        const endProgress = currentMilestone.percent;
        const duration = 1000; // Thời gian chạy giữa các mốc
        const interval = 30;
        const totalSteps = duration / interval;
        const increment = (endProgress - startProgress) / totalSteps;
        
        let progress = startProgress;
        let step = 0;
        
        const progressInterval = setInterval(() => {
            step++;
            progress += increment;
            
            if (step >= totalSteps || progress >= endProgress) {
                progress = endProgress;
                clearInterval(progressInterval);
                
                // Update UI với giá trị cuối cùng
                progressBar.style.width = progress + '%';
                // progressText.textContent = Math.floor(progress) + '%';
                loadingMessage.textContent = currentMilestone.message;
                
                // Nếu đạt 100%, chuyển sang screen2
                if (progress >= 100) {
                    setTimeout(() => {
                        const screenLoading = document.getElementById('screen-loading');
                        const screen2 = document.getElementById('screen2');
                        
                        screenLoading.classList.remove('active');
                        screen2.classList.add('active');
                        
                        // Phát nhạc nền
                        if (bgMusic) {
                            bgMusic.volume = 1;
                            bgMusic.play().then(() => {
                                console.log('Music playing successfully');
                            }).catch(err => {
                                console.log('Music error:', err);
                            });
                        }
                        
                        // Bắt đầu hiệu ứng rơi
                        startFalling();
                        createBackgroundParticles();
                        createFloatingHearts();
                        createSparkles();
                    }, currentMilestone.pauseDuration);
                } else {
                    // Pause tại mốc rồi tiếp tục
                    setTimeout(() => {
                        currentMilestoneIndex++;
                        animateToNextMilestone();
                    }, currentMilestone.pauseDuration);
                }
                
                return;
            }
            
            // Update progress bar
            progressBar.style.width = progress + '%';
            // progressText.textContent = Math.floor(progress) + '%';
        }, interval);
    }
    
    // Bắt đầu từ mốc đầu tiên
    loadingMessage.textContent = milestones[0].message;
    animateToNextMilestone();
}

// Tạo particles trái tim bay ra khi click
function createHeartParticles(e) {
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💞'];
    const rect = e.target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'heart-particle';
        particle.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 200 + Math.random() * 150; // Tăng từ 100-200 lên 200-350
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1200);
    }
}

// Tạo hiệu ứng chữ và icon rơi
function startFalling() {
    const container = document.getElementById('falling-container');
    let columnIndex = 0; // Để phân bố đều các cột
    const columns = [10, 20, 30, 40, 50, 60, 70, 80, 90]; // Các vị trí cột cơ bản
    
    setInterval(() => {
        // Random giữa chữ, icon và hoa hồng
        const randomType = Math.random();
        const item = document.createElement('div');
        
        if (randomType < 0.4) {
            // Icon (40%)
            item.className = 'falling-item falling-icon';
            item.textContent = icons[Math.floor(Math.random() * icons.length)];
        } else if (randomType < 0.7) {
            // Chữ (30%)
            item.className = 'falling-item';
            item.textContent = messages[Math.floor(Math.random() * messages.length)];
        } else {
            // Cánh hoa hồng (30%)
            item.className = 'falling-item falling-petal';
            const petals = ['🌸', '🌺', '🌷', '🌼', '🌹'];
            item.textContent = petals[Math.floor(Math.random() * petals.length)];
        }
        
        // Phân bố đều theo cột với random offset nhỏ
        const baseColumn = columns[columnIndex % columns.length];
        const randomOffset = (Math.random() - 0.5) * 8; // Offset ±4% để tự nhiên hơn
        item.style.left = (baseColumn + randomOffset) + '%';
        columnIndex++;
        
        // Trộn thêm một số vị trí hoàn toàn ngẫu nhiên (20% trường hợp)
        if (Math.random() < 0.2) {
            item.style.left = (Math.random() * 90 + 5) + '%';
        }
        
        item.style.animationDuration = (Math.random() * 10 + 15) + 's';
        item.style.fontSize = (Math.random() * 6 + 12) + 'px';
        
        // Random màu sắc
        const colors = ['#ff69b4', '#ff1493', '#ff6eb4', '#ffc0cb', '#ffb6c1', '#ff91d0'];
        item.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(item);
        
        // Xóa item sau khi animation kết thúc
        setTimeout(() => {
            item.remove();
        }, parseFloat(item.style.animationDuration) * 1000);
    }, 300);
}

// Tạo particles nền cho screen 1
function createBackgroundParticles() {
    const screen1 = document.getElementById('screen1');
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 4 + 1;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            const animation = particle.animate([
                { transform: 'translate(0, 0)', opacity: 0 },
                { transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`, opacity: 1 },
                { transform: `translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                iterations: Infinity
            });
            
            screen1.appendChild(particle);
        }, i * 50);
    }
}

// Khởi tạo particles cho screen 1
window.addEventListener('load', () => {
    createBackgroundParticles();
});

// Thêm hiệu ứng hover cho trái tim
const mainHeart = document.getElementById('mainHeart');
mainHeart.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.2)';
});

mainHeart.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// Tạo trái tim lơ lửng bay chậm ở background
function createFloatingHearts() {
    const screen2 = document.getElementById('screen2');
    const heartShapes = ['💕', '💖', '💗', '💓', '💝'];
    let floatColumnIndex = 0;
    const floatPositions = [8, 18, 28, 38, 48, 58, 68, 78, 88]; // Các vị trí phân bố
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartShapes[Math.floor(Math.random() * heartShapes.length)];
        
        // Random size và vị trí phân bố đều
        const size = Math.random() * 20 + 20;
        heart.style.fontSize = size + 'px';
        
        // Phân bố đều với random offset
        const basePos = floatPositions[floatColumnIndex % floatPositions.length];
        const offset = (Math.random() - 0.5) * 10; // ±5% offset
        heart.style.left = (basePos + offset) + '%';
        floatColumnIndex++;
        
        heart.style.top = '-50px';
        
        // Random duration
        const duration = Math.random() * 10 + 20;
        heart.style.animationDuration = duration + 's';
        
        // Random opacity
        heart.style.opacity = Math.random() * 0.3 + 0.2;
        
        screen2.appendChild(heart);
        
        // Xóa sau khi animation xong
        setTimeout(() => heart.remove(), duration * 1000);
    }, 2000);
}

// Tạo sparkles/stars lấp lánh
function createSparkles() {
    const canvas = document.getElementById('sparkles-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const sparkles = [];
    
    // Tạo sparkles
    for (let i = 0; i < 50; i++) {
        sparkles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random()
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        sparkles.forEach(sparkle => {
            // Vẽ sparkle
            ctx.beginPath();
            ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${sparkle.opacity})`;
            ctx.fill();
            
            // Vẽ thêm glow
            const gradient = ctx.createRadialGradient(
                sparkle.x, sparkle.y, 0,
                sparkle.x, sparkle.y, sparkle.size * 3
            );
            gradient.addColorStop(0, `rgba(255, 200, 220, ${sparkle.opacity * 0.5})`);
            gradient.addColorStop(1, 'rgba(255, 200, 220, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(
                sparkle.x - sparkle.size * 3,
                sparkle.y - sparkle.size * 3,
                sparkle.size * 6,
                sparkle.size * 6
            );
            
            // Di chuyển sparkle
            sparkle.x += sparkle.speedX;
            sparkle.y += sparkle.speedY;
            sparkle.opacity += (Math.random() - 0.5) * 0.02;
            
            // Giữ opacity trong khoảng 0-1
            sparkle.opacity = Math.max(0, Math.min(1, sparkle.opacity));
            
            // Reset vị trí nếu ra khỏi canvas
            if (sparkle.x < 0 || sparkle.x > canvas.width) {
                sparkle.x = Math.random() * canvas.width;
            }
            if (sparkle.y < 0 || sparkle.y > canvas.height) {
                sparkle.y = Math.random() * canvas.height;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize canvas khi window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
