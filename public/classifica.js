async function caricaDati() {
  const pilotiRes = await fetch('../data/piloti.json');
  const scuderieRes = await fetch('../data/scuderie.json');

  const piloti = await pilotiRes.json();
  const scuderie = await scuderieRes.json();

  // mappa scuderia -> colore
  const coloriScuderie = {};
  scuderie.forEach(s => {
    coloriScuderie[s.nome] = s.colore;
  });

  // ordina per punti desc
  piloti.sort((a, b) => b.punti - a.punti);

  const tbody = document.getElementById('classifica-body');
  tbody.innerHTML = '';

  piloti.forEach((pilota, index) => {
    const tr = document.createElement('tr');

    const tdPos = document.createElement('td');
    tdPos.textContent = index + 1;
    tdPos.className = 'posizione';

    const tdNick = document.createElement('td');
    tdNick.textContent = pilota.nickname;

    const tdNum = document.createElement('td');
    tdNum.textContent = pilota.numero;

    const tdScuderia = document.createElement('td');
    const spanScuderia = document.createElement('span');
    spanScuderia.textContent = pilota.scuderia;
    spanScuderia.className = 'badge-scuderia';
    spanScuderia.style.backgroundColor = coloriScuderie[pilota.scuderia] || '#444';
    tdScuderia.appendChild(spanScuderia);

    const tdPunti = document.createElement('td');
    tdPunti.textContent = pilota.punti;

    const tdTrend = document.createElement('td');
    tdTrend.className = 'trend';
    if (pilota.trend === 'up') {
      tdTrend.textContent = '▲';
      tdTrend.classList.add('trend-up');
    } else if (pilota.trend === 'down') {
      tdTrend.textContent = '▼';
      tdTrend.classList.add('trend-down');
    } else {
      tdTrend.textContent = '■';
      tdTrend.classList.add('trend-same');
    }

    tr.appendChild(tdPos);
    tr.appendChild(tdNick);
    tr.appendChild(tdNum);
    tr.appendChild(tdScuderia);
    tr.appendChild(tdPunti);
    tr.appendChild(tdTrend);

    tbody.appendChild(tr);
  });
}

caricaDati();
