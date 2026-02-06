let inputTexto = document.querySelector(".input-texto")
let traducao = document.querySelector(".traducao")
let idiomaSelect = document.querySelector(".idioma")

async function traduzir(){

    try {

        let texto = encodeURIComponent(inputTexto.value)
        let idiomaDestino = idiomaSelect.value

        console.log("Idioma:", idiomaDestino)

        let endereco = `https://api.mymemory.translated.net/get?q=${texto}&langpair=pt-BR|${idiomaDestino}`

        console.log("URL:", endereco)

        let resposta = await fetch(endereco)
        let dados = await resposta.json()

        console.log(dados)

        traducao.innerText = dados.responseData.translatedText

    } catch (erro) {
        console.log("ERRO:", erro)
    }
}

