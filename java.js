class Parquimetro {
    constructor(valor) {
        this.valor = valor
        this.tempo = 0
        this.troco = 0
    }

    calcular() {
        // Valor insuficiente
        if (this.valor < 1.0) {
            return "Valor insuficiente."
        }

        // Regras do parquímetro
        if (this.valor >= 3.0) {
            this.tempo = 120
            this.troco = this.valor - 3.0
        } 
        else if (this.valor >= 1.75) {
            this.tempo = 60
            this.troco = this.valor - 1.75
        } 
        else {
            this.tempo = 30
            this.troco = this.valor - 1.0
        }

        return `
            Tempo de permanência: ${this.tempo} minutos<br>
            Troco: R$ ${this.troco.toFixed(2)}
        `
    }
}

function calcular() {
    let valor = document.getElementById("valor").value
    const resultado = document.getElementById("resultado")

    // Aceita vírgula ou ponto
    valor = Number(valor.replace(",", "."))

    // Validação
    if (isNaN(valor) || valor <= 0) {
        resultado.innerHTML = "Informe um valor válido."
        return
    }

    const parquimetro = new Parquimetro(valor)
    resultado.innerHTML = parquimetro.calcular()
}
