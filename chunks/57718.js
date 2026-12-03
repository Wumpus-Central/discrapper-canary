var s,
    i = n(477900);
n(582128);
var o = n(503698),
    r = n.n(o),
    a = n(156150),
    l = n(646514),
    u = n(462887),
    c = n(401432),
    C = n(859799),
    d = n(760914),
    E = n(557637),
    A = n(652215),
    x = n(935250),
    I = (((s = {})[(s.SMALL = 2)] = "SMALL"), (s[(s.MEDIUM = 8)] = "MEDIUM"), s);
n.d(
    e,
    {},
    {
        Ay: function (t) {
            let {
                    className: e,
                    logotypeClassName: n,
                    gameTileSize: s = 24,
                    quest: o,
                    separatorSpacing: I = 2,
                    theme: f = A.NJ8.DARK,
                    withCosponsor: T = !0,
                    withGameTile: O = !0,
                    logotypeStyle: L,
                    onLoadComplete: S,
                } = t,
                _ = (0, u.M)(f) ? A.NJ8.DARK : A.NJ8.LIGHT,
                y = (0, C.a5)(o.id, _),
                g = T && null != o.config.cosponsorMetadata && null != y;
            return (0, i.jsxs)("div", {
                className: r()(x.Iu, e),
                children: [
                    O &&
                        (0, i.jsx)(E._M, {
                            id: "QuestPartnerBranding_gameTile",
                            children: (t) =>
                                (0, i.jsx)("img", {
                                    ref: t,
                                    className: x._Y,
                                    alt: "",
                                    src: (0, d.tW)(o, d.fY.GAME_TILE, _).url,
                                    style: {
                                        borderRadius: (function (t) {
                                            switch (t) {
                                                case 24:
                                                    return 3;
                                                case 32:
                                                    return 4;
                                            }
                                        })(s),
                                        width: s,
                                        height: s,
                                    },
                                    onLoad: S,
                                }),
                        }),
                    (0, i.jsx)(E._M, {
                        id: "QuestPartnerBranding_gameLogotype",
                        children: (t) =>
                            (0, i.jsx)(a.animated.img, {
                                ref: t,
                                className: r()(x.lW, n, { [x.TO]: g }),
                                style: L,
                                alt: o.config.messages.gameTitle,
                                src: (0, d.tW)(o, d.fY.LOGO_TYPE, _).url,
                                onLoad: S,
                            }),
                    }),
                    g &&
                        (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)("div", {
                                    className: x.ub,
                                    style: { margin: `0 ${I}px` },
                                    children: (0, i.jsx)(c.XSmallBoldIcon, {
                                        className: x.JB,
                                        color: l.A.colors.WHITE,
                                    }),
                                }),
                                (0, i.jsx)(E._M, {
                                    id: "QuestPartnerBranding_cosponsorLogotype",
                                    children: (t) =>
                                        (0, i.jsx)(a.animated.img, {
                                            ref: t,
                                            className: r()(x.lW, x.TO, n),
                                            style: L,
                                            alt: o.config.cosponsorMetadata?.name ?? "",
                                            src: y.url,
                                            onLoad: S,
                                        }),
                                }),
                            ],
                        }),
                ],
            });
        },
        C8: I,
    },
);
