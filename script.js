console.log("Hello world!");
const b1 = document.getElementById("b1");
const c1 = document.getElementById("c1");

if (!!window.SharedWorker) {
  const myWoker = new SharedWorker("./shared.js");
  myWoker.port.start();

  b1.addEventListener("click", () => {
    myWoker.port.postMessage({});
    console.log("Send event to worker");
  });

  myWoker.port.onmessage = (e) => {
    const newCount = e.data.value;
    c1.innerHTML = newCount;
  };
}
