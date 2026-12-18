var i = n(477900),
    a = n(582128),
    l = n(503698),
    s = n.n(l),
    r = n(837381),
    u = n(855986),
    o = n(3026),
    c = n(97808),
    d = n(778712),
    g = n(866665),
    h = n(834730),
    f = n(559106),
    m = n(25639),
    A = n(186369),
    x = n(148719),
    N = n(47167),
    E = n(970812),
    D = n(713654),
    S = n(501803),
    v = n(922301),
    b = n(16371),
    y = n(598104),
    T = n(95035),
    p = n(648787),
    M = n(431725),
    C = n(753502),
    j = n(71393),
    R = n(290863),
    w = n(741961),
    _ = n(287809),
    I = n(977997),
    G = n(253400),
    L = n(66933),
    k = n(652215),
    U = n(790782),
    H = n(964306),
    O = n(672812),
    P = n(736541);
let V = "body-md/medium",
    B = {
        SELECTED: O.J1,
        CONNECTED: O.d4,
        UNREAD_IMPORTANT: O.V2,
        UNREAD_LESS_IMPORTANT: O.modeUnreadLessImportant,
        MUTED: O.F4,
        LOCKED: O.yg,
    };
function F(e) {
    (e.preventDefault(), e.stopPropagation());
}
let $ = G.Ay.getEnableHardwareAcceleration() ? c.Js : c.eu;
function q(e) {
    let { channel: t, size: n = d._3.SIZE_20, className: a } = e;
    return (0, i.jsx)(y.A, { className: a, channel: t, "aria-hidden": !0, size: n });
}
function z(e) {
    let { channel: t, size: n = d._3.SIZE_20, className: a } = e,
        l = (0, u.bG)([_.default], () => _.default.getUser(t?.recipients[0])),
        s = (0, u.bG)(
            [w.A],
            () => !(null == l || null == t || t.isMultiUserDM()) && null != w.A.getTypingUsers(t?.id)[l?.id],
        ),
        {
            status: r,
            isMobile: o,
            isVR: c,
        } = (0, u.cf)([R.A], () =>
            null == l || null == t || t.isMultiUserDM()
                ? { status: null, isMobile: !1, isVR: !1 }
                : { status: R.A.getStatus(l.id), isMobile: R.A.isMobileOnline(l.id), isVR: R.A.isVROnline(l.id) },
        );
    return (0, i.jsx)($, {
        className: a,
        size: n,
        src: l?.getAvatarURL(void 0, 40),
        status: r,
        isMobile: o,
        isVR: c,
        isTyping: s,
        "aria-label": l?.username,
        statusTooltip: !0,
    });
}
let K = a.memo(function (e) {
    let {
            className: t,
            containerClassName: n,
            channel: a,
            locked: l,
            hasActiveThreads: r,
            hasUsersInVoiceChannel: o,
            tooltipText: c,
        } = e,
        d = (0, u.bG)([j.A], () => j.A.getGuild(a.guild_id), [a.guild_id]),
        { enableWaveformIcon: h } = (0, A.b)(a.guild_id, "ChannelItemIcon"),
        f = (0, u.bG)([m.A], () => m.A.getAnimationStyle(a.id), [a.id]),
        N = a.type === k.rbe.GUILD_VOICE,
        S = null;
    if (h && N && !l && o)
        S = (0, i.jsx)(E.A, { color: "currentColor", className: s()(O.Kk, t), animationStyle: f, locked: (0, x.A)(a) });
    else {
        let e = (function (e, t, n) {
            switch (e.type) {
                case k.rbe.DM:
                    return function (t) {
                        let { className: n } = t;
                        return (0, i.jsx)(z, { channel: e, className: n });
                    };
                case k.rbe.GROUP_DM:
                    return function (t) {
                        let { className: n } = t;
                        return (0, i.jsx)(q, { channel: e, className: n });
                    };
                default:
                    return (0, D.gU)(e, t, n);
            }
        })(a, d, { locked: l, hasActiveThreads: r });
        if (null == e) return null;
        S = (0, i.jsx)(e, { color: "currentColor", className: s()(O.Kk, t) });
    }
    let v = (0, D.Bq)(a, d, l, r),
        b = `${v} icon`;
    return (0, i.jsx)(g.m, {
        text: c ?? v,
        delay: 500,
        children: (0, i.jsx)("div", { role: "img", "aria-label": b, className: s()(O.zc, n), children: S }),
    });
});
function Z(e) {
    let { channel: t, name: n, textVariant: l } = e,
        s = t.isPrivate() && 1 === (t.rawRecipients ?? []).length,
        r = t.rawRecipients?.[0]?.display_name_styles,
        u = a.useMemo(() => (s ? (0, S.mT)(r) : null), [s, r]);
    return null != u
        ? (0, i.jsx)(b.A, {
              userName: n,
              displayNameStyles: u,
              effectDisplayType: v.G.PLAIN,
              boldFontOpacity: 0.9,
              textVariant: l,
          })
        : (0, i.jsx)(h.E, { variant: l, tag: "span", color: "none", children: n });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    channel: t,
                    name: n,
                    muted: l,
                    selected: c,
                    connected: d,
                    unread: g,
                    locked: m,
                    hasActiveThreads: A,
                    onClick: x,
                    onMouseDown: E,
                    onMouseUp: D,
                    onContextMenu: S,
                    connectDragPreview: v,
                    className: b,
                    iconClassName: y,
                    iconTooltipText: j,
                    iconOverride: R,
                    subtitle: w,
                    subtitleColor: _,
                    channel: { type: G },
                    onMouseEnter: $,
                    onMouseLeave: q,
                    "aria-label": z,
                    children: W,
                    guild: Y,
                    channelTypeOverride: J,
                    forceInteractable: Q,
                    mentionCount: X,
                    resolvedUnreadSetting: ee,
                    isFavoriteSuggestion: et,
                    hasActiveEvent: en = !1,
                    disableOverflowTooltip: ei = !1,
                    unreadClassName: ea,
                    transitionExtras: el,
                    ref: es,
                } = e,
                er = ee === U.e.ALL_MESSAGES || (null != X && X > 0),
                eu = (0, u.bG)([I.A], () => Object.values(I.A.getVoiceStatesForChannel(t.id)).length > 0, [t.id]),
                { role: eo, ...ec } = (0, r.rm)(t.id),
                ed = a.useRef(null),
                eg = a.useRef(null),
                eh = (0, M.Ay)(t);
            null != eh && L.A.getConfig({ guildId: eh, location: "channel_item" });
            let ef = (0, p.Qp)(eh)?.channels.getChannelRouteGuildId(t),
                em = k.BVt.CHANNEL(void 0 === ef ? eh : ef, t.id),
                eA = (0, N.Ay)(t),
                ex = t.isGuildVocal(),
                eN = null != x || null != D || null != E || Q,
                eE = (0, i.jsx)("div", {
                    className: s()({ [O.ow]: et }),
                    ref: eg,
                    children: (0, i.jsxs)(T.A, {
                        role: ex && !d ? "button" : "link",
                        href: ex ? void 0 : em,
                        target: "_blank",
                        ref: ed,
                        className: O.nf,
                        onClick: () => x?.(t),
                        onMouseDown: ex ? C.qQ : void 0,
                        onClickCapture: (e) => (0, C.Ay)(e, t),
                        onAuxClick: (e) => (0, C.Ay)(e, t),
                        transitionExtras: el,
                        ...ec,
                        "aria-label": z,
                        "aria-current": c ? "page" : void 0,
                        focusProps: { enabled: !1 },
                        children: [
                            (0, i.jsxs)("div", {
                                className: O.Y5,
                                children: [
                                    R ??
                                        (0, i.jsx)(K, {
                                            className: y,
                                            tooltipText: j,
                                            channel: t,
                                            guild: Y,
                                            hasUsersInVoiceChannel: eu,
                                            hasActiveThreads: A,
                                            locked: m,
                                        }),
                                    (0, i.jsx)(o.A, {
                                        className: s()(O.UU, P[V], { [O.NW]: en }),
                                        shouldShow: !ei,
                                        "aria-hidden": !0,
                                        children: (0, i.jsx)(Z, {
                                            textVariant: V,
                                            channel: t,
                                            name: null != n ? n : eA,
                                        }),
                                    }),
                                    a.Children.count(W) > 0
                                        ? (0, i.jsx)("div", { onClick: F, onKeyPress: F, className: O.Y_, children: W })
                                        : null,
                                ],
                            }),
                            null != w
                                ? (0, i.jsx)("div", {
                                      className: O.MA,
                                      children: (0, i.jsx)(h.E, {
                                          color: _ ?? "text-muted",
                                          variant: "body-xs/medium",
                                          className: O.VA,
                                          children: w,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                });
            return (0, i.jsx)(f.vN, {
                focusTarget: ed,
                ringTarget: eg,
                offset: { top: 2, bottom: 2, right: 4 },
                children: (0, i.jsxs)("div", {
                    ref: es,
                    className: s()(
                        b,
                        eN ? O.iE : O.IA,
                        (function () {
                            if (c) return s()(H.rM, B.SELECTED);
                            if (d) return s()(H.rM, B.CONNECTED);
                            if (m) return B.LOCKED;
                            if (l) return B.MUTED;
                            if (g)
                                if (er) return B.UNREAD_IMPORTANT;
                                else return B.UNREAD_LESS_IMPORTANT;
                            return null;
                        })(),
                        (function (e) {
                            switch (e) {
                                case k.rbe.GUILD_STAGE_VOICE:
                                case k.rbe.GUILD_VOICE:
                                    return O.typeVoice;
                                case k.rbe.ANNOUNCEMENT_THREAD:
                                case k.rbe.PUBLIC_THREAD:
                                case k.rbe.PRIVATE_THREAD:
                                    return O.ZS;
                                case k.rbe.GUILD_ANNOUNCEMENT:
                                case k.rbe.GUILD_TEXT:
                                case k.rbe.GUILD_STORE:
                                case k.rbe.GUILD_FORUM:
                                case k.rbe.GUILD_MEDIA:
                                case k.rbe.GUILD_APP:
                                default:
                                    return O.typeDefault;
                            }
                        })(J ?? G),
                    ),
                    onMouseUp: (e) => D?.(e, t),
                    onMouseDown: (e) => E?.(e, t),
                    onContextMenu: (e) => S?.(e, t),
                    onMouseEnter: $,
                    onMouseLeave: q,
                    children: [
                        l || !g ? null : (0, i.jsx)("div", { className: s()(O.gy, er ? O.WS : void 0, ea) }),
                        v?.(eE) ?? eE,
                    ],
                }),
            });
        },
        IC: q,
        Pk: z,
        dG: F,
        gm: K,
    },
);
