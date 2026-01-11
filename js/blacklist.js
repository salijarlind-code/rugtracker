const data = [
    {
        "wallet": "0x1234...abcd",
        "coin": "MemeCoin",
        "chain": "Ethereum",
        "date": "2026-01-01",
        "type": "Classic Rug",
        "status": "Confirmed"
    },
    {
        "wallet": "0x5678...efgh",
        "coin": "ShibaTest",
        "chain": "Solana",
        "date": "2026-01-05",
        "type": "Liquidity Drain",
        "status": "Confirmed"
    }
];

const tableBody = document.getElementById('blacklist-body');

data.forEach(item => {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${item.wallet}</td>
        <td>${item.coin}</td>
        <td>${item.chain}</td>
        <td>${item.date}</td>
        <td>${item.type}</td>
        <td class="${item.status === 'Confirmed' ? 'status-red' : ''}">🔴 ${item.status}</td>
    `;

    tableBody.appendChild(row);
});
function analyzeWallet() {
    const wallet = document.getElementById('walletInput').value.trim();
    const resultDiv = document.getElementById('analysisResult');
    const detailsDiv = document.getElementById('analysisDetails');

    resultDiv.innerHTML = "";
    detailsDiv.innerHTML = "";

    if (wallet === "") {
        resultDiv.innerHTML = "❌ Please enter a wallet address.";
        resultDiv.style.color = "black";
        return;
    }

    let riskScore = 0;
    let reasons = [];

    // Regel 1: Wallet auf Blacklist
    const blacklistedWallets = data.map(item => item.wallet);
    if (blacklistedWallets.includes(wallet)) {
        riskScore += 60;
        reasons.push("Wallet is listed in the RugTracker blacklist.");
    }

    // Regel 2: sehr kurze Adresse (Demo-Regel)
    if (wallet.length < 20) {
        riskScore += 20;
        reasons.push("Wallet address length is unusual.");
    }

    // Regel 3: Zufälliger Faktor (Simulation)
    const randomRisk = Math.floor(Math.random() * 20);
    riskScore += randomRisk;
    reasons.push("Pattern similarity score added (simulation).");

    // Ergebnis anzeigen
    if (riskScore >= 60) {
        resultDiv.innerHTML = "🔴 High Risk Wallet<br>Score: " + riskScore;
        resultDiv.style.color = "red";
    } else if (riskScore >= 30) {
        resultDiv.innerHTML = "🟠 Medium Risk Wallet<br>Score: " + riskScore;
        resultDiv.style.color = "orange";
    } else {
        resultDiv.innerHTML = "🟢 Low Risk Wallet<br>Score: " + riskScore;
        resultDiv.style.color = "green";
    }

    // Erklärungen anzeigen
    let explanationHTML = "<strong>Why this result:</strong><ul>";
    reasons.forEach(reason => {
        explanationHTML += "<li>" + reason + "</li>";
    });
    explanationHTML += "</ul>";
    explanationHTML += "<em>This analysis is based on public data and predefined rules. Not financial advice.</em>";

    detailsDiv.innerHTML = explanationHTML;
}
