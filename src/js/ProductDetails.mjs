
export default class ProductDetails {
  constructor(product) {
    this.product = product;
  }

  renderDiscount() {
    const originalPrice = Number(this.product.SuggestedRetailPrice);
    const currentPrice = Number(this.product.FinalPrice);

    if (
      !Number.isFinite(originalPrice) ||
      !Number.isFinite(currentPrice) ||
      originalPrice <= 0 ||
      currentPrice >= originalPrice
    ) {
      return "";
    }

    const savings = originalPrice - currentPrice;
    const percentage = (savings / originalPrice) * 100;

    return `
      <div class="product-discount">
        <span class="discount-flag">
          ${percentage.toFixed(0)}% OFF
        </span>
        <p class="product-savings">
          You save $${savings.toFixed(2)}
          (${percentage.toFixed(2)}% discount)
        </p>
      </div>
    `;
  }
}
