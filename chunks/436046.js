n.d(t, { A: () => s });
var i = n(497901),
    l = n(555393),
    r = n(829617);
let a = (0, n(945810).mj)({
    name: "2026-10-code-blurple-teaser",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var o = n(712620);
function s(e, t) {
    let { enabled: n } = a.useConfig({ location: e }, t),
        s = (0, l.N)(),
        d = (0, i.A)(o.kX);
    return n && null != s && s.isEligible ? (null != d ? r.b.COUNTDOWN : r.b.ALMOST_HERE) : r.b.NONE;
}
