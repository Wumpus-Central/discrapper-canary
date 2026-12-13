var s = r(477900);
r(582128);
var n = r(503698),
    l = r.n(n),
    i = r(522265),
    a = r(104299),
    c = r(470613);
let u = {
    header: { pixels: 20, className: c.wx },
    title: { pixels: 24, className: c.DD },
    sidebar: { pixels: 32, className: c.pz },
    card: { pixels: 40, className: c.Nr },
    list: { pixels: 44, className: c.p_ },
    dialog: { pixels: 48, className: c.r3 },
};
r.d(
    t,
    {},
    {
        A: function (e) {
            let { project: t, size: r, className: n } = e,
                { pixels: p, className: d } = u[r],
                { url: o, glyphSize: N } = (0, i.A)(t, p);
            return null == o
                ? (0, s.jsx)(a.A, {
                      applicationId: t.application_id,
                      name: t.name,
                      glyphSize: N,
                      className: l()(c.Gt, d, n),
                  })
                : (0, s.jsx)("img", { alt: "", src: o, className: l()(c.Gt, c.Sl, d, n) });
        },
    },
);
