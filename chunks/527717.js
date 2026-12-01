var n = r(980807),
    i = r(3112),
    a = r(582128);
let o = (0, a.createContext)({ isSelected: !1 }),
    s = (0, a.forwardRef)(function (e, t) {
        [e, t] = (0, n.JT)(e, t, o);
        let { isSelected: r, ...s } = e;
        return a.createElement(i.e, {
            ...s,
            ref: t,
            className: e.className || "react-aria-SelectionIndicator",
            name: "SelectionIndicator",
            isVisible: r,
        });
    });
r.d(t, {}, { i: s, r: o });
