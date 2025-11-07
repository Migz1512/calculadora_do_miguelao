

function calculoSn(j, p, n){
    return (1 + j)*(((1 + j)^n-1)/j)*p
}

let resposta = document.getElementById('resposta')

function principal(){
    let n = Number(document.getElementById(`n`).value)
    let j = Number(document.getElementById(`j`).value)
    let p = Number(document.getElementById(`p`).value)

    let porcentagem = j / 100

    let resultadoSn = calculoSn(j, p, n)
    console.log(`O resultado é R$${resultadoSn.toFixed(2)}`)

    resposta.innerHTML = ``
    resposta.innerHTML = `O resultado é R$${resultadoSn.toFixed(2)}`
}
