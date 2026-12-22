var i = n(463347),
    r = n(334465),
    a = n(652215),
    s = n(746080);
let l = [a.BVt.CONJURE, a.BVt.CONJURE_PROJECT(":projectId")],
    o = a.BVt.CONJURE_APP(":projectId"),
    d = a.BVt.CHANNEL(i.pv.guildId(), s.VV.CONJURE_PROJECT, ":projectId");
function u(e) {
    return (0, r.B)(e, { path: a.BVt.CONJURE_PROJECT(":projectId"), exact: !0 })?.params.projectId ?? null;
}
function c(e) {
    return (0, r.B)(e, { path: o, exact: !0 })?.params.projectId ?? null;
}
n.d(
    t,
    {},
    {
        B: function (e) {
            return null != (0, r.B)(e, { path: o, exact: !0 });
        },
        Br: o,
        EB: function (e) {
            return a.BVt.CHANNEL(e, s.VV.CONJURE);
        },
        Oj: function (e, t) {
            return a.BVt.CHANNEL(e, s.VV.CONJURE_PROJECT, t);
        },
        Vl: function (e) {
            return a.BVt.CONJURE_APP(e);
        },
        WJ: c,
        Ww: u,
        Xj: function (e) {
            return c(e) ?? u(e) ?? (0, r.B)(e, { path: d, exact: !0 })?.params.projectId ?? null;
        },
        _g: l,
        hU: function (e) {
            return null == e ? a.BVt.CONJURE : a.BVt.CONJURE_PROJECT(e);
        },
        tb: function (e) {
            return null != (0, r.B)(e, { path: l, exact: !0 });
        },
    },
);
