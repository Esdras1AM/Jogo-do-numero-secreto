//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do Numero Secreto';

//let paragrafo = document.querySelector('p');         gerarNumeroAleatorio();
//paragrafo.innerHTML = 'Digite um numero de 1 à 10';
let listaNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto);
let tentativas = 1;
chamarTextoInicial();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak (texto, 'Brazilian Portuguese Female' , {rate:1.2});
}

exibirTextoNaTela('h1', 'Jogo do Numero Secreto');
exibirTextoNaTela('p', 'Digite um numero de 1 à 10' );

function gerarNumeroAleatorio() {
    let numerosEscolhidos = parseInt (Math.random() *numeroLimite+1);
    let quantidadeDeElementosNaLista = listaNumerosSorteados.length;
    if(quantidadeDeElementosNaLista == numeroLimite){
        listaNumerosSorteados=[]
    }
    if (listaNumerosSorteados.includes(numerosEscolhidos) ){
         return(gerarNumeroAleatorio());
    }else{
        listaNumerosSorteados.push(numerosEscolhidos);
        return numerosEscolhidos;
    }
    
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log (chute == numeroSecreto);

    if (chute==numeroSecreto){
        exibirTextoNaTela('h1','Parabéns, Você acertou!');
        let mensagemTentativas = `Você descobriu Com ${tentativas} tentativas!`;
        let paravraTentativa = tentativas>1 ? 'tentativas' : 'tentativa';
        exibirTextoNaTela('p', `Você descobriu Com ${tentativas} ${paravraTentativa}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
   } else {
    if(chute > numeroSecreto){
        exibirTextoNaTela('p', 'O numero secreto é menor');
    }else {
            exibirTextoNaTela('p', 'O numero secreto é maior');
}
   }
   tentativas++;
   limparCampo();
} 
function chamarTextoInicial(){
    exibirTextoNaTela('h1', 'Jogo do Numero Secreto');
    exibirTextoNaTela('p', 'Digite um numero de 1 à 10' );

}

function limparCampo(){
    chute=document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    chamarTextoInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);


}