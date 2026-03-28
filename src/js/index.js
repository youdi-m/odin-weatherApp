import '../styles/styles.css';

const weather = document.getElementById("weather");

async function getWeather(location) {
	const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=VEFA4XVEDWRC4V55LF3WVMSL9`);
	const data = await response.json();
	console.log(data);
};

getWeather('Windsor, ON');