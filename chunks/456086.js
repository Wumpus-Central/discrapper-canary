n.d(t, { Gq: () => $, WE: () => K, qn: () => W, Ay: () => z });
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(855986),
    d = n(939249),
    c = n(834730),
    u = n(893007),
    _ = n(805251),
    E = n(403581),
    A = n(7807),
    f = n(265872),
    h = n(866665),
    I = n(983851),
    p = n(885574),
    m = n(967198),
    g = n(287809),
    T = n(824744),
    S = n(927578),
    N = n(704591),
    C = n(253932),
    O = n(862482),
    R = n(43990),
    y = n(778858),
    L = n(624793),
    b = n(103048),
    D = n(188645),
    v = n(796774),
    P = n(807348),
    M = n(71393),
    U = n(725807);
n(801541);
var w = n(889137);
n(980504);
var G = n(146587),
    x =
        (((i = {})[(i.JOIN_GUILD = 0)] = "JOIN_GUILD"),
        (i[(i.GET_NITRO = 1)] = "GET_NITRO"),
        (i[(i.NONE = 2)] = "NONE"),
        i),
    k = n(682901),
    F = n(652215),
    B = n(653131);
function V(e) {
    let { discoverableGuildId: t, closePopout: n, buttonType: i } = e,
        s = a.useCallback(async () => {
            if ((n(), null != t))
                try {
                    (await y.A.joinGuild(t), y.A.transitionToGuildSync(t));
                } catch {}
        }, [n, t]);
    return i === x.GET_NITRO
        ? (0, r.jsx)(U.A, {
              fullWidth: !0,
              showGradient: !0,
              premiumModalAnalyticsLocation: { section: F.JJy.PREMIUM_SOUNDMOJI_GUILD_INFO_POPOUT },
              subscriptionTier: k.pe.TIER_2,
              size: O.$n.Sizes.SMALL,
              color: O.$n.Colors.CUSTOM,
              onClick: n,
              textOptions: { textOverride: G.intl.string(G.t.pj0XBN) },
          })
        : i === x.JOIN_GUILD
          ? (0, r.jsx)(R.$, {
                variant: "primary",
                size: "sm",
                text: G.intl.string(G.t.riu2R5),
                fullWidth: !0,
                onClick: s,
            })
          : null;
}
function H(e) {
    let t,
        n,
        i,
        s,
        { sound: l, channel: d, closePopout: u, refreshPosition: E, renderSoundButton: A } = e,
        f = "0" === l.guildId,
        h = (0, o.bG)([M.A], () => M.A.getGuild(l.guildId)),
        I = !f && null != h,
        [p, m] = a.useState(),
        T = (0, N.t)({ location: "SoundmojiGuildInfo" }),
        C = f || I || null != p || !T,
        [O, R] = a.useState(!C);
    a.useEffect(() => {
        C ||
            (R(!0),
            (0, v.nh)(l.soundId, l.guildId)
                .then((e) => {
                    m(e);
                })
                .finally(() => {
                    (R(!1), E());
                }));
    }, [E, C, l.guildId, l.soundId]);
    let { buttonType: y, description: U } =
            ((t = "0" === l.guildId),
            (n = (0, o.bG)([g.default], () => S.Ay.canUseSoundboardEverywhere(g.default.getCurrentUser()))),
            (i = (0, N.t)({ location: "useSoundmojiGuildInfoData" })),
            (s = l.guildId !== d?.guild_id),
            {
                buttonType: a.useMemo(() => (t || !i ? 2 : n ? (I || null == p ? 2 : 0) : 1), [t, n, i, I, p]),
                description: a.useMemo(() => {
                    let e = null != p;
                    return (0, w.YW)({
                        hasSoundmojiPermissions: n,
                        isInGuild: I,
                        isGuildDiscoverable: e,
                        isSoundFromDifferentGuild: s,
                        canSendSoundmojis: i,
                        isDefaultSound: t,
                    })
                        .with({ canSendSoundmojis: !1 }, () => G.intl.string(G.t.x2kyyJ))
                        .with({ isDefaultSound: !0 }, () => G.intl.string(G.t.AabHep))
                        .with({ isInGuild: !1, isGuildDiscoverable: !1 }, () => G.intl.string(G.t.MRYt06))
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            G.intl.string(G.t.p17MQJ),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !0, isSoundFromDifferentGuild: !0 }, () =>
                            G.intl.string(G.t.Lkbm5s),
                        )
                        .with({ hasSoundmojiPermissions: !0, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            G.intl.string(G.t.GTJmaS),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !0, isSoundFromDifferentGuild: !1 }, () =>
                            G.intl.string(G.t["sj/imS"]),
                        )
                        .with(
                            {
                                hasSoundmojiPermissions: !1,
                                isInGuild: !0,
                                isSoundFromDifferentGuild: !0,
                                canSendSoundmojis: !0,
                            },
                            () => G.intl.string(G.t["3Ru2/x"]),
                        )
                        .with({ hasSoundmojiPermissions: !1, isInGuild: !1, isGuildDiscoverable: !0 }, () =>
                            G.intl.string(G.t.qRkWhZ),
                        )
                        .exhaustive();
                }, [t, p, n, I, s, i]),
            }),
        k = y === x.JOIN_GUILD,
        F = !f && O,
        H = a.useMemo(
            () => (I ? L.GO.createFromGuildRecord(h) : null != p ? L.GO.createFromDiscoverableGuild(p) : void 0),
            [h, I, p],
        );
    return F
        ? (0, r.jsx)(D.Y0, {})
        : (0, r.jsxs)("div", {
              className: B.op,
              children: [
                  (0, r.jsxs)(D.Uq, {
                      children: [
                          (0, r.jsxs)("div", {
                              className: B.g4,
                              children: [
                                  A({
                                      buttonOverlay: P.If.NONE,
                                      sound: l,
                                      channel: void 0,
                                      isSoundmoji: !0,
                                      onSelectItem: () => {},
                                  }),
                                  (0, r.jsx)(c.E, { variant: "body-sm/normal", children: U }),
                              ],
                          }),
                          null != H &&
                              (0, r.jsxs)("div", {
                                  className: B.Qe,
                                  children: [
                                      (0, r.jsx)(c.E, {
                                          variant: "body-sm/medium",
                                          color: "text-muted",
                                          className: B.x$,
                                          children: I ? G.intl.string(G.t.tGDabk) : G.intl.string(G.t.rnOmOa),
                                      }),
                                      (0, r.jsx)("div", {
                                          className: B.Ff,
                                          children: (0, r.jsx)(b.G7, {
                                              expressionSourceGuild: H,
                                              hasJoinedExpressionSourceGuild: I,
                                              isDisplayingJoinGuildButtonInPopout: k,
                                              closePopout: u,
                                          }),
                                      }),
                                      (0, r.jsx)(V, { buttonType: y, discoverableGuildId: p?.id, closePopout: u }),
                                  ],
                              }),
                      ],
                  }),
                  (0, r.jsx)("div", {
                      className: B.aZ,
                      children: (0, r.jsx)(_.E, { type: { text: "BETA" }, variant: "primary" }),
                  }),
              ],
          });
}
var j = n(948611);
function W() {
    let { volume: e, onVolumeChange: t } = (function () {
        let [e, t] = a.useState(C.HO.getSetting());
        return {
            volume: e,
            onVolumeChange: a.useCallback((e) => {
                let n = (0, T.w)(e);
                (t(n), C.HO.updateSetting(n));
            }, []),
        };
    })();
    return (0, r.jsxs)(d.D, {
        className: B.xJ,
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, r.jsx)(c.E, { variant: "body-sm/normal", children: G.intl.string(G.t["2JbvKw"]) }),
            (0, r.jsx)("div", {
                className: B.aw,
                children: (0, r.jsx)(u.A, {
                    "aria-label": G.intl.string(G.t["2JbvKw"]),
                    onChangeEnd: t,
                    defaultValue: (0, T.M)(e),
                    maxValue: 100,
                    formatValue: (e) => `${e.toFixed(0)}%`,
                }),
            }),
        ],
    });
}
function Y(e) {
    let { sound: t, forceShowBetaLabel: n = !1 } = e,
        i = (0, N.t)({ location: "SoundmojiBanner" }),
        a = (0, o.bG)([g.default], () => S.Ay.canUseSoundboardEverywhere(g.default.getCurrentUser())),
        s = (0, o.bG)([m.A], () => m.A.getGuildId());
    return n || a || "0" === t.guildId || t.guildId === s || !i
        ? (0, r.jsx)("div", {
              className: B.aZ,
              children: (0, r.jsx)(_.E, { type: { text: "BETA" }, variant: "primary" }),
          })
        : (0, r.jsxs)("div", {
              className: B.Mq,
              children: [
                  (0, r.jsx)("div", { className: B.Nh }),
                  (0, r.jsxs)("div", {
                      className: B.Pc,
                      children: [
                          (0, r.jsx)(E.NitroWheelIcon, { size: "xxs", color: "white", className: B.aJ }),
                          (0, r.jsx)(c.E, {
                              variant: "body-xs/medium",
                              color: "text-overlay-light",
                              className: B.sD,
                              children: G.intl.string(G.t["BMw+7I"]),
                          }),
                          (0, r.jsx)(_.E, { type: { text: "BETA" }, variant: "primary" }),
                      ],
                  }),
              ],
          });
}
function K(e) {
    let { sound: t } = e;
    return (0, r.jsxs)("div", {
        className: l()(B.op, B.kX),
        children: [
            (0, r.jsx)(Y, { sound: t }),
            (0, r.jsxs)("div", {
                className: B.Br,
                children: [
                    (0, r.jsxs)("div", {
                        className: B.tn,
                        children: [
                            (0, r.jsx)(A.SoundboardIcon, { size: "sm", className: B.nR }),
                            (0, r.jsx)(c.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        className: B.tn,
                        children: (0, r.jsx)(c.E, { variant: "body-sm/normal", children: G.intl.string(G.t.D6eYmf) }),
                    }),
                ],
            }),
        ],
    });
}
function $(e) {
    let { renderPopout: t, position: n, tooltipText: i, children: s, setTooltipShowing: l, clickableClassName: o } = e,
        [c, u] = a.useState(!1),
        [_, E] = a.useState(String(Date.now())),
        A = a.useCallback(
            (e) => {
                (e.stopPropagation(), u(!c));
            },
            [c],
        ),
        I = a.useCallback(() => {
            E(String(Date.now()));
        }, []),
        p = a.useRef(null);
    a.useEffect(() => {
        (c ? p.current?.focus() : p.current?.blur(), l?.(c));
    }, [c, l]);
    let m = !c;
    return (0, r.jsx)(f.Y, {
        targetElementRef: p,
        renderPopout: (e) =>
            (0, r.jsx)(d.D, {
                onClick: (e) => e.stopPropagation(),
                onMouseOver: (e) => e.stopPropagation(),
                children: t({ ...e, refreshPosition: I }),
            }),
        align: "center",
        nudgeAlignIntoViewport: !0,
        position: n,
        shouldShow: c,
        onRequestClose: () => u(!1),
        animationPosition: "bottom",
        positionKey: _,
        scrollBehavior: "close",
        children: (e) =>
            (0, r.jsx)(h.m, {
                onTooltipHide: () => {
                    m && l?.(!1);
                },
                onTooltipShow: () => {
                    m && l?.(!0);
                },
                text: i,
                position: "top",
                shouldShow: m,
                children: (0, r.jsx)(d.D, {
                    ...e,
                    innerRef: p,
                    "aria-label": i,
                    onClick: A,
                    className: o,
                    children: s,
                }),
            }),
    });
}
function z(e) {
    let { sound: t, channel: n, setTooltipShowing: i, renderSoundButton: a } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)($, {
                setTooltipShowing: i,
                renderPopout: () => (0, r.jsx)(W, {}),
                tooltipText: G.intl.string(G.t["19lt24"]),
                position: "top",
                children: (0, r.jsx)(I.VoiceNormalIcon, { size: "md", color: "currentColor", className: j.Wo }),
            }),
            (0, r.jsx)($, {
                setTooltipShowing: i,
                renderPopout: (e) => (0, r.jsx)(H, { sound: t, channel: n, renderSoundButton: a, ...e }),
                tooltipText: G.intl.string(G.t["KVbJU/"]),
                position: "right",
                children: (0, r.jsx)(p.CircleInformationIcon, { size: "md", color: "currentColor", className: j.Wo }),
            }),
        ],
    });
}
