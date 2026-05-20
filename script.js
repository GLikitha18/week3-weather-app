const apiKey = "318b59f081c9f224a25bd7fa44d6174c";

const searchBtn =
document.getElementById("search-btn");

const cityInput =
document.getElementById("city-input");

const errorMessage =
document.getElementById("error-message");

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    errorMessage.innerText = "";

    if(city === ""){

        errorMessage.innerText =
        "Please enter city name";

        return;
    }

    if(
        city.toLowerCase() === "india" ||
        city.toLowerCase() === "usa" ||
        city.toLowerCase() === "uk"
    ){

        errorMessage.innerText =
        "Please enter a city name, not country name";

        return;
    }

    getWeather(city);

});

async function getWeather(city){

    try{

        const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod == "404"){

            errorMessage.innerText =
            "City not found";

            return;
        }

        document.getElementById("city-name").innerText =
        data.name;

        document.getElementById("temperature").innerText =
        Math.round(data.main.temp) + "°C";

        document.getElementById("condition").innerText =
        data.weather[0].main;

        document.getElementById("humidity").innerText =
        "Humidity : " + data.main.humidity + "%";

        const icon = data.weather[0].icon;

        document.getElementById("weather-icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

    }

    catch(error){

        errorMessage.innerText =
        "Something went wrong";

    }
}