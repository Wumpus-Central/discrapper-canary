var d = a(477900);
a(582128);
var e = a(534514),
    r = a(834730),
    n = a(331322),
    c = a(187586);
a.d(
    i,
    {},
    {
        A: function (s) {
            let { title: i, description: a, titleId: l, trailing: t } = s,
                h = (0, d.jsx)(e.D, { id: l, variant: "heading-md/semibold", children: i }),
                o = (0, d.jsx)(r.E, { variant: "body-sm/normal", color: "text-subtle", children: a });
            return null == t
                ? (0, d.jsxs)(n.B, { gap: 4, children: [h, o] })
                : (0, d.jsxs)("div", {
                      className: c.L,
                      children: [h, (0, d.jsx)("div", { className: c.Z, children: t }), o],
                  });
        },
    },
);
