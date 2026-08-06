import { db }

from "./firebase-config.js";

import {

doc,

onSnapshot

}

from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const params =

new URLSearchParams(

window.location.search

);

const queueId =

params.get("queueId");

const ticket =

document.getElementById(

"ticket-number"

);

const status =

document.getElementById(

"ticket-status"

);

const message =

document.getElementById(

"queue-message"

);

const queueRef =

doc(db,

"queue",

queueId);

onSnapshot(queueRef,(snapshot)=>{

const data=snapshot.data();

ticket.textContent=data.ticketNumber;

status.textContent=data.status;

if(data.status==="waiting"){

message.textContent=

"Please wait for your turn.";

}

if(data.status==="called"){

message.textContent=

"🔔 It is now your turn.";

}

if(data.status==="completed"){

message.textContent=

"Consultation Completed.";

}

});