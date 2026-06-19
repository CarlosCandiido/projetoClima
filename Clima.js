const resultado = document.getElementById("resultado")

function fetchWeather(event) {
    event.preventDefault()
    const cidade = document.getElementById("cidade").value
    console.log(cidade)

    const APPID = "dd7a6003ef05e32d53dd56769c0ec56b"
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${APPID}&units=metric&lang=pt_br`)
        .then((res) => res.json()) // transforma para objeto
        .then((data) => {
            resultado.innerHTML = `
            <button class="text-center text-white" onclick="retornarPadrao()"} >Pesquisar outra cidade</button>
            <hr class="mt-5 text-white">
            <span class="text-white text-2xl font-bold">${data.name}</span>
            <div class="flex justify-between">
                <span class="text-white text-2xl font-bold">${data.main.temp}ºC</span>
                <span class="text-white text-2xl font-bold">${data.main.humidity}%</span>
            </div>
            <div class= "flex flex-col items-center my-3">
                <span class= "text-white">${data.weather[0].description}</span>
                <img src='https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png' alt='icone clima'>
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Temperatura Máxima:</span>
                <span class ="font-bold">${data.main.temp_max}ºC</span>
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Temperatura mínima:</span>
                <span class ="font-bold">${data.main.temp_min}ºC</span>
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Sensação Térmica:</span>
                <span class ="font-bold">${data.main.feels_like}ºC</span>
            </div>

`})
}

function retornarPadrao() {
    window.location.href = "index.html"
}
