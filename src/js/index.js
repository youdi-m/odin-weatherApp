import '../styles/styles.css';

const API_KEY = process.env.API_KEY;

const locationInput = document.getElementById("location");

const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const description = document.getElementById("description");

const icon = document.getElementById("icon");
const condition = document.getElementById("condition");
const sunRise = document.getElementById("sunRise");
const sunSet = document.getElementById("sunSet");


async function getWeather(location) {
	const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`);
	const data = await response.json();
	return data;
};

function updateInfo(data) {
	const info = data.currentConditions

	console.log(info)
	temperature.innerHTML = info.temp
	feelsLike.innerHTML = info.feelslike
	humidity.innerHTML = info.humidity
	windSpeed.innerHTML = info.windspeed
	description.innerHTML = info.conditions

	icon.innerHTML = info.icon
	condition.innerHTML = info.temp
	sunRise.innerHTML = info.sunrise
	sunSet.innerHTML = info.sunset

};

locationInput.addEventListener("keydown", async (e) => {
	if (e.key === "Enter") {
		updateInfo(await getWeather(locationInput.value));
	}
});