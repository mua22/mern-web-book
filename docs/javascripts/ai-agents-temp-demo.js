// Temperature/sampling demo for docs/ai-agents-from-zero/03-language-models.md.
// Registered via mkdocs.yml extra_javascript and re-wired on every content swap
// (document$ fires on first load and on every Material "instant navigation" page
// change) because inline <script> tags inside swapped page content do not execute.
document$.subscribe(function () {
  var bars = document.getElementById("aafz-bars");
  var slider = document.getElementById("aafz-temp");
  var out = document.getElementById("aafz-tempv");
  if (!bars || !slider || !out) return;

  var tokens = [
    ["mat", 4.0],
    ["floor", 3.0],
    ["sofa", 2.4],
    ["bed", 1.9],
    ["roof", 1.2],
    ["moon", 0.1],
  ];

  bars.innerHTML = "";
  tokens.forEach(function (t) {
    var d = document.createElement("div");
    d.innerHTML = "<span></span><i>" + t[0] + "</i>";
    bars.appendChild(d);
  });

  function draw() {
    var T = parseFloat(slider.value);
    out.textContent = T.toFixed(2);
    var exps = tokens.map(function (t) {
      return Math.exp(t[1] / T);
    });
    var sum = exps.reduce(function (a, b) {
      return a + b;
    }, 0);
    [].forEach.call(bars.children, function (d, i) {
      var p = exps[i] / sum;
      d.style.height = Math.max(2, p * 150) + "px";
      d.firstChild.textContent = Math.round(p * 100) + "%";
    });
  }

  slider.addEventListener("input", draw);
  draw();
});
