[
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
]
// Funktion, um JSON-Daten zu laden und Tabelle zu füllen
fetch('data/blacklist.json')
.then(response => response.json())
.then(data => {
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
})
.catch(error => console.error('Error loading JSON:', error));
