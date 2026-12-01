// 1. Get saved transactions from Local Storage

const STORAGE_KEY = "expense_tracker_transactions";

let transactions = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);


// 2. Get HTML elements

const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");

const amountInput = document.getElementById("amount");

const typeInput = document.getElementById("type");

const categoryInput = document.getElementById("category");

const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");

const emptyMessage = document.getElementById("emptyMessage");


// 3. Save transactions

function saveTransactions() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );
}


// 4. Format money in Indian Rupees

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);
}


// 5. Calculate dashboard totals

function updateDashboard() {

    const totalIncome = transactions
        .filter(transaction => transaction.type === "Income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === "Expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = totalIncome - totalExpenses;


    document.getElementById("totalIncome").textContent =
        formatCurrency(totalIncome);

    document.getElementById("totalExpenses").textContent =
        formatCurrency(totalExpenses);

    document.getElementById("balance").textContent =
        formatCurrency(balance);
}


// 6. Display transactions

function renderTransactions() {

    transactionList.innerHTML = "";

    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";


    transactions.forEach(transaction => {

        const row = document.createElement("div");

        row.className = "transaction";


        // Transaction details

        const details = document.createElement("div");

        details.className = "transaction-details";


        const title = document.createElement("h3");

        title.textContent = transaction.description;


        const info = document.createElement("p");

        info.textContent =
            transaction.category + " • " + transaction.date;


        details.append(title, info);


        // Transaction amount

        const amount = document.createElement("span");

        amount.className =
            transaction.type === "Income"
                ? "transaction-income"
                : "transaction-expense";


        const sign =
            transaction.type === "Income" ? "+" : "-";


        amount.textContent =
            sign + formatCurrency(transaction.amount);


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", function () {

            transactions = transactions.filter(
                item => item.id !== transaction.id
            );

            saveTransactions();

            renderTransactions();

            updateDashboard();

        });


        // Add elements to the row

        row.append(details, amount, deleteButton);

        transactionList.appendChild(row);

    });

}


// 7. Add a new transaction

transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;


    // Validate the input

    if (!description || amount <= 0 || !date) {

        alert("Please enter valid transaction details.");

        return;

    }


    // Create transaction object

    const newTransaction = {

        id: Date.now(),

        description: description,

        amount: amount,

        type: type,

        category: category,

        date: date

    };


    // Add transaction to the beginning of the array

    transactions.unshift(newTransaction);


    // Save and refresh

    saveTransactions();

    renderTransactions();

    updateDashboard();


    // Clear form

    transactionForm.reset();

});


// 8. Initial application loading

renderTransactions();

updateDashboard();
