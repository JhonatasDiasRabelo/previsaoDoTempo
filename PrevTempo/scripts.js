const key = "849c59fb9e3dc3297520b03bb061e759"

const botao = document.querySelector(".botao-buscar")
const input = document.querySelector(".input-cidade")

async function buscarCidade(cidade) {
    const resposta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
    )

    if (!resposta.ok) {
        document.querySelector(".erro").innerHTML = "Cidade não encontrada"
        return
    }

    const dados = await resposta.json()
    colocarDadosNaTela(dados)
}

function colocarDadosNaTela(dados) {
    document.querySelector(".erro").innerHTML = ""
    document.querySelector(".cidade").innerHTML = `Tempo em ${dados.name}`
    document.querySelector(".temp").innerHTML = `${Math.round(dados.main.temp)}°C`
    document.querySelector(".texto-previsao").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML = `Umidade: ${dados.main.humidity}%`
    document.querySelector(".img-previsao").src =
        `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`
}

botao.addEventListener("click", () => {
    buscarCidade(input.value)
})

input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        buscarCidade(input.value)
    }
})
