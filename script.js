const apiKey = "ccbe58375c9c08c8c9ad56acc5c905c7";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    const city = document.getElementById("cityInput").value;

    getWeather(city);

});

async function getWeather(city){

    const error = document.getElementById("error");

    error.textContent = "";

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(err){

        error.textContent = err.message;

    }

}

function displayWeather(data){

    document.getElementById("cityName").textContent =
        data.name;

    document.getElementById("temp").textContent =
        `🌡 Temperature: ${data.main.temp}°C`;

    document.getElementById("humidity").textContent =
        `💧 Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").textContent =
        `💨 Wind Speed: ${data.wind.speed} m/s`;

    document.getElementById("weather").textContent =
        `☁ Weather: ${data.weather[0].description}`;
}
document.getElementById("cityInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        const city =
        document.getElementById("cityInput").value;

        getWeather(city);
    }

});