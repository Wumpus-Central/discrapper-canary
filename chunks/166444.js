var i = l(477900),
    s = l(582128),
    t = l(503698),
    a = l.n(t);
if (221552 == l.j) var r = l(837381);
var u = l(855986);
if (221552 == l.j) var c = l(3026);
var o = l(97808),
    d = l(778712),
    A = l(866665);
if (221552 == l.j) var E = l(834730);
if (221552 == l.j) var f = l(559106);
var N = l(25639),
    h = l(186369),
    m = l(148719),
    b = l(47167),
    _ = l(970812),
    p = l(713654),
    D = l(501803),
    T = l(922301),
    g = l(16371),
    C = l(598104),
    x = l(95035),
    M = l(648787),
    U = l(431725),
    v = l(753502),
    I = l(71393),
    j = l(290863),
    y = l(741961),
    R = l(287809),
    L = l(977997),
    G = l(253400),
    S = l(66933),
    O = l(652215),
    V = l(790782),
    k = l(964306),
    P = l(672812),
    w = l(736541);
let H = "body-md/medium",
    K = {
        SELECTED: P.J1,
        CONNECTED: P.d4,
        UNREAD_IMPORTANT: P.V2,
        UNREAD_LESS_IMPORTANT: P.modeUnreadLessImportant,
        MUTED: P.F4,
        LOCKED: P.yg,
    };
function F(e) {
    (e.preventDefault(), e.stopPropagation());
}
let z = G.Ay.getEnableHardwareAcceleration() ? o.Js : o.eu;
function B(e) {
    let { channel: n, size: l = d._3.SIZE_20, className: s } = e;
    return (0, i.jsx)(C.A, { className: s, channel: n, "aria-hidden": !0, size: l });
}
function Z(e) {
    let { channel: n, size: l = d._3.SIZE_20, className: s } = e,
        t = (0, u.bG)([R.default], () => R.default.getUser(n?.recipients[0])),
        a = (0, u.bG)(
            [y.A],
            () => !(null == t || null == n || n.isMultiUserDM()) && null != y.A.getTypingUsers(n?.id)[t?.id],
        ),
        {
            status: r,
            isMobile: c,
            isVR: o,
        } = (0, u.cf)([j.A], () =>
            null == t || null == n || n.isMultiUserDM()
                ? { status: null, isMobile: !1, isVR: !1 }
                : { status: j.A.getStatus(t.id), isMobile: j.A.isMobileOnline(t.id), isVR: j.A.isVROnline(t.id) },
        );
    return (0, i.jsx)(z, {
        className: s,
        size: l,
        src: t?.getAvatarURL(void 0, 40),
        status: r,
        isMobile: c,
        isVR: o,
        isTyping: a,
        "aria-label": t?.username,
        statusTooltip: !0,
    });
}
let q = s.memo(function (e) {
    let {
            className: n,
            containerClassName: l,
            channel: s,
            locked: t,
            hasActiveThreads: r,
            hasUsersInVoiceChannel: c,
            tooltipText: o,
        } = e,
        d = (0, u.bG)([I.A], () => I.A.getGuild(s.guild_id), [s.guild_id]),
        { enableWaveformIcon: E } = (0, h.b)(s.guild_id, "ChannelItemIcon"),
        f = (0, u.bG)([N.A], () => N.A.getAnimationStyle(s.id), [s.id]),
        b = s.type === O.rbe.GUILD_VOICE,
        D = null;
    if (E && b && !t && c)
        D = (0, i.jsx)(_.A, { color: "currentColor", className: a()(P.Kk, n), animationStyle: f, locked: (0, m.A)(s) });
    else {
        let e = (function (e, n, l) {
            switch (e.type) {
                case O.rbe.DM:
                    return function (n) {
                        let { className: l } = n;
                        return (0, i.jsx)(Z, { channel: e, className: l });
                    };
                case O.rbe.GROUP_DM:
                    return function (n) {
                        let { className: l } = n;
                        return (0, i.jsx)(B, { channel: e, className: l });
                    };
                default:
                    return (0, p.gU)(e, n, l);
            }
        })(s, d, { locked: t, hasActiveThreads: r });
        if (null == e) return null;
        D = (0, i.jsx)(e, { color: "currentColor", className: a()(P.Kk, n) });
    }
    let T = (0, p.Bq)(s, d, t, r),
        g = `${T} icon`;
    return (0, i.jsx)(A.m, {
        text: o ?? T,
        delay: 500,
        children: (0, i.jsx)("div", { role: "img", "aria-label": g, className: a()(P.zc, l), children: D }),
    });
});
function J(e) {
    let { channel: n, name: l, textVariant: t } = e,
        a = n.isPrivate() && 1 === (n.rawRecipients ?? []).length,
        r = n.rawRecipients?.[0]?.display_name_styles,
        u = s.useMemo(() => (a ? (0, D.mT)(r) : null), [a, r]);
    return null != u
        ? (0, i.jsx)(g.A, {
              userName: l,
              displayNameStyles: u,
              effectDisplayType: T.G.PLAIN,
              boldFontOpacity: 0.9,
              textVariant: t,
          })
        : (0, i.jsx)(E.E, { variant: t, tag: "span", color: "none", children: l });
}
l.d(
    n,
    {},
    {
        Ay: function (e) {
            let {
                    channel: n,
                    name: l,
                    muted: t,
                    selected: o,
                    connected: d,
                    unread: A,
                    locked: N,
                    hasActiveThreads: h,
                    onClick: m,
                    onMouseDown: _,
                    onMouseUp: p,
                    onContextMenu: D,
                    connectDragPreview: T,
                    className: g,
                    iconClassName: C,
                    iconTooltipText: I,
                    iconOverride: j,
                    subtitle: y,
                    subtitleColor: R,
                    channel: { type: G },
                    onMouseEnter: z,
                    onMouseLeave: B,
                    "aria-label": Z,
                    children: Q,
                    guild: W,
                    channelTypeOverride: Y,
                    forceInteractable: X,
                    mentionCount: $,
                    resolvedUnreadSetting: ee,
                    isFavoriteSuggestion: en,
                    hasActiveEvent: el = !1,
                    disableOverflowTooltip: ei = !1,
                    unreadClassName: es,
                    transitionExtras: et,
                    ref: ea,
                } = e,
                er = ee === V.e.ALL_MESSAGES || (null != $ && $ > 0),
                eu = (0, u.bG)([L.A], () => Object.values(L.A.getVoiceStatesForChannel(n.id)).length > 0, [n.id]),
                { role: ec, ...eo } = (0, r.rm)(n.id),
                ed = s.useRef(null),
                eA = s.useRef(null),
                eE = (0, U.Ay)(n);
            null != eE && S.A.getConfig({ guildId: eE, location: "channel_item" });
            let ef = (0, M.Qp)(eE)?.channels.getChannelRouteGuildId(n),
                eN = O.BVt.CHANNEL(void 0 === ef ? eE : ef, n.id),
                eh = (0, b.Ay)(n),
                em = n.isGuildVocal(),
                eb = null != m || null != p || null != _ || X,
                e_ = (0, i.jsx)("div", {
                    className: a()({ [P.ow]: en }),
                    ref: eA,
                    children: (0, i.jsxs)(x.A, {
                        role: em && !d ? "button" : "link",
                        href: em ? void 0 : eN,
                        target: "_blank",
                        ref: ed,
                        className: P.nf,
                        onClick: () => m?.(n),
                        onMouseDown: em ? v.qQ : void 0,
                        onClickCapture: (e) => (0, v.Ay)(e, n),
                        onAuxClick: (e) => (0, v.Ay)(e, n),
                        transitionExtras: et,
                        ...eo,
                        "aria-label": Z,
                        "aria-current": o ? "page" : void 0,
                        focusProps: { enabled: !1 },
                        children: [
                            (0, i.jsxs)("div", {
                                className: P.Y5,
                                children: [
                                    j ??
                                        (0, i.jsx)(q, {
                                            className: C,
                                            tooltipText: I,
                                            channel: n,
                                            guild: W,
                                            hasUsersInVoiceChannel: eu,
                                            hasActiveThreads: h,
                                            locked: N,
                                        }),
                                    (0, i.jsx)(c.A, {
                                        className: a()(P.UU, w[H], { [P.NW]: el }),
                                        shouldShow: !ei,
                                        "aria-hidden": !0,
                                        children: (0, i.jsx)(J, {
                                            textVariant: H,
                                            channel: n,
                                            name: null != l ? l : eh,
                                        }),
                                    }),
                                    s.Children.count(Q) > 0
                                        ? (0, i.jsx)("div", { onClick: F, onKeyPress: F, className: P.Y_, children: Q })
                                        : null,
                                ],
                            }),
                            null != y
                                ? (0, i.jsx)("div", {
                                      className: P.MA,
                                      children: (0, i.jsx)(E.E, {
                                          color: R ?? "text-muted",
                                          variant: "body-xs/medium",
                                          className: P.VA,
                                          children: y,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                });
            return (0, i.jsx)(f.vN, {
                focusTarget: ed,
                ringTarget: eA,
                offset: { top: 2, bottom: 2, right: 4 },
                children: (0, i.jsxs)("div", {
                    ref: ea,
                    className: a()(
                        g,
                        eb ? P.iE : P.IA,
                        (function () {
                            if (o) return a()(k.rM, K.SELECTED);
                            if (d) return a()(k.rM, K.CONNECTED);
                            if (N) return K.LOCKED;
                            if (t) return K.MUTED;
                            if (A)
                                if (er) return K.UNREAD_IMPORTANT;
                                else return K.UNREAD_LESS_IMPORTANT;
                            return null;
                        })(),
                        (function (e) {
                            switch (e) {
                                case O.rbe.GUILD_STAGE_VOICE:
                                case O.rbe.GUILD_VOICE:
                                    return P.typeVoice;
                                case O.rbe.ANNOUNCEMENT_THREAD:
                                case O.rbe.PUBLIC_THREAD:
                                case O.rbe.PRIVATE_THREAD:
                                    return P.ZS;
                                case O.rbe.GUILD_ANNOUNCEMENT:
                                case O.rbe.GUILD_TEXT:
                                case O.rbe.GUILD_STORE:
                                case O.rbe.GUILD_FORUM:
                                case O.rbe.GUILD_MEDIA:
                                case O.rbe.GUILD_APP:
                                default:
                                    return P.typeDefault;
                            }
                        })(Y ?? G),
                    ),
                    onMouseUp: (e) => p?.(e, n),
                    onMouseDown: (e) => _?.(e, n),
                    onContextMenu: (e) => D?.(e, n),
                    onMouseEnter: z,
                    onMouseLeave: B,
                    children: [
                        t || !A ? null : (0, i.jsx)("div", { className: a()(P.gy, er ? P.WS : void 0, es) }),
                        T?.(e_) ?? e_,
                    ],
                }),
            });
        },
        IC: B,
        Pk: Z,
        dG: F,
        gm: q,
    },
);
