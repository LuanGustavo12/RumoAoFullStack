alert('Boas vindas ao jogo do número secreto');
let numeroMaximo = 100;
let numeroSecreto = Math.floor(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto)
let chute
let tentativas = 1;

/*enquanto o chute
 for diferente do número secreto, continue
 pedindo para o usuário tentar adivinhar*/
while( chute != numeroSecreto) {
    chute =prompt( `escolha um número entre 1 e ${numeroMaximo}`);
    // se chute for igual ao número secreto
    if (chute == numeroSecreto) {
    break;
    
    } else {
    if (chute > numeroSecreto) {
    alert(`você errou! o número secreto é menor que ${chute}` );
    } else {
        alert(`você errou! o número secreto é maior que ${chute} ` );
    }
    // tentativas = tentativas + 1;
    tentativas++;
} }
let palavraTentativa = tentativas > 1 ? `tentativas`: `tentativa`;
alert( `isso ai! você acertou o número secreto com ${tentativas} ${palavraTentativa}`);
