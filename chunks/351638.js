var a = l(477900);
l(582128);
var n = l(503698),
    i = l.n(n),
    r = l(3026),
    s = l(834730),
    o = l(939496),
    c = l(996988),
    u = l(260155);
l.d(
    e,
    {},
    {
        A: function (t) {
            let { text: e, textId: l, tags: n, platformIcon: g, platformLabel: m, contextMenu: d } = t,
                { themeType: f } = (0, o.E)();
            return (null == e || "" === e) && null == d
                ? null
                : null == e || "" === e
                  ? (0, a.jsx)("div", { className: i()(u.Si, u.ys), children: d })
                  : (0, a.jsxs)("div", {
                        className: u.wx,
                        children: [
                            (0, a.jsxs)(s.E, {
                                className: u.TK,
                                variant: f === c.d.SIDEBAR ? "body-sm/medium" : "body-xs/medium",
                                color: "text-strong",
                                id: l,
                                children: [
                                    (0, a.jsx)(r.A, { children: e }),
                                    null != g &&
                                        (0, a.jsx)("div", {
                                            role: "image",
                                            "aria-label": m,
                                            "aria-hidden": null == m,
                                            className: u.tV,
                                            style: {
                                                maskImage: `url(${g.whiteSVG})`,
                                                WebkitMaskImage: `url(${g.whiteSVG})`,
                                            },
                                        }),
                                    n,
                                ],
                            }),
                            null != d && (0, a.jsx)("div", { className: u.Si, children: d }),
                        ],
                    });
        },
    },
);
