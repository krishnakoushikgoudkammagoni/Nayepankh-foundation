
console.log("Script loaded.");
function darkMode() {
    document.body.classList.toggle("dark-mode");
}

function donate() {
    const amount = prompt("Enter the amount you want to donate:");
    if (amount === null) return;

    const value = amount.trim();
    if (value === "" || isNaN(value) || Number(value) <= 0) {
        alert("Please enter a valid donation amount.");
        return;
    }

    alert("Thank you for donating $" + Number(value).toFixed(2));
}
