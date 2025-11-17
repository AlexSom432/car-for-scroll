 let lastScrollTop = 0;
        const carWrapper = document.getElementById('carWrapper');
        const frontWheel = document.getElementById('frontWheel');
        const backWheel = document.getElementById('backWheel');
        
       
        const getMaxPosition = () => window.innerWidth - carWrapper.offsetWidth - 20;
        
      
        let carPosition = 0;
        carWrapper.style.left = `${carPosition}px`;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollDirection = scrollTop > lastScrollTop ? 'down' : 'up';

       
                if (scrollDirection === 'down') {
                carWrapper.style.transform = `rotate(${Math.min(carPosition/50, -2)}deg)`;
                } else {
                carWrapper.style.transform = `rotate(${Math.max(-carPosition/50, 2)}deg)`;
                }
            
           
            if (scrollDirection === 'down') {
               
                carPosition = Math.min(carPosition + 10, getMaxPosition());
                rotateWheels(true); 
            } else {
                
                carPosition = Math.max(carPosition - 10, 0);
                rotateWheels(false); 
            }
            
          
            carWrapper.style.left = `${carPosition}px`;
            
            lastScrollTop = scrollTop;
        });
        
        function rotateWheels(forward) {
            const direction = forward ? 1 : -1;
            const wheels = [frontWheel, backWheel];
            
            wheels.forEach(wheel => {
                const currentRotation = parseInt(wheel.dataset.rotation) || 0;
                const newRotation = currentRotation + 30 * direction;
                
                wheel.style.transform = `rotate(${newRotation}deg)`;
                wheel.dataset.rotation = newRotation;
            });
        }
        
        
        window.addEventListener('resize', () => {
            carPosition = Math.min(carPosition, getMaxPosition());
            carWrapper.style.left = `${carPosition}px`;
        });
        
      
        window.addEventListener('load', () => {
            carWrapper.style.left = `${carPosition}px`;
        });