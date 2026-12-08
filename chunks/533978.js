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
    C = t(600597),
    x = t(209932),
    f = t(458976),
    p = t(123741),
    E = t(258204),
    I = t(674168),
    j = t(406559),
    v = t(987933),
    N = t(714736),
    _ = t(829834),
    T = t(662080),
    S = t(700046),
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
                } = (0, r.E)(),
                X = n.getGuildId(),
                { mute: q, suppress: J } = (0, b.A)(n),
                Q = (0, s.bG)([O.Ay], () => O.Ay.isDeaf()),
                W = q || J || Q,
                $ = (0, f.VE)({ isSoundboardButtonDisabled: W }),
                [Z, ee] = (0, m.DP)($),
                { analyticsLocations: en } = (0, u.Ay)(),
                et = (0, E.t)(X) && !W,
                ei = (0, s.bG)([x.A], () => x.A.getPremiumSounds().length),
                el = !W && ei > 0,
                { placement: es } = p.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !W },
                ),
                ea = (0, p.oI)(es, p.XQ.ACTION_BAR),
                [er, eo] = (0, h.kn)(el && ea ? [a.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                ec = er === a.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [eu, ed] = l.useState(!1),
                { showQuickAccess: eA } = (0, C.j)("ActionBarSoundboardButton"),
                eh = (0, p.oI)(es, p.XQ.QUICK_ACCESS_TAKEOVER),
                em = el && eh && eA,
                [eg, eC] = (0, h.kn)(em ? [a.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], { bypassAutoDismiss: !0 }),
                ex = null != eg,
                ef = ec || ex,
                ep = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: k.P,
                            children: [
                                ef &&
                                    (0, i.jsx)("span", {
                                        className: k.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(_.A, { showDot: et || ef, children: (0, i.jsx)(K, { ...e }) }),
                            ],
                        }),
                    [K, et, ef],
                ),
                [eE, eI] = l.useState(eA),
                ej = l.useCallback(
                    (e) => {
                        eA && eI(e);
                    },
                    [eA],
                ),
                ev = l.useCallback(() => ej(!1), [ej]),
                eN = ex && eE,
                { enabled: e_ } = (0, N.W)(X ?? "0", "ActionBarSoundboardButton"),
                { isHovered: eT, setIsHovered: eS, onMouseEnter: eb, onMouseLeave: ey } = (0, g.A)(200, 300),
                eO = l.useMemo(() => (eT && (V === L.P.SOUNDBOARD || null == V)) || V === L.P.SOUNDBOARD, [eT, V]);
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
                (Y(), null != V && eb(), eE && ev(), B?.(L.P.SOUNDBOARD));
            }
            function eP() {
                (ed(!0), eM());
            }
            function eL() {
                (eC(P.i.TAKE_ACTION), eP());
            }
            function eG() {
                ((0, d.XJ)(H, d.OP.SOUNDBOARD),
                    ex && eC(P.i.USER_DISMISS),
                    V === L.P.SOUNDBOARD ? (B?.(void 0), ey()) : eM());
            }
            (l.useEffect(() => {
                eO || eE || ej(!0);
            }, [eO, eE, ej]),
                l.useEffect(() => {
                    eO || ed(!1);
                }, [eO]));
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
                            shouldShow: eO,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (eN && eC(P.i.USER_DISMISS), eS(!1), B?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return W
                                    ? null
                                    : (0, i.jsx)(D.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eb,
                                              onMouseLeave: ey,
                                              onMouseDown: ek,
                                              children: eE
                                                  ? (0, i.jsx)(T.A, {
                                                        channel: n,
                                                        guildId: X,
                                                        openFullPicker: ev,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: e_,
                                                        onNitroSoundsTakeoverViewClick: ex ? eL : void 0,
                                                    })
                                                  : (0, i.jsx)(S.A, {
                                                        guildId: X,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            Z === a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(I.m, { onClose: t, markAsDismissed: ee }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: e_,
                                                        opensAtNitroSoundsSection: eu,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(M.l, {
                                    ref: eU,
                                    isTrayButton: !0,
                                    themeable: U,
                                    label: eR(),
                                    "aria-label": et ? G.intl.string(G.t.D923q4) : eR(),
                                    iconComponent: ep,
                                    disabled: W,
                                    onContextMenu: eD,
                                    onClick: eG,
                                    onMouseEnter: (e) => {
                                        F();
                                        let n = "focus" === e.type,
                                            t = !ec;
                                        !n && t && eb();
                                    },
                                    onMouseLeave: () => {
                                        null == V && (ey(), z());
                                    },
                                    isActive: eT || V === L.P.SOUNDBOARD,
                                    color: eT || V === L.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eO && null != X && e_ ? (0, i.jsx)(y.A, { guildId: X, channelId: n.id }) : null,
                        ec &&
                            (0, i.jsx)(j.A, {
                                markAsDismissed: eo,
                                targetElementRef: eU,
                                premiumSoundCount: ei,
                                isSuppressed: eO,
                                onTryItOut: eP,
                            }),
                        eB &&
                            !ef &&
                            (0, i.jsx)(v.A, {
                                targetElementRef: eU,
                                openSoundboardPicker: eM,
                                shouldShowSoundboardPicker: eO,
                            }),
                    ],
                })
            );
        },
    },
);
