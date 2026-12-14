var r = n(582128),
    l = n(164636),
    i = n(287809),
    u = n(695515),
    a = n(923531),
    s = n(438732),
    o = n(500470),
    f = n(989947),
    d = n(191627);
function c(t) {
    let e = (0, l.bG)([u.A], () => u.A.getLinkedUsers());
    return r.useMemo(
        () =>
            Object.values(e)
                .filter((e) => null != e && e.link_status === t)
                .sort((t, e) => new Date(t.updated_at).getTime() - new Date(e.updated_at).getTime())
                .map((t) => t.user_id)
                .filter((t) => null != t),
        [e, t],
    );
}
function y(t) {
    let e = c(t);
    return (0, l.yK)([i.default], () => e.map((t) => i.default.getUser(t))).filter((t) => null != t);
}
function g() {
    return c(d.Ef.ACTIVE);
}
function A() {
    let t = (0, l.bG)([u.A], () => u.A.getLinkedUsers());
    return r.useMemo(
        () => Object.values(t).some((t) => null != t && t.link_status === d.Ef.ACTIVE && t.link_type === d.QM.CHILD),
        [t],
    );
}
n.d(
    e,
    {},
    {
        Du: function () {
            let t = (0, l.bG)([u.A], () => u.A.getLinkedUsers());
            return r.useMemo(
                () =>
                    Object.values(t).some(
                        (t) => null != t && t.link_status === d.Ef.ACTIVE && t.link_type === d.QM.PARENT,
                    ),
                [t],
            );
        },
        GR: function () {
            return y(d.Ef.ACTIVE);
        },
        Ld: function (t) {
            let e = (0, l.bG)([u.A], () => u.A.getLinkedUsers());
            return null != t && (e[t]?.teen_requires_parental_consent ?? !1);
        },
        Li: function () {
            return g().length > 0;
        },
        VE: function () {
            let t = (0, l.bG)([u.A], () => u.A.getLinkCode()),
                e = (0, l.bG)([i.default], () => i.default.getCurrentUser());
            return null == t || null == e ? null : (0, d.jZ)(e.id, t);
        },
        VT: function () {
            let t = (0, l.bG)([i.default], () => i.default.getCurrentUser()),
                e = (0, l.bG)([u.A], () => u.A.getLinkedUsers());
            return null == t
                ? 0
                : Object.values(e).filter((e) => null != e && e.link_status === d.Ef.PENDING && t.id !== e.requestor_id)
                      .length;
        },
        W1: function () {
            return g().length;
        },
        X6: A,
        XC: function (t, e) {
            let n = (0, l.bG)([u.A], () => u.A.getLinkTimestamp(t));
            return null != n ? (0, a.mV)(Date.parse(n), e === d.Ef.PENDING ? d.lu : d.dI) : null;
        },
        v4: function (t) {
            let e = (0, f.A)(),
                n = (0, o.k)(),
                r = (0, l.bG)([u.A], () => (null == n ? null : u.A.getRangeStartTimestamp()));
            return null == r ? null : (0, a.i6)(new Date(r).getTime(), () => t, e ? 35 : 7);
        },
        vx: g,
        xk: y,
        xr: function () {
            let t = (0, s.A)(),
                e = A();
            return g().length >= (t || e ? 8 : 3);
        },
    },
);
