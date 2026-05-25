console.log("Interactive Pricing Table Loaded");

/* =========================
   EXPANDABLE ROWS
========================= */

const expandableRows = document.querySelectorAll(".expandable-row");

expandableRows.forEach((row) => {
  row.addEventListener("click", () => {
    const detailRow = row.nextElementSibling;

    if (
      detailRow &&
      detailRow.classList.contains("details-row")
    ) {
      detailRow.classList.toggle("show");
    }
  });
});


/* =========================
   DYNAMIC PRICING
========================= */

const billingSelect = document.getElementById("billing");
const priceCells = document.querySelectorAll(".price");

if (billingSelect) {
  billingSelect.addEventListener("change", updatePrices);

  // Load prices immediately
  updatePrices();
}

function updatePrices() {
  const billingType = billingSelect.value;

  priceCells.forEach((cell) => {
    const monthlyPrice = Number(
      cell.dataset.monthly
    );

    if (billingType === "monthly") {
      cell.textContent =
        `₹${monthlyPrice}/month`;
    } else {
      const yearlyPrice =
        monthlyPrice * 12 * 0.8;

      cell.textContent =
        `₹${yearlyPrice.toFixed(0)}/year`;
    }
  });
}


/* =========================
   PLAN SELECTION
========================= */

const buttons =
  document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {

    // Remove old selections
    document
      .querySelectorAll(".selected-plan")
      .forEach((item) => {
        item.classList.remove(
          "selected-plan"
        );
      });

    // Highlight chosen column
    const selectedCell =
      button.parentElement;

    selectedCell.classList.add(
      "selected-plan"
    );

    // Optional feedback
    alert("Plan selected successfully!");
  });
});