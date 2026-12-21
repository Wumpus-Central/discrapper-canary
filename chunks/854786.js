(n(134528), n(947204));
var i = n(477900),
    r = n(582128),
    a = n(196765),
    s = n(192308),
    l = n(231723);
let o = r.createContext(null),
    d = (0, a.v)(() => ({}));
function c(e, t, n) {
    d.setState((i) => {
        let r = { ...i[e] };
        for (let e of t) {
            let t = (r[e] ?? 0) + n;
            t > 0 ? (r[e] = t) : delete r[e];
        }
        return { ...i, [e]: r };
    });
}
n.d(
    t,
    {},
    {
        CG: function () {
            let e = r.useContext(o),
                t = (0, s.re)((t) => null != e && t[e.contextKey]?.at(-1)?.key === e.modalKey),
                n = d((t) => null != e && t[e.contextKey]?.[e.modalKey] != null),
                i = e?.transitionState;
            return r.useMemo(
                () => (null == e ? null : { isTopModalVisually: t && !n, transition: i ?? l.ip.ENTERING }),
                [e, t, n, i],
            );
        },
        b8: function (e, t) {
            if (0 === t.length) return () => {};
            c(e, t, 1);
            let n = !1;
            return () => {
                n || ((n = !0), c(e, t, -1));
            };
        },
        bY: function (e) {
            let { modalKey: t, contextKey: n, transitionState: a, children: s } = e,
                l = r.useMemo(() => ({ modalKey: t, contextKey: n, transitionState: a }), [t, n, a]);
            return (0, i.jsx)(o.Provider, { value: l, children: s });
        },
    },
);
