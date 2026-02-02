function convert() {
  const amountInput = document.getElementById("amount").value;

  if (amountInput === "") {
    document.getElementById("result").innerText = "Enter an amount";
    return;
  }

  const amount = Number(amountInput);
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  const rates = {
    USD_INR: 83,
    INR_USD: 1 / 83
  };

  const key = from + "_" + to;

  if (!rates[key]) {
    document.getElementById("result").innerText = "Conversion not supported";
    return;
  }

  const converted = amount * rates[key];
  document.getElementById("result").innerText =
    "Converted Amount: " + converted.toFixed(2);
}
