var n = r(494112),
    i = r(652664),
    a = r(454101),
    o = r(376541),
    s = r(808529),
    l = r(302221),
    u = r(582128);
let c = u.createContext(null);
(u.forwardRef(function (e, t) {
    let { children: r, ...n } = e,
        i = (0, s.U)(t),
        a = { ...n, ref: i };
    return u.createElement(c.Provider, { value: a }, r);
}),
    r.d(
        t,
        {},
        {
            Wc: function (e, t) {
                let { focusProps: r } = (0, a.i)(e),
                    { keyboardProps: s } = (0, o.d)(e),
                    d = (0, i.v)(r, s),
                    f = (function (e) {
                        let t = (0, u.useContext)(c) || {};
                        (0, l.w)(t, e);
                        let { ref: r, ...n } = t;
                        return n;
                    })(t),
                    h = e.isDisabled ? {} : f,
                    p = (0, u.useRef)(e.autoFocus);
                (0, u.useEffect)(() => {
                    (p.current && t.current && (0, n.l)(t.current), (p.current = !1));
                }, [t]);
                let m = e.excludeFromTabOrder ? -1 : 0;
                return (e.isDisabled && (m = void 0), { focusableProps: (0, i.v)({ ...d, tabIndex: m }, h) });
            },
            gY: c,
        },
    ));
