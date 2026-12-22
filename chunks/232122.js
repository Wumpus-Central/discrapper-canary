var s = i(477900),
    l = i(582128),
    n = i(503698),
    a = i.n(n),
    r = i(534514),
    c = i(696986),
    o = i(939249),
    d = i(834730),
    u = i(847374),
    m = i(646514),
    g = i(975571),
    T = i(652215),
    x = i(146587),
    h = i(462150);
let f = [
    { getQuestion: () => x.intl.string(x.t.C4J8UB), getAnswer: () => x.intl.string(x.t.nhkk6k) },
    {
        getQuestion: () => x.intl.string(x.t.ai4ym2),
        getAnswer: () => x.intl.format(x.t["8zlqlD"], { helpCenterUrl: g.A.getArticleURL(T.MVz.GUILD_BOOSTING_FAQ) }),
    },
    { getQuestion: () => x.intl.string(x.t.kMVGsC), getAnswer: () => x.intl.string(x.t["Vz/SCQ"]) },
    { getQuestion: () => x.intl.string(x.t.kYmXWF), getAnswer: () => x.intl.string(x.t["+OURPp"]) },
    { getQuestion: () => x.intl.string(x.t["LsX/vb"]), getAnswer: () => x.intl.string(x.t["3TeauK"]) },
    { getQuestion: () => x.intl.string(x.t.fRlnXU), getAnswer: () => x.intl.string(x.t.bTRacj) },
    { getQuestion: () => x.intl.string(x.t["8Mu5Q9"]), getAnswer: () => x.intl.string(x.t["2T5iPo"]) },
    { getQuestion: () => x.intl.string(x.t["6EN+TZ"]), getAnswer: () => x.intl.string(x.t.NZax1u) },
    { getQuestion: () => x.intl.string(x.t.f5B4EW), getAnswer: () => x.intl.string(x.t.Aje8Pb) },
];
i.d(
    t,
    {},
    {
        A: function (e) {
            let { className: t } = e,
                [i, n] = l.useState(null),
                [g, T] = l.useState(null);
            return (0, s.jsxs)("div", {
                className: a()(h.iE, t),
                children: [
                    (0, s.jsx)(r.D, {
                        className: h.R_,
                        variant: "heading-xxl/semibold",
                        children: x.intl.string(x.t.HPJ6Nj),
                    }),
                    (0, s.jsx)(c.h, { size: 32 }),
                    (0, s.jsx)("ul", {
                        className: h.p_,
                        children: f.map((e, t) => {
                            let l = i === t,
                                r = g === t,
                                c = l || r ? "text-default" : "text-muted";
                            return (0, s.jsxs)(
                                o.D,
                                {
                                    tag: "li",
                                    className: a()(h.Aw, { [h.$K]: l }),
                                    onClick: () => n((e) => (e === t ? null : t)),
                                    onMouseEnter: () => T(t),
                                    onMouseLeave: () => T(null),
                                    children: [
                                        (0, s.jsxs)("div", {
                                            className: h.k7,
                                            children: [
                                                (0, s.jsx)(d.E, {
                                                    className: h.b1,
                                                    color: c,
                                                    variant: "heading-sm/semibold",
                                                    tag: "span",
                                                    children: e.getQuestion(),
                                                }),
                                                (0, s.jsx)(u.ChevronSmallDownIcon, {
                                                    size: "sm",
                                                    color: m.A.colors.INTERACTIVE_ICON_DEFAULT,
                                                    className: h.q4,
                                                    style: { transform: l ? "rotate(180deg)" : "rotate(0deg)" },
                                                }),
                                            ],
                                        }),
                                        l &&
                                            (0, s.jsx)(d.E, {
                                                className: h.ZF,
                                                color: "text-muted",
                                                variant: "body-sm/medium",
                                                children: e.getAnswer(),
                                            }),
                                    ],
                                },
                                t,
                            );
                        }),
                    }),
                ],
            });
        },
        m: f,
    },
);
