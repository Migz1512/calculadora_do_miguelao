

function calculoQ0(j, q0, n){
    return ((1+j)^n)*q0
}

let resposta = document.getElementById('resposta')

function principal(){
    let n = Number(document.getElementById(`n`).value)
    let j = Number(document.getElementById(`j`).value)
    let q0 = Number(document.getElementById(`q0`).value)

    let resultadoQ0 = calculoQ0(j, q0, n)
    console.log(`O resultado é R$${resultadoQ0.toFixed(2)}`)

    resposta.innerHTML = ``
    resposta.innerHTML = `O resultado é R$${resultadoQ0.toFixed(2)}`
}
