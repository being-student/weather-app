document.addEventListener('DOMContentLoaded', () => {
  const cityInput = document.getElementById('city-input');
  const getWeatherBtn = document.getElementById('get-weather-btn');

  const weatherInfo = document.getElementById('weather-info');
  const cityNameDisplay = document.getElementById('city-name');
  const temperatureDisplay = document.getElementById('temperature');
  const descriptionDisplay = document.getElementById('description');
  const errorMessage = document.getElementById('error-message');

  // Note: exposing API keys in frontend is not ideal.
  const API_KEY = 'cc86dd08c5a13daa0fc111ab6c160829';

  getWeatherBtn.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    try {
      const data = await fetchWeather(city);
      displayWeather(data);
    } catch (error) {
      console.error(error);
      displayError();
    }
  });

  // Uses a city-name endpoint so we can read `name`, `main.temp`, `weather[0].description`.
  async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('City not found');
    }

    return response.json();
  }

  function displayWeather(data) {
    const { name, main, weather } = data;

    cityNameDisplay.textContent = name || '';
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');

    if (main?.temp != null) {
      temperatureDisplay.textContent = `Temperature: ${main.temp} °C`;
    } else {
      temperatureDisplay.textContent = '';
    }

    descriptionDisplay.textContent =
      weather?.[0]?.description ? `Description: ${weather[0].description}` : '';
  }

  function displayError() {
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  }
});

