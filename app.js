// Your OpenWeatherMap API Key
const API_KEY = '9959cc3764bac55f8282210f11e4e5b6';  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Select elements
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');

// Async function to fetch weather data
async function getWeather(city) {

    // Show loading message
    weatherDisplay.innerHTML = '<p class="loading">Loading weather data...</p>';

    // Build the complete URL
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // Make API call using await
        const response = await axios.get(url);

        // Log response (for debugging)
        console.log('Weather Data:', response.data);

        // Call display function
        displayWeather(response.data);

    } catch (error) {
        // Log error
        console.error('Error fetching weather:', error);

        // Show error on UI
        showError();
    }
}

// Function to display weather data
function displayWeather(data) {

    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;

    weatherDisplay.innerHTML = weatherHTML;
}

// Function to show error message
function showError() {
    weatherDisplay.innerHTML = `
        <p class="loading">
            ❌ Could not fetch weather data. Please check the city name and try again.
        </p>
    `;
}

// Event listener for button click
searchBtn.addEventListener('click', function () {
    const city = cityInput.value.trim();

    if (city !== '') {
        getWeather(city);
    } else {
        alert('Please enter a city name.');
    }
});

// Event listener for Enter key
cityInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

// Load default city on page load
getWeather('London');