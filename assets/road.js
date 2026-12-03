  // Private designs: take their links out of the tab order and away from screen readers.
  document.querySelectorAll("li[data-private] a.d-title, li[data-private] a.d-tested").forEach(function (a) {
    a.removeAttribute("href");
  });

  // Roadmap: build the road from the stops' positions, draw it as you scroll, paint it in each stop's colour,
  // show a roadside sign, slide each card in, and write a line in the trip log about the stop just reached.
  (function () {
    // Each page marks its stops with data-stop, a colour, an icon and two lines for the trip log.
    var STOPS = Array.prototype.map.call(document.querySelectorAll("[data-stop]"), function (el) {
      return { el: el, c: el.dataset.c, icon: el.dataset.icon, title: el.dataset.title, say: el.dataset.say, say2: el.dataset.say2 };
    });
    var main = document.querySelector("main");
    var NS = "http://www.w3.org/2000/svg";
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stops = STOPS.map(function (s) { return s.el; });

    stops.forEach(function (el, i) {
      el.classList.add("stop", i % 2 ? "stop--right" : "stop--left");
      if (el.tagName !== "DIV") el.classList.remove("wrap");
      var head = el.querySelector("h2, h3");
      var sign = document.createElement("span");
      sign.className = "stop-sign";
      sign.textContent = i === stops.length - 1 ? "Last stop" : "Stop " + (i + 1);
      if (head && head.parentNode) head.parentNode.insertBefore(sign, head);
      if (el.tagName !== "DIV") {
        var lane = document.createElement("div");
        lane.className = "road-lane";
        el.parentNode.insertBefore(lane, el);
        lane.appendChild(el);
      }
    });

    // Cards: every note, design, deep dive, paper and skill fades in on its own, a little after its neighbours.
    var cards = [];
    stops.forEach(function (st) {
      st.querySelectorAll(".notes > li, .design-group, .dd-list > li, .pub-list > li, .skills > div, .interests > *, .know > div > ul > li, .foot > *")
        .forEach(function (c, k) { c.classList.add("card-in"); c.style.setProperty("--delay", (k % 4) * 0.09 + "s"); cards.push(c); });
    });

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "road");
    svg.setAttribute("aria-hidden", "true");
    main.insertBefore(svg, main.firstChild);
    function el(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(e);
      return e;
    }
    function shapes(parent, list) { list.forEach(function (s) { el(s[0], s[1], parent); }); }

    // Small icons for the roadside signs, drawn in a 40 by 40 box.
    var ICONS = {
      robot: [["rect", { x: 9, y: 12, width: 22, height: 18, rx: 5, class: "f" }], ["circle", { cx: 16, cy: 21, r: 2.4 }], ["circle", { cx: 24, cy: 21, r: 2.4 }],
              ["path", { d: "M20 12 L20 6 M17 6 L23 6" }], ["path", { d: "M15 27 L25 27" }]],
      db: [["ellipse", { cx: 20, cy: 10, rx: 11, ry: 4, class: "f" }], ["path", { d: "M9 10 L9 30 C 9 35, 31 35, 31 30 L31 10", class: "f" }],
           ["path", { d: "M9 17 C 9 22, 31 22, 31 17 M9 24 C 9 29, 31 29, 31 24" }], ["ellipse", { cx: 20, cy: 10, rx: 11, ry: 4 }]],
      net: [["path", { d: "M9 12 L20 20 L9 28 M20 20 L31 12 M20 20 L31 28 M9 12 L9 28 M31 12 L31 28" }],
            ["circle", { cx: 9, cy: 12, r: 3.4, class: "f" }], ["circle", { cx: 9, cy: 28, r: 3.4, class: "f" }], ["circle", { cx: 20, cy: 20, r: 3.4, class: "f" }],
            ["circle", { cx: 31, cy: 12, r: 3.4, class: "f" }], ["circle", { cx: 31, cy: 28, r: 3.4, class: "f" }]],
      chat: [["path", { d: "M8 10 L32 10 L32 26 L18 26 L11 32 L12 26 L8 26 Z", class: "f" }], ["path", { d: "M13 16 L27 16 M13 21 L23 21" }]],
      cloud: [["path", { d: "M12 29 C 6 29, 6 20, 12 20 C 12 13, 22 11, 25 17 C 31 15, 35 22, 30 25 C 33 29, 29 30, 27 29 Z", class: "f" }]],
      helm: [["circle", { cx: 20, cy: 20, r: 11, class: "f" }], ["circle", { cx: 20, cy: 20, r: 3.5 }],
             ["path", { d: "M20 9 L20 4 M29.6 15 L33.9 12.5 M28 28.6 L31.2 32.4 M12 28.6 L8.8 32.4 M10.4 15 L6.1 12.5 M20 31 L20 36 M20 16.5 L20 9 M23.3 21 L30.5 23 M16.7 21 L9.5 23" }]],
      nodes: [["path", { d: "M20 9 L9 29 L31 29 Z" }], ["circle", { cx: 20, cy: 9, r: 4.5, class: "f" }], ["circle", { cx: 9, cy: 29, r: 4.5, class: "f" }], ["circle", { cx: 31, cy: 29, r: 4.5, class: "f" }]],
      blueprint: [["rect", { x: 8, y: 9, width: 24, height: 22, rx: 2, class: "f" }], ["path", { d: "M8 16 L32 16 M8 23 L32 23 M16 9 L16 31 M24 9 L24 31" }]],
      doc: [["path", { d: "M11 6 L25 6 L31 12 L31 34 L11 34 Z", class: "f" }], ["path", { d: "M25 6 L25 12 L31 12 M15 19 L27 19 M15 24 L27 24 M15 29 L23 29" }]],
      wrench: [["path", { d: "M27 7 C 22 7, 19 11, 21 16 L9 28 C 8 30, 10 32, 12 31 L24 19 C 29 21, 33 18, 33 13 L29 16 L25 15 L24 11 Z", class: "f" }]],
      mail: [["rect", { x: 7, y: 11, width: 26, height: 18, rx: 2, class: "f" }], ["path", { d: "M7 12 L20 22 L33 12" }]]
    };

    var path, len = 0, samples = [], pins = [], maskPath, current = -1, aspect = 0;
    var log = document.querySelector(".triplog");
    function build() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var mr = main.getBoundingClientRect();
      var W = main.clientWidth, H = main.scrollHeight;
      svg.setAttribute("width", W); svg.setAttribute("height", H);
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var top = function (r) { return r.top - mr.top; };
      var narrow = window.innerWidth <= 820;
      var hero = document.querySelector(".hero").getBoundingClientRect();
      var pts = [];
      stops.forEach(function (s) {
        var r = s.getBoundingClientRect();
        var box = s.closest(".road-lane, .wrap") || main;
        var lane = box.getBoundingClientRect();
        var padL = parseFloat(getComputedStyle(box).paddingLeft) || 0;
        var inner = lane.width - 2 * padL, x;               // from the lane, not the stop: stops slide in sideways
        if (narrow) x = lane.left - mr.left + padL / 2 + 14;
        else if (s.classList.contains("stop--left")) x = lane.right - padL - inner * 0.12 - mr.left;
        else x = lane.left + padL + inner * 0.12 - mr.left;
        pts.push({ x: x, y: top(r) + Math.min(r.height / 2, 260), top: top(r), bottom: top(r) + r.height });
      });
      var startX = pts[0].x;
      var d = "M" + startX + "," + (top(hero) + hero.height + 10);
      var prevX = startX, prevBottom = top(hero) + hero.height + 10, segs = [];
      pts.forEach(function (p) {
        var d0 = d.length;
        var gap = (prevBottom + p.top) / 2;
        var r = Math.min(70, Math.max(20, (p.top - prevBottom) / 2 - 6));
        if (narrow || Math.abs(p.x - prevX) < 4) {
          d += " C" + prevX + "," + gap + " " + p.x + "," + gap + " " + p.x + "," + p.y;
        } else {
          d += " L" + prevX + "," + (gap - r) + " C" + prevX + "," + (gap + r * .2) + " " + p.x + "," + (gap - r * .2) + " " + p.x + "," + (gap + r) + " L" + p.x + "," + p.y;
        }
        d += " L" + p.x + "," + (p.bottom - 10);
        segs.push("M" + prevX + "," + (prevBottom - 10) + " L" + prevX + "," + prevBottom + d.slice(d0));
        prevX = p.x; prevBottom = p.bottom;
      });

      var defs = el("defs", {});
      var mask = el("mask", { id: "road-mask", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: W, height: H }, defs);
      maskPath = el("path", { d: d, fill: "none", stroke: "#fff", "stroke-width": 60, "stroke-linecap": "round", "stroke-linejoin": "round" }, mask);
      var ahead = el("g", { class: "ahead" });
      el("path", { d: d, class: "edge" }, ahead);
      el("path", { d: d, class: "asphalt" }, ahead);
      el("path", { d: d, class: "lane" }, ahead);
      var g = el("g", { class: "paved", mask: "url(#road-mask)" });
      el("path", { d: d, class: "edge" }, g);
      segs.forEach(function (sd, i) { el("path", { d: sd, class: "asphalt", style: "stroke:" + STOPS[i].c }, g); });
      path = el("path", { d: d, class: "lane" }, g);
      len = path.getTotalLength();
      maskPath.setAttribute("stroke-dasharray", len + " " + len);
      samples = [];
      for (var L = 0; L <= len; L += 12) samples.push([L, path.getPointAtLength(L)]);
      pins = pts.map(function (p, i) {
        var info = STOPS[i];
        var side = stops[i].classList.contains("stop--left") ? 1 : -1;   // the sign stands on the open side of the road
        var sg = el("g", { class: "sign", transform: "translate(" + (p.x + side * 52) + "," + (p.y - 60) + ")" });
        sg.style.setProperty("--c", info.c);
        el("path", { class: "post", d: "M0 26 L0 64" }, sg);
        el("rect", { class: "plate", x: -26, y: -26, width: 52, height: 52, rx: 10 }, sg);
        var ig = el("g", { class: "ico", transform: "translate(-20,-20)" }, sg);
        ig.style.setProperty("--c", info.c);
        shapes(ig, ICONS[info.icon]);
        var pg = el("g", { class: "pin", transform: "translate(" + p.x + "," + p.y + ")" });
        pg.style.setProperty("--c", info.c);
        el("circle", { class: "dot", r: narrow ? 14 : 19 }, pg);
        var t = el("text", { y: narrow ? 5 : 6 }, pg);
        t.textContent = i + 1;
        return { g: pg, sign: sg, y: p.y };
      });
      var last = pts[pts.length - 1];
      var flag = el("g", { class: "flag", transform: "translate(" + last.x + "," + (last.bottom - 10) + ")" });
      el("path", { d: "M0 0 L0 -54", fill: "none" }, flag);
      el("path", { d: "M0 -54 L30 -46 L0 -36 Z", fill: "#C42E2E" }, flag);
      current = -2;
      update();
    }

    // The note sits in a bottom corner. Pick the corner with more empty room beside whatever is at the bottom of the screen.
    function placeLog() {
      var H = window.innerHeight, W = window.innerWidth, roomLeft = W, roomRight = W, seen = false;
      stops.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < H * 0.6 || r.top > H) return;      // only what shares the bottom band with the note
        seen = true;
        roomLeft = Math.min(roomLeft, Math.max(r.left, 0));
        roomRight = Math.min(roomRight, Math.max(W - r.right, 0));
      });
      if (!seen || log.classList.contains("right") === (roomRight > roomLeft)) return false;
      log.classList.toggle("right", roomRight > roomLeft);
      return true;                                       // the note moved to the other side
    }
    function update() {
      if (!len) return;
      var mr = main.getBoundingClientRect();
      var target = window.innerHeight * 0.62 - mr.top;       // the road is drawn down to 62% of the window
      var L = len;
      if (!reduce) {
        L = 0;
        for (var i = 0; i < samples.length; i++) { if (samples[i][1].y > target) break; L = samples[i][0]; }
      }
      maskPath.setAttribute("stroke-dashoffset", len - L);
      var p = path.getPointAtLength(Math.max(L, 1));
      var at = -1;
      pins.forEach(function (pn, k) {
        var on = pn.y <= p.y + 2;
        pn.g.classList.toggle("reached", on);
        pn.sign.classList.toggle("reached", on);
      });
      // The note follows the section you are reading: the last one whose top has come up past 70% of the window.
      var line = window.innerHeight * 0.7;
      stops.forEach(function (s, k) { if (s.getBoundingClientRect().top <= line) at = k; });
      var moved = placeLog();
      // Same stop, but the note hopped to the other side: show the other thing I want to say about it.
      if (at === current && at >= 0 && moved) {
        aspect = 1 - aspect;
        log.querySelector(".tl-body").textContent = aspect ? STOPS[at].say2 : STOPS[at].say;
        log.classList.add("off");
        requestAnimationFrame(function () { requestAnimationFrame(function () { log.classList.remove("off"); }); });
      }
      if (at !== current) {
        current = at; aspect = 0;
        if (at < 0) { log.classList.add("off"); return; }
        var s = STOPS[at];
        log.style.setProperty("--tl", s.c);
        log.querySelector(".tl-num").textContent = at === STOPS.length - 1 ? "Last stop" : "Stop " + (at + 1) + " of " + STOPS.length;
        log.querySelector(".tl-title").textContent = s.title;
        log.querySelector(".tl-body").textContent = s.say;
        log.classList.add("off");
        requestAnimationFrame(function () { requestAnimationFrame(function () { log.classList.remove("off"); }); });
      }
    }

    if (!reduce && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("hidden"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -10% 0px" });
      stops.concat(cards).forEach(function (s) { s.classList.add("hidden"); io.observe(s); });
    }
    var raf = 0;
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); }); }, { passive: true });
    var t;
    function rebuild() { clearTimeout(t); t = setTimeout(build, 120); }
    window.addEventListener("resize", rebuild);
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(main);
    window.addEventListener("load", build);
    build();
  })();
