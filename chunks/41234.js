var i = n(582128),
    r = n(672929),
    a = n(165610);
let s = new Set();
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, surface: n, shouldStartClosed: l } = e,
                o = (0, a.VA)(t, n),
                d = (0, r.A)(t, n),
                [u, c] = i.useState(null);
            return (
                u?.frameId !== o
                    ? c({ frameId: o, hasLaunched: !1, isClosed: null == d && (s.has(o) || l()) })
                    : (0, a.x1)(d) && !u.hasLaunched
                      ? c({ ...u, hasLaunched: !0 })
                      : null == d && u.hasLaunched && !u.isClosed && c({ ...u, isClosed: !0 }),
                i.useEffect(() => {
                    u?.hasLaunched === !0 && (u.isClosed ? s.add(u.frameId) : s.delete(u.frameId));
                }, [u]),
                {
                    isClosed: u?.frameId === o && u.isClosed,
                    launch: function () {
                        c((e) => (null != e ? { ...e, hasLaunched: !1, isClosed: !1 } : e));
                    },
                }
            );
        },
        z: function (e) {
            return s.has(e);
        },
    },
);
