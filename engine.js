    const userWord = document.getElementById("userWord");
    const recordBtn = document.getElementById("recordBtn");
    const stopRecordBtn = document.getElementById("stopRecordBtn");
    const curseOutput = document.getElementById("curseOutput");
    const copyIcon = document.getElementById("copyIcon");
    const copyBtn = document.getElementById("copyBtn");
    const speakBtn = document.getElementById("speakBtn");
    const stopSpeakBtn = document.getElementById("stopSpeakBtn");
    const shareBtn = document.getElementById("shareBtn");
    const downloadBtn = document.getElementById("downloadBtn");
    const voiceSelect = document.getElementById("voiceSelect");
    const rateSelect = document.getElementById("rateSelect");
    const statusEl = document.getElementById("status");
    const styleButtons = {
      funny: document.getElementById("styleFunny"),
      dark: document.getElementById("styleDark"),
      fantasy: document.getElementById("styleFantasy"),
      savage: document.getElementById("styleSavage"),
    };
    const randomBtn = document.getElementById("randomBtn");

    let currentStyle = "funny";
    let voices = [];
    let recognition = null;
    let isRecording = false;

    function status(text){statusEl.hidden=/^(Classified |Random curse generated)/.test(text); statusEl.textContent=text;}

    function generateCurse(forceRandom=false){
      statusEl.hidden=true;
      game.generate(forceRandom ? '' : userWord.value.trim().slice(0,48),currentStyle);
    }

    function setStyle(style){
      currentStyle = style;
      Object.entries(styleButtons).forEach(([name, btn]) => btn.classList.toggle("active", name === style));
      generateCurse();
    }

    Object.entries(styleButtons).forEach(([name, btn]) => btn.addEventListener("click", () => setStyle(name)));
    document.getElementById('generateBtn').addEventListener('click',()=>generateCurse());
    randomBtn.addEventListener("click", () => generateCurse(true));

    userWord.addEventListener("keydown", (e) => {
      if (e.key === "Enter") generateCurse();
    });

    copyIcon.addEventListener("click", copyText);
    copyBtn.addEventListener("click", copyText);

    async function copyText(){
      try{
        await navigator.clipboard.writeText(curseOutput.textContent);
        status("Curse copied.");
      } catch {
        status("Copy failed.");
      }
    }

    if ("speechSynthesis" in window){
      function loadVoices(){
        voices = speechSynthesis.getVoices();
        voiceSelect.innerHTML = "";
        if (!voices.length){
          voiceSelect.innerHTML = '<option value="">Default voice</option>';
          return;
        }
        voices.forEach((voice, index) => {
          const opt = document.createElement("option");
          opt.value = index;
          opt.textContent = `${voice.name} (${voice.lang})`;
          voiceSelect.appendChild(opt);
        });
      }
      loadVoices();
      speechSynthesis.onvoiceschanged = loadVoices;
    } else {
      voiceSelect.innerHTML = '<option value="">Speech not supported</option>';
    }

    speakBtn.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(curseOutput.textContent);
      const selected = voices[Number(voiceSelect.value)];
      if (selected) utter.voice = selected;
      game.voice(utter);
      utter.onstart = () => {stopSpeakBtn.hidden=false;speakBtn.hidden=true;};
      utter.onend = utter.onerror = () => {stopSpeakBtn.hidden=true;speakBtn.hidden=false;};
      speechSynthesis.speak(utter);
    });

    stopSpeakBtn.addEventListener("click", () => {
      if ("speechSynthesis" in window){
        speechSynthesis.cancel();
        stopSpeakBtn.hidden=true;speakBtn.hidden=false;status("Speech stopped.");
      }
    });

    shareBtn.addEventListener("click", async () => {
      const text = curseOutput.textContent;
      if (navigator.share){
        try{
          await navigator.share({ title: "Funny Curse Generator", text });
          status("Shared.");
        } catch {
          status("Share cancelled.");
        }
      } else {
        await copyText();
      }
    });

    downloadBtn.addEventListener("click", () => {
      const blob = new Blob([curseOutput.textContent], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "curse.txt";
      a.click();
      URL.revokeObjectURL(url);
      status("Downloaded curse as text file.");
    });

    function setupRecognition(){
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR){
        recordBtn.disabled = true;
        stopRecordBtn.disabled = true;
        status("Speech recognition is not supported in this browser.");
        return;
      }
      recognition = new SR();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isRecording = true;recordBtn.hidden=true;stopRecordBtn.hidden=false;
        status("Listening...");
      };
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        userWord.value = transcript.slice(0,48);
        generateCurse();
        status(`Heard: "${transcript}"`);
      };
      recognition.onerror = (event) => status(`Recording error: ${event.error}`);
      recognition.onend = () => { isRecording = false;recordBtn.hidden=false;stopRecordBtn.hidden=true; };
    }

    setupRecognition();

    recordBtn.addEventListener("click", () => {
      if (!recognition || isRecording) return;
      recognition.start();
    });

    stopRecordBtn.addEventListener("click", () => {
      if (recognition && isRecording){
        recognition.stop();
        status("Recording stopped.");
      }
    });

    game.start();
  