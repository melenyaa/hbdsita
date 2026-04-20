
        // Membuat efek sparkle
        function createSparkle() {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(sparkle);
           
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }
       
        // Generate sparkle setiap 200ms
        setInterval(createSparkle, 200);
