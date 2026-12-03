import { auth, db } from '../firebase.config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ongsLogadas = document.getElementById("cardOngs")

async function cardOngs() {

    try {
    const snapshot =  await getDocs (collection(db,"ongs"));
    ongsLogadas.innerHTML = ''; // limpa a caixa antes de colocar cards novos, para não duplicar
    snapshot.forEach(doc => { //
        const dados = doc.data();
        const cards = document.createElement('div')
        cards.classList.add('cards');

        // cards a partir das informações individuais das ongs (logo abaixo)
        cards.innerHTML = ` 
          <p class="nome"> ${dados.nomeOng || ''}</p>
            <p class="local">Endereço: ${dados.localOng || ''} </p> 
            <p class="recursos">Doações necessárias:</p>
            <p><span class="urgente">Urgente: </span> ${dados.maiorNecess || ''} </p>
            <p><span class="algumas">Algumas Unidades: </span> ${dados.medioNecess || " "} </p>
            <p><span class="voluntario">Voluntário: </span>  ${dados.baixoNecess || " "} </p>
            <button class="mensagem">💬</button>
        `
        ongsLogadas.appendChild(cards);
        console.log(doc.id, dados)
    });
    } catch (erro) {
        console.error('Erro ao carregar ONG', erro);
    }
}
cardOngs()