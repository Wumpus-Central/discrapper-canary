var l = n(477900),
    i = n(582128),
    s = n(855986),
    r = n(775602);
function o() {
    let e = new Map(),
        t = new Set(),
        n = 0,
        l = null;
    function i() {
        let n = null;
        for (let t of e.values())
            (null == n ||
                (!0 === n.props.isClosing && !0 !== t.props.isClosing) ||
                ((!0 === n.props.isClosing) == (!0 === t.props.isClosing) && t.order > n.order)) &&
                (n = t);
        ((l = n?.props ?? null), t.forEach((e) => e()));
    }
    return {
        set(t, l) {
            let s = e.get(t);
            (e.set(t, { props: l, order: s?.order ?? n++ }), i());
        },
        remove(t) {
            e.delete(t) && i();
        },
        subscribe: (e) => (
            t.add(e),
            () => {
                t.delete(e);
            }
        ),
        getSnapshot: () => l,
    };
}
let a = i.createContext(null);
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
                [n] = i.useState(o);
            return (0, l.jsx)(a.Provider, { value: n, children: t });
        },
        FC: function () {
            let e = i.useContext(a),
                t = i.useSyncExternalStore(e?.subscribe ?? c, e?.getSnapshot ?? u),
                [n, l] = i.useState(null),
                [o, d] = i.useState("lingering");
            (null != t && t !== n && l(t), null != t && "lingering" !== o && d("lingering"));
            let m = (0, s.bG)([r.Ay], () => r.Ay.useReducedMotion, []);
            null == t && null != n && (!0 === n.isClosing || m) && l(null);
            let f = null == t && null != n && !0 !== n.isClosing && !m;
            return (i.useEffect(() => {
                if (!f) return;
                let e = setTimeout(
                    () => {
                        "lingering" === o ? d("closing") : (l(null), d("lingering"));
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
            let t = i.useContext(a),
                [n] = i.useState(() => Symbol("inspector"));
            return (
                i.useLayoutEffect(() => {
                    t?.set(n, e);
                }),
                i.useLayoutEffect(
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
