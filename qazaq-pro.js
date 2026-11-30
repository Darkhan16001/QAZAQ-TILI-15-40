"use strict";

const $ = id => document.getElementById(id);
const L = JSON.parse($("lessonData").textContent);
const KEY = "darkhan_qazaq_pro_" + L.id;

const headings = [
  "Басты бет",
  "Тақырыпты түсіндіру",
  "Терең талдау",
  "Қазақ тілі ережесі",
  "Терминдер",
  "Дәптерге конспект",
  "Практикалық жұмыс",
  "Командалық ойын",
  "Интерактивті тақта",
  "Үй тапсырмасы",
  "Қорытынды"
];

const times = [5,12,10,8,10,10,12,7,4,2];

let current = 0;
let scores = [0,0,0];
let questionIndex = 0;
let responses = {};
let choice = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",
    '"':"&quot;","'":"&#39;"
  })[c]);
}

function p(s) {
  return `<p>${esc(s)}</p>`;
}

function photoBlock() {
  if (!L.photo) {
    return `<div class="card">
      <h3>Тақырыпқа байланысты талдау</h3>
      <p>Осы бөлімдегі негізгі ұғымдарды талқылап,
      мысалдарды тақтада көрсетіңдер.</p>
    </div>`;
  }

  return `<figure class="photo-box">
    <img class="photo" src="${esc(L.photo)}"
         alt="${esc(L.category)}"
         loading="lazy"
         onerror="this.closest('figure').style.display='none'">
    <figcaption>Иллюстрациялық фото: Wikimedia Commons.
    Фото нақты тақырыпты таныстыруға арналған.</figcaption>
  </figure>`;
}

function makeQuiz() {
  const qs = [];
  const terms = L.terms;

  terms.forEach((t,i) => {
    const wrong = terms.filter((_,j)=>j!==i)
      .map(x=>x.word);

    qs.push({
      question:`«${t.definition}» анықтамасына қай термин сәйкес?`,
      options:[t.word,...wrong],
      answer:t.word,
      explanation:`${t.word} — ${t.definition}.`
    });
  });

  terms.forEach((t,i) => {
    const wrong = terms.filter((_,j)=>j!==i)
      .map(x=>x.definition);

    qs.push({
      question:`«${t.word}» сөзінің дұрыс анықтамасын тап.`,
      options:[t.definition,...wrong],
      answer:t.definition,
      explanation:`Дұрыс мағынасы: ${t.definition}.`
    });
  });

  terms.forEach((t,i) => {
    const wrong = terms.filter((_,j)=>j!==i)
      .map(x=>x.word);

    qs.push({
      question:`Түсіндірмеге сәйкес кәсіби ұғымды таңда: ${t.definition}.`,
      options:[t.word,...wrong],
      answer:t.word,
      explanation:`Бұл ұғым — ${t.word}.`
    });
  });

  // Әр сұрақтағы жауап нұсқаларының орнын араластыру
  return qs.map((q,index)=>{
    const options = [...q.options];
    let seed = L.id * 97 + index * 31 + 13;

    for (let i=options.length-1;i>0;i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i+1);
      [options[i],options[j]]=[options[j],options[i]];
    }

    return {...q,options};
  });
}

const quiz = makeQuiz();

const nav = headings.map((t,i)=>
  `<button class="nav" data-page="${i}">
    ${i+1}. ${esc(t)}
  </button>`
).join("");

$("menu").innerHTML = nav;

function pageMarkup() {
  const terms = L.terms.map(t=>
    `<div class="term">
      <strong>${esc(t.word)}</strong>
      ${p(t.definition)}
    </div>`
  ).join("");

  const notes = `
    <div class="notes" id="noteText">
      <h2>${esc(L.title)}</h2>
      <h3>1. Негізгі ұғым</h3>
      ${p(L.theory1)}
      <h3>2. Тақырыпты түсіну</h3>
      ${p(L.theory2)}
      <h3>3. Тілдік ереже</h3>
      ${p(L.language)}
      <h3>4. Терминдер</h3>
      <ol>${L.terms.map(t=>
        `<li><b>${esc(t.word)}</b> — ${esc(t.definition)}</li>`
      ).join("")}</ol>
      <h3>5. Қорытынды</h3>
      <p>Тақырыптың негізгі ұғымдарын түсіндіріп,
      ережені мысалмен бекітіңдер.</p>
    </div>`;

  return [
    `<div class="hero">
      <div class="count">ҚАЗАҚ ТІЛІ • 80 МИНУТ</div>
      <h1>${esc(L.title)}</h1>
      <h2>${esc(L.category)}</h2>
      <p>25 оқушы • 3 команда • 12 интерактивті сұрақ</p>
      <button class="btn" data-goto="1">Сабақты бастау →</button>
    </div>
    <div class="grid">
      <div class="card"><h3>Білімдік мақсат</h3>
        <p>Тақырыптағы негізгі ұғымдарды түсіну
        және нақты мысалмен түсіндіру.</p></div>
      <div class="card"><h3>Тілдік мақсат</h3>
        <p>Терминдерді дұрыс қолданып,
        жүйелі ауызша және жазбаша мәтін құрастыру.</p></div>
    </div>
    ${photoBlock()}`,

    `<h1>Тақырыпты түсіндіру</h1>
     <div class="count">12 МИНУТ</div>
     <div class="card"><h2>${esc(L.category)}</h2>
     ${p(L.theory1)}</div>
     ${photoBlock()}
     <div class="card"><h3>Талдау сұрағы</h3>
     <p>Бұл құбылыстың қоғамға немесе күнделікті
     өмірге қандай әсері бар? Мысалмен дәлелде.</p></div>`,

    `<h1>Терең талдау</h1>
     <div class="count">10 МИНУТ</div>
     <div class="card"><h2>Нақты мысалдар мен байланыстар</h2>
     ${p(L.theory2)}</div>
     <div class="card"><h3>Себеп және салдар</h3>
     <p>Бірінші себепті, екінші себепті және
     ықтимал салдарды анықтаңдар. Жауапты
     үш толық сөйлеммен жеткізіңдер.</p></div>`,

    `<h1>Қазақ тілі ережесі</h1>
     <div class="count">8 МИНУТ</div>
     <div class="card"><h2>Ережені түсіндіру</h2>
     ${p(L.language)}</div>
     <div class="card"><h3>Сауатты жазу</h3>
     <p>Тақырып бойынша төрт сөйлем құрастырыңдар.
     Сөйлемдерде жаңа терминдерді қолданыңдар.
     Жазылған сөйлемдердің мағыналық
     және грамматикалық дұрыстығын тексеріңдер.</p></div>`,

    `<h1>Негізгі терминдер</h1>
     <div class="count">10 МИНУТ</div>
     <div class="grid">${terms}</div>
     <div class="card"><h3>Ауызша тапсырма</h3>
     <p>Әр терминге жеке мысал келтіріңдер.
     Екі терминді байланыстырып сөйлем құрастырыңдар.</p></div>`,

    `<h1>Дәптерге конспект</h1>
     <div class="count">10 МИНУТ</div>
     ${notes}
     <button class="btn" id="copyNotes">Конспектіні көшіру</button>
     <button class="btn secondary" onclick="window.print()">
       Басып шығару
     </button>`,

    `<h1>Практикалық жұмыс</h1>
     <div class="count">12 МИНУТ</div>
     <div class="grid">
       <div class="card"><h3>1. Түсіндір</h3>
       <p>${esc(L.theory1)}</p>
       <p>Мәтіннің негізгі ойын екі сөйлеммен жаз.</p></div>
       <div class="card"><h3>2. Салыстыр</h3>
       <p>Тақырыптағы екі ұғымның
       ұқсастығы мен айырмашылығын көрсет.</p></div>
       <div class="card"><h3>3. Терминдерді қолдан</h3>
       <p>${L.terms.map(t=>esc(t.word)).join(", ")}.
       Осы төрт терминмен байланысты мәтін жаз.</p></div>
       <div class="card"><h3>4. Ауызша қорға</h3>
       <p>Өз жауабыңды команда алдында түсіндір.
       Нақты дәлел және мысал келтір.</p></div>
     </div>`,

    `<h1>Командалық ойын</h1>
     <div class="count">12 СҰРАҚ • 3 КОМАНДА</div>
     <div class="team-grid" id="scoreCards"></div>
     <div class="card">
       <h3 id="turnName"></h3>
       <p id="questionCounter"></p>
       <h2 id="questionText"></h2>
       <div id="options"></div>
       <button class="btn" id="checkAnswer">Жауапты тексеру</button>
       <button class="btn secondary" id="nextQuestion">
         Келесі сұрақ →
       </button>
       <p id="feedback"></p>
     </div>`,

    `<h1>Интерактивті тақта</h1>
     <div class="count">МҰҒАЛІМГЕ АРНАЛҒАН</div>
     <div class="card">
       <p>Ережелерді, сөйлемдерді немесе
       тақырыпқа байланысты сызбаларды жазыңдар.</p>
       <div class="tools">
         <button class="btn" id="pen">Қалам</button>
         <button class="btn secondary" id="eraser">Өшіргіш</button>
         <input type="color" id="boardColor" value="#111111">
         <input type="range" id="boardWidth" min="1" max="20" value="4">
         <button class="btn secondary" id="undo">Қайтару</button>
         <button class="btn danger" id="clear">Тазалау</button>
         <button class="btn" id="download">PNG сақтау</button>
       </div>
       <canvas class="board" id="board"></canvas>
     </div>`,

    `<h1>Үй тапсырмасы</h1>
     <div class="card">
       <div id="darkhanUniqueHomework">
         <h2>Үй тапсырмасы</h2>
         <p>Тапсырма жүктелуде...</p>
       </div>
     </div>`,

    `<h1>Сабақ қорытындысы</h1>
     <div class="card">
       <h2>Бүгін не үйрендік?</h2>
       <p>Негізгі ұғымдарды, жаңа терминдерді
       және тілдік ережені қайталаймыз.</p>
       <h3>Қорытынды сұрақтар</h3>
       <ol>
         <li>Тақырыптың негізгі ойы қандай?</li>
         <li>Қандай төрт термин үйрендің?</li>
         <li>Қазақ тілі ережесін қалай қолданамыз?</li>
         <li>Тақырыпты өмірмен қалай байланыстырамыз?</li>
       </ol>
     </div>
     <div class="card">
       <h2 id="winnerText">Ойын нәтижесі</h2>
       <div id="finalScores" class="team-grid"></div>
       <button class="btn danger" id="resetGame">Ойынды тазалау</button>
     </div>
     <div class="credit">BY DARKHAN</div>`
  ];
}

$("pages").innerHTML = pageMarkup().map((s,i)=>
  `<section class="screen" id="page${i}">${s}</section>`
).join("");

function goto(n) {
  current = Math.max(0,Math.min(10,n));

  document.querySelectorAll(".screen").forEach((el,i)=>{
    el.classList.toggle("active",i===current);
  });

  document.querySelectorAll(".nav").forEach((el,i)=>{
    el.classList.toggle("active",i===current);
  });

  $("counter").textContent = `${current+1} / 11`;
  $("previous").disabled = current===0;
  $("next").disabled = current===10;

  if (current===8) {
    requestAnimationFrame(resizeBoard);
  }

  window.scrollTo(0,0);
}

document.querySelectorAll("[data-page]").forEach(btn=>{
  btn.onclick=()=>goto(Number(btn.dataset.page));
});

document.querySelectorAll("[data-goto]").forEach(btn=>{
  btn.onclick=()=>goto(Number(btn.dataset.goto));
});

$("previous").onclick=()=>goto(current-1);
$("next").onclick=()=>goto(current+1);

// 80 минуттық таймер
let timerRemaining = 4800;
let timerHandle = null;

function displayTimer() {
  const m=Math.floor(timerRemaining/60);
  const s=timerRemaining%60;
  $("timer").textContent =
    String(m).padStart(2,"0")+":"+
    String(s).padStart(2,"0");
}

$("startTimer").onclick=()=>{
  if(timerHandle || timerRemaining<=0)return;

  timerHandle=setInterval(()=>{
    timerRemaining=Math.max(0,timerRemaining-1);
    displayTimer();

    if(timerRemaining===0){
      clearInterval(timerHandle);
      timerHandle=null;
    }
  },1000);
};

$("pauseTimer").onclick=()=>{
  clearInterval(timerHandle);
  timerHandle=null;
};

$("resetTimer").onclick=()=>{
  clearInterval(timerHandle);
  timerHandle=null;
  timerRemaining=4800;
  displayTimer();
};

$("fullScreen").onclick=async()=>{
  try {
    if(document.fullscreenElement)
      await document.exitFullscreen();
    else
      await document.documentElement.requestFullscreen();
  } catch(e) {}
};

$("copyNotes").onclick=async()=>{
  const text=$("noteText").innerText;

  try {
    await navigator.clipboard.writeText(text);
    alert("Конспект көшірілді");
  } catch(e) {
    alert("Браузер көшіруге рұқсат бермеді.");
  }
};

// Оқушылар: 25 нөмір, 3 команда 9/8/8
const teams = [
  {name:"1-команда",members:9},
  {name:"2-команда",members:8},
  {name:"3-команда",members:8}
];

try {
  const state=JSON.parse(localStorage.getItem(KEY)||"null");

  if(state &&
     Array.isArray(state.scores) &&
     state.scores.length===3 &&
     state.scores.every(n=>Number.isInteger(n)&&n>=0)) {
    scores=state.scores;
    questionIndex=Math.min(11,Math.max(0,state.questionIndex||0));
    responses=state.responses||{};
  }
} catch(e) {}

function save() {
  localStorage.setItem(KEY,JSON.stringify({
    scores,questionIndex,responses
  }));
}

function renderScores() {
  const html=teams.map((t,i)=>`
    <div class="team">
      <h3>${t.name}</h3>
      <p>${t.members} оқушы</p>
      <div class="points">${scores[i]} ұпай</div>
    </div>
  `).join("");

  $("scoreCards").innerHTML=html;
  $("finalScores").innerHTML=html;

  const max=Math.max(...scores);
  const winners=teams.filter((_,i)=>scores[i]===max);

  $("winnerText").textContent=
    winners.length===1
      ? "🏆 "+winners[0].name+" жеңімпаз"
      : "Командалардың ұпайлары тең";
}

function renderQuestion() {
  const q=quiz[questionIndex];
  const result=responses[questionIndex];

  choice=result ? result.choice : null;

  $("turnName").textContent=
    teams[questionIndex%3].name;

  $("questionCounter").textContent=
    `${questionIndex+1} / 12`;

  $("questionText").textContent=q.question;

  $("options").innerHTML=q.options.map((option,i)=>{
    let cls="choice";

    if(result) {
      if(option===q.answer) cls+=" correct";
      else if(option===result.choice) cls+=" wrong";
    } else if(choice===option) {
      cls+=" selected";
    }

    return `<button class="${cls}" data-option="${i}"
      ${result?"disabled":""}>${esc(option)}</button>`;
  }).join("");

  document.querySelectorAll("[data-option]").forEach(btn=>{
    btn.onclick=()=>{
      choice=q.options[Number(btn.dataset.option)];
      document.querySelectorAll("[data-option]").forEach(b=>{
        b.classList.toggle("selected",b===btn);
      });
    };
  });

  $("checkAnswer").disabled=Boolean(result);
  $("feedback").textContent=result?q.explanation:"Жауапты таңда.";
  $("nextQuestion").textContent=
    questionIndex===11?"Қорытынды →":"Келесі сұрақ →";
}

$("checkAnswer").onclick=()=>{
  if(responses[questionIndex])return;

  if(choice===null){
    $("feedback").textContent="Алдымен бір жауап таңда!";
    return;
  }

  const q=quiz[questionIndex];
  const correct=choice===q.answer;

  responses[questionIndex]={choice,correct};

  if(correct)scores[questionIndex%3]+=3;

  save();
  renderQuestion();
  renderScores();
};

$("nextQuestion").onclick=()=>{
  if(!responses[questionIndex]){
    $("feedback").textContent="Алдымен жауапты тексер!";
    return;
  }

  if(questionIndex===11){
    goto(10);
    return;
  }

  questionIndex++;
  save();
  renderQuestion();
};

$("resetGame").onclick=()=>{
  if(!confirm("Ұпайларды және жауаптарды тазалаймыз ба?"))return;

  scores=[0,0,0];
  responses={};
  questionIndex=0;

  save();
  renderQuestion();
  renderScores();
};

// Интерактивті тақта
const canvas=$("board");
const ctx=canvas.getContext("2d");

let strokes=[];
let activeStroke=null;
let penColor="#111111";
let penWidth=4;
let erase=false;

function resizeBoard() {
  if(!canvas.clientWidth)return;

  const ratio=window.devicePixelRatio||1;

  canvas.width=Math.round(canvas.clientWidth*ratio);
  canvas.height=Math.round(canvas.clientHeight*ratio);

  redraw();
}

function redraw() {
  ctx.fillStyle="white";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  const scale=window.devicePixelRatio||1;

  strokes.forEach(stroke=>{
    ctx.beginPath();
    ctx.strokeStyle=stroke.color;
    ctx.lineWidth=stroke.width*scale;
    ctx.lineCap="round";
    ctx.lineJoin="round";

    stroke.points.forEach((pt,i)=>{
      const x=pt.x*canvas.width;
      const y=pt.y*canvas.height;

      if(i===0)ctx.moveTo(x,y);
      else ctx.lineTo(x,y);
    });

    if(stroke.points.length===1){
      const pt=stroke.points[0];
      ctx.lineTo(pt.x*canvas.width+.1,
                 pt.y*canvas.height+.1);
    }

    ctx.stroke();
  });
}

function point(e) {
  const rect=canvas.getBoundingClientRect();

  return {
    x:(e.clientX-rect.left)/rect.width,
    y:(e.clientY-rect.top)/rect.height
  };
}

canvas.addEventListener("pointerdown",e=>{
  canvas.setPointerCapture(e.pointerId);

  activeStroke={
    color:erase?"white":penColor,
    width:erase?25:penWidth,
    points:[point(e)]
  };

  strokes.push(activeStroke);
  redraw();
});

canvas.addEventListener("pointermove",e=>{
  if(!activeStroke)return;
  activeStroke.points.push(point(e));
  redraw();
});

canvas.addEventListener("pointerup",()=>activeStroke=null);
canvas.addEventListener("pointercancel",()=>activeStroke=null);

$("pen").onclick=()=>erase=false;
$("eraser").onclick=()=>erase=true;

$("boardColor").oninput=e=>{
  penColor=e.target.value;
  erase=false;
};

$("boardWidth").oninput=e=>{
  penWidth=Number(e.target.value);
};

$("undo").onclick=()=>{
  strokes.pop();
  redraw();
};

$("clear").onclick=()=>{
  if(!confirm("Тақтаны тазалаймыз ба?"))return;
  strokes=[];
  redraw();
};

$("download").onclick=()=>{
  const a=document.createElement("a");
  a.href=canvas.toDataURL("image/png");
  a.download="qazaq_tili_"+L.id+"_taqta.png";
  a.click();
};

window.addEventListener("resize",()=>{
  if(current===8)resizeBoard();
});

displayTimer();
renderScores();
renderQuestion();
goto(0);