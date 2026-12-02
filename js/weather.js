async function getCoordinates(city) {
    const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=fr&format=json";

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
        throw new Error("impossible de charger la météo");
    }
    const data = await response.json();
        return data.current;
}