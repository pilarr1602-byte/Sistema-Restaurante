import { db, auth } from './firebase-config.js';
import { collection, addDoc, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

let userId = null;

onAuthStateChanged(auth, async (user) => {
    if (user) {
        userId = user.uid;
        await loadUserReservations();
    } else {
        userId = null;
        document.getElementById("reservationsList").innerHTML = "<p>Inicia sesión para ver tus reservaciones</p>";
    }
});

async function loadUserReservations() {
    if (!userId) return;
    const q = query(collection(db, "reservations"), where("userId", "==", userId), orderBy("fecha", "desc"));
    const snapshot = await getDocs(q);
    const list = document.getElementById("reservationsList");
    list.innerHTML = "";
    snapshot.forEach(doc => {
        const r = doc.data();
        list.innerHTML += `
            <div class="reserva-item">
                📅 ${r.fecha} | ⏰ ${r.hora} | 👥 ${r.personas} | ${r.area === "fumar" ? "🚬 Fumadores" : "🚭 No fumadores"}
                <span class="status ${r.status}">${r.status || "pendiente"}</span>
            </div>
        `;
    });
}

document.getElementById("reservaForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!userId) return alert("Debes iniciar sesión");
    
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const area = document.getElementById("area").value;
    const personas = document.getElementById("personas").value;
    
    // Validar reserva de 3 días antes
    const selectedDate = new Date(fecha);
    const today = new Date();
    const diffDays = Math.ceil((selectedDate - today) / (1000 * 60 * 60 * 24));
    if (diffDays > 3) return alert("Solo se pueden reservar con máximo 3 días de anticipación");
    
    await addDoc(collection(db, "reservations"), {
        userId, fecha, hora, area, personas,
        status: "pendiente",
        createdAt: new Date().toISOString()
    });
    alert("Reserva creada exitosamente");
    loadUserReservations();
    e.target.reset();
});