var i = n(582128),
    l = n(672929),
    s = n(165610);
let r = new Set(),
    a = new Map(),
    o = new Map(),
    d = new Set();
function c() {
    d.forEach((e) => e());
}
function u(e) {
    return (
        d.add(e),
        () => {
            d.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { applicationId: t, surface: n, shouldStartClosed: d, isActive: u = !0 } = e,
                h = (0, s.VA)(t, n),
                g = (0, l.A)(t, n),
                [m, p] = i.useState(null);
            (m?.frameId !== h
                ? (r.delete(h), p({ frameId: h, hasLaunched: !1, isClosed: null == g && d(), wasActive: u }))
                : u && !m.wasActive && r.has(h)
                  ? (r.delete(h), p({ frameId: h, hasLaunched: (0, s.x1)(g), isClosed: !1, wasActive: !0 }))
                  : (0, s.x1)(g) && (!m.hasLaunched || m.isClosed)
                    ? (r.delete(h), p({ ...m, hasLaunched: !0, isClosed: !1, wasActive: u }))
                    : null == g && (m.hasLaunched || r.has(h)) && !m.isClosed
                      ? p({ ...m, isClosed: !0, wasActive: u })
                      : m.wasActive !== u && p({ ...m, wasActive: u }),
                i.useEffect(() => {
                    function e() {
                        (r.delete(h), p((e) => (null != e ? { ...e, hasLaunched: !1, isClosed: !1 } : e)));
                    }
                    let t = a.get(h);
                    return (
                        null == t && ((t = new Set()), a.set(h, t)),
                        t.add(e),
                        () => {
                            (r.delete(h), t.delete(e), 0 === t.size && a.delete(h));
                        }
                    );
                }, [h]));
            let A = m?.frameId === h && m.isClosed;
            return (
                i.useEffect(() => {
                    if (!A) return;
                    let e = (o.get(h) ?? 0) + 1;
                    return (
                        o.set(h, e),
                        1 === e && c(),
                        () => {
                            let e = (o.get(h) ?? 0) - 1;
                            e <= 0 ? (o.delete(h), c()) : o.set(h, e);
                        }
                    );
                }, [h, A]),
                {
                    isClosed: A,
                    launch: function () {
                        (r.delete(h), p((e) => (null != e ? { ...e, hasLaunched: !1, isClosed: !1 } : e)));
                    },
                }
            );
        },
        Y6: function (e) {
            return i.useSyncExternalStore(u, () => null != e && o.has(e));
        },
        YO: function (e) {
            r.add(e);
        },
        vk: function (e) {
            (r.delete(e), a.get(e)?.forEach((e) => e()));
        },
    },
);
