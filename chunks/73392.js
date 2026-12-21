var i = n(503698),
    r = n.n(i),
    a = n(559949),
    s = n(676279),
    l = n(913563),
    o = n(824994),
    d = n(516064);
let c = {
    [a.x.DEFAULT]: "",
    [a.x.CHERRY_BOMB]: d.u_,
    [a.x.CHICLE]: d.xO,
    [a.x.MUSEO_MODERNO]: d._,
    [a.x.NEO_CASTEL]: d.pN,
    [a.x.PIXELIFY]: d.f,
    [a.x.SINISTRE]: d.yH,
    [a.x.ZILLA_SLAB]: d.FR,
    [a.x.PLAYPEN_SANS]: d.R_,
    [a.x.ORBITRON]: d.yT,
    [a.x.NEW_ROCKER]: d.NX,
    [a.x.KALAM]: d.x4,
    [a.x.HEXAGON]: d.qP,
};
function u(e) {
    return { name: (0, l.A)(e), className: c[e] ?? "" };
}
n.d(
    t,
    {},
    {
        a: function (e) {
            let { displayNameStyles: t, compensateForSafari: n = !0 } = e;
            if (!(0, o.W)({ location: "useDisplayNameStylesFont" }) || null == t) return "";
            let i = u(t.fontId);
            return "" === i.className ? "" : r()(d.zt, i.className, { [d.VM]: n && (0, s.nr)() });
        },
        p: u,
    },
);
