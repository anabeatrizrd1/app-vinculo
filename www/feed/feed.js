import { auth, db } from '../firebase.config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ongsLogadas = document.getElementById("cardOngs")

async function cardOngs() {

    try {
    const snapshot =  await getDocs (collection(db,"ongs"));
    ongsLogadas.innerHTML = '';
    snapshot.forEach(doc => { //
        const dados = doc.data();
        const cards = document.createElement('div')
        cards.classList.add('cards');
        
        cards.innerHTML = `
          <p class="nome"> ${dados.nomeOng}</p>
            <p class="local">Endereço: ${dados.localOng} </p> 
            <p><span class="urgente">Urgente: ${dados.maiorNecess}</span> </p>
            <p><span class="algumas">Algumas Unidades: ${dados.medioNecess || " "}</span> </p>
            <p><span class="voluntario">Voluntário: ${dados.baixoNecess || " "}</span></p>
            <button class="mensagem">💬 ${dados.contact}</button>  
        `
        ongsLogadas.appendChild(cards);
        console.log(doc.id, dados)
    });
    } catch (erro) {
        console.error('Erro ao carregar ONG', erro);
    }
}
cardOngs()