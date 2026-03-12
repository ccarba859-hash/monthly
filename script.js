let totalIncome = 0;
let rentExpense = 0;
let housingExpense = 0;
let UtlititesExpsense = 0;
let groceraryAmount = 0;
let savingTarget = 0;
let TransportzExpenses = 0;
let EntermeintExpense = 0;
let miscExpense = 0;
let remainingBudget = 0;
let totalExpenses = 0;

//check theadded salary with js
function addSalary() {
  let salaryInput = document.getElementById("salaryInput");
  let salary = Number(salaryInput.value);

  //checking the value enter the input box
  //checking for conversations
  console.log(salary);
  console.log(typeof salary);

  //checking/validates - the salary canot be Zero or in a negative Numbers
  //it has to greater than 0
  if (salary > 0) {
    console.log("good");
    totalIncome = salary;
    updateSummary();
  }

  //function call -updaet salary to display clactions to save monthly and
  //anually
  //updateSummary(); //function cell
}
function addRent() {
  let rentInput = document.getElementById("rentInput");
  let amount = Number(rentInput.value);
  console.log(amount);
  if (amount > 0) {
    rentExpense = amount;
    updateSummary();
  }
}

function addUtilities() {
  let input = document.getElementById("utilitiesInput");
  let amount = Number(input.value);
  console.log(amount);
  if (amount > 0) {
    UtlititesExpsense = amount;
    updateSummary();
  }
}

function addGroceries() {
  let input = document.getElementById("groceriesInput");
  let amount = Number(input.value);
  if (amount > 0) {
    groceraryAmount = amount;
    console.log(groceraryAmount);
    updateSummary();
  }
}
function addTransport() {
  let input = document.getElementById("transportInput");
  let amount = Number(input.value);
  if (amount > 0) {
    TransportzExpenses = amount;
    console.log(TransportzExpenses);
    updateSummary();
  }
}
function calculateHousingExpenses() {
  let result = rentExpense + UtlititesExpsense;
  console.log(result);
  return result;
}
function setSavingsGoal() {
  let savingInput = document.getElementById("savingsInput");
  let amount = Number(savingInput.value);
  if (amount > 0) {
    savingTarget = amount;
    updateSummary();
  }
}
function calculateLivingExpenses() {
  return groceraryAmount + TransportzExpenses;
}
function addEntertainment() {
  let input = document.getElementById("entertainmentInput");
  let amount = Number(input.value);
  if (amount > 0) {
    EntermeintExpense = amount;
    console.log();
    updateSummary();
  }
}
function addMisc() {
  let input = document.getElementById("miscInput");
  let amount = Number(input.value);
  if (amount > 0) {
    miscExpense = amount;
    console.log();
    updateSummary();
  }
}
function calculateotherExpenses() {
  return EntermeintExpense + miscExpense;
}

function caculatetotalExpenses() {
  totalExpenses = calculateLivingExpenses() +
  calculateotherExpenses() +
  calculateHousingExpenses();
  console.log(totalExpenses)
  return totalExpenses;
}

function calculateremainingbuget() {
  remainingBudget = totalIncome - totalExpenses;
  return remainingBudget;
}
function calculatrorremaingbuget() {
  remainingBudget;
}

function updateSummary() {
  //update monthly expensives
  document.getElementById("totalIncome").textContent = totalIncome;
  /* document.getElementById("rentExpense").textContent = salary; */
  document.getElementById("housingExpenses").textContent =
    calculateHousingExpenses();

  document.getElementById("livingExpenses").textContent =
    calculateLivingExpenses();

  document.getElementById("otherExpenses").textContent =
    calculateotherExpenses();

  document.getElementById("totalExpenses").textContent =
    caculatetotalExpenses();

  document.getElementById("remainingBudget").textContent =
    calculateremainingbuget();
  //update sever section
  document.getElementById("savingsGoal").textContent = savingTarget;

  let actualsavingspossibles = remainingBudget > savingTarget ?  savingTarget : remainingBudget;
   
  document.getElementById("actualSavings").textContent = actualsavingspossibles;
  //update yearly income


  document.getElementById("yearlyIncome").textContent = totalIncome * 12;

  console.log( totalExpenses * 12)
  document.getElementById("yearlyExpenses").textContent =
    totalExpenses * 12;
  document.getElementById("yearlySavings").textContent =
    actualsavingspossibles * 12;
}
