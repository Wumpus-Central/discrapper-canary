(t.r(n), t.d(n, { default: () => C }));
var l = t(477900),
    u = t(582128),
    s = t(806163),
    a = t(718446),
    d = t(899847),
    i = t(888292),
    o = t(438732),
    c = t(834981),
    r = t(33666),
    p = t(281906),
    A = t(107766),
    _ = t(652215),
    f = t(355097);
function C() {
    let e,
        n,
        t = (0, r.A)(),
        C = ((e = (0, o.A)()), (n = (0, c.X6)()), e || n),
        { enabled: E } = i.A.useConfig({ location: "family_center_age_gate" }),
        { teenId: g, linkCode: h } = (0, s.g)(),
        k = null != g && null != h && ("teen" !== t || E);
    return (u.useEffect(() => {
        k && null != g && null != h && (d.Ay.setPendingConnection(g, h), (0, A.Ew)(g, h));
    }, [k, g, h]),
    k)
        ? (0, l.jsx)(s.rd, { to: _.BVt.FAMILY_CENTER })
        : null == t || C
          ? (0, l.jsx)(p.A, {})
          : (0, l.jsx)(s.rd, { to: (0, a.T)(f.od.FAMILY_CENTER) });
}
