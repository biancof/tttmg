const API_URL = "https://script.google.com/macros/s/AKfycbycykqiVPJwrbMeqe0jEQXbBVu_cw85Xa0acZVI9TdH5CFMxgis5RQIsXpXvfOoemf1/exec";

let DATA = {};

function login() {
  const password = document.getElementById("password").value;

  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "auth",
      password
    })
  })
  .then(r => r.json())
  .then(res => {
    if (res.ok) {
      document.getElementById("login").style.display = "none";
      document.getElementById("app").style.display = "block";
      loadData();
    } else {
      alert("Mot de passe incorrect");
    }
  });
}

function loadData() {
  fetch(API_URL)
    .then(r => r.json())
    .then(data => {
      DATA = data;
      renderTable();
    });
}

function renderTable() {
  const table = document.getElementById("table");
  table.innerHTML = "";

  const header = document.createElement("tr");
  header.innerHTML = "<th>Joueur</th>" +
    DATA.matchdays.map(m => `<th>${m[1]}</th>`).join("");
  table.appendChild(header);

  DATA.players.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${p[1]}</td>`;

    DATA.matchdays.forEach(m => {
      const select = document.createElement("select");
      ["", "car", "no_car", "no"].forEach(v => {
        const o = document.createElement("option");
        o.value = v;
        o.text = v || "-";
        select.appendChild(o);
      });

      const existing = DATA.availability.find(
        a => a[0] == p[0] && a[1] == m[0]
      );
      if (existing) select.value = existing[2];

      select.onchange = () => save(p[0], m[0], select.value);

      const td = document.createElement("td");
      td.appendChild(select);
      tr.appendChild(td);
    });

    table.appendChild(tr);
  });
}

function save(player_id, matchday_id, status) {
  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "save",
      player_id,
      matchday_id,
      status
    })
  });
}
