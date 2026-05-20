const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const weatherResult = document.getElementById("weatherResult");

const apiKey = "bada739d7ec3f8d5448791133b275dde";

async function getWeather() {
  const city = cityInput.value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  try {
    const response = await fetch(url);

    const data = await response.json();
    weatherResult.innerHTML = `
  <div class="weather-card">

    <h2>${data.name}</h2>

    <div class="weather-grid">

      <div class="info-box">
        <h3>🌡 Température</h3>
        <p>${data.main.temp}°C</p>
      </div>

      <div class="info-box">
        <h3>💧 Humidité</h3>
        <p>${data.main.humidity}%</p>
      </div>

      <div class="info-box">
        <h3>🌥 Météo</h3>
        <p>${data.weather[0].description}</p>
      </div>

      <div class="info-box">
        <h3>📈 Pression</h3>
        <p>${data.main.pressure} hPa</p>
      </div>

      <div class="info-box">
        <h3>👁 Visibilité</h3>
        <p>${data.visibility / 1000} km</p>
      </div>

    </div>

  </div>
`;
  } catch {
    weatherResult.innerHTML = `
      <p>Erreur lors de la récupération des données.</p>
    `;
  }
}
searchBtn.addEventListener("click", getWeather);
