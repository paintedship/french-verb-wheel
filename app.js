
const modeSelect = document.getElementById("mode");
const practiceSection = document.getElementById("practiceSection");
const studySection = document.getElementById("studySection");

const promptEl = document.getElementById("prompt");
const answerEl = document.getElementById("answer");

let currentAnswer = "";

modeSelect.addEventListener("change", () => {
  if (modeSelect.value === "practice") {
    practiceSection.classList.remove("hidden");
    studySection.classList.add("hidden");
  } else {
    practiceSection.classList.add("hidden");
    studySection.classList.remove("hidden");
  }
});

function filteredVerbs() {
  const group = document.getElementById("groupFilter").value;
  if (group === "all") return verbs;
  return verbs.filter(v => v.group === group);
}

document.getElementById("generateBtn").addEventListener("click", () => {
  const list = filteredVerbs();
  const verb = list[Math.floor(Math.random() * list.length)];
  const tenseKeys = Object.keys(verb.conjugations);
  const tense = tenseKeys[Math.floor(Math.random() * tenseKeys.length)];
  const personIndex = Math.floor(Math.random() * persons.length);

  const english = document.getElementById("showEnglish").checked
    ? ` (${verb.english})`
    : "";

  promptEl.textContent = `${verb.infinitive}${english} — ${persons[personIndex]} — ${tense}`;
  currentAnswer = verb.conjugations[tense][personIndex] || "Not yet added";
  answerEl.textContent = "";
});

document.getElementById("revealBtn").addEventListener("click", () => {
  answerEl.textContent = currentAnswer;
});

const verbSelect = document.getElementById("verbSelect");
const tenseSelect = document.getElementById("tenseSelect");

verbs.forEach(v => {
  const option = document.createElement("option");
  option.value = v.infinitive;
  option.textContent = v.infinitive;
  verbSelect.appendChild(option);
});

tenses.forEach(t => {
  const option = document.createElement("option");
  option.value = t;
  option.textContent = t;
  tenseSelect.appendChild(option);
});

function renderStudy() {
  const verb = verbs.find(v => v.infinitive === verbSelect.value);
  const tense = tenseSelect.value;

  if (!verb || !verb.conjugations[tense]) {
    document.getElementById("studyOutput").innerHTML = "<p>Conjugation not added yet.</p>";
    return;
  }

  let html = `<h3>${verb.infinitive}</h3><table>`;
  persons.forEach((p, i) => {
    html += `<tr><td>${p}</td><td>${verb.conjugations[tense][i]}</td></tr>`;
  });
  html += "</table>";

  document.getElementById("studyOutput").innerHTML = html;
}

verbSelect.addEventListener("change", renderStudy);
tenseSelect.addEventListener("change", renderStudy);

verbSelect.value = verbs[0].infinitive;
tenseSelect.value = tenses[0];
renderStudy();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
