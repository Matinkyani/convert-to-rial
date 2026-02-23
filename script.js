const $input = document.getElementById("inputText");
const $btn = document.getElementById("convertBtn");
const $result = document.getElementById("result");

const dict = {
  "صفر":0,"یک":1,"دو":2,"سه":3,"چهار":4,"پنج":5,"شش":6,"هفت":7,"هشت":8,"نه":9,
  "ده":10,"یازده":11,"دوازده":12,"سیزده":13,"چهارده":14,"پانزده":15,"شانزده":16,
  "هفده":17,"هجده":18,"نوزده":19,"بیست":20,"سی":30,"چهل":40,"پنجاه":50,"شصت":60,
  "هفتاد":70,"هشتاد":80,"نود":90,"صد":100,"دویست":200,"سیصد":300,"چهارصد":400,
  "پانصد":500,"ششصد":600,"هفتصد":700,"هشتصد":800,"نهصد":900
};

const big = {
  "هزار":1000,
  "میلیون":1000000,
  "میلیارد":1000000000
};

function parseWords(str) {
  if (!str) return 0;

  let sum = 0;
  let chunk = 0;

  const clean = str
    .replace(/و/g, " ")
    .replace(/ریال|تومان/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  for (let w of clean) {
    if (dict.hasOwnProperty(w)) {
      chunk += dict[w];
      continue;
    }

    if (big[w]) {
      sum += (chunk || 1) * big[w];
      chunk = 0;
    }
  }

  return sum + chunk;
}

function formatOut(rial) {
  const toman = rial / 10;
  const zeros = String(rial).split("").filter(x => x === "0").length;

  return `
    مبلغ به ریال: <b>${rial.toLocaleString()}</b><br>
    مبلغ به تومان: <b>${toman.toLocaleString()}</b><br>
   تعداد صفرها(به ریال): <b>${zeros}</b>
  `;
}

function handleConvert() {
  const raw = $input.value.trim();
  if (!raw) {
    $result.innerHTML = "";
    return;
  }

  const base = parseWords(raw);
  const rial = raw.includes("تومان") ? base * 10 : base;

  $result.innerHTML = formatOut(rial);
}

$btn.addEventListener("click", handleConvert);

$input.addEventListener("keydown", e => {
  if (e.key === "Enter") handleConvert();
});
