const myBtn = document.querySelector('#myBtn');
const expense = document.querySelector('#expense');
const number = document.querySelector('#number');
const message = document.querySelector('#message');

myBtn.addEventListener('click', () => {
    addExpense();
})
function addExpense() {
    const expenseName = expense.value;
    const expenseAmount = Number(number.value);
    const category = document.querySelector('input[name="category"]:checked');
    if (expense.value === '' || number.value === '') {
        message.textContent = `Expense cannot be empty`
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
}
