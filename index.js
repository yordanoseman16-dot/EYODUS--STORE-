let count = 0;

function addToCart(productName) {
  count++;
  document.getElementById('cart-count').innerText = count;
  alert(productName + ' was added to your cart!');
}
