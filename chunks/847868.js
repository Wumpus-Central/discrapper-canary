(n.r(t), n.d(t, { default: () => e2 }));
var l = n(477900),
    r = n(582128),
    i = n(855986),
    s = n(265872),
    a = n(663341),
    u = n(189252),
    o = n(793322),
    c = n(174768),
    d = n(309010),
    f = n(253400),
    h = n(300259),
    g = n(442325),
    m = n(716099),
    p = n(858760),
    x = n(503698),
    A = n.n(x),
    y = n(646514),
    b = n(214947),
    I = n(34188),
    C = n(577473),
    E = n(403581),
    N = n(27232),
    v = n(183623),
    j = n(983851),
    M = n(264701),
    R = n(329921),
    w = n(866665),
    D = n(939249),
    k = n(365199),
    S = n(789645),
    T = n(366605),
    P = n(834730),
    _ = n(812993),
    L = n(442433),
    G = n(571694),
    O = n(47167),
    U = n(475889),
    z = n(713654),
    B = n(693879),
    F = n(5180),
    H = n(682163),
    V = n(365571),
    $ = n(616356),
    K = n(470710),
    X = n(734057),
    q = n(71393),
    Y = n(218461),
    Q = n(994500),
    W = n(741961),
    Z = n(543465),
    J = n(287809),
    ee = n(114129);
(n(897898), n(712960));
var et = n(652215),
    en = n(792996),
    el = n(133281);
let er = {
    [et.BVt.FRIENDS]: b.FriendsIcon,
    [et.BVt.COLLECTIBLES_SHOP]: I.ShopIcon,
    [et.BVt.QUEST_HOME]: C.QuestsIcon,
    [et.BVt.APPLICATION_STORE]: E.NitroWheelIcon,
};
function ei() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
let es = new Map(),
    ea = new Set(),
    eu = !1;
function eo(e) {
    let { channel: t } = e,
        n = (0, U.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: el.XE,
              children: (0, l.jsx)(B.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let ec = r.memo(function (e) {
    let {
            tab: t,
            isActive: s,
            closable: a,
            isExiting: u,
            isConnectedVoiceChannel: o,
            registerTabNode: c,
            onDragStart: d,
            onDragMove: f,
            onDragEnd: m,
            onExited: p,
        } = e,
        [x, b] = r.useState(
            () => (eu || ((eu = !0), g.A.getTabs().forEach((e) => ea.add(e.id))), !ea.has(t.id) && !ei()),
        );
    (r.useEffect(() => {
        ea.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!x) return;
            let e = setTimeout(() => b(!1), 150);
            return () => clearTimeout(e);
        }, [x]));
    let I = (0, i.bG)([X.A], () => ("channel" === t.kind ? X.A.getChannel(t.channelId) : null), [t]),
        C = (0, i.bG)([q.A], () => ("channel" === t.kind ? q.A.getGuild(t.guildId) : null), [t]),
        E = (0, i.bG)([J.default], () => (null != I && I.isDM() ? J.default.getUser(I.getRecipientId()) : null), [I]),
        U = (0, O.Ay)(I),
        B = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != B && null != U && es.set(B, U);
    }, [B, U]);
    let et = "route" === t.kind ? t.routeLabel : (U ?? es.get(t.channelId) ?? en.intl.string(en.t.zLZPmk)),
        ec = r.useCallback(() => {
            (0, ee.ZD)(t.id, "tab_click");
        }, [t.id]),
        ed = r.useCallback(
            (e) => {
                !u && a && (0, ee.f5)(t.id, e);
            },
            [u, a, t.id],
        );
    r.useEffect(() => {
        if (!u) return;
        if (ei()) return void p(t.id);
        let e = setTimeout(() => p(t.id), 150);
        return () => clearTimeout(e);
    }, [u, p, t.id]);
    let ef = r.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), ed("middle_click"));
            },
            [ed],
        ),
        eh = r.useCallback(
            (e) => {
                (0, L.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) => (0, l.jsx)(e, { ...n, tab: t, onRequestClose: () => ed("context_menu") });
                });
            },
            [t, ed],
        ),
        [eg, em] = r.useState(!1),
        ep = r.useCallback(
            (e, t) => {
                (em(!0), d(e, t));
            },
            [d],
        ),
        ex = r.useCallback(() => {
            (em(!1), m());
        }, [m]),
        {
            nodeRef: eA,
            handlePointerDown: ey,
            handlePointerMove: eb,
            handlePointerUp: eI,
            handleClickCapture: eC,
        } = (function (e) {
            let { itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i } = e,
                s = r.useRef(null),
                a = r.useRef(null),
                u = r.useRef(!1),
                o = r.useCallback((e) => {
                    0 === e.button &&
                        ((u.current = !1),
                        (a.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, dragging: !1 }));
                }, []),
                c = r.useCallback(
                    (e) => {
                        let r = a.current;
                        if (null != r && r.pointerId === e.pointerId) {
                            if (!r.dragging) {
                                if (3 > Math.hypot(e.clientX - r.startX, e.clientY - r.startY)) return;
                                ((r.dragging = !0),
                                    s.current?.setPointerCapture(e.pointerId),
                                    n(t, e.clientX, e.clientY));
                            }
                            (e.preventDefault(), l(t, e.clientX, e.clientY));
                        }
                    },
                    [n, l, t],
                );
            return {
                nodeRef: s,
                handlePointerDown: o,
                handlePointerMove: c,
                handlePointerUp: r.useCallback(
                    (e) => {
                        let t = a.current;
                        null != t &&
                            t.pointerId === e.pointerId &&
                            ((a.current = null), t.dragging && ((u.current = !0), i()));
                    },
                    [i],
                ),
                handleClickCapture: r.useCallback((e) => {
                    u.current && ((u.current = !1), e.preventDefault(), e.stopPropagation());
                }, []),
            };
        })({ itemId: t.id, onDragStart: ep, onDragMove: f, onDragEnd: ex }),
        eE = r.useCallback(
            (e) => {
                ((eA.current = e), c(t.id, e));
            },
            [eA, c, t.id],
        ),
        {
            mentionCount: eN,
            isLowImportanceMention: ev,
            showUnreadDot: ej,
        } = (0, i.cf)(
            [Y.Ay, Z.Ay],
            () => {
                if ("channel" !== t.kind || s)
                    return { mentionCount: 0, isLowImportanceMention: !1, showUnreadDot: !1 };
                let e = Y.Ay.getMentionCount(t.channelId),
                    n = Z.Ay.isGuildOrCategoryOrChannelMuted(t.guildId, t.channelId);
                return {
                    mentionCount: e,
                    isLowImportanceMention: Y.Ay.getIsMentionLowImportance(t.channelId),
                    showUnreadDot: 0 === e && !n && Y.Ay.hasUnread(t.channelId),
                };
            },
            [t, s],
        ),
        eM =
            (0, i.bG)(
                [W.A, J.default, Q.A],
                () => {
                    if ("channel" !== t.kind || s) return !1;
                    let e = J.default.getCurrentUser()?.id;
                    for (let n in W.A.getTypingUsers(t.channelId)) {
                        let t = J.default.getUser(n);
                        if (null != t && t.id !== e && !Q.A.isBlockedOrIgnored(t.id)) return !0;
                    }
                    return !1;
                },
                [t, s],
            ) && 0 === eN,
        eR = ej && !eM,
        ew = (0, i.bG)(
            [$.A],
            () => "channel" === t.kind && $.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eD = (0, i.bG)(
            [K.A],
            () => (o && "channel" === t.kind && K.A.isCallActive(t.channelId) ? K.A.getMessageId(t.channelId) : null),
            [o, t],
        ),
        ek = null;
    if ("route" === t.kind) {
        let e = er[t.routePath];
        null != e && (ek = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: el.NR }));
    } else if ((0, F.ai)(t.guildId))
        ek = (0, l.jsx)(N.StarIcon, { size: "sm", color: "currentColor", className: el.NR });
    else if (null != C) ek = (0, l.jsx)(H.Ay, { guild: C, size: H.Ay.Sizes.SMOL, active: !0, className: el.$f });
    else if (null != I && (I.isDM() || I.isGroupDM())) {
        let e = null != E ? E.getAvatarURL(void 0, 18) : (0, G.Y)(I, 18);
        null != e && (ek = (0, l.jsx)("img", { className: el.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let eS = null;
    o && null != I && I.isPrivate()
        ? (eS = ew ? v.ScreenArrowIcon : j.VoiceNormalIcon)
        : "channel" === t.kind && null != C && null != I && (eS = (0, z.gU)(I, null, { stream: ew }));
    let eT = null != C ? en.intl.formatToPlainString(en.t.gT4jAr, { channelName: et, guildName: C.name }) : et,
        eP = null;
    return (
        (a || t.pinned || eM || eR) &&
            (eP = (0, l.jsxs)(l.Fragment, {
                children: [
                    eM &&
                        (0, l.jsx)("span", {
                            className: el.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(M.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    eR &&
                        (0, l.jsx)("span", {
                            className: el.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(R.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)(w.m, {
                              position: "bottom",
                              text: en.intl.string(en.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)(D.D, {
                                  className: el.Pu,
                                  onClick: eh,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": en.intl.formatToPlainString(en.t.vhrMct, { channelName: et }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(k.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : a &&
                          (0, l.jsx)(w.m, {
                              position: "bottom",
                              text: en.intl.string(en.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)(D.D, {
                                  className: el.Pu,
                                  onClick: () => ed("close_button"),
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": en.intl.formatToPlainString(en.t["A/PzIa"], { channelName: et }),
                                  children: (0, l.jsx)(S.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: eE,
            className: A()(el.Mf, {
                [el.yR]: s,
                [el.MY]: x,
                [el.nE]: u,
                [el.y7]: t.pinned,
                [el.Z5]: !s && (eN > 0 || ej),
                [el.zL]: null != eP,
            }),
            onPointerDown: ey,
            onPointerMove: eb,
            onPointerUp: eI,
            onPointerCancel: eI,
            onClickCapture: eC,
            onContextMenu: eh,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)(w.m, {
                    position: "bottom",
                    text: eT,
                    delay: 500,
                    shouldShow: !eg && !u,
                    ariaHidden: null == C,
                    children: (0, l.jsx)(D.D, {
                        className: el.eg,
                        onClick: ec,
                        onAuxClick: ef,
                        "aria-current": s ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: el.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(T.PinIcon, { size: "sm", color: "currentColor", className: el.Ne }),
                                (0, l.jsxs)("span", {
                                    className: el.ez,
                                    children: [
                                        !t.pinned && ek,
                                        (0, l.jsxs)("span", {
                                            className: el.Om,
                                            children: [
                                                null != eS &&
                                                    (0, l.jsx)(eS, {
                                                        size: "xs",
                                                        color: "currentColor",
                                                        className: A()(el.j1, { [el.Av]: o }),
                                                    }),
                                                (0, l.jsx)(P.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: el.HA,
                                                    children: et,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
                (0, l.jsxs)("div", {
                    className: el.Pq,
                    children: [
                        eN > 0 &&
                            (0, l.jsx)("span", {
                                className: el.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(_.hV, {
                                    count: eN,
                                    color: ev
                                        ? y.A.colors.BACKGROUND_MOD_STRONG.css
                                        : y.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        o && null != I && I.isGuildVocal() && 0 === eN && !eM && !ej && (0, l.jsx)(eo, { channel: I }),
                        null != eD &&
                            0 === eN &&
                            !eM &&
                            !ej &&
                            (0, l.jsx)(V.A, { callMessageId: eD, className: el.XE }),
                        eP,
                    ],
                }),
            ],
        })
    );
});
var ed = n(621466),
    ef = n(554146),
    eh = n(195118),
    eg = n(31188),
    em = n(916845),
    ep = n(890856),
    ex = n(805251),
    eA = n(534514),
    ey = n(263775),
    eb = n(49999),
    eI = n(394175);
function eC(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [s, a] = (0, ey.kn)([ef.M.CHANNEL_TABS_UPSELL_POPOVER]),
        u = r.useId(),
        o = s === ef.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = r.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, ed.vq)(e.target, Node) && n.contains(e.target) && a(eb.i.TAKE_ACTION);
        });
    if (
        (r.useEffect(() => {
            if (!o) return;
            let e = t.current?.ownerDocument ?? document;
            return (e.addEventListener("click", c, !0), () => e.removeEventListener("click", c, !0));
        }, [o, t]),
        !o)
    )
        return null;
    function d(e) {
        a(null == e || "user:explicit" === e || "user:escape" === e ? eb.i.USER_DISMISS : eb.i.AUTO_DISMISS);
    }
    return (0, l.jsx)(eh.x, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, l.jsxs)(ep.s, {
            className: eI.vk,
            "aria-label": en.intl.string(en.t.GR7NIF),
            "aria-describedby": u,
            onClick: function () {
                (a(eb.i.TAKE_ACTION), i());
            },
            children: [
                (0, l.jsx)(em.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, l.jsxs)("div", {
                    className: eI.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: eI.qS,
                            children: (0, l.jsx)(ex.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(eA.D, { variant: "heading-sm/semibold", children: en.intl.string(en.t.lJzCAB) }),
                        (0, l.jsx)(P.E, {
                            id: u,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: en.intl.string(en.t.wSX6N3),
                        }),
                    ],
                }),
                (0, l.jsx)(eg.F, {}),
            ],
        }),
    });
}
var eE = n(305866),
    eN = n(683438),
    ev = n(95362),
    ej = n(662090),
    eM = n(280157),
    eR = n(320264),
    ew = n(319593),
    eD = n(576705);
function ek(e) {
    switch (e.type) {
        case ej.rD.TEXT_CHANNEL:
        case ej.rD.VOICE_CHANNEL:
        case ej.rD.GROUP_DM:
        case ej.rD.DM:
        case ej.rD.USER:
        case ej.rD.GUILD:
            return !0;
        case ej.rD.IN_APP_NAVIGATION:
            return !o.Pc.has(e.record.type);
        case ej.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var eS = n(254838),
    eT = n(458294),
    eP = n(290863),
    e_ = n(607567);
function eL(e) {
    let { channel: t, ...n } = e,
        {
            unread: r,
            mentions: s,
            isMentionLowImportance: a,
            category: u,
        } = (0, i.cf)(
            [Y.Ay, X.A],
            () => ({
                unread: Y.Ay.hasUnread(t.id),
                mentions: Y.Ay.getMentionCount(t.id),
                isMentionLowImportance: Y.Ay.getIsMentionLowImportance(t.id),
                category: X.A.getChannel(t.parent_id),
            }),
            [t],
        );
    return (0, l.jsx)(eR.c3, {
        ...n,
        channel: t,
        unread: r,
        mentions: s,
        isMentionLowImportance: a,
        category: u,
        showGuildIcon: !0,
    });
}
function eG(e) {
    let { channel: t, ...n } = e,
        r = (0, i.bG)([e_.Ay], () => (null != t.guild_id ? e_.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t]);
    return (0, l.jsx)(eR.c3, { ...n, channel: t, voiceStates: r, showGuildIcon: !0 });
}
function eO(e) {
    let { guild: t, ...n } = e,
        r = (0, i.bG)([eT.default], () => eT.default.hasUnread(t.id), [t]);
    return (0, l.jsx)(eR.OS, { ...n, guild: t, unread: r, inlineLabel: en.intl.string(en.t["5qyruI"]) });
}
function eU(e) {
    let { channel: t, ...n } = e,
        { mentions: r, status: s } = (0, i.cf)(
            [Y.Ay, eP.A],
            () => {
                let e = eP.A.getState().statuses;
                return {
                    mentions: Y.Ay.getMentionCount(t.id),
                    status: t.recipients?.some((t) => e[t] === et.clD.ONLINE) ? et.clD.ONLINE : null,
                };
            },
            [t],
        );
    return (0, l.jsx)(eR.nG, { ...n, channel: t, mentions: r, status: s });
}
function ez(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: s,
            status: a,
            isMobile: u,
        } = (0, i.cf)(
            [X.A, Y.Ay, eP.A],
            () => {
                let e = X.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? Y.Ay.getMentionCount(e) : 0,
                    status: eP.A.getStatus(t.id),
                    isMobile: eP.A.isMobileOnline(t.id),
                };
            },
            [t],
        );
    return (0, l.jsx)(eR.KJ, { ...r, user: t, comparator: n, mentions: s, status: a, isMobile: u });
}
function eB(e) {
    let { result: t, ...n } = e;
    switch (t.type) {
        case ej.rD.TEXT_CHANNEL:
            return (0, l.jsx)(eL, { ...n, channel: t.record });
        case ej.rD.VOICE_CHANNEL:
            return (0, l.jsx)(eG, { ...n, channel: t.record });
        case ej.rD.GUILD:
            return (0, l.jsx)(eO, { ...n, guild: t.record });
        case ej.rD.GROUP_DM:
            return (0, l.jsx)(eU, { ...n, channel: t.record });
        case ej.rD.USER:
            return (0, l.jsx)(ez, { ...n, user: t.record, comparator: t.comparator });
        case ej.rD.IN_APP_NAVIGATION:
            return (0, l.jsx)(eR.vw, { ...n, navigationRecord: t.record });
        default:
            return null;
    }
}
var eF = n(778712),
    eH = n(97808),
    eV = n(476921);
function e$(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", {
        className: eV.wx,
        role: "presentation",
        children: (0, l.jsx)(P.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: t }),
    });
}
function eK(e) {
    let t,
        { result: n, ...r } = e,
        s = (function (e) {
            let t = (function (e) {
                    switch (e.type) {
                        case ej.rD.TEXT_CHANNEL:
                        case ej.rD.VOICE_CHANNEL:
                        case ej.rD.GROUP_DM:
                        case ej.rD.DM:
                            return e.record;
                        default:
                            return null;
                    }
                })(e),
                n = (0, i.bG)([q.A], () => (null != t ? q.A.getGuild(t.guild_id) : null), [t]),
                l = (0, i.bG)([J.default], () => (t?.isDM() === !0 ? J.default.getUser(t.getRecipientId()) : null), [
                    t,
                ]),
                r = (0, O.Ay)(t);
            if (null != t) {
                let e = r ?? "";
                if (t.isPrivate())
                    return {
                        visual: { type: "image", src: (0, G.Y)(t) },
                        titleIcon: null,
                        title: e,
                        subtitle: t.isGroupDM() ? en.intl.string(en.t["e5y+gm"]) : (l?.username ?? null),
                    };
                let i = (0, z.gU)(t, n),
                    s = (0, F.ai)(t.guild_id);
                return {
                    visual: null == n || s ? { type: "icon", Icon: i } : { type: "guild", guild: n },
                    titleIcon: i,
                    title: e,
                    subtitle: s ? en.intl.string(en.t.wMWyci) : (n?.name ?? null),
                };
            }
            switch (e.type) {
                case ej.rD.USER: {
                    let t = e.record;
                    return {
                        visual: { type: "image", src: t.getAvatarURL(void 0, (0, eF.FT)(eF._3.SIZE_32)) },
                        titleIcon: null,
                        title: t.globalName ?? t.username,
                        subtitle: t.username,
                    };
                }
                case ej.rD.GUILD: {
                    let t = e.record;
                    return { visual: { type: "guild", guild: t }, titleIcon: null, title: t.name, subtitle: null };
                }
                case ej.rD.IN_APP_NAVIGATION: {
                    let { label: t, Icon: n } = (0, eR.TT)(e.record);
                    return { visual: { type: "icon", Icon: n }, titleIcon: null, title: t, subtitle: null };
                }
                default:
                    return null;
            }
        })(n);
    if (null == s) return null;
    let { visual: a, titleIcon: u, title: o, subtitle: c } = s;
    if ("guild" === a.type) t = (0, l.jsx)(H.Ay, { tabIndex: -1, guild: a.guild, size: H.Ay.Sizes.SMALL, active: !0 });
    else if ("image" === a.type && null != a.src)
        t = (0, l.jsx)(eH.eu, { src: a.src, size: eF._3.SIZE_32, "aria-hidden": !0 });
    else {
        let e = "icon" === a.type ? a.Icon : null;
        t = (0, l.jsx)("div", {
            className: eV.aU,
            children: null != e ? (0, l.jsx)(e, { size: "sm", color: "currentColor" }) : null,
        });
    }
    return (0, l.jsx)(eR.Q7, {
        ...r,
        className: eV.Ke,
        children: (0, l.jsxs)("div", {
            className: eV.nM,
            children: [
                (0, l.jsx)("div", { className: eV.Tn, children: t }),
                (0, l.jsxs)("div", {
                    className: eV.Qq,
                    children: [
                        (0, l.jsxs)("div", {
                            className: eV.DD,
                            children: [
                                null != u && (0, l.jsx)(u, { size: "xs", color: "currentColor", className: eV.gr }),
                                (0, l.jsx)(P.E, {
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    lineClamp: 1,
                                    children: o,
                                }),
                            ],
                        }),
                        null != c &&
                            (0, l.jsx)(P.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                lineClamp: 1,
                                children: c,
                            }),
                    ],
                }),
            ],
        }),
    });
}
var eX = n(746080),
    eq = n(492652);
function eY(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === ej.rD.HEADER ? -1 : n++ }));
}
function eQ(e) {
    let { returnFocusRef: t } = e,
        n = r.useId(),
        s = p.Ay.useConfig({ location: "NewTabPopout" }).newTabPopoutRowStyle,
        a = r.useRef(null),
        u = r.useRef(null);
    r.useLayoutEffect(() => {
        u.current = t.current;
    }, [t]);
    let [f, h] = r.useState(""),
        [m, x] = r.useState(null),
        [A, y] = r.useState(!0),
        b = (0, i.bG)([c.A], () => c.A.getProps().results),
        I = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        C = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().map((e) => {
                let { channelId: t } = e;
                return t;
            }),
        ),
        E = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        N = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        v = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        j = r.useMemo(() => [...new Set([...I, ...C, ...N])], [I, C, N]),
        M = (0, i.yK)(
            [X.A, q.A, eD.A, Q.A],
            () =>
                j.filter((e) => {
                    if ((0, eX.jq)(e)) return !1;
                    let t = X.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !Q.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != q.A.getGuild(t.getGuildId()) &&
                              eD.A.can(et.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [j],
        ),
        R = r.useMemo(() => {
            let e = new Set(M);
            for (let t of E) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != v && e.delete(v);
            let n = t(I),
                l = t(C),
                r = 0 === n.length || 0 === l.length ? t(N) : [];
            return [
                { section: "frequently_opened", title: en.intl.string(en.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: en.intl.string(en.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: en.intl.string(en.t["80lOZ1"]), channelIds: r },
            ];
        }, [M, E, v, I, C, N]),
        w = "" !== f.trim(),
        D = r.useMemo(
            () =>
                w
                    ? eY("search", b.filter(ek))
                    : R.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eM.A)(e) ?? []);
                          return r.length > 0 ? eY(t, [(0, ej.jF)(n), ...r]) : [];
                      }),
            [w, b, R],
        ),
        k = r.useMemo(() => D.map((e) => e.result), [D]),
        S = Math.min(m ?? (0, ej.Vv)(ej.vB.DOWN, -1, k), D.length - 1);
    function T(e) {
        (h(e), x(null), (0, o.$P)(e), a.current?.focus());
    }
    function _(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, eS.H)()
            ? ((u.current = null),
              (0, o.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, o.jD)();
    }
    return (0, l.jsxs)(eE.l, {
        className: eq.SW,
        "aria-label": en.intl.string(en.t.GR7NIF),
        returnRef: u,
        onMouseMove: () => y(!1),
        children: [
            (0, l.jsx)(eN.I, {
                ref: a,
                query: f,
                onChange: T,
                onClear: () => T(""),
                onKeyDown: (e) => {
                    (y(!0),
                        (0, ew.W)(e, {
                            query: f,
                            results: k,
                            selectedIndex: S,
                            onSearch: T,
                            onDismiss: o.jD,
                            onSelectIndex: x,
                            onPick: () => _(D[S]),
                        }));
                },
                placeholder: en.intl.string(en.t["++zIVN"]),
                "aria-label": en.intl.string(en.t["++zIVN"]),
                autoComplete: "off",
                autoFocus: !0,
                inputProps: {
                    role: "combobox",
                    "aria-controls": n,
                    "aria-expanded": D.length > 0,
                    "aria-activedescendant": null != D[S] ? `${n}-${S}` : void 0,
                    "aria-autocomplete": "list",
                    spellCheck: !1,
                },
            }),
            D.length > 0
                ? (0, l.jsx)(ev.Ip, {
                      id: n,
                      role: "listbox",
                      tabIndex: -1,
                      "aria-label": en.intl.string(en.t.KsjOJI),
                      className: eq.p_,
                      onMouseDown: (e) => e.preventDefault(),
                      children: D.map(function (e, t) {
                          let { result: r } = e,
                              i = `${e.section}-${r.type}-${r.record.id}`;
                          if (r.type === ej.rD.HEADER) return (0, l.jsx)(e$, { children: r.record.text }, i);
                          let a = {
                              id: `${n}-${t}`,
                              focused: t === S,
                              onClick: () => _(e),
                              onMouseEnter: () => {
                                  A || x(t);
                              },
                              onFocus: (e) => {
                                  A && e.scrollIntoView({ block: "nearest" });
                              },
                          };
                          return r.type === ej.rD.LINK
                              ? (0, l.jsx)(eR.N_, { link: r.record, ...a }, i)
                              : "quickswitcher" === s
                                ? (0, l.jsx)(eB, { result: r, ...a }, i)
                                : (0, l.jsx)(eK, { result: r, ...a }, i);
                      }),
                  })
                : (0, l.jsx)("div", {
                      className: eq.p$,
                      role: "status",
                      children: (0, l.jsx)(P.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          children: w
                              ? en.intl.formatToPlainString(en.t.AqkHKJ, { query: f.trim() })
                              : en.intl.string(en.t["6HQ6PJ"]),
                      }),
                  }),
        ],
    });
}
n(321073);
var eW = n(333007),
    eZ = n(717421),
    eJ = n(775602);
function e0(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function e1(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function e3(e) {
    ((e.style.position = ""),
        (e.style.boxSizing = ""),
        (e.style.left = ""),
        (e.style.top = ""),
        (e.style.width = ""),
        (e.style.height = ""),
        (e.style.margin = ""),
        (e.style.zIndex = ""),
        (e.style.boxShadow = ""),
        (e.style.transition = ""));
}
var e5 = n(266553);
function e6() {
    (0, m.k)("new_tab_button");
}
function e2() {
    let {
            tabs: e,
            activeTabId: t,
            isAtMaxTabs: n,
            maxTabs: m,
        } = (0, i.cf)([g.A], () => ({
            tabs: g.A.getTabs(),
            activeTabId: g.A.getActiveTabId(),
            isAtMaxTabs: g.A.isAtMaxTabs(),
            maxTabs: g.A.getMaxTabs(),
        })),
        x = (0, i.bG)([d.Ay], () => d.Ay.getVoiceChannelId()),
        A = (0, i.bG)([c.A], () => c.A.isTabPicker()),
        y = "popout" === p.Ay.useConfig({ location: "ChannelTabBar" }).newTabExperience,
        b = r.useRef(null),
        {
            stripRef: I,
            registerTabNode: C,
            newTabButtonRef: E,
            handleDragStart: N,
            handleDragMove: v,
            handleDragEnd: j,
            handleCloseStart: M,
        } = (function (e) {
            let [, t] = (0, eZ.z)(() => ({ progress: 0, config: { duration: 150 } })),
                n = r.useRef(null);
            r.useEffect(() => () => n.current?.(!1), []);
            let l = r.useRef(null),
                i = r.useRef(new Map()),
                s = r.useRef(null),
                a = r.useRef(null),
                u = r.useRef(0),
                o = r.useRef(0),
                c = r.useRef([]),
                d = r.useRef(0),
                f = r.useRef(0),
                h = r.useRef(0),
                m = r.useRef(0),
                p = r.useRef(0),
                x = r.useRef(0),
                A = r.useRef(0),
                y = r.useCallback((e, t) => {
                    null != t ? i.current.set(e, t) : i.current.delete(e);
                }, []),
                b = r.useRef(new Map()),
                I = e.map((e) => e.id).join(",");
            r.useLayoutEffect(() => {
                if (null != a.current) return;
                let e = i.current,
                    t = b.current;
                e.forEach((e) => {
                    ((e.style.transition = ""), (e.style.transform = ""));
                });
                let n = "" === I ? [] : I.split(","),
                    l = new Map();
                if (
                    (e.forEach((e, t) => {
                        n.includes(t) && l.set(t, e.getBoundingClientRect().left);
                    }),
                    t.size === n.length && n.every((e) => t.has(e)) && !eJ.Ay.useReducedMotion)
                ) {
                    let n = [];
                    if (
                        (e.forEach((e, r) => {
                            let i = t.get(r),
                                s = l.get(r);
                            if (null == i || null == s) return;
                            let a = i - s;
                            Math.abs(a) > 0.5 && n.push({ node: e, delta: a });
                        }),
                        n.length > 0)
                    ) {
                        for (let { node: e, delta: t } of n) e.style.transform = `translateX(${t}px)`;
                        for (let { node: e } of (n[0].node.getBoundingClientRect(), n))
                            ((e.style.transition = "transform 150ms ease-out"),
                                (e.style.transform = ""),
                                e.addEventListener(
                                    "transitionend",
                                    () => {
                                        e.style.transition = "";
                                    },
                                    { once: !0 },
                                ));
                    }
                }
                b.current = l;
            }, [I]);
            let C = r.useRef(!1),
                E = r.useRef(!1),
                N = r.useRef(new Map()),
                v = r.useCallback(() => {
                    let e = new Map();
                    return (
                        N.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), e0(t, e));
                        }),
                        N.current.clear(),
                        e
                    );
                }, []),
                j = r.useCallback((e) => {
                    if (eJ.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), e0(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), e0(e, n));
                            let t = setTimeout(() => {
                                (N.current.delete(e), (e.style.transition = ""), e1(e));
                            }, 150);
                            N.current.set(e, t);
                        }
                    }
                }, []);
            r.useEffect(() => {
                let e = N.current;
                return () => e.forEach((e) => clearTimeout(e));
            }, []);
            let M = r.useCallback(() => {
                    ((E.current = !0), v());
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => e0(t, e)));
                }, [v]),
                R = r.useCallback(() => {
                    ((E.current = !1), v());
                    let e = new Map();
                    (i.current.forEach((t) => e.set(t, t.getBoundingClientRect().width)), i.current.forEach(e1), j(e));
                }, [v, j]);
            r.useEffect(() => {
                function e(e) {
                    if (!E.current) return;
                    let t = l.current;
                    if (null == t) return;
                    let n = t.getBoundingClientRect(),
                        r =
                            e.clientX >= n.left - 32 &&
                            e.clientX <= n.right + 32 &&
                            e.clientY >= n.top - 32 &&
                            e.clientY <= n.bottom + 32;
                    r !== C.current && ((C.current = r), r || R());
                }
                return (window.addEventListener("mousemove", e), () => window.removeEventListener("mousemove", e));
            }, [R]);
            let w = r.useCallback(() => {
                    let e = l.current,
                        t = null != e && e.matches(":hover");
                    ((C.current = t), t && M());
                }, [M]),
                D = r.useRef(e);
            r.useLayoutEffect(() => {
                D.current = e;
            }, [e]);
            let k = r.useCallback((e, t) => {
                    let n = D.current,
                        r = l.current,
                        g = i.current.get(e);
                    if (null == r || null == g) return;
                    let y = r.getBoundingClientRect(),
                        b = parseFloat(getComputedStyle(r).columnGap);
                    h.current = Number.isFinite(b) ? b : 0;
                    let I = [];
                    n.forEach((e) => {
                        let t = i.current.get(e.id);
                        null != t && I.push({ id: e.id, node: t });
                    });
                    let C = new Map();
                    I.forEach((e) => {
                        let { node: t } = e;
                        return C.set(t, t.getBoundingClientRect());
                    });
                    let E = s.current;
                    (null != E && C.set(E, E.getBoundingClientRect()),
                        C.forEach((e, t) => {
                            ((t.style.position = "absolute"),
                                (t.style.boxSizing = "border-box"),
                                (t.style.left = `${e.left - y.left}px`),
                                (t.style.top = `${e.top - y.top}px`),
                                (t.style.width = `${e.width}px`),
                                (t.style.height = `${e.height}px`),
                                (t.style.margin = "0"));
                        }));
                    let N = eJ.Ay.useReducedMotion,
                        v = [],
                        j = 1 / 0,
                        M = n.find((t) => t.id === e)?.pinned === !0,
                        R = 1 / 0,
                        w = -1 / 0;
                    (I.forEach((t) => {
                        let { id: l, node: r } = t,
                            i = C.get(r);
                        if (null == i) return;
                        let s = i.left - y.left;
                        if (
                            ((j = Math.min(j, s)),
                            n.find((e) => e.id === l)?.pinned === M &&
                                ((R = Math.min(R, s)), (w = Math.max(w, s + i.width))),
                            l === e)
                        ) {
                            f.current = i.width;
                            return;
                        }
                        (N || (r.style.transition = "left 150ms ease-out"),
                            v.push({ node: r, size: i.width, center: s + i.width / 2 }));
                    }),
                        (c.current = v),
                        (d.current = Number.isFinite(j) ? j : 0),
                        (u.current = t));
                    let k = parseFloat(g.style.left);
                    o.current = k;
                    let S = Number.isFinite(R) ? R : k,
                        T = Number.isFinite(w) ? w : k + f.current;
                    ((m.current = Math.min(S, k)),
                        (p.current = Math.max(T - f.current, k)),
                        (x.current = n.findIndex((t) => t.id === e)),
                        (A.current = k),
                        (a.current = e),
                        (g.style.zIndex = "1"),
                        (g.style.boxShadow = "var(--shadow-high)"));
                }, []),
                S = r.useCallback((e, t) => {
                    if (a.current !== e) return;
                    let n = i.current.get(e);
                    if (null == n) return;
                    let l = Math.min(Math.max(o.current + t - u.current, m.current), p.current);
                    n.style.left = `${l}px`;
                    let r = c.current,
                        s = f.current,
                        g = l + s,
                        y = o.current + s / 2,
                        b = 0;
                    for (let e of r) {
                        let t = e.center > y ? g : l;
                        e.center < t && b++;
                    }
                    let I = h.current,
                        C = d.current,
                        E = C;
                    (r.forEach((e, t) => {
                        (t === b && ((E = C), (C += s + I)), (e.node.style.left = `${C}px`), (C += e.size + I));
                    }),
                        b >= r.length && (E = C),
                        (x.current = b),
                        (A.current = E));
                }, []),
                T = r.useCallback(async () => {
                    let e = a.current;
                    if (null == e) return;
                    let l = i.current.get(e),
                        r = null != l ? parseFloat(l.style.left) : 0 / 0,
                        u = A.current,
                        o = D.current.filter((t) => t.id !== e).map((e) => e.id),
                        d = o.slice(x.current),
                        f = o.slice(0, x.current).reverse(),
                        h = !1,
                        m = function () {
                            let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                            if (h) return;
                            ((h = !0), (n.current = null));
                            let l = g.A.getTabs(),
                                r = l.find((t) => t.id === e),
                                u = l.filter((t) => t.id !== e),
                                o = (e) => u.some((t) => t.id === e && t.pinned === r?.pinned),
                                m = d.find(o),
                                p = f.find(o),
                                x =
                                    null != m
                                        ? u.findIndex((e) => e.id === m)
                                        : null != p
                                          ? u.findIndex((e) => e.id === p) + 1
                                          : u.length,
                                A = () => (0, ee.Aq)(e, x);
                            (t ? (0, eW.flushSync)(A) : A(),
                                i.current.forEach(e3),
                                null != s.current && e3(s.current),
                                (a.current = null),
                                (c.current = []));
                            let y = new Map();
                            (i.current.forEach((e, t) => {
                                D.current.some((e) => e.id === t) && y.set(t, e.getBoundingClientRect().left);
                            }),
                                (b.current = y));
                        };
                    (null == l ||
                        !Number.isFinite(r) ||
                        eJ.Ay.useReducedMotion ||
                        ((n.current = m),
                        await t({
                            from: { progress: 0 },
                            to: { progress: 1 },
                            reset: !0,
                            onChange: (e) => {
                                let { progress: t } = e;
                                h || (l.style.left = `${r + (u - r) * t}px`);
                            },
                        })),
                        m());
                }, [t]);
            return {
                stripRef: l,
                registerTabNode: y,
                newTabButtonRef: s,
                handleDragStart: k,
                handleDragMove: S,
                handleDragEnd: T,
                handleCloseStart: w,
            };
        })(e),
        [R, w] = r.useState(() => new Map()),
        [D, k] = r.useState(e);
    if (D !== e) {
        let t = D.filter((t) => !e.some((e) => e.id === t.id));
        (t.length > 0 &&
            w((e) => {
                let n = new Map(e);
                return (t.forEach((e) => n.set(e.id, { tab: e, index: D.indexOf(e) })), n);
            }),
            k(e));
    }
    let S = r.useRef(0);
    r.useLayoutEffect(() => {
        (R.size > S.current && M(), (S.current = R.size));
    }, [R, M]);
    let T = r.useCallback((e) => {
            w((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        P = n ? en.intl.formatToPlainString(en.t["I8l3Z+"], { count: m }) : void 0,
        _ = e.length > 1,
        L = [...e];
    return (
        R.forEach((e) => {
            let { tab: t, index: n } = e;
            return L.splice(Math.min(n, L.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: I,
            className: e5.$,
            role: "group",
            "aria-label": en.intl.string(en.t.es0PkU),
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                L.map((e) =>
                    (0, l.jsx)(
                        ec,
                        {
                            tab: e,
                            isActive: e.id === t,
                            closable: _,
                            isExiting: R.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === x,
                            registerTabNode: C,
                            onDragStart: N,
                            onDragMove: v,
                            onDragEnd: j,
                            onExited: T,
                        },
                        e.id,
                    ),
                ),
                (0, l.jsxs)("div", {
                    ref: E,
                    className: e5.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(s.Y, {
                            targetElementRef: E,
                            shouldShow: y && A,
                            onRequestClose: o.jD,
                            position: "bottom",
                            align: "left",
                            animation: s.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(eQ, { returnFocusRef: b }),
                            children: () =>
                                (0, l.jsx)(u.A, {
                                    ref: b,
                                    icon: a.PlusLargeIcon,
                                    size: "xs",
                                    onClick: e6,
                                    disabled: null != P,
                                    selected: A,
                                    "aria-expanded": y ? A : void 0,
                                    "aria-haspopup": y ? "dialog" : void 0,
                                    tooltip: P ?? en.intl.string(en.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == P ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(eC, { targetElementRef: E, suppressed: A, onOpenNewTab: e6 }),
                    ],
                }),
            ],
        })
    );
}
