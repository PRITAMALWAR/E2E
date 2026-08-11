const DAYS = {
  Monday: {
    topic: "Office",
    icon: "💼",
    file: "03-Office-and-Workplace.md",
    desc: "Office & workplace",
  },
  Tuesday: {
    topic: "Friends",
    icon: "👋",
    file: "04-Friends-and-Casual-Talk.md",
    desc: "Casual conversations",
  },
  Wednesday: {
    topic: "Meeting",
    icon: "🗣️",
    file: "Online-Meeting-English.md",
    desc: "Meetings & calls",
  },
  Thursday: {
    topic: "Business",
    icon: "📈",
    file: "15-Professional-Vocabulary-Spoken-English.md",
    desc: "Professional English",
  },
  Friday: {
    topic: "Interview",
    icon: "🎯",
    file: "19-Interview.md",
    desc: "Interview skills",
  },
  Saturday: {
    topic: "Daily life",
    icon: "🏠",
    file: "02-Daily-Conversations.md",
    desc: "Daily conversations",
  },
  Sunday: {
    topic: "Random conversation",
    icon: "🎲",
    file: "25-Storytelling.md",
    desc: "Stories & random talk",
  },
};
const FILES = [
  "01-Basics-and-Greetings.md",
  "02-Daily-Conversations.md",
  "03-Office-and-Workplace.md",
  "04-Friends-and-Casual-Talk.md",
  "05-Phone-Calls.md",
  "06-Group-Discussions.md",
  "07-Questions.md",
  "08-Common-Phrases-and-Vocabulary.md",
  "09-Speech.md",
  "10-Communication.md",
  "11-Celebrity-Spoken-English.md",
  "12-Software-Developer-Spoken-English.md",
  "13-Must-Know-Grammar-Spoken-English.md",
  "14-Must-Know-Vocabulary-Spoken-English.md",
  "15-Professional-Vocabulary-Spoken-English.md",
  "16-Debate-Spoken-English.md",
  "17-Fluency.md",
  "18-Writing-English-Skill.md",
  "19-Interview.md",
  "20-Telephonic-Round.md",
  "21-English-Challenges.md",
  "22-Confidence-Building.md",
  "23-Common-Mistakes.md",
  "24-Situational-English.md",
  "25-Storytelling.md",
  "26-Daily-Practice-Plan-30.md",
  "27-Role-Play.md",
  "28-Thinking-in-English.md",
  "29-Fluency-Without-Grammar-Fear.md",
  "Modals-spoken-need-only.md",
  "Online-Meeting-English.md",
  "README.md",
  "imp.md",
  "explanation-anything-spoken-english.md",
  "it-professional-spoken-english.md",
  "motivation-spicker-trick(speech)-and-vocabulary(top-300).md",
  "p-1.md",
  "p-10.md",
  "p-11.md",
  "p-12.md",
  "p-2.md",
  "p-3.md",
  "p-4.md",
  "p-5.md",
  "p-6.md",
  "p-7.md",
  "p-8.md",
  "p-9.md",
  "sentence-making-trick.md",
  "some-topic.md",
  "spoken-english-need-tense.md",
  "spoken-english-use-adverbs.md",
];
const TEST = [
  [
    "आज मैं अपना English lesson पूरा करूँगा।",
    "Today I'll finish my English lesson.",
  ],
  ["फिर मैं नौकरी के लिए आवेदन करूँगा।", "Then I'll apply for jobs."],
  ["आखिर में मैं टहलने जाऊँगा।", "Finally, I'll go for a walk."],
  ["सुप्रभात, सभी लोग।", "Good morning, everyone."],
  ["शामिल होने के लिए धन्यवाद।", "Thank you for joining."],
  [
    "आज की मीटिंग तीन विषयों पर केंद्रित होगी।",
    "Today's meeting will focus on three topics.",
  ],
  ["पहले मुद्दे से शुरू करते हैं।", "Let's begin with the first item."],
  ["आपकी राय क्या है?", "What's your opinion?"],
  ["क्या किसी के पास कोई और सुझाव है?", "Does anyone have another suggestion?"],
  ["मैं आपकी चिंता समझता हूँ।", "I understand your concern."],
  ["आपकी प्रतिक्रिया के लिए धन्यवाद।", "Thank you for your feedback."],
  [
    "मैं आपकी बात सामने लाने की सराहना करता हूँ।",
    "I appreciate you bringing this to my attention.",
  ],
  ["आइए किसी समाधान पर काम करते हैं।", "Let's work on a solution."],
  [
    "मैं सुनिश्चित करूँगा कि ऐसा दोबारा न हो।",
    "I'll make sure it doesn't happen again.",
  ],
  ["क्या यह बात करने का अच्छा समय है?", "Is this a good time to talk?"],
  ["मैं आपकी प्रतिक्रिया की सराहना करूँगा।", "I'd appreciate your feedback."],
  ["आपको देखकर अच्छा लगा।", "It's great to see you."],
  ["मैं अपना विचार समझाता हूँ।", "Let me explain my idea."],
  ["आप क्या सोचते हैं?", "What do you think?"],
  ["मैं आपके प्रयास की सराहना करता हूँ।", "I appreciate your effort."],
  ["आइए इसे साथ में हल करते हैं।", "Let's solve this together."],
  ["यह एक मूल्यवान विचार है।", "That's a valuable idea."],
  ["क्या आप इसे स्पष्ट कर सकते हैं?", "Could you clarify that, please?"],
  ["बस पुष्टि करने के लिए...", "Just to confirm..."],
  ["मैं आपके दृष्टिकोण की सराहना करता हूँ।", "I appreciate your perspective."],
  ["समझाने के लिए धन्यवाद।", "Thank you for explaining."],
  ["मैं कहूँगा कि...", "I'd say..."],
  ["व्यक्तिगत रूप से...", "Personally..."],
  ["ईमानदारी से कहूँ तो...", "To be honest..."],
  ["शुरुआत में...", "At first..."],
  ["अंत में...", "In the end..."],
  ["मेरा विश्वास है कि ऐसा है क्योंकि...", "I believe so because..."],
  ["एक चुनौती जिसका मैंने सामना किया वह थी...", "One challenge I faced was..."],
  ["इसलिए मैंने तय किया कि...", "So I decided to..."],
  ["इसके परिणामस्वरूप...", "As a result..."],
  ["आप कौन हैं?", "Who are you?"],
  ["आप क्या कर सकते हैं?", "What can you do?"],
  ["आप यहाँ क्यों हैं?", "Why are you here?"],
  ["पहले...", "Earlier..."],
  ["इसलिए मैंने शुरू किया...", "So I started..."],
  ["अब...", "Now..."],
  ["बस इतना ही।", "That's all."],
  ["और कुछ नहीं।", "Nothing else."],
  ["क्या आपके पास हमारे लिए कोई सवाल है?", "Do you have any questions for us?"],
  ["मेरे अनुभव से...", "From my experience..."],
  ["मैंने जो देखा है वह यह है कि...", "What I've noticed is that..."],
  ["एक बात जो मैंने सीखी है वह है...", "One thing I've learned is..."],
  ["साथ ही...", "At the same time..."],
  ["मुख्य बात यह है...", "The key is..."],
  ["ज़रूर।", "Sure."],
  ["बिल्कुल।", "Of course."],
  ["निश्चित रूप से।", "Certainly."],
  ["माफ़ कीजिए, मैं नहीं कर सकता।", "Sorry, I can't."],
  ["यह दिलचस्प है।", "That's interesting."],
  ["सच में?", "Really?"],
  ["बहुत अच्छा लगता है।", "Sounds great."],
  ["यह अद्भुत है।", "That's amazing."],
  ["मैं समझता हूँ।", "I see."],
  ["कोई रास्ता नहीं!", "No way!"],
  ["क्या हुआ?", "What happened?"],
  ["कल आपने क्या किया?", "What did you do yesterday?"],
  ["कल...", "Yesterday..."],
  ["पिछले सप्ताह...", "Last week..."],
  ["आज सुबह...", "This morning..."],
  ["कल रात...", "Last night..."],
  ["दो दिन पहले...", "Two days ago..."],
  ["मैं उत्साहित हूँ।", "I'm excited."],
  ["मुझे गर्व है।", "I'm proud."],
  ["मैं आराम महसूस कर रहा हूँ।", "I'm relaxed."],
  ["मैं चिंतित हूँ।", "I'm worried."],
  ["मैं निराश हूँ।", "I'm disappointed."],
  ["मैं आभारी हूँ।", "I'm grateful."],
  ["मैं जिज्ञासु हूँ।", "I'm curious."],
  ["मैं आत्मविश्वासी हूँ।", "I'm confident."],
  ["अच्छा...", "Well..."],
  ["मुझे सोचने दो...", "Let me think..."],
  ["वास्तव में...", "Actually..."],
  ["यह एक अच्छा सवाल है।", "That's a good question."],
  ["क्या आप इसे दोहरा सकते हैं?", "Could you repeat that?"],
  ["क्या आप धीरे बोल सकते हैं?", "Could you speak more slowly?"],
  ["मैंने ठीक से नहीं सुना।", "I didn't catch that."],
  ["उसका क्या मतलब है?", "What does that mean?"],
  ["आप इसे English में कैसे कहते हैं?", "How do you say that in English?"],
  ["मुझे यकीन नहीं है।", "I'm not sure."],
  ["मैं सीखना चाहता हूँ...", "I'd like to learn..."],
  ["क्योंकि...", "Because..."],
  ["उदाहरण के लिए...", "For example..."],
  ["अभी...", "Right now..."],
  ["भविष्य में...", "In the future..."],
  ["मैं उत्साहित हूँ कि...", "I'm excited to..."],
  ["अचानक...", "Suddenly..."],
  ["कुछ मिनट बाद...", "A few minutes later..."],
  ["मेरे आश्चर्य के लिए...", "To my surprise..."],
  ["सौभाग्य से...", "Luckily..."],
  ["दुर्भाग्य से...", "Unfortunately..."],
  ["हैलो! आप कैसे हैं?", "Hello! How are you?"],
  ["मैं ठीक हूँ, धन्यवाद। और आप?", "I'm good, thanks. And you?"],
  ["आपका दिन कैसा है?", "How's your day?"],
  ["मैं [नाम] हूँ।", "I'm [name]."],
  ["आपसे मिलकर खुशी हुई।", "Nice to meet you!"],
  ["आप कहाँ से हैं?", "Where are you from?"],
  ["आप क्या करते हैं?", "What do you do?"],
  ["मैं एक छात्र हूँ।", "I'm a student."],
  ["कृपया मेरी मदद करें।", "Please help me."],
  ["बहुत धन्यवाद।", "Thank you so much!"],
  ["देरी के लिए माफ़ करें।", "Sorry for the delay."],
  ["वॉशरूम कहाँ है?", "Where is the washroom?"],
  ["कोई बात नहीं।", "No problem."],
  ["काम कैसा चल रहा है?", "How's work?"],
  ["काम अच्छा चल रहा है।", "Work is going well!"],
];
const BOOKS = [
  {
    title: "3000 Daily Use Sentences with Pronunciation",
    hindi: "Hindi + Pronunciation",
    file: "(1) 3000 Daily Use Sentences with Pronunciation (Hindi) - Success Darpan.pdf",
    icon: "🗣️",
  },
  {
    title: "English Grammar Ebook",
    hindi: "Hindi",
    file: "(2) English Grammar Ebook (Hindi) - Success Darpan.pdf",
    icon: "📘",
  },
  {
    title: "Tense with Exercises",
    hindi: "Hindi + Exercises",
    file: "(3) Tense with Exercises (Hindi) - Success Darpan.pdf",
    icon: "⏱️",
  },
  {
    title: "Basic Vocabulary Ebook",
    hindi: "Hindi",
    file: "(4) Basic Voabulary Ebook (Hindi) - Success Darpan.pdf",
    icon: "📚",
  },
  {
    title: "Verb Form Vocabulary",
    hindi: "Hindi Meaning",
    file: "(5) Verb Form Vocab Hindi Meaning (Hindi) - Success Darpan.pdf",
    icon: "🔤",
  },
  {
    title: "Spoken English Ebook",
    hindi: "Hindi",
    file: "(6) Spoken English Ebook (Hindi) - Success Darpan.pdf",
    icon: "🎙️",
  },
];
const bookUrl = (f) => "books/" + encodeURIComponent(f);
function renderBooks() {
  const grid = $("#bookGrid");
  if (!grid) return;
  grid.innerHTML = BOOKS.map(
    (b, i) =>
      `<article class="book-card"><div class="book-cover"><span>${b.icon}</span><small>PDF • BOOK ${i + 1}</small></div><div class="book-body"><h3>${esc(b.title)}</h3><p>${esc(b.hindi)}</p><code>${esc(b.file)}</code><button class="btn primary small" data-book="${i}">Read book →</button></div></article>`,
  ).join("");
  grid
    .querySelectorAll("[data-book]")
    .forEach((btn) => (btn.onclick = () => openBook(+btn.dataset.book)));
}
function openBook(i) {
  const b = BOOKS[i];
  if (!b) return;
  const src = bookUrl(b.file);
  $("#bookTitle").textContent = b.title;
  $("#bookFrame").src = src;
  $("#bookNewTab").href = src;
  $("#bookModal").classList.add("open");
  $("#bookModal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}
function closeBook() {
  $("#bookModal").classList.remove("open");
  $("#bookModal").setAttribute("aria-hidden", "true");
  $("#bookFrame").src = "about:blank";
  document.body.classList.remove("modal-open");
}

const KEY = "e2eDaily.v2",
  DEFAULT = { filesOpened: 0, answered: 0, correct: 0, opened: [], done: [] };
let state = { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || "{}") },
  currentDay = "Monday",
  currentQuestion = 0;
const $ = (s) => document.querySelector(s);
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const norm = (s) =>
  (s || "")
    .toLowerCase()
    .replace(/[.,!?'"“”‘’]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const url = (f) => encodeURI("my file/" + f);

function renderDays() {
  $("#dayGrid").innerHTML = Object.entries(DAYS)
    .map(
      ([day, d]) =>
        `<button class="day-card ${day === currentDay ? "active" : ""}" data-day="${esc(day)}"><div class="day">${day.toUpperCase()}</div><div class="icon">${d.icon}</div><h3>${esc(d.topic)}</h3><p>${esc(d.desc)}</p></button>`,
    )
    .join("");
  document
    .querySelectorAll(".day-card")
    .forEach((b) => (b.onclick = () => openDay(b.dataset.day)));
}
async function openDay(day) {
  currentDay = day;
  renderDays();
  const d = DAYS[day];
  $("#lessonTitle").textContent = `${day} → ${d.topic}`;
  $("#todayLabel").textContent = day.toUpperCase();
  $("#rawLink").href = url(d.file);
  $("#fileMeta").textContent = `my file/${d.file}`;
  await loadMarkdown(d.file);
  if (!state.opened.includes(d.file)) {
    state.opened.push(d.file);
    state.filesOpened++;
    save();
    updateStats();
  }
}
async function loadMarkdown(name) {
  const box = $("#lessonContent");
  box.innerHTML = '<div class="loading">Loading your Markdown file…</div>';
  try {
    const r = await fetch(url(name), { cache: "no-store" });
    if (!r.ok) throw Error(r.status);
    box.innerHTML = md(r.text ? await r.text() : "");
  } catch (e) {
    box.innerHTML = `<div class="loading"><h3>File is in your folder, but the browser blocked local loading.</h3><p>Use a local server for <code>fetch()</code>:</p><p><b>Python:</b> <code>python -m http.server 8000</code></p><p><b>VS Code:</b> Live Server.</p><a class="btn primary small" href="${url(name)}" target="_blank" rel="noopener">Try raw file</a></div>`;
  }
}
function inline(s) {
  let x = esc(s);
  x = x
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  x = x.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>',
  );
  return x;
}
function md(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  let out = "",
    list = null;
  const close = () => {
    if (list) {
      out += `</${list}>`;
      list = null;
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) {
      close();
      continue;
    }
    let h = t.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      close();
      out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
      continue;
    }
    if (/^---+$/.test(t)) {
      close();
      out += "<hr>";
      continue;
    }
    let li = t.match(/^[-*+]\s+(.+)$/);
    if (li) {
      if (list !== "ul") {
        close();
        out += "<ul>";
        list = "ul";
      }
      out += `<li>${inline(li[1])}</li>`;
      continue;
    }
    let oi = t.match(/^\d+\.\s+(.+)$/);
    if (oi) {
      if (list !== "ol") {
        close();
        out += "<ol>";
        list = "ol";
      }
      out += `<li>${inline(oi[1])}</li>`;
      continue;
    }
    if (/^>\s?/.test(t)) {
      close();
      out += `<blockquote>${inline(t.replace(/^>\s?/, ""))}</blockquote>`;
      continue;
    }
    if (t.startsWith("|")) {
      close();
      let c = t
        .split("|")
        .slice(1, -1)
        .map((x) => inline(x.trim()));
      let n = (lines[i + 1] || "").trim();
      if (/^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?$/.test(n)) {
        out +=
          "<table><thead><tr>" +
          c.map((x) => `<th>${x}</th>`).join("") +
          "</tr></thead><tbody>";
        i++;
      } else out += "<tr>" + c.map((x) => `<td>${x}</td>`).join("") + "</tr>";
      continue;
    }
    if (i > 0 && lines[i - 1].trim().startsWith("|") && !t.startsWith("|"))
      out += "</tbody></table>";
    close();
    out += `<p>${inline(t)}</p>`;
  }
  close();
  if (out.includes("<table>") && !out.endsWith("</table>"))
    out += "</tbody></table>";
  return out;
}
function renderFiles(q = "") {
  const list = FILES.filter((f) => f.toLowerCase().includes(q.toLowerCase()));
  $("#fileCount").textContent = list.length + " files";
  $("#fileGrid").innerHTML = list
    .map(
      (f) =>
        `<div class="file-card"><h3>${esc(f.replace(/\.md$/, ""))}</h3><p>my file/${esc(f)}</p><button class="btn ghost small" data-file="${esc(f)}">Open lesson</button></div>`,
    )
    .join("");
  document
    .querySelectorAll("[data-file]")
    .forEach((b) => (b.onclick = () => openAny(b.dataset.file)));
}
async function openAny(name) {
  $("#lessonTitle").textContent = name.replace(/\.md$/, "");
  $("#rawLink").href = url(name);
  $("#fileMeta").textContent = `my file/${name}`;
  await loadMarkdown(name);
  document.querySelector("#lesson").scrollIntoView({ behavior: "smooth" });
  if (!state.opened.includes(name)) {
    state.opened.push(name);
    state.filesOpened++;
    save();
    updateStats();
  }
}
function renderTest() {
  const q = TEST[currentQuestion] || ["", ""];
  $("#testCounter").textContent = `${currentQuestion + 1} / ${TEST.length}`;
  $("#testTopic").textContent = Object.values(DAYS)[currentQuestion % 7].topic;
  $("#question").textContent = q[0];
  $("#answer").value = "";
  $("#hint").textContent = "";
  $("#feedback").textContent = "";
  $("#feedback").className = "feedback";
  $("#testBar").style.width = ((currentQuestion + 1) / TEST.length) * 100 + "%";
  $("#testGrid").innerHTML = TEST.map(
    (_, i) =>
      `<button class="test-dot ${state.done.includes(i) ? "done " : ""}${i === currentQuestion ? "current" : ""}" data-q="${i}">${i + 1}</button>`,
  ).join("");
  document.querySelectorAll(".test-dot").forEach(
    (b) =>
      (b.onclick = () => {
        currentQuestion = +b.dataset.q;
        renderTest();
      }),
  );
}
function check() {
  const answer = norm($("#answer").value),
    target = norm(TEST[currentQuestion][1]);
  if (!answer) {
    $("#feedback").textContent = "पहले English answer लिखो.";
    $("feedback")?.classList.add("bad");
    return;
  }
  state.answered++;
  let ok = answer === target;
  if (ok) {
    state.correct++;
    $("#feedback").textContent = "✓ Correct!";
    $("#feedback").className = "feedback good";
  } else {
    $("#feedback").textContent = "Model answer: " + TEST[currentQuestion][1];
    $("#feedback").className = "feedback bad";
  }
  if (!state.done.includes(currentQuestion)) state.done.push(currentQuestion);
  save();
  updateStats();
  renderTest();
}
function updateStats() {
  const a = state.answered
    ? Math.round((state.correct / state.answered) * 100)
    : 0;
  $("#filesOpened").textContent = state.filesOpened;
  $("#answered").textContent = state.answered;
  $("#correct").textContent = state.correct;
  $("#accuracy").textContent = a + "%";
  $("#heroAccuracy").textContent = a + "%";
}
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$("#closeBook").onclick = closeBook;
$("#bookModal").addEventListener("click", (e) => {
  if (e.target.id === "bookModal") closeBook();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeBook();
});
renderBooks();
$("#hintBtn").onclick = () =>
  ($("#hint").textContent =
    "Hint: " + TEST[currentQuestion][1].split(" ").slice(0, 3).join(" ") + "…");
$("#checkBtn").onclick = check;
$("#nextBtn").onclick = () => {
  currentQuestion = (currentQuestion + 1) % TEST.length;
  renderTest();
};
$("#answer").addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check();
});
$("#fileSearch").oninput = (e) => renderFiles(e.target.value);
$("#resetBtn").onclick = () => {
  if (confirm("Reset E2E - Daily progress?")) {
    state = { ...DEFAULT };
    save();
    updateStats();
    renderTest();
  }
};
$("#speakBtn").onclick = () => {
  const t = $("#lessonContent").innerText.trim();
  if (t) {
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(t.slice(0, 5000)));
  }
};
renderDays();
renderFiles();
renderTest();
updateStats();
openDay(currentDay);
