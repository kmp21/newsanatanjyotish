// File: js/image-optimizer.js
document.addEventListener("DOMContentLoaded", function() {
    // Function to optimize all images on page
    function optimizeImages() {
      // Puja card images
      document.querySelectorAll('.puja-card img').forEach(img => {
        // Add loading="lazy" for better performance
        img.loading = 'lazy';
        
        // Add alt text if missing
        if (!img.alt) {
          const pujaName = img.closest('.puja-card')?.querySelector('h2')?.textContent || 'Puja Image';
          img.alt = pujaName;
        }
        
        // Add error handling
        img.onerror = function() {
          this.src = '../images/placeholder-puja.jpg';
          this.alt = 'Image not available';
          this.style.opacity = '0.7';
        };
      });
      
      // Puja detail image
      const pujaDetailImg = document.getElementById('puja-image');
      if (pujaDetailImg) {
        pujaDetailImg.loading = 'eager'; // Load immediately since it's main image
        pujaDetailImg.onerror = function() {
          this.src = '../images/default-puja.jpg';
          this.style.height = '300px';
          this.style.objectFit = 'contain';
          this.style.background = '#f5f5f5';
        };
      }
    }
    
    // Function to apply custom image sizes
    function applyImageSizes() {
      // Check if imageSize property exists in PUJAS data
      if (typeof PUJAS !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const pujaKey = urlParams.get('puja');
        
        if (pujaKey && PUJAS[pujaKey]) {
          const puja = PUJAS[pujaKey];
          const imgElement = document.getElementById('puja-image');
          
          if (imgElement && puja.imageSize) {
            // Apply size class
            imgElement.classList.add(`img-${puja.imageSize}`);
            
            // Apply fit style
            if (puja.imageFit) {
              imgElement.style.objectFit = puja.imageFit;
            }
          }
        }
      }
    }
    
    // Run optimizations
    optimizeImages();
    applyImageSizes();
    
    // Responsive image handling
    window.addEventListener('resize', function() {
      const screenWidth = window.innerWidth;
      const images = document.querySelectorAll('.puja-card img, #puja-image');
      
      images.forEach(img => {
        if (screenWidth < 480) {
          img.style.height = '150px';
        } else if (screenWidth < 768) {
          img.style.height = '180px';
        } else {
          // Reset to default
          if (img.id === 'puja-image') {
            img.style.height = '350px';
          } else {
            img.style.height = '220px';
          }
        }
      });
    });
  });