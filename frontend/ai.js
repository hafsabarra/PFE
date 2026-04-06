document.addEventListener("DOMContentLoaded", () => {

  const aiHTML = `
    <button id="aiBtn">🤖</button>

    <div id="aiBox">
      <div class="ai-header">
     <span id="aiHeaderText">AI Assistant</span>

        <span id="aiClose">✖</span>
      </div>

      <div class="ai-body" id="aiMessages">
      <div class="msg ai-msg" id="aiWelcome">
  👋 Hello! I can help you.
</div>

      </div>

      <div class="ai-footer">
        <input type="text" id="aiInput" placeholder="Ask something...">
        <button id="aiSend">Send</button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", aiHTML);

  const style = document.createElement("style");
style.innerHTML = `

  #aiBtn{
    position:fixed;
    bottom:25px;
    right:25px;
    width:65px;
    height:65px;
    border-radius:50%;
    border:none;
    background:linear-gradient(135deg,#6D28D9,#8B5CF6);
    color:white;
    font-size:26px;
    cursor:pointer;
    box-shadow:0 15px 35px rgba(0,0,0,.3);
    transition:.3s;
    z-index:9999;
  }

  #aiBtn:hover{
    transform:scale(1.1);
  }

  #aiBox{
    position:fixed;
    bottom:105px;
    right:25px;
    width:360px;
    background:white;
    border-radius:22px;
    box-shadow:0 25px 70px rgba(0,0,0,.3);
    display:none;
    flex-direction:column;
    overflow:hidden;
    z-index:9999;
  }

  /* 🌙 DARK MODE SUPPORT */
  body.dark #aiBox{
    background:#1F2937;
    box-shadow:0 25px 70px rgba(0,0,0,.7);
  }

  body.dark .ai-body{
    background:#111827;
    color:#E5E7EB;
  }

  body.dark .ai-msg{
    background:#374151;
    color:white;
  }

  body.dark .ai-footer input{
    background:#1F2937;
    color:white;
  }

  .ai-header{
    padding:18px;
    background:linear-gradient(135deg,#6D28D9,#8B5CF6);
    color:white;
    font-weight:600;
    display:flex;
    justify-content:space-between;
    align-items:center;
  }

  .ai-body{
    padding:16px;
    height:250px;
    overflow:auto;
    background:#f9fafb;
    display:flex;
    flex-direction:column;
    gap:8px;
    font-size:14px;
  }

  .ai-footer{
    display:flex;
    border-top:1px solid #eee;
  }

  body.dark .ai-footer{
    border-top:1px solid #374151;
  }

  .ai-footer input{
    flex:1;
    border:none;
    padding:14px;
    outline:none;
    font-size:14px;
  }

  .ai-footer button{
    border:none;
    background:#6D28D9;
    color:white;
    padding:14px 18px;
    cursor:pointer;
  }

  .msg{
    max-width:80%;
    padding:10px 14px;
    border-radius:14px;
    font-size:13px;
  }

  .user-msg{
    background:#6D28D9;
    color:white;
    align-self:flex-end;
  }

  .ai-msg{
    background:#e5e7eb;
    color:#111827;
    align-self:flex-start;
  }

`;
const aiTexts = {
  fr:{
    header:"Assistant IA",
    welcome:"👋 Bonjour ! Je peux vous aider.",
    placeholder:"Posez une question...",
    send:"Envoyer"
  },
  en:{
    header:"AI Assistant",
    welcome:"👋 Hello! I can help you.",
    placeholder:"Ask something...",
    send:"Send"
  }
};

window.updateAILanguage = function(){

  const lang = localStorage.getItem("lang") || "fr";

  document.getElementById("aiHeaderText").textContent =
    aiTexts[lang].header;

  document.getElementById("aiWelcome").textContent =
    aiTexts[lang].welcome;

  document.getElementById("aiInput").placeholder =
    aiTexts[lang].placeholder;

  document.getElementById("aiSend").textContent =
    aiTexts[lang].send;
}



  document.head.appendChild(style);
  updateAILanguage();


  const aiBtn = document.getElementById("aiBtn");
  const aiBox = document.getElementById("aiBox");
  const aiClose = document.getElementById("aiClose");
  const aiSend = document.getElementById("aiSend");
  const aiInput = document.getElementById("aiInput");
  const aiMessages = document.getElementById("aiMessages");

  aiBtn.onclick = () => aiBox.style.display = "flex";
  aiClose.onclick = () => aiBox.style.display = "none";

  function sendMessage(){
    if(!aiInput.value.trim()) return;

    const userMsg = document.createElement("div");
    userMsg.className = "msg user-msg";
    userMsg.textContent = aiInput.value;
    aiMessages.appendChild(userMsg);

    const aiReply = document.createElement("div");
    aiReply.className = "msg ai-msg";
    aiReply.textContent = "🤖 Thinking...";

    setTimeout(()=>{
      aiMessages.appendChild(aiReply);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    },500);

    aiInput.value="";
  }

  aiSend.onclick = sendMessage;
  aiInput.addEventListener("keypress", e=>{
    if(e.key==="Enter") sendMessage();
  });

});