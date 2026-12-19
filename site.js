const filters = document.querySelector('#filters');
const products = [...document.querySelectorAll('.card')];
const count = document.querySelector('#count');
function filterProducts(category) {
  for (const product of products) {
    product.hidden = category !== 'All' && product.dataset.category !== category;
  }
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  count.textContent = products.filter(product => !product.hidden).length + ' products';
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filterProducts(button.textContent);
});
filterProducts('All');
filters.hidden = false;

// A catalogue image may be unavailable when the image host is offline.
for (const image of document.querySelectorAll('.offer-photo img[data-fallback]')) {
  function showFallback() {
    image.src = image.dataset.fallback;
  }
  image.addEventListener('error', showFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) showFallback();
}
