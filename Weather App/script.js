const apiKey = "e01cccc4dcef1f4d89da34ccb33739e0"; // paste your API key

function getWeather() {
    const city = document.getElementById("cityInput").value;
    const result = document.getElementById("weatherResult");

    if (city === "") {
        result.innerHTML = "Please enter a city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                result.innerHTML = "City not found ❌";
                return;
            }

            result.innerHTML = `
                <h3>${data.name}</h3>
                <p>🌡️ Temperature: ${data.main.temp} °C</p>
                <p>☁️ Weather: ${data.weather[0].main}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
            `;
        })
        .catch(() => {
            result.innerHTML = "Error fetching data";
        });
}
