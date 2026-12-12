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
                } = (0, r.E)(),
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
                { isHovered: ea, setIsHovered: er, onMouseEnter: eo, onMouseLeave: ec } = (0, g.A)(200, 300),
                eu = l.useMemo(() => (ea && (V === L.P.SOUNDBOARD || null == V)) || V === L.P.SOUNDBOARD, [ea, V]),
                ed = (0, s.bG)([C.A], () => C.A.getPremiumSounds().length),
                eA = !W && ed > 0,
                { placement: eh } = f.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !W },
                ),
                em = (0, f.oI)(eh, f.XQ.ACTION_BAR),
                eg = eA && em && !eu,
                [eC, ex] = (0, h.kn)(eg ? [a.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                ef = eC === a.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [ep, eE] = l.useState(!1),
                eI = (0, f.oI)(eh, f.XQ.QUICK_ACCESS_TAKEOVER),
                ej = eA && eI && ei,
                [ev, eN] = (0, h.kn)(ej ? [a.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                e_ = ev === a.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER,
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
            function eO() {
                return q
                    ? G.intl.string(G.t["Ox4/zU"])
                    : J
                      ? G.intl.string(G.t["+YBKYI"])
                      : Q
                        ? G.intl.string(G.t.X1lQli)
                        : G.intl.string(G.t["6EJvHt"]);
            }
            function eR(e) {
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
            function eD() {
                (Y(), null != V && eo(), ei && es(), B?.(L.P.SOUNDBOARD));
            }
            function eM() {
                (eE(!0), eD());
            }
            function eP() {
                ((0, S.Ru)(), eN(P.i.TAKE_ACTION), eM());
            }
            function eL() {
                eT && eN(P.i.USER_DISMISS);
            }
            function eG() {
                (eL(), es());
            }
            function ek() {
                ((0, d.XJ)(H, d.OP.SOUNDBOARD),
                    ef && ex(P.i.USER_DISMISS),
                    eL(),
                    V === L.P.SOUNDBOARD ? (B?.(void 0), ec()) : eD());
            }
            (l.useEffect(() => {
                eu || ei || el(!0);
            }, [eu, ei]),
                l.useEffect(() => {
                    eu || eE(!1);
                }, [eu]));
            let eU = l.useCallback(() => {
                    null == V && B?.(L.P.SOUNDBOARD);
                }, [V, B]),
                eV = l.useRef(null),
                { usersInChannel: eB } = (0, s.cf)(
                    [R.Ay],
                    () => ({ usersInChannel: R.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [ew, eH] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = eB >= 2 && !W && null == V;
                    if (w || !e) return void eH(!1);
                    let n = setTimeout(() => eH(!0), 300);
                    return () => clearTimeout(n);
                }, [w, W, eB, V]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: eV,
                            shouldShow: eu,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (er(!1), B?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return W
                                    ? null
                                    : (0, i.jsx)(D.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eo,
                                              onMouseLeave: ec,
                                              onMouseDown: eU,
                                              children: ei
                                                  ? (0, i.jsx)(_.A, {
                                                        channel: n,
                                                        guildId: X,
                                                        openFullPicker: eG,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: ey,
                                                        onNitroSoundsTakeoverViewClick: e_ ? eP : void 0,
                                                    })
                                                  : (0, i.jsx)(T.A, {
                                                        guildId: X,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            Z === a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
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
                                    ref: eV,
                                    isTrayButton: !0,
                                    themeable: U,
                                    label: eO(),
                                    "aria-label": et ? G.intl.string(G.t.D923q4) : eO(),
                                    iconComponent: eb,
                                    disabled: W,
                                    onContextMenu: eR,
                                    onClick: ek,
                                    onMouseEnter: (e) => {
                                        F();
                                        let n = "focus" === e.type,
                                            t = !ef;
                                        !n && t && eo();
                                    },
                                    onMouseLeave: () => {
                                        null == V && (ec(), z());
                                    },
                                    isActive: ea || V === L.P.SOUNDBOARD,
                                    color: ea || V === L.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eu && null != X && ey ? (0, i.jsx)(y.A, { guildId: X, channelId: n.id }) : null,
                        ef &&
                            (0, i.jsx)(I.A, {
                                markAsDismissed: function (e) {
                                    (e === P.i.TAKE_ACTION && (0, S.Ru)(), ex(e));
                                },
                                targetElementRef: eV,
                                premiumSoundCount: ed,
                                isSuppressed: eu,
                                onTryItOut: eM,
                            }),
                        ew &&
                            !eS &&
                            (0, i.jsx)(j.A, {
                                targetElementRef: eV,
                                openSoundboardPicker: eD,
                                shouldShowSoundboardPicker: eu,
                            }),
                    ],
                })
            );
        },
    },
);
