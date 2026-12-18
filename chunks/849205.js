var t = l(477900),
    i = l(582128),
    s = l(164636),
    r = l(499462),
    a = l(913183),
    c = l(97808),
    o = l(778712),
    d = l(140735),
    u = l(939249),
    h = l(834730),
    x = l(866665),
    m = l(254138),
    A = l(646514),
    j = l(926418),
    g = l(73392),
    p = l(665691),
    b = l(696451),
    E = l(290863),
    f = l(994500),
    I = l(287809),
    N = l(427262),
    C = l(742589),
    T = l(146587),
    _ = l(999900);
l.d(
    n,
    {},
    {
        A: function (e) {
            let n = e.channel.getRecipientId(),
                l = e.channel.isSystemDM(),
                D = (0, s.bG)([I.default], () => I.default.getUser(n)),
                v = (0, s.bG)([E.A], () => E.A.getStatus(n)),
                U = (0, s.bG)([E.A], () => E.A.isMobileOnline(n)),
                M = (0, s.bG)([E.A], () => E.A.isVROnline(n)),
                L = (0, s.bG)([f.A], () => f.A.getNickname(n)),
                R = N.Ay.useUserTag(D),
                S = (0, g.a)({ displayNameStyles: D?.displayNameStyles }),
                G = (0, p.bG)({ channelId: e.channel.id }),
                y = i.useRef(null),
                [O, k] = i.useState(!1),
                P = i.useRef(void 0),
                F = i.useCallback(() => {
                    (clearTimeout(P.current), k(!0));
                }, []),
                H = i.useCallback(() => {
                    P.current = setTimeout(() => {
                        k(!1);
                    }, 250);
                }, []);
            i.useEffect(() => () => clearTimeout(P.current), []);
            let V = (0, s.cf)([b.Ay], () => b.Ay.getNicknameGuildsMapping(n), [n]),
                z = i.useMemo(
                    () =>
                        Object.entries(V)
                            .filter((e) => {
                                let [n] = e;
                                return n !== D?.globalName;
                            })
                            .map((e) => {
                                let [n, l] = e;
                                return { nickname: n, guildIds: l };
                            }),
                    [V, D?.globalName],
                ),
                B = z.length > 0,
                w = B && null != D && !l,
                X = L ?? N.Ay.getName(D),
                Y =
                    null != D &&
                    (0, t.jsx)(c.eu, {
                        status: v,
                        isMobile: U,
                        isVR: M,
                        size: o._3.SIZE_20,
                        "aria-label": N.Ay.getName(D),
                        src: D.getAvatarURL(void 0, 20),
                    });
            return (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(d.A, { children: T.intl.string(T.t.EJRzg7) }),
                    null != D &&
                        !l &&
                        (0, t.jsxs)("div", {
                            className: _.my,
                            children: [
                                (0, t.jsx)("div", {
                                    ref: y,
                                    children:
                                        null != e.handleClick
                                            ? (0, t.jsx)(u.D, {
                                                  tag: "div",
                                                  onClick: e.handleClick,
                                                  onContextMenu: e.handleContextMenu,
                                                  onMouseEnter: w ? F : void 0,
                                                  onMouseLeave: w ? H : void 0,
                                                  className: _.or,
                                                  "aria-hidden": !0,
                                                  tabIndex: -1,
                                                  children: Y,
                                              })
                                            : Y,
                                }),
                                w &&
                                    (0, t.jsxs)(r.x0, {
                                        targetElementRef: y,
                                        shouldShow: O,
                                        onRequestClose: () => k(!1),
                                        position: "bottom",
                                        caretConfig: { align: "start" },
                                        children: [
                                            (0, t.jsxs)("div", {
                                                className: _.y$,
                                                onMouseEnter: F,
                                                onMouseLeave: H,
                                                children: [
                                                    (0, t.jsxs)("div", {
                                                        className: _.qc,
                                                        children: [
                                                            (0, t.jsx)(h.E, {
                                                                variant: "body-md/semibold",
                                                                color: "text-strong",
                                                                className: _.rX,
                                                                children: R,
                                                            }),
                                                            (0, t.jsx)(h.E, {
                                                                variant: "body-xs/semibold",
                                                                color: "text-muted",
                                                                className: _.FQ,
                                                                children: T.intl.string(T.t.l1QVfj),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, t.jsx)("div", { className: _.sA }),
                                                    (0, t.jsx)("div", {
                                                        className: _.cC,
                                                        children: z.map((e) => {
                                                            let { nickname: n, guildIds: l } = e;
                                                            return (0, t.jsxs)(
                                                                "div",
                                                                {
                                                                    className: _.BZ,
                                                                    children: [
                                                                        (0, t.jsx)(h.E, {
                                                                            variant: "body-sm/medium",
                                                                            className: _.Vk,
                                                                            children: n,
                                                                        }),
                                                                        (0, t.jsx)("div", {
                                                                            className: _.Js,
                                                                            children: (0, t.jsx)(j.l, { guildIds: l }),
                                                                        }),
                                                                    ],
                                                                },
                                                                n,
                                                            );
                                                        }),
                                                    }),
                                                ],
                                            }),
                                            (0, t.jsx)(a.F, {}),
                                        ],
                                    }),
                            ],
                        }),
                    (0, t.jsx)(C.A.Title, {
                        level: e.level,
                        onClick: e.handleClick,
                        onContextMenu: e.handleContextMenu,
                        onMouseEnter: w ? F : void 0,
                        onMouseLeave: w ? H : void 0,
                        onFocus: w ? F : void 0,
                        onBlur: w ? H : void 0,
                        className: null != e.handleClick ? _.or : null,
                        children: (0, t.jsxs)(t.Fragment, {
                            children: [
                                B
                                    ? (0, t.jsx)("span", { className: S, children: X })
                                    : (0, t.jsx)(x.m, {
                                          text: R,
                                          position: "bottom",
                                          children: (0, t.jsx)("span", { className: S, children: X }),
                                      }),
                                G &&
                                    (0, t.jsx)(x.m, {
                                        text: T.intl.string(T.t.QyZ4Td),
                                        children: (0, t.jsx)(m.ShieldLockIcon, {
                                            size: "xs",
                                            "aria-label": T.intl.string(T.t.VHXh8a),
                                            color: A.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            className: _.vW,
                                        }),
                                    }),
                            ],
                        }),
                    }),
                ],
            });
        },
    },
);
