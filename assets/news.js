(function () {
  if (typeof NEWS_LIST === "undefined") return;
  function jp(d) { var p = d.split("-"); return p[0] + "年" + (+p[1]) + "月" + (+p[2]) + "日"; }
  function esc(s) { var e = document.createElement("span"); e.textContent = s; return e.innerHTML; }
  var side = document.getElementById("whats-new");
  if (side) {
    side.innerHTML = NEWS_LIST.slice(0, 6).map(function (n) {
      return '<li><a href="' + n.file + '">' + esc(n.title) + '</a> <span class="post-date">' + jp(n.date) + '</span></li>';
    }).join("");
  }
  var all = document.getElementById("news-all");
  if (all) {
    all.innerHTML = NEWS_LIST.map(function (n) {
      return '<li><time datetime="' + n.date + '">' + jp(n.date) + '</time> <a href="' + n.file + '">' + esc(n.title) + '</a></li>';
    }).join("\n");
  }
})();
