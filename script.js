// 元旦庆祝网页交互功能
class NewYearCelebration {
    constructor() {
        this.initializeElements();
        this.startCountdown();
        this.setupEventListeners();
        this.createBackgroundEffects();
    }

    initializeElements() {
        this.countdownElement = document.getElementById('countdown');
        this.daysElement = document.getElementById('days');
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.celebrateBtn = document.getElementById('celebrateBtn');
        this.fireworksElement = document.getElementById('fireworks');
    }

    startCountdown() {
        // 设置2026年元旦时间（2026年1月1日 00:00:00）
        const newYear2026 = new Date('2026-01-01T00:00:00').getTime();
        
        const updateCountdown = () => {
            const now = new Date().getTime();
            const timePassed = now - newYear2026;
            
            if (timePassed > 0) {
                // 2026年已经开始，显示已经过去的时间
                const days = Math.floor(timePassed / (1000 * 60 * 60 * 24));
                const hours = Math.floor((timePassed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((timePassed % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((timePassed % (1000 * 60)) / 1000);

                this.updateDisplay(days, hours, minutes, seconds);
                this.animateNumbers(days, hours, minutes, seconds);
            }
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    updateDisplay(days, hours, minutes, seconds) {
        this.daysElement.textContent = this.formatNumber(days);
        this.hoursElement.textContent = this.formatNumber(hours);
        this.minutesElement.textContent = this.formatNumber(minutes);
        this.secondsElement.textContent = this.formatNumber(seconds);
    }

    formatNumber(num) {
        return num < 10 ? '0' + num : num.toString();
    }

    animateNumbers(days, hours, minutes, seconds) {
        const numbers = [this.daysElement, this.hoursElement, this.minutesElement, this.secondsElement];
        
        numbers.forEach((element, index) => {
            if (element.classList.contains('animating')) return;
            
            element.classList.add('animating');
            element.style.transform = 'scale(1.2)';
            element.style.color = '#ffd166';
            
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.color = '#ff6b6b';
                element.classList.remove('animating');
            }, 300);
        });
    }

    setupEventListeners() {
        this.celebrateBtn.addEventListener('click', () => {
            this.triggerCelebration();
        });

        // 添加键盘支持
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                this.triggerCelebration();
            }
        });

        // 添加触摸支持
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                this.createTouchEffect(e.touches[0].clientX, e.touches[0].clientY);
            }
        });
    }

    triggerCelebration() {
        // 按钮动画
        this.celebrateBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.celebrateBtn.style.transform = 'scale(1)';
        }, 150);

        // 播放庆祝音效（如果浏览器支持）
        this.playCelebrationSound();

        // 创建大型烟花效果
        this.createFireworks(5);

        // 添加页面震动效果
        this.shakePage();

        // 创建飘落的彩带
        this.createFallingConfetti(50);

        // 显示庆祝消息
        this.showCelebrationMessage();

        // 改变背景颜色
        this.animateBackground();
    }

    createFireworks(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                this.createSingleFirework();
            }, i * 300);
        }
    }

    createSingleFirework() {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        // 随机位置
        const x = Math.random() * 80 + 10; // 10% - 90%
        const y = Math.random() * 50 + 25; // 25% - 75%
        
        firework.style.left = x + '%';
        firework.style.top = y + '%';
        
        // 随机颜色
        const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#ef476f'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        firework.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        
        this.fireworksElement.appendChild(firework);
        
        // 动画效果
        firework.animate([
            { transform: 'scale(0)', opacity: 1 },
            { transform: 'scale(1.5)', opacity: 0.8 },
            { transform: 'scale(3)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        // 创建爆炸粒子
        this.createExplosionParticles(x, y, color);
        
        // 移除元素
        setTimeout(() => {
            firework.remove();
        }, 1000);
    }

    createExplosionParticles(x, y, color) {
        const particleCount = 12;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            particle.style.left = x + '%';
            particle.style.top = y + '%';
            particle.style.background = color;
            
            // 随机方向
            const angle = (i / particleCount) * Math.PI * 2;
            const distance = 50 + Math.random() * 50;
            const targetX = x + Math.cos(angle) * distance;
            const targetY = y + Math.sin(angle) * distance;
            
            this.fireworksElement.appendChild(particle);
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${targetX - x}%, ${targetY - y}%) scale(0)`, 
                    opacity: 0 
                }
            ], {
                duration: 800 + Math.random() * 400,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                particle.remove();
            }, 1200);
        }
    }

    shakePage() {
        document.body.style.transform = 'translateX(5px)';
        
        setTimeout(() => {
            document.body.style.transform = 'translateX(-5px)';
        }, 50);
        
        setTimeout(() => {
            document.body.style.transform = 'translateX(0)';
        }, 100);
    }

    createFallingConfetti(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                this.createConfettiPiece();
            }, i * 50);
        }
    }

    createConfettiPiece() {
        const confetti = document.createElement('div');
        confetti.className = 'falling-confetti';
        
        // 随机属性
        const size = 5 + Math.random() * 10;
        const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#ef476f'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.background = color;
        confetti.style.left = left + '%';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        document.body.appendChild(confetti);
        
        // 动画
        confetti.animate([
            { 
                transform: 'translateY(-20px) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translateY(${window.innerHeight}px) rotate(${360 + Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.4, 0, 0.6, 1)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }

    showCelebrationMessage() {
        const messages = [
            '🎉 2026年快乐！ 🎉',
            '✨ 新年新气象！ ✨',
            '🌟 心想事成！ 🌟',
            '🎊 万事如意！ 🎊',
            '❤️ 健康快乐！ ❤️'
        ];
        
        const message = messages[Math.floor(Math.random() * messages.length)];
        
        const messageElement = document.createElement('div');
        messageElement.className = 'celebration-message';
        messageElement.textContent = message;
        messageElement.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2.5rem;
            font-weight: bold;
            color: #ffd166;
            text-shadow: 2px 2px 0 #ff6b6b;
            z-index: 1000;
            pointer-events: none;
            opacity: 0;
        `;
        
        document.body.appendChild(messageElement);
        
        // 动画效果
        messageElement.animate([
            { opacity: 0, transform: 'translate(-50%, -50%) scale(0.5)' },
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1.2)' },
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -50%) scale(1.5)' }
        ], {
            duration: 2000,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            messageElement.remove();
        }, 2000);
    }

    animateBackground() {
        const originalGradient = document.body.style.background;
        
        document.body.style.background = 'linear-gradient(135deg, #ff6b6b, #ffd166, #06d6a0)';
        
        setTimeout(() => {
            document.body.style.background = originalGradient;
        }, 1000);
    }

    playCelebrationSound() {
        // 创建简单的音效使用Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1760, audioContext.currentTime + 0.5);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            // 浏览器不支持Web Audio API，静默失败
        }
    }

    createTouchEffect(x, y) {
        const touchEffect = document.createElement('div');
        touchEffect.className = 'touch-effect';
        
        touchEffect.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(touchEffect);
        
        touchEffect.animate([
            { width: '0px', height: '0px', opacity: 1 },
            { width: '100px', height: '100px', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            touchEffect.remove();
        }, 600);
    }

    createBackgroundEffects() {
        // 添加一些随机的背景闪烁效果
        setInterval(() => {
            if (Math.random() > 0.7) {
                this.createBackgroundSparkle();
            }
        }, 2000);
    }

    createBackgroundSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'background-sparkle';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}%;
            top: ${y}%;
            width: 3px;
            height: 3px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            opacity: 0;
        `;
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { opacity: 0, transform: 'scale(0)' },
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0)' }
        ], {
            duration: 1000,
            easing: 'ease-in-out'
        });
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

// 添加额外的CSS样式
const additionalStyles = `
    .firework {
        position: absolute;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 10;
    }
    
    .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9;
    }
    
    .falling-confetti {
        position: fixed;
        pointer-events: none;
        z-index: 8;
    }
    
    .celebration-message {
        font-family: 'Ma Shan Zheng', cursive !important;
    }
    
    .touch-effect {
        position: fixed;
        pointer-events: none;
        z-index: 1000;
    }
    
    .background-sparkle {
        position: fixed;
        pointer-events: none;
        z-index: 1;
    }
    
    .time-unit .number.animating {
        transition: all 0.3s ease;
    }
`;

// 注入额外样式
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new NewYearCelebration();
    
    // 添加加载完成后的初始动画
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// 添加一些控制台祝福
console.log('%c🎉 2026年元旦快乐！ 🎉', 
    'font-size: 24px; font-weight: bold; color: #ff6b6b; text-shadow: 2px 2px 0 #ffd166;');
console.log('%c✨ 愿新的一年带给你无限的可能性和快乐！ ✨', 
    'font-size: 16px; color: #06d6a0;');