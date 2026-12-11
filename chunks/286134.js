var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(646514),
    l = n(834730),
    o = n(857722);
let d = { LARGE: "large", SMALL: "small" },
    c = { ROUND: o.LI, ROUND_LEFT: o.kI, ROUND_RIGHT: o.pT, SQUARE: "" };
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                text: t,
                color: n = s.A.colors.BADGE_NOTIFICATION_BACKGROUND.css,
                disableColor: r = !1,
                size: u = d.LARGE,
                shape: _ = c.ROUND,
                className: E,
                style: A,
                ...f
            } = e;
            return (0, i.jsx)(l.E, {
                variant: "body-xs/semibold",
                color: "none",
                className: a()(E, o.Io, _, o.qS, { [o.as]: u === d.LARGE }),
                style: { backgroundColor: r ? void 0 : n, ...A },
                ...f,
                children: t,
            });
        },
        Qo: c,
        oY: d,
    },
);
