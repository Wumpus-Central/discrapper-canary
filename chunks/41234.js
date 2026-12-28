var i = n(582128),
    l = n(672929),
    s = n(165610);
let r = new Set();
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, surface: n, shouldStartClosed: a, isActive: o = !0 } = e,
                d = (0, s.VA)(t, n),
                c = (0, l.A)(t, n),
                [u, h] = i.useState(null);
            return (
                u?.frameId !== d
                    ? (r.delete(d), h({ frameId: d, hasLaunched: !1, isClosed: null == c && a(), wasActive: o }))
                    : o && !u.wasActive && r.has(d)
                      ? (r.delete(d), h({ frameId: d, hasLaunched: (0, s.x1)(c), isClosed: !1, wasActive: !0 }))
                      : (0, s.x1)(c) && (!u.hasLaunched || u.isClosed)
                        ? (r.delete(d), h({ ...u, hasLaunched: !0, isClosed: !1, wasActive: o }))
                        : null == c && (u.hasLaunched || r.has(d)) && !u.isClosed
                          ? h({ ...u, isClosed: !0, wasActive: o })
                          : u.wasActive !== o && h({ ...u, wasActive: o }),
                i.useEffect(
                    () => () => {
                        r.delete(d);
                    },
                    [d],
                ),
                {
                    isClosed: u?.frameId === d && u.isClosed,
                    launch: function () {
                        (r.delete(d), h((e) => (null != e ? { ...e, hasLaunched: !1, isClosed: !1 } : e)));
                    },
                }
            );
        },
        Y: function (e) {
            r.add(e);
        },
    },
);
