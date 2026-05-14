import "./styles.css";

//transaction data structure
const transaction = {
  date: [],
  item: [],
  amountSwipe: [],
  amountSpent: [],
};

//buttons & input elements from HTML
const button = document.getElementById("transactionButton");
const itemInput = document.getElementById("itemInput");
const swipedInput = document.getElementById("swipedInput");
const checkbox = document.getElementById("sameAmount");
const spentInput = document.getElementById("spentInput");
const statementList = document.getElementById("statementList");
const reset = document.getElementById("reset");

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transaction));
}

function loadData() {
  let saved = localStorage.getItem("transactions");

  if (saved !== null) {
    let parsed = JSON.parse(saved);

    transaction.date = parsed.date.map(function (d) {
      return new Date(d);
    });
    transaction.item = parsed.item;
    transaction.amountSwipe = parsed.amountSwipe;
    transaction.amountSpent = parsed.amountSpent;
  }
}

//checkbox function to mirror Swiped Amount & disable Spend Amount input
checkbox.addEventListener("change", function () {
  if (checkbox.checked) {
    spentInput.value = swipedInput.value;
    spentInput.disabled = true;
  } else {
    spentInput.value = "";
    spentInput.disabled = false;
  }
});

//calculate total Swiped & Spent
function updateTotals() {
  let totalSwiped = transaction.amountSwipe.reduce(function (sum, current) {
    return sum + Number(current);
  }, 0);
  let totalSpent = transaction.amountSpent.reduce(function (sum, current) {
    return sum + Number(current);
  }, 0);

  document.getElementById("totalSwiped").textContent =
    "RM " + totalSwiped.toFixed(2);
  document.getElementById("totalSpent").textContent =
    "RM " + totalSpent.toFixed(2);
}

//to display transaction statements
function updateStatements() {
  statementList.innerHTML = "";

  let table = document.createElement("table");
  let headerRow = document.createElement("tr");
  headerRow.innerHTML = `
  <th>#</th>
  <th>Date</th>
  <th>Item</th>
  <th>Swiped</th>
  <th>Spent</th>`;
  table.appendChild(headerRow);

  for (let i = 0; i < transaction.item.length; i++) {
    let row = document.createElement("tr");
    row.innerHTML = `    
    <td>${i + 1}</td>
    <td>${transaction.date[i].toLocaleDateString()}</td>
    <td>${transaction.item[i]}</td>
    <td>${transaction.amountSwipe[i]}</td>
    <td>${transaction.amountSpent[i]}</td>`;
    table.appendChild(row);
  }
  statementList.appendChild(table);
}

//function to add transaction, update total & update statement after clicking button
button.addEventListener("click", function () {
  if (itemInput.value.trim() === "" || swipedInput.value.trim() === "") {
    alert("Please put in the Item and Amount!");
    return;
  }
  transaction.date.push(new Date());
  transaction.item.push(itemInput.value);
  transaction.amountSwipe.push(swipedInput.value);
  transaction.amountSpent.push(spentInput.value);

  saveData();
  updateTotals();
  updateStatements();

  itemInput.value = "";
  swipedInput.value = "";
  spentInput.value = "";
  checkbox.checked = false;
  spentInput.disabled = false;
});

//function to reset everything (renew for next month)
reset.addEventListener("click", function () {
  transaction.date = [];
  transaction.item = [];
  transaction.amountSwipe = [];
  transaction.amountSpent = [];

  saveData();
  updateTotals();
  updateStatements();
});

loadData();
updateTotals();
updateStatements();
