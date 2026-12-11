var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(554146),
    a = t(621956),
    o = t(265872),
    c = t(442433),
    u = t(688810),
    d = t(384059),
    A = t(480890),
    h = t(263775),
    m = t(160761),
    g = t(421773),
    C = t(209932),
    x = t(458976),
    p = t(123741),
    f = t(258204),
    E = t(674168),
    I = t(406559),
    j = t(987933),
    v = t(714736),
    N = t(829834),
    _ = t(662080),
    T = t(549695),
    S = t(232212),
    b = t(173660),
    y = t(120246),
    O = t(24898),
    R = t(607567),
    D = t(246356),
    M = t(693409),
    P = t(49999);
t(980504);
var L = t(376086),
    G = t(792996),
    k = t(772998);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n, themeable: U, whichPopoutIsOpen: V, setWhichPopoutIsOpen: B, idle: w } = e,
                { parentAnalyticsLocation: H } = (0, u.Ay)(),
                {
                    Component: K,
                    play: Y,
                    events: { onMouseEnter: F, onMouseLeave: z },
                } = (0, a.E)(),
                X = n.getGuildId(),
                { mute: q, suppress: J } = (0, b.A)(n),
                Q = (0, s.bG)([O.Ay], () => O.Ay.isDeaf()),
                W = q || J || Q,
                $ = (0, x.VE)({ isSoundboardButtonDisabled: W }),
                [Z, ee] = (0, m.DP)($),
                { analyticsLocations: en } = (0, u.Ay)(),
                et = (0, f.t)(X) && !W,
                [ei, el] = l.useState(!0),
                es = l.useCallback(() => el(!1), []),
                { isHovered: er, setIsHovered: ea, onMouseEnter: eo, onMouseLeave: ec } = (0, g.A)(200, 300),
                eu = l.useMemo(() => (er && (V === L.P.SOUNDBOARD || null == V)) || V === L.P.SOUNDBOARD, [er, V]),
                ed = (0, s.bG)([C.A], () => C.A.getPremiumSounds().length),
                eA = !W && ed > 0,
                { placement: eh } = p.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !W },
                ),
                em = (0, p.oI)(eh, p.XQ.ACTION_BAR),
                eg = eA && em && !eu,
                [eC, ex] = (0, h.kn)(eg ? [r.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                ep = eC === r.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [ef, eE] = l.useState(!1),
                eI = (0, p.oI)(eh, p.XQ.QUICK_ACCESS_TAKEOVER),
                ej = eA && eI && ei && eu,
                [ev, eN] = (0, h.kn)(ej ? [r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                e_ = ev === r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER,
                eT = ep || e_,
                eS = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: k.P,
                            children: [
                                eT &&
                                    (0, i.jsx)("span", {
                                        className: k.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(N.A, { showDot: et || eT, children: (0, i.jsx)(K, { ...e }) }),
                            ],
                        }),
                    [K, et, eT],
                ),
                { enabled: eb } = (0, v.W)(X ?? "0", "ActionBarSoundboardButton");
            function ey() {
                return q
                    ? G.intl.string(G.t["Ox4/zU"])
                    : J
                      ? G.intl.string(G.t["+YBKYI"])
                      : Q
                        ? G.intl.string(G.t.X1lQli)
                        : G.intl.string(G.t["6EJvHt"]);
            }
            function eO(e) {
                (0, c.L3)(e, async () => {
                    let { default: e } = await t.e(702894).then(t.bind(t, 507773));
                    return (n) =>
                        (0, i.jsx)(e, {
                            guildId: X ?? void 0,
                            sourceAnalyticsLocations: en,
                            ...n,
                            onInteraction: (0, A.s)("SoundboardContextMenu", H),
                        });
                });
            }
            function eR() {
                (Y(), null != V && eo(), ei && es(), B?.(L.P.SOUNDBOARD));
            }
            function eD() {
                (eE(!0), eR());
            }
            function eM() {
                ((0, S.Ru)(), eN(P.i.TAKE_ACTION), eD());
            }
            function eP() {
                e_ && eN(P.i.USER_DISMISS);
            }
            function eL() {
                (eP(), es());
            }
            function eG() {
                ((0, d.XJ)(H, d.OP.SOUNDBOARD),
                    ep && ex(P.i.USER_DISMISS),
                    eP(),
                    V === L.P.SOUNDBOARD ? (B?.(void 0), ec()) : eR());
            }
            (l.useEffect(() => {
                eu || ei || el(!0);
            }, [eu, ei]),
                l.useEffect(() => {
                    eu || eE(!1);
                }, [eu]));
            let ek = l.useCallback(() => {
                    null == V && B?.(L.P.SOUNDBOARD);
                }, [V, B]),
                eU = l.useRef(null),
                { usersInChannel: eV } = (0, s.cf)(
                    [R.Ay],
                    () => ({ usersInChannel: R.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [eB, ew] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = eV >= 2 && !W && null == V;
                    if (w || !e) return void ew(!1);
                    let n = setTimeout(() => ew(!0), 300);
                    return () => clearTimeout(n);
                }, [w, W, eV, V]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: eU,
                            shouldShow: eu,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (eP(), ea(!1), B?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return W
                                    ? null
                                    : (0, i.jsx)(D.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eo,
                                              onMouseLeave: ec,
                                              onMouseDown: ek,
                                              children: ei
                                                  ? (0, i.jsx)(_.A, {
                                                        channel: n,
                                                        guildId: X,
                                                        openFullPicker: eL,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eb,
                                                        onNitroSoundsTakeoverViewClick: e_ ? eM : void 0,
                                                    })
                                                  : (0, i.jsx)(T.A, {
                                                        guildId: X,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            Z === r.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(E.m, { onClose: t, markAsDismissed: ee }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eb,
                                                        opensAtNitroSoundsSection: ef,
                                                        canShowNitroSoundsCarousel: !0,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(M.l, {
                                    ref: eU,
                                    isTrayButton: !0,
                                    themeable: U,
                                    label: ey(),
                                    "aria-label": et ? G.intl.string(G.t.D923q4) : ey(),
                                    iconComponent: eS,
                                    disabled: W,
                                    onContextMenu: eO,
                                    onClick: eG,
                                    onMouseEnter: (e) => {
                                        F();
                                        let n = "focus" === e.type,
                                            t = !ep;
                                        !n && t && eo();
                                    },
                                    onMouseLeave: () => {
                                        null == V && (ec(), z());
                                    },
                                    isActive: er || V === L.P.SOUNDBOARD,
                                    color: er || V === L.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eu && null != X && eb ? (0, i.jsx)(y.A, { guildId: X, channelId: n.id }) : null,
                        ep &&
                            (0, i.jsx)(I.A, {
                                markAsDismissed: function (e) {
                                    (e === P.i.TAKE_ACTION && (0, S.Ru)(), ex(e));
                                },
                                targetElementRef: eU,
                                premiumSoundCount: ed,
                                isSuppressed: eu,
                                onTryItOut: eD,
                            }),
                        eB &&
                            !eT &&
                            (0, i.jsx)(j.A, {
                                targetElementRef: eU,
                                openSoundboardPicker: eR,
                                shouldShowSoundboardPicker: eu,
                            }),
                    ],
                })
            );
        },
    },
);
