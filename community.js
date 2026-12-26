
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
  import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    query,
    orderBy,
    limit,
    onSnapshot,
    doc,
    runTransaction
  } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyAlnv38mj6JO_P69VnX8DoSEzOCgGuEpBw",
    authDomain: "funnycurse.firebaseapp.com",
    projectId: "funnycurse",
    storageBucket: "funnycurse.firebasestorage.app",
    messagingSenderId: "820746015432",
    appId: "1:820746015432:web:44b6e067158f7281ee8bfd"
  };

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  const bannedWords = [
    "fuck","shit","bitch","cunt","nigger","rape","kill","suicide","nazi","terror",
    "dick","pussy","asshole","motherfucker","bastard","slut","whore"
  ];

  const REACTIONS = [
    { key: "laugh", emoji: "🤣" },
    { key: "eyeroll", emoji: "😒" },
    { key: "like", emoji: "👍" },
    { key: "love", emoji: "❤️" }
  ];

  const SUBMIT_KEY = "funnycurse_last_submit";
  const VOTES_KEY = "funnycurse_reaction_votes";
  const COOLDOWN = 24 * 60 * 60 * 1000;

  function normalizeText(value) {
    return value.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  }

  function findBlockedWord(value) {
    const normalized = normalizeText(value);
    return bannedWords.find(word => normalized.includes(word)) || "";
  }

  function getStoredVotes() {
    try {
      return JSON.parse(localStorage.getItem(VOTES_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function setStoredVotes(votes) {
    localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
  }

  function getRemainingCooldown() {
    const last = parseInt(localStorage.getItem(SUBMIT_KEY) || "0", 10);
    if (!last) return 0;
    return Math.max(0, COOLDOWN - (Date.now() - last));
  }

  function formatRemaining(ms) {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  }

  function updateCooldownUI() {
    const status = document.getElementById("curseSubmitStatus");
    const button = document.getElementById("publishCurseBtn");
    const remaining = getRemainingCooldown();

    if (!status || !button) return;

    if (remaining > 0) {
      status.textContent = `You can submit again in ${formatRemaining(remaining)}.`;
      status.dataset.mode = "cooldown";
      button.disabled = true;
    } else {
      if (status.dataset.mode === "cooldown") {
        status.textContent = "";
      }
      button.disabled = false;
    }
  }

  function updateLiveFilterState() {
    const input = document.getElementById("userFunnyCurse");
    const hint = document.getElementById("curseLiveHint");
    const button = document.getElementById("publishCurseBtn");
    if (!input || !hint || !button) return;

    const text = input.value.trim();
    const blockedWord = findBlockedWord(text);
    const cooldownActive = getRemainingCooldown() > 0;

    hint.classList.remove("ok", "bad");

    if (!text) {
      hint.textContent = "Type a funny clean curse. It will publish instantly if it passes the live filter.";
      button.disabled = cooldownActive;
      return;
    }

    if (text.length < 5) {
      hint.textContent = "Too short. Make it funnier 😅";
      hint.classList.add("bad");
      button.disabled = true;
      return;
    }

    if (blockedWord) {
      hint.textContent = `Blocked word detected: "${blockedWord}"`;
      hint.classList.add("bad");
      button.disabled = true;
      return;
    }

    hint.textContent = "Looks good, ready to publish 😈";
    hint.classList.add("ok");
    button.disabled = cooldownActive;
  }

  function escapeHtml(value, isId=false) {
    return (isId ? String(value) : String(value).replace(/[\u2013\u2014]/g,"-"))
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderCurseCard(id, data) {
    const votes = getStoredVotes();
    const activeReaction = votes[id] || "";
    const alreadyReacted = !!activeReaction;
    const reactions = data.reactions || {};
    const reactionButtons = REACTIONS.map(item => {
      const count = Number(reactions[item.key] || 0);
      const activeClass = activeReaction === item.key ? " active" : "";
      const disabledAttr = alreadyReacted ? " disabled aria-disabled=\"true\"" : "";
      return `<button type="button" class="reaction-btn${activeClass}" data-doc-id="${escapeHtml(id, true)}" data-reaction="${item.key}"${disabledAttr}>${item.emoji} <span>${count}</span></button>`;
    }).join("");

    return `
      <article class="community-card">
        <p class="community-card-text">“${escapeHtml(data.text || "")}”</p>
        <div class="community-card-meta">- ${escapeHtml(data.nickname || "Anonymous")}</div>
        <div class="community-reactions">${reactionButtons}</div>
      </article>
    `;
  }

  function bindReactionButtons(container=document) {
    container.querySelectorAll(".reaction-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const docId = btn.dataset.docId;
        const newReaction = btn.dataset.reaction;
        const votes = getStoredVotes();
        const oldReaction = votes[docId] || "";

        if (!docId || !newReaction || oldReaction || btn.disabled || btn.dataset.pending === "1") return;

        btn.dataset.pending = "1";

        try {
          const ref = doc(db, "userCurses", docId);
          await runTransaction(db, async (transaction) => {
            const snap = await transaction.get(ref);
            if (!snap.exists()) throw Error("Removed");

            const data = snap.data();
            const reactions = Object.assign({
              laugh: 0,
              eyeroll: 0,
              like: 0,
              love: 0
            }, data.reactions || {});

            reactions[newReaction] = Number(reactions[newReaction] || 0) + 1;

            transaction.update(ref, { reactions });
          });

          votes[docId] = newReaction;
          setStoredVotes(votes);
          window.dispatchEvent(new CustomEvent("reactionSaved",{detail:docId}));

          document.querySelectorAll(`.reaction-btn[data-doc-id="${CSS.escape(docId)}"]`).forEach(button => {
            button.disabled = true;
            button.setAttribute("aria-disabled", "true");
            if (button.dataset.reaction === newReaction) {
              button.classList.add("active");
            }
          });
        } catch (error) {
          window.dispatchEvent(new CustomEvent("reactionFailed",{detail:docId}));
          console.error(error);
        } finally {
          btn.dataset.pending = "0";
        }
      });
    });
  }

  window.submitFunnyCurse = async function () {
    const input = document.getElementById("userFunnyCurse");
    const nickname = document.getElementById("userNickname");
    const status = document.getElementById("curseSubmitStatus");
    if (!input || !nickname || !status) return;

    const text = input.value.trim();
    const name = nickname.value.trim();
    const blockedWord = findBlockedWord(text);
    const remaining = getRemainingCooldown();

    if (!text) {
      status.textContent = "Write something first 😈";
      status.dataset.mode = "error";
      return;
    }

    if (text.length < 5) {
      status.textContent = "Too short. Make it funnier 😅";
      status.dataset.mode = "error";
      return;
    }

    if (blockedWord) {
      status.textContent = "Please keep it funny and clean.";
      status.dataset.mode = "error";
      return;
    }

    if (remaining > 0) {
      status.textContent = `You can submit again in ${formatRemaining(remaining)}.`;
      status.dataset.mode = "cooldown";
      updateCooldownUI();
      return;
    }

    try {
      await addDoc(collection(db, "userCurses"), {
        text,
        nickname: name || "Anonymous",
        createdAt: serverTimestamp(),
        reactions: {
          laugh: 0,
          eyeroll: 0,
          like: 0,
          love: 0
        }
      });

      localStorage.setItem(SUBMIT_KEY, String(Date.now()));
      input.value = "";
      nickname.value = "";
      status.textContent = "Published 😈";
      status.dataset.mode = "cooldown";
      updateLiveFilterState();
      updateCooldownUI();
    } catch (e) {
      console.error(e);
      status.textContent = "Something went wrong. Try again.";
      status.dataset.mode = "error";
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("userFunnyCurse");
    if (input) {
      input.addEventListener("input", updateLiveFilterState);
    }

    updateCooldownUI();
    updateLiveFilterState();
    setInterval(updateCooldownUI, 60000);

    const list = document.getElementById("communityCursesList");

    const latest=document.querySelector('#latest'),hall=document.querySelector('#hall'),more=document.querySelector('#more')
    list.after(more)
    let posts=[],ranked=false,shown=12
    function draw(){
      latest.setAttribute('aria-pressed',!ranked)
      hall.setAttribute('aria-pressed',ranked)
      const rows=posts.slice()
      if(ranked)rows.sort((a,b)=>Number(b.data().reactions?.laugh||0)-Number(a.data().reactions?.laugh||0))
      document.querySelector('#ranking').textContent=ranked?'Ranked by laughs, including battle votes.':'Newest first'
      list.innerHTML=rows.slice(0,shown).map(row=>renderCurseCard(row.id,row.data())).join('')||'No community curses yet.'
      more.hidden=shown>=rows.length
      bindReactionButtons()
    }
    latest.onclick=()=>{ranked=false;shown=12;draw()}
    hall.onclick=()=>{ranked=true;shown=12;draw()}
    more.onclick=()=>{shown+=12;draw()}
    onSnapshot(query(collection(db,'userCurses'),orderBy('createdAt','desc')),snapshot=>{
      posts=snapshot.docs
      draw()
      game.feed(posts.map(d=>({id:d.id,text:d.data().text})),getStoredVotes())
    },()=>{list.textContent='Community unavailable. Please try again later.'})
    window.addEventListener('reactionSaved',draw)
    window.voteForCurse=id=>{
      const votes=getStoredVotes()
      if(votes[id])return false
      const el=document.querySelector('.reaction-btn[data-doc-id="'+CSS.escape(id)+'"][data-reaction="laugh"]')
      if(el){if(el.disabled||el.dataset.pending==='1')return false;el.click();return true}
      const post=posts.find(d=>d.id===id)
      if(!post)return false
      const container=document.createElement('div')
      container.innerHTML=renderCurseCard(id,post.data())
      bindReactionButtons(container)
      container.querySelector('[data-reaction="laugh"]').click()
      return true
    }
  });
