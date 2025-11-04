document.addEventListener('DOMContentLoaded', () => {
    let currentBalance = 0; // Initialize balance

    // DOM Elements
    const balanceDisplay = document.getElementById('current-balance');
    const depositInput = document.getElementById('deposit-input');
    const depositBtn = document.getElementById('deposit-btn');
    const withdrawInput = document.getElementById('withdraw-input');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const transactionTableBody = document.querySelector('#transaction-table tbody');

    // Function to update the date display
    const updateDateDisplay = () => {
        const today = new Date().toLocaleDateString('en-US');
        document.getElementById('deposit-date').textContent = today;
        document.getElementById('withdraw-date').textContent = today;
    };

    // Function to update the balance display
    const updateBalanceDisplay = () => {
        balanceDisplay.textContent = $ ${currentBalance.toFixed(2)};
    };

    // Function to add a transaction to the history table
    const addTransactionToHistory = (date, type, amount, rowId) => {
        const newRow = transactionTableBody.insertRow(0); // Insert at the top
        newRow.classList.add(${type.toLowerCase()}-row);
        newRow.id = rowId;

        const dateCell = newRow.insertCell(0);
        const typeCell = newRow.insertCell(1);
        const amountCell = newRow.insertCell(2);
        const actionCell = newRow.insertCell(3);

        dateCell.textContent = date;
        typeCell.textContent = type;
        amountCell.textContent = $ ${amount.toFixed(2)};

        // Add Edit and Delete buttons
        actionCell.innerHTML = `
            <button class="btn btn-warning btn-sm mr-2" onclick="editTransaction('${rowId}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTransaction('${rowId}')">Delete</button>
        `;
    };

    // Deposit Handler
    depositBtn.addEventListener('click', () => {
        const depositAmount = parseFloat(depositInput.value);
        if (isNaN(depositAmount) || depositAmount <= 0) {
            alert("Please enter a valid deposit amount (greater than zero).");
            return;
        }

        currentBalance += depositAmount;
        updateBalanceDisplay();
        const transactionId = transaction-${Date.now()};
        addTransactionToHistory(new Date().toLocaleDateString('en-US'), 'Deposit', depositAmount, transactionId);
        depositInput.value = ''; // Clear input
        alert(Successfully deposited $${depositAmount.toFixed(2)}.);
    });

    // Withdraw Handler
    withdrawBtn.addEventListener('click', () => {
        const withdrawAmount = parseFloat(withdrawInput.value);
        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
            alert("Please enter a valid withdrawal amount (greater than zero).");
            return;
        }

        if (withdrawAmount > currentBalance) {
            alert("Insufficient funds for this withdrawal.");
            return;
        }

        currentBalance -= withdrawAmount;
        updateBalanceDisplay();
        const transactionId = transaction-${Date.now()};
        addTransactionToHistory(new Date().toLocaleDateString('en-US'), 'Withdraw', withdrawAmount, transactionId);
        withdrawInput.value = ''; // Clear input
        alert(Successfully withdrew $${withdrawAmount.toFixed(2)}.);
    });

    // Edit Transaction Handler
    window.editTransaction = (rowId) => {
        const row = document.getElementById(rowId);
        const cells = row.cells;
        const type = cells[1].textContent;
        const amount = parseFloat(cells[2].textContent.replace('$', '').trim());

        const newAmount = prompt(Edit amount for ${type}, amount);

        if (newAmount != null && !isNaN(newAmount) && newAmount > 0) {
            cells[2].textContent = $ ${parseFloat(newAmount).toFixed(2)};
            const diff = newAmount - amount;
            currentBalance += diff;
            updateBalanceDisplay();
            alert(Transaction updated! New ${type}: $${newAmount});
        } else {
            alert("Invalid amount!");
        }
    };

    // Delete Transaction Handler
    window.deleteTransaction = (rowId) => {
        const row = document.getElementById(rowId);
        const type = row.cells[1].textContent;
        const amount = parseFloat(row.cells[2].textContent.replace('$', '').trim());
        
        if (type === 'Deposit') {
            currentBalance -= amount;
        } else if (type === 'Withdraw') {
            currentBalance += amount;
        }
        
        row.remove();
        updateBalanceDisplay();
        alert(Transaction deleted! ${type}: $${amount});
    };

    // Initial setup
    updateDateDisplay();
    updateBalanceDisplay();
});