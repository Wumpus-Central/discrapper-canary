var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(775602);
function o() {
    let e = new Map(),
        t = new Set(),
        n = 0,
        i = null;
    function l() {
        let n = null;
        for (let t of e.values())
            (null == n ||
                (!0 === n.props.isClosing && !0 !== t.props.isClosing) ||
                ((!0 === n.props.isClosing) == (!0 === t.props.isClosing) && t.order > n.order)) &&
                (n = t);
        ((i = n?.props ?? null), t.forEach((e) => e()));
    }
    return {
        set(t, i) {
            let s = e.get(t);
            (e.set(t, { props: i, order: s?.order ?? n++ }), l());
        },
        remove(t) {
            e.delete(t) && l();
        },
        subscribe: (e) => (
            t.add(e),
            () => {
                t.delete(e);
            }
        ),
        getSnapshot: () => i,
    };
}
let a = l.createContext(null);
function c() {
    return () => {};
}
function u() {
    return null;
}
n.d(
    t,
    {},
    {
        $W: function (e) {
            let { children: t } = e,
                [n] = l.useState(o);
            return (0, i.jsx)(a.Provider, { value: n, children: t });
        },
        FC: function () {
            let e = l.useContext(a),
                t = l.useSyncExternalStore(e?.subscribe ?? c, e?.getSnapshot ?? u),
                [n, i] = l.useState(null),
                [o, d] = l.useState("lingering");
            (null != t && t !== n && i(t), null != t && "lingering" !== o && d("lingering"));
            let m = (0, s.bG)([r.Ay], () => r.Ay.useReducedMotion, []);
            null == t && null != n && (!0 === n.isClosing || m) && i(null);
            let f = null == t && null != n && !0 !== n.isClosing && !m;
            return (l.useEffect(() => {
                if (!f) return;
                let e = setTimeout(
                    () => {
                        "lingering" === o ? d("closing") : (i(null), d("lingering"));
                    },
                    "lingering" === o ? 250 : 150,
                );
                return () => clearTimeout(e);
            }, [f, o]),
            null != t)
                ? t
                : f && null != n
                  ? "closing" === o
                      ? { ...n, isClosing: !0 }
                      : n
                  : null;
        },
        QG: function (e) {
            let t = l.useContext(a),
                [n] = l.useState(() => Symbol("inspector"));
            return (
                l.useLayoutEffect(() => {
                    t?.set(n, e);
                }),
                l.useLayoutEffect(
                    () => () => {
                        t?.remove(n);
                    },
                    [t, n],
                ),
                null != t
            );
        },
    },
);
