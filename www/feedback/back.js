import { auth, db } from '../firebase.config.js';
import { onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, doc, addDoc, updateDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const fechar = document.getElementById("fecharBack");
const enviar = document.getElementById("enviarFeedBack");
const doacoes =  document.getElementById("quantDoacao");
const avisoPerfil = document.getElementById("avisoPerfil");

function mostrarAviso(texto, tipo) {
    avisoPerfil.textContent = texto;
    avisoPerfil.className = tipo;
}

let usuarioAtual = null;

onAuthStateChanged(auth, (user) => {

    if (user) {
        usuarioAtual = user;
    } else {
        window.location.href ='../feed/feed.html';
    }
});

fechar.addEventListener('click', () => {
    sessionStorage.setItem('adiouFeedback', 'true');
    window.location.href = '../feed/feed.html';
});

enviar.addEventListener('click', async (event) => {
    event.preventDefault();
    const valorDoacoes = doacoes.value.trim();

    if (valorDoacoes === "") {
        mostrarAviso('Registre suas doações!', 'aviso-erro');
        return;
    }

    if (!usuarioAtual) {
        return;
    }

    try {
        const quantidadeDoacoes = valorDoacoes;
        await addDoc(collection(db, "feedbacks"), { uid: usuarioAtual.uid, quantidadeDoacoes});
        await updateDoc(doc(db, "ongs", usuarioAtual.uid), { ultimoFeedback: Date.now() });
       window.location.href = '../feed/feed.html';
    } catch (erro) {
       mostrarAviso('Algo deu errado, tente novamente.', 'aviso-erro');
    }
});



