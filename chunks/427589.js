var i = n(477900);
n(582128);
var r = n(627363),
    l = n(522265),
    s = n(104299),
    a = n(486020);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { project: t, size: n, className: o } = e,
                d = t.application_id,
                { data: u } = (0, r.YY)(d),
                c = u?.icon != null ? a.Ay.getApplicationIconURL({ id: d, icon: u.icon, size: n }) : null;
            return null != c
                ? (0, i.jsx)("img", { src: c, alt: "", className: o })
                : (0, i.jsx)(s.A, { applicationId: d, name: t.name, glyphSize: (0, l.w)(n).glyphSize, className: o });
        },
    },
);
