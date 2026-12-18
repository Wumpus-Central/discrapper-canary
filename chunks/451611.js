(n.r(t), n.d(t, { default: () => tr }));
var l = n(477900),
    r = n(582128),
    i = n(855986),
    a = n(265872),
    s = n(663341),
    o = n(189252),
    u = n(793322),
    c = n(174768),
    d = n(309010),
    f = n(253400),
    h = n(170971),
    g = n(442325),
    m = n(716099),
    p = n(858760),
    b = n(503698),
    I = n.n(b),
    x = n(574381),
    y = n(646514),
    C = n(214947),
    A = n(34188),
    E = n(577473),
    v = n(403581),
    R = n(836480),
    M = n(849516),
    N = n(768622),
    k = n(657044),
    w = n(177953),
    S = n(152367),
    j = n(782603),
    T = n(855473),
    D = n(740426),
    P = n(104510),
    L = n(687966),
    _ = n(581925),
    O = n(332837),
    G = n(111159),
    V = n(27232),
    B = n(183623),
    z = n(983851),
    U = n(98051),
    F = n(329921),
    $ = n(866665),
    H = n(939249),
    q = n(365199),
    K = n(789645),
    X = n(366605),
    Y = n(834730),
    W = n(812993),
    J = n(442433),
    Z = n(775602),
    Q = n(963027),
    ee = n(571694),
    et = n(47167),
    en = n(475889),
    el = n(713654),
    er = n(693879),
    ei = n(575926),
    ea = n(5180),
    es = n(682163),
    eo = n(514179),
    eu = n(365571),
    ec = n(616356),
    ed = n(470710),
    ef = n(734057),
    eh = n(71393),
    eg = n(217366),
    em = n(994500),
    ep = n(741961),
    eb = n(543465),
    eI = n(287809),
    ex = n(562153),
    ey = n(20517),
    eC = n(114129),
    eA = n(284266);
(n(753502), n(712960));
var eE = n(746080),
    ev = n(146587),
    eR = n(133281);
let eM = {
    friends: C.FriendsIcon,
    collectibles_shop: A.ShopIcon,
    quests: E.QuestsIcon,
    nitro: v.NitroWheelIcon,
    discover: R.CompassIcon,
    message_requests: M.EnvelopeIcon,
    icymi: N.FlashIcon,
    library: k.InventoryIcon,
    family_center: w.GroupIcon,
    my_projects: S.MagicWandIcon,
    notifications: j.BellIcon,
    [eE.VV.CONJURE]: S.MagicWandIcon,
    [eE.VV.CONJURE_PROJECT]: S.MagicWandIcon,
    [eE.VV.GAME_SHOP]: A.ShopIcon,
    [eE.VV.GUILD_SHOP]: ei.A,
    [eE.VV.ROLE_SUBSCRIPTIONS]: eo.A,
    [eE.VV.MEMBER_APPLICATIONS]: w.GroupIcon,
    [eE.VV.MEMBER_SAFETY]: w.GroupIcon,
    [eE.VV.GUILD_HOME]: T.SignPostIcon,
    [eE.VV.CHANNEL_BROWSER]: D.ChannelListMagnifyingGlassIcon,
    [eE.VV.CUSTOMIZE_COMMUNITY]: D.ChannelListMagnifyingGlassIcon,
    [eE.VV.GUILD_BOOSTS]: P.BoostGemIcon,
    [eE.VV.GAME_SERVERS]: L.GameControllerIcon,
    [eE.VV.GUILD_OFFICIAL_MESSAGES]: _.StampIcon,
    [eE.VV.GUILD_SPACE]: O.HomeIcon,
};
function eN(e) {
    e?.querySelector(`.${CSS.escape(eR.eg)}[aria-current="page"]`)?.focus();
}
let ek = new Map(),
    ew = new Set(),
    eS = !1;
function ej(e) {
    let { channel: t } = e,
        n = (0, en.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: eR.XE,
              children: (0, l.jsx)(er.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let eT = r.memo(function (e) {
    let {
            tab: t,
            isActive: a,
            isOnlyTab: s,
            isExiting: o,
            isConnectedVoiceChannel: u,
            registerTabNode: c,
            onDragStart: d,
            onDragMove: f,
            onDragEnd: m,
            onExited: p,
        } = e,
        b = (0, i.bG)([Z.Ay], () => Z.Ay.useReducedMotion),
        [C, A] = r.useState(() => (eS || ((eS = !0), g.A.getTabs().forEach((e) => ew.add(e.id))), !ew.has(t.id) && !b));
    (r.useEffect(() => {
        ew.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!C) return;
            let e = setTimeout(() => A(!1), 150);
            return () => clearTimeout(e);
        }, [C]));
    let E = (0, i.bG)([ef.A], () => ("channel" === t.kind ? ef.A.getChannel(t.channelId) : null), [t]),
        v = "route" === t.kind ? t.routePath : null,
        R = r.useMemo(() => (null != v ? (0, ey.aZ)(v) : null), [v]),
        M = "channel" === t.kind ? t.guildId : (R?.guildId ?? null),
        N = (0, i.bG)([eh.A], () => eh.A.getGuild(M), [M]),
        k = null != R ? eM[R.page] : void 0,
        w = (0, i.bG)([eI.default], () => (null != E && E.isDM() ? eI.default.getUser(E.getRecipientId()) : null), [E]),
        S = (0, eA.we)(t),
        j = (0, et.Ay)(E),
        T = (0, ex.tx)(null, E?.id, w),
        D = null != w ? T : j,
        P = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != P && null != D && ek.set(P, D);
    }, [P, D]);
    let L = S?.label ?? ("route" === t.kind ? t.routeLabel : (D ?? ek.get(t.channelId) ?? ev.intl.string(ev.t.zLZPmk))),
        _ = r.useCallback(() => {
            (0, eC.ZD)(t.id, "tab_click");
        }, [t.id]),
        O = r.useCallback(
            (e) => {
                0 !== e.button || ((0, x.cX)() && e.ctrlKey) || _();
            },
            [_],
        ),
        en = r.useCallback(
            (e) => {
                0 === e.detail && _();
            },
            [_],
        ),
        er = r.useCallback(
            (e) => {
                o || s || (0, eC.f5)(t.id, e);
            },
            [o, s, t.id],
        );
    r.useEffect(() => {
        if (!o) return;
        if (b) return void p(t.id);
        let e = setTimeout(() => p(t.id), 150);
        return () => clearTimeout(e);
    }, [o, b, p, t.id]);
    let ei = r.useCallback((e) => {
            1 === e.button && e.preventDefault();
        }, []),
        eo = r.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), er("middle_click"));
            },
            [er],
        ),
        [eE, eT] = r.useState(!1),
        eD = r.useCallback(
            (e, t) => {
                (eT(!0), d(e, t));
            },
            [d],
        ),
        eP = r.useCallback(
            (e) => {
                (eT(!1), m(t.id, e));
            },
            [m, t.id],
        ),
        { nodeRef: eL, handlePointerDown: e_ } = (function (e) {
            let { itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i } = e,
                a = r.useRef(null),
                s = r.useRef(null),
                o = r.useRef({ itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i });
            r.useLayoutEffect(() => {
                o.current = { itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i };
            });
            let u = r.useCallback((e) => {
                    let t = s.current;
                    null != t && ((s.current = null), t.listeners.abort(), t.dragging && o.current.onDragEnd(e));
                }, []),
                c = r.useCallback(
                    (e) => {
                        let t = s.current;
                        if (null == t || t.pointerId !== e.pointerId) return;
                        if ((1 & e.buttons) == 0) return void u(0 !== e.buttons);
                        let { itemId: n, onDragStart: l, onDragMove: r } = o.current;
                        if (!t.dragging) {
                            if (3 > Math.hypot(e.clientX - t.startX, e.clientY - t.startY)) return;
                            ((t.dragging = !0), a.current?.setPointerCapture(e.pointerId), l(n, t.startX));
                        }
                        (e.preventDefault(), r(n, e.clientX));
                    },
                    [u],
                ),
                d = r.useCallback(
                    (e) => {
                        s.current?.pointerId === e.pointerId && u(0 === e.button);
                    },
                    [u],
                ),
                f = r.useCallback(
                    (e) => {
                        s.current?.pointerId === e.pointerId && u(!1);
                    },
                    [u],
                ),
                h = r.useCallback(() => u(!1), [u]),
                g = r.useCallback(
                    (e) => {
                        if (0 !== e.button) return;
                        u(!1);
                        let t = new AbortController(),
                            { signal: n } = t;
                        (window.addEventListener("pointermove", c, { signal: n }),
                            window.addEventListener("pointerup", d, { signal: n }),
                            window.addEventListener("pointercancel", f, { signal: n }),
                            window.addEventListener("lostpointercapture", f, { signal: n }),
                            window.addEventListener("blur", h, { signal: n }),
                            (s.current = {
                                pointerId: e.pointerId,
                                startX: e.clientX,
                                startY: e.clientY,
                                dragging: !1,
                                listeners: t,
                            }));
                    },
                    [u, c, d, f, h],
                );
            return (r.useEffect(() => h, [h]), { nodeRef: a, handlePointerDown: g });
        })({ itemId: t.id, onDragStart: eD, onDragMove: f, onDragEnd: eP }),
        eO = r.useCallback(
            (e) => {
                ((eL.current = e), c(t.id, e));
            },
            [eL, c, t.id],
        ),
        eG = r.useCallback(
            (e) => {
                (0, J.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) =>
                        (0, l.jsx)(e, {
                            ...n,
                            tab: t,
                            isOnlyTab: s,
                            onRequestClose: () => {
                                let e = eL.current?.parentElement;
                                (er("context_menu"),
                                    requestAnimationFrame(() => {
                                        let t = document.activeElement;
                                        (null == t || t === document.body || e?.contains(t) === !0) && eN(e);
                                    }));
                            },
                        });
                });
            },
            [t, s, er, eL],
        ),
        eV = r.useRef(!1);
    r.useLayoutEffect(() => {
        let e = eL.current;
        o &&
            null != e &&
            (e.contains(document.activeElement) || (eV.current && document.activeElement === document.body)) &&
            eN(e.parentElement);
    }, [o, eL]);
    let {
            mentionCount: eB,
            isLowImportanceMention: ez,
            showUnreadDot: eU,
        } = (0, i.cf)(
            [eg.Ay, eb.Ay],
            () => {
                if ("channel" !== t.kind || a)
                    return { mentionCount: 0, isLowImportanceMention: !1, showUnreadDot: !1 };
                let e = eg.Ay.getMentionCount(t.channelId),
                    n = eb.Ay.isGuildOrCategoryOrChannelMuted(t.guildId, t.channelId);
                return {
                    mentionCount: e,
                    isLowImportanceMention: eg.Ay.getIsMentionLowImportance(t.channelId),
                    showUnreadDot: 0 === e && !n && eg.Ay.hasUnread(t.channelId),
                };
            },
            [t, a],
        ),
        eF =
            (0, i.bG)(
                [ep.A, eI.default, em.A],
                () => {
                    if ("channel" !== t.kind || a) return !1;
                    let e = eI.default.getCurrentUser()?.id;
                    for (let n in ep.A.getTypingUsers(t.channelId)) {
                        let t = eI.default.getUser(n);
                        if (null != t && t.id !== e && !em.A.isBlockedOrIgnored(t.id)) return !0;
                    }
                    return !1;
                },
                [t, a],
            ) && 0 === eB,
        e$ = eU && !eF,
        eH = (0, i.bG)(
            [ec.A],
            () => "channel" === t.kind && ec.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eq = (0, i.bG)(
            [ed.A],
            () => (u && "channel" === t.kind && ed.A.isCallActive(t.channelId) ? ed.A.getMessageId(t.channelId) : null),
            [u, t],
        ),
        eK = null;
    if (S?.LocationIcon != null) {
        let e = S.LocationIcon;
        eK = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: eR.NR });
    } else if ("route" === t.kind && null == N) {
        let e = k ?? G.ClydeIcon;
        eK = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: eR.NR });
    } else if ("channel" === t.kind && (0, ea.ai)(t.guildId))
        eK = (0, l.jsx)(V.StarIcon, { size: "sm", color: "currentColor", className: eR.NR });
    else if (null != N)
        eK = (0, l.jsx)(es.Ay, {
            guild: N,
            size: es.Ay.Sizes.SMOL,
            active: !0,
            className: I()(eR.$f, { [eR.Hj]: null == N.icon }),
        });
    else if (null != E && (E.isDM() || E.isGroupDM())) {
        let e = null != w ? w.getAvatarURL(void 0, 18) : (0, ee.Y)(E, 18);
        null != e && (eK = (0, l.jsx)("img", { className: eR.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let eX = null;
    u && null != E && E.isPrivate()
        ? (eX = eH ? B.ScreenArrowIcon : z.VoiceNormalIcon)
        : "channel" === t.kind && null != N && null != E
          ? (eX = (0, el.gU)(E, null, { stream: eH }))
          : "route" === t.kind && null != N && (eX = k ?? null);
    let eY = null;
    S?.contentIcon !== void 0
        ? null != S.contentIcon &&
          (eY = (0, l.jsx)("span", { className: eR.j1, "aria-hidden": !0, children: S.contentIcon }))
        : null != eX &&
          (eY = (0, l.jsx)(eX, { size: "xs", color: "currentColor", className: I()(eR.j1, { [eR.Av]: u }) }));
    let eW = [
            null != E
                ? (0, Q.Ay)({
                      channel: E,
                      channelName: S?.label ?? (null != w ? T : void 0),
                      unread: eU,
                      mentionCount: eB,
                      isOngoingCall: null != eq,
                  })
                : L,
            S?.description,
            u ? ev.intl.string(ev.t["LV+CXH"]) : null,
            eH ? ev.intl.string(ev.t.dI3q4h) : null,
            eF ? ev.intl.string(ev.t.NcD0yW) : null,
        ]
            .filter((e) => null != e)
            .join(", "),
        eJ = t.pinned ? ev.intl.formatToPlainString(ev.t["GyrJO+"], { tabLabel: eW }) : eW,
        eZ =
            null == N || N.name === L
                ? L
                : ev.intl.formatToPlainString(ev.t.gT4jAr, { channelName: L, guildName: N.name }),
        eQ = null;
    return (
        (!s || t.pinned || eF || e$) &&
            (eQ = (0, l.jsxs)(l.Fragment, {
                children: [
                    eF &&
                        (0, l.jsx)("span", {
                            className: eR.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(U.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    e$ &&
                        (0, l.jsx)("span", {
                            className: eR.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(F.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)($.m, {
                              position: "bottom",
                              text: ev.intl.string(ev.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)(H.D, {
                                  className: eR.Pu,
                                  onClick: eG,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ev.intl.formatToPlainString(ev.t.vhrMct, { channelName: L }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(q.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : !s &&
                          (0, l.jsx)($.m, {
                              position: "bottom",
                              text: ev.intl.string(ev.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)(H.D, {
                                  className: eR.Pu,
                                  onClick: (e) => {
                                      ((eV.current = e.currentTarget === document.activeElement), er("close_button"));
                                  },
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ev.intl.formatToPlainString(ev.t["A/PzIa"], { channelName: L }),
                                  children: (0, l.jsx)(K.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: eO,
            "data-channel-tab-id": t.id,
            className: I()(eR.Mf, {
                [eR.yR]: a,
                [eR.MY]: C,
                [eR.nE]: o,
                [eR.y7]: t.pinned,
                [eR.Z5]: !a && (eB > 0 || eU),
                [eR.zL]: null != eQ,
            }),
            onPointerDown: e_,
            onContextMenu: eG,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)($.m, {
                    position: "bottom",
                    text: S?.description == null ? eZ : `${eZ} \xb7 ${S.description}`,
                    delay: 500,
                    shouldShow: !eE && !o,
                    ariaHidden: eZ === L,
                    children: (0, l.jsx)(H.D, {
                        className: eR.eg,
                        focusProps: { offset: 4 },
                        onPointerDown: O,
                        onMouseDown: ei,
                        onMouseUp: ei,
                        onClick: en,
                        onAuxClick: eo,
                        "aria-label": eJ,
                        "aria-current": a ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: eR.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(X.PinIcon, { size: "sm", color: "currentColor", className: eR.Ne }),
                                (0, l.jsxs)("span", {
                                    className: eR.ez,
                                    children: [
                                        !t.pinned && eK,
                                        (0, l.jsxs)("span", {
                                            className: eR.Om,
                                            children: [
                                                eY,
                                                (0, l.jsx)(Y.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: eR.HA,
                                                    children: L,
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
                    className: eR.Pq,
                    children: [
                        eB > 0 &&
                            (0, l.jsx)("span", {
                                className: eR.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(W.hV, {
                                    count: eB,
                                    color: ez
                                        ? y.A.colors.BACKGROUND_MOD_STRONG.css
                                        : y.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        u && null != E && E.isGuildVocal() && 0 === eB && !eF && !eU && (0, l.jsx)(ej, { channel: E }),
                        null != eq &&
                            0 === eB &&
                            !eF &&
                            !eU &&
                            (0, l.jsx)(eu.A, { callMessageId: eq, className: eR.XE }),
                        eQ,
                    ],
                }),
            ],
        })
    );
});
var eD = n(621466),
    eP = n(554146),
    eL = n(499462),
    e_ = n(913183),
    eO = n(916845),
    eG = n(890856),
    eV = n(805251),
    eB = n(534514),
    ez = n(263775),
    eU = n(49999),
    eF = n(394175);
function e$(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [a, s] = (0, ez.kn)([eP.M.CHANNEL_TABS_UPSELL_POPOVER]),
        o = r.useId(),
        u = a === eP.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = r.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, eD.vq)(e.target, Node) && n.contains(e.target) && s(eU.i.TAKE_ACTION);
        });
    if (
        (r.useEffect(() => {
            if (!u) return;
            let e = t.current?.ownerDocument ?? document;
            return (e.addEventListener("click", c, !0), () => e.removeEventListener("click", c, !0));
        }, [u, t]),
        !u)
    )
        return null;
    function d(e) {
        s(null == e || "user:explicit" === e || "user:escape" === e ? eU.i.USER_DISMISS : eU.i.AUTO_DISMISS);
    }
    return (0, l.jsx)(eL.x0, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, l.jsxs)(eG.s, {
            className: eF.vk,
            "aria-label": ev.intl.string(ev.t.GR7NIF),
            "aria-describedby": o,
            onClick: function () {
                (s(eU.i.TAKE_ACTION), i());
            },
            children: [
                (0, l.jsx)(eO.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, l.jsxs)("div", {
                    className: eF.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: eF.qS,
                            children: (0, l.jsx)(eV.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(eB.D, { variant: "heading-sm/semibold", children: ev.intl.string(ev.t.lJzCAB) }),
                        (0, l.jsx)(Y.E, {
                            id: o,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: ev.intl.string(ev.t.wSX6N3),
                        }),
                    ],
                }),
                (0, l.jsx)(e_.F, {}),
            ],
        }),
    });
}
n(321073);
var eH = n(765178),
    eq = n(305866),
    eK = n(683438),
    eX = n(95362),
    eY = n(662090),
    eW = n(280157),
    eJ = n(873040),
    eZ = n(319593),
    eQ = n(576705);
function e0(e) {
    switch (e.type) {
        case eY.rD.TEXT_CHANNEL:
        case eY.rD.VOICE_CHANNEL:
        case eY.rD.GROUP_DM:
        case eY.rD.DM:
        case eY.rD.USER:
        case eY.rD.GUILD:
            return !0;
        case eY.rD.IN_APP_NAVIGATION:
            return !u.Pc.has(e.record.type);
        case eY.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var e1 = n(254838),
    e5 = n(652215),
    e3 = n(492652);
function e6(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === eY.rD.HEADER ? -1 : n++ }));
}
function e7(e) {
    let { id: t, children: n } = e;
    return (0, l.jsx)("div", {
        className: e3.wx,
        id: t,
        role: "presentation",
        children: (0, l.jsx)(Y.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: n }),
    });
}
function e4(e) {
    let { returnFocusRef: t } = e,
        n = r.useId(),
        a = r.useId(),
        s = r.useRef(null),
        o = r.useRef(null);
    r.useLayoutEffect(() => {
        o.current = t.current;
    }, [t]);
    let [f, h] = r.useState(""),
        [m, p] = r.useState(null),
        [b, I] = r.useState(!0),
        x = (0, i.bG)([c.A], () => c.A.getProps().results),
        y = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        C = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().flatMap((e) => {
                let { location: t } = e;
                return "channel" === t.kind ? [t.channelId] : [];
            }),
        ),
        A = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        E = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        v = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        R = r.useMemo(() => [...new Set([...y, ...C, ...E])], [y, C, E]),
        M = (0, i.yK)(
            [ef.A, eh.A, eQ.A, em.A],
            () =>
                R.filter((e) => {
                    if ((0, eE.jq)(e)) return !1;
                    let t = ef.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !em.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != eh.A.getGuild(t.getGuildId()) &&
                              eQ.A.can(e5.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [R],
        ),
        N = r.useMemo(() => {
            let e = new Set(M);
            for (let t of A) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != v && e.delete(v);
            let n = t(y),
                l = t(C),
                r = 0 === n.length || 0 === l.length ? t(E) : [];
            return [
                { section: "frequently_opened", title: ev.intl.string(ev.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: ev.intl.string(ev.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: ev.intl.string(ev.t["80lOZ1"]), channelIds: r },
            ];
        }, [M, A, v, y, C, E]),
        k = "" !== f.trim(),
        w = r.useMemo(
            () =>
                k
                    ? e6("search", x.filter(e0))
                    : N.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eW.A)(e) ?? []);
                          return r.length > 0 ? e6(t, [(0, eY.jF)(n), ...r]) : [];
                      }),
            [k, x, N],
        ),
        S = r.useMemo(() => w.map((e) => e.result), [w]),
        j = Math.min(m ?? (0, eY.Vv)(eY.vB.DOWN, -1, S), w.length - 1),
        T = f.trim(),
        D = k ? w.length : 0;
    function P(e) {
        (h(e), p(null), (0, u.$P)(e), s.current?.focus());
    }
    function L(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, e1.H)()
            ? ((o.current = null),
              (0, u.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, u.jD)();
    }
    return (
        r.useEffect(() => {
            if ("" === T) return;
            let e = setTimeout(() => {
                eH.O.announce(
                    D > 0
                        ? ev.intl.formatToPlainString(ev.t.S9BDBg, { count: D })
                        : ev.intl.formatToPlainString(ev.t.AqkHKJ, { query: T }),
                );
            }, 500);
            return () => clearTimeout(e);
        }, [T, D]),
        (0, l.jsxs)(eq.l, {
            className: e3.SW,
            "aria-label": ev.intl.string(ev.t.GR7NIF),
            returnRef: o,
            onMouseMove: () => I(!1),
            children: [
                (0, l.jsx)(eK.I, {
                    ref: s,
                    query: f,
                    onChange: P,
                    onClear: () => P(""),
                    onKeyDown: (e) => {
                        (I(!0),
                            (0, eZ.W)(e, {
                                query: f,
                                results: S,
                                selectedIndex: j,
                                onSearch: P,
                                onDismiss: u.jD,
                                onSelectIndex: p,
                                onPick: () => L(w[j]),
                            }));
                    },
                    placeholder: ev.intl.string(ev.t["++zIVN"]),
                    "aria-label": ev.intl.string(ev.t["++zIVN"]),
                    autoComplete: "off",
                    autoFocus: !0,
                    inputProps: {
                        role: "combobox",
                        "aria-controls": w.length > 0 ? n : void 0,
                        "aria-describedby": 0 !== w.length || k ? void 0 : a,
                        "aria-expanded": w.length > 0,
                        "aria-activedescendant": null != w[j] ? `${n}-${j}` : void 0,
                        "aria-autocomplete": "list",
                        spellCheck: !1,
                    },
                }),
                w.length > 0
                    ? (0, l.jsx)(eX.Ip, {
                          id: n,
                          role: "listbox",
                          tabIndex: -1,
                          "aria-label": ev.intl.string(ev.t.KsjOJI),
                          className: e3.p_,
                          onMouseDown: (e) => e.preventDefault(),
                          children: (function () {
                              let e = [],
                                  t = null;
                              function r() {
                                  null != t &&
                                      (e.push(
                                          (0, l.jsxs)(
                                              "div",
                                              {
                                                  role: "group",
                                                  "aria-labelledby": t.headerId,
                                                  className: e3.Os,
                                                  children: [
                                                      (0, l.jsx)(e7, { id: t.headerId, children: t.title }),
                                                      t.children,
                                                  ],
                                              },
                                              t.key,
                                          ),
                                      ),
                                      (t = null));
                              }
                              return (
                                  w.forEach((i, a) => {
                                      if (i.result.type === eY.rD.HEADER) {
                                          (r(),
                                              (t = {
                                                  key: `${i.section}-header`,
                                                  headerId: `${n}-${a}`,
                                                  title: i.result.record.text,
                                                  children: [],
                                              }));
                                          return;
                                      }
                                      let s = (function (e, t) {
                                          let { result: r } = e,
                                              i = `${e.section}-${r.type}-${r.record.id}`,
                                              a = {
                                                  id: `${n}-${t}`,
                                                  focused: t === j,
                                                  onClick: () => L(e),
                                                  onMouseEnter: () => {
                                                      b || p(t);
                                                  },
                                                  onFocus: (e) => {
                                                      b && e.scrollIntoView({ block: "nearest" });
                                                  },
                                              };
                                          return (0, l.jsx)(eJ.A, { result: r, maxCallAvatars: 3, ...a }, i);
                                      })(i, a);
                                      null != t ? t.children.push(s) : e.push(s);
                                  }),
                                  r(),
                                  e
                              );
                          })(),
                      })
                    : (0, l.jsx)("div", {
                          className: e3.p$,
                          id: a,
                          children: (0, l.jsx)(Y.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              children: k
                                  ? ev.intl.formatToPlainString(ev.t.AqkHKJ, { query: T })
                                  : ev.intl.string(ev.t["6HQ6PJ"]),
                          }),
                      }),
            ],
        })
    );
}
var e2 = n(333007),
    e8 = n(717421);
function e9(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function te(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function tt(e) {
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
var tn = n(266553);
function tl() {
    (0, m.k)("new_tab_button");
}
function tr() {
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
        b = (0, i.bG)([d.Ay], () => d.Ay.getVoiceChannelId()),
        I = (0, i.bG)([c.A], () => c.A.isTabPicker()),
        x = "popout" === p.Ay.useConfig({ location: "ChannelTabBar" }).newTabExperience,
        y = r.useRef(null),
        {
            stripRef: C,
            registerTabNode: A,
            newTabButtonRef: E,
            handleDragStart: v,
            handleDragMove: R,
            handleDragEnd: M,
            handleCloseStart: N,
            handleStripFocus: k,
            handleStripBlur: w,
        } = (function (e) {
            let [, t] = (0, e8.z)(() => ({ progress: 0, config: { duration: 150 } })),
                n = r.useRef(null);
            r.useEffect(() => () => n.current?.(!1), []);
            let l = r.useRef(null),
                i = r.useRef(new Map()),
                a = r.useRef(null),
                s = r.useRef(null),
                o = r.useRef(null),
                u = r.useRef(0),
                c = r.useRef(0),
                d = r.useRef([]),
                f = r.useRef(0),
                h = r.useRef(0),
                m = r.useRef(0),
                p = r.useRef(0),
                b = r.useRef(0),
                I = r.useRef(0),
                x = r.useRef(0),
                y = r.useCallback((e, t) => {
                    null != t ? i.current.set(e, t) : i.current.delete(e);
                }, []),
                C = r.useRef(new Map()),
                A = e.map((e) => e.id).join(",");
            r.useLayoutEffect(() => {
                if (null != s.current) return;
                let e = i.current,
                    t = C.current;
                e.forEach((e) => {
                    ((e.style.transition = ""), (e.style.transform = ""));
                });
                let n = "" === A ? [] : A.split(","),
                    l = new Map();
                if (
                    (e.forEach((e, t) => {
                        n.includes(t) && l.set(t, e.getBoundingClientRect().left);
                    }),
                    t.size === n.length && n.every((e) => t.has(e)) && !Z.Ay.useReducedMotion)
                ) {
                    let n = [];
                    if (
                        (e.forEach((e, r) => {
                            let i = t.get(r),
                                a = l.get(r);
                            if (null == i || null == a) return;
                            let s = i - a;
                            Math.abs(s) > 0.5 && n.push({ node: e, delta: s });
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
                C.current = l;
            }, [A]);
            let E = r.useRef(!1),
                v = r.useRef(!1),
                R = r.useRef(new Map()),
                M = r.useCallback(() => {
                    let e = new Map();
                    return (
                        R.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), e9(t, e));
                        }),
                        R.current.clear(),
                        e
                    );
                }, []),
                N = r.useCallback((e) => {
                    if (Z.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), e9(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), e9(e, n));
                            let t = setTimeout(() => {
                                (R.current.delete(e), (e.style.transition = ""), te(e));
                            }, 150);
                            R.current.set(e, t);
                        }
                    }
                }, []);
            r.useEffect(() => {
                let e = R.current;
                return () => e.forEach((e) => clearTimeout(e));
            }, []);
            let k = r.useRef(null),
                w = r.useCallback(
                    function () {
                        let { animate: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        ((v.current = !1), k.current?.abort(), (k.current = null), M());
                        let t = new Map();
                        (i.current.forEach((e) => t.set(e, e.getBoundingClientRect().width)),
                            i.current.forEach(te),
                            e && N(t));
                    },
                    [M, N],
                ),
                S = r.useCallback(
                    (e) => {
                        let t = l.current;
                        if (null == t) return;
                        let n = t.getBoundingClientRect(),
                            r =
                                e.clientX >= n.left - 32 &&
                                e.clientX <= n.right + 32 &&
                                e.clientY >= n.top - 32 &&
                                e.clientY <= n.bottom + 32;
                        r !== E.current && ((E.current = r), r || w());
                    },
                    [w],
                ),
                j = r.useCallback(() => w({ animate: !1 }), [w]),
                T = r.useCallback(() => w(), [w]),
                D = r.useCallback(() => {
                    if (((v.current = !0), null == k.current)) {
                        k.current = new AbortController();
                        let { signal: e } = k.current;
                        (window.addEventListener("mousemove", S, { signal: e }),
                            window.addEventListener("resize", j, { signal: e }),
                            window.addEventListener("blur", T, { signal: e }));
                    }
                    M();
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => e9(t, e)));
                }, [M, S, j, T]);
            r.useEffect(() => () => k.current?.abort(), []);
            let P = r.useRef(!1),
                L = r.useCallback((e) => {
                    (0, eD.vq)(e.target, Element) &&
                        e.currentTarget.contains(e.target) &&
                        (P.current = e.target.matches(":focus-visible"));
                }, []),
                _ = r.useCallback(
                    (e) => {
                        let t = e.currentTarget;
                        if (
                            !(0, eD.vq)(e.target, Node) ||
                            !t.contains(e.target) ||
                            ((0, eD.vq)(e.relatedTarget, Node) && t.contains(e.relatedTarget))
                        )
                            return;
                        let n = P.current;
                        ((P.current = !1), v.current && n && w());
                    },
                    [w],
                ),
                O = r.useCallback(() => {
                    let e = l.current,
                        t = null != e && e.matches(":hover");
                    ((E.current = t), t && D());
                }, [D]),
                G = r.useRef(e);
            r.useLayoutEffect(() => {
                G.current = e;
            }, [e]);
            let V = r.useCallback((e, t) => {
                    if (null != o.current) return;
                    let n = G.current,
                        r = l.current,
                        g = i.current.get(e);
                    if (null == r || null == g) return;
                    let y = r.getBoundingClientRect(),
                        C = parseFloat(getComputedStyle(r).columnGap);
                    m.current = Number.isFinite(C) ? C : 0;
                    let A = [];
                    n.forEach((e) => {
                        let t = i.current.get(e.id);
                        null != t && A.push({ id: e.id, node: t });
                    });
                    let E = new Map();
                    A.forEach((e) => {
                        let { node: t } = e;
                        return E.set(t, t.getBoundingClientRect());
                    });
                    let v = a.current;
                    (null != v && E.set(v, v.getBoundingClientRect()),
                        E.forEach((e, t) => {
                            ((t.style.position = "absolute"),
                                (t.style.boxSizing = "border-box"),
                                (t.style.left = `${e.left - y.left}px`),
                                (t.style.top = `${e.top - y.top}px`),
                                (t.style.width = `${e.width}px`),
                                (t.style.height = `${e.height}px`),
                                (t.style.margin = "0"));
                        }));
                    let R = Z.Ay.useReducedMotion,
                        M = [],
                        N = 1 / 0,
                        k = n.find((t) => t.id === e)?.pinned === !0,
                        w = 1 / 0,
                        S = -1 / 0;
                    (A.forEach((t) => {
                        let { id: l, node: r } = t,
                            i = E.get(r);
                        if (null == i) return;
                        let a = i.left - y.left;
                        if (
                            ((N = Math.min(N, a)),
                            n.find((e) => e.id === l)?.pinned === k &&
                                ((w = Math.min(w, a)), (S = Math.max(S, a + i.width))),
                            l === e)
                        ) {
                            h.current = i.width;
                            return;
                        }
                        (R || (r.style.transition = "left 150ms ease-out"),
                            M.push({ node: r, size: i.width, center: a + i.width / 2 }));
                    }),
                        (d.current = M),
                        (f.current = Number.isFinite(N) ? N : 0),
                        (u.current = t));
                    let j = parseFloat(g.style.left);
                    c.current = j;
                    let T = Number.isFinite(w) ? w : j,
                        D = Number.isFinite(S) ? S : j + h.current;
                    ((p.current = Math.min(T, j)),
                        (b.current = Math.max(D - h.current, j)),
                        (I.current = n.findIndex((t) => t.id === e)),
                        (x.current = j),
                        (s.current = e),
                        (o.current = e),
                        (g.style.zIndex = "1"),
                        (g.style.boxShadow = "var(--shadow-high)"));
                }, []),
                B = r.useCallback((e, t) => {
                    if (s.current !== e) return;
                    let n = i.current.get(e);
                    if (null == n) return;
                    let l = Math.min(Math.max(c.current + t - u.current, p.current), b.current);
                    n.style.left = `${l}px`;
                    let r = d.current,
                        a = h.current,
                        o = l + a,
                        g = c.current + a / 2,
                        y = 0;
                    for (let e of r) {
                        let t = e.center > g ? o : l;
                        e.center < t && y++;
                    }
                    let C = m.current,
                        A = f.current,
                        E = A;
                    (r.forEach((e, t) => {
                        (t === y && ((E = A), (A += a + C)), (e.node.style.left = `${A}px`), (A += e.size + C));
                    }),
                        y >= r.length && (E = A),
                        (I.current = y),
                        (x.current = E));
                }, []),
                z = r.useCallback(
                    async (e, l) => {
                        if (o.current !== e || ((o.current = null), s.current !== e)) return;
                        let r = i.current.get(e),
                            u = null != r ? parseFloat(r.style.left) : 0 / 0;
                        l ||
                            d.current.forEach((e) => {
                                e.node.style.left = `${e.center - e.size / 2}px`;
                            });
                        let f = l ? x.current : c.current,
                            h = G.current.filter((t) => t.id !== e).map((e) => e.id),
                            m = h.slice(I.current),
                            p = h.slice(0, I.current).reverse(),
                            b = !1,
                            y = function () {
                                let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                                if (b) return;
                                ((b = !0), (n.current = null));
                                let r = g.A.getTabs(),
                                    o = r.find((t) => t.id === e),
                                    u = r.filter((t) => t.id !== e),
                                    c = (e) => u.some((t) => t.id === e && t.pinned === o?.pinned),
                                    f = m.find(c),
                                    h = p.find(c),
                                    I =
                                        null != f
                                            ? u.findIndex((e) => e.id === f)
                                            : null != h
                                              ? u.findIndex((e) => e.id === h) + 1
                                              : u.length,
                                    x = () => (0, eC.Aq)(e, I);
                                (l && null != o && (t ? (0, e2.flushSync)(x) : x()),
                                    i.current.forEach(tt),
                                    null != a.current && tt(a.current),
                                    (s.current = null),
                                    (d.current = []));
                                let y = new Map();
                                (i.current.forEach((e, t) => {
                                    G.current.some((e) => e.id === t) && y.set(t, e.getBoundingClientRect().left);
                                }),
                                    (C.current = y));
                            };
                        (null == r ||
                            !Number.isFinite(u) ||
                            Z.Ay.useReducedMotion ||
                            ((n.current = y),
                            await t({
                                from: { progress: 0 },
                                to: { progress: 1 },
                                reset: !0,
                                onChange: (e) => {
                                    let { progress: t } = e;
                                    b || (r.style.left = `${u + (f - u) * t}px`);
                                },
                            })),
                            y());
                    },
                    [t],
                );
            return {
                stripRef: l,
                registerTabNode: y,
                newTabButtonRef: a,
                handleDragStart: V,
                handleDragMove: B,
                handleDragEnd: z,
                handleCloseStart: O,
                handleStripFocus: L,
                handleStripBlur: _,
            };
        })(e),
        [S, j] = r.useState(() => new Map()),
        [T, D] = r.useState(e);
    if (T !== e) {
        let t = T.filter((t) => !e.some((e) => e.id === t.id));
        (t.length > 0 &&
            j((e) => {
                let n = new Map(e);
                return (t.forEach((e) => n.set(e.id, { tab: e, index: T.indexOf(e) })), n);
            }),
            D(e));
    }
    let P = r.useRef(0);
    r.useLayoutEffect(() => {
        (S.size > P.current && N(), (P.current = S.size));
    }, [S, N]);
    let L = r.useCallback((e) => {
            j((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        _ = n ? ev.intl.formatToPlainString(ev.t["I8l3Z+"], { count: m }) : void 0,
        O = 1 === e.length,
        G = [...e];
    return (
        S.forEach((e) => {
            let { tab: t, index: n } = e;
            return G.splice(Math.min(n, G.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: C,
            className: tn.$,
            role: "group",
            "aria-label": ev.intl.string(ev.t.es0PkU),
            onFocus: k,
            onBlur: w,
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                G.map((e) =>
                    (0, l.jsx)(
                        eT,
                        {
                            tab: e,
                            isActive: e.id === t,
                            isOnlyTab: O,
                            isExiting: S.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === b,
                            registerTabNode: A,
                            onDragStart: v,
                            onDragMove: R,
                            onDragEnd: M,
                            onExited: L,
                        },
                        e.id,
                    ),
                ),
                (0, l.jsxs)("div", {
                    ref: E,
                    className: tn.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(a.Y, {
                            targetElementRef: E,
                            shouldShow: I,
                            onRequestClose: u.jD,
                            position: "bottom",
                            align: "left",
                            animation: a.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(e4, { returnFocusRef: y }),
                            children: () =>
                                (0, l.jsx)(o.A, {
                                    ref: y,
                                    icon: s.PlusLargeIcon,
                                    size: "xs",
                                    onClick: tl,
                                    disabled: null != _,
                                    selected: I,
                                    "aria-expanded": x ? I : void 0,
                                    "aria-haspopup": x ? "dialog" : void 0,
                                    tooltip: _ ?? ev.intl.string(ev.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == _ ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(e$, { targetElementRef: E, suppressed: I, onOpenNewTab: tl }),
                    ],
                }),
            ],
        })
    );
}
