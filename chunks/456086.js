n.d(t, { Gq: () => K, WE: () => J, qn: () => F, Ay: () => $ });
var l,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    o = n(855986),
    u = n(939249),
    c = n(834730),
    d = n(893007),
    m = n(805251),
    x = n(403581),
    h = n(7807),
    p = n(265872),
    j = n(866665),
    g = n(983851),
    v = n(885574),
    f = n(967198),
    N = n(287809),
    I = n(824744),
    b = n(448645),
    E = n(704591),
    A = n(253932),
    C = n(862482),
    T = n(821609),
    y = n(778858),
    _ = n(624793),
    S = n(767143),
    O = n(188645),
    R = n(796774),
    M = n(807348),
    G = n(71393),
    k = n(725807);
n(801541);
var P = n(889137);
n(980504);
var D = n(792996),
    w =
        (((l = {})[(l.JOIN_GUILD = 0)] = "JOIN_GUILD"),
        (l[(l.GET_NITRO = 1)] = "GET_NITRO"),
        (l[(l.NONE = 2)] = "NONE"),
        l),
    L = n(682901),
    U = n(652215),
    B = n(653131);
function z(e) {
    let { discoverableGuildId: t, closePopout: n, buttonType: l } = e,
        i = a.useCallback(async () => {
            if ((n(), null != t))
                try {
                    (await y.A.joinGuild(t), y.A.transitionToGuildSync(t));
                } catch {}
        }, [n, t]);
    return l === w.GET_NITRO
        ? (0, s.jsx)(k.A, {
              fullWidth: !0,
              showGradient: !0,
              premiumModalAnalyticsLocation: { section: U.JJy.PREMIUM_SOUNDMOJI_GUILD_INFO_POPOUT },
              subscriptionTier: L.pe.TIER_2,
              size: C.$n.Sizes.SMALL,
              color: C.$n.Colors.CUSTOM,
              onClick: n,
              textOptions: { textOverride: D.intl.string(D.t.pj0XBN) },
          })
        : l === w.JOIN_GUILD
          ? (0, s.jsx)(T.$, {
                variant: "primary",
                size: "sm",
                text: D.intl.string(D.t.riu2R5),
                fullWidth: !0,
                onClick: i,
            })
          : null;
}
function V(e) {
    let t,
        n,
        l,
        i,
        { sound: r, channel: u, closePopout: d, refreshPosition: x, renderSoundButton: h } = e,
        p = "0" === r.guildId,
        j = (0, o.bG)([G.A], () => G.A.getGuild(r.guildId)),
        g = !p && null != j,
        [v, f] = a.useState(),
        I = (0, E.t)({ location: "SoundmojiGuildInfo" }),
        A = p || g || null != v || !I,
        [C, T] = a.useState(!A);
    a.useEffect(() => {
        A ||
            (T(!0),
            (0, R.nh)(r.soundId, r.guildId)
                .then((e) => {
                    f(e);
                })
                .finally(() => {
                    (T(!1), x());
                }));
    }, [x, A, r.guildId, r.soundId]);
    let { buttonType: y, description: k } =
            ((t = "0" === r.guildId),
            (n = (0, o.bG)([N.default], () => b.Ay.canUseSoundboardEverywhere(N.default.getCurrentUser()))),
            (l = (0, E.t)({ location: "useSoundmojiGuildInfoData" })),
            (i = r.guildId !== u?.guild_id),
            {
                buttonType: a.useMemo(() => (t || !l ? 2 : n ? (g || null == v ? 2 : 0) : 1), [t, n, l, g, v]),
                description: a.useMemo(() => {
                    let e = null != v;
                    return (0, P.YW)({
                        hasSoundmojiPermissions: n,
                        isInGuild: g,
                        isGuildDiscoverable: e,
                        isSoundFromDifferentGuild: i,
                        canSendSoundmojis: l,
                        isDefaultSound: t,
                    })
                        .with({ canSendSoundmojis: !1 }, () => D.intl.string(D.t.x2kyyJ))
                        .with({ isDefaultSound: !0 }, () => D.intl.string(D.t.AabHep))
                        .with({ isInGuild: !1, isGuildDiscoverable: !1 }, () => D.intl.string(D.t.MRYt06))
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            D.intl.string(D.t.p17MQJ),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !0 }, () =>
                            D.intl.string(D.t.Lkbm5s),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            D.intl.string(D.t.GTJmaS),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            D.intl.string(D.t["sj/imS"]),
                        )
                        .with(
                            {
                                hasSoundmojiPermissions: !1,
                                isInGuild: !0,
                                isSoundFromDifferentGuild: !0,
                                canSendSoundmojis: !0,
                            },
                            () => D.intl.string(D.t["3Ru2/x"]),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            D.intl.string(D.t.qRkWhZ),
                        )
                        .exhaustive();
                }, [t, v, n, g, i, l]),
            }),
        L = y === w.JOIN_GUILD,
        U = !p && C,
        V = a.useMemo(
            () => (g ? _.GO.createFromGuildRecord(j) : null != v ? _.GO.createFromDiscoverableGuild(v) : void 0),
            [j, g, v],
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
                                  h({
                                      buttonOverlay: M.If.NONE,
                                      sound: r,
                                      channel: void 0,
                                      isSoundmoji: !0,
                                      onSelectItem: () => {},
                                  }),
                                  (0, s.jsx)(c.E, { variant: "body-sm/normal", children: k }),
                              ],
                          }),
                          null != V &&
                              (0, s.jsxs)("div", {
                                  className: B.Qe,
                                  children: [
                                      (0, s.jsx)(c.E, {
                                          variant: "body-sm/medium",
                                          color: "text-muted",
                                          className: B.x$,
                                          children: g ? D.intl.string(D.t.tGDabk) : D.intl.string(D.t.rnOmOa),
                                      }),
                                      (0, s.jsx)("div", {
                                          className: B.Ff,
                                          children: (0, s.jsx)(S.G7, {
                                              expressionSourceGuild: V,
                                              hasJoinedExpressionSourceGuild: g,
                                              isDisplayingJoinGuildButtonInPopout: L,
                                              closePopout: d,
                                          }),
                                      }),
                                      (0, s.jsx)(z, { buttonType: y, discoverableGuildId: v?.id, closePopout: d }),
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
    return (0, s.jsxs)(u.D, {
        className: B.xJ,
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, s.jsx)(c.E, { variant: "body-sm/normal", children: D.intl.string(D.t["2JbvKw"]) }),
            (0, s.jsx)("div", {
                className: B.aw,
                children: (0, s.jsx)(d.A, {
                    "aria-label": D.intl.string(D.t["2JbvKw"]),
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
        i = (0, o.bG)([f.A], () => f.A.getGuildId());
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
                          (0, s.jsx)(x.NitroWheelIcon, { size: "xxs", color: "white", className: B.aJ }),
                          (0, s.jsx)(c.E, {
                              variant: "body-xs/medium",
                              color: "text-overlay-light",
                              className: B.sD,
                              children: D.intl.string(D.t["BMw+7I"]),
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
                            (0, s.jsx)(h.SoundboardIcon, { size: "sm", className: B.nR }),
                            (0, s.jsx)(c.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                        ],
                    }),
                    (0, s.jsx)("div", {
                        className: B.tn,
                        children: (0, s.jsx)(c.E, { variant: "body-sm/normal", children: D.intl.string(D.t.D6eYmf) }),
                    }),
                ],
            }),
        ],
    });
}
function K(e) {
    let { renderPopout: t, position: n, tooltipText: l, children: i, setTooltipShowing: r, clickableClassName: o } = e,
        [c, d] = a.useState(!1),
        [m, x] = a.useState(String(Date.now())),
        h = a.useCallback(
            (e) => {
                (e.stopPropagation(), d(!c));
            },
            [c],
        ),
        g = a.useCallback(() => {
            x(String(Date.now()));
        }, []),
        v = a.useRef(null);
    a.useEffect(() => {
        (c ? v.current?.focus() : v.current?.blur(), r?.(c));
    }, [c, r]);
    let f = !c;
    return (0, s.jsx)(p.Y, {
        targetElementRef: v,
        renderPopout: (e) =>
            (0, s.jsx)(u.D, {
                onClick: (e) => e.stopPropagation(),
                onMouseOver: (e) => e.stopPropagation(),
                children: t({ ...e, refreshPosition: g }),
            }),
        align: "center",
        nudgeAlignIntoViewport: !0,
        position: n,
        shouldShow: c,
        onRequestClose: () => d(!1),
        animationPosition: "bottom",
        positionKey: m,
        scrollBehavior: "close",
        children: (e) =>
            (0, s.jsx)(j.m, {
                onTooltipHide: () => {
                    f && r?.(!1);
                },
                onTooltipShow: () => {
                    f && r?.(!0);
                },
                text: l,
                position: "top",
                shouldShow: f,
                children: (0, s.jsx)(u.D, {
                    ...e,
                    innerRef: v,
                    "aria-label": l,
                    onClick: h,
                    className: o,
                    children: i,
                }),
            }),
    });
}
function $(e) {
    let { sound: t, channel: n, setTooltipShowing: l, renderSoundButton: a } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(K, {
                setTooltipShowing: l,
                renderPopout: () => (0, s.jsx)(F, {}),
                tooltipText: D.intl.string(D.t["19lt24"]),
                position: "top",
                children: (0, s.jsx)(g.VoiceNormalIcon, { size: "md", color: "currentColor", className: W.Wo }),
            }),
            (0, s.jsx)(K, {
                setTooltipShowing: l,
                renderPopout: (e) => (0, s.jsx)(V, { sound: t, channel: n, renderSoundButton: a, ...e }),
                tooltipText: D.intl.string(D.t["KVbJU/"]),
                position: "right",
                children: (0, s.jsx)(v.CircleInformationIcon, { size: "md", color: "currentColor", className: W.Wo }),
            }),
        ],
    });
}
