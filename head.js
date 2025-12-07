// Create floating particles
        const particlesContainer = document.getElementById('particles');
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            const size = Math.random() * 5 + 2;
            const left = Math.random() * 100;
            const animationDuration = Math.random() * 20 + 10;
            const animationDelay = Math.random() * 20;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}vw`;
            particle.style.animationDuration = `${animationDuration}s`;
            particle.style.animationDelay = `-${animationDelay}s`;
            
            particlesContainer.appendChild(particle);
        }

        // Add hover effect to rows
        const rows = document.querySelectorAll('.row');
        rows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                rows.forEach(r => {
                    if (r !== row) {
                        r.style.opacity = '0.7';
                    }
                });
            });
            
            row.addEventListener('mouseleave', () => {
                rows.forEach(r => {
                    r.style.opacity = '1';
                });
            });
        });