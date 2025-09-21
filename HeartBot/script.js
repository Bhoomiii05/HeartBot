// --- Snow effect ---
const snowContainer = document.getElementById("snow-container");
function createSnowflake(){
  const snow = document.createElement("div");
  snow.className = "snowflake";
  snow.style.left = Math.random() * window.innerWidth + "px";
  snow.style.fontSize = Math.random() * 12 + 12 + "px";
  snow.style.animationDuration = Math.random() * 5 + 5 + "s";
  snow.innerText = "❄";
  snowContainer.appendChild(snow);
  setTimeout(()=> snow.remove(), 10000);
}
setInterval(createSnowflake, 200);

// --- Chat logic ---
const chatBox = document.getElementById("chat-box");
const inputSection = document.getElementById("input-section");
const welcomeScreen = document.getElementById("welcome-screen");
const letsChatBtn = document.getElementById("lets-chat");
const closeBtn = document.getElementById("close-btn");

let selectedEmotion = null;

const healingResponses = {
  sad: {
    family: ["I understand that family struggles can weigh heavily on your heart. It’s okay to feel hurt and overwhelmed. Remember, your feelings are valid, and you are allowed to take a moment for yourself. Even small acts of self-care can bring light into your day. You deserve kindness and understanding, both from yourself and from those around you. Things may not be perfect, but healing begins when you acknowledge your emotions and let yourself breathe. Lean on what makes you feel safe and loved. You are not alone."],
    friends: ["Friendships can sometimes bring unexpected pain, and it’s normal to feel sad about it. Your emotions are valid, and it’s okay to take a pause. Remember that every person’s journey is different, and misunderstandings don’t define your worth. Reach out to someone you trust, or even spend a quiet moment reflecting on your feelings. Small steps of self-compassion can ease the heart, and over time, clarity and peace will come. You are seen, you are valued, and your feelings matter deeply. Allow yourself grace and care."],
    job: ["Work and career challenges can weigh heavily on your spirit, and it’s normal to feel overwhelmed. Take a deep breath and remind yourself that your efforts are valuable, even if outcomes seem uncertain. Remember to step back when needed and care for your mental space. Small moments of self-kindness—a walk, a break, or a conversation—can restore your balance. Your feelings are valid, and it’s okay to feel stressed or low. Trust that challenges are temporary, and with patience and care, you will navigate through them."],
    personal: ["Personal struggles are valid. Give yourself grace and time."],
    default: ["I hear you. Feeling sad is okay. Take a moment, breathe, and care for yourself."]
  },
  happy: { default: ["I’m glad you’re happy! Cherish these moments and share your joy."] },
  stressed: { default: ["Stress is tough. Take small steps, breathe, and focus on what you can control."] }
};

function addMessage(message, sender){
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("chat-message", sender==="user"? "user-message":"bot-message");
  chatBox.appendChild(msgDiv);

  if(sender==="bot"){
    let i=0;
    const interval = setInterval(()=>{
      msgDiv.innerText = message.substring(0,i);
      i++;
      if(i>message.length) clearInterval(interval);
    },20);
  }else{
    msgDiv.innerText = message;
  }
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showEmotionButtons(){
  inputSection.innerHTML = `<p class="prompt">How are you feeling today?</p>
    <div id="emotion-buttons" class="buttons-grid">
      <button data-emotion="sad">Sad 😔</button>
      <button data-emotion="happy">Happy 😊</button>
      <button data-emotion="stressed">Stressed 😓</button>
      <button data-emotion="angry">Angry 😡</button>
      <button data-emotion="lonely">Lonely 😔</button>
      <button data-emotion="motivated">Motivated 💪</button>
      <button data-emotion="anxious">Anxious 😰</button>
    </div>`;

  document.querySelectorAll("#emotion-buttons button").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      selectedEmotion = btn.dataset.emotion;
      addMessage(btn.innerText,"user");
      askReason(selectedEmotion);
    });
  });
}

function askReason(emotion){
  addMessage(`You’re feeling ${emotion}. What caused it? (Family, Friends, Job, Personal, or other)`,"bot");
  inputSection.innerHTML = `<input type="text" id="reason-input" placeholder="Type your reason here..." />
    <button id="send-reason">Send</button>`;

  const reasonInput = document.getElementById("reason-input");
  document.getElementById("send-reason").addEventListener("click",()=>{
    const text = reasonInput.value.trim();
    if(!text) return;
    addMessage(text,"user");
    generateHealing(emotion,text);
    showEmotionButtons();
  });

  reasonInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") document.getElementById("send-reason").click();
  });
}

function generateHealing(emotion,reasonText){
  reasonText = reasonText.toLowerCase();
  const responsesObj = healingResponses[emotion] || healingResponses['sad'];
  let matchedKey = "default";

  for(let key in responsesObj){
    if(reasonText.includes(key)){
      matchedKey = key;
      break;
    }
  }

  const responses = responsesObj[matchedKey];
  const response = responses[Math.floor(Math.random()*responses.length)];

  const typingDiv = document.createElement("div");
  typingDiv.classList.add("chat-message","bot-message");
  typingDiv.innerHTML = '<span class="typing"></span><span class="typing"></span><span class="typing"></span>';
  chatBox.appendChild(typingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(()=>{
    chatBox.removeChild(typingDiv);
    addMessage(response,"bot");
  },1500);
}

// --- Welcome / Chat toggles ---
letsChatBtn.addEventListener("click",()=>{
  welcomeScreen.style.display="none";
  closeBtn.style.display="block";
  showEmotionButtons();
});

closeBtn.addEventListener("click",()=>{
  welcomeScreen.style.display="flex";
  closeBtn.style.display="none";
  chatBox.innerHTML="";
  inputSection.innerHTML="";
});
