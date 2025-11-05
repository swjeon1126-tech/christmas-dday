const target = new Date(2025, 11, 25); // 12월은 month index 11
const today = new Date();
const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
const ddayText = diff > 0 ? `D-${diff}` : diff === 0 ? "D-DAY" : `D+${Math.abs(diff)}`;
document.getElementById("dday").textContent = ddayText;