async function getWeather() {
    const city = document.getElementById('city').value;
    const apiKey = '34ecc8802d9e23d24f1a7a5fd0fc3a84'; 
    const resultDiv = document.getElementById('result');

    if (!city) {
        resultDiv.textContent = 'Enter a city name';
        return;
    }

    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await res.json();
        console.log(data); 

        if (data.cod === 200) {
            resultDiv.innerHTML = `
                City: ${data.name} <br>
                Temp: ${data.main.temp} °C <br>
                Weather: ${data.weather[0].description}
            `;
        } else {
            resultDiv.textContent = 'City not found';
        }
    } catch (err) {
        resultDiv.textContent = 'Error fetching weather';
        console.error(err);
    }
}
