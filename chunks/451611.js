(n.r(t), n.d(t, { default: () => tn }));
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
    h = n(719641),
    g = n(442325),
    m = n(716099),
    p = n(858760),
    b = n(503698),
    I = n.n(b),
    y = n(574381),
    x = n(646514),
    C = n(214947),
    A = n(34188),
    E = n(577473),
    R = n(403581),
    v = n(836480),
    M = n(849516),
    k = n(768622),
    N = n(657044),
    S = n(177953),
    w = n(152367),
    j = n(782603),
    T = n(855473),
    D = n(740426),
    P = n(104510),
    _ = n(687966),
    O = n(581925),
    G = n(332837),
    L = n(111159),
    V = n(27232),
    B = n(183623),
    U = n(983851),
    z = n(264701),
    F = n(329921),
    H = n(866665),
    $ = n(939249),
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
    ey = n(20517),
    ex = n(114129);
(n(753502), n(712960));
var eC = n(746080),
    eA = n(792996),
    eE = n(133281);
let eR = {
    friends: C.FriendsIcon,
    collectibles_shop: A.ShopIcon,
    quests: E.QuestsIcon,
    nitro: R.NitroWheelIcon,
    discover: v.CompassIcon,
    message_requests: M.EnvelopeIcon,
    icymi: k.FlashIcon,
    library: N.InventoryIcon,
    family_center: S.GroupIcon,
    my_projects: w.MagicWandIcon,
    notifications: j.BellIcon,
    [eC.VV.CONJURE]: w.MagicWandIcon,
    [eC.VV.CONJURE_PROJECT]: w.MagicWandIcon,
    [eC.VV.GAME_SHOP]: A.ShopIcon,
    [eC.VV.GUILD_SHOP]: ei.A,
    [eC.VV.ROLE_SUBSCRIPTIONS]: eo.A,
    [eC.VV.MEMBER_APPLICATIONS]: S.GroupIcon,
    [eC.VV.MEMBER_SAFETY]: S.GroupIcon,
    [eC.VV.GUILD_HOME]: T.SignPostIcon,
    [eC.VV.CHANNEL_BROWSER]: D.ChannelListMagnifyingGlassIcon,
    [eC.VV.CUSTOMIZE_COMMUNITY]: D.ChannelListMagnifyingGlassIcon,
    [eC.VV.GUILD_BOOSTS]: P.BoostGemIcon,
    [eC.VV.GAME_SERVERS]: _.GameControllerIcon,
    [eC.VV.GUILD_OFFICIAL_MESSAGES]: O.StampIcon,
    [eC.VV.GUILD_SPACE]: G.HomeIcon,
};
function ev(e) {
    e?.querySelector(`.${CSS.escape(eE.eg)}[aria-current="page"]`)?.focus();
}
let eM = new Map(),
    ek = new Set(),
    eN = !1;
function eS(e) {
    let { channel: t } = e,
        n = (0, en.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: eE.XE,
              children: (0, l.jsx)(er.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let ew = r.memo(function (e) {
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
        [C, A] = r.useState(() => (eN || ((eN = !0), g.A.getTabs().forEach((e) => ek.add(e.id))), !ek.has(t.id) && !b));
    (r.useEffect(() => {
        ek.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!C) return;
            let e = setTimeout(() => A(!1), 150);
            return () => clearTimeout(e);
        }, [C]));
    let E = (0, i.bG)([ef.A], () => ("channel" === t.kind ? ef.A.getChannel(t.channelId) : null), [t]),
        R = "route" === t.kind ? t.routePath : null,
        v = r.useMemo(() => (null != R ? (0, ey.aZ)(R) : null), [R]),
        M = "channel" === t.kind ? t.guildId : (v?.guildId ?? null),
        k = (0, i.bG)([eh.A], () => eh.A.getGuild(M), [M]),
        N = null != v ? eR[v.page] : void 0,
        S = (0, i.bG)([eI.default], () => (null != E && E.isDM() ? eI.default.getUser(E.getRecipientId()) : null), [E]),
        w = (0, et.Ay)(E),
        j = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != j && null != w && eM.set(j, w);
    }, [j, w]);
    let T = "route" === t.kind ? t.routeLabel : (w ?? eM.get(t.channelId) ?? eA.intl.string(eA.t.zLZPmk)),
        D = r.useCallback(() => {
            (0, ex.ZD)(t.id, "tab_click");
        }, [t.id]),
        P = r.useCallback(
            (e) => {
                0 !== e.button || ((0, y.cX)() && e.ctrlKey) || D();
            },
            [D],
        ),
        _ = r.useCallback(
            (e) => {
                0 === e.detail && D();
            },
            [D],
        ),
        O = r.useCallback(
            (e) => {
                o || s || (0, ex.f5)(t.id, e);
            },
            [o, s, t.id],
        );
    r.useEffect(() => {
        if (!o) return;
        if (b) return void p(t.id);
        let e = setTimeout(() => p(t.id), 150);
        return () => clearTimeout(e);
    }, [o, b, p, t.id]);
    let G = r.useCallback((e) => {
            1 === e.button && e.preventDefault();
        }, []),
        en = r.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), O("middle_click"));
            },
            [O],
        ),
        [er, ei] = r.useState(!1),
        eo = r.useCallback(
            (e, t) => {
                (ei(!0), d(e, t));
            },
            [d],
        ),
        eC = r.useCallback(() => {
            (ei(!1), m());
        }, [m]),
        {
            nodeRef: ew,
            handlePointerDown: ej,
            handlePointerMove: eT,
            handlePointerUp: eD,
            handleClickCapture: eP,
        } = (function (e) {
            let { itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i } = e,
                a = r.useRef(null),
                s = r.useRef(null),
                o = r.useRef(!1),
                u = r.useCallback((e) => {
                    0 === e.button &&
                        ((o.current = !1),
                        (s.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, dragging: !1 }));
                }, []),
                c = r.useCallback(
                    (e) => {
                        let r = s.current;
                        if (null != r && r.pointerId === e.pointerId) {
                            if (!r.dragging) {
                                if (3 > Math.hypot(e.clientX - r.startX, e.clientY - r.startY)) return;
                                ((r.dragging = !0), a.current?.setPointerCapture(e.pointerId), n(t, e.clientX));
                            }
                            (e.preventDefault(), l(t, e.clientX));
                        }
                    },
                    [n, l, t],
                );
            return {
                nodeRef: a,
                handlePointerDown: u,
                handlePointerMove: c,
                handlePointerUp: r.useCallback(
                    (e) => {
                        let t = s.current;
                        null != t &&
                            t.pointerId === e.pointerId &&
                            ((s.current = null), t.dragging && ((o.current = !0), i()));
                    },
                    [i],
                ),
                handleClickCapture: r.useCallback((e) => {
                    o.current && ((o.current = !1), e.preventDefault(), e.stopPropagation());
                }, []),
            };
        })({ itemId: t.id, onDragStart: eo, onDragMove: f, onDragEnd: eC }),
        e_ = r.useCallback(
            (e) => {
                ((ew.current = e), c(t.id, e));
            },
            [ew, c, t.id],
        ),
        eO = r.useCallback(
            (e) => {
                (0, J.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) =>
                        (0, l.jsx)(e, {
                            ...n,
                            tab: t,
                            isOnlyTab: s,
                            onRequestClose: () => {
                                let e = ew.current?.parentElement;
                                (O("context_menu"),
                                    requestAnimationFrame(() => {
                                        let t = document.activeElement;
                                        (null == t || t === document.body || e?.contains(t) === !0) && ev(e);
                                    }));
                            },
                        });
                });
            },
            [t, s, O, ew],
        ),
        eG = r.useRef(!1);
    r.useLayoutEffect(() => {
        let e = ew.current;
        o &&
            null != e &&
            (e.contains(document.activeElement) || (eG.current && document.activeElement === document.body)) &&
            ev(e.parentElement);
    }, [o, ew]);
    let {
            mentionCount: eL,
            isLowImportanceMention: eV,
            showUnreadDot: eB,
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
        eU =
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
            ) && 0 === eL,
        ez = eB && !eU,
        eF = (0, i.bG)(
            [ec.A],
            () => "channel" === t.kind && ec.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eH = (0, i.bG)(
            [ed.A],
            () => (u && "channel" === t.kind && ed.A.isCallActive(t.channelId) ? ed.A.getMessageId(t.channelId) : null),
            [u, t],
        ),
        e$ = null;
    if ("route" === t.kind && null == k) {
        let e = N ?? L.ClydeIcon;
        e$ = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: eE.NR });
    } else if ("channel" === t.kind && (0, ea.ai)(t.guildId))
        e$ = (0, l.jsx)(V.StarIcon, { size: "sm", color: "currentColor", className: eE.NR });
    else if (null != k)
        e$ = (0, l.jsx)(es.Ay, {
            guild: k,
            size: es.Ay.Sizes.SMOL,
            active: !0,
            className: I()(eE.$f, { [eE.Hj]: null == k.icon }),
        });
    else if (null != E && (E.isDM() || E.isGroupDM())) {
        let e = null != S ? S.getAvatarURL(void 0, 18) : (0, ee.Y)(E, 18);
        null != e && (e$ = (0, l.jsx)("img", { className: eE.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let eq = null;
    u && null != E && E.isPrivate()
        ? (eq = eF ? B.ScreenArrowIcon : U.VoiceNormalIcon)
        : "channel" === t.kind && null != k && null != E
          ? (eq = (0, el.gU)(E, null, { stream: eF }))
          : "route" === t.kind && null != k && (eq = N ?? null);
    let eK = [
            null != E ? (0, Q.Ay)({ channel: E, unread: eB, mentionCount: eL, isOngoingCall: null != eH }) : T,
            u ? eA.intl.string(eA.t["LV+CXH"]) : null,
            eF ? eA.intl.string(eA.t.dI3q4h) : null,
            eU ? eA.intl.string(eA.t.NcD0yW) : null,
        ]
            .filter((e) => null != e)
            .join(", "),
        eX = t.pinned ? eA.intl.formatToPlainString(eA.t["GyrJO+"], { tabLabel: eK }) : eK,
        eY = null != k ? eA.intl.formatToPlainString(eA.t.gT4jAr, { channelName: T, guildName: k.name }) : T,
        eW = null;
    return (
        (!s || t.pinned || eU || ez) &&
            (eW = (0, l.jsxs)(l.Fragment, {
                children: [
                    eU &&
                        (0, l.jsx)("span", {
                            className: eE.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(z.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    ez &&
                        (0, l.jsx)("span", {
                            className: eE.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(F.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)(H.m, {
                              position: "bottom",
                              text: eA.intl.string(eA.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)($.D, {
                                  className: eE.Pu,
                                  onClick: eO,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": eA.intl.formatToPlainString(eA.t.vhrMct, { channelName: T }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(q.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : !s &&
                          (0, l.jsx)(H.m, {
                              position: "bottom",
                              text: eA.intl.string(eA.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)($.D, {
                                  className: eE.Pu,
                                  onClick: (e) => {
                                      ((eG.current = e.currentTarget === document.activeElement), O("close_button"));
                                  },
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": eA.intl.formatToPlainString(eA.t["A/PzIa"], { channelName: T }),
                                  children: (0, l.jsx)(K.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: e_,
            "data-channel-tab-id": t.id,
            className: I()(eE.Mf, {
                [eE.yR]: a,
                [eE.MY]: C,
                [eE.nE]: o,
                [eE.y7]: t.pinned,
                [eE.Z5]: !a && (eL > 0 || eB),
                [eE.zL]: null != eW,
            }),
            onPointerDown: ej,
            onPointerMove: eT,
            onPointerUp: eD,
            onPointerCancel: eD,
            onClickCapture: eP,
            onContextMenu: eO,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)(H.m, {
                    position: "bottom",
                    text: eY,
                    delay: 500,
                    shouldShow: !er && !o,
                    ariaHidden: null == k,
                    children: (0, l.jsx)($.D, {
                        className: eE.eg,
                        onPointerDown: P,
                        onMouseDown: G,
                        onClick: _,
                        onAuxClick: en,
                        "aria-label": eX,
                        "aria-current": a ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: eE.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(X.PinIcon, { size: "sm", color: "currentColor", className: eE.Ne }),
                                (0, l.jsxs)("span", {
                                    className: eE.ez,
                                    children: [
                                        !t.pinned && e$,
                                        (0, l.jsxs)("span", {
                                            className: eE.Om,
                                            children: [
                                                null != eq &&
                                                    (0, l.jsx)(eq, {
                                                        size: "xs",
                                                        color: "currentColor",
                                                        className: I()(eE.j1, { [eE.Av]: u }),
                                                    }),
                                                (0, l.jsx)(Y.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: eE.HA,
                                                    children: T,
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
                    className: eE.Pq,
                    children: [
                        eL > 0 &&
                            (0, l.jsx)("span", {
                                className: eE.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(W.hV, {
                                    count: eL,
                                    color: eV
                                        ? x.A.colors.BACKGROUND_MOD_STRONG.css
                                        : x.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        u && null != E && E.isGuildVocal() && 0 === eL && !eU && !eB && (0, l.jsx)(eS, { channel: E }),
                        null != eH &&
                            0 === eL &&
                            !eU &&
                            !eB &&
                            (0, l.jsx)(eu.A, { callMessageId: eH, className: eE.XE }),
                        eW,
                    ],
                }),
            ],
        })
    );
});
var ej = n(621466),
    eT = n(554146),
    eD = n(195118),
    eP = n(31188),
    e_ = n(916845),
    eO = n(890856),
    eG = n(805251),
    eL = n(534514),
    eV = n(263775),
    eB = n(49999),
    eU = n(394175);
function ez(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [a, s] = (0, eV.kn)([eT.M.CHANNEL_TABS_UPSELL_POPOVER]),
        o = r.useId(),
        u = a === eT.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = r.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, ej.vq)(e.target, Node) && n.contains(e.target) && s(eB.i.TAKE_ACTION);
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
        s(null == e || "user:explicit" === e || "user:escape" === e ? eB.i.USER_DISMISS : eB.i.AUTO_DISMISS);
    }
    return (0, l.jsx)(eD.x, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, l.jsxs)(eO.s, {
            className: eU.vk,
            "aria-label": eA.intl.string(eA.t.GR7NIF),
            "aria-describedby": o,
            onClick: function () {
                (s(eB.i.TAKE_ACTION), i());
            },
            children: [
                (0, l.jsx)(e_.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, l.jsxs)("div", {
                    className: eU.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: eU.qS,
                            children: (0, l.jsx)(eG.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(eL.D, { variant: "heading-sm/semibold", children: eA.intl.string(eA.t.lJzCAB) }),
                        (0, l.jsx)(Y.E, {
                            id: o,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: eA.intl.string(eA.t.wSX6N3),
                        }),
                    ],
                }),
                (0, l.jsx)(eP.F, {}),
            ],
        }),
    });
}
n(321073);
var eF = n(765178),
    eH = n(305866),
    e$ = n(683438),
    eq = n(95362),
    eK = n(662090),
    eX = n(280157),
    eY = n(873040),
    eW = n(319593),
    eJ = n(576705);
function eZ(e) {
    switch (e.type) {
        case eK.rD.TEXT_CHANNEL:
        case eK.rD.VOICE_CHANNEL:
        case eK.rD.GROUP_DM:
        case eK.rD.DM:
        case eK.rD.USER:
        case eK.rD.GUILD:
            return !0;
        case eK.rD.IN_APP_NAVIGATION:
            return !u.Pc.has(e.record.type);
        case eK.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var eQ = n(254838),
    e0 = n(652215),
    e1 = n(492652);
function e5(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === eK.rD.HEADER ? -1 : n++ }));
}
function e3(e) {
    let { id: t, children: n } = e;
    return (0, l.jsx)("div", {
        className: e1.wx,
        id: t,
        role: "presentation",
        children: (0, l.jsx)(Y.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: n }),
    });
}
function e6(e) {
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
        y = (0, i.bG)([c.A], () => c.A.getProps().results),
        x = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        C = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().map((e) => {
                let { channelId: t } = e;
                return t;
            }),
        ),
        A = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        E = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        R = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        v = r.useMemo(() => [...new Set([...x, ...C, ...E])], [x, C, E]),
        M = (0, i.yK)(
            [ef.A, eh.A, eJ.A, em.A],
            () =>
                v.filter((e) => {
                    if ((0, eC.jq)(e)) return !1;
                    let t = ef.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !em.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != eh.A.getGuild(t.getGuildId()) &&
                              eJ.A.can(e0.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [v],
        ),
        k = r.useMemo(() => {
            let e = new Set(M);
            for (let t of A) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != R && e.delete(R);
            let n = t(x),
                l = t(C),
                r = 0 === n.length || 0 === l.length ? t(E) : [];
            return [
                { section: "frequently_opened", title: eA.intl.string(eA.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: eA.intl.string(eA.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: eA.intl.string(eA.t["80lOZ1"]), channelIds: r },
            ];
        }, [M, A, R, x, C, E]),
        N = "" !== f.trim(),
        S = r.useMemo(
            () =>
                N
                    ? e5("search", y.filter(eZ))
                    : k.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eX.A)(e) ?? []);
                          return r.length > 0 ? e5(t, [(0, eK.jF)(n), ...r]) : [];
                      }),
            [N, y, k],
        ),
        w = r.useMemo(() => S.map((e) => e.result), [S]),
        j = Math.min(m ?? (0, eK.Vv)(eK.vB.DOWN, -1, w), S.length - 1),
        T = f.trim(),
        D = N ? S.length : 0;
    function P(e) {
        (h(e), p(null), (0, u.$P)(e), s.current?.focus());
    }
    function _(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, eQ.H)()
            ? ((o.current = null),
              (0, u.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, u.jD)();
    }
    return (
        r.useEffect(() => {
            if ("" === T) return;
            let e = setTimeout(() => {
                eF.O.announce(
                    D > 0
                        ? eA.intl.formatToPlainString(eA.t.S9BDBg, { count: D })
                        : eA.intl.formatToPlainString(eA.t.AqkHKJ, { query: T }),
                );
            }, 500);
            return () => clearTimeout(e);
        }, [T, D]),
        (0, l.jsxs)(eH.l, {
            className: e1.SW,
            "aria-label": eA.intl.string(eA.t.GR7NIF),
            returnRef: o,
            onMouseMove: () => I(!1),
            children: [
                (0, l.jsx)(e$.I, {
                    ref: s,
                    query: f,
                    onChange: P,
                    onClear: () => P(""),
                    onKeyDown: (e) => {
                        (I(!0),
                            (0, eW.W)(e, {
                                query: f,
                                results: w,
                                selectedIndex: j,
                                onSearch: P,
                                onDismiss: u.jD,
                                onSelectIndex: p,
                                onPick: () => _(S[j]),
                            }));
                    },
                    placeholder: eA.intl.string(eA.t["++zIVN"]),
                    "aria-label": eA.intl.string(eA.t["++zIVN"]),
                    autoComplete: "off",
                    autoFocus: !0,
                    inputProps: {
                        role: "combobox",
                        "aria-controls": S.length > 0 ? n : void 0,
                        "aria-describedby": 0 !== S.length || N ? void 0 : a,
                        "aria-expanded": S.length > 0,
                        "aria-activedescendant": null != S[j] ? `${n}-${j}` : void 0,
                        "aria-autocomplete": "list",
                        spellCheck: !1,
                    },
                }),
                S.length > 0
                    ? (0, l.jsx)(eq.Ip, {
                          id: n,
                          role: "listbox",
                          tabIndex: -1,
                          "aria-label": eA.intl.string(eA.t.KsjOJI),
                          className: e1.p_,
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
                                                  className: e1.Os,
                                                  children: [
                                                      (0, l.jsx)(e3, { id: t.headerId, children: t.title }),
                                                      t.children,
                                                  ],
                                              },
                                              t.key,
                                          ),
                                      ),
                                      (t = null));
                              }
                              return (
                                  S.forEach((i, a) => {
                                      if (i.result.type === eK.rD.HEADER) {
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
                                                  onClick: () => _(e),
                                                  onMouseEnter: () => {
                                                      b || p(t);
                                                  },
                                                  onFocus: (e) => {
                                                      b && e.scrollIntoView({ block: "nearest" });
                                                  },
                                              };
                                          return (0, l.jsx)(eY.A, { result: r, maxCallAvatars: 3, ...a }, i);
                                      })(i, a);
                                      null != t ? t.children.push(s) : e.push(s);
                                  }),
                                  r(),
                                  e
                              );
                          })(),
                      })
                    : (0, l.jsx)("div", {
                          className: e1.p$,
                          id: a,
                          children: (0, l.jsx)(Y.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              children: N
                                  ? eA.intl.formatToPlainString(eA.t.AqkHKJ, { query: T })
                                  : eA.intl.string(eA.t["6HQ6PJ"]),
                          }),
                      }),
            ],
        })
    );
}
var e7 = n(333007),
    e4 = n(717421);
function e2(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function e9(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function e8(e) {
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
var te = n(266553);
function tt() {
    (0, m.k)("new_tab_button");
}
function tn() {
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
        y = "popout" === p.Ay.useConfig({ location: "ChannelTabBar" }).newTabExperience,
        x = r.useRef(null),
        {
            stripRef: C,
            registerTabNode: A,
            newTabButtonRef: E,
            handleDragStart: R,
            handleDragMove: v,
            handleDragEnd: M,
            handleCloseStart: k,
            handleStripFocus: N,
            handleStripBlur: S,
        } = (function (e) {
            let [, t] = (0, e4.z)(() => ({ progress: 0, config: { duration: 150 } })),
                n = r.useRef(null);
            r.useEffect(() => () => n.current?.(!1), []);
            let l = r.useRef(null),
                i = r.useRef(new Map()),
                a = r.useRef(null),
                s = r.useRef(null),
                o = r.useRef(0),
                u = r.useRef(0),
                c = r.useRef([]),
                d = r.useRef(0),
                f = r.useRef(0),
                h = r.useRef(0),
                m = r.useRef(0),
                p = r.useRef(0),
                b = r.useRef(0),
                I = r.useRef(0),
                y = r.useCallback((e, t) => {
                    null != t ? i.current.set(e, t) : i.current.delete(e);
                }, []),
                x = r.useRef(new Map()),
                C = e.map((e) => e.id).join(",");
            r.useLayoutEffect(() => {
                if (null != s.current) return;
                let e = i.current,
                    t = x.current;
                e.forEach((e) => {
                    ((e.style.transition = ""), (e.style.transform = ""));
                });
                let n = "" === C ? [] : C.split(","),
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
                x.current = l;
            }, [C]);
            let A = r.useRef(!1),
                E = r.useRef(!1),
                R = r.useRef(new Map()),
                v = r.useCallback(() => {
                    let e = new Map();
                    return (
                        R.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), e2(t, e));
                        }),
                        R.current.clear(),
                        e
                    );
                }, []),
                M = r.useCallback((e) => {
                    if (Z.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), e2(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), e2(e, n));
                            let t = setTimeout(() => {
                                (R.current.delete(e), (e.style.transition = ""), e9(e));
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
                N = r.useCallback(
                    function () {
                        let { animate: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        ((E.current = !1), k.current?.abort(), (k.current = null), v());
                        let t = new Map();
                        (i.current.forEach((e) => t.set(e, e.getBoundingClientRect().width)),
                            i.current.forEach(e9),
                            e && M(t));
                    },
                    [v, M],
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
                        r !== A.current && ((A.current = r), r || N());
                    },
                    [N],
                ),
                w = r.useCallback(() => N({ animate: !1 }), [N]),
                j = r.useCallback(() => N(), [N]),
                T = r.useCallback(() => {
                    if (((E.current = !0), null == k.current)) {
                        k.current = new AbortController();
                        let { signal: e } = k.current;
                        (window.addEventListener("mousemove", S, { signal: e }),
                            window.addEventListener("resize", w, { signal: e }),
                            window.addEventListener("blur", j, { signal: e }));
                    }
                    v();
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => e2(t, e)));
                }, [v, S, w, j]);
            r.useEffect(() => () => k.current?.abort(), []);
            let D = r.useRef(!1),
                P = r.useCallback((e) => {
                    (0, ej.vq)(e.target, Element) &&
                        e.currentTarget.contains(e.target) &&
                        (D.current = e.target.matches(":focus-visible"));
                }, []),
                _ = r.useCallback(
                    (e) => {
                        let t = e.currentTarget;
                        if (
                            !(0, ej.vq)(e.target, Node) ||
                            !t.contains(e.target) ||
                            ((0, ej.vq)(e.relatedTarget, Node) && t.contains(e.relatedTarget))
                        )
                            return;
                        let n = D.current;
                        ((D.current = !1), E.current && n && N());
                    },
                    [N],
                ),
                O = r.useCallback(() => {
                    let e = l.current,
                        t = null != e && e.matches(":hover");
                    ((A.current = t), t && T());
                }, [T]),
                G = r.useRef(e);
            r.useLayoutEffect(() => {
                G.current = e;
            }, [e]);
            let L = r.useCallback((e, t) => {
                    let n = G.current,
                        r = l.current,
                        g = i.current.get(e);
                    if (null == r || null == g) return;
                    let y = r.getBoundingClientRect(),
                        x = parseFloat(getComputedStyle(r).columnGap);
                    h.current = Number.isFinite(x) ? x : 0;
                    let C = [];
                    n.forEach((e) => {
                        let t = i.current.get(e.id);
                        null != t && C.push({ id: e.id, node: t });
                    });
                    let A = new Map();
                    C.forEach((e) => {
                        let { node: t } = e;
                        return A.set(t, t.getBoundingClientRect());
                    });
                    let E = a.current;
                    (null != E && A.set(E, E.getBoundingClientRect()),
                        A.forEach((e, t) => {
                            ((t.style.position = "absolute"),
                                (t.style.boxSizing = "border-box"),
                                (t.style.left = `${e.left - y.left}px`),
                                (t.style.top = `${e.top - y.top}px`),
                                (t.style.width = `${e.width}px`),
                                (t.style.height = `${e.height}px`),
                                (t.style.margin = "0"));
                        }));
                    let R = Z.Ay.useReducedMotion,
                        v = [],
                        M = 1 / 0,
                        k = n.find((t) => t.id === e)?.pinned === !0,
                        N = 1 / 0,
                        S = -1 / 0;
                    (C.forEach((t) => {
                        let { id: l, node: r } = t,
                            i = A.get(r);
                        if (null == i) return;
                        let a = i.left - y.left;
                        if (
                            ((M = Math.min(M, a)),
                            n.find((e) => e.id === l)?.pinned === k &&
                                ((N = Math.min(N, a)), (S = Math.max(S, a + i.width))),
                            l === e)
                        ) {
                            f.current = i.width;
                            return;
                        }
                        (R || (r.style.transition = "left 150ms ease-out"),
                            v.push({ node: r, size: i.width, center: a + i.width / 2 }));
                    }),
                        (c.current = v),
                        (d.current = Number.isFinite(M) ? M : 0),
                        (o.current = t));
                    let w = parseFloat(g.style.left);
                    u.current = w;
                    let j = Number.isFinite(N) ? N : w,
                        T = Number.isFinite(S) ? S : w + f.current;
                    ((m.current = Math.min(j, w)),
                        (p.current = Math.max(T - f.current, w)),
                        (b.current = n.findIndex((t) => t.id === e)),
                        (I.current = w),
                        (s.current = e),
                        (g.style.zIndex = "1"),
                        (g.style.boxShadow = "var(--shadow-high)"));
                }, []),
                V = r.useCallback((e, t) => {
                    if (s.current !== e) return;
                    let n = i.current.get(e);
                    if (null == n) return;
                    let l = Math.min(Math.max(u.current + t - o.current, m.current), p.current);
                    n.style.left = `${l}px`;
                    let r = c.current,
                        a = f.current,
                        g = l + a,
                        y = u.current + a / 2,
                        x = 0;
                    for (let e of r) {
                        let t = e.center > y ? g : l;
                        e.center < t && x++;
                    }
                    let C = h.current,
                        A = d.current,
                        E = A;
                    (r.forEach((e, t) => {
                        (t === x && ((E = A), (A += a + C)), (e.node.style.left = `${A}px`), (A += e.size + C));
                    }),
                        x >= r.length && (E = A),
                        (b.current = x),
                        (I.current = E));
                }, []),
                B = r.useCallback(async () => {
                    let e = s.current;
                    if (null == e) return;
                    let l = i.current.get(e),
                        r = null != l ? parseFloat(l.style.left) : 0 / 0,
                        o = I.current,
                        u = G.current.filter((t) => t.id !== e).map((e) => e.id),
                        d = u.slice(b.current),
                        f = u.slice(0, b.current).reverse(),
                        h = !1,
                        m = function () {
                            let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                            if (h) return;
                            ((h = !0), (n.current = null));
                            let l = g.A.getTabs(),
                                r = l.find((t) => t.id === e),
                                o = l.filter((t) => t.id !== e),
                                u = (e) => o.some((t) => t.id === e && t.pinned === r?.pinned),
                                m = d.find(u),
                                p = f.find(u),
                                b =
                                    null != m
                                        ? o.findIndex((e) => e.id === m)
                                        : null != p
                                          ? o.findIndex((e) => e.id === p) + 1
                                          : o.length,
                                I = () => (0, ex.Aq)(e, b);
                            (t ? (0, e7.flushSync)(I) : I(),
                                i.current.forEach(e8),
                                null != a.current && e8(a.current),
                                (s.current = null),
                                (c.current = []));
                            let y = new Map();
                            (i.current.forEach((e, t) => {
                                G.current.some((e) => e.id === t) && y.set(t, e.getBoundingClientRect().left);
                            }),
                                (x.current = y));
                        };
                    (null == l ||
                        !Number.isFinite(r) ||
                        Z.Ay.useReducedMotion ||
                        ((n.current = m),
                        await t({
                            from: { progress: 0 },
                            to: { progress: 1 },
                            reset: !0,
                            onChange: (e) => {
                                let { progress: t } = e;
                                h || (l.style.left = `${r + (o - r) * t}px`);
                            },
                        })),
                        m());
                }, [t]);
            return {
                stripRef: l,
                registerTabNode: y,
                newTabButtonRef: a,
                handleDragStart: L,
                handleDragMove: V,
                handleDragEnd: B,
                handleCloseStart: O,
                handleStripFocus: P,
                handleStripBlur: _,
            };
        })(e),
        [w, j] = r.useState(() => new Map()),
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
        (w.size > P.current && k(), (P.current = w.size));
    }, [w, k]);
    let _ = r.useCallback((e) => {
            j((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        O = n ? eA.intl.formatToPlainString(eA.t["I8l3Z+"], { count: m }) : void 0,
        G = 1 === e.length,
        L = [...e];
    return (
        w.forEach((e) => {
            let { tab: t, index: n } = e;
            return L.splice(Math.min(n, L.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: C,
            className: te.$,
            role: "group",
            "aria-label": eA.intl.string(eA.t.es0PkU),
            onFocus: N,
            onBlur: S,
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                L.map((e) =>
                    (0, l.jsx)(
                        ew,
                        {
                            tab: e,
                            isActive: e.id === t,
                            isOnlyTab: G,
                            isExiting: w.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === b,
                            registerTabNode: A,
                            onDragStart: R,
                            onDragMove: v,
                            onDragEnd: M,
                            onExited: _,
                        },
                        e.id,
                    ),
                ),
                (0, l.jsxs)("div", {
                    ref: E,
                    className: te.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(a.Y, {
                            targetElementRef: E,
                            shouldShow: I,
                            onRequestClose: u.jD,
                            position: "bottom",
                            align: "left",
                            animation: a.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(e6, { returnFocusRef: x }),
                            children: () =>
                                (0, l.jsx)(o.A, {
                                    ref: x,
                                    icon: s.PlusLargeIcon,
                                    size: "xs",
                                    onClick: tt,
                                    disabled: null != O,
                                    selected: I,
                                    "aria-expanded": y ? I : void 0,
                                    "aria-haspopup": y ? "dialog" : void 0,
                                    tooltip: O ?? eA.intl.string(eA.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == O ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(ez, { targetElementRef: E, suppressed: I, onOpenNewTab: tt }),
                    ],
                }),
            ],
        })
    );
}
