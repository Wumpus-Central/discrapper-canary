var r = e(477900);
e(582128);
var t = e(534514),
    a = e(834730),
    u = e(331322),
    s = e(187586);
e.d(
    n,
    {},
    {
        A: function (l) {
            let { title: n, description: e, titleId: i, trailing: c } = l,
                o = (0, r.jsx)(t.D, { id: i, variant: "heading-md/semibold", children: n }),
                d = (0, r.jsx)(a.E, { variant: "body-sm/normal", color: "text-subtle", children: e });
            return null == c
                ? (0, r.jsxs)(u.B, { gap: 4, children: [o, d] })
                : (0, r.jsxs)("div", {
                      className: s.L,
                      children: [o, (0, r.jsx)("div", { className: s.Z, children: c }), d],
                  });
        },
    },
);
