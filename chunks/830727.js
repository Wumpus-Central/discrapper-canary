l.d(e, { N: () => _ });
var i = l(477900),
    s = l(582128),
    n = l(503698),
    r = l.n(n),
    a = l(366010),
    d = l(38021),
    o = l(43990),
    u = l(646514),
    c = l(834730),
    m = l(323384),
    g = l(845798),
    f = l(179866),
    p = l(534514),
    h = l(215380),
    b = l(146587),
    y = l(319063);
let j = s.memo(function (t) {
    let { columns: e } = t,
        l = [
            {
                id: "discord",
                Icon: m.AppsIcon,
                title: b.intl.string(h.default["O8R++2"]),
                body: b.intl.string(h.default["2b7Y2p"]),
            },
            {
                id: "together",
                Icon: g.ChatSmileIcon,
                title: b.intl.string(h.default["9Ynt/d"]),
                body: b.intl.string(h.default.GDZwcy),
            },
            {
                id: "trust",
                Icon: f.ShieldUserIcon,
                title: b.intl.string(h.default.WPdw0L),
                body: b.intl.string(h.default.m6DAV0),
            },
        ];
    return (0, i.jsx)("div", {
        className: y.iE,
        children: (0, i.jsx)("div", {
            className: r()(y.Nr, { [y.SQ]: e <= 2 }),
            children: l.map((t) => {
                let { id: e, Icon: l, title: s, body: n } = t;
                return (0, i.jsxs)(
                    "div",
                    {
                        className: y.AS,
                        children: [
                            (0, i.jsx)("span", {
                                className: y.Kk,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(l, { size: "md", color: "currentColor" }),
                            }),
                            (0, i.jsxs)("div", {
                                className: y.Qq,
                                children: [
                                    (0, i.jsx)(p.D, { variant: "body-md/medium", color: "text-default", children: s }),
                                    (0, i.jsx)(c.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                                ],
                            }),
                        ],
                    },
                    e,
                );
            }),
        }),
    });
});
var x = l(191348),
    v = l(655819),
    P = l(687966),
    w = l(632015),
    N = l(31300),
    I = l(231483),
    k = l(430392);
let A = {
    games: P.GameControllerIcon,
    apps: m.AppsIcon,
    profile_widget: w.WidgetsIcon,
    overlay_widget: N.ScreenIcon,
    automod: I.ShieldIcon,
    chat_bot: k.RobotIcon,
};
var C = l(322303),
    S = l(958539);
let q = s.memo(function (t) {
        let { inspiration: e, onCopyPrompt: l, lazyCover: s = !1 } = t,
            n = A[e.category],
            m = (0, a.q)((0, d.wR)().theme);
        return (0, i.jsx)("li", {
            className: r()(S.AS, { [S.bG]: m }),
            children: (0, i.jsxs)("div", {
                className: S.Nr,
                children: [
                    (0, i.jsxs)("div", {
                        className: S.Iv,
                        children: [
                            (0, i.jsx)(x.C, {
                                coverURL: e.image,
                                seedId: e.id,
                                started: !0,
                                loading: s ? "lazy" : void 0,
                                className: S.N4,
                            }),
                            null != l
                                ? (0, i.jsx)("div", {
                                      className: S.o1,
                                      children: (0, i.jsx)(o.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: b.intl.string(h.default["6CQjTy"]),
                                          onClick: () => l(e.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: S.Qs,
                        children: [
                            (0, i.jsx)("div", {
                                className: S.Kk,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(n, { size: "md", color: u.A.colors.ICON_STRONG }),
                            }),
                            (0, i.jsxs)("div", {
                                className: S.rf,
                                children: [
                                    (0, i.jsx)(c.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: e.name,
                                    }),
                                    (0, i.jsx)(c.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 2,
                                        children: e.shortPrompt,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        });
    }),
    _ = s.memo(function (t) {
        let { rows: e, onCopyPrompt: l, columns: n, educationPosition: a = "between" } = t;
        return (0, i.jsxs)("div", {
            className: S.Ge,
            children: [
                "top" === a ? (0, i.jsx)(j, { columns: n }) : null,
                e.map((t) =>
                    (0, i.jsxs)(
                        s.Fragment,
                        {
                            children: [
                                (0, i.jsx)(v.A, {
                                    projectHeader: !0,
                                    title: t.title,
                                    subtitle: t.subtitle,
                                    children: (0, i.jsx)("ul", {
                                        className: r()(S.Vg, S.$K, (0, C.o)(n)),
                                        children: t.projects
                                            .slice(0, n)
                                            .map((t) =>
                                                (0, i.jsx)(q, { inspiration: t, onCopyPrompt: l, lazyCover: !0 }, t.id),
                                            ),
                                    }),
                                }),
                                "between" === a && "bots" === t.id ? (0, i.jsx)(j, { columns: n }) : null,
                            ],
                        },
                        t.id,
                    ),
                ),
            ],
        });
    });
