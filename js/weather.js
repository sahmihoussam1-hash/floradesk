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