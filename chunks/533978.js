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
    f = t(123741),
    p = t(258204),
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
    G = t(146587),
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
                et = (0, p.t)(X) && !W,
                [ei, el] = l.useState(!0),
                es = l.useCallback(() => el(!1), []),
                { isHovered: er, setIsHovered: ea, onMouseEnter: eo, onMouseLeave: ec } = (0, g.A)(200, 300),
                eu = l.useMemo(() => (er && (V === L.P.SOUNDBOARD || null == V)) || V === L.P.SOUNDBOARD, [er, V]),
                ed = (0, s.bG)([C.A], () => C.A.getPremiumSounds().length),
                eA = !W && ed > 0,
                { placement: eh } = f.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !W },
                ),
                em = (0, f.oI)(eh, f.XQ.ACTION_BAR),
                eg = eA && em && !eu,
                [eC, ex] = (0, h.kn)(eg ? [r.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                ef = eC === r.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [ep, eE] = l.useState(!1),
                eI = (0, f.oI)(eh, f.XQ.QUICK_ACCESS_TAKEOVER),
                ej = eA && eI && ei,
                [ev, eN] = (0, h.kn)(ej ? [r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                e_ = ev === r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER,
                eT = e_ && eu,
                eS = ef || e_,
                eb = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: k.P,
                            children: [
                                eS &&
                                    (0, i.jsx)("span", {
                                        className: k.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(N.A, { showDot: et || eS, children: (0, i.jsx)(K, { ...e }) }),
                            ],
                        }),
                    [K, et, eS],
                ),
                { enabled: ey } = (0, v.W)(X ?? "0", "ActionBarSoundboardButton");
            (l.useEffect(() => {
                eu || ei || el(!0);
            }, [eu, ei]),
                l.useEffect(() => {
                    eu || eE(!1);
                }, [eu]));
            let eO = l.useRef(!1);
            function eR() {
                return q
                    ? G.intl.string(G.t["Ox4/zU"])
                    : J
                      ? G.intl.string(G.t["+YBKYI"])
                      : Q
                        ? G.intl.string(G.t.X1lQli)
                        : G.intl.string(G.t["6EJvHt"]);
            }
            function eD(e) {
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
            function eM() {
                (Y(), null != V && eo(), ei && es(), B?.(L.P.SOUNDBOARD));
            }
            function eP() {
                (eE(!0), eM());
            }
            function eL() {
                ((0, S.Ru)(), eN(P.i.TAKE_ACTION), eP());
            }
            function eG() {
                eT && ((eO.current = !1), eN(P.i.USER_DISMISS));
            }
            function ek() {
                (eG(), es());
            }
            function eU() {
                ((0, d.XJ)(H, d.OP.SOUNDBOARD),
                    ef && ex(P.i.USER_DISMISS),
                    eG(),
                    V === L.P.SOUNDBOARD ? (B?.(void 0), ec()) : eM());
            }
            l.useEffect(() => {
                let e = eO.current;
                ((eO.current = eT), e && !eu && eN(P.i.USER_DISMISS));
            }, [eT, eu, eN]);
            let eV = l.useCallback(() => {
                    null == V && B?.(L.P.SOUNDBOARD);
                }, [V, B]),
                eB = l.useRef(null),
                { usersInChannel: ew } = (0, s.cf)(
                    [R.Ay],
                    () => ({ usersInChannel: R.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [eH, eK] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = ew >= 2 && !W && null == V;
                    if (w || !e) return void eK(!1);
                    let n = setTimeout(() => eK(!0), 300);
                    return () => clearTimeout(n);
                }, [w, W, ew, V]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: eB,
                            shouldShow: eu,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (eG(), ea(!1), B?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return W
                                    ? null
                                    : (0, i.jsx)(D.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eo,
                                              onMouseLeave: ec,
                                              onMouseDown: eV,
                                              children: ei
                                                  ? (0, i.jsx)(_.A, {
                                                        channel: n,
                                                        guildId: X,
                                                        openFullPicker: ek,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: ey,
                                                        onNitroSoundsTakeoverViewClick: e_ ? eL : void 0,
                                                    })
                                                  : (0, i.jsx)(T.A, {
                                                        guildId: X,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            Z === r.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(E.m, { onClose: t, markAsDismissed: ee }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: ey,
                                                        opensAtNitroSoundsSection: ep,
                                                        canShowNitroSoundsCarousel: !0,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(M.l, {
                                    ref: eB,
                                    isTrayButton: !0,
                                    themeable: U,
                                    label: eR(),
                                    "aria-label": et ? G.intl.string(G.t.D923q4) : eR(),
                                    iconComponent: eb,
                                    disabled: W,
                                    onContextMenu: eD,
                                    onClick: eU,
                                    onMouseEnter: (e) => {
                                        F();
                                        let n = "focus" === e.type,
                                            t = !ef;
                                        !n && t && eo();
                                    },
                                    onMouseLeave: () => {
                                        null == V && (ec(), z());
                                    },
                                    isActive: er || V === L.P.SOUNDBOARD,
                                    color: er || V === L.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eu && null != X && ey ? (0, i.jsx)(y.A, { guildId: X, channelId: n.id }) : null,
                        ef &&
                            (0, i.jsx)(I.A, {
                                markAsDismissed: function (e) {
                                    (e === P.i.TAKE_ACTION && (0, S.Ru)(), ex(e));
                                },
                                targetElementRef: eB,
                                premiumSoundCount: ed,
                                isSuppressed: eu,
                                onTryItOut: eP,
                            }),
                        eH &&
                            !eS &&
                            (0, i.jsx)(j.A, {
                                targetElementRef: eB,
                                openSoundboardPicker: eM,
                                shouldShowSoundboardPicker: eu,
                            }),
                    ],
                })
            );
        },
    },
);
