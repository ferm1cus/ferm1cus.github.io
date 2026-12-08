const time = document.querySelector(".time")

function updateTime() {
  const now = new Date()
  time.textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

updateTime()
setInterval(updateTime, 1000)