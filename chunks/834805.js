var n = r(477900),
    l = r(364801),
    a = r(498381),
    i = r(891167),
    c = r(132407);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { bannerSrc: t, logoSrc: r, backgroundColor: s, href: u, children: o } = e;
            return (0, n.jsx)("div", {
                className: c.ZK,
                children: (0, n.jsx)(l.A, {
                    backgroundImage: t,
                    backgroundColor: s,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "left center",
                    padding: "var(--space-8)",
                    children: (0, n.jsxs)("div", {
                        className: c.Qs,
                        children: [
                            (0, n.jsxs)("div", {
                                className: c.VW,
                                children: [
                                    null != r &&
                                        (0, n.jsx)("div", { className: c.wm, children: (0, n.jsx)(i.A, { src: r }) }),
                                    null != u &&
                                        (0, n.jsx)(a.aF, {
                                            variant: "overlay-primary",
                                            href: u,
                                            ctaText: "COLLECTIBLES_SHOP_THE_COLLECTION",
                                        }),
                                ],
                            }),
                            null != o && (0, n.jsx)("div", { className: c.Y_, children: o }),
                        ],
                    }),
                }),
            });
        },
    },
);
