var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    s = n(514042),
    o = n(834730),
    u = n(939249),
    c = n(153171);
function d(e) {
    return i()(c._B, { [c.ND]: e });
}
function f(e, t) {
    let { name: n, thumbSrc: l = null, thumb: a, compact: i = !1, subText: u, onThumbError: d } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != a
                ? a
                : null != l
                  ? (0, r.jsx)("img", { src: l, alt: "", className: c.gJ, onError: d })
                  : (0, r.jsx)(s.FileIcon, { size: i ? "xs" : "sm", color: "currentColor" }),
            (0, r.jsxs)("div", {
                className: c.Wd,
                children: [
                    (0, r.jsx)(o.E, { variant: "body-sm/medium", color: "text-default", className: c.Rr, children: n }),
                    null != u && !1 !== u ? (0, r.jsx)("span", { id: t, children: u }) : null,
                ],
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        n: function (e) {
            let { name: t, thumbSrc: n, ariaLabel: l, onClick: a, onThumbError: s } = e;
            return (0, r.jsx)(u.D, {
                className: i()(d(!0), c.w8),
                onClick: a,
                "aria-label": l,
                children: f({ name: t, thumbSrc: n, compact: !0, onThumbError: s }),
            });
        },
        p: function (e) {
            let { compact: t = !1, onOpen: n, openAriaLabel: a, name: s, subText: o, children: m } = e,
                p = l.useId(),
                h = null != o && !1 !== o,
                g = f(e, h ? p : void 0);
            return (0, r.jsxs)("div", {
                className: i()(d(t), { [c.Of]: null != n }),
                children: [
                    null != n
                        ? (0, r.jsx)(u.D, {
                              className: c.qH,
                              onClick: n,
                              "aria-label": a ?? s,
                              "aria-describedby": h ? p : void 0,
                              children: g,
                          })
                        : g,
                    m,
                ],
            });
        },
    },
);
