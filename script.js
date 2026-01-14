async function getData(e) {
    e.target.innerText = "Loading...";
    let textBoxElem = document.getElementById("textBox");
    let city = textBoxElem.value;
    if (!city.trim()) {
        alert("please enter city name");
        return;
    }
    let api = `https://api.weatherapi.com/v1/current.json?key=76a368caa21646d7b5740739251402&q=${city}`;
    try {
        let res = await axios.get(api);
        currentDetails(res.data);
        let forecastApi = `https://api.weatherapi.com/v1/forecast.json?key=76a368caa21646d7b5740739251402&q=${city}&days=3`;
        let forecastRes = await axios.get(forecastApi);
        forecastDetails(forecastRes.data);
    } catch (err) {
        console.log(err);
        alert(err.response?.data?.error?.message || 'Error fetching data');
    } finally {
        e.target.innerText = "Search";
    }
}

function currentDetails(d) {
    console.log(d);
    let html = `
        <div class="col-6">
            <h1>${d.location.name}</h1>
            <h3>${d.current.condition.text}</h3>
            <h1>${d.current.temp_c} <sup>o</sup> C</h1>
        </div>
        <div class="col-6">
        <img src="https:${d.current.condition.icon}" alt="icon">
        </div>
    `;
    document.getElementById("currentDetails").innerHTML = html;
}

function forecastDetails(d) {
    let forecastHtml = '';
    d.forecast.forecastday.slice(0, 3).forEach(day => {
        forecastHtml += `
            <div class="col-md-4 mb-3">
                <div class="bg-secondary p-3 rounded text-center">
                    <h5>${new Date(day.date).toLocaleDateString()}</h5>
                    <img src="https:${day.day.condition.icon}" alt="icon">
                    <h4>${day.day.avgtemp_c}°C</h4>
                    <p>${day.day.condition.text}</p>
                </div>
            </div>
        `;
    });
    document.getElementById("forecastDetails").innerHTML = forecastHtml || '<p class="text-center">Forecast unavailable</p>';
}



