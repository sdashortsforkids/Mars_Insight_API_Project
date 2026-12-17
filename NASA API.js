/*
NASA API INSIGHT
MARS API
MARS MARS MARS
WEATHER
 */

const NASA_API_KEY = "HPbqq7wNBGpqbCKbTBBcrGM7h7Q9kMrTr6djMmjD";
async function getMarsWeather() {
    const url = `https://api.nasa.gov/insight_weather/?api_key=${NASA_API_KEY}&feedtype=json&ver=1.0`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const sol = data.sol_keys[data.sol_keys.length - 1]; // martian day = sol e.g. 100th martian day = sol 100
        const weather = data[sol];
        let toFixedNum = 0;
        document.getElementById("weather").innerHTML = `
        <br>
        <h2>Sol ${sol} </h2>
        <p>Temperature: ${weather.AT.av.toFixed(toFixedNum) * 9 / 5 + 32} F</p>
        <p><i>High Temp: ${weather.AT.mx.toFixed(toFixedNum) * 9 / 5 + 32} F</i></p>
        <p><i>Low Temp: ${weather.AT.mn.toFixed(toFixedNum) * 9 / 5 + 32} F</i></p>
        <br>
        <p>Wind Speed: ${weather.HWS.av.toFixed(3)} m/s</p>
        <p>Wind Direction: ${weather.WD.most_common.compass_point}</p>
        <br>
        <p>Atmospheric Pressure: ${weather.PRE.av} Pascals</p>
        <br>
`

    } catch (error) {
        document.getElementById("weather").innerHTML="<br>Unable to get Mars weather :(<br>"
    }
}
getMarsWeather();