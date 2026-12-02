// Polyfill for NodeList.forEach in older engines (IE11 / EdgeHTML)
if (typeof NodeList !== "undefined" && NodeList.prototype && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
}

var ov = document.getElementById("ov"),
    pn = document.getElementById("pn"),
    rl = document.getElementById("rail");

document.getElementById("tog").onclick = function () {
    rl.classList.toggle("exp");
};

document.getElementById("hm").onclick = function () {
    cl();
};

document.getElementById("os").onclick = function () {
    ov.classList.add("open");
    pn.classList.add("open");
};

function cl() {
    ov.classList.remove("open");
    pn.classList.remove("open");
}

document.getElementById("cs").onclick = cl;
ov.onclick = cl;

document.querySelectorAll("a.t").forEach(function (t) {
    t.onmousemove = function (e) {
        var r = t.getBoundingClientRect();
        t.style.setProperty("--mx", (e.clientX - r.left) + "px");
        t.style.setProperty("--my", (e.clientY - r.top) + "px");
    };
});

function ap() {
    var m = localStorage.getItem("m") || "light",
        s = localStorage.getItem("s") || "md",
        c = localStorage.getItem("c") || "#d83b01";

    document.body.classList.toggle("dark", m === "dark");
    document.body.classList.remove("sm", "lg");
    if (s !== "md") document.body.classList.add(s);
    document.documentElement.style.setProperty("--f", c);

    document.querySelectorAll("[data-m]").forEach(function (b) {
        b.classList.toggle("act", b.getAttribute("data-m") === m);
    });
    document.querySelectorAll("[data-s]").forEach(function (b) {
        b.classList.toggle("act", b.getAttribute("data-s") === s);
    });
    document.querySelectorAll("[data-c]").forEach(function (b) {
        b.classList.toggle("act", b.getAttribute("data-c") === c);
    });
}

document.querySelectorAll("[data-m]").forEach(function (b) {
    b.onclick = function () {
        localStorage.setItem("m", this.getAttribute("data-m"));
        ap();
    };
});

document.querySelectorAll("[data-s]").forEach(function (b) {
    b.onclick = function () {
        localStorage.setItem("s", this.getAttribute("data-s"));
        ap();
    };
});

document.querySelectorAll("[data-c]").forEach(function (b) {
    b.onclick = function () {
        localStorage.setItem("c", this.getAttribute("data-c"));
        ap();
    };
});

ap();