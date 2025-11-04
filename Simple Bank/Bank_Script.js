alert("Welcome to Our Bank")
document.getElementById('calcForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const principal = parseFloat(document.getElementById('principal').value);
            const rate = parseFloat(document.getElementById('rate').value);
            const time = parseFloat(document.getElementById('time').value);
            
            if (isNaN(principal) || isNaN(rate) || isNaN(time)) {
                document.getElementById('result').textContent = 'Please enter valid numbers.';
                return;
            }
            
            // Simple Interest Calculation
            const interest = (principal * rate * time) / 100;
            
            // Basic Monthly Loan Repayment (EMI) - Approximate using formula
            const monthlyRate = rate / 12 / 100;
            const months = time * 12;
            const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
            
            document.getElementById('result').innerHTML = `
                Simple Interest: ${interest.toFixed(2)}<br>
                Monthly EMI (approx.): ${emi.toFixed(2)}
            `;
        });