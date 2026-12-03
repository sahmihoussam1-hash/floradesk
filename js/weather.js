
async function getCoordinates(city) {
    const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=fr&format=json&countryCode=MA";

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Service indisponible"); 
    }
    const data = await response.json();
    if (!data.results) {
        throw new Error("Ville introuvable");
    }
    return data.results[0];
}
async function getWeather(latitude,longitude) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude
    + "&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto";

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Impossible de charger la météo");
    }
    const data = await response.json();
        return data.current;
}
const weatherForm = document.querySelector("#weather-form");
const weatherResults = document.querySelector("#weather-result");

function getAdvice(weather){
    if (weather.temperature_2m >= 35) {
        return "Forte chaleur: surveiller l'hydratation.";
    }
    if (weather.precipitation > 0) {
        return "Risque de pluie: réduire l'arrosage extérieur.";
    }
    return "Condition normale: arrosage habituel."
}
function showWeather(cityName, weather){
    weatherResults.innerHTML = "";
    weatherResults.append(
        creatElement("h3",cityName),
        creatElement("p","Température :" + weather.temperature_2m + " C"),
        creatElement("p","Vent :" + weather.wind_speed_10m + " Km/h"),
        creatElement("p","Precipitation :" + weather.precipitation + " mm"),
        creatElement("p",getAdvice(weather))
    );
}

async function searchWeather(city) {
    weatherResults.textContent = "Chargement de la météo...";

    try {
        const place = await getCoordinates(city);
        const weather = await getWeather(place.latitude,place.longitude);
        showWeather(place.name, weather);
    } catch (error) {
        //   console.warn(error);
        const known =  ["Ville introuvable","Service indisponible","Impossible de charger la météo"];
        weatherResults.textContent = known.includes(error.message)
        ? error.message
        : "Impossible de charger la météo. Vérifiez votre connexion.";
    }
}

weatherForm.addEventListener("submit", function (event){
    event.preventDefault();
    const city = document.querySelector("#city").value.trim();

    if (city === "") {
        weatherResults.textContent = "Ecrivez le nom d'une ville.";
        return;
    }
    searchWeather(city);
})