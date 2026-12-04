var s = r(477900),
    n = r(582128),
    l = r(192308),
    a = r(123292),
    i = r(202863),
    o = r(792996),
    u = r(341333);
function d() {
    let e = n.useRef(null);
    return (0, s.jsx)(a.Q, {
        text: o.intl.string(o.t.qSVpwd),
        textVariant: "body-sm/medium",
        buttonRef: e,
        onClick: () => {
            (0, l.mM)(async () => {
                let { default: t } = await Promise.all([
                    r.e(14865),
                    r.e(596104),
                    r.e(615643),
                    r.e(958428),
                    r.e(679211),
                    r.e(652212),
                    r.e(687142),
                    r.e(781998),
                    r.e(272441),
                ]).then(r.bind(r, 271072));
                return (r) => (0, s.jsx)(t, { ...r, returnRef: e });
            });
        },
    });
}
r.d(
    t,
    {},
    {
        A: function () {
            return (0, i.j)("GIFPicker") ? (0, s.jsx)(d, {}) : null;
        },
        d: function () {
            return (0, i.j)("GIFPicker") ? (0, s.jsx)("div", { className: u.k, children: (0, s.jsx)(d, {}) }) : null;
        },
    },
);
