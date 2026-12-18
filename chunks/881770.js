var n = a(582128),
    l = a(855986),
    s = a(46653),
    r = a(610708),
    i = a(396055),
    d = a(385703);
let u = new Map(),
    o = new Map(),
    c = new Set();
function p(e) {
    return `${s.default.getId() ?? ""}:${e}`;
}
function m(e, t, a) {
    let n = s.default.getId(),
        l = p(e);
    clearTimeout(u.get(l)?.timer);
    let i = { value: t, persist: a };
    (u.set(l, i),
        o.get(l)?.forEach((e) => (0, r.N_)("Cap toggle listener", e)()),
        c.forEach((e) => (0, r.N_)("Cap toggle listener", e)(l)),
        h(n, i));
}
function h(e, t) {
    t.timer = setTimeout(() => {
        ((t.timer = void 0), s.default.getId() === e && ((t.written = !0), t.persist(t.value)));
    }, 300);
}
function g(e, t, a) {
    let l = p(e),
        r = n.useCallback(
            (e) => {
                let t = o.get(l) ?? new Set();
                return (
                    t.add(e),
                    o.set(l, t),
                    () => {
                        (t.delete(e), 0 === t.size && o.delete(l));
                    }
                );
            },
            [l],
        );
    return (
        n.useEffect(() => {
            let e = u.get(l);
            e?.written && e.value === t
                ? u.delete(l)
                : null == e || null != e.timer || e.written || h(s.default.getId(), e);
        }, [l, t]),
        [n.useSyncExternalStore(r, () => u.get(l)?.value ?? t), (t) => m(e, t, a)]
    );
}
a.d(
    t,
    {},
    {
        Ay: g,
        O3: m,
        Yk: function (e, t) {
            let a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                n = (0, l.bG)([d.A], () => d.A.getThreadDetails(e)?.expandedSections?.[t] ?? a, [e, t, a]);
            return g(`details:${e}:${t}`, n, (a) => (0, i.tu)(e, t, a));
        },
        jL: function () {
            for (let [e, t] of u)
                e.startsWith(`${s.default.getId() ?? ""}:`) &&
                    (clearTimeout(t.timer),
                    (t.timer = void 0),
                    t.written || ((t.written = !0), t.persist(t.value)),
                    (o.get(e)?.size ?? 0) === 0 && u.delete(e));
        },
        nX: function (e, t) {
            let a = (0, l.bG)([d.A], () => d.A.getThreadDetails(e)?.expandedEarlier?.[t] === !0, [e, t]);
            return g(`earlier:${e}:${t}`, a, (a) => (0, i.ci)(e, t, a));
        },
        oQ: function (e, t) {
            function a(a) {
                a.startsWith(p(t)) && e();
            }
            return (
                c.add(a),
                () => {
                    c.delete(a);
                }
            );
        },
        qM: function (e, t) {
            let a = p(e);
            m(e, !1, () => {
                try {
                    t();
                } finally {
                    u.delete(a);
                }
            });
        },
        qv: function (e, t) {
            return u.get(p(e))?.value ?? t;
        },
    },
);
