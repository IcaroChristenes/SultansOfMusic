const getProductDecade = (product) => {
  const year = Number(product.year);

  if (Number.isNaN(year)) {
    return "";
  }

  return String(Math.floor(year / 10) * 10);
};

const getSelectedFilters = (container) => {
  const selectedFilters = {};
  const checkedInputs = container.querySelectorAll("[data-filter]:checked");

  checkedInputs.forEach((input) => {
    const filterName = input.dataset.filter;

    if (!selectedFilters[filterName]) {
      selectedFilters[filterName] = [];
    }

    selectedFilters[filterName].push(input.value);
  });

  return selectedFilters;
};

const filterProducts = (products, selectedFilters) => {
  return products.filter((product) => {
    const productFilters = {
      decade: getProductDecade(product),
      category: product.category
    };

    return Object.entries(selectedFilters).every(([filterName, selectedValues]) => {
      return selectedValues.includes(productFilters[filterName]);
    });
  });
};

const updateCheckedLabels = (container) => {
  const labels = container.querySelectorAll("label");

  labels.forEach((label) => {
    const input = label.querySelector("[data-filter]");
    label.classList.toggle("checked", Boolean(input && input.checked));
  });
};