const questions = [
  { key: "photo", section: "प्रोफाइल", label: "फोटो अपलोड करा", type: "file", accept: "image/*", hint: "ऐच्छिक. पासपोर्ट साईज फोटो उत्तम." },
  { key: "fullName", section: "प्रोफाइल", label: "पूर्ण नाव", type: "text", placeholder: "उदा. भैरुबा बळीराम चव्हाण" },
  { key: "gender", section: "प्रोफाइल", label: "लिंग", type: "select", options: ["पुरुष", "स्त्री", "इतर"] },
  { key: "birthDate", section: "वैयक्तिक माहिती", label: "जन्म तारीख", type: "date" },
  { key: "birthTime", section: "वैयक्तिक माहिती", label: "जन्म वेळ", type: "text", placeholder: "उदा. रविवार सकाळी ११:०५" },
  { key: "height", section: "वैयक्तिक माहिती", label: "उंची", type: "text", placeholder: "उदा. ५' ६\"" },
  { key: "complexion", section: "वैयक्तिक माहिती", label: "वर्ण", type: "text", placeholder: "उदा. सावळा" },
  { key: "bloodGroup", section: "वैयक्तिक माहिती", label: "रक्तगट", type: "text", placeholder: "उदा. O+ve" },
  { key: "maritalStatus", section: "वैयक्तिक माहिती", label: "वैवाहिक स्थिती", type: "select", options: ["अविवाहित", "घटस्फोटित", "विधुर", "विधवा"] },
  { key: "children", section: "वैयक्तिक माहिती", label: "मुले", type: "number", placeholder: "उदा. 0" },

  { key: "rashi", section: "ज्योतिष माहिती", label: "रास", type: "text", placeholder: "उदा. मेष" },
  { key: "nakshatra", section: "ज्योतिष माहिती", label: "नक्षत्र", type: "text", placeholder: "उदा. अश्विनी" },
  { key: "nadi", section: "ज्योतिष माहिती", label: "नाडी", type: "text", placeholder: "उदा. आद्य" },
  { key: "gan", section: "ज्योतिष माहिती", label: "गण", type: "text", placeholder: "उदा. देव" },
  { key: "gotra", section: "ज्योतिष माहिती", label: "गोत्र", type: "text", placeholder: "उदा. कश्यप" },
  { key: "kul", section: "ज्योतिष माहिती", label: "जात / समाज", type: "text", placeholder: "उदा. ९६ कुळी मराठा" },
  { key: "devak", section: "ज्योतिष माहिती", label: "देवक", type: "text", placeholder: "उदा. वेल" },
  { key: "kuldaivat", section: "ज्योतिष माहिती", label: "कुलदैवत", type: "text", placeholder: "उदा. भैरोबा (सोनारी)" },

  { key: "education", section: "शिक्षण व नोकरी", label: "शिक्षण", type: "text", placeholder: "उदा. B.Com" },
  { key: "occupation", section: "शिक्षण व नोकरी", label: "नोकरी / व्यवसाय", type: "text", placeholder: "उदा. जुनिअर ऑफिसर" },
  { key: "department", section: "शिक्षण व नोकरी", label: "विभाग / कंपनी", type: "text", placeholder: "उदा. सहकार" },
  { key: "jobType", section: "शिक्षण व नोकरी", label: "जॉब प्रकार", type: "text", placeholder: "उदा. पर्मनंट" },
  { key: "income", section: "शिक्षण व नोकरी", label: "वार्षिक उत्पन्न", type: "text", placeholder: "उदा. ६ लाख प्रति वर्ष" },

  { key: "fatherName", section: "कौटुंबिक माहिती", label: "वडिलांचे नाव", type: "text" },
  { key: "motherName", section: "कौटुंबिक माहिती", label: "आईचे नाव", type: "text" },
  { key: "siblings", section: "कौटुंबिक माहिती", label: "भावंडे (नावे/माहिती)", type: "textarea", placeholder: "उदा. लहान भाऊ - राहुल ... (विवाहित)" },
  { key: "uncle", section: "कौटुंबिक माहिती", label: "चुलते", type: "text" },
  { key: "mama", section: "कौटुंबिक माहिती", label: "मामा", type: "text" },
  { key: "land", section: "कौटुंबिक माहिती", label: "जमीन / मालमत्ता", type: "text", placeholder: "उदा. ३.५ एकर" },

  { key: "mobileFather", section: "संपर्क माहिती", label: "मोबाईल (वडील)", type: "tel" },
  { key: "mobileSelf", section: "संपर्क माहिती", label: "मोबाईल (स्वतः)", type: "tel" },
  { key: "addressVillage", section: "पत्ता", label: "गाव / पोस्ट", type: "text", placeholder: "उदा. मु.पो. तुंगी बु." },
  { key: "addressTaluka", section: "पत्ता", label: "तालुका", type: "text", placeholder: "उदा. औसा" },
  { key: "addressDistrict", section: "पत्ता", label: "जिल्हा", type: "text", placeholder: "उदा. लातूर" },
  { key: "relations", section: "इतर माहिती", label: "नातेसंबंध", type: "textarea", placeholder: "उदा. पवार, सूर्यवंशी, सोमवंशी..." },
  { key: "expectations", section: "इतर माहिती", label: "अपेक्षा", type: "textarea", placeholder: "उदा. सुशिक्षित, समजूतदार..." }
];

const labels = {
  birthDate: "जन्म तारीख",
  birthTime: "जन्म वेळ",
  height: "उंची",
  complexion: "वर्ण",
  bloodGroup: "रक्तगट",
  maritalStatus: "वैवाहिक स्थिती",
  children: "मुले",
  gender: "लिंग",
  rashi: "रास",
  nakshatra: "नक्षत्र",
  nadi: "नाडी",
  gan: "गण",
  gotra: "गोत्र",
  kul: "जात / समाज",
  devak: "देवक",
  kuldaivat: "कुलदैवत",
  education: "शिक्षण",
  occupation: "नोकरी / व्यवसाय",
  department: "विभाग / कंपनी",
  jobType: "जॉब प्रकार",
  income: "वार्षिक उत्पन्न",
  fatherName: "वडील",
  motherName: "आई",
  siblings: "भावंडे",
  uncle: "चुलते",
  mama: "मामा",
  land: "जमीन / मालमत्ता",
  mobileFather: "मोबाईल (वडील)",
  mobileSelf: "मोबाईल (स्वतः)",
  addressVillage: "गाव / पोस्ट",
  addressTaluka: "तालुका",
  addressDistrict: "जिल्हा",
  relations: "नातेसंबंध"
};

const groups = {
  personalGrid: ["birthDate", "birthTime", "height", "complexion", "bloodGroup", "gender", "maritalStatus", "children", "rashi", "nakshatra", "nadi", "gan", "gotra", "kul", "devak", "kuldaivat"],
  careerGrid: ["education", "occupation", "department", "jobType", "income"],
  familyGrid: ["fatherName", "motherName", "siblings", "uncle", "mama", "land", "relations"],
  contactGrid: ["mobileFather", "mobileSelf", "addressVillage", "addressTaluka", "addressDistrict"]
};

const state = {
  index: 0,
  answers: loadState(),
  photoDataUrl: localStorage.getItem("biodataPhoto") || ""
};

const els = {
  wizardForm: document.getElementById("wizardForm"),
  questionSection: document.getElementById("questionSection"),
  questionLabel: document.getElementById("questionLabel"),
  questionHint: document.getElementById("questionHint"),
  inputHost: document.getElementById("inputHost"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  progressText: document.getElementById("progressText"),
  progressFill: document.getElementById("progressFill"),
  previewBtn: document.getElementById("previewBtn"),
  printBtn: document.getElementById("printBtn"),
  resetBtn: document.getElementById("resetBtn"),
  photoPreview: document.getElementById("photoPreview"),
  photoPlaceholder: document.getElementById("photoPlaceholder"),
  p_name: document.getElementById("p_name"),
  p_maritalStatusLine: document.getElementById("p_maritalStatusLine"),
  p_expectations: document.getElementById("p_expectations"),
  personalGrid: document.getElementById("personalGrid"),
  careerGrid: document.getElementById("careerGrid"),
  familyGrid: document.getElementById("familyGrid"),
  contactGrid: document.getElementById("contactGrid")
};

function loadState() {
  try {
    return JSON.parse(localStorage.getItem("biodataAnswers") || "{}");
  } catch {
    return {};
  }
}

function persistState() {
  localStorage.setItem("biodataAnswers", JSON.stringify(state.answers));
  if (state.photoDataUrl) {
    localStorage.setItem("biodataPhoto", state.photoDataUrl);
  } else {
    localStorage.removeItem("biodataPhoto");
  }
}

function createInput(q) {
  els.inputHost.innerHTML = "";
  let field;

  if (q.type === "textarea") {
    field = document.createElement("textarea");
    field.rows = 4;
  } else if (q.type === "select") {
    field = document.createElement("select");
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "निवडा...";
    field.appendChild(placeholder);
    q.options.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      field.appendChild(option);
    });
  } else {
    field = document.createElement("input");
    field.type = q.type === "file" ? "file" : q.type;
    if (q.accept) field.accept = q.accept;
  }

  field.id = "answerInput";
  field.name = q.key;
  if (q.placeholder && q.type !== "file") field.placeholder = q.placeholder;

  if (q.type === "file") {
    const wrap = document.createElement("div");
    wrap.appendChild(field);
    const help = document.createElement("div");
    help.className = "file-help";
    help.textContent = state.photoDataUrl ? "फोटो निवडलेला आहे. नवीन फोटो निवडल्यास बदल होईल." : "JPG/PNG फोटो निवडा.";
    wrap.appendChild(help);
    els.inputHost.appendChild(wrap);
    return field;
  }

  const value = state.answers[q.key];
  if (value !== undefined && value !== null) {
    field.value = value;
  }
  els.inputHost.appendChild(field);
  return field;
}

function renderQuestion() {
  const q = questions[state.index];
  els.questionSection.textContent = q.section;
  els.questionLabel.textContent = q.label;
  els.questionHint.textContent = q.hint || "";
  createInput(q);

  const step = state.index + 1;
  els.progressText.textContent = `${step} / ${questions.length}`;
  els.progressFill.style.width = `${(step / questions.length) * 100}%`;

  els.prevBtn.disabled = state.index === 0;
  els.nextBtn.textContent = state.index === questions.length - 1 ? "पूर्ण झाले" : "पुढे";

  const input = document.getElementById("answerInput");
  if (input && input.type !== "file") {
    setTimeout(() => input.focus(), 0);
  }
}

function formatDate(value) {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("mr-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(d);
}

function valueOrDash(v) {
  if (v === undefined || v === null) return "-";
  const str = String(v).trim();
  return str ? str : "-";
}

function makeInfoRows(container, keys) {
  container.innerHTML = "";
  let rendered = 0;
  keys.forEach((key) => {
    let value = state.answers[key];
    if (key === "birthDate") value = formatDate(value);
    const hasValue = value !== undefined && value !== null && String(value).trim() !== "";
    if (!hasValue) return;

    const row = document.createElement("dl");
    row.className = "info-row";
    const dt = document.createElement("dt");
    dt.textContent = labels[key] || key;
    const dd = document.createElement("dd");
    dd.textContent = String(value);
    row.append(dt, dd);
    container.appendChild(row);
    rendered += 1;
  });

  if (rendered === 0) {
    const row = document.createElement("dl");
    row.className = "info-row";
    const dt = document.createElement("dt");
    dt.textContent = "माहिती";
    const dd = document.createElement("dd");
    dd.textContent = "-";
    row.append(dt, dd);
    container.appendChild(row);
  }
}

function renderPreview() {
  els.p_name.textContent = valueOrDash(state.answers.fullName || "आपले नाव");
  els.p_maritalStatusLine.textContent = `वैवाहिक स्थिती : ${valueOrDash(state.answers.maritalStatus)}`;
  els.p_expectations.textContent = valueOrDash(state.answers.expectations);

  makeInfoRows(els.personalGrid, groups.personalGrid);
  makeInfoRows(els.careerGrid, groups.careerGrid);
  makeInfoRows(els.familyGrid, groups.familyGrid);
  makeInfoRows(els.contactGrid, groups.contactGrid);

  if (state.photoDataUrl) {
    els.photoPreview.src = state.photoDataUrl;
    els.photoPreview.hidden = false;
    els.photoPlaceholder.hidden = true;
  } else {
    els.photoPreview.hidden = true;
    els.photoPlaceholder.hidden = false;
  }
}

async function handleSubmit(event) {
  event.preventDefault();
  const q = questions[state.index];
  const input = document.getElementById("answerInput");
  if (!input) return;

  if (q.type === "file") {
    const file = input.files && input.files[0];
    if (file) {
      state.photoDataUrl = await fileToDataUrl(file);
    }
  } else {
    state.answers[q.key] = input.value;
  }

  persistState();
  renderPreview();

  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    alert("माहिती पूर्ण झाली. आता 'PDF साठी प्रिंट' वापरा.");
  }
}

function handlePrev() {
  const q = questions[state.index];
  const input = document.getElementById("answerInput");
  if (input && q.type !== "file") {
    state.answers[q.key] = input.value;
    persistState();
  }
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function resetAll() {
  if (!confirm("सर्व माहिती साफ करायची का?")) return;
  state.answers = {};
  state.photoDataUrl = "";
  state.index = 0;
  persistState();
  renderQuestion();
  renderPreview();
}

els.wizardForm.addEventListener("submit", (event) => {
  handleSubmit(event).catch((err) => {
    console.error(err);
    alert("फोटो किंवा माहिती सेव्ह करताना त्रुटी आली.");
  });
});
els.prevBtn.addEventListener("click", handlePrev);
els.previewBtn.addEventListener("click", renderPreview);
els.printBtn.addEventListener("click", () => window.print());
els.resetBtn.addEventListener("click", resetAll);

renderQuestion();
renderPreview();
