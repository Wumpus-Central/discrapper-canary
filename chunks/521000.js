var n = c(477900),
    s = c(582128),
    o = c(758836);
let a = s.createContext(null);
function r(e) {
    let { clientX: t, clientY: c, currentTarget: n } = e;
    n.style.pointerEvents = "none";
    let s = document.elementFromPoint(t, c);
    return ((n.style.pointerEvents = "auto"), { elementBelow: s, button: s?.closest("button") ?? null });
}
c.d(
    t,
    {},
    {
        $c: function (e) {
            return (0, o.EZ)(e);
        },
        VA: function (e) {
            let { isCustomCursorEnabled: t, className: c, riveEventTargetRef: s } = e,
                o = (e) => {
                    let { button: c } = r(e),
                        n = e.currentTarget;
                    t
                        ? (n.style.cursor = null != c ? "var(--custom-cursor-pointer)" : "var(--custom-cursor)")
                        : (n.style.cursor = null != c ? "pointer" : "default");
                };
            return (0, n.jsx)("div", {
                ref: s,
                className: c,
                onMouseMove: o,
                onMouseDown: (e) => {
                    let { button: t } = r(e);
                    null != t && t.click();
                },
            });
        },
        vf: a,
    },
);
