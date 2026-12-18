t.r(n);
var a = t(477900);
t(582128);
var i = t(855986),
    d = t(189252),
    o = t(771640),
    s = t(976860),
    r = t(385703),
    u = t(582242),
    l = t(206645),
    c = t(930351),
    p = t(655130),
    x = t(452275),
    g = t(23067);
function A() {
    return (0, a.jsx)(x.A, {});
}
t.d(
    n,
    {},
    {
        default: function () {
            let e = (0, u.A)(),
                n = (0, i.bG)(l.Hw, l.WO),
                t = (0, i.bG)([p.A], () => p.A.getAttention()),
                { count: x } = (0, c.Rp)(),
                b = (0, i.bG)([r.A], () => "outdated" === r.A.getConfigState()),
                f = (0, i.bG)([r.A], () => r.A.isPinned());
            return !e || f
                ? null
                : (0, a.jsx)("div", {
                      className: g.N,
                      children: (0, a.jsx)(d.A, {
                          icon: A,
                          tooltip: b
                              ? "Cap config update needed"
                              : `Cap \u00B7 ${x} mentions \u00B7 Your turn in ${t.needsYou} \u00B7 ${t.running} running`,
                          overlay: b
                              ? (0, a.jsx)("span", { className: g.f, children: (0, o.em)() })
                              : x > 0
                                ? (0, a.jsx)("span", { className: g.f, children: (0, o.wN)(x) })
                                : null,
                          onClick: () => (0, s.pX)(n),
                      }),
                  });
        },
    },
);
