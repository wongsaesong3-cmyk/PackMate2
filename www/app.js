const bagsEl = document.getElementById("bags");
const piecesEl = document.getElementById("pieces");
const alertEl = document.getElementById("alertBox");
const resultEl = document.getElementById("resultVal");
const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");

function clearOldResult() {
  resultEl.textContent = "- ชิ้น";
}

function parseStrictInt(raw) {
  const s = String(raw ?? "").trim();
  if (!/^\d+$/.test(s)) return null;
  const n = Number(s);
  if (!Number.isSafeInteger(n) || n < 1 || n > 1000) return null;
  return n;
}

function calculate() {
  try {
    const bags = parseStrictInt(bagsEl.value);
    const pieces = parseStrictInt(piecesEl.value);

    if (bags === null || pieces === null) {
      clearOldResult();
      alertEl.textContent = "กรุณากรอกจำนวนเต็ม 1–1,000 ทั้งสองช่อง (ห้ามว่างหรือ 0)";
      return;
    }

    alertEl.textContent = "";
    const total = bags * pieces;
    resultEl.textContent = `${total.toLocaleString("th-TH")} ชิ้น`;
  } catch (err) {
    clearOldResult();
    alertEl.textContent = "เกิดข้อผิดพลาดในการคำนวณ กรุณาลองใหม่อีกครั้ง";
  }
}

function clearAll() {
  bagsEl.value = "";
  piecesEl.value = "";
  alertEl.textContent = "";
  clearOldResult();
}

calcBtn.addEventListener("click", calculate);
clearBtn.addEventListener("click", clearAll);
