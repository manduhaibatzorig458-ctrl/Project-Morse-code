// ============================================
// script.js - Морзе код хөрвүүлэгч

const morseMap = {
  a: ".-",
  b: "-...",
  c: "-.-.",
  d: "-..",
  e: ".",
  f: "..-.",
  g: "--.",
  h: "....",
  i: "..",
  j: ".---",
  k: "-.-",
  l: ".-..",
  m: "--",
  n: "-.",
  o: "---",
  p: ".--.",
  q: "--.-",
  r: ".-.",
  s: "...",
  t: "-",
  u: "..-",
  v: "...-",
  w: ".--",
  x: "-..-",
  y: "-.--",
  z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
};



function convertWordToMorse(word) {
  // Хоосон массив үүсгэж, морзе кодуудыг энд нэг нэгээр нь хийнэ
  const morseLetters = [];

  // Үгийн үсэг бүрийг эргүүлж үзнэ
  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    const morseCode = morseMap[letter]; // тухайн үсгийн морзе код

    // Хэрэв морзе кодын санд байхгүй үсэг байвал (жишээ нь тэмдэгт)
    // алгасаад дараагийн үсэг рүү шилжинэ
    if (morseCode) {
      morseLetters.push(morseCode);
    }
  }

  return morseLetters.join(" ");
}


// ---------- 3-Р ХЭСЭГ: Бүтэн текстийг морзе код болгох ----------
// Энэ функц олон үгтэй өгүүлбэр авч, үг тус бүрийг морзе код болгоод
// хооронд нь 3 зайгаар холбож буцаана.
function textToMorse(text) {
  // Том жижиг үсгийг ялгахгүйн тулд бүгдийг жижиг үсэг болгоно
  // trim() нь эхлэл, төгсгөлийн хоосон зайг арилгана
  const cleanedText = text.toLowerCase().trim();

  // Текстийг зайгаар нь тусад нь үг болгож хуваана
  const words = cleanedText.split(" ");

  // Үг бүрийг морзе код болгоно
  const morseWords = words.map(convertWordToMorse);

  // Үг хоорондоо 3 зайтай (илүү урт завсарлага) болгож нэгтгэнэ
  return morseWords.join("   ");
}


// ---------- 4-Р ХЭСЭГ: HTML дээрх элементүүдийг олж авах ----------
// HTML файл дотор "message" гэдэг id-тай input, "outputCode" гэдэг
// id-тай элемент байгаа гэж үзэж байна. Тэдгээрийг энд хувьсагчид хадгална.
const messageInput = document.getElementById("message");
const outputCode = document.getElementById("outputCode");
const vibrateBtn = document.getElementById("vibrateBtn");
const helperText = document.getElementById("helperText");


// ---------- 5-Р ХЭСЭГ: Дэлгэц дээрх морзе кодыг шинэчлэх функц ----------
// Хэрэглэгч бичих бүрд энэ функцийг дуудаж, дэлгэц дээрх морзе кодыг
// шинэчилж, товчийг идэвхжүүлэх эсэхийг шийднэ.
function updateMorseOutput() {
  const text = messageInput.value;

  // Морзе код руу хөрвүүлээд дэлгэц дээр харуулна
  outputCode.textContent = textToMorse(text);

  // Хэрэв input хоосон бол товчийг идэвхгүй болгоно
  if (text.trim() === "") {
    vibrateBtn.disabled = true;
    vibrateBtn.classList.add("disabled");
  } else {
    vibrateBtn.disabled = false;
    vibrateBtn.classList.remove("disabled");
  }
}

// Хэрэглэгч input дотор шинэ зүйл бичих бүрд updateMorseOutput ажиллана
messageInput.addEventListener("input", updateMorseOutput);


// ---------- 6-Р ХЭСЭГ: Морзе кодыг чичиргээний хэв маяг болгох ----------
// Морзе кодын "." ба "-" тэмдгүүдийг утасны чичиргээний
// урт/богино хугацаа болгож хөрвүүлнэ.
//
// Дүрэм:
//   "." (цэг)    -> 100мс богино чичиргээ, дараа нь 100мс амралт
//   "-" (зураас)  -> 300мс урт чичиргээ, дараа нь 100мс амралт
//   " " (зай)    -> 0мс чимээгүй, дараа нь 200мс амралт (үсэг хоорондын завсарлага)
function morseToVibrationPattern(morse) {
  const pattern = [];

  for (const symbol of morse) {
    if (symbol === ".") {
      pattern.push(100, 100);
    } else if (symbol === "-") {
      pattern.push(300, 100);
    } else if (symbol === " ") {
      pattern.push(0, 200);
    }
    // Бусад тэмдэгт байвал (жишээ нь давхар зай) юу ч нэмэхгүй
  }

  return pattern;
}


// ---------- 7-Р ХЭСЭГ: Чичиргээ дэмждэг эсэхийг шалгах ----------
// Зарим төхөөрөмж (жишээ нь компьютер, зарим утас) чичиргээ дэмждэггүй.
// "vibrate" гэдэг функц navigator дотор байгаа эсэхийг шалгана.
function vibrationSupported() {
  return "vibrate" in navigator;
}


// ---------- 8-Р ХЭСЭГ: Чичиргээ товчийг дарахад юу хийхийг тодорхойлох ----------
vibrateBtn.addEventListener("click", () => {
  const morse = outputCode.textContent;

  // Морзе код хоосон бол юу ч хийхгүй
  if (!morse) {
    return;
  }

  // Хэрэв төхөөрөмж чичиргээ дэмждэг бол чичиргэнэ
  if (vibrationSupported()) {
    const pattern = morseToVibrationPattern(morse);
    navigator.vibrate(pattern);
  } else {
    // Дэмждэггүй бол хэрэглэгчид мэдэгдэнэ
    helperText.textContent =
      "Чичиргээ дэмжигдэхгүй байна - таны төхөөрөмж дээр ажиллахгүй.";
  }
});


// ---------- 9-Р ХЭСЭГ: Хуудас анх нээгдэхэд хийх бэлтгэл ----------

// Товчийг эхлээд идэвхгүй болгож эхэлнэ (учир нь input хоосон байгаа)
vibrateBtn.disabled = true;
vibrateBtn.classList.add("disabled");

// Хуудас бүрэн ачаалагдсаны дараа чичиргээ дэмждэг эсэхийг шалгаад,
// дэмждэггүй бол хэрэглэгчид сануулна
window.addEventListener("load", () => {
  if (!vibrationSupported()) {
    helperText.textContent = "Энэ төхөөрөмж дээр чичиргээ ажиллахгүй.";
    helperText.style.color = "#FF3DAE";
  }
});
