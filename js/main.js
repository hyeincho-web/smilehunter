// 마우스의 화면 내 가로 좌표를 표시합니다. 초기값은 시안의 1024입니다.
const mouseX = document.querySelector("#mouse_x");
window.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse") mouseX.value = Math.round(event.clientX);
});

// 접속 지역과 관계없이 서울의 현재 시각을 표시합니다.
const seoulTime = document.querySelector("#seoul_time");
const clockFormat = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
function updateClock() {
  seoulTime.textContent = clockFormat.format(new Date());
}
updateClock();
setInterval(updateClock, 1000 * 30);
