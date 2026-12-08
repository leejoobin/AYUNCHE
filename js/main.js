// 1920px 기준 디자인을 현재 화면 폭에 맞게 비율 그대로 맞춤
const DESIGN_W = 1920;
const DESIGN_H = 18900;
const viewport = document.getElementById("viewport");
const canvas = document.getElementById("canvas");

function fit() {
  const s = document.documentElement.clientWidth / DESIGN_W;
  canvas.style.setProperty("--s", s);
  viewport.style.height = DESIGN_H * s + "px";
}

window.addEventListener("resize", fit);
fit();
