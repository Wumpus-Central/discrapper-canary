var i = n(477900),
    r = n(582128),
    a = n(461771),
    s = n(741918),
    l = n(602034);
let o = { id: "NO_LIST", onKeyDown() {}, orientation: s.Gl.VERTICAL, ref: r.createRef(), tabIndex: -1 },
    d = r.createContext({ id: "NO_LIST", setFocus() {} }),
    u = r.createContext(o);
function c(e) {
    let [t, n] = r.useState(-1),
        { id: i, setFocus: s } = r.useContext(d),
        o = r.useCallback(() => s(e), [e, s]);
    return (
        r.useLayoutEffect(
            () =>
                (0, a.e)(i, (t, i) => {
                    n(i && t === e ? 0 : -1);
                }),
            [e, i],
        ),
        { role: "listitem", [l.eM]: (0, l.t$)(i, e), tabIndex: t, onFocus: o }
    );
}
function _() {
    let { id: e, onKeyDown: t, ref: n, tabIndex: i, orientation: a } = r.useContext(u);
    return { role: "list", tabIndex: i, [l.KE]: e, onKeyDown: t, ref: n, "aria-orientation": a };
}
n.d(
    t,
    {},
    {
        $y: _,
        KF: function () {
            return r.useContext(u).ref;
        },
        LT: function (e) {
            let {
                id: t,
                containerProps: { onKeyDown: n, ref: i, tabIndex: r },
                orientation: a,
            } = e;
            return { role: "list", onKeyDown: n, ref: i, [l.KE]: t, tabIndex: r, "aria-orientation": a };
        },
        PR: function (e) {
            let { children: t } = e;
            return t(_());
        },
        Vd: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
            return { ...c(e), role: "treeitem", "aria-level": t };
        },
        hD: function (e) {
            let { children: t, navigator: n } = e,
                {
                    id: a,
                    setFocus: s,
                    containerProps: { onKeyDown: l, ref: o, tabIndex: c },
                    orientation: _,
                } = n,
                E = r.useMemo(() => ({ id: a, setFocus: s }), [a, s]),
                f = r.useMemo(() => ({ onKeyDown: l, orientation: _, ref: o, id: a, tabIndex: c }), [l, _, o, a, c]);
            return (0, i.jsx)(u.Provider, { value: f, children: (0, i.jsx)(d.Provider, { value: E, children: t }) });
        },
        nC: u,
        rm: c,
        tG: function (e) {
            let { children: t, id: n } = e;
            return t(c(n));
        },
    },
);
