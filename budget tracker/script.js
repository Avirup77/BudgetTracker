document.addEventListener("DOMContentLoaded", () => {

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    const form = document.getElementById("transaction-form");
    const list = document.getElementById("transaction-list");
    const incomeEl = document.getElementById("total-income");
    const expenseEl = document.getElementById("total-expense");
    const balanceEl = document.getElementById("balance");
    const chartCanvas = document.getElementById("expenseChart");

    const expenseChart = new Chart(chartCanvas, {
        type: "doughnut",
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: ["#ff4d6d", "#00c6ff", "#00ffae", "#ffd166", "#9b5de5"]
            }]
        },
        options: {
            plugins: {
                legend: { labels: { color: "white" } }
            }
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const transaction = {
            id: Date.now(),
            description: description.value,
            amount: parseFloat(amount.value),
            type: type.value
        };

        transactions.push(transaction);
        localStorage.setItem("transactions", JSON.stringify(transactions));

        form.reset();
        updateUI();
    });

    window.deleteTransaction = function(id) {
        transactions = transactions.filter(t => t.id !== id);
        localStorage.setItem("transactions", JSON.stringify(transactions));
        updateUI();
    }

    function updateUI() {
        list.innerHTML = "";

        transactions.forEach(t => {
            const li = document.createElement("li");

            li.innerHTML = `
                <span>${t.description} - 
                <span class="${t.type === "income" ? "income-text" : "expense-text"}">
                ${t.type === "income" ? "+" : "-"}$${t.amount.toFixed(2)}
                </span></span>
                <button class="delete-btn" onclick="deleteTransaction(${t.id})">✖</button>
            `;

            list.appendChild(li);
        });

        updateTotals();
        updateChart();
    }

    function updateTotals() {
        const income = transactions.filter(t => t.type === "income")
            .reduce((acc, t) => acc + t.amount, 0);

        const expense = transactions.filter(t => t.type === "expense")
            .reduce((acc, t) => acc + t.amount, 0);

        incomeEl.textContent = "$" + income.toFixed(2);
        expenseEl.textContent = "$" + expense.toFixed(2);
        balanceEl.textContent = "$" + (income - expense).toFixed(2);
    }

    function updateChart() {
        const expenses = transactions.filter(t => t.type === "expense");

        expenseChart.data.labels = expenses.map(e => e.description);
        expenseChart.data.datasets[0].data = expenses.map(e => e.amount);

        expenseChart.update();
    }

    updateUI();
});
