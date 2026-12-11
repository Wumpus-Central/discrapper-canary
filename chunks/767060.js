t.r(n);
var l = t(477900),
    u = t(582128),
    s = t(806163),
    a = t(718446),
    d = t(899847),
    i = t(888292),
    o = t(200197),
    c = t(33666),
    r = t(555291),
    p = t(107766),
    A = t(652215),
    _ = t(355097);
t.d(
    n,
    {},
    {
        default: function () {
            let e = (0, c.A)(),
                n = (0, o.A)(),
                { enabled: t } = i.A.useConfig({ location: "family_center_age_gate" }),
                { teenId: f, linkCode: C } = (0, s.g)(),
                E = null != f && null != C && ("teen" !== e || t);
            return (u.useEffect(() => {
                E && null != f && null != C && (d.Ay.setPendingConnection(f, C), (0, p.Ew)(f, C));
            }, [E, f, C]),
            E)
                ? (0, l.jsx)(s.rd, { to: A.BVt.FAMILY_CENTER })
                : null == e || n
                  ? (0, l.jsx)(r.A, {})
                  : (0, l.jsx)(s.rd, { to: (0, a.T)(_.od.FAMILY_CENTER) });
        },
    },
);
