

function calculoSn(j, p, n){
    return (1 + j)*(((1 + j)^n-1)/j)*p
}

function principal(){
    let n = 24, j = 1 / 100, p = 10000

    let resultadoSn = calculoSn(j, p, n)
    console.log(`O resultado é R$${resultadoSn.toFixed(2)}`)

    resposta.innerHTML = ``
    resposta.innerHTML = `O resultado é R$${resultadoSn.toFixed(2)}`
}
principal()