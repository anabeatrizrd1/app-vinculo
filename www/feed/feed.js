import { auth, db } from '../firebase.config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ongsLogadas = document.getElementById("cardOngs");
const pesOngs = document.getElementById("pesquisar");
const enOngs = document.getElementById("endereco");

let todasOngs = [];

async function cardOngs() {

    try {
    const snapshot =  await getDocs (collection(db,"ongs"));
    todasOngs = []; // limpa a variável
    snapshot.forEach(doc => { todasOngs.push(doc.data()); }); //
    renderizarCards(todasOngs); //chama a função
    } catch (erro) {
        console.error('Erro ao carregar ONG', erro);
    }
}

function renderizarCards(lista) { //mostra na tela a lista vinda de cardOngs() (parte dos inputs)
    ongsLogadas.innerHTML = ''

        if (lista.length === 0) {
            ongsLogadas.innerHTML = '<p>Nenhuma ONG/recursos encontrados</p>';
            return;
        }
    lista.forEach(dados => {
        const cards = document.createElement('div');
        cards.classList.add('cards');

        cards.innerHTML = ` 
            <p class="nome"> ${dados.nomeOng || ''}</p>
            <p class="local">Endereço: ${dados.localOng || ''} </p> 
            <p class="recursos">Doações necessárias:</p>
            <p><span class="urgente">Urgente: </span> ${dados.maiorNecess || ''} </p>
            <p><span class="algumas">Algumas Unidades: </span> ${dados.medioNecess || " "} </p>
            <p><span class="voluntario">Voluntário: </span>  ${dados.baixoNecess || " "} </p>
            <button class="mensagem">💬</button>
        `
        ongsLogadas.appendChild(cards); //
    });
}

function filtrarOngs() {
    const pesOngs = pesquisar.value.trim().toLowerCase(); //
    const enOngs = endereco.value.trim().toLowerCase();

    const filtradas = todasOngs.filter(dados => {
        let pesquisa = true;
        let enderecos = true;

        if (pesOngs !== '') { // !== significa diferente de
            pesquisa = 
            (dados.nomeOng || '').toLowerCase() .includes(pesOngs) || //
            (dados.maiorNecess || '').toLowerCase() .includes(pesOngs) || 
            (dados.medioNecess || '').toLowerCase() .includes(pesOngs) ||
            (dados.baixoNecess || '').toLowerCase() .includes(pesOngs)
        }

         if (enOngs !== '') {
            enderecos =
            (dados.localOng || '').toLowerCase() .includes(enOngs)
        }
        return pesquisa && enderecos; 
    });
    renderizarCards(filtradas);
}
pesOngs.addEventListener('input', filtrarOngs);
enOngs.addEventListener('input', filtrarOngs);
cardOngs();

