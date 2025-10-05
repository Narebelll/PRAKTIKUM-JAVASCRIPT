// Simulasi data cuaca
const weatherData = {
  "jakarta": { temperature: 30, condition: "Cerah" },
  "bandung": { temperature: 25, condition: "Hujan Ringan" },
  "surabaya": { temperature: 33, condition: "Panas Terik" },
  "samarinda": { temperature: 28, condition: "Mendung" },
  "medan": { temperature: 31, condition: "Gerimis" }
};

function showWeather() {
  const cityInput = document.getElementById("cityInput").value.trim().toLowerCase(); 
  const resultDiv = document.getElementById("result");

  if (weatherData[cityInput]) {
    const data = weatherData[cityInput];
    resultDiv.innerHTML = `
      <p><strong>Cuaca di ${capitalize(cityInput)}</strong></p>
      <p>Suhu: ${data.temperature}°C</p>
      <p>Kondisi: ${data.condition}</p>
    `;

    // Output di console
    console.log(`Cuaca di ${capitalize(cityInput)}`);
    console.log(`Suhu: ${data.temperature}°C`);
    console.log(`Kondisi: ${data.condition}`);
  } else {
    resultDiv.innerHTML = `<p style="color:red">Data cuaca untuk "${cityInput}" tidak tersedia</p>`;
    console.log(`Data cuaca untuk "${cityInput}" tidak tersedia`);
  }
}

// fungsi bantu untuk kapital huruf depan
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
