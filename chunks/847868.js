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
    y = n(574381),
    b = n(646514),
    I = n(214947),
    C = n(34188),
    E = n(577473),
    N = n(403581),
    v = n(27232),
    j = n(183623),
    M = n(983851),
    R = n(264701),
    w = n(329921),
    D = n(866665),
    k = n(939249),
    S = n(365199),
    T = n(789645),
    P = n(366605),
    _ = n(834730),
    L = n(812993),
    G = n(442433),
    O = n(571694),
    U = n(47167),
    z = n(475889),
    B = n(713654),
    F = n(693879),
    H = n(5180),
    V = n(682163),
    $ = n(365571),
    K = n(616356),
    X = n(470710),
    q = n(734057),
    Y = n(71393),
    Q = n(218461),
    W = n(994500),
    Z = n(741961),
    J = n(543465),
    ee = n(287809),
    et = n(114129);
(n(897898), n(712960));
var en = n(652215),
    el = n(792996),
    er = n(133281);
let ei = {
    [en.BVt.FRIENDS]: I.FriendsIcon,
    [en.BVt.COLLECTIBLES_SHOP]: C.ShopIcon,
    [en.BVt.QUEST_HOME]: E.QuestsIcon,
    [en.BVt.APPLICATION_STORE]: N.NitroWheelIcon,
};
function es() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
let ea = new Map(),
    eu = new Set(),
    eo = !1;
function ec(e) {
    let { channel: t } = e,
        n = (0, z.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: er.XE,
              children: (0, l.jsx)(F.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let ed = r.memo(function (e) {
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
        [x, I] = r.useState(
            () => (eo || ((eo = !0), g.A.getTabs().forEach((e) => eu.add(e.id))), !eu.has(t.id) && !es()),
        );
    (r.useEffect(() => {
        eu.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!x) return;
            let e = setTimeout(() => I(!1), 150);
            return () => clearTimeout(e);
        }, [x]));
    let C = (0, i.bG)([q.A], () => ("channel" === t.kind ? q.A.getChannel(t.channelId) : null), [t]),
        E = (0, i.bG)([Y.A], () => ("channel" === t.kind ? Y.A.getGuild(t.guildId) : null), [t]),
        N = (0, i.bG)([ee.default], () => (null != C && C.isDM() ? ee.default.getUser(C.getRecipientId()) : null), [C]),
        z = (0, U.Ay)(C),
        F = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != F && null != z && ea.set(F, z);
    }, [F, z]);
    let en = "route" === t.kind ? t.routeLabel : (z ?? ea.get(t.channelId) ?? el.intl.string(el.t.zLZPmk)),
        ed = r.useCallback(() => {
            (0, et.ZD)(t.id, "tab_click");
        }, [t.id]),
        ef = r.useCallback(
            (e) => {
                0 !== e.button || ((0, y.cX)() && e.ctrlKey) || ed();
            },
            [ed],
        ),
        eh = r.useCallback(
            (e) => {
                0 === e.detail && ed();
            },
            [ed],
        ),
        eg = r.useCallback(
            (e) => {
                !u && a && (0, et.f5)(t.id, e);
            },
            [u, a, t.id],
        );
    r.useEffect(() => {
        if (!u) return;
        if (es()) return void p(t.id);
        let e = setTimeout(() => p(t.id), 150);
        return () => clearTimeout(e);
    }, [u, p, t.id]);
    let em = r.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), eg("middle_click"));
            },
            [eg],
        ),
        ep = r.useCallback(
            (e) => {
                (0, G.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) => (0, l.jsx)(e, { ...n, tab: t, onRequestClose: () => eg("context_menu") });
                });
            },
            [t, eg],
        ),
        [ex, eA] = r.useState(!1),
        ey = r.useCallback(
            (e, t) => {
                (eA(!0), d(e, t));
            },
            [d],
        ),
        eb = r.useCallback(() => {
            (eA(!1), m());
        }, [m]),
        {
            nodeRef: eI,
            handlePointerDown: eC,
            handlePointerMove: eE,
            handlePointerUp: eN,
            handleClickCapture: ev,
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
        })({ itemId: t.id, onDragStart: ey, onDragMove: f, onDragEnd: eb }),
        ej = r.useCallback(
            (e) => {
                ((eI.current = e), c(t.id, e));
            },
            [eI, c, t.id],
        ),
        {
            mentionCount: eM,
            isLowImportanceMention: eR,
            showUnreadDot: ew,
        } = (0, i.cf)(
            [Q.Ay, J.Ay],
            () => {
                if ("channel" !== t.kind || s)
                    return { mentionCount: 0, isLowImportanceMention: !1, showUnreadDot: !1 };
                let e = Q.Ay.getMentionCount(t.channelId),
                    n = J.Ay.isGuildOrCategoryOrChannelMuted(t.guildId, t.channelId);
                return {
                    mentionCount: e,
                    isLowImportanceMention: Q.Ay.getIsMentionLowImportance(t.channelId),
                    showUnreadDot: 0 === e && !n && Q.Ay.hasUnread(t.channelId),
                };
            },
            [t, s],
        ),
        eD =
            (0, i.bG)(
                [Z.A, ee.default, W.A],
                () => {
                    if ("channel" !== t.kind || s) return !1;
                    let e = ee.default.getCurrentUser()?.id;
                    for (let n in Z.A.getTypingUsers(t.channelId)) {
                        let t = ee.default.getUser(n);
                        if (null != t && t.id !== e && !W.A.isBlockedOrIgnored(t.id)) return !0;
                    }
                    return !1;
                },
                [t, s],
            ) && 0 === eM,
        ek = ew && !eD,
        eS = (0, i.bG)(
            [K.A],
            () => "channel" === t.kind && K.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eT = (0, i.bG)(
            [X.A],
            () => (o && "channel" === t.kind && X.A.isCallActive(t.channelId) ? X.A.getMessageId(t.channelId) : null),
            [o, t],
        ),
        eP = null;
    if ("route" === t.kind) {
        let e = ei[t.routePath];
        null != e && (eP = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: er.NR }));
    } else if ((0, H.ai)(t.guildId))
        eP = (0, l.jsx)(v.StarIcon, { size: "sm", color: "currentColor", className: er.NR });
    else if (null != E) eP = (0, l.jsx)(V.Ay, { guild: E, size: V.Ay.Sizes.SMOL, active: !0, className: er.$f });
    else if (null != C && (C.isDM() || C.isGroupDM())) {
        let e = null != N ? N.getAvatarURL(void 0, 18) : (0, O.Y)(C, 18);
        null != e && (eP = (0, l.jsx)("img", { className: er.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let e_ = null;
    o && null != C && C.isPrivate()
        ? (e_ = eS ? j.ScreenArrowIcon : M.VoiceNormalIcon)
        : "channel" === t.kind && null != E && null != C && (e_ = (0, B.gU)(C, null, { stream: eS }));
    let eL = null != E ? el.intl.formatToPlainString(el.t.gT4jAr, { channelName: en, guildName: E.name }) : en,
        eG = null;
    return (
        (a || t.pinned || eD || ek) &&
            (eG = (0, l.jsxs)(l.Fragment, {
                children: [
                    eD &&
                        (0, l.jsx)("span", {
                            className: er.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(R.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    ek &&
                        (0, l.jsx)("span", {
                            className: er.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(w.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)(D.m, {
                              position: "bottom",
                              text: el.intl.string(el.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)(k.D, {
                                  className: er.Pu,
                                  onClick: ep,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": el.intl.formatToPlainString(el.t.vhrMct, { channelName: en }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(S.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : a &&
                          (0, l.jsx)(D.m, {
                              position: "bottom",
                              text: el.intl.string(el.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)(k.D, {
                                  className: er.Pu,
                                  onClick: () => eg("close_button"),
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": el.intl.formatToPlainString(el.t["A/PzIa"], { channelName: en }),
                                  children: (0, l.jsx)(T.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: ej,
            className: A()(er.Mf, {
                [er.yR]: s,
                [er.MY]: x,
                [er.nE]: u,
                [er.y7]: t.pinned,
                [er.Z5]: !s && (eM > 0 || ew),
                [er.zL]: null != eG,
            }),
            onPointerDown: eC,
            onPointerMove: eE,
            onPointerUp: eN,
            onPointerCancel: eN,
            onClickCapture: ev,
            onContextMenu: ep,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)(D.m, {
                    position: "bottom",
                    text: eL,
                    delay: 500,
                    shouldShow: !ex && !u,
                    ariaHidden: null == E,
                    children: (0, l.jsx)(k.D, {
                        className: er.eg,
                        onPointerDown: ef,
                        onClick: eh,
                        onAuxClick: em,
                        "aria-current": s ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: er.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(P.PinIcon, { size: "sm", color: "currentColor", className: er.Ne }),
                                (0, l.jsxs)("span", {
                                    className: er.ez,
                                    children: [
                                        !t.pinned && eP,
                                        (0, l.jsxs)("span", {
                                            className: er.Om,
                                            children: [
                                                null != e_ &&
                                                    (0, l.jsx)(e_, {
                                                        size: "xs",
                                                        color: "currentColor",
                                                        className: A()(er.j1, { [er.Av]: o }),
                                                    }),
                                                (0, l.jsx)(_.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: er.HA,
                                                    children: en,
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
                    className: er.Pq,
                    children: [
                        eM > 0 &&
                            (0, l.jsx)("span", {
                                className: er.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(L.hV, {
                                    count: eM,
                                    color: eR
                                        ? b.A.colors.BACKGROUND_MOD_STRONG.css
                                        : b.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        o && null != C && C.isGuildVocal() && 0 === eM && !eD && !ew && (0, l.jsx)(ec, { channel: C }),
                        null != eT &&
                            0 === eM &&
                            !eD &&
                            !ew &&
                            (0, l.jsx)($.A, { callMessageId: eT, className: er.XE }),
                        eG,
                    ],
                }),
            ],
        })
    );
});
var ef = n(621466),
    eh = n(554146),
    eg = n(195118),
    em = n(31188),
    ep = n(916845),
    ex = n(890856),
    eA = n(805251),
    ey = n(534514),
    eb = n(263775),
    eI = n(49999),
    eC = n(394175);
function eE(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [s, a] = (0, eb.kn)([eh.M.CHANNEL_TABS_UPSELL_POPOVER]),
        u = r.useId(),
        o = s === eh.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = r.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, ef.vq)(e.target, Node) && n.contains(e.target) && a(eI.i.TAKE_ACTION);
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
        a(null == e || "user:explicit" === e || "user:escape" === e ? eI.i.USER_DISMISS : eI.i.AUTO_DISMISS);
    }
    return (0, l.jsx)(eg.x, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, l.jsxs)(ex.s, {
            className: eC.vk,
            "aria-label": el.intl.string(el.t.GR7NIF),
            "aria-describedby": u,
            onClick: function () {
                (a(eI.i.TAKE_ACTION), i());
            },
            children: [
                (0, l.jsx)(ep.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, l.jsxs)("div", {
                    className: eC.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: eC.qS,
                            children: (0, l.jsx)(eA.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(ey.D, { variant: "heading-sm/semibold", children: el.intl.string(el.t.lJzCAB) }),
                        (0, l.jsx)(_.E, {
                            id: u,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: el.intl.string(el.t.wSX6N3),
                        }),
                    ],
                }),
                (0, l.jsx)(em.F, {}),
            ],
        }),
    });
}
var eN = n(305866),
    ev = n(683438),
    ej = n(95362),
    eM = n(662090),
    eR = n(280157),
    ew = n(320264),
    eD = n(319593),
    ek = n(576705);
function eS(e) {
    switch (e.type) {
        case eM.rD.TEXT_CHANNEL:
        case eM.rD.VOICE_CHANNEL:
        case eM.rD.GROUP_DM:
        case eM.rD.DM:
        case eM.rD.USER:
        case eM.rD.GUILD:
            return !0;
        case eM.rD.IN_APP_NAVIGATION:
            return !o.Pc.has(e.record.type);
        case eM.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var eT = n(254838),
    eP = n(458294),
    e_ = n(290863),
    eL = n(607567);
function eG(e) {
    let { channel: t, ...n } = e,
        {
            unread: r,
            mentions: s,
            isMentionLowImportance: a,
            category: u,
        } = (0, i.cf)(
            [Q.Ay, q.A],
            () => ({
                unread: Q.Ay.hasUnread(t.id),
                mentions: Q.Ay.getMentionCount(t.id),
                isMentionLowImportance: Q.Ay.getIsMentionLowImportance(t.id),
                category: q.A.getChannel(t.parent_id),
            }),
            [t],
        );
    return (0, l.jsx)(ew.c3, {
        ...n,
        channel: t,
        unread: r,
        mentions: s,
        isMentionLowImportance: a,
        category: u,
        showGuildIcon: !0,
    });
}
function eO(e) {
    let { channel: t, ...n } = e,
        r = (0, i.bG)([eL.Ay], () => (null != t.guild_id ? eL.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t]);
    return (0, l.jsx)(ew.c3, { ...n, channel: t, voiceStates: r, showGuildIcon: !0 });
}
function eU(e) {
    let { guild: t, ...n } = e,
        r = (0, i.bG)([eP.default], () => eP.default.hasUnread(t.id), [t]);
    return (0, l.jsx)(ew.OS, { ...n, guild: t, unread: r, inlineLabel: el.intl.string(el.t["5qyruI"]) });
}
function ez(e) {
    let { channel: t, ...n } = e,
        { mentions: r, status: s } = (0, i.cf)(
            [Q.Ay, e_.A],
            () => {
                let e = e_.A.getState().statuses;
                return {
                    mentions: Q.Ay.getMentionCount(t.id),
                    status: t.recipients?.some((t) => e[t] === en.clD.ONLINE) ? en.clD.ONLINE : null,
                };
            },
            [t],
        );
    return (0, l.jsx)(ew.nG, { ...n, channel: t, mentions: r, status: s });
}
function eB(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: s,
            status: a,
            isMobile: u,
        } = (0, i.cf)(
            [q.A, Q.Ay, e_.A],
            () => {
                let e = q.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? Q.Ay.getMentionCount(e) : 0,
                    status: e_.A.getStatus(t.id),
                    isMobile: e_.A.isMobileOnline(t.id),
                };
            },
            [t],
        );
    return (0, l.jsx)(ew.KJ, { ...r, user: t, comparator: n, mentions: s, status: a, isMobile: u });
}
function eF(e) {
    let { result: t, ...n } = e;
    switch (t.type) {
        case eM.rD.TEXT_CHANNEL:
            return (0, l.jsx)(eG, { ...n, channel: t.record });
        case eM.rD.VOICE_CHANNEL:
            return (0, l.jsx)(eO, { ...n, channel: t.record });
        case eM.rD.GUILD:
            return (0, l.jsx)(eU, { ...n, guild: t.record });
        case eM.rD.GROUP_DM:
            return (0, l.jsx)(ez, { ...n, channel: t.record });
        case eM.rD.USER:
            return (0, l.jsx)(eB, { ...n, user: t.record, comparator: t.comparator });
        case eM.rD.IN_APP_NAVIGATION:
            return (0, l.jsx)(ew.vw, { ...n, navigationRecord: t.record });
        default:
            return null;
    }
}
var eH = n(778712),
    eV = n(97808),
    e$ = n(476921);
function eK(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", {
        className: e$.wx,
        role: "presentation",
        children: (0, l.jsx)(_.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: t }),
    });
}
function eX(e) {
    let t,
        { result: n, ...r } = e,
        s = (function (e) {
            let t = (function (e) {
                    switch (e.type) {
                        case eM.rD.TEXT_CHANNEL:
                        case eM.rD.VOICE_CHANNEL:
                        case eM.rD.GROUP_DM:
                        case eM.rD.DM:
                            return e.record;
                        default:
                            return null;
                    }
                })(e),
                n = (0, i.bG)([Y.A], () => (null != t ? Y.A.getGuild(t.guild_id) : null), [t]),
                l = (0, i.bG)([ee.default], () => (t?.isDM() === !0 ? ee.default.getUser(t.getRecipientId()) : null), [
                    t,
                ]),
                r = (0, U.Ay)(t);
            if (null != t) {
                let e = r ?? "";
                if (t.isPrivate())
                    return {
                        visual: { type: "image", src: (0, O.Y)(t) },
                        titleIcon: null,
                        title: e,
                        subtitle: t.isGroupDM() ? el.intl.string(el.t["e5y+gm"]) : (l?.username ?? null),
                    };
                let i = (0, B.gU)(t, n),
                    s = (0, H.ai)(t.guild_id);
                return {
                    visual: null == n || s ? { type: "icon", Icon: i } : { type: "guild", guild: n },
                    titleIcon: i,
                    title: e,
                    subtitle: s ? el.intl.string(el.t.wMWyci) : (n?.name ?? null),
                };
            }
            switch (e.type) {
                case eM.rD.USER: {
                    let t = e.record;
                    return {
                        visual: { type: "image", src: t.getAvatarURL(void 0, (0, eH.FT)(eH._3.SIZE_32)) },
                        titleIcon: null,
                        title: t.globalName ?? t.username,
                        subtitle: t.username,
                    };
                }
                case eM.rD.GUILD: {
                    let t = e.record;
                    return { visual: { type: "guild", guild: t }, titleIcon: null, title: t.name, subtitle: null };
                }
                case eM.rD.IN_APP_NAVIGATION: {
                    let { label: t, Icon: n } = (0, ew.TT)(e.record);
                    return { visual: { type: "icon", Icon: n }, titleIcon: null, title: t, subtitle: null };
                }
                default:
                    return null;
            }
        })(n);
    if (null == s) return null;
    let { visual: a, titleIcon: u, title: o, subtitle: c } = s;
    if ("guild" === a.type) t = (0, l.jsx)(V.Ay, { tabIndex: -1, guild: a.guild, size: V.Ay.Sizes.SMALL, active: !0 });
    else if ("image" === a.type && null != a.src)
        t = (0, l.jsx)(eV.eu, { src: a.src, size: eH._3.SIZE_32, "aria-hidden": !0 });
    else {
        let e = "icon" === a.type ? a.Icon : null;
        t = (0, l.jsx)("div", {
            className: e$.aU,
            children: null != e ? (0, l.jsx)(e, { size: "sm", color: "currentColor" }) : null,
        });
    }
    return (0, l.jsx)(ew.Q7, {
        ...r,
        className: e$.Ke,
        children: (0, l.jsxs)("div", {
            className: e$.nM,
            children: [
                (0, l.jsx)("div", { className: e$.Tn, children: t }),
                (0, l.jsxs)("div", {
                    className: e$.Qq,
                    children: [
                        (0, l.jsxs)("div", {
                            className: e$.DD,
                            children: [
                                null != u && (0, l.jsx)(u, { size: "xs", color: "currentColor", className: e$.gr }),
                                (0, l.jsx)(_.E, {
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    lineClamp: 1,
                                    children: o,
                                }),
                            ],
                        }),
                        null != c &&
                            (0, l.jsx)(_.E, {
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
var eq = n(746080),
    eY = n(492652);
function eQ(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === eM.rD.HEADER ? -1 : n++ }));
}
function eW(e) {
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
            [q.A, Y.A, ek.A, W.A],
            () =>
                j.filter((e) => {
                    if ((0, eq.jq)(e)) return !1;
                    let t = q.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !W.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != Y.A.getGuild(t.getGuildId()) &&
                              ek.A.can(en.xBc.VIEW_CHANNEL, t))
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
                { section: "frequently_opened", title: el.intl.string(el.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: el.intl.string(el.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: el.intl.string(el.t["80lOZ1"]), channelIds: r },
            ];
        }, [M, E, v, I, C, N]),
        w = "" !== f.trim(),
        D = r.useMemo(
            () =>
                w
                    ? eQ("search", b.filter(eS))
                    : R.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eR.A)(e) ?? []);
                          return r.length > 0 ? eQ(t, [(0, eM.jF)(n), ...r]) : [];
                      }),
            [w, b, R],
        ),
        k = r.useMemo(() => D.map((e) => e.result), [D]),
        S = Math.min(m ?? (0, eM.Vv)(eM.vB.DOWN, -1, k), D.length - 1);
    function T(e) {
        (h(e), x(null), (0, o.$P)(e), a.current?.focus());
    }
    function P(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, eT.H)()
            ? ((u.current = null),
              (0, o.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, o.jD)();
    }
    return (0, l.jsxs)(eN.l, {
        className: eY.SW,
        "aria-label": el.intl.string(el.t.GR7NIF),
        returnRef: u,
        onMouseMove: () => y(!1),
        children: [
            (0, l.jsx)(ev.I, {
                ref: a,
                query: f,
                onChange: T,
                onClear: () => T(""),
                onKeyDown: (e) => {
                    (y(!0),
                        (0, eD.W)(e, {
                            query: f,
                            results: k,
                            selectedIndex: S,
                            onSearch: T,
                            onDismiss: o.jD,
                            onSelectIndex: x,
                            onPick: () => P(D[S]),
                        }));
                },
                placeholder: el.intl.string(el.t["++zIVN"]),
                "aria-label": el.intl.string(el.t["++zIVN"]),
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
                ? (0, l.jsx)(ej.Ip, {
                      id: n,
                      role: "listbox",
                      tabIndex: -1,
                      "aria-label": el.intl.string(el.t.KsjOJI),
                      className: eY.p_,
                      onMouseDown: (e) => e.preventDefault(),
                      children: D.map(function (e, t) {
                          let { result: r } = e,
                              i = `${e.section}-${r.type}-${r.record.id}`;
                          if (r.type === eM.rD.HEADER) return (0, l.jsx)(eK, { children: r.record.text }, i);
                          let a = {
                              id: `${n}-${t}`,
                              focused: t === S,
                              onClick: () => P(e),
                              onMouseEnter: () => {
                                  A || x(t);
                              },
                              onFocus: (e) => {
                                  A && e.scrollIntoView({ block: "nearest" });
                              },
                          };
                          return r.type === eM.rD.LINK
                              ? (0, l.jsx)(ew.N_, { link: r.record, ...a }, i)
                              : "quickswitcher" === s
                                ? (0, l.jsx)(eF, { result: r, ...a }, i)
                                : (0, l.jsx)(eX, { result: r, ...a }, i);
                      }),
                  })
                : (0, l.jsx)("div", {
                      className: eY.p$,
                      role: "status",
                      children: (0, l.jsx)(_.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          children: w
                              ? el.intl.formatToPlainString(el.t.AqkHKJ, { query: f.trim() })
                              : el.intl.string(el.t["6HQ6PJ"]),
                      }),
                  }),
        ],
    });
}
n(321073);
var eZ = n(333007),
    eJ = n(717421),
    e0 = n(775602);
function e1(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function e3(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function e5(e) {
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
var e6 = n(266553);
function e7() {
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
            let [, t] = (0, eJ.z)(() => ({ progress: 0, config: { duration: 150 } })),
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
                    t.size === n.length && n.every((e) => t.has(e)) && !e0.Ay.useReducedMotion)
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
                            ((t.style.transition = ""), e1(t, e));
                        }),
                        N.current.clear(),
                        e
                    );
                }, []),
                j = r.useCallback((e) => {
                    if (e0.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), e1(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), e1(e, n));
                            let t = setTimeout(() => {
                                (N.current.delete(e), (e.style.transition = ""), e3(e));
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
                        e.forEach((e, t) => e1(t, e)));
                }, [v]),
                R = r.useCallback(() => {
                    ((E.current = !1), v());
                    let e = new Map();
                    (i.current.forEach((t) => e.set(t, t.getBoundingClientRect().width)), i.current.forEach(e3), j(e));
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
                    let N = e0.Ay.useReducedMotion,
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
                                A = () => (0, et.Aq)(e, x);
                            (t ? (0, eZ.flushSync)(A) : A(),
                                i.current.forEach(e5),
                                null != s.current && e5(s.current),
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
                        e0.Ay.useReducedMotion ||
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
        P = n ? el.intl.formatToPlainString(el.t["I8l3Z+"], { count: m }) : void 0,
        _ = e.length > 1,
        L = [...e];
    return (
        R.forEach((e) => {
            let { tab: t, index: n } = e;
            return L.splice(Math.min(n, L.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: I,
            className: e6.$,
            role: "group",
            "aria-label": el.intl.string(el.t.es0PkU),
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                L.map((e) =>
                    (0, l.jsx)(
                        ed,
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
                    className: e6.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(s.Y, {
                            targetElementRef: E,
                            shouldShow: A,
                            onRequestClose: o.jD,
                            position: "bottom",
                            align: "left",
                            animation: s.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(eW, { returnFocusRef: b }),
                            children: () =>
                                (0, l.jsx)(u.A, {
                                    ref: b,
                                    icon: a.PlusLargeIcon,
                                    size: "xs",
                                    onClick: e7,
                                    disabled: null != P,
                                    selected: A,
                                    "aria-expanded": y ? A : void 0,
                                    "aria-haspopup": y ? "dialog" : void 0,
                                    tooltip: P ?? el.intl.string(el.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == P ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(eE, { targetElementRef: E, suppressed: A, onOpenNewTab: e7 }),
                    ],
                }),
            ],
        })
    );
}
