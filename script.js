 let data = JSON.parse(localStorage.getItem("data")) || [];

function update() {
    let income = 0, expense = 0;

    data.forEach(t => {
        if (t.type === "Income") income += t.amount;
        else expense += t.amount;
    });

    document.getElementById("totalIncome").innerText = "₹" + income;
    document.getElementById("totalExpenses").innerText = "₹" + expense;
    document.getElementById("balance").innerText = "₹" + (income - expense);
    document.getElementById("transactionCount").innerText = data.length;

    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    data.forEach((t, i) => {
        list.innerHTML += `<tr>
        <td>${t.date}</td><td>${t.type}</td>
        <td>${t.category}</td><td>${t.description}</td>
        <td>₹${t.amount}</td>
        <td><button onclick="removeData(${i})">Delete</button></td>
        </tr>`;
    });

    localStorage.setItem("data", JSON.stringify(data));
}

function add(type, amount, category, description) {
    if (amount <= 0) return alert("Enter valid amount");

    let balance = data.reduce((s, t) =>
        s + (t.type === "Income" ? t.amount : -t.amount), 0);

    if (type === "Expense" && amount > balance)
        return alert("Insufficient balance");

    data.push({
        date: new Date().toLocaleDateString(),
        type, amount, category, description
    });

    update();
}

function removeData(i) {
    data.splice(i, 1);
    update();
}

expenseForm.onsubmit = function(e) {
    e.preventDefault();
    add("Expense", +expenseAmount.value, expenseCategory.value, expenseDescription.value);
    this.reset();
};

incomeForm.onsubmit = function(e) {
    e.preventDefault();
    add("Income", +incomeAmount.value, incomeCategory.value, incomeDescription.value);
    this.reset();
};

update();