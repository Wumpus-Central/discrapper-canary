var n = r(477900),
    l = r(498381),
    a = r(891167),
    i = r(362373);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { bannerSrc: t, logoSrc: r, backgroundColor: c, href: s, children: u } = e;
            return (0, n.jsxs)("div", {
                className: i.ZK,
                children: [
                    (0, n.jsx)("div", {
                        className: i.vK,
                        style: null != c ? { background: c } : void 0,
                        children: (0, n.jsx)(a.A, { src: t }),
                    }),
                    (0, n.jsxs)("div", {
                        className: i.Qs,
                        children: [
                            (0, n.jsxs)("div", {
                                className: i.wx,
                                children: [
                                    null != r &&
                                        (0, n.jsx)("div", { className: i.wm, children: (0, n.jsx)(a.A, { src: r }) }),
                                    null != s &&
                                        (0, n.jsx)(l.aF, {
                                            variant: "overlay-primary",
                                            href: s,
                                            ctaText: "COLLECTIBLES_SHOP_THE_COLLECTION",
                                        }),
                                ],
                            }),
                            null != u && (0, n.jsx)("div", { className: i.Y_, children: u }),
                        ],
                    }),
                ],
            });
        },
    },
);
