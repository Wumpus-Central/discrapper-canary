(r(323874), r(14289), r(35956));
var n = r(806163);
r(886707);
var a = r(652215);
r.d(
    t,
    {},
    {
        Ay: function () {
            var e = (0, n.zy)();
            if (e.pathname.replace(/\/$/, "") !== a.BVt.CHANNEL("@cap")) return null;
            let t = new URLSearchParams(e.search).get("view");
            return "board" === t || "history" === t ? t : "home";
        },
        JQ: function (e) {
            let t = a.BVt.CHANNEL("@cap");
            return `${t}?view=${e}`;
        },
    },
);
