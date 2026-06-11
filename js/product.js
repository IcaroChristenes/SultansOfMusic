const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = productsData.find((item) => item.id === productId) || productsData[0];

if (product) {
  document.title = `${product.title} | Sultans of Music`;

  document.querySelector(".details h1").textContent = product.title;
  document.querySelector(".details h3").textContent = product.artist;
  document.querySelector(".price").textContent = product.price;
  document.querySelector(".sku").textContent = product.sku;
  document.querySelector(".description").textContent = product.description;
  document.querySelector(".stock").textContent = `Em estoque - ${product.stock}`;

  document.querySelector(".main-image img").src = product.image;
  document.querySelector(".main-image img").alt = product.title;

  document.querySelectorAll(".thumb img").forEach((thumb) => {
    thumb.src = product.image;
    thumb.alt = product.title;
  });
}
