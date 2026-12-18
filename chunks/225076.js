n(205816);
var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(775602);
function o(e) {
    return null != e && "object" == typeof e && Object.getPrototypeOf(e) === Object.prototype;
}
function a() {
    let e = new Map(),
        t = new Set(),
        n = 0,
        i = null;
    function s() {
        let n = null;
        for (let t of e.values())
            (null == n ||
                (!0 === n.props.isClosing && !0 !== t.props.isClosing) ||
                ((!0 === n.props.isClosing) == (!0 === t.props.isClosing) && t.order > n.order)) &&
                (n = t);
        let l = n?.props ?? null;
        l !== i && ((i = l), t.forEach((e) => e()));
    }
    return {
        set(t, i) {
            let r = e.get(t);
            (null != r &&
                (function e(t, n) {
                    let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                    if (Object.is(t, n)) return !0;
                    if (i > 6) return !1;
                    if (l.isValidElement(t) && l.isValidElement(n))
                        return t.type === n.type && t.key === n.key && e(t.props, n.props, i + 1);
                    if (Array.isArray(t) && Array.isArray(n))
                        return t.length === n.length && t.every((t, l) => e(t, n[l], i + 1));
                    if (o(t) && o(n)) {
                        let l = Object.keys(t);
                        return (
                            l.length === Object.keys(n).length &&
                            l.every((l) => Object.hasOwn(n, l) && e(t[l], n[l], i + 1))
                        );
                    }
                    return !1;
                })(r.props, i)) ||
                (e.set(t, { props: i, order: r?.order ?? n++ }), s());
        },
        remove(t) {
            e.delete(t) && s();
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
let c = l.createContext(null);
function u() {
    return () => {};
}
function d() {
    return null;
}
n.d(
    t,
    {},
    {
        $W: function (e) {
            let { children: t } = e,
                [n] = l.useState(a);
            return (0, i.jsx)(c.Provider, { value: n, children: t });
        },
        FC: function () {
            let e = l.useContext(c),
                t = l.useSyncExternalStore(e?.subscribe ?? u, e?.getSnapshot ?? d),
                [n, i] = l.useState(null),
                [o, a] = l.useState("lingering");
            (null != t && t !== n && i(t), null != t && "lingering" !== o && a("lingering"));
            let m = (0, s.bG)([r.Ay], () => r.Ay.useReducedMotion, []);
            null == t && null != n && (!0 === n.isClosing || m) && i(null);
            let f = null == t && null != n && !0 !== n.isClosing && !m;
            return (l.useEffect(() => {
                if (!f) return;
                let e = setTimeout(
                    () => {
                        "lingering" === o ? a("closing") : (i(null), a("lingering"));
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
            let t = l.useContext(c),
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
