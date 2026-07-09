const exchangeRates = {
    USD: {
        USD: 1,
        INR: 83.50,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.80,
        CHF: 0.88,
        KRW: 1320.50
    },
    INR: {
        USD: 0.012,
        INR: 1,
        EUR: 0.011,
        GBP: 0.0095,
        JPY: 1.79,
        CHF: 0.0105,
        KRW: 15.81
    },
    EUR: {
        USD: 1.09,
        INR: 90.76,
        EUR: 1,
        GBP: 0.86,
        JPY: 162.80,
        CHF: 0.96,
        KRW: 1435.00
    },
    GBP: {
        USD: 1.27,
        INR: 105.70,
        EUR: 1.17,
        GBP: 1,
        JPY: 189.60,
        CHF: 1.11,
        KRW: 1671.00
    },
    JPY: {
        USD: 0.0067,
        INR: 0.56,
        EUR: 0.0061,
        GBP: 0.0053,
        JPY: 1,
        CHF: 0.0059,
        KRW: 8.82
    },
    CHF: {
        USD: 1.14,
        INR: 94.89,
        EUR: 1.04,
        GBP: 0.90,
        JPY: 170.23,
        CHF: 1,
        KRW: 1500.00
    },
    KRW: {
        USD: 0.00076,
        INR: 0.063,
        EUR: 0.0007,
        GBP: 0.0006,
        JPY: 0.113,
        CHF: 0.00067,
        KRW: 1
    }
};

/**
 * Convert currency and display the result
 */
function convertCurrency() {
    const amountInput = document.getElementById('amount');
    const fromSelect = document.getElementById('fromCurrency');
    const toSelect = document.getElementById('toCurrency');
    const resultText = document.getElementById('resultText');

    const amount = parseFloat(amountInput.value);

    // Validation
    if (isNaN(amount) || amount <= 0) {
        resultText.textContent = 'Please enter a valid amount';
        resultText.style.color = '#ff8a80';
        return;
    }

    const from = fromSelect.value;
    const to = toSelect.value;

    // Same currency check
    if (from === to) {
        resultText.textContent = `${amount.toFixed(2)} ${from}`;
        resultText.style.color = '#ffffff';
        return;
    }

    // Calculate conversion
    const rate = exchangeRates[from][to];
    const result = amount * rate;

    // Display result
    resultText.textContent = `${amount.toFixed(2)} ${from} = ${result.toFixed(2)} ${to}`;
    resultText.style.color = '#ffffff';
}

// Allow Enter key to trigger conversion
document.getElementById('amount').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});