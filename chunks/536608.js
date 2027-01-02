var u = n(582128);
let r = null,
    l = new Set(),
    s = new Map();
function i(e) {
    return (
        l.add(e),
        () => {
            l.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        MP: function (e, t) {
            for (let n of ((r = { projectId: e, text: t }), l)) n();
            let n = s.get(e);
            if (null == n || 0 === n.size) return !1;
            for (let e of n) e();
            return !0;
        },
        X8: function (e, t) {
            let n = u.useRef(t);
            (u.useLayoutEffect(() => {
                n.current = t;
            }),
                u.useEffect(() => {
                    if (null == e) return;
                    let t = s.get(e);
                    null == t && ((t = new Set()), s.set(e, t));
                    let u = () => n.current();
                    return (
                        t.add(u),
                        r?.projectId === e && u(),
                        () => {
                            (t.delete(u), 0 === t.size && s.delete(e));
                        }
                    );
                }, [e]));
        },
        hC: function (e, t) {
            let n = e.trimEnd(),
                u = t.trimEnd();
            return "" === n
                ? t
                : n === u ||
                    n.endsWith(`
${u}`)
                  ? e
                  : `${n}
${t}`;
        },
        mL: function (e, t, n) {
            let l = u.useSyncExternalStore(i, () => r),
                s = u.useRef(n);
            (u.useLayoutEffect(() => {
                s.current = n;
            }),
                u.useEffect(() => {
                    t && null != l && l === r && l.projectId === e && ((r = null), s.current(l.text));
                }, [l, e, t]));
        },
    },
);
