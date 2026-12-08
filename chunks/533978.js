var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(554146),
    r = t(621956),
    o = t(265872),
    c = t(442433),
    u = t(688810),
    d = t(384059),
    A = t(480890),
    h = t(263775),
    m = t(160761),
    g = t(421773),
    x = t(600597),
    C = t(209932),
    f = t(458976),
    p = t(123741),
    E = t(258204),
    I = t(674168),
    j = t(406559),
    v = t(987933),
    N = t(714736),
    T = t(829834),
    _ = t(662080),
    S = t(795101),
    b = t(173660),
    y = t(120246),
    O = t(24898),
    R = t(607567),
    D = t(246356),
    M = t(693409);
t(980504);
var P = t(376086),
    L = t(792996),
    G = t(772998);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, themeable: k, whichPopoutIsOpen: U, setWhichPopoutIsOpen: V, idle: B } = e,
                { parentAnalyticsLocation: w } = (0, u.Ay)(),
                {
                    Component: H,
                    play: Y,
                    events: { onMouseEnter: K, onMouseLeave: z },
                } = (0, r.E)(),
                F = n.getGuildId(),
                { mute: X, suppress: q } = (0, b.A)(n),
                J = (0, s.bG)([O.Ay], () => O.Ay.isDeaf()),
                W = X || q || J,
                Q = (0, f.VE)({ isSoundboardButtonDisabled: W }),
                [$, Z] = (0, m.DP)(Q),
                { analyticsLocations: ee } = (0, u.Ay)(),
                en = (0, E.t)(F) && !W,
                et = (0, s.bG)([C.A], () => C.A.getPremiumSounds().length),
                ei = !W && et > 0,
                { placement: el } = p.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !W },
                ),
                es = (0, p.oI)(el, p.XQ.ACTION_BAR),
                [ea, er] = (0, h.kn)(ei && es ? [a.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                eo = ea === a.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [ec, eu] = l.useState(!1),
                ed = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: G.P,
                            children: [
                                eo &&
                                    (0, i.jsx)("span", {
                                        className: G.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(T.A, { showDot: en || eo, children: (0, i.jsx)(H, { ...e }) }),
                            ],
                        }),
                    [H, en, eo],
                ),
                { showQuickAccess: eA } = (0, x.j)("ActionBarSoundboardButton"),
                [eh, em] = l.useState(eA),
                eg = l.useCallback(
                    (e) => {
                        eA && em(e);
                    },
                    [eA],
                ),
                ex = l.useCallback(() => eg(!1), [eg]),
                { enabled: eC } = (0, N.W)(F ?? "0", "ActionBarSoundboardButton"),
                { isHovered: ef, setIsHovered: ep, onMouseEnter: eE, onMouseLeave: eI } = (0, g.A)(200, 300),
                ej = l.useMemo(() => (ef && (U === P.P.SOUNDBOARD || null == U)) || U === P.P.SOUNDBOARD, [ef, U]);
            function ev() {
                return X
                    ? L.intl.string(L.t["Ox4/zU"])
                    : q
                      ? L.intl.string(L.t["+YBKYI"])
                      : J
                        ? L.intl.string(L.t.X1lQli)
                        : L.intl.string(L.t["6EJvHt"]);
            }
            function eN(e) {
                (0, c.L3)(e, async () => {
                    let { default: e } = await t.e(702894).then(t.bind(t, 507773));
                    return (n) =>
                        (0, i.jsx)(e, {
                            guildId: F ?? void 0,
                            sourceAnalyticsLocations: ee,
                            ...n,
                            onInteraction: (0, A.s)("SoundboardContextMenu", w),
                        });
                });
            }
            function eT() {
                (Y(), null != U && eE(), eh && ex(), V?.(P.P.SOUNDBOARD));
            }
            function e_() {
                ((0, d.XJ)(w, d.OP.SOUNDBOARD), U === P.P.SOUNDBOARD ? (V?.(void 0), eI()) : eT());
            }
            (l.useEffect(() => {
                ej || eh || eg(!0);
            }, [ej, eh, eg]),
                l.useEffect(() => {
                    ej || eu(!1);
                }, [ej]));
            let eS = l.useCallback(() => {
                    null == U && V?.(P.P.SOUNDBOARD);
                }, [U, V]),
                eb = l.useRef(null),
                { usersInChannel: ey } = (0, s.cf)(
                    [R.Ay],
                    () => ({ usersInChannel: R.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [eO, eR] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = ey >= 2 && !W && null == U;
                    if (B || !e) return void eR(!1);
                    let n = setTimeout(() => eR(!0), 300);
                    return () => clearTimeout(n);
                }, [B, W, ey, U]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: eb,
                            shouldShow: ej,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (ep(!1), V?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return W
                                    ? null
                                    : (0, i.jsx)(D.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eE,
                                              onMouseLeave: eI,
                                              onMouseDown: eS,
                                              children: eh
                                                  ? (0, i.jsx)(_.A, {
                                                        channel: n,
                                                        guildId: F,
                                                        openFullPicker: ex,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eC,
                                                    })
                                                  : (0, i.jsx)(S.A, {
                                                        guildId: F,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            $ === a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(I.m, { onClose: t, markAsDismissed: Z }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eC,
                                                        opensAtNitroSoundsSection: ec,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(M.l, {
                                    ref: eb,
                                    isTrayButton: !0,
                                    themeable: k,
                                    label: ev(),
                                    "aria-label": en ? L.intl.string(L.t.D923q4) : ev(),
                                    iconComponent: ed,
                                    disabled: W,
                                    onContextMenu: eN,
                                    onClick: e_,
                                    onMouseEnter: (e) => {
                                        K();
                                        let n = "focus" === e.type,
                                            t = !eo;
                                        !n && t && eE();
                                    },
                                    onMouseLeave: () => {
                                        null == U && (eI(), z());
                                    },
                                    isActive: ef || U === P.P.SOUNDBOARD,
                                    color: ef || U === P.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !ej && null != F && eC ? (0, i.jsx)(y.A, { guildId: F, channelId: n.id }) : null,
                        eo &&
                            (0, i.jsx)(j.A, {
                                markAsDismissed: er,
                                targetElementRef: eb,
                                premiumSoundCount: et,
                                isSuppressed: ej,
                                onTryItOut: function () {
                                    (eu(!0), eT());
                                },
                            }),
                        eO &&
                            !eo &&
                            (0, i.jsx)(v.A, {
                                targetElementRef: eb,
                                openSoundboardPicker: eT,
                                shouldShowSoundboardPicker: ej,
                            }),
                    ],
                })
            );
        },
    },
);
