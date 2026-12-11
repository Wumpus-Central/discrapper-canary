var s = n(477900),
    i = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(323889),
    l = n(855986),
    u = n(404938),
    c = n(462887),
    C = n(866665),
    d = n(834730),
    E = n(939249),
    A = n(31300),
    x = n(687966),
    I = n(653766),
    f = n(200192),
    T = n(738188),
    O = n(192308),
    L = n(775602),
    _ = n(438457),
    N = n(144779),
    S = n(413599),
    y = n(178540),
    g = n(506988),
    m = n(859799),
    D = n(760914),
    R = n(590202),
    P = n(971649),
    Q = n(574112),
    h = n(792620),
    v = n(227168),
    U = n(201805),
    p = n(818348),
    M = n(146587),
    j = n(175276);
function b(t) {
    let { icon: e, text: n, errors: i = [], gameTile: r } = t,
        a = i.length > 0,
        l = a ? I.ConnectionUnknownIcon : f.ConnectionFineIcon;
    return (0, s.jsxs)("div", {
        className: j.dJ,
        children: [
            (0, s.jsxs)("div", {
                className: o()(j.w_, { [j.qu]: a }),
                children: [
                    (0, s.jsxs)("div", {
                        className: j.d3,
                        children: [
                            e,
                            (0, s.jsx)(d.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: j.d3,
                        children: [
                            r,
                            (0, s.jsx)(l, {
                                color: "currentColor",
                                size: "sm",
                                className: o()({ [j.kX]: !a, [j.z3]: a }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, s.jsx)("div", {
                className: j.Tt,
                children: i.map((t) =>
                    (0, s.jsxs)(
                        "div",
                        {
                            className: j.Ff,
                            children: [
                                (0, s.jsx)(T.WarningIcon, { size: "sm", color: "currentColor", className: j.z3 }),
                                (0, s.jsx)(d.E, { variant: "body-xs/medium", color: "text-muted", children: t }),
                            ],
                        },
                        t,
                    ),
                ),
            }),
        ],
    });
}
n.d(
    e,
    {},
    {
        default: function (t) {
            let { quest: e, transitionState: n, onClose: r, sourceQuestContent: I, refreshOnOpen: f = !1 } = t,
                T = (0, y.O)((t) => t.getErrorHints(e.id)),
                O = (0, i.useRef)(!1),
                v = (0, m.UX)(),
                w = (0, P.vU)()?.getId(),
                q = (0, l.bG)([L.Ay], () => L.Ay.useReducedMotion),
                k = (0, U.Xf)({ useReducedMotion: q, className: j.Zf }),
                W = T.filter((t) => ["xbox", "playstation"].includes(t.connected_account_type)),
                X = (0, h.YL)(e),
                z = (0, l.bG)([S.A], () => S.A.getState().theme),
                F = (0, c.M)(z) ? p.NJ.DARK : p.NJ.LIGHT,
                { startConsoleQuest: B, startingConsoleQuest: V } = (0, m.Wj)({
                    questId: e.id,
                    beforeRequest: () => {
                        (k.startAnimation(),
                            (0, _.r)({
                                type: N.F.CLICK_INTERNAL,
                                adCreativeType: a.p.QUEST,
                                adCreativeId: e.id,
                                questContentCTA: R.Cy.DEFIBRILLATOR,
                                surfaceId: g.uF.CONNECTIONS_MODAL,
                                sourceQuestContent: I,
                                impressionId: w,
                            }));
                    },
                    afterRequest: () => {
                        k.stopAnimation();
                    },
                });
            return (
                (0, i.useEffect)(() => {
                    f && !O.current && (B(), (O.current = !0));
                }, [f, B]),
                (0, s.jsx)(u.a, {
                    transitionState: n,
                    onClose: r,
                    title: M.intl.string(M.t.W5lmKt),
                    subtitle: v.message,
                    actions: [
                        {
                            variant: "secondary",
                            onClick: () =>
                                void (r(),
                                (0, Q.b6)(
                                    { quest: e },
                                    {
                                        content: g.uF.CONNECTIONS_MODAL,
                                        ctaContent: R.Cy.VIEW_CONSOLE_CONNECTIONS_LINK,
                                        impressionId: w,
                                        sourceQuestContent: I,
                                    },
                                )),
                            text: M.intl.string(M.t["qiS+xj"]),
                        },
                        { variant: "primary", onClick: () => r(), text: M.intl.string(M.t.cpT0Cq) },
                    ],
                    children: (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsxs)("div", {
                                className: j.$Q,
                                children: [
                                    (0, s.jsx)(d.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        children: M.intl.string(M.t["+/hZM/"]),
                                    }),
                                    (0, s.jsxs)(E.D, {
                                        className: o()(j.Tm, { [j.r9]: V }),
                                        onClick: B,
                                        children: [
                                            k.render(),
                                            (0, s.jsx)(d.E, {
                                                variant: "body-sm/medium",
                                                color: "currentColor",
                                                className: j.Zf,
                                                children: M.intl.string(M.t.wzzjk9),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: j.ei,
                                children: [
                                    (0, s.jsx)(b, {
                                        icon: (0, s.jsx)(A.ScreenIcon, { size: "sm" }),
                                        text: M.intl.string(M.t.br3uIi),
                                    }),
                                    (0, s.jsx)(b, {
                                        icon: (0, s.jsx)(x.GameControllerIcon, { size: "sm" }),
                                        text: M.intl.string(M.t.XF4wuA),
                                        errors: X ? void 0 : W.map((t) => t.message),
                                        gameTile: X
                                            ? (0, s.jsx)(C.m, {
                                                  "aria-label": e.config.messages.gameTitle,
                                                  __unsupportedReactNodeAsText: (0, s.jsxs)("div", {
                                                      className: j.YL,
                                                      children: [
                                                          (0, s.jsx)(d.E, {
                                                              variant: "body-sm/medium",
                                                              children: e.config.messages.gameTitle,
                                                          }),
                                                          (0, s.jsx)(d.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-muted",
                                                              children: M.intl.string(M.t.STpNEC),
                                                          }),
                                                      ],
                                                  }),
                                                  children: (0, s.jsx)("img", {
                                                      className: j.rC,
                                                      alt: e.config.messages.gameTitle,
                                                      src: (0, D.tW)(e, D.fY.GAME_TILE, F).url,
                                                  }),
                                              })
                                            : null,
                                    }),
                                ],
                            }),
                        ],
                    }),
                })
            );
        },
        i: function (t) {
            (0, O.mM)(async () => {
                let { default: e } = await Promise.resolve().then(n.bind(n, 988436));
                return function (n) {
                    return (0, s.jsx)(v.R, {
                        overrideVisibility: !0,
                        questOrQuests: t.quest,
                        questContent: g.uF.CONNECTIONS_MODAL,
                        sourceQuestContent: t.sourceQuestContent,
                        children: () => (0, s.jsx)(e, { ...n, ...t }),
                    });
                };
            });
        },
    },
);
