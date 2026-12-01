(n.r(t), n.d(t, { default: () => e5 }));
var r = n(477900),
    l = n(582128),
    i = n(855986),
    s = n(265872),
    a = n(663341),
    o = n(189252),
    u = n(793322),
    c = n(174768),
    d = n(309010),
    f = n(253400),
    h = n(300259),
    g = n(442325),
    p = n(716099),
    m = n(858760),
    x = n(503698),
    A = n.n(x),
    b = n(574381),
    y = n(646514),
    C = n(214947),
    I = n(34188),
    E = n(577473),
    N = n(403581),
    M = n(27232),
    R = n(183623),
    j = n(983851),
    w = n(264701),
    k = n(329921),
    v = n(866665),
    D = n(939249),
    S = n(365199),
    P = n(789645),
    T = n(366605),
    _ = n(834730),
    L = n(812993),
    O = n(442433),
    G = n(571694),
    B = n(47167),
    z = n(475889),
    U = n(713654),
    F = n(693879),
    H = n(5180),
    $ = n(682163),
    V = n(365571),
    K = n(616356),
    X = n(470710),
    q = n(734057),
    Y = n(71393),
    W = n(218461),
    J = n(994500),
    Q = n(741961),
    Z = n(543465),
    ee = n(287809),
    et = n(114129);
(n(753502), n(712960));
var en = n(652215),
    er = n(792996),
    el = n(133281);
let ei = {
    [en.BVt.FRIENDS]: C.FriendsIcon,
    [en.BVt.COLLECTIBLES_SHOP]: I.ShopIcon,
    [en.BVt.QUEST_HOME]: E.QuestsIcon,
    [en.BVt.APPLICATION_STORE]: N.NitroWheelIcon,
};
function es() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
let ea = new Map(),
    eo = new Set(),
    eu = !1;
function ec(e) {
    let { channel: t } = e,
        n = (0, z.H)(t);
    return null == n
        ? null
        : (0, r.jsx)("span", {
              className: el.XE,
              children: (0, r.jsx)(F.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let ed = l.memo(function (e) {
    let {
            tab: t,
            isActive: s,
            closable: a,
            isExiting: o,
            isConnectedVoiceChannel: u,
            registerTabNode: c,
            onDragStart: d,
            onDragMove: f,
            onDragEnd: p,
            onExited: m,
        } = e,
        [x, C] = l.useState(
            () => (eu || ((eu = !0), g.A.getTabs().forEach((e) => eo.add(e.id))), !eo.has(t.id) && !es()),
        );
    (l.useEffect(() => {
        eo.add(t.id);
    }, [t.id]),
        l.useEffect(() => {
            if (!x) return;
            let e = setTimeout(() => C(!1), 150);
            return () => clearTimeout(e);
        }, [x]));
    let I = (0, i.bG)([q.A], () => ("channel" === t.kind ? q.A.getChannel(t.channelId) : null), [t]),
        E = (0, i.bG)([Y.A], () => ("channel" === t.kind ? Y.A.getGuild(t.guildId) : null), [t]),
        N = (0, i.bG)([ee.default], () => (null != I && I.isDM() ? ee.default.getUser(I.getRecipientId()) : null), [I]),
        z = (0, B.Ay)(I),
        F = "channel" === t.kind ? t.channelId : null;
    l.useEffect(() => {
        null != F && null != z && ea.set(F, z);
    }, [F, z]);
    let en = "route" === t.kind ? t.routeLabel : (z ?? ea.get(t.channelId) ?? er.intl.string(er.t.zLZPmk)),
        ed = l.useCallback(() => {
            (0, et.ZD)(t.id, "tab_click");
        }, [t.id]),
        ef = l.useCallback(
            (e) => {
                0 !== e.button || ((0, b.cX)() && e.ctrlKey) || ed();
            },
            [ed],
        ),
        eh = l.useCallback(
            (e) => {
                0 === e.detail && ed();
            },
            [ed],
        ),
        eg = l.useCallback(
            (e) => {
                !o && a && (0, et.f5)(t.id, e);
            },
            [o, a, t.id],
        );
    l.useEffect(() => {
        if (!o) return;
        if (es()) return void m(t.id);
        let e = setTimeout(() => m(t.id), 150);
        return () => clearTimeout(e);
    }, [o, m, t.id]);
    let ep = l.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), eg("middle_click"));
            },
            [eg],
        ),
        em = l.useCallback(
            (e) => {
                (0, O.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) => (0, r.jsx)(e, { ...n, tab: t, onRequestClose: () => eg("context_menu") });
                });
            },
            [t, eg],
        ),
        [ex, eA] = l.useState(!1),
        eb = l.useCallback(
            (e, t) => {
                (eA(!0), d(e, t));
            },
            [d],
        ),
        ey = l.useCallback(() => {
            (eA(!1), p());
        }, [p]),
        {
            nodeRef: eC,
            handlePointerDown: eI,
            handlePointerMove: eE,
            handlePointerUp: eN,
            handleClickCapture: eM,
        } = (function (e) {
            let { itemId: t, onDragStart: n, onDragMove: r, onDragEnd: i } = e,
                s = l.useRef(null),
                a = l.useRef(null),
                o = l.useRef(!1),
                u = l.useCallback((e) => {
                    0 === e.button &&
                        ((o.current = !1),
                        (a.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, dragging: !1 }));
                }, []),
                c = l.useCallback(
                    (e) => {
                        let l = a.current;
                        if (null != l && l.pointerId === e.pointerId) {
                            if (!l.dragging) {
                                if (3 > Math.hypot(e.clientX - l.startX, e.clientY - l.startY)) return;
                                ((l.dragging = !0), s.current?.setPointerCapture(e.pointerId), n(t, e.clientX));
                            }
                            (e.preventDefault(), r(t, e.clientX));
                        }
                    },
                    [n, r, t],
                );
            return {
                nodeRef: s,
                handlePointerDown: u,
                handlePointerMove: c,
                handlePointerUp: l.useCallback(
                    (e) => {
                        let t = a.current;
                        null != t &&
                            t.pointerId === e.pointerId &&
                            ((a.current = null), t.dragging && ((o.current = !0), i()));
                    },
                    [i],
                ),
                handleClickCapture: l.useCallback((e) => {
                    o.current && ((o.current = !1), e.preventDefault(), e.stopPropagation());
                }, []),
            };
        })({ itemId: t.id, onDragStart: eb, onDragMove: f, onDragEnd: ey }),
        eR = l.useCallback(
            (e) => {
                ((eC.current = e), c(t.id, e));
            },
            [eC, c, t.id],
        ),
        {
            mentionCount: ej,
            isLowImportanceMention: ew,
            showUnreadDot: ek,
        } = (0, i.cf)(
            [W.Ay, Z.Ay],
            () => {
                if ("channel" !== t.kind || s)
                    return { mentionCount: 0, isLowImportanceMention: !1, showUnreadDot: !1 };
                let e = W.Ay.getMentionCount(t.channelId),
                    n = Z.Ay.isGuildOrCategoryOrChannelMuted(t.guildId, t.channelId);
                return {
                    mentionCount: e,
                    isLowImportanceMention: W.Ay.getIsMentionLowImportance(t.channelId),
                    showUnreadDot: 0 === e && !n && W.Ay.hasUnread(t.channelId),
                };
            },
            [t, s],
        ),
        ev =
            (0, i.bG)(
                [Q.A, ee.default, J.A],
                () => {
                    if ("channel" !== t.kind || s) return !1;
                    let e = ee.default.getCurrentUser()?.id;
                    for (let n in Q.A.getTypingUsers(t.channelId)) {
                        let t = ee.default.getUser(n);
                        if (null != t && t.id !== e && !J.A.isBlockedOrIgnored(t.id)) return !0;
                    }
                    return !1;
                },
                [t, s],
            ) && 0 === ej,
        eD = ek && !ev,
        eS = (0, i.bG)(
            [K.A],
            () => "channel" === t.kind && K.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eP = (0, i.bG)(
            [X.A],
            () => (u && "channel" === t.kind && X.A.isCallActive(t.channelId) ? X.A.getMessageId(t.channelId) : null),
            [u, t],
        ),
        eT = null;
    if ("route" === t.kind) {
        let e = ei[t.routePath];
        null != e && (eT = (0, r.jsx)(e, { size: "sm", color: "currentColor", className: el.NR }));
    } else if ((0, H.ai)(t.guildId))
        eT = (0, r.jsx)(M.StarIcon, { size: "sm", color: "currentColor", className: el.NR });
    else if (null != E) eT = (0, r.jsx)($.Ay, { guild: E, size: $.Ay.Sizes.SMOL, active: !0, className: el.$f });
    else if (null != I && (I.isDM() || I.isGroupDM())) {
        let e = null != N ? N.getAvatarURL(void 0, 18) : (0, G.Y)(I, 18);
        null != e && (eT = (0, r.jsx)("img", { className: el.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let e_ = null;
    u && null != I && I.isPrivate()
        ? (e_ = eS ? R.ScreenArrowIcon : j.VoiceNormalIcon)
        : "channel" === t.kind && null != E && null != I && (e_ = (0, U.gU)(I, null, { stream: eS }));
    let eL = null != E ? er.intl.formatToPlainString(er.t.gT4jAr, { channelName: en, guildName: E.name }) : en,
        eO = null;
    return (
        (a || t.pinned || ev || eD) &&
            (eO = (0, r.jsxs)(r.Fragment, {
                children: [
                    ev &&
                        (0, r.jsx)("span", {
                            className: el.RL,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(w.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    eD &&
                        (0, r.jsx)("span", {
                            className: el.o2,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(k.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, r.jsx)(v.m, {
                              position: "bottom",
                              text: er.intl.string(er.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, r.jsx)(D.D, {
                                  className: el.Pu,
                                  onClick: em,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": er.intl.formatToPlainString(er.t.vhrMct, { channelName: en }),
                                  "aria-haspopup": "menu",
                                  children: (0, r.jsx)(S.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : a &&
                          (0, r.jsx)(v.m, {
                              position: "bottom",
                              text: er.intl.string(er.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, r.jsx)(D.D, {
                                  className: el.Pu,
                                  onClick: () => eg("close_button"),
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": er.intl.formatToPlainString(er.t["A/PzIa"], { channelName: en }),
                                  children: (0, r.jsx)(P.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, r.jsxs)("div", {
            ref: eR,
            className: A()(el.Mf, {
                [el.yR]: s,
                [el.MY]: x,
                [el.nE]: o,
                [el.y7]: t.pinned,
                [el.Z5]: !s && (ej > 0 || ek),
                [el.zL]: null != eO,
            }),
            onPointerDown: eI,
            onPointerMove: eE,
            onPointerUp: eN,
            onPointerCancel: eN,
            onClickCapture: eM,
            onContextMenu: em,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, r.jsx)(v.m, {
                    position: "bottom",
                    text: eL,
                    delay: 500,
                    shouldShow: !ex && !o,
                    ariaHidden: null == E,
                    children: (0, r.jsx)(D.D, {
                        className: el.eg,
                        onPointerDown: ef,
                        onClick: eh,
                        onAuxClick: ep,
                        "aria-current": s ? "page" : void 0,
                        children: (0, r.jsxs)("span", {
                            className: el.XH,
                            children: [
                                t.pinned &&
                                    (0, r.jsx)(T.PinIcon, { size: "sm", color: "currentColor", className: el.Ne }),
                                (0, r.jsxs)("span", {
                                    className: el.ez,
                                    children: [
                                        !t.pinned && eT,
                                        (0, r.jsxs)("span", {
                                            className: el.Om,
                                            children: [
                                                null != e_ &&
                                                    (0, r.jsx)(e_, {
                                                        size: "xs",
                                                        color: "currentColor",
                                                        className: A()(el.j1, { [el.Av]: u }),
                                                    }),
                                                (0, r.jsx)(_.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: el.HA,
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
                (0, r.jsxs)("div", {
                    className: el.Pq,
                    children: [
                        ej > 0 &&
                            (0, r.jsx)("span", {
                                className: el.Xe,
                                "aria-hidden": !0,
                                children: (0, r.jsx)(L.hV, {
                                    count: ej,
                                    color: ew
                                        ? y.A.colors.BACKGROUND_MOD_STRONG.css
                                        : y.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        u && null != I && I.isGuildVocal() && 0 === ej && !ev && !ek && (0, r.jsx)(ec, { channel: I }),
                        null != eP &&
                            0 === ej &&
                            !ev &&
                            !ek &&
                            (0, r.jsx)(V.A, { callMessageId: eP, className: el.XE }),
                        eO,
                    ],
                }),
            ],
        })
    );
});
var ef = n(621466),
    eh = n(554146),
    eg = n(195118),
    ep = n(31188),
    em = n(916845),
    ex = n(890856),
    eA = n(805251),
    eb = n(534514),
    ey = n(263775),
    eC = n(49999),
    eI = n(394175);
function eE(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [s, a] = (0, ey.kn)([eh.M.CHANNEL_TABS_UPSELL_POPOVER]),
        o = l.useId(),
        u = s === eh.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = l.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, ef.vq)(e.target, Node) && n.contains(e.target) && a(eC.i.TAKE_ACTION);
        });
    if (
        (l.useEffect(() => {
            if (!u) return;
            let e = t.current?.ownerDocument ?? document;
            return (e.addEventListener("click", c, !0), () => e.removeEventListener("click", c, !0));
        }, [u, t]),
        !u)
    )
        return null;
    function d(e) {
        a(null == e || "user:explicit" === e || "user:escape" === e ? eC.i.USER_DISMISS : eC.i.AUTO_DISMISS);
    }
    return (0, r.jsx)(eg.x, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, r.jsxs)(ex.s, {
            className: eI.vk,
            "aria-label": er.intl.string(er.t.GR7NIF),
            "aria-describedby": o,
            onClick: function () {
                (a(eC.i.TAKE_ACTION), i());
            },
            children: [
                (0, r.jsx)(em.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, r.jsxs)("div", {
                    className: eI.Qs,
                    children: [
                        (0, r.jsx)("div", {
                            className: eI.qS,
                            children: (0, r.jsx)(eA.E, { type: "new", variant: "primary" }),
                        }),
                        (0, r.jsx)(eb.D, { variant: "heading-sm/semibold", children: er.intl.string(er.t.lJzCAB) }),
                        (0, r.jsx)(_.E, {
                            id: o,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: er.intl.string(er.t.wSX6N3),
                        }),
                    ],
                }),
                (0, r.jsx)(ep.F, {}),
            ],
        }),
    });
}
var eN = n(305866),
    eM = n(683438),
    eR = n(95362),
    ej = n(662090),
    ew = n(280157),
    ek = n(320264),
    ev = n(319593),
    eD = n(576705);
function eS(e) {
    switch (e.type) {
        case ej.rD.TEXT_CHANNEL:
        case ej.rD.VOICE_CHANNEL:
        case ej.rD.GROUP_DM:
        case ej.rD.DM:
        case ej.rD.USER:
        case ej.rD.GUILD:
            return !0;
        case ej.rD.IN_APP_NAVIGATION:
            return !u.Pc.has(e.record.type);
        case ej.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var eP = n(254838),
    eT = n(458294),
    e_ = n(290863),
    eL = n(607567);
function eO(e) {
    let { channel: t, ...n } = e,
        {
            unread: l,
            mentions: s,
            isMentionLowImportance: a,
            category: o,
        } = (0, i.cf)(
            [W.Ay, q.A],
            () => ({
                unread: W.Ay.hasUnread(t.id),
                mentions: W.Ay.getMentionCount(t.id),
                isMentionLowImportance: W.Ay.getIsMentionLowImportance(t.id),
                category: q.A.getChannel(t.parent_id),
            }),
            [t],
        );
    return (0, r.jsx)(ek.c3, {
        ...n,
        channel: t,
        unread: l,
        mentions: s,
        isMentionLowImportance: a,
        category: o,
        showGuildIcon: !0,
    });
}
function eG(e) {
    let { channel: t, ...n } = e,
        l = (0, i.bG)([eL.Ay], () => (null != t.guild_id ? eL.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t]);
    return (0, r.jsx)(ek.c3, { ...n, channel: t, voiceStates: l, showGuildIcon: !0 });
}
function eB(e) {
    let { guild: t, ...n } = e,
        l = (0, i.bG)([eT.default], () => eT.default.hasUnread(t.id), [t]);
    return (0, r.jsx)(ek.OS, { ...n, guild: t, unread: l, inlineLabel: er.intl.string(er.t["5qyruI"]) });
}
function ez(e) {
    let { channel: t, ...n } = e,
        { mentions: l, status: s } = (0, i.cf)(
            [W.Ay, e_.A],
            () => {
                let e = e_.A.getState().statuses;
                return {
                    mentions: W.Ay.getMentionCount(t.id),
                    status: t.recipients?.some((t) => e[t] === en.clD.ONLINE) ? en.clD.ONLINE : null,
                };
            },
            [t],
        );
    return (0, r.jsx)(ek.nG, { ...n, channel: t, mentions: l, status: s });
}
function eU(e) {
    let { user: t, comparator: n, ...l } = e,
        {
            mentions: s,
            status: a,
            isMobile: o,
        } = (0, i.cf)(
            [q.A, W.Ay, e_.A],
            () => {
                let e = q.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? W.Ay.getMentionCount(e) : 0,
                    status: e_.A.getStatus(t.id),
                    isMobile: e_.A.isMobileOnline(t.id),
                };
            },
            [t],
        );
    return (0, r.jsx)(ek.KJ, { ...l, user: t, comparator: n, mentions: s, status: a, isMobile: o });
}
function eF(e) {
    let { result: t, ...n } = e;
    switch (t.type) {
        case ej.rD.TEXT_CHANNEL:
            return (0, r.jsx)(eO, { ...n, channel: t.record });
        case ej.rD.VOICE_CHANNEL:
            return (0, r.jsx)(eG, { ...n, channel: t.record });
        case ej.rD.GUILD:
            return (0, r.jsx)(eB, { ...n, guild: t.record });
        case ej.rD.GROUP_DM:
            return (0, r.jsx)(ez, { ...n, channel: t.record });
        case ej.rD.USER:
            return (0, r.jsx)(eU, { ...n, user: t.record, comparator: t.comparator });
        case ej.rD.IN_APP_NAVIGATION:
            return (0, r.jsx)(ek.vw, { ...n, navigationRecord: t.record });
        default:
            return null;
    }
}
var eH = n(746080),
    e$ = n(492652);
function eV(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === ej.rD.HEADER ? -1 : n++ }));
}
function eK(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", {
        className: e$.wx,
        role: "presentation",
        children: (0, r.jsx)(_.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: t }),
    });
}
function eX(e) {
    let { returnFocusRef: t } = e,
        n = l.useId(),
        s = l.useRef(null),
        a = l.useRef(null);
    l.useLayoutEffect(() => {
        a.current = t.current;
    }, [t]);
    let [o, f] = l.useState(""),
        [h, p] = l.useState(null),
        [m, x] = l.useState(!0),
        A = (0, i.bG)([c.A], () => c.A.getProps().results),
        b = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        y = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().map((e) => {
                let { channelId: t } = e;
                return t;
            }),
        ),
        C = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        I = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        E = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        N = l.useMemo(() => [...new Set([...b, ...y, ...I])], [b, y, I]),
        M = (0, i.yK)(
            [q.A, Y.A, eD.A, J.A],
            () =>
                N.filter((e) => {
                    if ((0, eH.jq)(e)) return !1;
                    let t = q.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !J.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != Y.A.getGuild(t.getGuildId()) &&
                              eD.A.can(en.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [N],
        ),
        R = l.useMemo(() => {
            let e = new Set(M);
            for (let t of C) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != E && e.delete(E);
            let n = t(b),
                r = t(y),
                l = 0 === n.length || 0 === r.length ? t(I) : [];
            return [
                { section: "frequently_opened", title: er.intl.string(er.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: er.intl.string(er.t["94yiQK"]), channelIds: r },
                { section: "previous_channels", title: er.intl.string(er.t["80lOZ1"]), channelIds: l },
            ];
        }, [M, C, E, b, y, I]),
        j = "" !== o.trim(),
        w = l.useMemo(
            () =>
                j
                    ? eV("search", A.filter(eS))
                    : R.flatMap((e) => {
                          let { section: t, title: n, channelIds: r } = e,
                              l = r.flatMap((e) => (0, ew.A)(e) ?? []);
                          return l.length > 0 ? eV(t, [(0, ej.jF)(n), ...l]) : [];
                      }),
            [j, A, R],
        ),
        k = l.useMemo(() => w.map((e) => e.result), [w]),
        v = Math.min(h ?? (0, ej.Vv)(ej.vB.DOWN, -1, k), w.length - 1);
    function D(e) {
        (f(e), p(null), (0, u.$P)(e), s.current?.focus());
    }
    function S(e) {
        let { result: t, section: n, sectionIndex: r } = e;
        (0, eP.H)()
            ? ((a.current = null),
              (0, u.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: r } }))
            : (0, u.jD)();
    }
    return (0, r.jsxs)(eN.l, {
        className: e$.SW,
        "aria-label": er.intl.string(er.t.GR7NIF),
        returnRef: a,
        onMouseMove: () => x(!1),
        children: [
            (0, r.jsx)(eM.I, {
                ref: s,
                query: o,
                onChange: D,
                onClear: () => D(""),
                onKeyDown: (e) => {
                    (x(!0),
                        (0, ev.W)(e, {
                            query: o,
                            results: k,
                            selectedIndex: v,
                            onSearch: D,
                            onDismiss: u.jD,
                            onSelectIndex: p,
                            onPick: () => S(w[v]),
                        }));
                },
                placeholder: er.intl.string(er.t["++zIVN"]),
                "aria-label": er.intl.string(er.t["++zIVN"]),
                autoComplete: "off",
                autoFocus: !0,
                inputProps: {
                    role: "combobox",
                    "aria-controls": n,
                    "aria-expanded": w.length > 0,
                    "aria-activedescendant": null != w[v] ? `${n}-${v}` : void 0,
                    "aria-autocomplete": "list",
                    spellCheck: !1,
                },
            }),
            w.length > 0
                ? (0, r.jsx)(eR.Ip, {
                      id: n,
                      role: "listbox",
                      tabIndex: -1,
                      "aria-label": er.intl.string(er.t.KsjOJI),
                      className: e$.p_,
                      onMouseDown: (e) => e.preventDefault(),
                      children: w.map(function (e, t) {
                          let { result: l } = e,
                              i = `${e.section}-${l.type}-${l.record.id}`;
                          if (l.type === ej.rD.HEADER) return (0, r.jsx)(eK, { children: l.record.text }, i);
                          let s = {
                              id: `${n}-${t}`,
                              focused: t === v,
                              onClick: () => S(e),
                              onMouseEnter: () => {
                                  m || p(t);
                              },
                              onFocus: (e) => {
                                  m && e.scrollIntoView({ block: "nearest" });
                              },
                          };
                          return l.type === ej.rD.LINK
                              ? (0, r.jsx)(ek.N_, { link: l.record, ...s }, i)
                              : (0, r.jsx)(eF, { result: l, ...s }, i);
                      }),
                  })
                : (0, r.jsx)("div", {
                      className: e$.p$,
                      role: "status",
                      children: (0, r.jsx)(_.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          children: j
                              ? er.intl.formatToPlainString(er.t.AqkHKJ, { query: o.trim() })
                              : er.intl.string(er.t["6HQ6PJ"]),
                      }),
                  }),
        ],
    });
}
n(321073);
var eq = n(333007),
    eY = n(717421),
    eW = n(775602);
function eJ(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function eQ(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function eZ(e) {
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
var e0 = n(266553);
function e1() {
    (0, p.k)("new_tab_button");
}
function e5() {
    let {
            tabs: e,
            activeTabId: t,
            isAtMaxTabs: n,
            maxTabs: p,
        } = (0, i.cf)([g.A], () => ({
            tabs: g.A.getTabs(),
            activeTabId: g.A.getActiveTabId(),
            isAtMaxTabs: g.A.isAtMaxTabs(),
            maxTabs: g.A.getMaxTabs(),
        })),
        x = (0, i.bG)([d.Ay], () => d.Ay.getVoiceChannelId()),
        A = (0, i.bG)([c.A], () => c.A.isTabPicker()),
        b = "popout" === m.Ay.useConfig({ location: "ChannelTabBar" }).newTabExperience,
        y = l.useRef(null),
        {
            stripRef: C,
            registerTabNode: I,
            newTabButtonRef: E,
            handleDragStart: N,
            handleDragMove: M,
            handleDragEnd: R,
            handleCloseStart: j,
        } = (function (e) {
            let [, t] = (0, eY.z)(() => ({ progress: 0, config: { duration: 150 } })),
                n = l.useRef(null);
            l.useEffect(() => () => n.current?.(!1), []);
            let r = l.useRef(null),
                i = l.useRef(new Map()),
                s = l.useRef(null),
                a = l.useRef(null),
                o = l.useRef(0),
                u = l.useRef(0),
                c = l.useRef([]),
                d = l.useRef(0),
                f = l.useRef(0),
                h = l.useRef(0),
                p = l.useRef(0),
                m = l.useRef(0),
                x = l.useRef(0),
                A = l.useRef(0),
                b = l.useCallback((e, t) => {
                    null != t ? i.current.set(e, t) : i.current.delete(e);
                }, []),
                y = l.useRef(new Map()),
                C = e.map((e) => e.id).join(",");
            l.useLayoutEffect(() => {
                if (null != a.current) return;
                let e = i.current,
                    t = y.current;
                e.forEach((e) => {
                    ((e.style.transition = ""), (e.style.transform = ""));
                });
                let n = "" === C ? [] : C.split(","),
                    r = new Map();
                if (
                    (e.forEach((e, t) => {
                        n.includes(t) && r.set(t, e.getBoundingClientRect().left);
                    }),
                    t.size === n.length && n.every((e) => t.has(e)) && !eW.Ay.useReducedMotion)
                ) {
                    let n = [];
                    if (
                        (e.forEach((e, l) => {
                            let i = t.get(l),
                                s = r.get(l);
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
                y.current = r;
            }, [C]);
            let I = l.useRef(!1),
                E = l.useRef(!1),
                N = l.useRef(new Map()),
                M = l.useCallback(() => {
                    let e = new Map();
                    return (
                        N.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), eJ(t, e));
                        }),
                        N.current.clear(),
                        e
                    );
                }, []),
                R = l.useCallback((e) => {
                    if (eW.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let r = n.getBoundingClientRect().width;
                            Math.abs(r - e) > 0.5 && t.push({ node: n, from: e, to: r });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), eJ(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), eJ(e, n));
                            let t = setTimeout(() => {
                                (N.current.delete(e), (e.style.transition = ""), eQ(e));
                            }, 150);
                            N.current.set(e, t);
                        }
                    }
                }, []);
            l.useEffect(() => {
                let e = N.current;
                return () => e.forEach((e) => clearTimeout(e));
            }, []);
            let j = l.useRef(null),
                w = l.useCallback(() => {
                    ((E.current = !1), j.current?.abort(), (j.current = null), M());
                    let e = new Map();
                    (i.current.forEach((t) => e.set(t, t.getBoundingClientRect().width)), i.current.forEach(eQ), R(e));
                }, [M, R]),
                k = l.useCallback(
                    (e) => {
                        let t = r.current;
                        if (null == t) return;
                        let n = t.getBoundingClientRect(),
                            l =
                                e.clientX >= n.left - 32 &&
                                e.clientX <= n.right + 32 &&
                                e.clientY >= n.top - 32 &&
                                e.clientY <= n.bottom + 32;
                        l !== I.current && ((I.current = l), l || w());
                    },
                    [w],
                ),
                v = l.useCallback(() => {
                    ((E.current = !0),
                        null == j.current &&
                            ((j.current = new AbortController()),
                            window.addEventListener("mousemove", k, { signal: j.current.signal })),
                        M());
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => eJ(t, e)));
                }, [M, k]);
            l.useEffect(() => () => j.current?.abort(), []);
            let D = l.useCallback(() => {
                    let e = r.current,
                        t = null != e && e.matches(":hover");
                    ((I.current = t), t && v());
                }, [v]),
                S = l.useRef(e);
            l.useLayoutEffect(() => {
                S.current = e;
            }, [e]);
            let P = l.useCallback((e, t) => {
                    let n = S.current,
                        l = r.current,
                        g = i.current.get(e);
                    if (null == l || null == g) return;
                    let b = l.getBoundingClientRect(),
                        y = parseFloat(getComputedStyle(l).columnGap);
                    h.current = Number.isFinite(y) ? y : 0;
                    let C = [];
                    n.forEach((e) => {
                        let t = i.current.get(e.id);
                        null != t && C.push({ id: e.id, node: t });
                    });
                    let I = new Map();
                    C.forEach((e) => {
                        let { node: t } = e;
                        return I.set(t, t.getBoundingClientRect());
                    });
                    let E = s.current;
                    (null != E && I.set(E, E.getBoundingClientRect()),
                        I.forEach((e, t) => {
                            ((t.style.position = "absolute"),
                                (t.style.boxSizing = "border-box"),
                                (t.style.left = `${e.left - b.left}px`),
                                (t.style.top = `${e.top - b.top}px`),
                                (t.style.width = `${e.width}px`),
                                (t.style.height = `${e.height}px`),
                                (t.style.margin = "0"));
                        }));
                    let N = eW.Ay.useReducedMotion,
                        M = [],
                        R = 1 / 0,
                        j = n.find((t) => t.id === e)?.pinned === !0,
                        w = 1 / 0,
                        k = -1 / 0;
                    (C.forEach((t) => {
                        let { id: r, node: l } = t,
                            i = I.get(l);
                        if (null == i) return;
                        let s = i.left - b.left;
                        if (
                            ((R = Math.min(R, s)),
                            n.find((e) => e.id === r)?.pinned === j &&
                                ((w = Math.min(w, s)), (k = Math.max(k, s + i.width))),
                            r === e)
                        ) {
                            f.current = i.width;
                            return;
                        }
                        (N || (l.style.transition = "left 150ms ease-out"),
                            M.push({ node: l, size: i.width, center: s + i.width / 2 }));
                    }),
                        (c.current = M),
                        (d.current = Number.isFinite(R) ? R : 0),
                        (o.current = t));
                    let v = parseFloat(g.style.left);
                    u.current = v;
                    let D = Number.isFinite(w) ? w : v,
                        P = Number.isFinite(k) ? k : v + f.current;
                    ((p.current = Math.min(D, v)),
                        (m.current = Math.max(P - f.current, v)),
                        (x.current = n.findIndex((t) => t.id === e)),
                        (A.current = v),
                        (a.current = e),
                        (g.style.zIndex = "1"),
                        (g.style.boxShadow = "var(--shadow-high)"));
                }, []),
                T = l.useCallback((e, t) => {
                    if (a.current !== e) return;
                    let n = i.current.get(e);
                    if (null == n) return;
                    let r = Math.min(Math.max(u.current + t - o.current, p.current), m.current);
                    n.style.left = `${r}px`;
                    let l = c.current,
                        s = f.current,
                        g = r + s,
                        b = u.current + s / 2,
                        y = 0;
                    for (let e of l) {
                        let t = e.center > b ? g : r;
                        e.center < t && y++;
                    }
                    let C = h.current,
                        I = d.current,
                        E = I;
                    (l.forEach((e, t) => {
                        (t === y && ((E = I), (I += s + C)), (e.node.style.left = `${I}px`), (I += e.size + C));
                    }),
                        y >= l.length && (E = I),
                        (x.current = y),
                        (A.current = E));
                }, []),
                _ = l.useCallback(async () => {
                    let e = a.current;
                    if (null == e) return;
                    let r = i.current.get(e),
                        l = null != r ? parseFloat(r.style.left) : 0 / 0,
                        o = A.current,
                        u = S.current.filter((t) => t.id !== e).map((e) => e.id),
                        d = u.slice(x.current),
                        f = u.slice(0, x.current).reverse(),
                        h = !1,
                        p = function () {
                            let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                            if (h) return;
                            ((h = !0), (n.current = null));
                            let r = g.A.getTabs(),
                                l = r.find((t) => t.id === e),
                                o = r.filter((t) => t.id !== e),
                                u = (e) => o.some((t) => t.id === e && t.pinned === l?.pinned),
                                p = d.find(u),
                                m = f.find(u),
                                x =
                                    null != p
                                        ? o.findIndex((e) => e.id === p)
                                        : null != m
                                          ? o.findIndex((e) => e.id === m) + 1
                                          : o.length,
                                A = () => (0, et.Aq)(e, x);
                            (t ? (0, eq.flushSync)(A) : A(),
                                i.current.forEach(eZ),
                                null != s.current && eZ(s.current),
                                (a.current = null),
                                (c.current = []));
                            let b = new Map();
                            (i.current.forEach((e, t) => {
                                S.current.some((e) => e.id === t) && b.set(t, e.getBoundingClientRect().left);
                            }),
                                (y.current = b));
                        };
                    (null == r ||
                        !Number.isFinite(l) ||
                        eW.Ay.useReducedMotion ||
                        ((n.current = p),
                        await t({
                            from: { progress: 0 },
                            to: { progress: 1 },
                            reset: !0,
                            onChange: (e) => {
                                let { progress: t } = e;
                                h || (r.style.left = `${l + (o - l) * t}px`);
                            },
                        })),
                        p());
                }, [t]);
            return {
                stripRef: r,
                registerTabNode: b,
                newTabButtonRef: s,
                handleDragStart: P,
                handleDragMove: T,
                handleDragEnd: _,
                handleCloseStart: D,
            };
        })(e),
        [w, k] = l.useState(() => new Map()),
        [v, D] = l.useState(e);
    if (v !== e) {
        let t = v.filter((t) => !e.some((e) => e.id === t.id));
        (t.length > 0 &&
            k((e) => {
                let n = new Map(e);
                return (t.forEach((e) => n.set(e.id, { tab: e, index: v.indexOf(e) })), n);
            }),
            D(e));
    }
    let S = l.useRef(0);
    l.useLayoutEffect(() => {
        (w.size > S.current && j(), (S.current = w.size));
    }, [w, j]);
    let P = l.useCallback((e) => {
            k((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        T = n ? er.intl.formatToPlainString(er.t["I8l3Z+"], { count: p }) : void 0,
        _ = e.length > 1,
        L = [...e];
    return (
        w.forEach((e) => {
            let { tab: t, index: n } = e;
            return L.splice(Math.min(n, L.length), 0, t);
        }),
        (0, r.jsxs)("div", {
            ref: C,
            className: e0.$,
            role: "group",
            "aria-label": er.intl.string(er.t.es0PkU),
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                L.map((e) =>
                    (0, r.jsx)(
                        ed,
                        {
                            tab: e,
                            isActive: e.id === t,
                            closable: _,
                            isExiting: w.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === x,
                            registerTabNode: I,
                            onDragStart: N,
                            onDragMove: M,
                            onDragEnd: R,
                            onExited: P,
                        },
                        e.id,
                    ),
                ),
                (0, r.jsxs)("div", {
                    ref: E,
                    className: e0.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, r.jsx)(s.Y, {
                            targetElementRef: E,
                            shouldShow: A,
                            onRequestClose: u.jD,
                            position: "bottom",
                            align: "left",
                            animation: s.Y.Animation.FADE,
                            renderPopout: () => (0, r.jsx)(eX, { returnFocusRef: y }),
                            children: () =>
                                (0, r.jsx)(o.A, {
                                    ref: y,
                                    icon: a.PlusLargeIcon,
                                    size: "xs",
                                    onClick: e1,
                                    disabled: null != T,
                                    selected: A,
                                    "aria-expanded": b ? A : void 0,
                                    "aria-haspopup": b ? "dialog" : void 0,
                                    tooltip: T ?? er.intl.string(er.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == T ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, r.jsx)(eE, { targetElementRef: E, suppressed: A, onOpenNewTab: e1 }),
                    ],
                }),
            ],
        })
    );
}
