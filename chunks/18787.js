var n = r(809297),
    i = r(67551),
    a = r(928292);
let o = "default",
    s = "",
    l = new WeakMap();
r.d(
    t,
    {},
    {
        E: function (e) {
            if ((0, i.un)() && (0, i.Tc)())
                "disabled" === o &&
                    ((o = "restoring"),
                    setTimeout(() => {
                        (0, a.v)(() => {
                            if ("restoring" === o) {
                                let t = (0, n.TW)(e);
                                ("none" === t.documentElement.style.webkitUserSelect &&
                                    (t.documentElement.style.webkitUserSelect = s || ""),
                                    (s = ""),
                                    (o = "default"));
                            }
                        });
                    }, 300));
            else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && l.has(e)) {
                let t = l.get(e),
                    r = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
                ("none" === e.style[r] && (e.style[r] = t),
                    "" === e.getAttribute("style") && e.removeAttribute("style"),
                    l.delete(e));
            }
        },
        M: function (e) {
            if ((0, i.un)() && (0, i.Tc)()) {
                if ("default" === o) {
                    let t = (0, n.TW)(e);
                    ((s = t.documentElement.style.webkitUserSelect),
                        (t.documentElement.style.webkitUserSelect = "none"));
                }
                o = "disabled";
            } else if (e instanceof HTMLElement || e instanceof SVGElement) {
                let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
                (l.set(e, e.style[t]), (e.style[t] = "none"));
            }
        },
    },
);
