import { db } from './firebase-config.js';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc 
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const callNextBtn = document.getElementById('call-next-btn');
const completeBtn = document.getElementById('complete-btn');
const currentTicketEl = document.getElementById('current-patient-ticket');
const currentStatusEl = document.getElementById('current-patient-status');
const queueListEl = document.getElementById('waiting-queue-list');

let activeTicketDocId = null;
let waitingTickets = [];

// 1. Real-Time Listener for Waiting Queue
const queueRef = collection(db, "queue");
const q = query(queueRef, where("status", "in", ["waiting", "called"]), orderBy("joinedAt", "asc"));

onSnapshot(q, (snapshot) => {
  waitingTickets = [];
  activeTicketDocId = null;
  queueListEl.innerHTML = '';

  snapshot.docs.forEach((docSnap) => {
    const data = docSnap.data();
    const item = { id: docSnap.id, ...data };

    if (data.status === 'called' && !activeTicketDocId) {
      activeTicketDocId = item.id;
      currentTicketEl.innerText = item.ticketNumber;
      currentStatusEl.innerText = "Status: CALLED / IN CONSULTATION";
      completeBtn.disabled = false;
    } else if (data.status === 'waiting') {
      waitingTickets.push(item);
    }
  });

  // Render Waiting List DOM
  if (waitingTickets.length === 0 && !activeTicketDocId) {
    queueListEl.innerHTML = '<li>No patients currently in queue.</li>';
    currentTicketEl.innerText = "None";
    currentStatusEl.innerText = "Queue is idle";
  } else {
    waitingTickets.forEach((t) => {
      const li = document.createElement('li');
      li.innerText = `Ticket: ${t.ticketNumber} — Waiting`;
      queueListEl.appendChild(li);
    });
  }
});

// 2. Button Action: Call Next Patient
callNextBtn.addEventListener('click', async () => {
  if (waitingTickets.length === 0) {
    alert("No waiting patients in queue!");
    return;
  }

  // Pick the first patient in line
  const nextTicket = waitingTickets[0];

  try {
    const ticketDocRef = doc(db, "queue", nextTicket.id);
    await updateDoc(ticketDocRef, {
      status: "called"
    });
  } catch (error) {
    console.error("Error calling next patient:", error);
  }
});

// 3. Button Action: Mark Current Consultation Complete
completeBtn.addEventListener('click', async () => {
  if (!activeTicketDocId) return;

  try {
    const ticketDocRef = doc(db, "queue", activeTicketDocId);
    await updateDoc(ticketDocRef, {
      status: "completed"
    });
    
    activeTicketDocId = null;
    completeBtn.disabled = true;
    currentTicketEl.innerText = "None";
    currentStatusEl.innerText = "Queue is idle";
  } catch (error) {
    console.error("Error completing ticket:", error);
  }
});