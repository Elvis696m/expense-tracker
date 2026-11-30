const myBtn = document.querySelector('#myBtn');
const expense = document.querySelector('#expense');
const number = document.querySelector('#number');
const message = document.querySelector('#message');

myBtn.addEventListener('click', () => {
    addExpense();
    displayExpenses();
})

let expenses = [];
function addExpense() {
    const expenseName = expense.value;
    const expenseAmount = Number(number.value);
    const category = document.querySelector('input[name="category"]:checked');
    if (expense.value === '' || number.value === '') {
        message.textContent = `Expense or amount cannot be empty`
        return;
    }
    else if (number.value <= 0) {
        message.textContent = `The price cannot be zero or negative`
        return
    }
    if (category === null) {
        message.textContent = 'Please select an expense type';
        return;
    }
    const expenseItem = {
        name: expenseName,
        amount: expenseAmount,
        category: category.value
    }
    expenses.push(expenseItem);
}
function displayExpenses() {
    message.textContent = '';
    expenses.forEach((expenseItem) => {
        message.textContent += `
    Expense: ${expenseItem.name}, Amount: Ksh ${expenseItem.amount}, Category: ${expenseItem.category}
`;

    })
}
