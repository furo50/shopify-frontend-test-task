// Product Test Task - Image Gallery Functionality

document.addEventListener('DOMContentLoaded', function() {
  
  // Get all thumbnails
  const thumbnails = document.querySelectorAll('.product-test-task .thumbnail');
  const mainImage = document.getElementById('main-image');
  
  if (!mainImage || thumbnails.length === 0) return;
  
  // Get product images data
  const productImages = [];
  thumbnails.forEach(thumb => {
    const img = thumb.querySelector('img');
    if (img) {
      // Get the original image URL (replace with larger size)
      const largeSrc = img.src.replace('_100x100', '_600x600');
      productImages.push(largeSrc);
    }
  });
  
  // Thumbnail click handler
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', function() {
      // Remove active class from all thumbnails
      thumbnails.forEach(t => t.classList.remove('active'));
      
      // Add active class to clicked thumbnail
      this.classList.add('active');
      
      // Change main image
      if (productImages[index]) {
        mainImage.src = productImages[index];
      }
    });
  });
  
  // Add to Cart functionality
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
      // Get product ID from page
      const productId = window.location.pathname.split('/').pop();
      
      // Simple add to cart (you can expand this)
      const formData = {
        items: [{
          id: productId,
          quantity: 1
        }]
      };
      
      fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      .then(response => response.json())
      .then(data => {
        // Show success message
        addToCartBtn.textContent = '✓ Hinzugefügt!';
        addToCartBtn.style.backgroundColor = '#00c853';
        
        // Reset button after 2 seconds
        setTimeout(() => {
          addToCartBtn.textContent = 'In den Einkaufswagen';
          addToCartBtn.style.backgroundColor = '#0066FF';
        }, 2000);
      })
      .catch(error => {
        console.error('Error:', error);
        alert('Fehler beim Hinzufügen zum Warenkorb');
      });
    });
  }
  
});