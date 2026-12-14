var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(554146),
    a = t(621956),
    o = t(265872),
    c = t(442433),
    u = t(688810),
    d = t(715314),
    A = t(384059),
    h = t(480890),
    m = t(45143),
    g = t(826673),
    C = t(543862),
    x = t(68656),
    f = t(263775),
    p = t(160761),
    E = t(590209),
    I = t(421773),
    N = t(300220),
    j = t(796774),
    v = t(209932),
    _ = t(458976),
    T = t(123741),
    S = t(258204),
    b = t(674168),
    O = t(406559),
    y = t(987933),
    R = t(714736),
    D = t(829834),
    M = t(662080),
    P = t(700046),
    L = t(232212),
    G = t(617617),
    U = t(173660),
    k = t(120246),
    V = t(24898),
    B = t(870570),
    w = t(607567),
    H = t(246356),
    K = t(693409),
    F = t(49999);
t(980504);
var Y = t(355097),
    X = t(376086),
    z = t(146587),
    q = t(772998);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, themeable: J, whichPopoutIsOpen: W, setWhichPopoutIsOpen: Q, idle: $ } = e,
                { parentAnalyticsLocation: Z } = (0, u.Ay)(),
                {
                    Component: ee,
                    play: en,
                    events: { onMouseEnter: et, onMouseLeave: ei },
                } = (0, a.E)(),
                el = n.getGuildId(),
                { mute: es, suppress: er } = (0, U.A)(n),
                ea = (0, s.bG)([V.Ay], () => V.Ay.isDeaf()),
                eo = es || er || ea,
                ec = (0, _.VE)({ isSoundboardButtonDisabled: eo }),
                [eu, ed] = (0, p.DP)(ec),
                { analyticsLocations: eA } = (0, u.Ay)(),
                eh = (0, S.t)(el) && !eo,
                em = (0, s.bG)([N.A], () => N.A.hasNitroSoundsBeenSeen()),
                [eg, eC] = l.useState(!0),
                ex = l.useCallback(() => {
                    ((0, j.xt)(), eC(!1));
                }, []),
                { isHovered: ef, setIsHovered: ep, onMouseEnter: eE, onMouseLeave: eI } = (0, I.A)(200, 300),
                eN = l.useMemo(() => (ef && (W === X.P.SOUNDBOARD || null == W)) || W === X.P.SOUNDBOARD, [ef, W]),
                ej = (0, s.bG)([v.A], () => v.A.getPremiumSounds().length),
                ev = !eo && ej > 0,
                { placement: e_ } = T.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !eo },
                ),
                eT = (0, T.oI)(e_, T.XQ.ACTION_BAR),
                eS = ev && eT && !eN,
                [eb, eO] = (0, f.kn)(eS ? [r.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                ey = eb === r.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [eR, eD] = l.useState(!1),
                eM = (0, T.oI)(e_, T.XQ.QUICK_ACCESS_TAKEOVER),
                eP = ev && eM && eg,
                [eL, eG] = (0, f.kn)(eP ? [r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                eU = eL === r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER,
                ek = eU && eN,
                eV = ey || eU,
                eB = (0, T.oI)(e_, T.XQ.PICKER_CAROUSEL),
                ew = (0, g.HX)(r.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, { bypassNewUserCheck: !0 }),
                eH = (0, x.Sg)([r.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW]).includes(
                    r.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW,
                ),
                eK = (0, s.bG)([G.A], () => G.A.hasLoaded(Y.oD.PRELOADED_USER_SETTINGS)),
                [eF, eY] = (0, E.eK)(),
                eX = (0, C.NZ)(r.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, eF, eY),
                ez = (0, s.bG)([d.A, B.A], () => (0, m.A)(d.A, B.A)),
                eq = ev && eK && !eX && !ez && eB && eH && !ew && !em,
                eJ = eV || eq,
                eW = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: q.P,
                            children: [
                                eJ &&
                                    (0, i.jsx)("span", {
                                        className: q.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(D.A, { showDot: eh || eJ, children: (0, i.jsx)(ee, { ...e }) }),
                            ],
                        }),
                    [ee, eh, eJ],
                ),
                { enabled: eQ } = (0, R.W)(el ?? "0", "ActionBarSoundboardButton");
            function e$() {
                return es
                    ? z.intl.string(z.t["Ox4/zU"])
                    : er
                      ? z.intl.string(z.t["+YBKYI"])
                      : ea
                        ? z.intl.string(z.t.X1lQli)
                        : z.intl.string(z.t["6EJvHt"]);
            }
            function eZ(e) {
                (0, c.L3)(e, async () => {
                    let { default: e } = await t.e(702894).then(t.bind(t, 507773));
                    return (n) =>
                        (0, i.jsx)(e, {
                            guildId: el ?? void 0,
                            sourceAnalyticsLocations: eA,
                            ...n,
                            onInteraction: (0, h.s)("SoundboardContextMenu", Z),
                        });
                });
            }
            function e0() {
                (en(), null != W && eE(), eg && ex(), Q?.(X.P.SOUNDBOARD));
            }
            function e5() {
                (eD(!0), e0());
            }
            function e8() {
                ((0, L.Ru)(), eG(F.i.TAKE_ACTION), e5());
            }
            function e1() {
                ek && eG(F.i.USER_DISMISS);
            }
            function e2() {
                (e1(), ex());
            }
            function e7() {
                ((0, A.XJ)(Z, A.OP.SOUNDBOARD),
                    (0, j.xt)(),
                    ey && eO(F.i.USER_DISMISS),
                    e1(),
                    W === X.P.SOUNDBOARD ? (Q?.(void 0), eI()) : e0());
            }
            (l.useEffect(() => {
                eN || eg || eC(!0);
            }, [eN, eg]),
                l.useEffect(() => {
                    eN || eD(!1);
                }, [eN]));
            let e6 = l.useCallback(() => {
                    null == W && Q?.(X.P.SOUNDBOARD);
                }, [W, Q]),
                e4 = l.useRef(null),
                { usersInChannel: e9 } = (0, s.cf)(
                    [w.Ay],
                    () => ({ usersInChannel: w.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [e3, ne] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = e9 >= 2 && !eo && null == W;
                    if ($ || !e) return void ne(!1);
                    let n = setTimeout(() => ne(!0), 300);
                    return () => clearTimeout(n);
                }, [$, eo, e9, W]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: e4,
                            shouldShow: eN,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (ep(!1), Q?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return eo
                                    ? null
                                    : (0, i.jsx)(H.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eE,
                                              onMouseLeave: eI,
                                              onMouseDown: e6,
                                              children: eg
                                                  ? (0, i.jsx)(M.A, {
                                                        channel: n,
                                                        guildId: el,
                                                        openFullPicker: e2,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eQ,
                                                        onNitroSoundsTakeoverViewClick: eU ? e8 : void 0,
                                                    })
                                                  : (0, i.jsx)(P.A, {
                                                        guildId: el,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            eu === r.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(b.m, { onClose: t, markAsDismissed: ed }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eQ,
                                                        opensAtNitroSoundsSection: eR,
                                                        canShowNitroSoundsCarousel: !0,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(K.l, {
                                    ref: e4,
                                    isTrayButton: !0,
                                    themeable: J,
                                    label: e$(),
                                    "aria-label": eh ? z.intl.string(z.t.D923q4) : e$(),
                                    iconComponent: eW,
                                    disabled: eo,
                                    onContextMenu: eZ,
                                    onClick: e7,
                                    onMouseEnter: (e) => {
                                        et();
                                        let n = "focus" === e.type,
                                            t = !ey;
                                        !n && t && eE();
                                    },
                                    onMouseLeave: () => {
                                        null == W && (eI(), ei());
                                    },
                                    isActive: ef || W === X.P.SOUNDBOARD,
                                    color: ef || W === X.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eN && null != el && eQ ? (0, i.jsx)(k.A, { guildId: el, channelId: n.id }) : null,
                        ey &&
                            (0, i.jsx)(O.A, {
                                markAsDismissed: function (e) {
                                    (e === F.i.TAKE_ACTION && (0, L.Ru)(), eO(e));
                                },
                                targetElementRef: e4,
                                premiumSoundCount: ej,
                                isSuppressed: eN,
                                onTryItOut: e5,
                            }),
                        e3 &&
                            !eV &&
                            (0, i.jsx)(y.A, {
                                targetElementRef: e4,
                                openSoundboardPicker: e0,
                                shouldShowSoundboardPicker: eN,
                            }),
                    ],
                })
            );
        },
    },
);
