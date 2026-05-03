const clock = document.querySelector("#clock");

const getClock = () => {
  const date = new Date();
  const getMinutes = String(date.getMinutes()).padStart(2, "0");
  const getHours = String(date.getHours()).padStart(2, "0");

  clock.innerText = `${getHours}:${getMinutes}`;
};

getClock();
setInterval(getClock, 1000);
