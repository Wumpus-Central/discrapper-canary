var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(554146),
    r = t(621956),
    o = t(265872),
    c = t(442433),
    u = t(793574),
    d = t(688810),
    A = t(715314),
    h = t(384059),
    m = t(480890),
    g = t(45143),
    C = t(826673),
    x = t(543862),
    p = t(68656),
    f = t(263775),
    E = t(160761),
    I = t(590209),
    N = t(421773),
    j = t(300220),
    v = t(796774),
    _ = t(209932),
    S = t(316747),
    T = t(123741),
    O = t(258204),
    b = t(674168),
    y = t(406559),
    R = t(987933),
    D = t(714736),
    M = t(829834),
    P = t(662080),
    L = t(700046),
    U = t(232212),
    G = t(617617),
    k = t(173660),
    V = t(120246),
    B = t(24898),
    w = t(870570),
    H = t(607567),
    K = t(246356),
    Y = t(693409),
    F = t(49999);
t(980504);
var X = t(355097),
    z = t(376086),
    q = t(146587),
    J = t(772998);
let W = { coachmark: u.A.SOUNDBOARD_NITRO_SOUNDS_COACHMARK, takeover: u.A.SOUNDBOARD_NITRO_SOUNDS_TAKEOVER };
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, themeable: u, whichPopoutIsOpen: Q, setWhichPopoutIsOpen: $, idle: Z } = e,
                { parentAnalyticsLocation: ee } = (0, d.Ay)(),
                {
                    Component: en,
                    play: et,
                    events: { onMouseEnter: ei, onMouseLeave: el },
                } = (0, r.E)(),
                es = n.getGuildId(),
                { mute: ea, suppress: er } = (0, k.A)(n),
                eo = (0, s.bG)([B.Ay], () => B.Ay.isDeaf()),
                ec = ea || er || eo,
                eu = (0, S.VE)({ isSoundboardButtonDisabled: ec }),
                [ed, eA] = (0, E.DP)(eu),
                { analyticsLocations: eh } = (0, d.Ay)(),
                em = (0, O.t)(es) && !ec,
                eg = (0, s.bG)([j.A], () => j.A.hasNitroSoundsBeenSeen()),
                [eC, ex] = l.useState(!0),
                ep = l.useCallback(() => {
                    ((0, v.xt)(), ex(!1));
                }, []),
                { isHovered: ef, setIsHovered: eE, onMouseEnter: eI, onMouseLeave: eN } = (0, N.A)(200, 300),
                ej = l.useMemo(() => (ef && (Q === z.P.SOUNDBOARD || null == Q)) || Q === z.P.SOUNDBOARD, [ef, Q]),
                ev = (0, s.bG)([_.A], () => _.A.getPremiumSounds().length),
                e_ = !ec && ev > 0,
                { placement: eS } = T.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !ec },
                ),
                eT = (0, T.oI)(eS, T.XQ.ACTION_BAR),
                eO = e_ && eT && !ej,
                [eb, ey] = (0, f.kn)(eO ? [a.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                eR = eb === a.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [eD, eM] = l.useState(null),
                eP = (0, T.oI)(eS, T.XQ.QUICK_ACCESS_TAKEOVER),
                eL = e_ && eP && eC,
                [eU, eG] = (0, f.kn)(eL ? [a.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                ek = eU === a.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER,
                eV = ek && ej,
                eB = eR || ek,
                ew = (0, T.oI)(eS, T.XQ.PICKER_CAROUSEL),
                eH = (0, C.HX)(a.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, { bypassNewUserCheck: !0 }),
                eK = (0, p.Sg)([a.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW]).includes(
                    a.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW,
                ),
                eY = (0, s.bG)([G.A], () => G.A.hasLoaded(X.oD.PRELOADED_USER_SETTINGS)),
                [eF, eX] = (0, I.eK)(),
                ez = (0, x.NZ)(a.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, eF, eX),
                eq = (0, s.bG)([A.A, w.A], () => (0, g.A)(A.A, w.A)),
                eJ = e_ && eY && !ez && !eq && ew && eK && !eH && !eg,
                eW = eB || eJ,
                eQ = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: J.P,
                            children: [
                                eW &&
                                    (0, i.jsx)("span", {
                                        className: J.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(M.A, { showDot: em || eW, children: (0, i.jsx)(en, { ...e }) }),
                            ],
                        }),
                    [en, em, eW],
                ),
                { enabled: e$ } = (0, D.W)(es ?? "0", "ActionBarSoundboardButton");
            function eZ() {
                return ea
                    ? q.intl.string(q.t["Ox4/zU"])
                    : er
                      ? q.intl.string(q.t["+YBKYI"])
                      : eo
                        ? q.intl.string(q.t.X1lQli)
                        : q.intl.string(q.t["6EJvHt"]);
            }
            function e0(e) {
                (0, c.L3)(e, async () => {
                    let { default: e } = await t.e(702894).then(t.bind(t, 507773));
                    return (n) =>
                        (0, i.jsx)(e, {
                            guildId: es ?? void 0,
                            sourceAnalyticsLocations: eh,
                            ...n,
                            onInteraction: (0, m.s)("SoundboardContextMenu", ee),
                        });
                });
            }
            function e5() {
                (et(), null != Q && eI(), eC && ep(), $?.(z.P.SOUNDBOARD));
            }
            function e8() {
                ((0, U.Ru)(), eG(F.i.TAKE_ACTION), eM("takeover"), e5());
            }
            function e1() {
                eV && eG(F.i.USER_DISMISS);
            }
            function e2() {
                (e1(), ep());
            }
            function e7() {
                ((0, h.XJ)(ee, h.OP.SOUNDBOARD),
                    (0, v.xt)(),
                    eR && ey(F.i.USER_DISMISS),
                    e1(),
                    Q === z.P.SOUNDBOARD ? ($?.(void 0), eN()) : e5());
            }
            (l.useEffect(() => {
                ej || eC || ex(!0);
            }, [ej, eC]),
                l.useEffect(() => {
                    ej || eM(null);
                }, [ej]));
            let e6 = l.useCallback(() => {
                    null == Q && $?.(z.P.SOUNDBOARD);
                }, [Q, $]),
                e4 = l.useRef(null),
                { usersInChannel: e9 } = (0, s.cf)(
                    [H.Ay],
                    () => ({ usersInChannel: H.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [e3, ne] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = e9 >= 2 && !ec && null == Q;
                    if (Z || !e) return void ne(!1);
                    let n = setTimeout(() => ne(!0), 300);
                    return () => clearTimeout(n);
                }, [Z, ec, e9, Q]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: e4,
                            shouldShow: ej,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (eE(!1), $?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return ec
                                    ? null
                                    : (0, i.jsx)(K.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eI,
                                              onMouseLeave: eN,
                                              onMouseDown: e6,
                                              children: eC
                                                  ? (0, i.jsx)(P.A, {
                                                        channel: n,
                                                        guildId: es,
                                                        openFullPicker: e2,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: e$,
                                                        onNitroSoundsTakeoverViewClick: ek ? e8 : void 0,
                                                    })
                                                  : (0, i.jsx)(L.A, {
                                                        guildId: es,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            ed === a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(b.m, { onClose: t, markAsDismissed: eA }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: e$,
                                                        opensAtNitroSoundsSection: null != eD,
                                                        canShowNitroSoundsCarousel: !0,
                                                        entryAnalyticsLocation: null != eD ? W[eD] : void 0,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(Y.l, {
                                    ref: e4,
                                    isTrayButton: !0,
                                    themeable: u,
                                    label: eZ(),
                                    "aria-label": em ? q.intl.string(q.t.D923q4) : eZ(),
                                    iconComponent: eQ,
                                    disabled: ec,
                                    onContextMenu: e0,
                                    onClick: e7,
                                    onMouseEnter: (e) => {
                                        ei();
                                        let n = "focus" === e.type,
                                            t = !eR;
                                        !n && t && eI();
                                    },
                                    onMouseLeave: () => {
                                        null == Q && (eN(), el());
                                    },
                                    isActive: ef || Q === z.P.SOUNDBOARD,
                                    color: ef || Q === z.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !ej && null != es && e$ ? (0, i.jsx)(V.A, { guildId: es, channelId: n.id }) : null,
                        eR &&
                            (0, i.jsx)(y.A, {
                                markAsDismissed: function (e) {
                                    (e === F.i.TAKE_ACTION && (0, U.Ru)(), ey(e));
                                },
                                targetElementRef: e4,
                                premiumSoundCount: ev,
                                isSuppressed: ej,
                                onTryItOut: () => {
                                    (eM("coachmark"), e5());
                                },
                            }),
                        e3 &&
                            !eB &&
                            (0, i.jsx)(R.A, {
                                targetElementRef: e4,
                                openSoundboardPicker: e5,
                                shouldShowSoundboardPicker: ej,
                            }),
                    ],
                })
            );
        },
    },
);
