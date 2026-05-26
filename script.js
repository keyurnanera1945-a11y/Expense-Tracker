let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

let chart;

function updateUI(){

    const list =
    document.getElementById("list");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((transaction,index)=>{

        const li =
        document.createElement("li");

        li.innerHTML = `
        <strong class="desc">
        ${transaction.text}
        </strong><br>

        Category: ${transaction.category}<br>

        Date: ${transaction.date}<br>

        Amount: ₹${transaction.amount}

        <div class="actions">

            <button
            onclick="editTransaction(${index})">
            Edit
            </button>

            <button
            onclick="deleteTransaction(${index})">
            Delete
            </button>

        </div>
        `;

        list.appendChild(li);

        if(transaction.amount > 0){
            income += transaction.amount;
        }else{
            expense += Math.abs(transaction.amount);
        }

    });

    document.getElementById("income")
    .innerText = income;

    document.getElementById("expense")
    .innerText = expense;

    document.getElementById("balance")
    .innerText = income - expense;

    document.getElementById("count")
    .innerText = transactions.length;

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    updateChart();
}

function addTransaction(){

    const text =
    document.getElementById("text").value;

    const amount =
    Number(document.getElementById("amount").value);

    const category =
    document.getElementById("category").value;

    const date =
    document.getElementById("date").value;

    if(
        text === "" ||
        amount === 0 ||
        date === ""
    ){
        alert("Please fill all fields");
        return;
    }

    transactions.push({
        text,
        amount,
        category,
        date
    });

    document.getElementById("text").value="";
    document.getElementById("amount").value="";
    document.getElementById("date").value="";

    updateUI();
}

function deleteTransaction(index){

    transactions.splice(index,1);

    updateUI();
}

function editTransaction(index){

    const transaction =
    transactions[index];

    document.getElementById("text").value =
    transaction.text;

    document.getElementById("amount").value =
    transaction.amount;

    document.getElementById("category").value =
    transaction.category;

    document.getElementById("date").value =
    transaction.date;

    transactions.splice(index,1);

    updateUI();
}

function toggleTheme(){

    document.body.classList.toggle("dark");

}

function downloadCSV(){

    let csv =
    "Description,Amount,Category,Date\n";

    transactions.forEach(t=>{

        csv +=
        `${t.text},${t.amount},${t.category},${t.date}\n`;

    });

    const blob =
    new Blob([csv],
    {type:"text/csv"});

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "expenses.csv";

    link.click();

}

function updateChart(){

    const categoryData = {};

    transactions.forEach(t=>{

        if(t.amount < 0){

            categoryData[t.category] =
            (categoryData[t.category] || 0)
            + Math.abs(t.amount);

        }

    });

    const labels =
    Object.keys(categoryData);

    const values =
    Object.values(categoryData);

    const ctx =
    document.getElementById("myChart");

    if(chart){
        chart.destroy();
    }

    chart = new Chart(ctx,{

        type:"pie",

        data:{
            labels:labels,

            datasets:[{
                data:values
            }]
        }

    });

}

updateUI();