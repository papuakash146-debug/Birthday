// DOM Elements
        const candles = document.querySelectorAll('.candle');
        const flames = document.querySelectorAll('.flame');
        const blowAllBtn = document.getElementById('blowAllBtn');
        const resetBtn = document.getElementById('resetBtn');
        const confettiBtn = document.getElementById('confettiBtn');
        const birthdayMessage = document.getElementById('birthdayMessage');
        const musicToggle = document.getElementById('musicToggle');
        const birthdayMusic = document.getElementById('birthdayMusic');
        const musicIcon = musicToggle.querySelector('i');

        // Music state
        let musicPlaying = false;

        // Birthday messages array (mom-specific)
        const messages = [
            "Mom, you deserve the most magical birthday!",
            "Thank you for being the best mom in the world!",
            "Your love makes every day brighter!",
            "Wishing you endless joy and happiness, Mom!",
            "May all your birthday wishes come true!",
            "You're not just my mom, you're my hero!",
            "Today is all about celebrating YOU, Mom!"
        ];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            createFloatingHearts();
            createFloatingFlowers();
            createConfetti();
            animateFrostingDrips();
            
            // Set up candle click events
            candles.forEach((candle, index) => {
                candle.addEventListener('click', () => blowCandle(index));
            });
            
            // Set up button events
            blowAllBtn.addEventListener('click', blowAllCandles);
            resetBtn.addEventListener('click', relightCandles);
            confettiBtn.addEventListener('click', () => {
                createConfetti();
                createFloatingHearts();
                createFloatingFlowers();
            });
            
            // Set up music toggle
            musicToggle.addEventListener('click', toggleMusic);
            
            // Change message every 5 seconds
            setInterval(changeMessage, 5000);
            
            // Auto-start subtle animations
            startAmbientAnimations();
        });

        // Function to blow out a single candle
        function blowCandle(index) {
            const flame = flames[index];
            if (flame.style.opacity !== '0') {
                // Add blow animation
                flame.style.animation = 'none';
                flame.style.transition = 'all 0.5s ease';
                flame.style.opacity = '0';
                flame.style.transform = 'scale(0)';
                
                // Add smoke effect
                createSmoke(flame);
                
                // Play blow sound
                playBlowSound();
                
                // Change message if all candles are blown
                setTimeout(checkAllCandles, 500);
            }
        }

        // Function to blow all candles
        function blowAllCandles() {
            flames.forEach((flame, index) => {
                setTimeout(() => {
                    flame.style.animation = 'none';
                    flame.style.transition = 'all 0.5s ease';
                    flame.style.opacity = '0';
                    flame.style.transform = 'scale(0)';
                    createSmoke(flame);
                }, index * 200);
            });
            
            // Play blow sound
            playBlowSound();
            
            // After all candles are blown
            setTimeout(() => {
                birthdayMessage.textContent = "Make a wish, Mom! 🎂✨";
                createConfetti();
                createFloatingHearts();
            }, flames.length * 200 + 500);
        }

        // Function to relight all candles
        function relightCandles() {
            flames.forEach(flame => {
                flame.style.animation = 'flicker 0.4s infinite alternate';
                flame.style.opacity = '1';
                flame.style.transform = 'scale(1)';
            });
            
            birthdayMessage.textContent = "Happy Birthday, Mom! 🎉";
            createConfetti();
        }

        // Check if all candles are blown
        function checkAllCandles() {
            const allBlown = Array.from(flames).every(flame => flame.style.opacity === '0');
            if (allBlown) {
                birthdayMessage.textContent = "Make a wish, Mom! 🎂✨";
                createConfetti();
            }
        }

        // Create smoke effect when candle is blown
        function createSmoke(flame) {
            const smoke = document.createElement('div');
            smoke.style.position = 'absolute';
            smoke.style.width = '25px';
            smoke.style.height = '25px';
            smoke.style.background = 'radial-gradient(circle, rgba(240,240,240,0.9) 0%, rgba(200,200,200,0) 70%)';
            smoke.style.borderRadius = '50%';
            smoke.style.top = '-25px';
            smoke.style.left = '-5px';
            smoke.style.zIndex = '11';
            smoke.style.opacity = '0.9';
            smoke.style.filter = 'blur(2px)';
            
            flame.parentElement.appendChild(smoke);
            
            // Animate smoke
            let opacity = 0.9;
            let size = 25;
            let posY = -25;
            
            const smokeAnimation = setInterval(() => {
                opacity -= 0.04;
                size += 3;
                posY -= 3;
                
                smoke.style.opacity = opacity;
                smoke.style.width = `${size}px`;
                smoke.style.height = `${size}px`;
                smoke.style.top = `${posY}px`;
                
                if (opacity <= 0) {
                    clearInterval(smokeAnimation);
                    smoke.remove();
                }
            }, 50);
        }

        // Play blow sound
        function playBlowSound() {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        }

        // Create floating hearts
        function createFloatingHearts() {
            const colors = ['#ff66b2', '#36d1dc', '#ff8e53', '#9c27b0', '#ffcc00'];
            
            for (let i = 0; i < 10; i++) {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerHTML = '❤';
                heart.style.left = `${Math.random() * 100}vw`;
                heart.style.fontSize = `${Math.random() * 25 + 20}px`;
                heart.style.color = colors[Math.floor(Math.random() * colors.length)];
                
                document.body.appendChild(heart);
                
                // Animate heart
                animateHeart(heart);
            }
        }

        // Create floating flowers
        function createFloatingFlowers() {
            const flowers = ['🌸', '🌺', '🌼', '🌷', '💮'];
            
            for (let i = 0; i < 8; i++) {
                const flower = document.createElement('div');
                flower.classList.add('flower');
                flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
                flower.style.left = `${Math.random() * 100}vw`;
                flower.style.fontSize = `${Math.random() * 25 + 20}px`;
                
                document.body.appendChild(flower);
                
                // Animate flower
                animateFlower(flower);
            }
        }

        // Animate a single heart
        function animateHeart(heart) {
            const duration = Math.random() * 12 + 10;
            const startX = Math.random() * 100;
            const endX = startX + Math.random() * 30 - 15;
            
            heart.style.opacity = '0.9';
            heart.style.transform = `translate(${startX}vw, 0)`;
            
            // Animation
            let startTime = null;
            
            function floatHeart(timestamp) {
                if (!startTime) startTime = timestamp;
                const progress = (timestamp - startTime) / (duration * 1000);
                
                if (progress < 1) {
                    const x = startX + (endX - startX) * progress;
                    const y = progress * 100;
                    const opacity = 0.9 * (1 - progress);
                    const scale = 1 - progress * 0.5;
                    const rotation = progress * 360;
                    
                    heart.style.transform = `translate(${x}vw, -${y}vh) scale(${scale}) rotate(${rotation}deg)`;
                    heart.style.opacity = opacity;
                    
                    requestAnimationFrame(floatHeart);
                } else {
                    // Reset and restart animation
                    heart.style.opacity = '0';
                    setTimeout(() => {
                        heart.style.left = `${Math.random() * 100}vw`;
                        animateHeart(heart);
                    }, 1000);
                }
            }
            
            requestAnimationFrame(floatHeart);
        }

        // Animate a single flower
        function animateFlower(flower) {
            const duration = Math.random() * 15 + 12;
            const startX = Math.random() * 100;
            const endX = startX + Math.random() * 40 - 20;
            
            flower.style.opacity = '0.8';
            flower.style.transform = `translate(${startX}vw, 0)`;
            
            // Animation
            let startTime = null;
            
            function floatFlower(timestamp) {
                if (!startTime) startTime = timestamp;
                const progress = (timestamp - startTime) / (duration * 1000);
                
                if (progress < 1) {
                    const x = startX + (endX - startX) * progress;
                    const y = progress * 100;
                    const opacity = 0.8 * (1 - progress);
                    const scale = 1 - progress * 0.5;
                    const rotation = progress * 180;
                    
                    flower.style.transform = `translate(${x}vw, -${y}vh) scale(${scale}) rotate(${rotation}deg)`;
                    flower.style.opacity = opacity;
                    
                    requestAnimationFrame(floatFlower);
                } else {
                    // Reset and restart animation
                    flower.style.opacity = '0';
                    setTimeout(() => {
                        flower.style.left = `${Math.random() * 100}vw`;
                        animateFlower(flower);
                    }, 1000);
                }
            }
            
            requestAnimationFrame(floatFlower);
        }

        // Create confetti
        function createConfetti() {
            const colors = ['#ff66b2', '#36d1dc', '#ff8e53', '#5b86e5', '#ffcc00', '#9c27b0', '#4caf50'];
            const shapes = ['circle', 'square'];
            
            for (let i = 0; i < 80; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                // Random position at top
                confetti.style.left = `${Math.random() * 100}vw`;
                confetti.style.top = '-30px';
                
                // Random color and shape
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                // Random shape
                if (Math.random() > 0.5) {
                    confetti.style.borderRadius = '50%';
                } else {
                    confetti.style.borderRadius = '0';
                }
                
                // Random size
                const size = Math.random() * 15 + 10;
                confetti.style.width = `${size}px`;
                confetti.style.height = `${size}px`;
                
                document.body.appendChild(confetti);
                
                // Animate confetti
                animateConfetti(confetti);
            }
        }

        // Animate a single confetti piece
        function animateConfetti(confetti) {
            const duration = Math.random() * 4 + 2;
            const startX = parseFloat(confetti.style.left);
            const endX = startX + Math.random() * 150 - 75;
            
            // Animation
            let startTime = null;
            
            function fallConfetti(timestamp) {
                if (!startTime) startTime = timestamp;
                const progress = (timestamp - startTime) / (duration * 1000);
                
                if (progress < 1) {
                    const x = startX + (endX - startX) * progress;
                    const y = progress * 120;
                    const rotation = progress * 1080;
                    const opacity = 1 - progress * 0.8;
                    const scale = 1 - progress * 0.3;
                    
                    confetti.style.transform = `translate(${x}vw, ${y}vh) rotate(${rotation}deg) scale(${scale})`;
                    confetti.style.opacity = opacity;
                    
                    requestAnimationFrame(fallConfetti);
                } else {
                    confetti.remove();
                }
            }
            
            requestAnimationFrame(fallConfetti);
        }

        // Animate frosting drips
        function animateFrostingDrips() {
            const drips = document.querySelectorAll('.frosting-drip');

            // Wait until cake layers are visible
            setTimeout(() => {
                drips.forEach((drip, index) => {
                    drip.style.transform = 'translateY(-25px)';
                    drip.style.opacity = '0';

                    setTimeout(() => {
                        drip.style.transition = 'all 1.2s ease';
                        drip.style.transform = 'translateY(0)';
                        drip.style.opacity = '1';
                    }, index * 200 + 700);

                    // Continuous subtle animation
                    setInterval(() => {
                        drip.style.transform = `translateY(${Math.random() * 4 - 2}px)`;
                    }, 1800 + index * 250);
                });
            }, 800);
        }

        // Change birthday message
        function changeMessage() {
            const currentMessage = birthdayMessage.textContent;
            let newMessage;
            
            // Get a different message
            do {
                newMessage = messages[Math.floor(Math.random() * messages.length)];
            } while (newMessage === currentMessage && messages.length > 1);
            
            // Fade out and in
            birthdayMessage.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            birthdayMessage.style.opacity = '0';
            birthdayMessage.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                birthdayMessage.textContent = newMessage;
                birthdayMessage.style.opacity = '1';
                birthdayMessage.style.transform = 'translateY(0)';
            }, 700);
        }

        // Toggle background music
        function toggleMusic() {
            if (musicPlaying) {
                birthdayMusic.pause();
                musicIcon.className = 'fas fa-play';
                musicPlaying = false;
            } else {
                birthdayMusic.play().catch(e => {
                    console.log("Autoplay prevented. User interaction required.");
                    // If autoplay is prevented, show alert
                    alert("Click the music button again to play birthday music for Mom!");
                });
                musicIcon.className = 'fas fa-pause';
                musicPlaying = true;
            }
            musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    birthdayMusic.pause();
    musicPlaying = false;
  } else {
    birthdayMusic.play();
    musicPlaying = true;
  }
});
        }

        // Start ambient animations
        function startAmbientAnimations() {
            // Animate cake sprinkles
            const sprinkles = document.querySelectorAll('.sprinkle');
            sprinkles.forEach((sprinkle, index) => {
                setInterval(() => {
                    sprinkle.style.transform = `translateY(${Math.random() * 5 - 2.5}px)`;
                }, 1000 + index * 300);
            });
            
            // Create occasional floating elements
            setInterval(() => {
                if (Math.random() > 0.7) {
                    createFloatingHearts();
                }
            }, 5000);
            
            setInterval(() => {
                if (Math.random() > 0.8) {
                    createFloatingFlowers();
                }
            }, 7000);
        }

// Animate frosting drips (optional for cake effect)
function animateFrostingDrips() {
    const drips = document.querySelectorAll('.frosting-drip');
    setTimeout(() => {
        drips.forEach((drip, index) => {
            drip.style.transform = 'translateY(-25px)';
            drip.style.opacity = '0';
            setTimeout(() => {
                drip.style.transition = 'all 1.2s ease';
                drip.style.transform = 'translateY(0)';
                drip.style.opacity = '1';
            }, index * 200 + 700);
        });
    }, 800);
}

// Start cake fall-down animation on page load
document.addEventListener('DOMContentLoaded', function() {
    animateFrostingDrips(); // optional
});