n.d(t, { A: () => s });
var i = n(497901),
    l = n(555393),
    a = n(829617);
let r = (0, n(945810).mj)({
    name: "2026-10-code-blurple-teaser",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var o = n(712620);
function s(e) {
    let { enabled: t } = r.useConfig({ location: e }),
        n = (0, l.N)(),
        s = (0, i.A)(o.kX);
    return t && null != n && n.isEligible ? (null != s ? a.b.COUNTDOWN : a.b.ALMOST_HERE) : a.b.NONE;
}
