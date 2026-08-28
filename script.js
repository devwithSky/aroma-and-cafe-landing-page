

const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Cambiar estado activo en botones
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.getAttribute('data-category');

    // Filtrar tarjetas
    menuCards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});



  // Seleccionamos la barra de búsqueda y las tarjetas de productos
  const searchInput = document.querySelector('input[type="text"]') || document.querySelector('.search-bar') || document.querySelector('input');
  const productCards = document.querySelectorAll('.card, .product-card, [class*="card"]'); 

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase().trim();

      productCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
          card.style.display = ''; // Muestra el producto
        } else {
          card.style.display = 'none'; // Oculta si no coincide
        }
      });
    });
  }