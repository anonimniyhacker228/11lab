const amountField = document.getElementById("amount");
const output = document.getElementById("output");
const calculateButton = document.getElementById("calculate");

calculateButton.addEventListener("click", function () {
  const amount = Number(amountField.value);

  if (amountField.value === "" || amount < 0) {
    output.textContent = "Введите корректную неотрицательную сумму заказа.";
    return;
  }

  const discountPercent = getDiscountPercent(amount);
  const discountRub = (amount * discountPercent) / 100;
  const finalPrice = amount - discountRub;

  output.innerHTML = `
    <p>Сумма до скидки: ${amount.toFixed(2)} руб.</p>
    <p>Размер скидки: ${discountPercent}% (${discountRub.toFixed(2)} руб.)</p>
    <p>Итог к оплате: ${finalPrice.toFixed(2)} руб.</p>
  `;
});
