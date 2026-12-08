var s = n(477900),
    r = n(582128),
    a = n(758836);
let o = r.createContext(null);
function c(e) {
    let { clientX: t, clientY: n, currentTarget: s } = e;
    s.style.pointerEvents = "none";
    let r = document.elementFromPoint(t, n);
    return ((s.style.pointerEvents = "auto"), { elementBelow: r, button: r?.closest("button") ?? null });
}
n.d(
    t,
    {},
    {
        $c: function (e) {
            return (0, a.EZ)(e);
        },
        VA: function (e) {
            let { isCustomCursorEnabled: t, className: n, riveEventTargetRef: r } = e,
                a = (e) => {
                    let { button: n } = c(e),
                        s = e.currentTarget;
                    t
                        ? (s.style.cursor = null != n ? "var(--custom-cursor-pointer)" : "var(--custom-cursor)")
                        : (s.style.cursor = null != n ? "pointer" : "default");
                };
            return (0, s.jsx)("div", {
                ref: r,
                className: n,
                onMouseMove: a,
                onMouseDown: (e) => {
                    let { button: t } = c(e);
                    null != t && t.click();
                },
            });
        },
        vf: o,
    },
);
