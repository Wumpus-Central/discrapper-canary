var n = r(477900),
    o = r(582128),
    a = r(503698),
    s = r.n(a),
    l = r(499462),
    i = r(6e5),
    c = r(17508),
    u = r(891100);
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 240,
        r = t / 2 - 12;
    return Math.max(-r, Math.min(r, e));
}
r.d(
    t,
    {},
    {
        F: function (e) {
            let { className: t } = e,
                r = o.useContext(l.eq);
            if (null == r) throw Error("PopoverCaret must be used within a BasePopover");
            let { position: a, caretConfig: f } = r,
                p = (0, c.g)(a),
                { align: m, customOffset: h } = f,
                x =
                    "custom" === m && void 0 !== h
                        ? {
                              "--custom-caret-offset-x": ["top", "bottom"].includes(p) ? `${d(h)}px` : "0px",
                              "--custom-caret-offset-y": ["left", "right"].includes(p) ? `${d(h)}px` : "0px",
                          }
                        : void 0,
                v = s()(u.caret, u[`caret--${p}`], u[`caret--${m}`], t);
            return (0, n.jsx)("div", { className: v, style: x, children: (0, n.jsx)(i.S, {}) });
        },
    },
);
