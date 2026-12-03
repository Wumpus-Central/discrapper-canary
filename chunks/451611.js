(n.r(t), n.d(t, { default: () => eY }));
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
    C = n(646514),
    A = n(214947),
    I = n(34188),
    E = n(577473),
    v = n(403581),
    k = n(27232),
    R = n(183623),
    N = n(983851),
    w = n(264701),
    M = n(329921),
    j = n(866665),
    S = n(939249),
    T = n(365199),
    D = n(789645),
    P = n(366605),
    L = n(834730),
    O = n(812993),
    _ = n(442433),
    B = n(775602),
    G = n(963027),
    z = n(571694),
    F = n(47167),
    $ = n(475889),
    U = n(713654),
    q = n(693879),
    H = n(5180),
    V = n(682163),
    K = n(365571),
    X = n(616356),
    Y = n(470710),
    W = n(734057),
    J = n(71393),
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
    [er.BVt.FRIENDS]: A.FriendsIcon,
    [er.BVt.COLLECTIBLES_SHOP]: I.ShopIcon,
    [er.BVt.QUEST_HOME]: E.QuestsIcon,
    [er.BVt.APPLICATION_STORE]: v.NitroWheelIcon,
};
function eu(e) {
    e?.querySelector(`.${CSS.escape(ea.eg)}[aria-current="page"]`)?.focus();
}
let eo = new Map(),
    ec = new Set(),
    ed = !1;
function ef(e) {
    let { channel: t } = e,
        n = (0, $.H)(t);
    return null == n
        ? null
        : (0, l.jsx)("span", {
              className: ea.XE,
              children: (0, l.jsx)(q.z, { textColor: "text-feedback-positive", entry: { start: n } }),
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
        b = (0, i.bG)([B.Ay], () => B.Ay.useReducedMotion),
        [A, I] = r.useState(() => (ed || ((ed = !0), g.A.getTabs().forEach((e) => ec.add(e.id))), !ec.has(t.id) && !b));
    (r.useEffect(() => {
        ec.add(t.id);
    }, [t.id]),
        r.useEffect(() => {
            if (!A) return;
            let e = setTimeout(() => I(!1), 150);
            return () => clearTimeout(e);
        }, [A]));
    let E = (0, i.bG)([W.A], () => ("channel" === t.kind ? W.A.getChannel(t.channelId) : null), [t]),
        v = (0, i.bG)([J.A], () => ("channel" === t.kind ? J.A.getGuild(t.guildId) : null), [t]),
        $ = (0, i.bG)([en.default], () => (null != E && E.isDM() ? en.default.getUser(E.getRecipientId()) : null), [E]),
        q = (0, F.Ay)(E),
        er = "channel" === t.kind ? t.channelId : null;
    r.useEffect(() => {
        null != er && null != q && eo.set(er, q);
    }, [er, q]);
    let eh = "route" === t.kind ? t.routeLabel : (q ?? eo.get(t.channelId) ?? ei.intl.string(ei.t.zLZPmk)),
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
        [eC, eA] = r.useState(!1),
        eI = r.useCallback(
            (e, t) => {
                (eA(!0), d(e, t));
            },
            [d],
        ),
        eE = r.useCallback(() => {
            (eA(!1), m());
        }, [m]),
        {
            nodeRef: ev,
            handlePointerDown: ek,
            handlePointerMove: eR,
            handlePointerUp: eN,
            handleClickCapture: ew,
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
        eM = r.useCallback(
            (e) => {
                ((ev.current = e), c(t.id, e));
            },
            [ev, c, t.id],
        ),
        ej = r.useCallback(
            (e) => {
                (0, _.L3)(e, async () => {
                    let { default: e } = await n.e(99401).then(n.bind(n, 774448));
                    return (n) =>
                        (0, l.jsx)(e, {
                            ...n,
                            tab: t,
                            isOnlyTab: s,
                            onRequestClose: () => {
                                let e = ev.current?.parentElement;
                                (eb("context_menu"),
                                    requestAnimationFrame(() => {
                                        let t = document.activeElement;
                                        (null == t || t === document.body || e?.contains(t) === !0) && eu(e);
                                    }));
                            },
                        });
                });
            },
            [t, s, eb, ev],
        ),
        eS = r.useRef(!1);
    r.useLayoutEffect(() => {
        let e = ev.current;
        u &&
            null != e &&
            (e.contains(document.activeElement) || (eS.current && document.activeElement === document.body)) &&
            eu(e.parentElement);
    }, [u, ev]);
    let {
            mentionCount: eT,
            isLowImportanceMention: eD,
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
            ) && 0 === eT,
        eO = eP && !eL,
        e_ = (0, i.bG)(
            [X.A],
            () => "channel" === t.kind && X.A.getAllApplicationStreamsForChannel(t.channelId).length > 0,
            [t],
        ),
        eB = (0, i.bG)(
            [Y.A],
            () => (o && "channel" === t.kind && Y.A.isCallActive(t.channelId) ? Y.A.getMessageId(t.channelId) : null),
            [o, t],
        ),
        eG = null;
    if ("route" === t.kind) {
        let e = es[t.routePath];
        null != e && (eG = (0, l.jsx)(e, { size: "sm", color: "currentColor", className: ea.NR }));
    } else if ((0, H.ai)(t.guildId))
        eG = (0, l.jsx)(k.StarIcon, { size: "sm", color: "currentColor", className: ea.NR });
    else if (null != v) eG = (0, l.jsx)(V.Ay, { guild: v, size: V.Ay.Sizes.SMOL, active: !0, className: ea.$f });
    else if (null != E && (E.isDM() || E.isGroupDM())) {
        let e = null != $ ? $.getAvatarURL(void 0, 18) : (0, z.Y)(E, 18);
        null != e && (eG = (0, l.jsx)("img", { className: ea.ro, src: e, alt: "", "aria-hidden": !0, draggable: !1 }));
    }
    let ez = null;
    o && null != E && E.isPrivate()
        ? (ez = e_ ? R.ScreenArrowIcon : N.VoiceNormalIcon)
        : "channel" === t.kind && null != v && null != E && (ez = (0, U.gU)(E, null, { stream: e_ }));
    let eF = [
            null != E ? (0, G.Ay)({ channel: E, unread: eP, mentionCount: eT, isOngoingCall: null != eB }) : eh,
            o ? ei.intl.string(ei.t["LV+CXH"]) : null,
            e_ ? ei.intl.string(ei.t.dI3q4h) : null,
            eL ? ei.intl.string(ei.t.NcD0yW) : null,
        ]
            .filter((e) => null != e)
            .join(", "),
        e$ = t.pinned ? ei.intl.formatToPlainString(ei.t["GyrJO+"], { tabLabel: eF }) : eF,
        eU = null != v ? ei.intl.formatToPlainString(ei.t.gT4jAr, { channelName: eh, guildName: v.name }) : eh,
        eq = null;
    return (
        (!s || t.pinned || eL || eO) &&
            (eq = (0, l.jsxs)(l.Fragment, {
                children: [
                    eL &&
                        (0, l.jsx)("span", {
                            className: ea.RL,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(w.C, { location: "ChannelTabItem", dotRadius: 2, themed: !0 }),
                        }),
                    eO &&
                        (0, l.jsx)("span", {
                            className: ea.o2,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(M.N, { variant: "neutral", size: "sm" }),
                        }),
                    t.pinned
                        ? (0, l.jsx)(j.m, {
                              position: "bottom",
                              text: ei.intl.string(ei.t.dd5Eyn),
                              ariaHidden: !0,
                              children: (0, l.jsx)(S.D, {
                                  className: ea.Pu,
                                  onClick: ej,
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ei.intl.formatToPlainString(ei.t.vhrMct, { channelName: eh }),
                                  "aria-haspopup": "menu",
                                  children: (0, l.jsx)(T.MoreHorizontalIcon, { size: "sm" }),
                              }),
                          })
                        : !s &&
                          (0, l.jsx)(j.m, {
                              position: "bottom",
                              text: ei.intl.string(ei.t.In6PEK),
                              keyboardShortcut: h.nK.binds["0"],
                              ariaHidden: !0,
                              children: (0, l.jsx)(S.D, {
                                  className: ea.Pu,
                                  onClick: (e) => {
                                      ((eS.current = e.currentTarget === document.activeElement), eb("close_button"));
                                  },
                                  onPointerDown: (e) => e.stopPropagation(),
                                  "aria-label": ei.intl.formatToPlainString(ei.t["A/PzIa"], { channelName: eh }),
                                  children: (0, l.jsx)(D.XSmallIcon, { size: "sm" }),
                              }),
                          }),
                ],
            })),
        (0, l.jsxs)("div", {
            ref: eM,
            className: x()(ea.Mf, {
                [ea.yR]: a && !s,
                [ea.MY]: A,
                [ea.nE]: u,
                [ea.y7]: t.pinned,
                [ea.Z5]: !a && (eT > 0 || eP),
                [ea.zL]: null != eq,
            }),
            onPointerDown: ek,
            onPointerMove: eR,
            onPointerUp: eN,
            onPointerCancel: eN,
            onClickCapture: ew,
            onContextMenu: ej,
            onDoubleClick: (e) => e.stopPropagation(),
            children: [
                (0, l.jsx)(j.m, {
                    position: "bottom",
                    text: eU,
                    delay: 500,
                    shouldShow: !eC && !u,
                    ariaHidden: null == v,
                    children: (0, l.jsx)(S.D, {
                        className: ea.eg,
                        onPointerDown: em,
                        onMouseDown: ex,
                        onClick: ep,
                        onAuxClick: ey,
                        "aria-label": e$,
                        "aria-current": a ? "page" : void 0,
                        children: (0, l.jsxs)("span", {
                            className: ea.XH,
                            children: [
                                t.pinned &&
                                    (0, l.jsx)(P.PinIcon, { size: "sm", color: "currentColor", className: ea.Ne }),
                                (0, l.jsxs)("span", {
                                    className: ea.ez,
                                    children: [
                                        !t.pinned && eG,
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
                        eT > 0 &&
                            (0, l.jsx)("span", {
                                className: ea.Xe,
                                "aria-hidden": !0,
                                children: (0, l.jsx)(O.hV, {
                                    count: eT,
                                    color: eD
                                        ? C.A.colors.BACKGROUND_MOD_STRONG.css
                                        : C.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css,
                                }),
                            }),
                        o && null != E && E.isGuildVocal() && 0 === eT && !eL && !eP && (0, l.jsx)(ef, { channel: E }),
                        null != eB &&
                            0 === eT &&
                            !eL &&
                            !eP &&
                            (0, l.jsx)(K.A, { callMessageId: eB, className: ea.XE }),
                        eq,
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
    eC = n(805251),
    eA = n(534514),
    eI = n(263775),
    eE = n(49999),
    ev = n(394175);
function ek(e) {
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
            className: ev.vk,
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
                    className: ev.Qs,
                    children: [
                        (0, l.jsx)("div", {
                            className: ev.qS,
                            children: (0, l.jsx)(eC.E, { type: "new", variant: "primary" }),
                        }),
                        (0, l.jsx)(eA.D, { variant: "heading-sm/semibold", children: ei.intl.string(ei.t.lJzCAB) }),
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
    eN = n(305866),
    ew = n(683438),
    eM = n(95362),
    ej = n(662090),
    eS = n(280157),
    eT = n(873040),
    eD = n(319593),
    eP = n(576705);
function eL(e) {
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
var eO = n(254838),
    e_ = n(746080),
    eB = n(492652);
function eG(e, t) {
    let n = 0;
    return t.map((t) => ({ result: t, section: e, sectionIndex: t.type === ej.rD.HEADER ? -1 : n++ }));
}
function ez(e) {
    let { id: t, children: n } = e;
    return (0, l.jsx)("div", {
        className: eB.wx,
        id: t,
        role: "presentation",
        children: (0, l.jsx)(L.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: n }),
    });
}
function eF(e) {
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
        C = (0, i.bG)([g.A], () => g.A.getFrequentlyOpenedChannelIds()),
        A = (0, i.yK)([g.A], () =>
            g.A.getRecentlyClosed().map((e) => {
                let { channelId: t } = e;
                return t;
            }),
        ),
        I = (0, i.yK)([g.A], () => g.A.getTabs().flatMap((e) => ("channel" === e.kind ? [e.channelId] : []))),
        E = (0, i.bG)([c.A], () => c.A.getChannelHistory()),
        v = (0, i.bG)([d.Ay], () => d.Ay.getChannelId()),
        k = r.useMemo(() => [...new Set([...C, ...A, ...E])], [C, A, E]),
        R = (0, i.yK)(
            [W.A, J.A, eP.A, Z.A],
            () =>
                k.filter((e) => {
                    if ((0, e_.jq)(e)) return !1;
                    let t = W.A.getChannel(e);
                    return (
                        null != t &&
                        (t.isPrivate()
                            ? !t.isDM() || !Z.A.isBlocked(t.getRecipientId())
                            : !(t.isThread() && t.isArchivedThread()) &&
                              null != J.A.getGuild(t.getGuildId()) &&
                              eP.A.can(er.xBc.VIEW_CHANNEL, t))
                    );
                }),
            [k],
        ),
        N = r.useMemo(() => {
            let e = new Set(R);
            for (let t of I) e.delete(t);
            function t(t) {
                let n = t.filter((t) => e.has(t)).slice(0, 3);
                for (let t of n) e.delete(t);
                return n;
            }
            null != v && e.delete(v);
            let n = t(C),
                l = t(A),
                r = 0 === n.length || 0 === l.length ? t(E) : [];
            return [
                { section: "frequently_opened", title: ei.intl.string(ei.t.EuJQg8), channelIds: n },
                { section: "recently_closed", title: ei.intl.string(ei.t["94yiQK"]), channelIds: l },
                { section: "previous_channels", title: ei.intl.string(ei.t["80lOZ1"]), channelIds: r },
            ];
        }, [R, I, v, C, A, E]),
        w = "" !== f.trim(),
        M = r.useMemo(
            () =>
                w
                    ? eG("search", y.filter(eL))
                    : N.flatMap((e) => {
                          let { section: t, title: n, channelIds: l } = e,
                              r = l.flatMap((e) => (0, eS.A)(e) ?? []);
                          return r.length > 0 ? eG(t, [(0, ej.jF)(n), ...r]) : [];
                      }),
            [w, y, N],
        ),
        j = r.useMemo(() => M.map((e) => e.result), [M]),
        S = Math.min(m ?? (0, ej.Vv)(ej.vB.DOWN, -1, j), M.length - 1),
        T = f.trim(),
        D = w ? M.length : 0;
    function P(e) {
        (h(e), p(null), (0, o.$P)(e), s.current?.focus());
    }
    function O(e) {
        let { result: t, section: n, sectionIndex: l } = e;
        (0, eO.H)()
            ? ((u.current = null),
              (0, o.$U)(t, { source: "new_tab_popout", newTabPickerSelection: { section: n, resultIndex: l } }))
            : (0, o.jD)();
    }
    return (
        r.useEffect(() => {
            if ("" === T) return;
            let e = setTimeout(() => {
                eR.O.announce(
                    D > 0
                        ? ei.intl.formatToPlainString(ei.t.S9BDBg, { count: D })
                        : ei.intl.formatToPlainString(ei.t.AqkHKJ, { query: T }),
                );
            }, 500);
            return () => clearTimeout(e);
        }, [T, D]),
        (0, l.jsxs)(eN.l, {
            className: eB.SW,
            "aria-label": ei.intl.string(ei.t.GR7NIF),
            returnRef: u,
            onMouseMove: () => x(!1),
            children: [
                (0, l.jsx)(ew.I, {
                    ref: s,
                    query: f,
                    onChange: P,
                    onClear: () => P(""),
                    onKeyDown: (e) => {
                        (x(!0),
                            (0, eD.W)(e, {
                                query: f,
                                results: j,
                                selectedIndex: S,
                                onSearch: P,
                                onDismiss: o.jD,
                                onSelectIndex: p,
                                onPick: () => O(M[S]),
                            }));
                    },
                    placeholder: ei.intl.string(ei.t["++zIVN"]),
                    "aria-label": ei.intl.string(ei.t["++zIVN"]),
                    autoComplete: "off",
                    autoFocus: !0,
                    inputProps: {
                        role: "combobox",
                        "aria-controls": M.length > 0 ? n : void 0,
                        "aria-describedby": 0 !== M.length || w ? void 0 : a,
                        "aria-expanded": M.length > 0,
                        "aria-activedescendant": null != M[S] ? `${n}-${S}` : void 0,
                        "aria-autocomplete": "list",
                        spellCheck: !1,
                    },
                }),
                M.length > 0
                    ? (0, l.jsx)(eM.Ip, {
                          id: n,
                          role: "listbox",
                          tabIndex: -1,
                          "aria-label": ei.intl.string(ei.t.KsjOJI),
                          className: eB.p_,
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
                                                  className: eB.Os,
                                                  children: [
                                                      (0, l.jsx)(ez, { id: t.headerId, children: t.title }),
                                                      t.children,
                                                  ],
                                              },
                                              t.key,
                                          ),
                                      ),
                                      (t = null));
                              }
                              return (
                                  M.forEach((i, a) => {
                                      if (i.result.type === ej.rD.HEADER) {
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
                                                  focused: t === S,
                                                  onClick: () => O(e),
                                                  onMouseEnter: () => {
                                                      b || p(t);
                                                  },
                                                  onFocus: (e) => {
                                                      b && e.scrollIntoView({ block: "nearest" });
                                                  },
                                              };
                                          return (0, l.jsx)(eT.A, { result: r, maxCallAvatars: 3, ...a }, i);
                                      })(i, a);
                                      null != t ? t.children.push(s) : e.push(s);
                                  }),
                                  r(),
                                  e
                              );
                          })(),
                      })
                    : (0, l.jsx)("div", {
                          className: eB.p$,
                          id: a,
                          children: (0, l.jsx)(L.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              children: w
                                  ? ei.intl.formatToPlainString(ei.t.AqkHKJ, { query: T })
                                  : ei.intl.string(ei.t["6HQ6PJ"]),
                          }),
                      }),
            ],
        })
    );
}
var e$ = n(333007),
    eU = n(717421);
function eq(e, t) {
    ((e.style.flexGrow = "0"),
        (e.style.flexShrink = "0"),
        (e.style.flexBasis = `${t}px`),
        (e.style.maxWidth = `${t}px`));
}
function eH(e) {
    ((e.style.flexGrow = ""), (e.style.flexShrink = ""), (e.style.flexBasis = ""), (e.style.maxWidth = ""));
}
function eV(e) {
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
var eK = n(266553);
function eX() {
    (0, m.k)("new_tab_button");
}
function eY() {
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
        C = r.useRef(null),
        {
            stripRef: A,
            registerTabNode: I,
            newTabButtonRef: E,
            handleDragStart: v,
            handleDragMove: k,
            handleDragEnd: R,
            handleCloseStart: N,
            handleStripFocus: w,
            handleStripBlur: M,
        } = (function (e) {
            let [, t] = (0, eU.z)(() => ({ progress: 0, config: { duration: 150 } })),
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
                    t.size === n.length && n.every((e) => t.has(e)) && !B.Ay.useReducedMotion)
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
            let I = r.useRef(!1),
                E = r.useRef(!1),
                v = r.useRef(new Map()),
                k = r.useCallback(() => {
                    let e = new Map();
                    return (
                        v.current.forEach((t, n) => {
                            (clearTimeout(t), e.set(n, n.getBoundingClientRect().width));
                        }),
                        e.forEach((e, t) => {
                            ((t.style.transition = ""), eq(t, e));
                        }),
                        v.current.clear(),
                        e
                    );
                }, []),
                R = r.useCallback((e) => {
                    if (B.Ay.useReducedMotion) return;
                    let t = [];
                    if (
                        (e.forEach((e, n) => {
                            let l = n.getBoundingClientRect().width;
                            Math.abs(l - e) > 0.5 && t.push({ node: n, from: e, to: l });
                        }),
                        0 !== t.length)
                    ) {
                        for (let { node: e, from: n } of t) ((e.style.transition = ""), eq(e, n));
                        for (let { node: e, to: n } of (t[0].node.getBoundingClientRect(), t)) {
                            ((e.style.transition = "flex-basis 150ms ease-out, max-width 150ms ease-out"), eq(e, n));
                            let t = setTimeout(() => {
                                (v.current.delete(e), (e.style.transition = ""), eH(e));
                            }, 150);
                            v.current.set(e, t);
                        }
                    }
                }, []);
            r.useEffect(() => {
                let e = v.current;
                return () => e.forEach((e) => clearTimeout(e));
            }, []);
            let N = r.useRef(null),
                w = r.useCallback(
                    function () {
                        let { animate: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        ((E.current = !1), N.current?.abort(), (N.current = null), k());
                        let t = new Map();
                        (i.current.forEach((e) => t.set(e, e.getBoundingClientRect().width)),
                            i.current.forEach(eH),
                            e && R(t));
                    },
                    [k, R],
                ),
                M = r.useCallback(
                    (e) => {
                        let t = l.current;
                        if (null == t) return;
                        let n = t.getBoundingClientRect(),
                            r =
                                e.clientX >= n.left - 32 &&
                                e.clientX <= n.right + 32 &&
                                e.clientY >= n.top - 32 &&
                                e.clientY <= n.bottom + 32;
                        r !== I.current && ((I.current = r), r || w());
                    },
                    [w],
                ),
                j = r.useCallback(() => w({ animate: !1 }), [w]),
                S = r.useCallback(() => w(), [w]),
                T = r.useCallback(() => {
                    if (((E.current = !0), null == N.current)) {
                        N.current = new AbortController();
                        let { signal: e } = N.current;
                        (window.addEventListener("mousemove", M, { signal: e }),
                            window.addEventListener("resize", j, { signal: e }),
                            window.addEventListener("blur", S, { signal: e }));
                    }
                    k();
                    let e = new Map();
                    (i.current.forEach((t) => {
                        "" === t.style.flexBasis && e.set(t, t.getBoundingClientRect().width);
                    }),
                        e.forEach((e, t) => eq(t, e)));
                }, [k, M, j, S]);
            r.useEffect(() => () => N.current?.abort(), []);
            let D = r.useRef(!1),
                P = r.useCallback((e) => {
                    (0, eg.vq)(e.target, Element) &&
                        e.currentTarget.contains(e.target) &&
                        (D.current = e.target.matches(":focus-visible"));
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
                        let n = D.current;
                        ((D.current = !1), E.current && n && w());
                    },
                    [w],
                ),
                O = r.useCallback(() => {
                    let e = l.current,
                        t = null != e && e.matches(":hover");
                    ((I.current = t), t && T());
                }, [T]),
                _ = r.useRef(e);
            r.useLayoutEffect(() => {
                _.current = e;
            }, [e]);
            let G = r.useCallback((e, t) => {
                    let n = _.current,
                        r = l.current,
                        g = i.current.get(e);
                    if (null == r || null == g) return;
                    let y = r.getBoundingClientRect(),
                        C = parseFloat(getComputedStyle(r).columnGap);
                    h.current = Number.isFinite(C) ? C : 0;
                    let A = [];
                    n.forEach((e) => {
                        let t = i.current.get(e.id);
                        null != t && A.push({ id: e.id, node: t });
                    });
                    let I = new Map();
                    A.forEach((e) => {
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
                    let v = B.Ay.useReducedMotion,
                        k = [],
                        R = 1 / 0,
                        N = n.find((t) => t.id === e)?.pinned === !0,
                        w = 1 / 0,
                        M = -1 / 0;
                    (A.forEach((t) => {
                        let { id: l, node: r } = t,
                            i = I.get(r);
                        if (null == i) return;
                        let a = i.left - y.left;
                        if (
                            ((R = Math.min(R, a)),
                            n.find((e) => e.id === l)?.pinned === N &&
                                ((w = Math.min(w, a)), (M = Math.max(M, a + i.width))),
                            l === e)
                        ) {
                            f.current = i.width;
                            return;
                        }
                        (v || (r.style.transition = "left 150ms ease-out"),
                            k.push({ node: r, size: i.width, center: a + i.width / 2 }));
                    }),
                        (c.current = k),
                        (d.current = Number.isFinite(R) ? R : 0),
                        (u.current = t));
                    let j = parseFloat(g.style.left);
                    o.current = j;
                    let S = Number.isFinite(w) ? w : j,
                        T = Number.isFinite(M) ? M : j + f.current;
                    ((m.current = Math.min(S, j)),
                        (p.current = Math.max(T - f.current, j)),
                        (b.current = n.findIndex((t) => t.id === e)),
                        (x.current = j),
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
                        C = 0;
                    for (let e of r) {
                        let t = e.center > y ? g : l;
                        e.center < t && C++;
                    }
                    let A = h.current,
                        I = d.current,
                        E = I;
                    (r.forEach((e, t) => {
                        (t === C && ((E = I), (I += a + A)), (e.node.style.left = `${I}px`), (I += e.size + A));
                    }),
                        C >= r.length && (E = I),
                        (b.current = C),
                        (x.current = E));
                }, []),
                F = r.useCallback(async () => {
                    let e = s.current;
                    if (null == e) return;
                    let l = i.current.get(e),
                        r = null != l ? parseFloat(l.style.left) : 0 / 0,
                        u = x.current,
                        o = _.current.filter((t) => t.id !== e).map((e) => e.id),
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
                            (t ? (0, e$.flushSync)(x) : x(),
                                i.current.forEach(eV),
                                null != a.current && eV(a.current),
                                (s.current = null),
                                (c.current = []));
                            let y = new Map();
                            (i.current.forEach((e, t) => {
                                _.current.some((e) => e.id === t) && y.set(t, e.getBoundingClientRect().left);
                            }),
                                (C.current = y));
                        };
                    (null == l ||
                        !Number.isFinite(r) ||
                        B.Ay.useReducedMotion ||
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
                handleDragStart: G,
                handleDragMove: z,
                handleDragEnd: F,
                handleCloseStart: O,
                handleStripFocus: P,
                handleStripBlur: L,
            };
        })(e),
        [j, S] = r.useState(() => new Map()),
        [T, D] = r.useState(e);
    if (T !== e) {
        let t = T.filter((t) => !e.some((e) => e.id === t.id));
        (t.length > 0 &&
            S((e) => {
                let n = new Map(e);
                return (t.forEach((e) => n.set(e.id, { tab: e, index: T.indexOf(e) })), n);
            }),
            D(e));
    }
    let P = r.useRef(0);
    r.useLayoutEffect(() => {
        (j.size > P.current && N(), (P.current = j.size));
    }, [j, N]);
    let L = r.useCallback((e) => {
            S((t) => {
                let n = new Map(t);
                return (n.delete(e), n);
            });
        }, []),
        O = n ? ei.intl.formatToPlainString(ei.t["I8l3Z+"], { count: m }) : void 0,
        _ = 1 === e.length,
        G = [...e];
    return (
        j.forEach((e) => {
            let { tab: t, index: n } = e;
            return G.splice(Math.min(n, G.length), 0, t);
        }),
        (0, l.jsxs)("div", {
            ref: A,
            className: eK.$,
            role: "group",
            "aria-label": ei.intl.string(ei.t.es0PkU),
            onFocus: w,
            onBlur: M,
            onDoubleClick: () => f.Ay.maximize(),
            children: [
                G.map((e) =>
                    (0, l.jsx)(
                        eh,
                        {
                            tab: e,
                            isActive: e.id === t,
                            isOnlyTab: _,
                            isExiting: j.has(e.id),
                            isConnectedVoiceChannel: "channel" === e.kind && e.channelId === b,
                            registerTabNode: I,
                            onDragStart: v,
                            onDragMove: k,
                            onDragEnd: R,
                            onExited: L,
                        },
                        e.id,
                    ),
                ),
                (0, l.jsxs)("div", {
                    ref: E,
                    className: eK.Y,
                    onDoubleClick: (e) => e.stopPropagation(),
                    children: [
                        (0, l.jsx)(a.Y, {
                            targetElementRef: E,
                            shouldShow: x,
                            onRequestClose: o.jD,
                            position: "bottom",
                            align: "left",
                            animation: a.Y.Animation.FADE,
                            renderPopout: () => (0, l.jsx)(eF, { returnFocusRef: C }),
                            children: () =>
                                (0, l.jsx)(u.A, {
                                    ref: C,
                                    icon: s.PlusLargeIcon,
                                    size: "xs",
                                    onClick: eX,
                                    disabled: null != O,
                                    selected: x,
                                    "aria-expanded": y ? x : void 0,
                                    "aria-haspopup": y ? "dialog" : void 0,
                                    tooltip: O ?? ei.intl.string(ei.t.GR7NIF),
                                    tooltipKeyboardShortcut: null == O ? h.T3.binds["0"] : void 0,
                                }),
                        }),
                        (0, l.jsx)(ek, { targetElementRef: E, suppressed: x, onOpenNewTab: eX }),
                    ],
                }),
            ],
        })
    );
}
