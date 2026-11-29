
import { setLocalStorage } from "./utils.mjs";
import ProductData from "./ProductData.mjs";
import ProductDetails from "./ProductDetails.mjs";

const dataSource = new ProductData("tents");

function addProductToCart(product) {
  setLocalStorage("so-cart", product);
}

// Display the discount on the product detail page
async function displayDiscount() {
  const addToCartButton = document.getElementById("addToCart");

  if (!addToCartButton) return;

  try {
    const product = await dataSource.findProductById(
      addToCartButton.dataset.id
    );

    if (!product) return;

    const productDetails = new ProductDetails(product);
    const discountHTML = productDetails.renderDiscount();

    const priceElement = document.querySelector(".product-card__price");

    if (priceElement && discountHTML) {
      priceElement.insertAdjacentHTML("afterend", discountHTML);
    }
  } catch (error) {
    console.error("Unable to display product discount:", error);
  }
}

// Add to cart button event handler
async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.currentTarget.dataset.id);

  if (product) {
    addProductToCart(product);
  }
}

// Add listener to Add to Cart button
document
  .getElementById("addToCart")
  .addEventListener("click", addToCartHandler);

// Load discount when the page opens
displayDiscount();
