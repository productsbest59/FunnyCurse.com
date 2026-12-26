const engines = {
      funny: {
        adjectives: ["moldy","greasy","suspicious","dusty","soggy","crooked","whiny","squeaky","bewildered","tragic","wobbly","stale","lumpy","questionable","grumpy","feral","smug","tiny","dramatic","chaotic","awkward","noisy","giggling","unwashed","petty"],
        entities: ["goblin","goose","pigeon","hamster","toad","wizard","sock","teapot","ferret","crow","donkey","gnome","muffin","skeleton","cabbage","rat","llama","turnip","weasel","shoe","pickle","ghost","parrot","bucket"],
        verbs: ["steal","judge","mock","follow","confuse","trip","hex","bother","chase","ruin","misplace","betray","boop","nibble","sabotage","question","annoy","harass"],
        objects: ["shoelaces","coffee","Wi-Fi","charger","pillow","toast","umbrella","soup","calendar","laundry","left sock","headphones","sandwich","remote","keyboard","fortune","pizza","phone battery","dignity","snacks"],
        endings: ["for seven gloomy Tuesdays","until the geese forgive you","before your tea goes cold","while the moon rolls its eyes","in front of all the neighborhood cats","while your snacks vanish mysteriously","and may nobody explain why","until your charger works only at one angle"],
        templatesRandom: [
          "May a {adj} {entity} {verb} your {object} {ending}.",
          "By the {adj} moon, may a {entity} {verb} your {object} {ending}.",
          "Let a thousand {adj} {entity}s {verb} your {object} {ending}.",
          "May your {object} attract one deeply {adj} {entity} {ending}."
        ],
        wordTemplates: {
          food: ["May your {word} betray you at the exact moment you need dignity most.","Let the curse of the {adj} {word} ruin your evening {ending}."],
          title: ["May the title of {word} be mocked by every {adj} {entity} in sight.","Let {word} rule only chaos, crumbs, and secondhand embarrassment."],
          darkthing: ["May your {word} glow with the energy of one deeply {adj} mistake.","Let the {adj} {word} drift into your week and misplace your {object}."],
          animal: ["May your {word} develop opinions about your {object} {ending}.","Let a {adj} {word} judge your choices with unbearable confidence."],
          abstract: ["May your {word} abandon you halfway through your finest speech.","Let your {word} trip over a {adj} {entity} and ruin your {object}."],
          object: ["May your {word} fail you when your confidence is at its weakest.","Let your {adj} {word} become the reason your {object} disappears."]
        }
      },
      dark: {
        adjectives: ["ashen","bleak","rotting","hollow","blackened","grim","sorrowful","sunless","vile","mourning","nameless","withered","silent","haunted","ruined","midnight","cold","pale","ravenous","ironbound","dreadful","shattered"],
        entities: ["shadow","wraith","crow","grave","thorn","specter","raven","fog","crypt","moon","skull","reaper","echo","serpent","smoke","night","omen","bone","storm","veil","void","lantern"],
        verbs: ["swallow","haunt","stalk","shroud","blacken","drain","smother","claim","rot","bind","darken","erase","devour","silence","bury","fracture","poison"],
        objects: ["name","fortune","sleep","path","voice","hope","fire","house","memory","luck","mirror","doorway","future","dreams","peace","days","strength","steps","heart","dawn"],
        endings: ["before the seventh bell","until the crows fall silent","beneath a sky without mercy","for as long as the grave remembers","until the last candle dies","and let no dawn comfort you","through every restless midnight","until your shadow forgets you"],
        templatesRandom: [
          "May the {adj} {entity} {verb} your {object} {ending}.",
          "By ash and iron, let the {adj} {entity} {verb} your {object} {ending}.",
          "Let the {adj} {entity} rise and {verb} your {object} {ending}."
        ],
        wordTemplates: {
          food: ["May your {word} rot before your triumph begins {ending}.","Let the {adj} curse of the {word} seep into your {object}."],
          title: ["May the name of {word} be carried into the crypt by a {adj} wind.","Let {word} reign only over ashes, regret, and the bones of ambition."],
          darkthing: ["May your {word} awaken and {verb} your {object} {ending}.","Let the omen of the {adj} {word} drag your {object} beneath the veil."],
          animal: ["May the {adj} {word} stalk your {object} {ending}.","Let the {word} carry a {adj} curse into your house {ending}."],
          abstract: ["May your {word} abandon you at the edge of dawn {ending}.","Let {word} become the door through which the {adj} {entity} enters."],
          object: ["May your {word} fracture under the gaze of a {adj} moon.","Let your {word} be claimed by the {adj} {entity} {ending}."]
        }
      },
      fantasy: {
        adjectives: ["ancient","arcane","forgotten","silvered","enchanted","elder","runed","golden","stormborn","moonlit","mythic","crimson","sacred","wandering","fey","dragon-cursed","starlit","sapphire","eldritch","royal","hidden","thornbound"],
        entities: ["dragon","sorcerer","griffin","oracle","witch","phoenix","titan","fae","rune","king","queen","forest spirit","moon wolf","wyvern","giant","spellbook","crown","throne","knight","orb","unicorn","basilisk","mage","seer"],
        verbs: ["summon","doom","brand","charm","enchant","awaken","scatter","twist","seal","mark","curse","darken","fracture","call","deny","test","chase","transform","bind"],
        objects: ["kingdom","banner","sword","destiny","house","crown","journey","road","fortune","lineage","campfire","quest","shield","vault","name","oath","garden","tower","hall","compass"],
        endings: ["until the last star falls","before the high king wakes","under the gaze of the old gods","through seven cursed realms","until the enchanted river runs dry","beyond the black gate","while the dragons circle overhead","before the final rune is broken"],
        templatesRandom: [
          "May the {adj} {entity} {verb} your {object} {ending}.",
          "By crown and rune, let the {adj} {entity} {verb} your {object} {ending}.",
          "May your {object} be marked by a {adj} {entity} {ending}.",
          "Under elder skies, may the {adj} {entity} {verb} your {object} {ending}."
        ],
        wordTemplates: {
          food: ["May your {word} be offered to a {adj} dragon before the feast begins.","Let the {adj} {word} become an omen over your {object} {ending}."],
          title: ["May {word} sit upon a throne of splinters and broken oaths.","Let the banner of {word} fall before the {adj} {entity} {ending}."],
          darkthing: ["May your {word} awaken beneath the old stars and {verb} your {object}.","Let the {adj} {word} summon one {entity} from the hidden gate."],
          animal: ["May the {adj} {word} guard your road only to lead you astray.","Let the {word} carry a royal curse across your {object} {ending}."],
          abstract: ["May your {word} be weighed by the old gods and found wanting.","Let {word} become the map to your {adj} downfall {ending}."],
          object: ["May your {word} be marked with an elder rune of misfortune.","Let your {adj} {word} call down a {entity} upon your {object}."]
        }
      },
      savage: {
        adjectives: ["pathetic","ragged","clownish","busted","embarrassing","cheap","spineless","crooked","tragic","off-brand","dusty","worn-out","paper-thin","flimsy","laughable","cracked","bootleg","second-rate","miserable","sad","doomed","weak"],
        entities: ["ego","excuse","reputation","attitude","mirror","timeline","group chat","reflection","career","confidence","style","luck","taste","audacity","comeback","weekend","delusion","drama","karma","shadow"],
        verbs: ["expose","wreck","drag","humble","fold","erase","roast","collapse","doom","break","betray","ruin","shake","mock","flatten","bury","stun","shatter"],
        objects: ["confidence","plans","style","favorite shirt","big moment","phone battery","week","wallet","dreams","reputation","comeback","timeline","evening","luck","vibes","makeup","outfit","playlist","date","self-respect"],
        endings: ["before anybody takes you seriously","in front of everyone who matters","while the universe watches","and let the group chat remember","until your reflection apologizes","before your big entrance lands flat","with perfect comic timing","and may karma enjoy the show"],
        templatesRandom: [
          "May your {adj} {entity} {verb} your {object} {ending}.",
          "Let your own {adj} {entity} {verb} your {object} {ending}.",
          "May the universe take one look at your {adj} {entity} and {verb} your {object} {ending}.",
          "I curse your {object}: may your {adj} {entity} {verb} it {ending}."
        ],
        wordTemplates: {
          food: ["May your {word} ruin your entire vibe with perfect timing.","Let your {adj} {word} expose your taste in front of everybody."],
          title: ["May {word} lead only bad decisions and weaker excuses.","Let the name of {word} get dragged by your own {adj} ego."],
          darkthing: ["May your {word} reveal the exact shape of your worst idea.","Let the {adj} {word} wreck your {object} {ending}."],
          animal: ["May the {adj} {word} judge your life harder than your mirror does.","Let your {word} expose your {object} {ending}."],
          abstract: ["May your {word} leave you right before your big moment.","Let {word} personally wreck your {object} {ending}."],
          object: ["May your {word} fail exactly when your confidence gets loud.","Let your {adj} {word} humble your {object} {ending}."]
        }
      }
    };

    const classifiers = {
      food: ["banana","pizza","bread","apple","cake","burger","coffee","tea","soup","toast","sandwich","muffin","cookie","pasta","pickle","potato","taco"],
      title: ["king","queen","lord","lady","prince","princess","duke","baron","knight","mage","wizard","priest","warrior","captain","doctor","professor","master"],
      darkthing: ["shadow","blood","skull","grave","crypt","void","bone","moon","ghost","wraith","omen","dagger","coffin","smoke","night","curse","specter","raven"],
      animal: ["wolf","goose","crow","pigeon","rat","serpent","dragon","hamster","toad","llama","donkey","ferret","beetle","parrot","duck","basilisk","griffin","weasel"],
      abstract: ["love","hope","fear","luck","destiny","glory","honor","faith","pride","memory","peace","chaos","fortune","doom","joy","grief","rage","silence"]
    };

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

    function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
    function capitalize(str){ return str.charAt(0).toUpperCase() + str.slice(1); }
    function status(text){statusEl.hidden=/^(Classified |Random curse generated)/.test(text); statusEl.textContent=text;}

    function classifyWord(word){
      const clean = word.trim().toLowerCase();
      if (!clean) return "object";
      for (const [type, words] of Object.entries(classifiers)) if (words.includes(clean)) return type;
      if (/king|queen|lord|prince|wizard|mage|captain|doctor|sir|lady/.test(clean)) return "title";
      if (/shadow|blood|grave|skull|bone|void|ghost|night|crypt|curse/.test(clean)) return "darkthing";
      if (/wolf|crow|goose|rat|dragon|toad|duck|snake|serpent|dog|cat/.test(clean)) return "animal";
      if (/cake|bread|pizza|apple|burger|tea|coffee|cookie|soup|toast/.test(clean)) return "food";
      if (/love|hope|faith|pride|fear|luck|destiny|glory|chaos|honor/.test(clean)) return "abstract";
      return "object";
    }

    function fillTemplate(template, bank, word = ""){
      const replacements = {
        "{adj}": pick(bank.adjectives),
        "{entity}": pick(bank.entities),
        "{verb}": pick(bank.verbs),
        "{object}": pick(bank.objects),
        "{ending}": pick(bank.endings),
        "{word}": word.trim()
      };
      let out = template;
      Object.keys(replacements).forEach(key => out = out.replaceAll(key, ()=>replacements[key]));
      return capitalize(out);
    }

    function generateCurse(forceRandom = false){
      const bank = engines[currentStyle];
      const word = userWord.value.trim().slice(0,48);
      let result = "";

      if (!forceRandom && word){
        const category = classifyWord(word);
        const templates = bank.wordTemplates[category] || bank.wordTemplates.object;
        result = fillTemplate(pick(templates), bank, word);
        status(`Classified "${word}" as ${category}.`);
      } else {
        result = fillTemplate(pick(bank.templatesRandom), bank);
        status("Random curse generated.");
      }

      game.generate(result,forceRandom ? "" : word,currentStyle);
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
  