n.d(t, { Gq: () => K, WE: () => J, qn: () => F, Ay: () => q });
var l,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    o = n(855986),
    c = n(939249),
    u = n(834730),
    d = n(893007),
    m = n(805251),
    h = n(403581),
    x = n(7807),
    p = n(265872),
    j = n(866665),
    f = n(983851),
    g = n(885574),
    v = n(967198),
    N = n(287809),
    I = n(824744),
    b = n(448645),
    E = n(704591),
    A = n(253932),
    C = n(862482),
    T = n(821609),
    _ = n(778858),
    y = n(624793),
    S = n(767143),
    O = n(188645),
    R = n(796774),
    G = n(807348),
    M = n(71393),
    D = n(725807);
n(801541);
var k = n(889137);
n(980504);
var P = n(792996),
    w =
        (((l = {})[(l.JOIN_GUILD = 0)] = "JOIN_GUILD"),
        (l[(l.GET_NITRO = 1)] = "GET_NITRO"),
        (l[(l.NONE = 2)] = "NONE"),
        l),
    L = n(682901),
    U = n(652215),
    B = n(653131);
function V(e) {
    let { discoverableGuildId: t, closePopout: n, buttonType: l } = e,
        i = a.useCallback(async () => {
            if ((n(), null != t))
                try {
                    (await _.A.joinGuild(t), _.A.transitionToGuildSync(t));
                } catch {}
        }, [n, t]);
    return l === w.GET_NITRO
        ? (0, s.jsx)(D.A, {
              fullWidth: !0,
              showGradient: !0,
              premiumModalAnalyticsLocation: { section: U.JJy.PREMIUM_SOUNDMOJI_GUILD_INFO_POPOUT },
              subscriptionTier: L.pe.TIER_2,
              size: C.$n.Sizes.SMALL,
              color: C.$n.Colors.CUSTOM,
              onClick: n,
              textOptions: { textOverride: P.intl.string(P.t.pj0XBN) },
          })
        : l === w.JOIN_GUILD
          ? (0, s.jsx)(T.$, {
                variant: "primary",
                size: "sm",
                text: P.intl.string(P.t.riu2R5),
                fullWidth: !0,
                onClick: i,
            })
          : null;
}
function z(e) {
    let t,
        n,
        l,
        i,
        { sound: r, channel: c, closePopout: d, refreshPosition: h, renderSoundButton: x } = e,
        p = "0" === r.guildId,
        j = (0, o.bG)([M.A], () => M.A.getGuild(r.guildId)),
        f = !p && null != j,
        [g, v] = a.useState(),
        I = (0, E.t)({ location: "SoundmojiGuildInfo" }),
        A = p || f || null != g || !I,
        [C, T] = a.useState(!A);
    a.useEffect(() => {
        A ||
            (T(!0),
            (0, R.nh)(r.soundId, r.guildId)
                .then((e) => {
                    v(e);
                })
                .finally(() => {
                    (T(!1), h());
                }));
    }, [h, A, r.guildId, r.soundId]);
    let { buttonType: _, description: D } =
            ((t = "0" === r.guildId),
            (n = (0, o.bG)([N.default], () => b.Ay.canUseSoundboardEverywhere(N.default.getCurrentUser()))),
            (l = (0, E.t)({ location: "useSoundmojiGuildInfoData" })),
            (i = r.guildId !== c?.guild_id),
            {
                buttonType: a.useMemo(() => (t || !l ? 2 : n ? (f || null == g ? 2 : 0) : 1), [t, n, l, f, g]),
                description: a.useMemo(() => {
                    let e = null != g;
                    return (0, k.YW)({
                        hasSoundmojiPermissions: n,
                        isInGuild: f,
                        isGuildDiscoverable: e,
                        isSoundFromDifferentGuild: i,
                        canSendSoundmojis: l,
                        isDefaultSound: t,
                    })
                        .with({ canSendSoundmojis: !1 }, () => P.intl.string(P.t.x2kyyJ))
                        .with({ isDefaultSound: !0 }, () => P.intl.string(P.t.AabHep))
                        .with({ isInGuild: !1, isGuildDiscoverable: !1 }, () => P.intl.string(P.t.MRYt06))
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            P.intl.string(P.t.p17MQJ),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !0 }, () =>
                            P.intl.string(P.t.Lkbm5s),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            P.intl.string(P.t.GTJmaS),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            P.intl.string(P.t["sj/imS"]),
                        )
                        .with(
                            {
                                hasSoundmojiPermissions: !1,
                                isInGuild: !0,
                                isSoundFromDifferentGuild: !0,
                                canSendSoundmojis: !0,
                            },
                            () => P.intl.string(P.t["3Ru2/x"]),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            P.intl.string(P.t.qRkWhZ),
                        )
                        .exhaustive();
                }, [t, g, n, f, i, l]),
            }),
        L = _ === w.JOIN_GUILD,
        U = !p && C,
        z = a.useMemo(
            () => (f ? y.GO.createFromGuildRecord(j) : null != g ? y.GO.createFromDiscoverableGuild(g) : void 0),
            [j, f, g],
        );
    return U
        ? (0, s.jsx)(O.Y0, {})
        : (0, s.jsxs)("div", {
              className: B.op,
              children: [
                  (0, s.jsxs)(O.Uq, {
                      children: [
                          (0, s.jsxs)("div", {
                              className: B.g4,
                              children: [
                                  x({
                                      buttonOverlay: G.If.NONE,
                                      sound: r,
                                      channel: void 0,
                                      isSoundmoji: !0,
                                      onSelectItem: () => {},
                                  }),
                                  (0, s.jsx)(u.E, { variant: "body-sm/normal", children: D }),
                              ],
                          }),
                          null != z &&
                              (0, s.jsxs)("div", {
                                  className: B.Qe,
                                  children: [
                                      (0, s.jsx)(u.E, {
                                          variant: "body-sm/medium",
                                          color: "text-muted",
                                          className: B.x$,
                                          children: f ? P.intl.string(P.t.tGDabk) : P.intl.string(P.t.rnOmOa),
                                      }),
                                      (0, s.jsx)("div", {
                                          className: B.Ff,
                                          children: (0, s.jsx)(S.G7, {
                                              expressionSourceGuild: z,
                                              hasJoinedExpressionSourceGuild: f,
                                              isDisplayingJoinGuildButtonInPopout: L,
                                              closePopout: d,
                                          }),
                                      }),
                                      (0, s.jsx)(V, { buttonType: _, discoverableGuildId: g?.id, closePopout: d }),
                                  ],
                              }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: B.aZ,
                      children: (0, s.jsx)(m.E, { type: { text: "BETA" }, variant: "primary" }),
                  }),
              ],
          });
}
var W = n(948611);
function F() {
    let { volume: e, onVolumeChange: t } = (function () {
        let [e, t] = a.useState(A.HO.getSetting());
        return {
            volume: e,
            onVolumeChange: a.useCallback((e) => {
                let n = (0, I.w)(e);
                (t(n), A.HO.updateSetting(n));
            }, []),
        };
    })();
    return (0, s.jsxs)(c.D, {
        className: B.xJ,
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, s.jsx)(u.E, { variant: "body-sm/normal", children: P.intl.string(P.t["2JbvKw"]) }),
            (0, s.jsx)("div", {
                className: B.aw,
                children: (0, s.jsx)(d.A, {
                    "aria-label": P.intl.string(P.t["2JbvKw"]),
                    onChangeEnd: t,
                    defaultValue: (0, I.M)(e),
                    maxValue: 100,
                    formatValue: (e) => `${e.toFixed(0)}%`,
                }),
            }),
        ],
    });
}
function H(e) {
    let { sound: t, forceShowBetaLabel: n = !1 } = e,
        l = (0, E.t)({ location: "SoundmojiBanner" }),
        a = (0, o.bG)([N.default], () => b.Ay.canUseSoundboardEverywhere(N.default.getCurrentUser())),
        i = (0, o.bG)([v.A], () => v.A.getGuildId());
    return n || a || "0" === t.guildId || t.guildId === i || !l
        ? (0, s.jsx)("div", {
              className: B.aZ,
              children: (0, s.jsx)(m.E, { type: { text: "BETA" }, variant: "primary" }),
          })
        : (0, s.jsxs)("div", {
              className: B.Mq,
              children: [
                  (0, s.jsx)("div", { className: B.Nh }),
                  (0, s.jsxs)("div", {
                      className: B.Pc,
                      children: [
                          (0, s.jsx)(h.NitroWheelIcon, { size: "xxs", color: "white", className: B.aJ }),
                          (0, s.jsx)(u.E, {
                              variant: "body-xs/medium",
                              color: "text-overlay-light",
                              className: B.sD,
                              children: P.intl.string(P.t["BMw+7I"]),
                          }),
                          (0, s.jsx)(m.E, { type: { text: "BETA" }, variant: "primary" }),
                      ],
                  }),
              ],
          });
}
function J(e) {
    let { sound: t } = e;
    return (0, s.jsxs)("div", {
        className: r()(B.op, B.kX),
        children: [
            (0, s.jsx)(H, { sound: t }),
            (0, s.jsxs)("div", {
                className: B.Br,
                children: [
                    (0, s.jsxs)("div", {
                        className: B.tn,
                        children: [
                            (0, s.jsx)(x.SoundboardIcon, { size: "sm", className: B.nR }),
                            (0, s.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                        ],
                    }),
                    (0, s.jsx)("div", {
                        className: B.tn,
                        children: (0, s.jsx)(u.E, { variant: "body-sm/normal", children: P.intl.string(P.t.D6eYmf) }),
                    }),
                ],
            }),
        ],
    });
}
function K(e) {
    let { renderPopout: t, position: n, tooltipText: l, children: i, setTooltipShowing: r, clickableClassName: o } = e,
        [u, d] = a.useState(!1),
        [m, h] = a.useState(String(Date.now())),
        x = a.useCallback(
            (e) => {
                (e.stopPropagation(), d(!u));
            },
            [u],
        ),
        f = a.useCallback(() => {
            h(String(Date.now()));
        }, []),
        g = a.useRef(null);
    a.useEffect(() => {
        (u ? g.current?.focus() : g.current?.blur(), r?.(u));
    }, [u, r]);
    let v = !u;
    return (0, s.jsx)(p.Y, {
        targetElementRef: g,
        renderPopout: (e) =>
            (0, s.jsx)(c.D, {
                onClick: (e) => e.stopPropagation(),
                onMouseOver: (e) => e.stopPropagation(),
                children: t({ ...e, refreshPosition: f }),
            }),
        align: "center",
        nudgeAlignIntoViewport: !0,
        position: n,
        shouldShow: u,
        onRequestClose: () => d(!1),
        animationPosition: "bottom",
        positionKey: m,
        scrollBehavior: "close",
        children: (e) =>
            (0, s.jsx)(j.m, {
                onTooltipHide: () => {
                    v && r?.(!1);
                },
                onTooltipShow: () => {
                    v && r?.(!0);
                },
                text: l,
                position: "top",
                shouldShow: v,
                children: (0, s.jsx)(c.D, {
                    ...e,
                    innerRef: g,
                    "aria-label": l,
                    onClick: x,
                    className: o,
                    children: i,
                }),
            }),
    });
}
function q(e) {
    let { sound: t, channel: n, setTooltipShowing: l, renderSoundButton: a } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(K, {
                setTooltipShowing: l,
                renderPopout: () => (0, s.jsx)(F, {}),
                tooltipText: P.intl.string(P.t["19lt24"]),
                position: "top",
                children: (0, s.jsx)(f.VoiceNormalIcon, { size: "md", color: "currentColor", className: W.Wo }),
            }),
            (0, s.jsx)(K, {
                setTooltipShowing: l,
                renderPopout: (e) => (0, s.jsx)(z, { sound: t, channel: n, renderSoundButton: a, ...e }),
                tooltipText: P.intl.string(P.t["KVbJU/"]),
                position: "right",
                children: (0, s.jsx)(g.CircleInformationIcon, { size: "md", color: "currentColor", className: W.Wo }),
            }),
        ],
    });
}
