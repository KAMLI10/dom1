// Function to update total price
function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll('.card'); // Refresh cards dynamically

  cards.forEach(card => {
    const quantityEl = card.querySelector('.quantity');
    const priceEl = card.querySelector('.unit-price');
    const quantity = parseInt(quantityEl.textContent);
    const price = parseFloat(priceEl.textContent.replace(' $', ''));
    total += quantity * price;
  });

  document.querySelector('.total').textContent = total + ' $';
}

// Handle all card events
function setupCards() {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const plusBtn = card.querySelector('.fa-plus-circle');
    const minusBtn = card.querySelector('.fa-minus-circle');
    const quantityEl = card.querySelector('.quantity');
    const deleteBtn = card.querySelector('.fa-trash-alt');
    const likeBtn = card.querySelector('.fa-heart');

    // Increase quantity
    plusBtn.addEventListener('click', () => {
      quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
      updateTotal();
    });

    // Decrease quantity (minimum 0)
    minusBtn.addEventListener('click', () => {
      if (parseInt(quantityEl.textContent) > 0) {
        quantityEl.textContent = parseInt(quantityEl.textContent) - 1;
        updateTotal();
      }
    });

    // Delete product
    deleteBtn.addEventListener('click', () => {
      card.remove(); // remove card
      updateTotal(); // recalculate total
    });

    // Like toggle
    likeBtn.addEventListener('click', () => {
      likeBtn.classList.toggle('liked');
      likeBtn.style.color = likeBtn.classList.contains('liked') ? 'red' : 'black';
    });
  });
}

// Initialize
setupCards();
updateTotal();
