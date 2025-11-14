let wokerCount = { value: 0 };
let ports = [];

onconnect = function (event) {
  const port = event.ports[0];
  ports.push(port);

  port.onmessage = function (e) {
    wokerCount.value += 1;
    for (const p of ports) {
      p.postMessage(wokerCount);
    }
  };
};
