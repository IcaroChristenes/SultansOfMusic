const productsContainer = document.querySelector("#products");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const pagesContainer = document.querySelector(".pages");

let currentPage = 0;
const productsPerPage = 4;
let filteredProducts = productsData;

const getTotalPages = () => {
  return Math.ceil(filteredProducts.length / productsPerPage);
};

const renderProducts = () => {
  const start = currentPage * productsPerPage;
  const end = start + productsPerPage;
  const visibleProducts = filteredProducts.slice(start, end)

  productsContainer.innerHTML = "";

  visibleProducts.forEach((product) => {
    productsContainer.innerHTML += `
      <a href="product.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.title}">

        <div class="product-info">
          <h4>${product.title}</h4>
          <p>${product.genre}</p>
          <span>${product.year}</span>
          <small>${product.stock}</small>
          <strong>R$${product.price}</strong>
        </div>
      </a>
    `;
  });
};

const renderPagination = () => {
  pagesContainer.innerHTML = "";

  const totalPages = getTotalPages();

  for (let index = 0; index < totalPages; index++) {
    pagesContainer.innerHTML += `
      <a href="" class="link">${index + 1}</a>
    `;
  }
};

const updatePagination = () => {
  const numbers = document.querySelectorAll(".link");
  const totalPages = getTotalPages();

  numbers.forEach((number, index) => {
    number.classList.toggle("active-page", index === currentPage);
  });

  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage >= totalPages - 1;
};

const showPage = () => {
  renderProducts();
  updatePagination();
};

const addPaginationEvents = () => {
  const numbers = document.querySelectorAll(".link");

  numbers.forEach((number, index) => {
    number.addEventListener("click", (e) => {
      e.preventDefault();
      currentPage = index;
      showPage();
    });
  });
};

nextBtn.addEventListener("click", () => {
  const totalPages = getTotalPages();
  if (currentPage < totalPages - 1) {
    currentPage++;
    showPage();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    showPage();
  }
});

const filtersContainer = document.querySelector(".sidebar");

filtersContainer.addEventListener("change", () => {
  filteredProducts = filterProducts(productsData, getSelectedFilters(filtersContainer));
  currentPage = 0;

  updateCheckedLabels(filtersContainer);
  renderPagination();
  addPaginationEvents();
  showPage();
});

filteredProducts = filterProducts(productsData, getSelectedFilters(filtersContainer));
updateCheckedLabels(filtersContainer);
renderPagination();
addPaginationEvents();
showPage();