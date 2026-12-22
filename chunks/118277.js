var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(317097),
    o = n(428689),
    d = n(573435),
    u = n(35455);
let c = [1752220, 3066993, 3447003, 0x9b59b6, 0xe91e63, 0xf1c40f];
function _(e) {
    return (0, l.Hl)(
        c[
            (function (e) {
                let t = 5381,
                    n = 0;
                for (; n < e.length;) t = (33 * t) ^ e.charCodeAt(n++);
                return t >>> 0;
            })(e) % c.length
        ],
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, className: n, icon: a } = e,
                [l, c] = r.useState(_(t));
            return (
                r.useEffect(() => {
                    c(_(t));
                }, [t]),
                (0, i.jsxs)("div", {
                    className: s()(u.iE, n),
                    children: [
                        (0, i.jsx)(d.Ay, {
                            mask: d.Ay.Masks.STATUS_SCREENSHARE,
                            width: 32,
                            height: 32,
                            children:
                                null == a || 0 === a.length
                                    ? (0, i.jsx)("div", {
                                          className: u.Kk,
                                          style: { backgroundColor: l },
                                          children: t[0] ?? "?",
                                      })
                                    : (0, i.jsx)("img", { alt: "", src: a, className: u.Kk }),
                        }),
                        (0, i.jsx)(o.VideoIcon, { size: "md", color: "currentColor", className: u.qS }),
                    ],
                })
            );
        },
    },
);
