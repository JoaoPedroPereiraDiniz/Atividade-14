
let filmes = JSON.parse(localStorage.getItem("filmes")) || [];

const GENEROS = ["Ação","Comédia","Drama","Terror","Sci-Fi","Animação","Documentário","Outro"];
const CORES   = ["#e63946","#f4a261","#2ec4b6","#e9c46a","#a8dadc","#c77dff","#52b788","#ff6b6b"];


if (filmes.length === 0) {
  document.querySelectorAll("#dashboard .card").forEach(c => c.style.display = "none");
  document.getElementById("semDados").style.display = "block";
} else {

 
  const contagem = {};
  GENEROS.forEach(g => { contagem[g] = 0; });
  filmes.forEach(f => {
    const g = f.genero || "Outro";
    contagem[g] = (contagem[g] || 0) + 1;
  });

  const pares = Object.entries(contagem).filter(([,v]) => v > 0)
                      .sort((a,b) => b[1]-a[1]);
  const labels  = pares.map(([g]) => g);
  const valores = pares.map(([,v]) => v);
  const cores   = labels.map(g => CORES[GENEROS.indexOf(g) % CORES.length]);

  const generoTop = labels[0] || "—";

 
  document.getElementById("statsRow").innerHTML = `
    <div class="stat">
      <div class="stat-num">${filmes.length}</div>
      <div class="stat-lbl">Total</div>
    </div>
    <div class="stat">
      <div class="stat-num teal">${labels.length}</div>
      <div class="stat-lbl">Gêneros</div>
    </div>
    <div class="stat">
      <div class="stat-num gold">${generoTop}</div>
      <div class="stat-lbl">Mais Comum</div>
    </div>
  `;

  
  new Chart(document.getElementById("graficoPizza"), {
    type: "pie",
    data: {
      labels,
      datasets: [{ data: valores, backgroundColor: cores, borderColor: "#0c0c10", borderWidth: 3 }]
    },
    options: {
      plugins: {
        legend: { labels: { color:"#ececf4", font:{family:"DM Sans",size:13}, padding:14 } }
      }
    }
  });

  
  new Chart(document.getElementById("graficoBarras"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Filmes",
        data: valores,
        backgroundColor: cores,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      plugins: { legend: { display:false } },
      scales: {
        x: { ticks:{color:"#7070a0",font:{family:"DM Sans"}}, grid:{color:"#28283a"} },
        y: { beginAtZero:true, ticks:{color:"#7070a0",stepSize:1,font:{family:"DM Sans"}}, grid:{color:"#28283a"} }
      }
    }
  });
}