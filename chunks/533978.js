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
    T = t(700046),
    S = t(173660),
    b = t(120246),
    y = t(24898),
    O = t(607567),
    R = t(246356),
    D = t(693409),
    M = t(49999);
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
                    play: K,
                    events: { onMouseEnter: Y, onMouseLeave: F },
                } = (0, a.E)(),
                z = n.getGuildId(),
                { mute: X, suppress: q } = (0, S.A)(n),
                J = (0, s.bG)([y.Ay], () => y.Ay.isDeaf()),
                Q = X || q || J,
                W = (0, x.VE)({ isSoundboardButtonDisabled: Q }),
                [$, Z] = (0, m.DP)(W),
                { analyticsLocations: ee } = (0, u.Ay)(),
                en = (0, f.t)(z) && !Q,
                et = (0, s.bG)([C.A], () => C.A.getPremiumSounds().length),
                ei = !Q && et > 0,
                { placement: el } = p.fe.useConfig(
                    { location: "ActionBarSoundboardButton" },
                    { autoTrackExposure: !Q },
                ),
                es = (0, p.oI)(el, p.XQ.ACTION_BAR),
                [er, ea] = (0, h.kn)(ei && es ? [r.M.DEFAULT_NITRO_SOUNDS_COACHMARK] : [], { bypassAutoDismiss: !0 }),
                eo = er === r.M.DEFAULT_NITRO_SOUNDS_COACHMARK,
                [ec, eu] = l.useState(!1),
                ed = (0, p.oI)(el, p.XQ.QUICK_ACCESS_TAKEOVER),
                [eA, eh] = (0, h.kn)(ei && ed ? [r.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER] : [], {
                    bypassAutoDismiss: !0,
                }),
                em = null != eA,
                eg = eo || em,
                eC = l.useCallback(
                    (e) =>
                        (0, i.jsxs)("span", {
                            className: G.P,
                            children: [
                                eg &&
                                    (0, i.jsx)("span", {
                                        className: G.o,
                                        "data-testid": "nitro-glow",
                                        "aria-hidden": !0,
                                    }),
                                (0, i.jsx)(N.A, { showDot: en || eg, children: (0, i.jsx)(H, { ...e }) }),
                            ],
                        }),
                    [H, en, eg],
                ),
                [ex, ep] = l.useState(!0),
                ef = l.useCallback(() => ep(!1), []),
                eE = em && ex,
                { enabled: eI } = (0, v.W)(z ?? "0", "ActionBarSoundboardButton"),
                { isHovered: ej, setIsHovered: ev, onMouseEnter: eN, onMouseLeave: e_ } = (0, g.A)(200, 300),
                eT = l.useMemo(() => (ej && (U === P.P.SOUNDBOARD || null == U)) || U === P.P.SOUNDBOARD, [ej, U]);
            function eS() {
                return X
                    ? L.intl.string(L.t["Ox4/zU"])
                    : q
                      ? L.intl.string(L.t["+YBKYI"])
                      : J
                        ? L.intl.string(L.t.X1lQli)
                        : L.intl.string(L.t["6EJvHt"]);
            }
            function eb(e) {
                (0, c.L3)(e, async () => {
                    let { default: e } = await t.e(702894).then(t.bind(t, 507773));
                    return (n) =>
                        (0, i.jsx)(e, {
                            guildId: z ?? void 0,
                            sourceAnalyticsLocations: ee,
                            ...n,
                            onInteraction: (0, A.s)("SoundboardContextMenu", w),
                        });
                });
            }
            function ey() {
                (K(), null != U && eN(), ex && ef(), V?.(P.P.SOUNDBOARD));
            }
            function eO() {
                (eu(!0), ey());
            }
            function eR() {
                (eh(M.i.TAKE_ACTION), eO());
            }
            function eD() {
                ((0, d.XJ)(w, d.OP.SOUNDBOARD),
                    em && eh(M.i.USER_DISMISS),
                    U === P.P.SOUNDBOARD ? (V?.(void 0), e_()) : ey());
            }
            (l.useEffect(() => {
                eT || ex || ep(!0);
            }, [eT, ex]),
                l.useEffect(() => {
                    eT || eu(!1);
                }, [eT]));
            let eM = l.useCallback(() => {
                    null == U && V?.(P.P.SOUNDBOARD);
                }, [U, V]),
                eP = l.useRef(null),
                { usersInChannel: eL } = (0, s.cf)(
                    [O.Ay],
                    () => ({ usersInChannel: O.Ay.countVoiceStatesForChannel(n.id) }),
                    [n],
                ),
                [eG, ek] = l.useState(!1);
            return (
                l.useEffect(() => {
                    let e = eL >= 2 && !Q && null == U;
                    if (B || !e) return void ek(!1);
                    let n = setTimeout(() => ek(!0), 300);
                    return () => clearTimeout(n);
                }, [B, Q, eL, U]),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.Y, {
                            targetElementRef: eP,
                            shouldShow: eT,
                            animation: o.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (eE && eh(M.i.USER_DISMISS), ev(!1), V?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t } = e;
                                return Q
                                    ? null
                                    : (0, i.jsx)(R.A, {
                                          children: (0, i.jsx)("div", {
                                              onMouseEnter: eN,
                                              onMouseLeave: e_,
                                              onMouseDown: eM,
                                              children: ex
                                                  ? (0, i.jsx)(_.A, {
                                                        channel: n,
                                                        guildId: z,
                                                        openFullPicker: ef,
                                                        onClose: t,
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eI,
                                                        onNitroSoundsTakeoverViewClick: em ? eR : void 0,
                                                    })
                                                  : (0, i.jsx)(T.A, {
                                                        guildId: z,
                                                        channel: n,
                                                        onClose: t,
                                                        gridNotice:
                                                            $ === r.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL &&
                                                            (0, i.jsx)(E.m, { onClose: t, markAsDismissed: Z }),
                                                        analyticsSource: "action bar button",
                                                        showEchoes: eI,
                                                        opensAtNitroSoundsSection: ec,
                                                    }),
                                          }),
                                      });
                            },
                            children: () =>
                                (0, i.jsx)(D.l, {
                                    ref: eP,
                                    isTrayButton: !0,
                                    themeable: k,
                                    label: eS(),
                                    "aria-label": en ? L.intl.string(L.t.D923q4) : eS(),
                                    iconComponent: eC,
                                    disabled: Q,
                                    onContextMenu: eb,
                                    onClick: eD,
                                    onMouseEnter: (e) => {
                                        Y();
                                        let n = "focus" === e.type,
                                            t = !eo;
                                        !n && t && eN();
                                    },
                                    onMouseLeave: () => {
                                        null == U && (e_(), F());
                                    },
                                    isActive: ej || U === P.P.SOUNDBOARD,
                                    color: ej || U === P.P.SOUNDBOARD ? "primaryDark" : void 0,
                                }),
                        }),
                        !eT && null != z && eI ? (0, i.jsx)(b.A, { guildId: z, channelId: n.id }) : null,
                        eo &&
                            (0, i.jsx)(I.A, {
                                markAsDismissed: ea,
                                targetElementRef: eP,
                                premiumSoundCount: et,
                                isSuppressed: eT,
                                onTryItOut: eO,
                            }),
                        eG &&
                            !eg &&
                            (0, i.jsx)(j.A, {
                                targetElementRef: eP,
                                openSoundboardPicker: ey,
                                shouldShowSoundboardPicker: eT,
                            }),
                    ],
                })
            );
        },
    },
);
