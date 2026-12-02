(n.r(t), n.d(t, { default: () => e6 }));
var l = n(477900),
    r = n(582128),
    i = n(855986),
    a = n(265872),
    s = n(663341),
    u = n(189252),
    o = n(793322),
    c = n(174768),
    d = n(309010),
    f = n(253400),
    h = n(300259),
    g = n(442325),
    m = n(716099),
    p = n(858760),
    b = n(503698),
    x = n.n(b),
    y = n(574381),
    A = n(646514),
    C = n(214947),
    I = n(34188),
    E = n(577473),
    N = n(403581),
    v = n(27232),
    R = n(183623),
    k = n(983851),
    M = n(264701),
    j = n(329921),
    w = n(866665),
    D = n(939249),
    S = n(365199),
    T = n(789645),
    P = n(366605),
    L = n(834730),
    _ = n(812993),
    O = n(442433),
    G = n(775602),
    B = n(963027),
    z = n(571694),
    U = n(47167),
    F = n(475889),
    $ = n(713654),
    H = n(693879),
    q = n(5180),
    V = n(682163),
    K = n(365571),
    X = n(616356),
    Y = n(470710),
    J = n(734057),
    W = n(71393),
    Q = n(218461),
    Z = n(994500),
    ee = n(741961),
    et = n(543465),
    en = n(287809),
    el = n(114129);
(n(753502), n(712960));
var er = n(652215),
    ei = n(792996),
    ea = n(133281);
let es = {
    [er.BVt.FRIENDS]: C.FriendsIcon,
    [er.BVt.COLLECTIBLES_SHOP]: I.ShopIcon,
    [er.BVt.QUEST_HOME]: E.QuestsIcon,
    [er.BVt.APPLICATION_STORE]: N.NitroWheelIcon,
};
function eu(e) {
    e?.querySelector(`.${CSS.escape(ea.eg)}[aria-current="page"]`)?.focus();
}
let eo = new Map(),
    ec = new Set(),
    ed = !1;
function ef(e) {
    let { channel: t } = e,
        n = (0, F.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: ea.XE,
              children: (0, l.jsx)(H.z, { textColor: "text-feedback-positive", entry: { start: n } }),
          });
}
let eh = r.memo(function (e) {
    let {
            tab: t,
            isActive: a,
            isOnlyTab: s,
            isExiting: u,
            isConnectedVoiceChannel: o,
            registerTabNode: c,
            onDragStart: d,
            onDragMove: f,
            onDragEnd: m,
            onExited: p,
        } = e,
        b = (0, i.bG)([G.Ay], () => G.Ay.useReducedMotion),
        [C, I] = r.useState(() => (ed || ((ed = !0), g.A.getTabs().forEach((e) => ec.add(e.id))), !ec.has(t.id) && !b));
    (r.useEffect(() => {
        ec.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!C) return;
            let e = setTimeout(() => I(!1), 150);
            return () => clearTimeout(e);
        }, [C]));
    let E = (0, i.bG)([J.A], () => ("channel" === t.kind ? J.A.getChannel(t.channelId) : null), [t]),
        N = (0, i.bG)([W.A], () => ("channel" === t.kind ? W.A.getGuild(t.guildId) : null), [t]),
        F = (0, i.bG)([en.default], () => (null != E && E.isDM() ? en.default.getUser(E.getRecipientId()) : null), [E]),
        H = (0, U.Ay)(E),
        er = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != er && null != H && eo.set(er, H);
    }, [er, H]);
    let eh = "route" === t.kind ? t.routeLabel : (H ?? eo.get(t.channelId) ?? ei.intl.string(ei.t.zLZPmk)),
        eg = r.useCallback(() => {
            (0, el.ZD)(t.id, "tab_click");
        }, [t.id]),
        em = r.useCallback(
            (e) => {
                0 !== e.button || ((0, y.cX)() && e.ctrlKey) || eg();
            },
            [eg],
        ),
        ep = r.useCallback(
            (e) => {
                0 === e.detail && eg();
            },
            [eg],
        ),
        eb = r.useCallback(
            (e) => {
                u || s || (0, el.f5)(t.id, e);
            },
            [u, s, t.id],
        );
    r.useEffect(() => {
        if (!u) return;
        if (b) return void p(t.id);
        let e = setTimeout(() => p(t.id), 150);
        return () => clearTimeout(e);
    }, [u, b, p, t.id]);
    let ex = r.useCallback((e) => {
            1 === e.button && e.preventDefault();
        }, []),
        ey = r.useCallback(
            (e) => {
                1 === e.button && (e.preventDefault(), eb("middle_click"));
            },
            [eb],
        ),
        [eA, eC] = r.useState(!1),
        eI = r.useCallback(
            (e, t) => {
                (eC(!0), d(e, t));
            },
            [d],
        ),
        eE = r.useCallback(() => {
            (eC(!1), m());
        }, [m]),
        {
            nodeRef: eN,
            handlePointerDown: ev,
            handlePointerMove: eR,
            handlePointerUp: ek,
            handleClickCapture: eM,
        } = (function (e) {
            let { itemId: t, onDragStart: n, onDragMove: l, onDragEnd: i } = e,
                a = r.useRef(null),
                s = r.useRef(null),
                u = r.useRef(!1),
                o = r.useCallback((e) => {
                    0 === e.button &&
                        ((u.current = !1),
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
                handlePointerDown: o,
                handlePointerMove: c,
                handlePointerUp: r.useCallback(
                    (e) => {
                        let t = s.current;
                        null != t &&
                            t.pointerId === e.pointerId &&
                            ((s.current = null), t.dragging && ((u.current = !0), i()));
                    },
                    [i],
                ),
                handleClickCapture: r.useCallback((e) => {
                    u.current && ((u.current = !1), e.preventDefault(), e.stopPropagation());
                }, []),
            };
        })({ itemId: t.id, onDragStart: eI, onDragMove: f, onDragEnd: eE }),
        ej = r.useCallback(
            (e) => {
                ((eN.current = e), c(t.id, e));
            },
            [eN, c, t.id],
        ),
        ew = r.useCallback(
            (e) => {
                (0, O.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) =>
                        (0, l.jsx)(e, {
                            ...n,
                            tab: t,
                            isOnlyTab: s,
                            onRequestClose: () => {
                                let e = eN.current?.parentElement;
                                (eb("context_menu"),
                                    requestAnimationFrame(() => {
                                        let t = document.activeElement;
                                        (null == t || t === document.body || e?.contains(t) === !0) && eu(e);
                                    }));
                            },
                        });
                });
            },
            [t, s, eb, eN],
        ),
        eD = r.useRef(!1);
    r.useLayoutEffect(() => {
        let e = eN.current;
        u &&
            null != e &&
            (e.contains(document.activeElement) || (eD.current && document.activeElement === document.body)) &&
            eu(e.parentElement);
    }, [u, eN]);
    let {
            mentionCount: eS,
            isLowImportanceMention: eT,
            showUnreadDot: eP,
        } = (0, i.cf)(
            [Q.Ay, et.Ay],
            () => {
                if ("channel" !== t.kind || a)
                    return { mentionCount: 0, isLowImportanceMention: !1, showUnreadDot: !1 };
                let e = Q.Ay.getMentionCount(t.channelId),
                    n = et.Ay.isGuildOrCategoryOrChannelMuted(t.guildId, t.channelId);
                return {
                    mentionCount: e,
                    isLowImportanceMention: Q.Ay.getIsMentionLowImportance(t.channelId),
                    showUnreadDot: 0 === e && !n && Q.Ay.hasUnread(t.channelId),
                };
            },
            [t, a],
        ),
        eL =
            (0, i.bG)(
                [ee.A, en.default, Z.A],
                () => {
                    if ("channel" !== t.kind || a) return !1;
                    let e = en.default.getCurrentUser()?.id;
                    for (let n in ee.A.getTypingUsers(t.channelId)) {
                        let t = en.default.getUser(n);
                        if (null != t && t.id !== e && !Z.A.isBlockedOrIgnored(t.id)) return !0;
                    }
                    return !1;
                },
                [t, a],
            ) && 0 === eS,
        e_ = eP && !eL,
        eO = (0, i.bG)(
            [X.A],
            () => "channel" === t.kind && X.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eG = (0, i.bG)(
            [Y.A],
            () => (o && "channel" === t.kind && Y.A.isCallActive(t.channelId) ? Y.A.getMessageId(t.channelId) : null),
            [o, t],
        ),
        eB = null;
    if ("route" === t.kind) {
        let e = es[t.routePath];
        null != e && (eB = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: ea.NR }));
    } else if ((0, q.ai)(t.guildId))
        eB = (0, l.jsx)(v.StarIcon, { size: "sm", color: "currentColor", className: ea.NR });
    else if (null != N) eB = (0, l.jsx)(V.Ay, { guild: N, size: V.Ay.Sizes.SMOL, active: !0, className: ea.$f });
    else if (null != E && (E.isDM() || E.isGroupDM())) {
        let e = null != F ? F.getAvatarURL(void 0, 18) : (0, z.Y)(E, 18);
        null != e && (eB = (0, l.jsx)("img", { className: ea.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let ez = null;
    o && null != E && E.isPrivate()
        ? (ez = eO ? R.ScreenArrowIcon : k.VoiceNormalIcon)
        : "channel" === t.kind && null != N && null != E && (ez = (0, $.gU)(E, null, { stream: eO }));
    let eU = [
            null != E ? (0, B.Ay)({ channel: E, unread: eP, mentionCount: eS, isOngoingCall: null != eG }) : eh,
            o ? ei.intl.string(ei.t["LV+CXH"]) : null,
            eO ? ei.intl.string(ei.t.dI3q4h) : null,
            eL ? ei.intl.string(ei.t.NcD0yW) : null,
        ]
            .filter((e) => null != e)
            .join(", "),
        eF = t.pinned ? ei.intl.formatToPlainString(ei.t["GyrJO+"], { tabLabel: eU }) : eU,
        e$ = null != N ? ei.intl.formatToPlainString(ei.t.gT4jAr, { channelName: eh, guildName: N.name }) : eh,
        eH = null;
    return (
        (!s || t.pinned || eL || e_) &&
            (eH = (0, l.jsxs)(l.Fragment, {
                children: [
                    eL &&
                        (0, l.jsx)("span", {
                            className: ea.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(M.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    e_ &&
                        (0, l.jsx)("span", {
                            className: ea.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(j.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)(w.m, {
                              position: "bottom",
                              text: ei.intl.string(ei.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)(D.D, {
                                  className: ea.Pu,
                                  onClick: ew,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ei.intl.formatToPlainString(ei.t.vhrMct, { channelName: eh }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(S.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : !s &&
                          (0, l.jsx)(w.m, {
                              position: "bottom",
                              text: ei.intl.string(ei.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)(D.D, {
                                  className: ea.Pu,
                                  onClick: (e) => {
                                      ((eD.current = e.currentTarget === document.activeElement), eb("close_button"));
                                  },
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ei.intl.formatToPlainString(ei.t["A/PzIa"], { channelName: eh }),
                                  children: (0, l.jsx)(T.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: ej,
            className: x()(ea.Mf, {
                [ea.yR]: a && !s,
                [ea.MY]: C,
                [ea.nE]: u,
                [ea.y7]: t.pinned,
                [ea.Z5]: !a && (eS > 0 || eP),
                [ea.zL]: null != eH,
            }),
            onPointerDown: ev,
            onPointerMove: eR,
            onPointerUp: ek,
            onPointerCancel: ek,
            onClickCapture: eM,
            onContextMenu: ew,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)(w.m, {
                    position: "bottom",
                    text: e$,
                    delay: 500,
                    shouldShow: !eA && !u,
                    ariaHidden: null == N,
                    children: (0, l.jsx)(D.D, {
                        className: ea.eg,
                        onPointerDown: em,
                        onMouseDown: ex,
                        onClick: ep,
                        onAuxClick: ey,
                        "aria-label": eF,
                        "aria-current": a ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: ea.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(P.PinIcon, { size: "sm", color: "currentColor", className: ea.Ne }),
                                (0, l.jsxs)("span", {
                                    className: ea.ez,
                                    children: [
                                        !t.pinned && eB,
                                        (0, l.jsxs)("span", {
                                            className: ea.Om,
                                            children: [
                                                null != ez &&
                                                    (0, l.jsx)(ez, {
                                                        size: "xs",
                                                        color: "currentColor",
                                                        className: x()(ea.j1, { [ea.Av]: o }),
                                                    }),
                                                (0, l.jsx)(L.E, {
                                                    variant: "body-sm/medium",
                                                    color: "none",
                                                    className: ea.HA,
                                                    children: eh,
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
                    className: ea.Pq,
                    children: [
                        eS > 0 &&
                            (0, l.jsx)("span", {
                                className: ea.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(_.hV, {
                                    count: eS,
                                    color: eT
                                        ? A.A.colors.BACKGROUND_MOD_STRONG.css
                                        : A.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        o && null != E && E.isGuildVocal() && 0 === eS && !eL && !eP && (0, l.jsx)(ef, { channel: E }),
                        null != eG &&
                            0 === eS &&
                            !eL &&
                            !eP &&
                            (0, l.jsx)(K.A, { callMessageId: eG, className: ea.XE }),
                        eH,
                    ],
                }),
            ],
        })
    );
});
var eg = n(621466),
    em = n(554146),
    ep = n(195118),
    eb = n(31188),
    ex = n(916845),
    ey = n(890856),
    eA = n(805251),
    eC = n(534514),
    eI = n(263775),
    eE = n(49999),
    eN = n(394175);
function ev(e) {
    let { targetElementRef: t, suppressed: n, onOpenNewTab: i } = e,
        [a, s] = (0, eI.kn)([em.M.CHANNEL_TABS_UPSELL_POPOVER]),
        u = r.useId(),
        o = a === em.M.CHANNEL_TABS_UPSELL_POPOVER,
        c = r.useEffectEvent((e) => {
            let n = t.current;
            null != n && (0, eg.vq)(e.target, Node) && n.contains(e.target) && s(eE.i.TAKE_ACTION);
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
        s(null == e || "user:explicit" === e || "user:escape" === e ? eE.i.USER_DISMISS : eE.i.AUTO_DISMISS);
    }
    return (0, l.jsx)(ep.x, {
        targetElementRef: t,
        shouldShow: !n,
        position: "bottom",
        onRequestClose: (e, t) => d(t),
        children: (0, l.jsxs)(ey.s, {
            className: eN.vk,
            "aria-label": ei.intl.string(ei.t.GR7NIF),
            "aria-describedby": u,
            onClick: function () {
                (s(eE.i.TAKE_ACTION), i());
            },
            children: [
                (0, l.jsx)(ex.q, {
                    onClick: (e) => {
                        (e.stopPropagation(), d("user:explicit"));
                    },
                }),
                (0, l.jsxs)("div", {
                    className: eN.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: eN.qS,
                            children: (0, l.jsx)(eA.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(eC.D, { variant: "heading-sm/semibold", children: ei.intl.string(ei.t.lJzCAB) }),
                        (0, l.jsx)(L.E, {
                            id: u,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: ei.intl.string(ei.t.wSX6N3),
                        }),
                    ],
                }),
                (0, l.jsx)(eb.F, {}),
            ],
        }),
    });
}
n(321073);
var eR = n(765178),
    ek = n(305866),
    eM = n(683438),
    ej = n(95362),
    ew = n(662090),
    eD = n(280157),
    eS = n(320264),
    eT = n(319593),
    eP = n(576705);
function eL(e) {
    switch (e.type) {
        case ew.rD.TEXT_CHANNEL:
        case ew.rD.VOICE_CHANNEL:
        case ew.rD.GROUP_DM:
        case ew.rD.DM:
        case ew.rD.USER:
        case ew.rD.GUILD:
            return !0;
        case ew.rD.IN_APP_NAVIGATION:
            return !o.Pc.has(e.record.type);
        case ew.rD.LINK:
            return null == e.record.inviteCode;
        default:
            return !1;
    }
}
var e_ = n(254838),
    eO = n(458294),
    eG = n(290863),
    eB = n(607567);
function ez(e) {
    let { channel: t, ...n } = e,
        {
            unread: r,
            mentions: a,
            isMentionLowImportance: s,
            category: u,
        } = (0, i.cf)(
            [Q.Ay, J.A],
            () => ({
                unread: Q.Ay.hasUnread(t.id),
                mentions: Q.Ay.getMentionCount(t.id),
                isMentionLowImportance: Q.Ay.getIsMentionLowImportance(t.id),
                category: J.A.getChannel(t.parent_id),
            }),
            [t],
        );
    return (0, l.jsx)(eS.c3, {
        ...n,
        channel: t,
        unread: r,
        mentions: a,
        isMentionLowImportance: s,
        category: u,
        showGuildIcon: !0,
    });
}
function eU(e) {
    let { channel: t, ...n } = e,
        r = (0, i.bG)([eB.Ay], () => (null != t.guild_id ? eB.Ay.getVoiceStates(t.guild_id)[t.id] : void 0), [t]);
    return (0, l.jsx)(eS.c3, { ...n, channel: t, voiceStates: r, showGuildIcon: !0 });
}
function eF(e) {
    let { guild: t, ...n } = e,
        r = (0, i.bG)([eO.default], () => eO.default.hasUnread(t.id), [t]);
    return (0, l.jsx)(eS.OS, { ...n, guild: t, unread: r, inlineLabel: ei.intl.string(ei.t["5qyruI"]) });
}
function e$(e) {
    let { channel: t, ...n } = e,
        { mentions: r, status: a } = (0, i.cf)(
            [Q.Ay, eG.A],
            () => {
                let e = eG.A.getState().statuses;
                return {
                    mentions: Q.Ay.getMentionCount(t.id),
                    status: t.recipients?.some((t) => e[t] === er.clD.ONLINE) ? er.clD.ONLINE : null,
                };
            },
            [t],
        );
    return (0, l.jsx)(eS.nG, { ...n, channel: t, mentions: r, status: a });
}
function eH(e) {
    let { user: t, comparator: n, ...r } = e,
        {
            mentions: a,
            status: s,
            isMobile: u,
        } = (0, i.cf)(
            [J.A, Q.Ay, eG.A],
            () => {
                let e = J.A.getDMFromUserId(t.id);
                return {
                    mentions: null != e ? Q.Ay.getMentionCount(e) : 0,
                    status: eG.A.getStatus(t.id),
                    isMobile: eG.A.isMobileOnline(t.id),
                };
            },
            [t],
        );
    return (0, l.jsx)(eS.KJ, { ...r, user: t, comparator: n, mentions: a, status: s, isMobile: u });
}
function eq(e) {
    let { result: t, ...n } = e;
    switch (t.type) {
        case ew.rD.TEXT_CHANNEL:
            return (0, l.jsx)(ez, { ...n, channel: t.record });
        case ew.rD.VOICE_CHANNEL:
            return (0, l.jsx)(eU, { ...n, channel: t.record });
        case ew.rD.GUILD:
            return (0, l.jsx)(eF, { ...n, guild: t.record });
        case ew.rD.GROUP_DM:
            return (0, l.jsx)(e$, { ...n, channel: t.record });
        case ew.rD.USER:
            return (0, l.jsx)(eH, { ...n, user: t.record, comparator: t.comparator });
        case ew.rD.IN_APP_NAVIGATION:
            return (0, l.jsx)(eS.vw, { ...n, navigationRecord: t.record });
        default:
            return null;
    }
}
var eV = n(746080),
    eK = n(492652);
function eX(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === ew.rD.HEADER ? -1 : n++ }));
}
function eY(e) {
    let { id: t, children: n } = e;
    return (0, l.jsx)("div", {
        className: eK.wx,
        id: t,
        role: "presentation",
        children: (0, l.jsx)(L.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: n }),
    });
}
function eJ(e) {
    let { returnFocusRef: t } = e,
        n = r.useId(),
        a = r.useId(),
        s = r.useRef(null),
        u = r.useRef(null);
    r.useLayoutEffect(() => {
        u.current = t.current;
    }, [t]);
    let [f, h] = r.useState(""),
        [m, p] = r.useState(null),
        [b, x] = r.useState(!0),
        y = (0, i.bG)([c.A], () => c.A.getProps().results),
        A = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        C = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().map((e) => {
                let { channelId: t } = e;
                return t;
            }),
        ),
        I = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        E = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        N = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        v = r.useMemo(() => [...new Set([...A, ...C, ...E])], [A, C, E]),
        R = (0, i.yK)(
            [J.A, W.A, eP.A, Z.A],
            () =>
                v.filter((e) => {
                    if ((0, eV.jq)(e)) return !1;
                    let t = J.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !Z.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != W.A.getGuild(t.getGuildId()) &&
                              eP.A.can(er.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [v],
        ),
        k = r.useMemo(() => {
            let e = new Set(R);
            for (let t of I) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != N && e.delete(N);
            let n = t(A),
                l = t(C),
                r = 0 === n.length || 0 === l.length ? t(E) : [];
            return [
                { section: "frequently_opened", title: ei.intl.string(ei.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: ei.intl.string(ei.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: ei.intl.string(ei.t["80lOZ1"]), channelIds: r },
            ];
        }, [R, I, N, A, C, E]),
        M = "" !== f.trim(),
        j = r.useMemo(
            () =>
                M
                    ? eX("search", y.filter(eL))
                    : k.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eD.A)(e) ?? []);
                          return r.length > 0 ? eX(t, [(0, ew.jF)(n), ...r]) : [];
                      }),
            [M, y, k],
        ),
        w = r.useMemo(() => j.map((e) => e.result), [j]),
        D = Math.min(m ?? (0, ew.Vv)(ew.vB.DOWN, -1, w), j.length - 1),
        S = f.trim(),
        T = M ? j.length : 0;
    function P(e) {
        (h(e), p(null), (0, o.$P)(e), s.current?.focus());
    }
    function _(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, e_.H)()
            ? ((u.current = null),
              (0, o.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, o.jD)();
    }
    return (
        r.useEffect(() => {
            if ("" === S) return;
            let e = setTimeout(() => {
                eR.O.announce(
                    T > 0
                        ? ei.intl.formatToPlainString(ei.t.S9BDBg, { count: T })
                        : ei.intl.formatToPlainString(ei.t.AqkHKJ, { query: S }),
                );
            }, 500);
            return () => clearTimeout(e);
        }, [S, T]),
        (0, l.jsxs)(ek.l, {
            className: eK.SW,
            "aria-label": ei.intl.string(ei.t.GR7NIF),
            returnRef: u,
            onMouseMove: () => x(!1),
            children: [
                (0, l.jsx)(eM.I, {
                    ref: s,
                    query: f,
                    onChange: P,
                    onClear: () => P(""),
                    onKeyDown: (e) => {
                        (x(!0),
                            (0, eT.W)(e, {
                                query: f,
                                results: w,
                                selectedIndex: D,
                                onSearch: P,
                                onDismiss: o.jD,
                                onSelectIndex: p,
                                onPick: () => _(j[D]),
                            }));
                    },
                    placeholder: ei.intl.string(ei.t["++zIVN"]),
                    "aria-label": ei.intl.string(ei.t["++zIVN"]),
                    autoComplete: "off",
                    autoFocus: !0,
                    inputProps: {
                        role: "combobox",
                        "aria-controls": j.length > 0 ? n : void 0,
                        "aria-describedby": 0 !== j.length || M ? void 0 : a,
                        "aria-expanded": j.length > 0,
                        "aria-activedescendant": null != j[D] ? `${n}-${D}` : void 0,
                        "aria-autocomplete": "list",
                        spellCheck: !1,
                    },
                }),
                j.length > 0
                    ? (0, l.jsx)(ej.Ip, {
                          id: n,
                          role: "listbox",
                          tabIndex: -1,
                          "aria-label": ei.intl.string(ei.t.KsjOJI),
                          className: eK.p_,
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
                                                  className: eK.Os,
                                                  children: [
                                                      (0, l.jsx)(eY, { id: t.headerId, children: t.title }),
                                                      t.children,
                                                  ],
                                              },
                                              t.key,
                                          ),
                                      ),
                                      (t = null));
                              }
                              return (
                                  j.forEach((i, a) => {
                                      if (i.result.type === ew.rD.HEADER) {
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
                                                  focused: t === D,
                                                  onClick: () => _(e),
                                                  onMouseEnter: () => {
                                                      b || p(t);
                                                  },
                                                  onFocus: (e) => {
                                                      b && e.scrollIntoView({ block: "nearest" });
                                                  },
                                              };
                                          return r.type === ew.rD.LINK
                                              ? (0, l.jsx)(eS.N_, { link: r.record, ...a }, i)
                                              : (0, l.jsx)(eq, { result: r, ...a }, i);
                                      })(i, a);
                                      null != t ? t.children.push(s) : e.push(s);
                                  }),
                                  r(),
                                  e
                              );
                          })(),
                      })
                    : (0, l.jsx)("div", {
                          className: eK.p$,
                          id: a,
                          children: (0, l.jsx)(L.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              children: M
                                  ? ei.intl.formatToPlainString(ei.t.AqkHKJ, { query: S })
                                  : ei.intl.string(ei.t["6HQ6PJ"]),
                          }),
                      }),
            ],
        })
    );
}
var eW = n(333007),
    eQ = n(717421);
function eZ(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function e0(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function e1(e) {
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
function e3() {
    (0, m.k)("new_tab_button");
}
function e6() {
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
        x = (0, i.bG)([c.A], () => c.A.isTabPicker()),
        y = "popout" === p.Ay.useConfig({ location: "ChannelTabBar" }).newTabExperience,
        A = r.useRef(null),
        {
            stripRef: C,
            registerTabNode: I,
            newTabButtonRef: E,
            handleDragStart: N,
            handleDragMove: v,
            handleDragEnd: R,
            handleCloseStart: k,
            handleStripFocus: M,
            handleStripBlur: j,
        } = (function (e) {
            let [, t] = (0, eQ.z)(() => ({ progress: 0, config: { duration: 150 } })),
                n = r.useRef(null);
            r.useEffect(() => () => n.current?.(!1), []);
            let l = r.useRef(null),
                i = r.useRef(new Map()),
                a = r.useRef(null),
                s = r.useRef(null),
                u = r.useRef(0),
                o = r.useRef(0),
                c = r.useRef([]),
                d = r.useRef(0),
                f = r.useRef(0),
                h = r.useRef(0),
                m = r.useRef(0),
                p = r.useRef(0),
                b = r.useRef(0),
                x = r.useRef(0),
                y = r.useCallback((e, t) => {
                    null != t ? i.current.set(e, t) : i.current.delete(e);
                }, []),
                A = r.useRef(new Map()),
                C = e.map((e) => e.id).join(",");
            r.useLayoutEffect(() => {
                if (null != s.current) return;
                let e = i.current,
                    t = A.current;
                e.forEach((e) => {
                    ((e.style.transition = ""), (e.style.transform = ""));
                });
                let n = "" === C ? [] : C.split(","),
                    l = new Map();
                if (
                    (e.forEach((e, t) => {
                        n.includes(t) && l.set(t, e.getBoundingClientRect().left);
                    }),
                    t.size === n.length && n.every((e) => t.has(e)) && !G.Ay.useReducedMotion)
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
                A.current = l;
            }, [C]);
            let I = r.useRef(!1),
                E = r.useRef(!1),
                N = r.useRef(new Map()),
                v = r.useCallback(() => {
                    let e = new Map();
                    return (
                        N.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), eZ(t, e));
                        }),
                        N.current.clear(),
                        e
                    );
                }, []),
                R = r.useCallback((e) => {
                    if (G.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), eZ(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), eZ(e, n));
                            let t = setTimeout(() => {
                                (N.current.delete(e), (e.style.transition = ""), e0(e));
                            }, 150);
                            N.current.set(e, t);
                        }
                    }
                }, []);
            r.useEffect(() => {
                let e = N.current;
                return () => e.forEach((e) => clearTimeout(e));
            }, []);
            let k = r.useRef(null),
                M = r.useCallback(
                    function () {
                        let { animate: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        ((E.current = !1), k.current?.abort(), (k.current = null), v());
                        let t = new Map();
                        (i.current.forEach((e) => t.set(e, e.getBoundingClientRect().width)),
                            i.current.forEach(e0),
                            e && R(t));
                    },
                    [v, R],
                ),
                j = r.useCallback(
                    (e) => {
                        let t = l.current;
                        if (null == t) return;
                        let n = t.getBoundingClientRect(),
                            r =
                                e.clientX >= n.left - 32 &&
                                e.clientX <= n.right + 32 &&
                                e.clientY >= n.top - 32 &&
                                e.clientY <= n.bottom + 32;
                        r !== I.current && ((I.current = r), r || M());
                    },
                    [M],
                ),
                w = r.useCallback(() => M({ animate: !1 }), [M]),
                D = r.useCallback(() => M(), [M]),
                S = r.useCallback(() => {
                    if (((E.current = !0), null == k.current)) {
                        k.current = new AbortController();
                        let { signal: e } = k.current;
                        (window.addEventListener("mousemove", j, { signal: e }),
                            window.addEventListener("resize", w, { signal: e }),
                            window.addEventListener("blur", D, { signal: e }));
                    }
                    v();
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => eZ(t, e)));
                }, [v, j, w, D]);
            r.useEffect(() => () => k.current?.abort(), []);
            let T = r.useRef(!1),
                P = r.useCallback((e) => {
                    (0, eg.vq)(e.target, Element) &&
                        e.currentTarget.contains(e.target) &&
                        (T.current = e.target.matches(":focus-visible"));
                }, []),
                L = r.useCallback(
                    (e) => {
                        let t = e.currentTarget;
                        if (
                            !(0, eg.vq)(e.target, Node) ||
                            !t.contains(e.target) ||
                            ((0, eg.vq)(e.relatedTarget, Node) && t.contains(e.relatedTarget))
                        )
                            return;
                        let n = T.current;
                        ((T.current = !1), E.current && n && M());
                    },
                    [M],
                ),
                _ = r.useCallback(() => {
                    let e = l.current,
                        t = null != e && e.matches(":hover");
                    ((I.current = t), t && S());
                }, [S]),
                O = r.useRef(e);
            r.useLayoutEffect(() => {
                O.current = e;
            }, [e]);
            let B = r.useCallback((e, t) => {
                    let n = O.current,
                        r = l.current,
                        g = i.current.get(e);
                    if (null == r || null == g) return;
                    let y = r.getBoundingClientRect(),
                        A = parseFloat(getComputedStyle(r).columnGap);
                    h.current = Number.isFinite(A) ? A : 0;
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
                    let E = a.current;
                    (null != E && I.set(E, E.getBoundingClientRect()),
                        I.forEach((e, t) => {
                            ((t.style.position = "absolute"),
                                (t.style.boxSizing = "border-box"),
                                (t.style.left = `${e.left - y.left}px`),
                                (t.style.top = `${e.top - y.top}px`),
                                (t.style.width = `${e.width}px`),
                                (t.style.height = `${e.height}px`),
                                (t.style.margin = "0"));
                        }));
                    let N = G.Ay.useReducedMotion,
                        v = [],
                        R = 1 / 0,
                        k = n.find((t) => t.id === e)?.pinned === !0,
                        M = 1 / 0,
                        j = -1 / 0;
                    (C.forEach((t) => {
                        let { id: l, node: r } = t,
                            i = I.get(r);
                        if (null == i) return;
                        let a = i.left - y.left;
                        if (
                            ((R = Math.min(R, a)),
                            n.find((e) => e.id === l)?.pinned === k &&
                                ((M = Math.min(M, a)), (j = Math.max(j, a + i.width))),
                            l === e)
                        ) {
                            f.current = i.width;
                            return;
                        }
                        (N || (r.style.transition = "left 150ms ease-out"),
                            v.push({ node: r, size: i.width, center: a + i.width / 2 }));
                    }),
                        (c.current = v),
                        (d.current = Number.isFinite(R) ? R : 0),
                        (u.current = t));
                    let w = parseFloat(g.style.left);
                    o.current = w;
                    let D = Number.isFinite(M) ? M : w,
                        S = Number.isFinite(j) ? j : w + f.current;
                    ((m.current = Math.min(D, w)),
                        (p.current = Math.max(S - f.current, w)),
                        (b.current = n.findIndex((t) => t.id === e)),
                        (x.current = w),
                        (s.current = e),
                        (g.style.zIndex = "1"),
                        (g.style.boxShadow = "var(--shadow-high)"));
                }, []),
                z = r.useCallback((e, t) => {
                    if (s.current !== e) return;
                    let n = i.current.get(e);
                    if (null == n) return;
                    let l = Math.min(Math.max(o.current + t - u.current, m.current), p.current);
                    n.style.left = `${l}px`;
                    let r = c.current,
                        a = f.current,
                        g = l + a,
                        y = o.current + a / 2,
                        A = 0;
                    for (let e of r) {
                        let t = e.center > y ? g : l;
                        e.center < t && A++;
                    }
                    let C = h.current,
                        I = d.current,
                        E = I;
                    (r.forEach((e, t) => {
                        (t === A && ((E = I), (I += a + C)), (e.node.style.left = `${I}px`), (I += e.size + C));
                    }),
                        A >= r.length && (E = I),
                        (b.current = A),
                        (x.current = E));
                }, []),
                U = r.useCallback(async () => {
                    let e = s.current;
                    if (null == e) return;
                    let l = i.current.get(e),
                        r = null != l ? parseFloat(l.style.left) : 0 / 0,
                        u = x.current,
                        o = O.current.filter((t) => t.id !== e).map((e) => e.id),
                        d = o.slice(b.current),
                        f = o.slice(0, b.current).reverse(),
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
                                b =
                                    null != m
                                        ? u.findIndex((e) => e.id === m)
                                        : null != p
                                          ? u.findIndex((e) => e.id === p) + 1
                                          : u.length,
                                x = () => (0, el.Aq)(e, b);
                            (t ? (0, eW.flushSync)(x) : x(),
                                i.current.forEach(e1),
                                null != a.current && e1(a.current),
                                (s.current = null),
                                (c.current = []));
                            let y = new Map();
                            (i.current.forEach((e, t) => {
                                O.current.some((e) => e.id === t) && y.set(t, e.getBoundingClientRect().left);
                            }),
                                (A.current = y));
                        };
                    (null == l ||
                        !Number.isFinite(r) ||
                        G.Ay.useReducedMotion ||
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
                newTabButtonRef: a,
                handleDragStart: B,
                handleDragMove: z,
                handleDragEnd: U,
                handleCloseStart: _,
                handleStripFocus: P,
                handleStripBlur: L,
            };
        })(e),
        [w, D] = r.useState(() => new Map()),
        [S, T] = r.useState(e);
    if (S !== e) {
        let t = S.filter((t) => !e.some((e) => e.id === t.id));
        (t.length > 0 &&
            D((e) => {
                let n = new Map(e);
                return (t.forEach((e) => n.set(e.id, { tab: e, index: S.indexOf(e) })), n);
            }),
            T(e));
    }
    let P = r.useRef(0);
    r.useLayoutEffect(() => {
        (w.size > P.current && k(), (P.current = w.size));
    }, [w, k]);
    let L = r.useCallback((e) => {
            D((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        _ = n ? ei.intl.formatToPlainString(ei.t["I8l3Z+"], { count: m }) : void 0,
        O = 1 === e.length,
        B = [...e];
    return (
        w.forEach((e) => {
            let { tab: t, index: n } = e;
            return B.splice(Math.min(n, B.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: C,
            className: e5.$,
            role: "group",
            "aria-label": ei.intl.string(ei.t.es0PkU),
            onFocus: M,
            onBlur: j,
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                B.map((e) =>
                    (0, l.jsx)(
                        eh,
                        {
                            tab: e,
                            isActive: e.id === t,
                            isOnlyTab: O,
                            isExiting: w.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === b,
                            registerTabNode: I,
                            onDragStart: N,
                            onDragMove: v,
                            onDragEnd: R,
                            onExited: L,
                        },
                        e.id,
                    ),
                ),
                (0, l.jsxs)("div", {
                    ref: E,
                    className: e5.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(a.Y, {
                            targetElementRef: E,
                            shouldShow: x,
                            onRequestClose: o.jD,
                            position: "bottom",
                            align: "left",
                            animation: a.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(eJ, { returnFocusRef: A }),
                            children: () =>
                                (0, l.jsx)(u.A, {
                                    ref: A,
                                    icon: s.PlusLargeIcon,
                                    size: "xs",
                                    onClick: e3,
                                    disabled: null != _,
                                    selected: x,
                                    "aria-expanded": y ? x : void 0,
                                    "aria-haspopup": y ? "dialog" : void 0,
                                    tooltip: _ ?? ei.intl.string(ei.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == _ ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(ev, { targetElementRef: E, suppressed: x, onOpenNewTab: e3 }),
                    ],
                }),
            ],
        })
    );
}
