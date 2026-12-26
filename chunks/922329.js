var r = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    i = n(514042),
    s = n(834730);
if (221552 == n.j) var o = n(939249);
var u = n(153171);
function c(e) {
    return a()(u._B, { [u.ND]: e });
}
function d(e) {
    let { name: t, thumbSrc: n = null, thumb: l, compact: a = !1, subText: o, children: c, onThumbError: d } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != l
                ? l
                : null != n
                  ? (0, r.jsx)("img", { src: n, alt: "", className: u.gJ, onError: d })
                  : (0, r.jsx)(i.FileIcon, { size: a ? "xs" : "sm", color: "currentColor" }),
            (0, r.jsxs)("div", {
                className: u.Wd,
                children: [
                    (0, r.jsx)(s.E, { variant: "body-sm/medium", color: "text-default", className: u.Rr, children: t }),
                    o,
                ],
            }),
            c,
        ],
    });
}
n.d(
    t,
    {},
    {
        n: function (e) {
            let { name: t, thumbSrc: n, ariaLabel: l, onClick: i, onThumbError: s } = e;
            return (0, r.jsx)(o.D, {
                className: a()(c(!0), u.w8),
                onClick: i,
                "aria-label": l,
                children: d({ name: t, thumbSrc: n, compact: !0, onThumbError: s }),
            });
        },
        p: function (e) {
            return (0, r.jsx)("div", { className: c(e.compact ?? !1), children: d(e) });
        },
    },
);
