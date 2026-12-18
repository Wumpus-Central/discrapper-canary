n(321073);
var t = n(477900),
    i = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(172218),
    o = n(738678),
    c = n(960027),
    d = n(855986),
    u = n(866665),
    m = n(943812),
    x = n(428689),
    h = n(695366),
    A = n(646514),
    g = n(323384),
    p = n(39623),
    N = n(939249),
    j = n(778712),
    I = n(890856),
    S = n(546861),
    L = n(666654),
    f = n(83107),
    E = n(615675),
    C = n(990836),
    _ = n(387755),
    k = n(440594),
    O = n(149468),
    b = n(863089),
    v = n(85448),
    y = n(556525),
    T = n(402216),
    R = n(268218),
    K = n(609425),
    M = n(73392),
    P = n(769015),
    D = n(430363),
    G = n(823854),
    V = n(906963),
    z = n(790381),
    H = n(266080),
    w = n(427262),
    U = n(652215),
    J = n(806931),
    Z = n(544105),
    F = n(146587),
    W = n(254849);
let B = (0, R.Fe)({
    createPromise: () => Promise.all([n.e(798533), n.e(528966)]).then(n.bind(n, 217356)),
    webpackId: 217356,
});
function Y(e) {
    let {
        className: s,
        mute: n,
        localMute: i,
        localVideoDisabled: l,
        serverMute: a,
        deaf: d,
        serverDeaf: j,
        collapsed: I,
        video: O,
        isStreaming: b,
        disabled: v,
        isWatching: y,
        ringing: R,
        iconClassName: K,
        embeddedApplication: M,
        otherClientSessionType: P,
        voicePlatform: D,
        application: G,
        game: V,
        guildId: w,
        channelId: U,
        user: B,
        disconnected: Y,
        isHovered: q,
        soundboardMuted: Q,
    } = e;
    if (I || v) return null;
    let $ = [],
        ee = (function (e) {
            let {
                    iconClassName: s,
                    mute: n,
                    localMute: i,
                    serverMute: l,
                    deaf: a,
                    serverDeaf: o,
                    soundboardMuted: c,
                } = e,
                d = [];
            if (
                (c &&
                    d.push(
                        (0, t.jsx)(
                            u.m,
                            {
                                text: F.intl.string(F.t["9bJYWN"]),
                                children: (0, t.jsx)(S.SoundboardDenyIcon, {
                                    className: r()(W.Kk, s),
                                    color: "currentColor",
                                }),
                            },
                            "soundboard-mute",
                        ),
                    ),
                n)
            ) {
                let e;
                e = l || i ? L.MicrophoneDenyIcon : f.MicrophoneSlashIcon;
                let n = (0, t.jsx)(e, { className: r()(W.Kk, s, { [W.DU]: l }), color: "currentColor" });
                d.push(
                    (0, t.jsx)(
                        u.m,
                        {
                            text: i
                                ? F.intl.string(F.t.Q8Uzof)
                                : l
                                  ? F.intl.string(F.t.uLddbQ)
                                  : F.intl.string(F.t.tjtv3P),
                            children: n,
                        },
                        "mute",
                    ),
                );
            }
            if (o || a) {
                let e = o ? E.HeadphonesDenyIcon : C.HeadphonesSlashIcon,
                    n = (0, t.jsx)(e, { className: r()(W.Kk, s, { [W.DU]: o }), color: "currentColor" });
                d.push(
                    (0, t.jsx)(
                        u.m,
                        { text: o ? F.intl.string(F.t.btxSdB) : F.intl.string(F.t.NjmiOL), children: n },
                        "deaf",
                    ),
                );
            }
            return d;
        })({ iconClassName: K, mute: n, localMute: i, serverMute: a, deaf: d, serverDeaf: j, soundboardMuted: Q });
    (O &&
        (l
            ? $.push(
                  (0, t.jsx)(
                      u.m,
                      {
                          text: F.intl.string(F.t["PXMZ/+"]),
                          children: (0, t.jsx)(m.VideoSlashIcon, {
                              size: "md",
                              color: "currentColor",
                              className: r()(W.Kk, K),
                          }),
                      },
                      "video",
                  ),
              )
            : $.push(
                  (0, t.jsx)(
                      u.m,
                      {
                          text: F.intl.string(F.t.FlNoSV),
                          children: (0, t.jsx)(x.VideoIcon, {
                              size: "md",
                              color: "currentColor",
                              className: r()(W.Kk, K),
                          }),
                      },
                      "video",
                  ),
              )),
        Y &&
            $.push(
                (0, t.jsx)(
                    u.m,
                    {
                        text: F.intl.string(F.t.HFwRpk),
                        children: (0, t.jsx)(h.CircleErrorIcon, {
                            className: r()(W.Kk, K),
                            color: A.A.colors.STATUS_WARNING_BACKGROUND,
                        }),
                    },
                    "disconnected",
                ),
            ),
        null != M &&
            $.push(
                (0, t.jsx)(
                    u.m,
                    {
                        text: (0, k.A)(M.name),
                        children: (0, t.jsx)(g.AppsIcon, {
                            size: "md",
                            color: "currentColor",
                            className: r()(W.Kk, K),
                        }),
                    },
                    "activity",
                ),
            ),
        P === Z.f$.XBOX || D === J.J7.XBOX
            ? $.push((0, t.jsx)(H.A, { className: r()(W.Kk, K) }, "xbox"))
            : P === Z.f$.PLAYSTATION || D === J.J7.PLAYSTATION
              ? $.push((0, t.jsx)(z.A, { className: r()(W.Kk, K) }, "playstation"))
              : D === J.J7.QUEST &&
                $.push(
                    (0, t.jsx)(
                        o.VrHeadsetIcon,
                        { size: "xs", color: "currentColor", className: r()(W.Kk, K) },
                        "quest",
                    ),
                ),
        y &&
            $.push(
                (0, t.jsx)(
                    u.m,
                    {
                        text: F.intl.string(F.t["JH1SJ+"]),
                        children: (0, t.jsx)(p.EyeIcon, { size: "xs", color: "currentColor", className: r()(W.Kk, K) }),
                    },
                    "watch",
                ),
            ),
        b && $.push((0, t.jsx)(T.Ay, { size: T.Ay.Sizes.SMALL }, "stream")),
        R &&
            null != U &&
            q &&
            $.push(
                (0, t.jsx)(
                    u.m,
                    {
                        text: F.intl.string(F.t.ygslb0),
                        children: (0, t.jsx)(N.D, {
                            onClick: (e) => {
                                (e.stopPropagation(), _.A.stopRinging(U, [B.id]));
                            },
                            children: (0, t.jsx)(c.PhoneHangUpIcon, {
                                size: "sm",
                                color: A.A.colors.ICON_FEEDBACK_CRITICAL,
                                className: r()(W.Kk, K),
                            }),
                        }),
                    },
                    "ring",
                ),
            ));
    let es = null != G && !G.isEmbedded;
    return 0 !== $.length || 0 !== ee.length || es || R
        ? (0, t.jsxs)("div", {
              className: r()(W.Pt, s),
              children: [
                  (0, t.jsxs)("div", { className: W.RL, children: [ee, $] }),
                  es && !R
                      ? (0, t.jsx)("div", {
                            className: W.RL,
                            children: (0, t.jsx)(
                                X,
                                { application: G, game: V, iconClassName: K, guildId: w, channelId: U, userId: B.id },
                                `${B.id}-game`,
                            ),
                        })
                      : null,
              ],
          })
        : null;
}
function X(e) {
    let { application: s, game: n, iconClassName: l, guildId: o, channelId: c, userId: d } = e,
        [m, x] = i.useState(!1),
        h = (0, a.K)((e) => x(e));
    return (
        i.useEffect(() => {
            m &&
                O.Ay.trackWithMetadata(U.HAw.VOICE_CHANNEL_GAME_ACTIVITY_INDICATOR_VIEWED, {
                    channel_id: c,
                    guild_id: o,
                    user_id: d,
                });
        }, [s.id, c, o, d, m]),
        (0, t.jsx)(u.m, {
            text: F.intl.formatToPlainString(F.t.Sq9xJ7, { game: s.name }),
            "aria-label": F.intl.formatToPlainString(F.t.Sq9xJ7, { game: s.name }),
            children: (0, t.jsx)(P.A, {
                ref: h,
                className: r()(W.Kk, W.Gt, l),
                game: n ?? s,
                size: P.M.XSMALL,
                onMouseEnter: function () {
                    O.Ay.trackWithMetadata(U.HAw.VOICE_CHANNEL_GAME_ACTIVITY_INDICATOR_HOVERED, {
                        channel_id: c,
                        guild_id: o,
                        game_name: s.name,
                        user_id: d,
                    });
                },
            }),
        })
    );
}
n.d(
    s,
    {},
    {
        Ay: function (e) {
            let s,
                n,
                l,
                a,
                {
                    avatarContainerClass: o = W.H,
                    userNameClassName: c = W.gr,
                    size: m = U.OSZ.SMALL,
                    selected: x = !1,
                    disabled: h = !1,
                    isOverlay: A = !1,
                    ref: g,
                    ...p
                } = e,
                {
                    onClick: N,
                    onKeyDown: S,
                    onDoubleClick: L,
                    onContextMenu: f,
                    onMouseLeave: E,
                    onMouseDown: C,
                    priority: _,
                    speaking: k = !1,
                    playingSoundboard: O = !1,
                    collapsed: T,
                    mute: R,
                    localMute: P,
                    serverMute: z,
                    deaf: H,
                    serverDeaf: J,
                    guildId: Z,
                    nick: X,
                    isGuest: q,
                    flipped: Q,
                    className: $,
                    overlap: ee,
                    "aria-label": es,
                    ringing: en,
                    connecting: et = !1,
                    user: ei,
                    soundboardMuted: el,
                } = p,
                er = (0, K.A)({ userId: ei.id, guildId: Z }),
                ea = (0, M.a)({ displayNameStyles: er }),
                eo = (0, b.A)(ei.id),
                ec = (0, y.v)({
                    voiceStatus: (0, j.n$)(k, O),
                    voiceDb: eo,
                    ...(ee ? { spreadDirection: y.O.INSET_ONLY, maxInnerSpreadRadius: 3 } : {}),
                }),
                [ed, eu] = i.useState(!1),
                em = (() => {
                    if (null != es) return es;
                    let e = X ?? ei.username,
                        s = null;
                    return (et
                        ? (s = F.intl.string(F.t["7LkwqE"]))
                        : J
                          ? (s = F.intl.string(F.t.btxSdB))
                          : H
                            ? (s = F.intl.string(F.t.NjmiOL))
                            : P
                              ? (s = F.intl.string(F.t.Q8Uzof))
                              : z
                                ? (s = F.intl.string(F.t.uLddbQ))
                                : R
                                  ? (s = F.intl.string(F.t.tjtv3P))
                                  : el && (s = F.intl.string(F.t["9bJYWN"])),
                    null != s)
                        ? F.intl.formatToPlainString(F.t["1+MVBP"], { userName: e, status: s })
                        : e;
                })(),
                ex = (0, d.bG)([G.A], () => G.A.getProgressForUserId(ei.id), [ei.id]),
                eh = (0, D.Uk)("VoiceUser") && null != ex;
            return (0, t.jsx)(I.s, {
                ref: g,
                className: r()($, {
                    [W.q7]: !0,
                    [W.EF]: ee,
                    [W.wH]: x,
                    [W.vk]: null != N,
                    [W.L9]: m === U.OSZ.SMALL,
                    [W.p8]: m === U.OSZ.LARGE,
                    [W.r9]: !x && h,
                    [W.jI]: et,
                }),
                onClick: function (e) {
                    N?.(e, ei);
                },
                onDoubleClick: function (e) {
                    L?.(e, ei);
                },
                onContextMenu: function (e) {
                    f?.(e, ei);
                },
                onMouseLeave: function (e) {
                    (E?.(e, ei), eu(!1));
                },
                onMouseDown: function (e) {
                    C?.(e, ei);
                },
                onMouseEnter: function () {
                    eu(!0);
                },
                onKeyDown: S,
                "aria-label": em,
                focusProps: { offset: { right: 4 } },
                children: (0, t.jsxs)("div", {
                    className: r()(W.Qs, { [W.zq]: Q, [W.hR]: T }),
                    children: [
                        _ && !T
                            ? (0, t.jsx)(u.m, {
                                  text: F.intl.string(F.t.BVK71i),
                                  children: (0, t.jsx)("div", { className: r()(W.G, { [W.g4]: !R && !z && k }) }),
                              })
                            : null,
                        ((s = r()(W.my, { [W.Jb]: m === U.OSZ.LARGE, [W.dT]: m === U.OSZ.SMALL, [W.DF]: en })),
                        (n = { backgroundImage: `url(${ei.getAvatarURL(Z, m === U.OSZ.LARGE ? 38 : 24)})`, ...ec }),
                        en
                            ? (0, t.jsx)(v.Ay, {
                                  size: m === U.OSZ.LARGE ? j._3.SIZE_40 : j._3.SIZE_24,
                                  ringing: !0,
                                  src: ei.getAvatarURL(Z, m === U.OSZ.LARGE ? 40 : 24),
                                  className: r()(o, s),
                              })
                            : eh
                              ? (0, t.jsx)(V.A, {
                                    userId: ei.id,
                                    wrapperClassName: o,
                                    children: (0, t.jsx)("div", { className: s, style: n }),
                                })
                              : (0, t.jsx)("div", { className: r()(o, s), style: n })),
                        ((l = (0, t.jsxs)("div", {
                            className: r()(c, W.Xh, ea, { [W.Pi]: !R && !z && k, [W.DF]: en }),
                            children: [
                                X ?? w.Ay.getName(ei),
                                q
                                    ? (0, t.jsxs)("span", {
                                          className: W.IW,
                                          children: ["\xa0", F.intl.string(F.t["pFO/Ph"])],
                                      })
                                    : "",
                            ],
                        })),
                        (a = {
                            primaryGuild: ei.primaryGuild,
                            userId: ei.id,
                            contextGuildId: Z,
                            isOverlay: A,
                            disableTooltip: !0,
                            className: r()(W.fc, A && W.zW),
                            profileViewedAnalytics: { source: A ? U.JJy.OVERLAY : U.ThZ.VOICE_PANEL },
                        }),
                        !T || A ? (0, t.jsx)(B, { ...a, children: l }) : null),
                        (0, t.jsx)(Y, { disabled: h, ...p, isHovered: ed }),
                    ],
                }),
            });
        },
        Kc: Y,
        Wr: function (e) {
            let { children: s, collapsed: n = !1, className: i } = e;
            return (0, t.jsx)("div", { className: r()(i, W.p_, n ? W.GT : W.m3), role: "group", children: s });
        },
    },
);
