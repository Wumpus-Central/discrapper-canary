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
    m = l(866665),
    x = l(254138),
    A = l(646514),
    j = l(926418),
    g = l(73392),
    p = l(665691),
    b = l(696451),
    f = l(290863),
    E = l(994500),
    N = l(287809),
    I = l(427262),
    C = l(742589),
    T = l(146587),
    D = l(999900);
l.d(
    n,
    {},
    {
        A: function (e) {
            let n = e.channel.getRecipientId(),
                l = e.channel.isSystemDM(),
                _ = (0, s.bG)([N.default], () => N.default.getUser(n)),
                v = (0, s.bG)([f.A], () => f.A.getStatus(n)),
                U = (0, s.bG)([f.A], () => f.A.isMobileOnline(n)),
                L = (0, s.bG)([f.A], () => f.A.isVROnline(n)),
                M = (0, s.bG)([E.A], () => E.A.getNickname(n)),
                S = I.Ay.useUserTag(_),
                R = (0, g.a)({ displayNameStyles: _?.displayNameStyles }),
                y = (0, p.bG)({ channelId: e.channel.id }),
                G = i.useRef(null),
                [O, k] = i.useState(!1),
                F = i.useRef(void 0),
                P = i.useCallback(() => {
                    (clearTimeout(F.current), k(!0));
                }, []),
                z = i.useCallback(() => {
                    F.current = setTimeout(() => {
                        k(!1);
                    }, 250);
                }, []);
            i.useEffect(() => () => clearTimeout(F.current), []);
            let H = (0, s.cf)([b.Ay], () => b.Ay.getNicknameGuildsMapping(n), [n]),
                V = i.useMemo(
                    () =>
                        Object.entries(H)
                            .filter((e) => {
                                let [n] = e;
                                return n !== _?.globalName;
                            })
                            .map((e) => {
                                let [n, l] = e;
                                return { nickname: n, guildIds: l };
                            }),
                    [H, _?.globalName],
                ),
                w = V.length > 0,
                B = w && null != _ && !l,
                X = M ?? I.Ay.getName(_),
                Y =
                    null != _ &&
                    (0, t.jsx)(c.eu, {
                        status: v,
                        isMobile: U,
                        isVR: L,
                        size: o._3.SIZE_20,
                        "aria-label": I.Ay.getName(_),
                        src: _.getAvatarURL(void 0, 20),
                    });
            return (0, t.jsxs)(t.Fragment, {
                children: [
                    (0, t.jsx)(d.A, { children: T.intl.string(T.t.EJRzg7) }),
                    null != _ &&
                        !l &&
                        (0, t.jsxs)("div", {
                            className: D.my,
                            children: [
                                (0, t.jsx)("div", {
                                    ref: G,
                                    children:
                                        null != e.handleClick
                                            ? (0, t.jsx)(u.D, {
                                                  tag: "div",
                                                  onClick: e.handleClick,
                                                  onContextMenu: e.handleContextMenu,
                                                  onMouseEnter: B ? P : void 0,
                                                  onMouseLeave: B ? z : void 0,
                                                  className: D.or,
                                                  "aria-hidden": !0,
                                                  tabIndex: -1,
                                                  children: Y,
                                              })
                                            : Y,
                                }),
                                B &&
                                    (0, t.jsxs)(r.x0, {
                                        targetElementRef: G,
                                        shouldShow: O,
                                        onRequestClose: () => k(!1),
                                        position: "bottom",
                                        caretConfig: { align: "start" },
                                        children: [
                                            (0, t.jsxs)("div", {
                                                className: D.y$,
                                                onMouseEnter: P,
                                                onMouseLeave: z,
                                                children: [
                                                    (0, t.jsxs)("div", {
                                                        className: D.qc,
                                                        children: [
                                                            (0, t.jsx)(h.E, {
                                                                variant: "body-md/semibold",
                                                                color: "text-strong",
                                                                className: D.rX,
                                                                children: S,
                                                            }),
                                                            (0, t.jsx)(h.E, {
                                                                variant: "body-xs/semibold",
                                                                color: "text-muted",
                                                                className: D.FQ,
                                                                children: T.intl.string(T.t.l1QVfj),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, t.jsx)("div", { className: D.sA }),
                                                    (0, t.jsx)("div", {
                                                        className: D.cC,
                                                        children: V.map((e) => {
                                                            let { nickname: n, guildIds: l } = e;
                                                            return (0, t.jsxs)(
                                                                "div",
                                                                {
                                                                    className: D.BZ,
                                                                    children: [
                                                                        (0, t.jsx)(h.E, {
                                                                            variant: "body-sm/medium",
                                                                            className: D.Vk,
                                                                            children: n,
                                                                        }),
                                                                        (0, t.jsx)("div", {
                                                                            className: D.Js,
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
                        onMouseEnter: B ? P : void 0,
                        onMouseLeave: B ? z : void 0,
                        onFocus: B ? P : void 0,
                        onBlur: B ? z : void 0,
                        className: null != e.handleClick ? D.or : null,
                        children: (0, t.jsxs)(t.Fragment, {
                            children: [
                                w
                                    ? (0, t.jsx)("span", { className: R, children: X })
                                    : (0, t.jsx)(m.m, {
                                          text: S,
                                          position: "bottom",
                                          children: (0, t.jsx)("span", { className: R, children: X }),
                                      }),
                                y &&
                                    (0, t.jsx)(m.m, {
                                        text: T.intl.string(T.t.QyZ4Td),
                                        children: (0, t.jsx)(x.ShieldLockIcon, {
                                            size: "xs",
                                            "aria-label": T.intl.string(T.t.VHXh8a),
                                            color: A.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                            className: D.vW,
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
