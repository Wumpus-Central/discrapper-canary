let l, i;
n.d(t, { A: () => aw });
var s,
    a = n(477900),
    r = n(582128),
    o = n(503698),
    c = n.n(o),
    d = n(837381),
    u = n(855986),
    h = n(928903),
    m = n(643580),
    g = n(559106),
    p = n(448539),
    A = n(536804),
    f = n(354730),
    C = n(584648),
    E = n(6095);
let x = "u" < typeof window ? m.t : (window.ResizeObserver ?? m.t),
    S =
        ((s = c()(E.qZ, E.Vl)),
        (l = new Map()),
        (i =
            "u" < typeof document
                ? p.F
                : new x((e) => {
                      e.forEach((e) => {
                          let { target: t } = e;
                          l.get(t)?.(e);
                      });
                  })),
        function (e) {
            let {
                    children: t,
                    className: n,
                    onResize: o,
                    contentClassName: d,
                    onScroll: u,
                    dir: h = "ltr",
                    fade: m = !1,
                    customTheme: x = !1,
                    style: S,
                    ref: I,
                    ...b
                } = e,
                y = r.useRef(null),
                _ = r.useRef(null),
                [T, j] = r.useState(!1),
                { scrollerRef: v, getScrollerState: N } = (0, A.A)(),
                M = (0, f.A)(v);
            r.useImperativeHandle(
                I,
                () => ({
                    getScrollerNode: () => v.current,
                    isScrolling: () => null != y.current,
                    getScrollerState: N,
                    ...(0, C.A)(v, N, M),
                }),
                [v, N, M],
            );
            let R = r.useCallback(
                (e) => {
                    (null == y.current ? j(!0) : clearTimeout(y.current),
                        (y.current = setTimeout(() => {
                            ((y.current = null), j(!1));
                        }, 200)),
                        null != u && u(e));
                },
                [u],
            );
            return (
                r.useEffect(() => () => clearTimeout(y.current), []),
                (0, p.A)({ ref: v, key: "container", onUpdate: o, resizeObserver: i, listenerMap: l }),
                (0, p.A)({ ref: _, key: "content", onUpdate: o, resizeObserver: i, listenerMap: l }),
                (0, a.jsx)("div", {
                    ref: v,
                    className: c()(n, { [E.Rv]: m, [E.D8]: x, [s]: !0, [E.fs]: !0, [E.qw]: T && m }),
                    style: S,
                    dir: h,
                    onScroll: R,
                    ...b,
                    children: (0, a.jsx)(g.xp, {
                        containerRef: _,
                        children: (0, a.jsxs)("div", {
                            ref: _,
                            className: c()(d, E.Qs),
                            children: [t, T && (0, a.jsx)("div", { className: E.X3 })],
                        }),
                    }),
                })
            );
        });
var I = n(312138),
    b = n(737992),
    y = n(966608),
    _ = n(432371),
    T = n(765548),
    j = n(775602);
n(321073);
var v = n(73153),
    N = n(911411),
    M = n(290863);
let R = [],
    D = [],
    L = [];
var k = n(717117),
    P = n(429913),
    O = n(657265),
    U = n(47167),
    G = n(47671),
    w = n(461207),
    F = n(856896),
    H = n(727011),
    B = n(120570),
    V = n(319365);
let K = r.createContext(null);
function z(e) {
    let { channel: t, scrollManager: n, children: l } = e,
        i = r.useRef(null),
        { conversationFocus: s, setConversationFocus: o, dismissFocus: c } = (0, V.D7)(),
        d = r.useCallback(
            async (e, l) => {
                let { messageId: i = null, jump: a } = l;
                if (s?.conversationId === e) {
                    null != i && o({ conversationId: e, messageId: i });
                    return;
                }
                (c("navigation"),
                    await new Promise((e) => {
                        let t = () => {
                            (n.removeScrollCompleteCallback(t), e());
                        };
                        (n.addScrollCompleteCallback(t), a());
                    }),
                    e === B.A.getSelectedConversationId(t.id) &&
                        (o({ conversationId: e, messageId: i }),
                        H.X.trackFocusModeImpression({ channelId: t.id, conversationId: e })));
            },
            [t.id, n, s, o, c],
        ),
        h = r.useCallback(
            (e, n) => {
                let { cacheType: l } = n;
                d(e, { jump: () => (0, F.xI)(t.id, e, { cacheType: l }) });
            },
            [t.id, d],
        ),
        m = r.useCallback(() => {
            let e = w.A.getConversation(B.A.getSelectedConversationId(t.id));
            null != e &&
                d(e.id, { jump: () => y.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 }) });
        }, [t.id, d]),
        g = (0, u.bG)([B.A], () => B.A.getFocusRequest());
    r.useEffect(() => {
        if (null == g) return;
        let e = w.A.getConversation(B.A.getSelectedConversationId(t.id));
        null != e &&
            null != B.A.consumeFocusRequest() &&
            d(e.id, {
                messageId: g.messageId,
                jump: () => y.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 }),
            });
    }, [g, t.id, d]);
    let p = r.useMemo(
        () => ({ bannerMeasurementRef: i, selectAndFocusConversation: h, refocusSelectedConversation: m }),
        [i, h, m],
    );
    return (0, a.jsx)(K.Provider, { value: p, children: l });
}
function W() {
    let e = r.useContext(K);
    if (null == e) throw Error("useConversationScroll must be used inside <ConversationScrollProvider>");
    return e;
}
var $ = n(828488),
    q = n(534798),
    Z = n(646514),
    X = n(602853),
    J = n(717421),
    Y = n(516521),
    Q = n(866323),
    ee = n(475743),
    et = n(448761);
let en = (0, n(600975).C)({
    kind: "user",
    id: "2021-12_inferno_spam_redaction",
    label: "Inferno Spam Redaction",
    defaultConfig: { enabled: !1 },
    treatments: [
        { id: 1, label: "Allow guild channel messages from spammers to be collapsed", config: { enabled: !0 } },
    ],
});
var el = n(5377),
    ei = n(661191),
    es = n(652215);
let ea = /^Sent a message to .+ but has not yet linked their Discord account\.$/;
var er = n(857069),
    eo = n(694318);
n(938796);
var ec = n(253506),
    ed = n(665260),
    eu = n(704844),
    eh = n(46653),
    em = n(432005),
    eg = n(963852);
let ep = new Map();
function eA(e, t) {
    let n = (0, eg.Ay)({
            channelId: t,
            type: es.lAJ.IN_GAME_MESSAGE_NUX,
            content: "",
            author: e.author,
            flags: es.pr7.EPHEMERAL,
            state: es.cmJ.SENT,
        }),
        l = (0, em.rh)(n);
    return ((l.applicationId = e.applicationId), (l.timestamp = e.timestamp), l);
}
function ef(e, t, n) {
    if (et.M.NON_COLLAPSIBLE.has(t.type));
    else {
        if (t.hasFlag(es.pr7.HIDDEN_SUSPENDED_USER)) return es.TZK.MESSAGE_GROUP_SUSPENDED_USER;
        if (t.blocked) return es.TZK.MESSAGE_GROUP_BLOCKED;
        if (t.ignored) return es.TZK.MESSAGE_GROUP_IGNORED;
        if (
            null != e.linkedLobby &&
            t.type === es.lAJ.DEFAULT &&
            "1384671873593512078" === t.applicationId &&
            (null == t.additionalName || "" === t.additionalName) &&
            t.author.isProvisional &&
            0 === t.attachments.length &&
            0 === t.embeds.length &&
            ea.test(t.content)
        )
            return es.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS;
        if ((0, eo.iJ)(e) && n) return es.TZK.MESSAGE_GROUP_SPAMMER;
    }
    return null;
}
var eC = n(596344),
    eE = n(203982),
    ex = n(446576),
    eS = n(26430),
    eI = n(866665),
    eb = n(939249),
    ey = n(53788),
    e_ = n(954040),
    eT = n(148795),
    ej = n(834730),
    ev = n(181041),
    eN = n(858899),
    eM = n(165862),
    eR = n(477782),
    eD = n(173936),
    eL = n(365199),
    ek = n(957565),
    eP = n(58241),
    eO = n(433139),
    eU = n(146587);
function eG(e) {
    let { conversation: t, feedbackRating: n, onThumbsUp: l, onThumbsDown: i, className: s } = e,
        o = r.useRef(null),
        c = r.useCallback(() => {
            (0, ek.C)((0, eP.zZ)(t), () => (0, eN.P0)({ text: eU.intl.string(eU.t["L/PwZf"]), variant: "success" }));
        }, [t]);
    return (0, a.jsx)(e_.Y, {
        targetElementRef: o,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, a.jsx)(eM.W, {
                "data-menu-migrated": !0,
                navId: "conversation-more-menu",
                onClose: t,
                onSelect: void 0,
                "aria-label": eU.intl.string(eU.t.DEoVWZ),
                children: (0, a.jsxs)(eR.rX, {
                    children: [
                        (0, a.jsx)(eR.Dr, {
                            id: "thumbs-up",
                            label: eU.intl.string(eO.default.sBwxOY),
                            icon: ey.ThumbsUpIcon,
                            leadingAccessory: {
                                type: "icon",
                                icon: ey.ThumbsUpIcon,
                                color: "up" === n ? Z.A.colors.ICON_FEEDBACK_POSITIVE : "currentColor",
                            },
                            action: l,
                        }),
                        (0, a.jsx)(eR.Dr, {
                            id: "thumbs-down",
                            label: eU.intl.string(eO.default.tbhdqW),
                            icon: eT.ThumbsDownIcon,
                            leadingAccessory: {
                                type: "icon",
                                icon: eT.ThumbsDownIcon,
                                color: "down" === n ? Z.A.colors.ICON_FEEDBACK_CRITICAL : "currentColor",
                            },
                            action: i,
                        }),
                        ek.p5 &&
                            (0, a.jsx)(eR.Dr, {
                                id: "copy-link",
                                label: eU.intl.string(eU.t.WqhZss),
                                icon: eD.LinkIcon,
                                leadingAccessory: { type: "icon", icon: eD.LinkIcon },
                                action: c,
                            }),
                    ],
                }),
            });
        },
        children: (e) =>
            (0, a.jsx)(eI.m, {
                text: eU.intl.string(eU.t["6Ic4Ev"]),
                children: (0, a.jsx)(eb.D, {
                    ...e,
                    innerRef: o,
                    "aria-label": eU.intl.string(eU.t["6Ic4Ev"]),
                    className: s,
                    children: (0, a.jsx)(eL.MoreHorizontalIcon, { color: "currentColor", size: "refresh_sm" }),
                }),
            }),
    });
}
var ew = n(534514),
    eF = n(103557),
    eH = n(789645),
    eB = n(43990),
    eV = n(128904);
let eK = [
    { value: "not_useful", label: eO.default.HcSKAh },
    { value: "off_topic", label: eO.default["1cHvxU"] },
    { value: "missing_messages", label: eO.default.ZAJcv4 },
    { value: "misleading_title", label: eO.default.omVRS3 },
    { value: "inappropriate", label: eO.default.dRzDTy },
    { value: "too_cluttered", label: eO.default.wb6DmY },
    { value: "hard_to_use", label: eO.default.NUVZB6 },
    { value: "too_old", label: eO.default.kAFQd3 },
    { value: "other", label: eO.default.OSgZpc },
];
function ez(e) {
    let { channel: t, conversation: n, isFocusMode: l, onClose: i } = e,
        [s, o] = r.useState(() => new Set()),
        [d, u] = r.useState(""),
        h = s.size > 0,
        m = s.has("other"),
        g = r.useCallback((e) => {
            o((t) => {
                let n = new Set(t);
                return (n.has(e) ? n.delete(e) : n.add(e), n);
            });
        }, []),
        p = r.useCallback(() => {
            (H.X.trackThumbsDownReasonSelected({
                channelId: t.id,
                conversationId: n.id,
                isFocusMode: l,
                reasons: Array.from(s),
                otherText: m && d.length > 0 ? d : null,
            }),
                (0, eN.P0)({ text: eU.intl.string(eO.default.xrEgG0), variant: "success" }),
                i());
        }, [t.id, n.id, l, s, d, m, i]);
    return (0, a.jsxs)("div", {
        className: eV.oO,
        children: [
            (0, a.jsxs)("div", {
                className: eV.wx,
                children: [
                    (0, a.jsxs)("div", {
                        className: eV.TK,
                        children: [
                            (0, a.jsx)(ew.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                children: eU.intl.string(eO.default.C3suOL),
                            }),
                            (0, a.jsx)(ej.E, {
                                variant: "body-md/medium",
                                color: "text-subtle",
                                className: eV.VA,
                                children: eU.intl.string(eO.default["Lp/NZo"]),
                            }),
                        ],
                    }),
                    (0, a.jsx)(eb.D, {
                        className: eV.b,
                        "aria-label": eU.intl.string(eO.default.HLYa5G),
                        onClick: i,
                        children: (0, a.jsx)(eH.XSmallIcon, { size: "xs", color: Z.A.colors.ICON_STRONG }),
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: eV.Ip,
                role: "group",
                "aria-label": eU.intl.string(eO.default["Lp/NZo"]),
                children: eK.map((e) => {
                    let { value: t, label: n } = e;
                    return (0, a.jsx)(
                        eb.D,
                        {
                            className: c()(eV.jw, s.has(t) && eV.gM),
                            onClick: () => g(t),
                            children: (0, a.jsx)(ej.E, {
                                variant: "body-md/normal",
                                color: "text-strong",
                                children: eU.intl.string(n),
                            }),
                        },
                        t,
                    );
                }),
            }),
            m &&
                (0, a.jsxs)("div", {
                    className: eV.Su,
                    children: [
                        (0, a.jsx)(eF.f, {
                            value: d,
                            onChange: (e) => u(e.slice(0, 200)),
                            placeholder: eU.intl.string(eO.default["qQ/xHO"]),
                            maxLength: 200,
                            rows: 3,
                        }),
                        (0, a.jsxs)("div", {
                            className: eV.rP,
                            children: [
                                (0, a.jsx)(ej.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children: eU.intl.string(eO.default.xZzxfK),
                                }),
                                (0, a.jsxs)(ej.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children: [d.length, "/", 200],
                                }),
                            ],
                        }),
                    ],
                }),
            (0, a.jsx)(eB.$, {
                text: eU.intl.string(eO.default.boNboC),
                variant: "primary",
                fullWidth: !0,
                disabled: !h,
                onClick: p,
            }),
        ],
    });
}
var eW = n(808379);
function e$(e) {
    return c()(eW.FW, { [eW.Jl]: "positive" === e, [eW.vF]: "critical" === e });
}
function eq(e) {
    let { channel: t, conversation: n, actionsShifted: l, suppressBorder: i, onFocusToggle: s } = e,
        [o, d] = r.useState(!1),
        h = r.useRef(null),
        m = (0, u.bG)([ev.A], () => ev.A.getConversationFeedbackRating(t.id, n.id), [t.id, n.id]),
        { conversationFocus: g } = (0, V.D7)(),
        p = null != g,
        A = r.useCallback(() => d(!1), []),
        f = r.useCallback(() => {
            ((0, F.oq)(t.id, n.id, "up"),
                H.X.trackThumbsClicked({ channelId: t.id, conversationId: n.id, isThumbsUp: !0, isFocusMode: p }));
        }, [t.id, n.id, p]),
        C = r.useCallback(() => {
            ((0, F.oq)(t.id, n.id, "down"),
                d(!0),
                H.X.trackThumbsClicked({ channelId: t.id, conversationId: n.id, isThumbsUp: !1, isFocusMode: p }));
        }, [t.id, n.id, p]),
        E = r.useCallback(
            () => (0, a.jsx)(ez, { channel: t, conversation: n, isFocusMode: p, onClose: A }),
            [t, n, p, A],
        ),
        x = p ? ex.MinimizeIcon : eS.MaximizeIcon,
        S = p ? eU.intl.string(eO.default.pDD8E1) : eU.intl.string(eO.default["o+pmGy"]),
        I = p ? eU.intl.string(eO.default.XaJ3qC) : eU.intl.string(eO.default.pU5Dut),
        b = (0, a.jsxs)(a.Fragment, {
            children: [
                !p &&
                    (0, a.jsx)(eI.m, {
                        text: eU.intl.string(eO.default.sBwxOY),
                        children: (0, a.jsx)(eb.D, {
                            "aria-label": eU.intl.string(eO.default.vjJjMc),
                            onClick: f,
                            className: e$("up" === m ? "positive" : void 0),
                            children: (0, a.jsx)(ey.ThumbsUpIcon, { color: "currentColor", size: "refresh_sm" }),
                        }),
                    }),
                (0, a.jsx)(e_.Y, {
                    targetElementRef: h,
                    shouldShow: o,
                    position: "bottom",
                    align: "right",
                    spacing: 8,
                    animation: e_.Y.Animation.FADE,
                    onRequestClose: A,
                    renderPopout: E,
                    children: () =>
                        (0, a.jsx)("div", {
                            ref: h,
                            children: p
                                ? (0, a.jsx)(eG, {
                                      conversation: n,
                                      feedbackRating: m,
                                      onThumbsUp: f,
                                      onThumbsDown: C,
                                      className: e$(),
                                  })
                                : (0, a.jsx)(eI.m, {
                                      text: eU.intl.string(eO.default.tbhdqW),
                                      children: (0, a.jsx)(eb.D, {
                                          "aria-label": eU.intl.string(eO.default.TGK5M0),
                                          onClick: C,
                                          className: e$("down" === m ? "critical" : void 0),
                                          children: (0, a.jsx)(eT.ThumbsDownIcon, {
                                              color: "currentColor",
                                              size: "refresh_sm",
                                          }),
                                      }),
                                  }),
                        }),
                }),
                (0, a.jsx)(eI.m, {
                    text: S,
                    children: (0, a.jsx)(eb.D, {
                        "aria-label": I,
                        onClick: s,
                        className: e$(),
                        children: (0, a.jsx)(x, { color: "currentColor", size: "refresh_sm" }),
                    }),
                }),
            ],
        });
    return (0, a.jsxs)("div", {
        className: c()(eW.zr, { [eW.e8]: i }),
        children: [
            (0, a.jsx)(ej.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                className: eW.DD,
                children: n.title,
            }),
            (0, a.jsx)("div", { className: c()(eW.o1, { [eW.jF]: l }), children: b }),
        ],
    });
}
var eZ = n(599735);
function eX(e) {
    let { channel: t, conversation: n, requestDismiss: l } = e,
        i = r.useCallback(() => {
            l("return");
        }, [l]);
    return (0, a.jsx)("div", {
        className: eZ.A,
        children: (0, a.jsx)(eq, { channel: t, conversation: n, onFocusToggle: i, suppressBorder: !0 }),
    });
}
var eJ = n(286801),
    eY = n(66149),
    eQ = n(114212),
    e0 = n(687966),
    e1 = n(696451),
    e2 = n(427262),
    e3 = n(447215),
    e4 = n(845806);
let e7 = r.memo(function (e) {
    let t,
        { channel: n, messages: l, compact: i, unreadId: s } = e,
        o = r.useMemo(() => {
            let e = [];
            for (let t of l.content) t.type === es.TZK.MESSAGE && e.push(t.content);
            return e;
        }, [l]),
        c = r.useMemo(
            () =>
                (function (e) {
                    let t = new Set(),
                        n = [];
                    for (let l of e) t.has(l.author.id) || (t.add(l.author.id), n.push(l));
                    return n;
                })(o),
            [o],
        ),
        d = (0, u.yK)([e1.Ay], () => c.map((e) => e1.Ay.getNick(n.guild_id, e.author.id) ?? e2.Ay.getName(e.author)), [
            c,
            n.guild_id,
        ]),
        [h, m] = c,
        g = (0, e3.P)({ user: h?.author, channelId: n.id, guildId: n.guild_id, messageId: h?.id }),
        p = (0, e3.P)({ user: m?.author, channelId: n.id, guildId: n.guild_id, messageId: m?.id }),
        [A = "", f = ""] = d;
    return (
        (t =
            d.length <= 1
                ? eU.intl.format(eU.t.eyrHuJ, { a: A, aHook: g(), count: o.length })
                : d.length <= 2
                  ? eU.intl.format(eU.t["RjbAw/"], { a: A, aHook: g(), b: f, bHook: p() })
                  : eU.intl.format(eU.t["YDqd/d"], { a: A, aHook: g(), b: f, bHook: p(), count: d.length - 2 })),
        (0, a.jsx)(eY.A, {
            channel: n,
            messages: l,
            compact: i,
            unreadId: s,
            collapsedText: t,
            icon: (0, a.jsx)(e0.GameControllerIcon, { size: "md", color: "currentColor", className: e4.Q6 }),
        })
    );
});
var e5 = n(248432);
function e6(e) {
    let { isCollapsed: t, children: n } = e;
    return (0, a.jsx)("div", {
        className: c()(e5.dU, t && e5.yZ),
        children: (0, a.jsx)("div", { className: e5.JN, children: n }),
    });
}
let e8 = r.memo(function (e) {
    let { isOnTopic: t, isCollapsed: n, children: l } = e;
    return t ? l : (0, a.jsx)(e6, { isCollapsed: n, children: l });
});
var e9 = n(708510);
function te(e) {
    return "group" in e;
}
let tt = (0, a.jsxs)(a.Fragment, {
    children: [
        (0, a.jsx)(eQ.A, { messages: 4, groupSpacing: 16, className: e9.Xb }),
        (0, a.jsx)(eQ.A, { messages: 2, groupSpacing: 16, className: e9.Xb }),
        (0, a.jsx)(eQ.A, { messages: 3, groupSpacing: 16, className: e9.Xb }),
    ],
});
function tn(e) {
    let { channel: t, focusStream: n, isCollapsed: l, isHydrating: i, flashTarget: s } = e;
    return (0, a.jsxs)("div", {
        className: e9.XT,
        children: [
            (0, a.jsx)("ol", {
                className: e9.cl,
                children: n.map((e) => {
                    if (te(e)) {
                        var n;
                        return e.group.type === es.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS
                            ? (0, a.jsx)(
                                  e8,
                                  {
                                      isOnTopic: e.isOnTopic,
                                      isCollapsed: l,
                                      children: (0, a.jsx)(e7, { messages: e.group, channel: t, unreadId: "" }),
                                  },
                                  e.group.key,
                              )
                            : (0, a.jsx)(
                                  e8,
                                  {
                                      isOnTopic: e.isOnTopic,
                                      isCollapsed: l,
                                      children: (0, a.jsx)(eY.A, {
                                          messages: e.group,
                                          channel: t,
                                          unreadId: "",
                                          collapsedReason:
                                              (n = e.group.type) === es.TZK.MESSAGE_GROUP_BLOCKED
                                                  ? eU.t["+FcYM/"]
                                                  : n === es.TZK.MESSAGE_GROUP_IGNORED
                                                    ? eU.t["VFWjc+"]
                                                    : n === es.TZK.MESSAGE_GROUP_SUSPENDED_USER
                                                      ? eU.t.rHRovo
                                                      : eU.t.xfkfTK,
                                          canUncollapse: e.group.type !== es.TZK.MESSAGE_GROUP_SUSPENDED_USER,
                                      }),
                                  },
                                  e.group.key,
                              );
                    }
                    return (0, a.jsx)(
                        e8,
                        {
                            isOnTopic: e.isOnTopic,
                            isCollapsed: l,
                            children: (0, a.jsx)(eJ.Ay, {
                                id: `overlay-msg-${e.record.id}`,
                                message: e.record,
                                channel: t,
                                groupId: e.groupId,
                                isLastItem: !1,
                                renderContentOnly: !1,
                                flashKey: s?.messageId === e.record.id ? s.key : void 0,
                            }),
                        },
                        e.record.id,
                    );
                }),
            }),
            i && tt,
        ],
    });
}
n(30146);
var tl = n(435558),
    ti = n.n(tl);
let ts = { tension: 240, friction: 30 },
    ta = { tension: 320, friction: 28 },
    tr = { tension: 280, friction: 24, clamp: !0 },
    to = { tension: 170, friction: 22, clamp: !0 },
    tc = { tension: 220, friction: 28, clamp: !0 },
    td = 6;
function tu(e) {
    return (188 - (6 * e + 36)) / 2;
}
var th = n(419828);
function tm(e) {
    let { style: t, channel: n, conversationId: l, scrollerRef: i, requestDismiss: s, focusTarget: o } = e,
        { conversationFocus: c, dismissReason: d } = (0, V.D7)(),
        h = c?.conversationId === l,
        m = h ? tr : "navigation" === d ? tc : to,
        g = (0, X.r)(Z.A.colors.BORDER_SUBTLE).spring(),
        p = (0, X.r)(Z.A.colors.BORDER_SUBTLE).spring({ opacity: 0 }),
        {
            borderTopRadius: A,
            shadowAlpha: f,
            contentPadding: C,
        } = (0, J.z)(
            { borderTopRadius: h ? 12 : 8, shadowAlpha: 0.4 * !!h, contentPadding: 4 * !!h, config: m },
            "respect-motion-settings",
        ),
        { borderColor: E } = (0, J.z)({ borderColor: h ? g : p, config: m }, "respect-motion-settings"),
        [x, S] = r.useState(!0),
        I = r.useRef(null),
        b = r.useCallback(() => {
            let e = i?.current;
            null != e &&
                (null != I.current && (I.current.style.opacity = String(Math.min(1, e.getDistanceFromTop() / 16))),
                S(e.getDistanceFromBottom() > 5));
        }, [i]),
        y = (0, u.bG)([eC.A], () => eC.A.getMessages(n.id), [n.id]),
        {
            isSelected: _,
            selectedConversation: T,
            selectedHydratedMessages: j,
            isSelectionHydrating: v,
        } = (0, u.cf)(
            [B.A, w.A],
            () => ({
                isSelected: B.A.getSelectedConversationId(n.id) === l,
                selectedConversation: w.A.getConversation(B.A.getSelectedConversationId(n.id)),
                selectedHydratedMessages: w.A.isFullyHydrated(B.A.getSelectedConversationId(n.id))
                    ? w.A.getHydratedMessages(B.A.getSelectedConversationId(n.id))
                    : null,
                isSelectionHydrating: w.A.isConversationFetchPending(B.A.getSelectedConversationId(n.id), !0),
            }),
            [n.id, l],
        ),
        N = (0, ee.p0)({ value: T, shouldUpdate: _ }),
        M = (0, ee.p0)({ value: j, shouldUpdate: _ }),
        R = r.useMemo(
            () =>
                null != N
                    ? (function (e, t, n, l) {
                          let i = (function (e, t, n) {
                                  let l = new Set(e.messageIds),
                                      i = [],
                                      s = new Set(),
                                      a = 0;
                                  if (
                                      (t.forEach((t) => {
                                          0 > ei.default.compare(t.id, e.startMessageId) ||
                                              ei.default.compare(t.id, e.endMessageId) > 0 ||
                                              (l.has(t.id)
                                                  ? i.push({ record: t, isOnTopic: !0 })
                                                  : a < 10 && (i.push({ record: t, isOnTopic: !1 }), a++),
                                              s.add(t.id));
                                      }),
                                      null != n)
                                  )
                                      for (let e of n)
                                          s.has(e.id) || (i.push({ record: e, isOnTopic: !0 }), s.add(e.id));
                                  return (i.sort((e, t) => ei.default.compare(e.record.id, t.record.id)), i);
                              })(t, n, l),
                              s = [],
                              a = null,
                              r = "";
                          for (let t of i) {
                              (null == a || (0, er.A)(e, a, t.record)) && (r = t.record.id);
                              let n = ef(e, t.record, (0, eo.kf)(t.record));
                              if (null != n) {
                                  let e,
                                      l = s[s.length - 1];
                                  null != l && te(l) && l.group.type === n
                                      ? (e = l)
                                      : ((e = { group: { type: n, content: [], key: t.record.id }, isOnTopic: !1 }),
                                        s.push(e));
                                  let i = { type: es.TZK.MESSAGE, content: t.record, groupId: r };
                                  (e.group.content.push(i), t.isOnTopic && (e.isOnTopic = !0));
                              } else s.push({ record: t.record, isOnTopic: t.isOnTopic, groupId: r });
                              a = t.record;
                          }
                          return s;
                      })(n, N, y, M)
                    : [],
            [n, N, y, M],
        ),
        [D, L] = r.useState(null),
        k = o?.messageId,
        P = null != k && R.some((e) => !te(e) && e.record.id === k);
    return (r.useEffect(() => {
        if (!P || null == k) return;
        let e = document.getElementById(`overlay-msg-${k}`),
            t = i?.current;
        null != e &&
            null != t &&
            t.scrollIntoViewNode({
                node: e,
                padding: 64,
                animate: !0,
                callback: () => L((e) => ({ messageId: k, key: (e?.key ?? 0) + 1 })),
            });
    }, [o, k, P, i]),
    null == N)
        ? null
        : (0, a.jsxs)(q.animated.div, {
              className: th.Nr,
              style: {
                  top: t.cardTop,
                  bottom: 0,
                  left: t.cardInsetLeft,
                  right: t.cardInsetRight,
                  opacity: t.cardOpacity,
                  borderColor: E,
                  borderRadius: A.to((e) => `${e}px ${e}px 0 0`),
                  boxShadow: f.to((e) => `0 8px 24px rgba(0, 0, 0, ${e})`),
              },
              children: [
                  (0, a.jsx)(q.animated.div, { className: th.sB, style: { opacity: t.bodyTintOpacity } }),
                  (0, a.jsx)(q.animated.div, {
                      style: { paddingTop: C, paddingLeft: C, paddingRight: C },
                      children: (0, a.jsx)(eX, { channel: n, conversation: N, requestDismiss: s }),
                  }),
                  (0, a.jsxs)("div", {
                      className: th.gk,
                      children: [
                          (0, a.jsx)(Y.zC, {
                              className: th.XG,
                              ref: i,
                              onScroll: b,
                              children: (0, a.jsxs)(q.animated.div, {
                                  style: { paddingLeft: C, paddingRight: C },
                                  children: [
                                      (0, a.jsx)(tn, {
                                          channel: n,
                                          focusStream: R,
                                          isCollapsed: h || "navigation" === d,
                                          isHydrating: _ && v,
                                          flashTarget: D,
                                      }),
                                      (0, a.jsx)("div", { className: th.lB }),
                                  ],
                              }),
                          }),
                          (0, a.jsx)("div", { ref: I, className: th.iX, "aria-hidden": !0 }),
                          x && (0, a.jsx)("div", { className: th.aE, "aria-hidden": !0 }),
                      ],
                  }),
              ],
          });
}
function tg(e) {
    let { channel: t } = e,
        { bannerMeasurementRef: n } = W(),
        { conversationFocus: l, dismissReason: i, clearDismissReason: s, dismissFocus: o } = (0, V.D7)(),
        d = null != l,
        [h, m] = r.useState(null),
        g = r.useRef(!1),
        p = r.useRef(null),
        A = r.useCallback(
            async (e) => {
                if (d && !g.current) {
                    if (((g.current = !0), "return" === e)) {
                        let e = w.A.getConversation(B.A.getSelectedConversationId(t.id));
                        if (null != e)
                            try {
                                await y.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 });
                            } catch (e) {}
                        await (async function (e) {
                            let t = e.current,
                                n = t?.getScrollerNode();
                            null == t ||
                                null == n ||
                                n.scrollTop <= 5 ||
                                (await new Promise((e) => {
                                    t.scrollTo({ to: 0, animate: !0, callback: () => e() });
                                }));
                        })(p);
                    }
                    (o(e), (g.current = !1));
                }
            },
            [t.id, d, o, p],
        );
    (!(function (e, t) {
        let { conversationFocus: n } = (0, V.D7)(),
            l = (0, u.cf)(
                [eC.A],
                () => {
                    let t = eC.A.getMessages(e.id);
                    return { jumpTargetId: t.jumpTargetId ?? null, jumpSequenceId: t.jumpSequenceId };
                },
                [e.id],
            ),
            i = r.useRef(l),
            s = r.useRef(null);
        (r.useEffect(() => {
            if (null == n) return;
            let t = eC.A.getMessages(e.id);
            ((i.current = { jumpTargetId: t.jumpTargetId ?? null, jumpSequenceId: t.jumpSequenceId }),
                (s.current = w.A.getConversation(B.A.getSelectedConversationId(e.id))));
        }, [n, e.id]),
            r.useEffect(() => {
                if (null == n) return;
                let { jumpTargetId: e, jumpSequenceId: a } = i.current;
                (l.jumpTargetId === e && l.jumpSequenceId === a) ||
                    s.current?.messageIds.some((e) => e === l.jumpTargetId) ||
                    t("navigation");
            }, [n, l, t]));
    })(t, A),
        r.useEffect(() => {
            if (d)
                return (
                    eE._.subscribe(es.jej.CONVERSATIONS_FOCUS_MODE_CLOSE, e),
                    () => {
                        eE._.unsubscribe(es.jej.CONVERSATIONS_FOCUS_MODE_CLOSE, e);
                    }
                );
            function e() {
                A("return");
            }
        }, [d, A]));
    let f = r.useCallback(() => {
            A("return");
        }, [A]),
        C = r.useMemo(
            () => ({
                from: () => ({
                    cardTop: n.current ?? 0,
                    cardInsetLeft: 4,
                    cardInsetRight: 16,
                    bodyTintOpacity: 0,
                    cardOpacity: 1,
                }),
                enter: { cardTop: 32, cardInsetLeft: 32, cardInsetRight: 32, bodyTintOpacity: 1, cardOpacity: 1 },
                leave: () => {
                    var e;
                    return (
                        (e = n.current),
                        "navigation" === i
                            ? { cardTop: 32, cardInsetLeft: 32, cardInsetRight: 32, bodyTintOpacity: 0, cardOpacity: 0 }
                            : {
                                  cardTop: e ?? 0,
                                  cardInsetLeft: 4,
                                  cardInsetRight: 16,
                                  bodyTintOpacity: 0,
                                  cardOpacity: 1,
                              }
                    );
                },
                config: () => (e) => ("leave" !== e ? tr : "navigation" === i ? tc : to),
                onRest: (e, t) => {
                    ("leave" === t.phase && s(), "enter" === t.phase && m(t.item ?? null));
                },
            }),
            [i, n, s],
        ),
        E = (0, Q.p)(l?.conversationId ?? null, C, "respect-motion-settings");
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: c()(th.tB, !d && th.Vq, {
                    [th.Em]: !d && "navigation" === i,
                    [th.Zp]: !d && "navigation" !== i,
                }),
                onClick: f,
                "aria-hidden": !0,
            }),
            E((e, n) =>
                null == n
                    ? null
                    : (0, a.jsx)(tm, {
                          style: e,
                          channel: t,
                          conversationId: n,
                          scrollerRef: n === l?.conversationId ? p : void 0,
                          requestDismiss: A,
                          focusTarget: n === h && n === l?.conversationId ? l : null,
                      }),
            ),
        ],
    });
}
function tp(e) {
    let { channel: t } = e,
        { conversationFocus: n, dismissReason: l } = (0, V.D7)();
    return null == n && null === l ? null : (0, a.jsx)(tg, { channel: t });
}
var tA = n(708988),
    tf = n(872351),
    tC = n(359144);
let tE = (0, q.animated)("button"),
    tx = (0, k.P)(ej.E);
function tS(e) {
    e.preventDefault();
}
let tI = r.memo(function (e) {
    let t,
        n,
        l,
        i,
        s,
        {
            conversation: o,
            layout: d,
            isExpanded: u,
            anchorId: h,
            hoveredConversationId: m,
            selectedConversationId: g,
            isFocusOverlayOpen: p,
            onHoverConversationChange: A,
            onJump: f,
        } = e,
        C = g === o.id,
        E = m === o.id,
        x = null != m && !E,
        S = null == h ? "up" : ei.default.compare(o.startMessageId, h) > 0 ? "down" : "up",
        I = o.title,
        b = Math.min(16, Math.max(4, Math.round(0.6 * I.length))),
        y = (0, J.z)({ y: d.y, opacity: +!d.hidden, config: ts }, "respect-motion-settings"),
        _ = (0, J.z)(
            {
                ...((t = u && C),
                (n = 0),
                u && (C && E ? (n = -17) : C ? (n = -13) : E && (n = -24)),
                (l = 0),
                (i = 4),
                (s = 1),
                C && E ? ((l = 0), (i = 0), (s = 0.5)) : u && E && ((l = 1), (i = 0), (s = 1)),
                {
                    textScale: u ? 1 : 0.5,
                    textX: n,
                    textOpacity: +!!u,
                    lineScaleX: u ? 3 : 1,
                    pillOpacity: +!!t,
                    pillX: t ? (E ? -4 : 0) : 8,
                    pillScale: t ? 1 : 0.85,
                    arrowOpacity: l,
                    arrowX: i,
                    arrowScale: s,
                }),
                lineWidth: b,
                lineOpacity: +(!u && !d.hidden),
                config: ta,
            },
            "respect-motion-settings",
        ),
        T = r.useCallback(() => A(o.id), [A, o.id]),
        j = r.useCallback(() => A(null), [A]),
        v = r.useCallback(() => f(o.id), [f, o.id]),
        N = d.hidden || d.edge;
    return (0, a.jsxs)(tE, {
        "aria-current": C ? "true" : void 0,
        "aria-hidden": N ? "true" : void 0,
        className: c()(tC.ng, { [tC._D]: C, [tC.DJ]: E, [tC.KZ]: x }),
        style: {
            transform: y.y.to((e) => `translateY(${e}px)`),
            opacity: y.opacity,
            pointerEvents: N ? "none" : void 0,
        },
        onMouseDown: tS,
        onMouseEnter: T,
        onMouseLeave: j,
        onClick: v,
        children: [
            (0, a.jsx)(q.animated.span, {
                className: c()(tC.Og, p && tC.v7),
                style: {
                    opacity: _.pillOpacity,
                    transform: (0, q.to)(
                        [_.pillX, _.pillScale],
                        (e, t) => `translateY(-50%) translateX(${e}px) scale(${t})`,
                    ),
                },
                children: (0, a.jsx)(ej.E, {
                    tag: "span",
                    variant: "body-md/semibold",
                    color: "none",
                    className: tC.B6,
                    children: I,
                }),
            }),
            (0, a.jsx)(tx, {
                tag: "span",
                variant: C ? "body-md/semibold" : "body-md/normal",
                color: C ? "text-strong" : E ? "text-default" : x ? "text-muted" : "text-subtle",
                className: tC.QV,
                lineClamp: 1,
                style: {
                    opacity: _.textOpacity,
                    transform: (0, q.to)([_.textScale, _.textX], (e, t) => `scale(${e}) translateX(${t}px)`),
                },
                children: I,
            }),
            (0, a.jsx)("span", {
                className: tC.iF,
                children: (0, a.jsx)(q.animated.span, {
                    className: tC.iN,
                    style: {
                        width: _.lineWidth,
                        opacity: _.lineOpacity,
                        transform: _.lineScaleX.to((e) => `scaleX(${e})`),
                    },
                }),
            }),
            (0, a.jsx)(q.animated.span, {
                className: tC.$N,
                "aria-hidden": "true",
                style: {
                    opacity: _.arrowOpacity,
                    transform: (0, q.to)([_.arrowX, _.arrowScale], (e, t) => `translateX(${e}px) scale(${t})`),
                },
                children:
                    "down" === S
                        ? (0, a.jsx)(tA.ArrowSmallDownIcon, { size: "refresh_sm", color: "currentColor" })
                        : (0, a.jsx)(tf.ArrowSmallUpIcon, { size: "refresh_sm", color: "currentColor" }),
            }),
        ],
    });
});
function tb(e) {
    let {
            items: t,
            isExpanded: n,
            anchorId: l,
            hoveredConversationId: i,
            selectedConversationId: s,
            showTopFade: o,
            showBottomFade: d,
            isFocusOverlayOpen: u,
            onHoverConversationChange: h,
            onJump: m,
        } = e,
        g = r.useMemo(() => (n && null != s ? (t.find((e) => e.conversation.id === s)?.slot ?? -1) : -1), [n, t, s]),
        p = r.useMemo(() => {
            let e = new Map();
            for (let t = -3; t <= 9; t++)
                e.set(
                    t,
                    (function (e) {
                        let t,
                            { slot: n, jumpedSlot: l, isExpanded: i, showTopFade: s, showBottomFade: a } = e,
                            r = n < 0 || n > 6;
                        return (
                            i
                                ? ((t = tu(28) + 28 * n), l >= 0 && n !== l && (t += n < l ? -8 : 8))
                                : (t = tu(14) + 14 * n),
                            {
                                y: t,
                                hidden: r,
                                edge: i ? !r && ((0 === n && s) || (6 === n && a)) : (n <= 0 && s) || (n >= 6 && a),
                            }
                        );
                    })({ slot: t, jumpedSlot: g, isExpanded: n, showTopFade: o, showBottomFade: d }),
                );
            return e;
        }, [g, n, o, d]);
    return (0, a.jsx)("div", {
        className: c()(tC._R, n && tC.h1),
        role: "list",
        "aria-label": eU.intl.string(eO.default["Sw/4fg"]),
        children: t.map((e) => {
            let { conversation: t, slot: r } = e,
                o = p.get(r);
            return null == o
                ? null
                : (0, a.jsx)(
                      tI,
                      {
                          conversation: t,
                          layout: o,
                          isExpanded: n,
                          anchorId: l,
                          hoveredConversationId: i,
                          selectedConversationId: s,
                          isFocusOverlayOpen: u,
                          onHoverConversationChange: h,
                          onJump: m,
                      },
                      t.id,
                  );
        }),
    });
}
var ty = n(778712),
    t_ = n(97808),
    tT = n(538355),
    tj = n(854627),
    tv = n(253932),
    tN = n(562153);
n(575279);
var tM = n(437057);
let tR = [
        { name: "40%", l1: "75%", l2: "50%" },
        { name: "55%", l1: "90%", l2: null },
        { name: "30%", l1: "60%", l2: "80%" },
        { name: "65%", l1: "45%", l2: "70%" },
    ],
    tD = {};
function tL(e) {
    let { channel: t, message: n } = e,
        l = tN.Ay.useName(t.guild_id, t.id, n.author),
        { avatarSrc: i, avatarDecorationSrc: s } = (0, tj.A)({
            userId: n.author.id,
            guildId: t.guild_id,
            size: ty._3.SIZE_32,
        }),
        { content: o } = (0, tT.A)(n, tD),
        c = tv.PZ.useSetting(),
        d = r.useMemo(() => (0, el.mk)(n.timestamp, !0, c), [n.timestamp, c]);
    return (0, a.jsxs)("div", {
        className: tM.QS,
        children: [
            (0, a.jsx)(t_.eu, {
                className: tM.MM,
                src: i,
                avatarDecoration: s,
                size: ty._3.SIZE_32,
                "aria-hidden": !0,
            }),
            (0, a.jsxs)("div", {
                className: tM.gp,
                children: [
                    (0, a.jsxs)("div", {
                        className: tM.yl,
                        children: [
                            (0, a.jsx)(ej.E, {
                                variant: "body-sm/semibold",
                                color: "text-default",
                                tag: "span",
                                lineClamp: 1,
                                children: l,
                            }),
                            (0, a.jsx)(ej.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                tag: "span",
                                lineClamp: 1,
                                children: d,
                            }),
                        ],
                    }),
                    (0, a.jsx)(ej.E, { variant: "body-sm/normal", color: "text-default", children: o }),
                ],
            }),
        ],
    });
}
function tk() {
    return (0, a.jsx)("div", {
        className: tM.Rq,
        "aria-hidden": !0,
        children: Array.from({ length: 4 }, (e, t) => {
            let n = tR[t % tR.length];
            return (0, a.jsxs)(
                "div",
                {
                    className: tM.uA,
                    children: [
                        (0, a.jsx)("div", { className: tM.h }),
                        (0, a.jsxs)("div", {
                            className: tM.jE,
                            children: [
                                (0, a.jsx)("div", { className: tM.zw, style: { width: n.name } }),
                                (0, a.jsx)("div", { className: tM.P4, style: { width: n.l1 } }),
                                null != n.l2 && (0, a.jsx)("div", { className: tM.P4, style: { width: n.l2 } }),
                            ],
                        }),
                    ],
                },
                t,
            );
        }),
    });
}
function tP(e) {
    let { channel: t, conversationId: n } = e,
        { conversationFocus: l } = (0, V.D7)(),
        i = (0, u.bG)([w.A], () => w.A.getHydratedMessages(n), [n]),
        s = r.useMemo(() => i?.slice(0, 4) ?? null, [i]);
    return (0, a.jsx)("div", {
        className: c()(tM.Zt, null != l && tM.CU),
        children: (0, a.jsx)("div", {
            className: tM.eU,
            children:
                null == s
                    ? (0, a.jsx)(tk, {})
                    : s.length > 0
                      ? (0, a.jsx)("div", {
                            className: tM.z0,
                            children: s.map((e) => (0, a.jsx)(tL, { channel: t, message: e }, e.id)),
                        })
                      : null,
        }),
    });
}
var tO = n(130791);
function tU(e) {
    let { channel: t, scrollManager: n, conversations: l } = e,
        i = (0, u.bG)([B.A], () => B.A.getSelectedConversationId(t.id), [t.id]),
        { selectAndFocusConversation: s } = W(),
        { conversationFocus: o, dismissReason: d } = (0, V.D7)(),
        h = null != o,
        m = (function (e) {
            let [t, n] = r.useState(null);
            return (
                r.useEffect(() => {
                    function t(e) {
                        return n(e?.id ?? null);
                    }
                    return (e.addAutomaticAnchorCallback(t, !0), () => e.removeAutomaticAnchorCallback(t));
                }, [e]),
                t
            );
        })(n),
        g = r.useMemo(
            () =>
                0 === l.length
                    ? null
                    : (l[
                          (function (e, t) {
                              if (0 === e.length) return 0;
                              if (null == t) return e.length - 1;
                              let n = e.findLastIndex((e) => 0 >= ei.default.compare(e.startMessageId, t));
                              return n >= 0 ? n : 0;
                          })(l, m)
                      ]?.id ?? null),
            [m, l],
        ),
        p = r.useMemo(
            () =>
                0 === l.length
                    ? null
                    : null != i && l.some((e) => e.id === i)
                      ? i
                      : null != g && l.some((e) => e.id === g)
                        ? g
                        : l[l.length - 1].id,
            [g, l, i],
        ),
        { clampLow: A, clampHigh: f } = (function (e) {
            if (0 === e) return { clampLow: 0, clampHigh: 0 };
            let t = Math.min(2, e - 1),
                n = Math.max(t, e - 1 - 2);
            return { clampLow: t, clampHigh: n };
        })(l.length),
        C = r.useMemo(
            () =>
                (function (e, t, n, l) {
                    if (0 === e.length) return 0;
                    let i = null != t ? e.findIndex((e) => e.id === t) : -1,
                        s = i >= 0 ? i : e.length - 1;
                    return (0, tl.clamp)(s, n, l);
                })(l, p, A, f),
            [l, p, A, f],
        ),
        [E, x] = r.useState(!1),
        S = r.useCallback(() => x(!1), []),
        I = r.useMemo(
            () =>
                (function (e, t) {
                    let n = [];
                    for (let l = -6; l <= td; l++) {
                        let i = t + l;
                        i >= 0 && i < e.length && n.push({ conversation: e[i], index: i, slot: 3 + l });
                    }
                    return n;
                })(l, C),
            [l, C],
        ),
        b = r.useMemo(() => I.filter((e) => e.slot >= 0 && e.slot <= 6).map((e) => e.conversation), [I]),
        { showTopFade: y, showBottomFade: _ } = r.useMemo(
            () => ({ showTopFade: C >= 3, showBottomFade: C < l.length - 3 }),
            [C, l.length],
        ),
        T = r.useRef(null),
        [j, v] = r.useState(null),
        N = null != j && j !== i ? j : null;
    r.useEffect(() => {
        (0, F.p7)(t.id, b.length);
    }, [t.id]);
    let M = r.useCallback(
            (e) => {
                (null != e &&
                    e !== i &&
                    H.X.trackPreviewImpression({ channelId: t.id, conversationId: e, isFocusMode: h }),
                    v(e),
                    null != e && e !== i && (0, F.qC)(t.id, e, { previewLimit: 4 }));
            },
            [t.id, h, i],
        ),
        R = r.useCallback(() => {
            (v(null), S());
        }, [S]),
        D = r.useCallback(
            (e) => {
                (H.X.trackTopicsUnitClicked({ channelId: t.id, conversationId: e, isFocusMode: h }),
                    s(e, { cacheType: "channel" }),
                    S());
            },
            [t.id, S, h, s],
        ),
        L = r.useCallback(() => (null != N ? (0, a.jsx)(tP, { channel: t, conversationId: N }) : null), [t, N]),
        k = r.useCallback(
            (e) => {
                let t;
                (null != (t = n.ref.current?.getScrollerNode?.()) && 0 === e.deltaMode && (t.scrollTop += e.deltaY),
                    E && (v(null), S()));
            },
            [n, E, S],
        ),
        P = r.useCallback(() => {
            (x(!0),
                H.X.trackTopicsUnitImpression({
                    channelId: t.id,
                    conversationIds: b.map((e) => e.id),
                    isFocusMode: h,
                }));
        }, [t.id, b, h]);
    return 0 === l.length
        ? null
        : (0, a.jsx)("div", {
              className: c()(tO.kL, h && tO.tW, { [tO._Y]: !h && "navigation" === d, [tO.J_]: !h && "return" === d }),
              children: (0, a.jsxs)("div", {
                  className: c()(tO.rI, E && tO.RK),
                  onMouseEnter: P,
                  onMouseLeave: R,
                  onWheel: h ? void 0 : k,
                  children: [
                      (0, a.jsx)("div", { className: c()(tO.oT, E && tO.RK), "aria-hidden": !0 }),
                      (0, a.jsx)(e_.Y, {
                          targetElementRef: T,
                          shouldShow: E && null != N,
                          position: "top",
                          align: "right",
                          spacing: 12,
                          animation: e_.Y.Animation.FADE,
                          renderPopout: L,
                          children: () =>
                              (0, a.jsx)("div", {
                                  ref: T,
                                  className: c()(tO.nd, { [tO.mc]: E, [tO._z]: !E, [tO.OP]: E && y, [tO.yc]: E && _ }),
                                  style: { height: 188 },
                                  children: (0, a.jsx)(tb, {
                                      items: I,
                                      isExpanded: E,
                                      anchorId: m,
                                      hoveredConversationId: j,
                                      selectedConversationId: i,
                                      showTopFade: y,
                                      showBottomFade: _,
                                      isFocusOverlayOpen: h,
                                      onHoverConversationChange: M,
                                      onJump: D,
                                  }),
                              }),
                      }),
                  ],
              }),
          });
}
function tG(e) {
    let { channel: t, scrollManager: n } = e,
        l = (0, $.sV)(t.guild_id, "scrollbar_chips"),
        i = (0, u.yK)(
            [ev.A, w.A],
            () =>
                l
                    ? (ev.A.getConversationIds(t.id) ?? []).flatMap((e) => {
                          let t = w.A.getConversation(e);
                          return null == t ? [] : [t];
                      })
                    : [],
            [t.id, l],
        ),
        s = (0, u.bG)([ev.A], () => ev.A.getCacheVersion());
    return l && 0 !== i.length ? (0, a.jsx)(tU, { channel: t, scrollManager: n, conversations: i }, s) : null;
}
function tw(e) {
    let { channel: t, scrollManager: n } = e,
        l = (0, $.sV)(t.guild_id, "scrollbar_chips");
    return (0, a.jsxs)(a.Fragment, {
        children: [(0, a.jsx)(tp, { channel: t }), l && (0, a.jsx)(tG, { channel: t, scrollManager: n })],
    });
}
var tF = n(354328),
    tH = n(807632),
    tB = n(875317),
    tV = n(164956),
    tK = n(302031),
    tz = n(391820),
    tW = n(141343),
    t$ = n(72314),
    tq = n(580745),
    tZ = n(834942),
    tX = n(576705),
    tJ = n(217366),
    tY = n(399263),
    tQ = n(287809),
    t0 = n(234320),
    t1 = n(863439),
    t2 = n(326337),
    t3 = n(125435);
function t4(e) {
    let { compact: t, messages: n, attachmentSpecs: l, totalHeight: i, groupSpacing: s } = e;
    return r.useMemo(() => {
        let e = Array(n.length).fill(void 0);
        for (let [t, n] of l) e[t] = n;
        return (0, a.jsx)("div", {
            className: t3.i,
            style: { height: i },
            children: n.map((n, l) =>
                (0, a.jsx)(eQ.A, { groupSpacing: s, compact: t, messages: n, attachmentSpecs: e[l] }, l),
            ),
        });
    }, [t, n, l, i, s]);
}
var t7 = n(830178),
    t5 = n(116903),
    t6 = n(375901),
    t8 = n(381941),
    t9 = n(621466),
    ne = n(315710),
    nt = n(951001),
    nn = n(334738),
    nl = n(267102),
    ni = n(976860),
    ns = n(863922),
    na = n(965407);
function nr(e, t) {
    let n = e.offsetTop,
        l = e.offsetParent;
    for (; null != l && l !== t && (0, t9.vq)(l, HTMLElement);) ((n += l.offsetTop ?? 0), (l = l.offsetParent));
    return n;
}
let no = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);
function nc(e) {
    if (null == e.jumpTargetId || !e.ready) return null;
    let { jumpTargetId: t, jumpTargetOffset: n } = e;
    if (e.has(t) || (!e.hasMoreBefore && t === ei.default.castChannelIdAsMessageId(e.channelId))) {
        if (0 === n) return t;
        let l = e.getByIndex(e.indexOf(t) + n);
        return l?.id ?? t;
    }
    let l = [
            t,
            ...e.map((e) => {
                let { id: t } = e;
                return t;
            }),
        ].sort(ei.default.compare),
        i = l.indexOf(t),
        s = l[i + (Math.abs(n) > 0 ? n : 1)] ?? l[i - 1];
    return null != s ? s : null;
}
let nd = { scrollTop: 0, scrollHeight: 0, offsetHeight: 0 };
class nu {
    props;
    ref = r.createRef();
    automaticAnchor = null;
    messageFetchAnchor = null;
    focusAnchor = null;
    scrollPositionHolds = new Set();
    loading;
    jumping = !1;
    pinned;
    dragging = !1;
    isAtBottom = null;
    prevScrollTop = null;
    anchorTimeout = null;
    initialScrollTop = null;
    restoreSavedScroll = !1;
    acking = !1;
    scrollCounter = 0;
    offsetHeightCache = 0;
    scrollHeightCache = 0;
    scrollTopCache = -1;
    scrollHeightBeforeLoad = null;
    loadMorePausedUntilUserScroll = !1;
    _bottomAnchor = null;
    _automaticAnchorCallbacks = [];
    _scrollCompleteCallbacks = [];
    constructor(e) {
        if (((this.props = e), (this.loading = e.messages.loadingMore), null != e.messages.jumpTargetId))
            this.pinned = !1;
        else {
            let t = t$.A.isAtBottom(e.channel.id);
            ((this.pinned = t ?? !0),
                (this.initialScrollTop = t ? null : (t$.A.getChannelDimensions(e.channel.id)?.scrollTop ?? null)));
            let n = (0, ni.JK)().location.state;
            this.restoreSavedScroll = n?.restoreSavedScroll === !0;
        }
    }
    isReady() {
        return this.props.messages.ready;
    }
    isLoading() {
        return this.loading || this.props.messages.loadingMore;
    }
    isPinned() {
        return this.pinned && !this.props.messages.hasMoreAfter;
    }
    isJumping() {
        return this.jumping;
    }
    isDragging() {
        return this.dragging;
    }
    isInitialized() {
        return void 0 === this.initialScrollTop;
    }
    isScrollLoadingDisabled() {
        return (
            !!this.loadMorePausedUntilUserScroll ||
            this.isLoading() ||
            !this.isInitialized() ||
            this.isJumping() ||
            this.isDragging() ||
            !this.props.canLoadMore
        );
    }
    isActivelyScrolling() {
        return this.scrollCounter >= 5;
    }
    getDocument() {
        return this.ref.current?.getScrollerNode()?.ownerDocument;
    }
    getElementFromMessageId(e) {
        let t = this.getDocument(),
            {
                channel: { id: n },
            } = this.props;
        return null == t ? null : (0, eJ.Av)(t, n, e);
    }
    isScrolledToBottom() {
        let {
            scrollTop: e,
            scrollHeight: t,
            offsetHeight: n,
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.getScrollerState();
        return e >= t - n - 2 && !this.props.messages.hasMoreAfter;
    }
    mergePropsAndUpdate(e) {
        let t = this.props.windowId;
        (this.mergePropsAndUpdate_(e),
            this.acking && t !== this.props.windowId && ((this.acking = !1), (0, nn.Z5)(this.props.channel.id, t)),
            this.props.messages.ready && this.enableAutomaticAck());
    }
    mergePropsAndUpdate_(e) {
        let t = this.props.messages,
            n = this.props.focusId;
        this.props = { ...e };
        let { offsetHeight: l, scrollHeight: i } = this.getScrollerState(),
            s = this.isHeightChange(l, i);
        if (
            ((this.offsetHeightCache = l),
            (this.scrollHeightCache = i),
            (this.loading = e.messages.loadingMore),
            t.channelId !== e.messages.channelId)
        )
            ((this.loadMorePausedUntilUserScroll = !1), (this.scrollHeightBeforeLoad = null));
        else if (null != this.scrollHeightBeforeLoad && !e.messages.loadingMore) {
            let e = i - this.scrollHeightBeforeLoad;
            ((this.scrollHeightBeforeLoad = null),
                (this.loadMorePausedUntilUserScroll = this.loadMorePausedUntilUserScroll || e < 100));
        }
        if (this.isInitialized() || this.isReady()) {
            if (!this.isInitialized()) return void this.restoreScroll();
        } else {
            null == e.messages.jumpTargetId && this.scrollTo(Number.MAX_SAFE_INTEGER);
            return;
        }
        if (null != e.messages.jumpTargetId) {
            if (this.isLoading()) return;
            let n = nc(e.messages);
            if (null == n || this.isJumping() || e.messages.jumpSequenceId === t.jumpSequenceId) {
                if (this.isJumping())
                    return void (null != n
                        ? this.scrollToMessage({ jumpTargetId: n, animate: !0 })
                        : (this.jumping = !1));
            } else {
                let l,
                    i = t.first();
                (null != i &&
                    e.messages.last() !== t.last() &&
                    e.messages.first() !== t.first() &&
                    (l = ei.default.extractTimestamp(i.id)),
                    this.scrollToMessage({
                        jumpTargetId: n,
                        animate: !0,
                        fromTimestamp: l,
                        onJumpComplete: e.messages.onJumpComplete,
                    }));
                return;
            }
        }
        if (e.messages.jumpedToPresent && t.jumpSequenceId !== e.messages.jumpSequenceId) {
            ((this.jumping = !0), this.scrollTo(0), this.setScrollToBottom(!0));
            return;
        }
        let a = e.messages.last(),
            r = t.last(),
            o = na.A.getOptions(a?.id ?? "");
        if (null != a && a.state === es.cmJ.SENDING && r?.id !== a.id && o?.doNotScroll !== !0)
            return void this.setScrollToBottom();
        let { focusId: c } = this.props;
        if (null != c && n !== c) {
            let e = this.getElementFromMessageId(c);
            if (null != e)
                return void this.ref.current?.scrollIntoViewNode({
                    node: e,
                    padding: 16 + this.props.additionalMessagePadding,
                    callback: this.handleScroll,
                });
        }
        s && this.fixScrollPosition(l, i);
    }
    getAnchorData(e, t, n) {
        let l = this.getElementFromMessageId(e),
            i = this.ref.current?.getScrollerNode();
        if (!(0, t9.vq)(l) || null == i) return null;
        let { offsetHeight: s } = l,
            a = nr(l, i),
            r = a - t;
        return (
            null != n && (r = Math.max(-s, Math.min(n, r))),
            { id: e, offsetFromTop: r, offsetTop: a, offsetHeight: s, clamped: null != r }
        );
    }
    cleanAutomaticAnchor() {
        this.setAutomaticAnchor(null);
    }
    newMessageBarBuffer() {
        return this.props.channel.isForumPost() ? 64 : 32;
    }
    findAnchor() {
        let { messages: e, hasUnreads: t, channel: n } = this.props,
            l = this.getScrollerState(),
            { scrollTop: i } = l,
            s = t && i >= this.newMessageBarBuffer() ? this.newMessageBarBuffer() : 0,
            a = null,
            r = -1,
            o = !1;
        for (;;) {
            var c;
            let t = -1 === (c = r) ? ei.default.castChannelIdAsMessageId(n.id) : e._array[c]?.id;
            if (null == t) break;
            let d = this.getAnchorData(t, i);
            if (((this._bottomAnchor = d), o && null != d && d.offsetTop > i + s + l.offsetHeight)) break;
            if (o) {
                r++;
                continue;
            }
            (null != d && (d.offsetTop >= i + s || r === e.length - 1) && ((a = d), (o = !0)), r++);
        }
        return a;
    }
    findFetchAnchor(e) {
        let { messages: t } = this.props,
            { scrollTop: n } = this.getScrollerState(),
            l = e ? -1 : 1,
            i = null,
            s = t._array.length - 1;
        for (let a = e ? s : 0; null != t._array[a]; a += l) {
            let e = t._array[a],
                l = this.getAnchorData(e.id, n);
            if (null != l) {
                i = l;
                break;
            }
        }
        return i;
    }
    getAnchorFixData() {
        let e = this.ref.current?.getScrollerNode();
        if (null == e) return null;
        for (let t of [this.focusAnchor, this.isLoading() ? null : this.messageFetchAnchor, this.automaticAnchor]) {
            if (null == t) continue;
            let n = this.getElementFromMessageId(t.id);
            if (!(0, t9.vq)(n)) continue;
            let l = t === this.messageFetchAnchor ? t.offsetHeight - n.offsetHeight : 0;
            return { node: n, fixedScrollTop: nr(n, e) - (t.offsetFromTop + l) };
        }
        return null;
    }
    fixAnchorScrollPosition() {
        let e = this.getAnchorFixData();
        if (null == e) return void this.handleScroll();
        let { node: t, fixedScrollTop: n } = e;
        (null != this.focusAnchor
            ? (this.isPinned()
                  ? this.scrollTo(Number.MAX_SAFE_INTEGER, !1, this.handleScroll)
                  : this.mergeTo(n, this.handleScroll),
              this.ref.current?.scrollIntoViewNode({
                  node: t,
                  padding: 16 + this.props.additionalMessagePadding,
                  callback: this.handleScroll,
              }))
            : this.mergeTo(n, this.handleScroll),
            this.isActivelyScrolling() ? this.setAutomaticAnchor(null) : this.setAutomaticAnchor(this.findAnchor()));
    }
    hasAnchor() {
        return null != this.focusAnchor || null != this.messageFetchAnchor || null != this.automaticAnchor;
    }
    updateFocusAnchor(e, t, n) {
        let l = (this.focusAnchor = null != e ? this.getAnchorData(e, t) : null);
        null != l && (l.offsetFromTop >= n || t > l.offsetTop + l.offsetHeight) && (this.focusAnchor = null);
    }
    handleFocusAnchorScroll(e, t) {
        this.updateFocusAnchor(this.focusAnchor?.id, e, t);
    }
    updateFetchAnchor(e, t, n) {
        let l = this.ref.current?.getScrollerNode();
        null != this.messageFetchAnchor &&
            null != l &&
            (this.messageFetchAnchor = this.getAnchorData(
                this.messageFetchAnchor.id,
                e,
                this.isInPlaceholderRegion({ scrollTop: e, offsetHeight: t, scrollHeight: n }) > 0 ? t : void 0,
            ));
    }
    updateAutomaticAnchor(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = this.ref.current?.getScrollerNode();
        if (null == this.automaticAnchor || null == n) return;
        let l = this.getAnchorData(this.automaticAnchor.id, e);
        (t && null != l && null != this.automaticAnchor && (l.offsetFromTop = this.automaticAnchor.offsetFromTop),
            this.setAutomaticAnchor(l));
    }
    lockScrollPosition() {
        let e = Symbol();
        return (
            this.scrollPositionHolds.add(e),
            () => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        this.scrollPositionHolds.delete(e);
                    });
                });
            }
        );
    }
    updateVisibleMessagesDebounced = ti().debounce(ns.s_, 300);
    setAutomaticAnchor(e) {
        ((this.automaticAnchor = e),
            this._automaticAnchorCallbacks?.forEach((e) => e(this.automaticAnchor, this._bottomAnchor)),
            this.updateVisibleMessagesDebounced(this.props.channel.id, e?.id, this._bottomAnchor?.id));
    }
    getScrollerState() {
        return this.ref.current?.getScrollerState() ?? nd;
    }
    handleScroll = (e) => {
        if (!this.isInitialized()) return;
        let t = this.getScrollerState(),
            n = this.isScrolledToBottom(t);
        if (
            (n !== this.isAtBottom &&
                (n
                    ? ((this.isAtBottom = !0), this.props.handleScrollToBottom())
                    : ((this.isAtBottom = !1), this.props.handleScrollFromBottom())),
            t.offsetHeight !== this.offsetHeightCache || t.scrollHeight !== this.scrollHeightCache)
        )
            ((this.scrollCounter = 0),
                clearTimeout(this.anchorTimeout),
                this.isPinned() ||
                    (null == this.automaticAnchor
                        ? this.setAutomaticAnchor(this.findAnchor())
                        : this.updateAutomaticAnchor(t.scrollTop, !0)),
                clearTimeout(this.anchorTimeout),
                this.fixScrollPosition(t.offsetHeight, t.scrollHeight),
                (this.scrollTopCache = t.scrollTop));
        else {
            if (null != e && e.target !== this.ref.current?.getScrollerNode()) return;
            this.scrollTopCache !== t.scrollTop &&
                (this.loadMorePausedUntilUserScroll &&
                    null != e &&
                    0 === this.isInScrollTriggerLoadingRegion(t) &&
                    (this.loadMorePausedUntilUserScroll = !1),
                (this.pinned = n),
                (this.scrollCounter = Math.min(this.scrollCounter + 1, 5)),
                this.pinned
                    ? this.cleanAutomaticAnchor()
                    : null != this.automaticAnchor
                      ? this.updateAutomaticAnchor(t.scrollTop, !0)
                      : this.setAutomaticAnchor(this.findAnchor()),
                (this.scrollTopCache = t.scrollTop),
                clearTimeout(this.anchorTimeout),
                (this.anchorTimeout = setTimeout(() => {
                    ((this.scrollCounter = 0), (this.anchorTimeout = null), (this.prevScrollTop = null));
                    let { scrollHeight: e, offsetHeight: t } = this.getScrollerState();
                    this.isHeightChange(t, e)
                        ? this.handleScroll()
                        : (this.cleanAutomaticAnchor(), this.isPinned() || this.setAutomaticAnchor(this.findAnchor()));
                }, 35)));
        }
        if (
            (this.handleFocusAnchorScroll(t.scrollTop, t.offsetHeight),
            this.updateStoreDimensionsDebounced(),
            this.isScrollLoadingDisabled())
        )
            return (this.props.canLoadMore || this.enableAutomaticAck(), this.handleScrollSpeed(t));
        let l = this.isInScrollTriggerLoadingRegion(t);
        (1 === l ? this.loadMore() : 2 === l ? this.loadMore(!0) : this.enableAutomaticAck(),
            this.handleScrollSpeed(t));
    };
    handleResize = (e, t) => {
        let { offsetHeightCache: n, scrollHeightCache: l } = this;
        ("container" === t ? (n = e.contentRect.height) : "content" === t && (l = e.contentRect.height),
            this.isHeightChange(n, l) && this.fixScrollPosition(n, l));
    };
    handleMouseDown = (e) => {
        e.target === e.currentTarget && (this.dragging = !0);
    };
    handleMouseUp = () => {
        (this.dragging && (this.loadMorePausedUntilUserScroll = !1), (this.dragging = !1), this.handleScroll());
    };
    handleUserScrollGesture = () => {
        this.loadMorePausedUntilUserScroll && ((this.loadMorePausedUntilUserScroll = !1), this.handleScroll());
    };
    handleKeyDown = (e) => {
        no.has(e.key) && this.handleUserScrollGesture();
    };
    isHeightChange(e, t) {
        return e !== this.offsetHeightCache || t !== this.scrollHeightCache;
    }
    isInPlaceholderRegion(e) {
        let { scrollTop: t, offsetHeight: n, scrollHeight: l } = e,
            { messages: i, topPlaceholderHeight: s, bottomPlaceholderHeight: a } = this.props;
        return i.hasMoreBefore && t < s && l > n ? 1 : i.hasMoreAfter && t >= l - n - a ? 2 : 0;
    }
    isInScrollTriggerLoadingRegion(e) {
        let { scrollTop: t, offsetHeight: n, scrollHeight: l } = e,
            { messages: i } = this.props;
        return i.hasMoreBefore && t <= this.getOffsetToTriggerLoading("top", e) && l > n
            ? 1
            : i.hasMoreAfter && t >= this.getOffsetToTriggerLoading("bottom", e)
              ? 2
              : 0;
    }
    handleScrollSpeed(e) {
        if (this.isJumping() || this.isDragging() || !this.props.canLoadMore) return;
        let { scrollTop: t, offsetHeight: n, scrollHeight: l } = e,
            {
                prevScrollTop: i,
                props: { topPlaceholderHeight: s, bottomPlaceholderHeight: a },
            } = this;
        if (((this.prevScrollTop = t), null == i || this.isPinned() || this.isScrolledToBottom(e))) return;
        let r = this.isInPlaceholderRegion(e),
            o = t - i;
        0 !== r &&
            0 !== o &&
            (1 === r && t + o <= 0
                ? (this.mergeTo(s - n), (this.prevScrollTop = s - n))
                : 2 === r && t + o >= l - n && (this.mergeTo(l - a), (this.prevScrollTop = l - a)));
    }
    enableAutomaticAck() {
        this.isInitialized() &&
            !this.acking &&
            ((this.acking = !0),
            this.updateStoreDimensions(() => {
                (0, nn._9)(this.props.channel.id, this.props.windowId);
            }));
    }
    fixScrollPosition(e, t) {
        ((this.offsetHeightCache = e),
            (this.scrollHeightCache = t),
            (this.prevScrollTop = null),
            this.fixJumpTarget(),
            this.scrollPositionHolds.size > 0
                ? this.handleScroll()
                : this.isPinned() && null == this.focusAnchor
                  ? this.scrollTo(Number.MAX_SAFE_INTEGER, !1, this.handleScroll)
                  : this.fixAnchorScrollPosition(),
            this.isLoading() || (this.messageFetchAnchor = null));
    }
    fixJumpTarget() {
        if (!this.isJumping()) return;
        let { messages: e, hasUnreads: t } = this.props;
        if (null != e.jumpTargetId) {
            let n = nc(e);
            if (null == n) return;
            let l = this.getElementFromMessageId(n);
            (0, t9.vq)(l)
                ? this.scrollTo(this.getOffsetOrientationFromNode(l, "middle", t ? this.newMessageBarBuffer() : 16), !0)
                : this.scrollToNewMessages(!0, "middle");
        } else this.scrollTo(Number.MAX_SAFE_INTEGER, !0);
    }
    scrollToNewMessages() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "top",
            n = arguments.length > 2 ? arguments[2] : void 0,
            l = this.getDocument()?.getElementById(t8.q4),
            i = () => {
                ((this.jumping = !1),
                    this.setAutomaticAnchor(this.findAnchor()),
                    null != n && n(),
                    this.handleScroll());
            };
        ((this.pinned = !1),
            (this.jumping = e),
            null != l
                ? this.scrollTo(this.getOffsetOrientationFromNode(l, t, this.newMessageBarBuffer()), e, i)
                : this.scrollTo(this.getOffsetToPreventLoading("top"), e, i));
    }
    getOffsetOrientationFromNode(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            l = this.ref.current?.getScrollerNode();
        if (null == l) return 0;
        let i = this.getScrollerState(),
            s = nr(e, l);
        return "middle" === t ? Math.min(s - 0.5 * i.offsetHeight + 0.5 * e.offsetHeight + -8, s - n) : s - n;
    }
    restoreScroll() {
        if (this.isInitialized()) return;
        let { initialScrollTop: e } = this;
        this.initialScrollTop = void 0;
        let t = nc(this.props.messages);
        null != t
            ? this.scrollToMessage({ jumpTargetId: t, animate: !1, onJumpComplete: this.props.messages.onJumpComplete })
            : this.props.hasUnreads &&
                !(this.restoreSavedScroll && null != e) &&
                this.props.channel.type !== es.rbe.GUILD_VOICE &&
                this.props.channel.type !== es.rbe.GUILD_STAGE_VOICE
              ? this.scrollToNewMessages()
              : null != e
                ? this.scrollTo(e + this.props.topPlaceholderHeight, !1, this.handleScroll)
                : this.setScrollToBottom();
    }
    loadMore = (() => {
        var e = this;
        return function () {
            let t,
                n,
                l = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                i = arguments.length > 1 ? arguments[1] : void 0,
                { messages: s } = e.props;
            if (l) {
                let e = s.last();
                null != e && (n = e.id);
            } else {
                let e = s.first();
                null != e && (t = e.id);
            }
            (i?.pauseUntilUserScroll === !0 && (e.loadMorePausedUntilUserScroll = !0),
                (e.messageFetchAnchor = e.findFetchAnchor(l)),
                (e.scrollHeightBeforeLoad = e.scrollHeightCache),
                (e.loading = !0),
                y.A.fetchMessages({
                    channelId: e.props.channel.id,
                    before: t,
                    after: n,
                    limit: Math.min(30, 2 * (0, t2.h)("scrollManager.loadMore")),
                    ...(i?.truncate === !1 ? null : { truncate: !0 }),
                }));
        };
    })();
    scrollTo(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 ? arguments[2] : void 0;
        (e === Number.MAX_SAFE_INTEGER && this.scrollPositionHolds.size > 0) ||
            (this.ref.current?.scrollTo({ to: e, animate: !j.Ay.useReducedMotion && t, callback: n }),
            this.isPinned() ? this.updateStoreDimensions() : this.updateStoreDimensionsDebounced());
    }
    mergeTo(e, t) {
        (this.ref.current?.mergeTo({ to: e, callback: t }),
            this.isPinned() ? this.updateStoreDimensions() : this.updateStoreDimensionsDebounced());
    }
    setScrollToBottom() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { messages: t, channel: n } = this.props;
        if (t.hasMoreAfter)
            (y.A.jumpToPresent(n.id, (0, t2.h)("scrollManager.jumpToPresent")),
                (0, ni.uh)(n.getGuildId() ?? es.ME, n.id));
        else
            this.scrollTo(Number.MAX_SAFE_INTEGER, e, () => {
                ((this.jumping = !1), this.handleScroll());
            });
    }
    updateStoreDimensionsDebounced = ti().debounce(this.updateStoreDimensions, 200);
    updateStoreDimensions(e) {
        if (this.isJumping() || !this.isInitialized()) return;
        let { channel: t } = this.props;
        if (this.isPinned()) nt.A.updateChannelDimensions(t.id, Date.now(), 1, 1, 0, e);
        else {
            let { topPlaceholderHeight: n } = this.props,
                { scrollTop: l, scrollHeight: i, offsetHeight: s } = this.getScrollerState();
            nt.A.updateChannelDimensions(t.id, Date.now(), l - n, i - n, s, e);
        }
    }
    scrollIntoViewRect() {}
    scrollPageUp() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.ref.current?.scrollPageUp({ animate: e });
    }
    scrollPageDown() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.ref.current?.scrollPageDown({ animate: e });
    }
    scrollToMessage(e) {
        let { jumpTargetId: t, animate: n = !1, fromTimestamp: l, onJumpComplete: i } = e;
        if (null == this.ref.current) return;
        if (t === this.props.channel.id) return void this.scrollTo(0);
        let s = this.getElementFromMessageId(t);
        (this.isJumping() ||
            !n ||
            null == l ||
            j.Ay.useReducedMotion ||
            (ei.default.extractTimestamp(t) > l ? this.scrollTo(0) : this.scrollTo(Number.MAX_SAFE_INTEGER)),
            (this.pinned = !1),
            (this.jumping = !0));
        let a = () => {
            ((this.jumping = !1),
                (0, t9.vq)(s) && ((s.tabIndex = -1), (0, ne.se)() || s.focus({ preventScroll: !0 })),
                (this.scrollCounter = 0),
                this.handleScroll(),
                i?.(),
                this._scrollCompleteCallbacks.forEach((e) => e()));
        };
        (0, t9.vq)(s)
            ? this.scrollTo(
                  this.getOffsetOrientationFromNode(
                      s,
                      "middle",
                      this.props.hasUnreads ? this.newMessageBarBuffer() : 16,
                  ),
                  n,
                  a,
              )
            : this.scrollToNewMessages(n, "middle", a);
    }
    getOffsetToTriggerLoading(e, t) {
        let { scrollHeight: n, offsetHeight: l } = t,
            { messages: i, hasUnreads: s, topPlaceholderHeight: a, bottomPlaceholderHeight: r } = this.props;
        if ("top" === e)
            if (!i.hasMoreBefore) return 0;
            else return s ? a - 16 - 2 : a + 500;
        return i.hasMoreAfter ? n - l - r - 500 : n - l;
    }
    getOffsetToPreventLoading(e) {
        let { messages: t } = this.props,
            n = 0;
        return (
            "top" === e && t.hasMoreBefore ? (n = 2) : "bottom" === e && t.hasMoreAfter && (n = -2),
            this.getOffsetToTriggerLoading(e, this.getScrollerState()) + n
        );
    }
    getSnapshotBeforeUpdate(e) {
        if (this.hasAnchor() || null != e) {
            let { scrollTop: t, offsetHeight: n, scrollHeight: l } = this.getScrollerState();
            (this.updateFocusAnchor(e, t, n), this.updateFetchAnchor(t, n, l), this.updateAutomaticAnchor(t));
        }
    }
    addAutomaticAnchorCallback(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        (this._automaticAnchorCallbacks.push(e),
            (this._automaticAnchorCallbacks = ti().uniq(this._automaticAnchorCallbacks)),
            !0 === t && this.setAutomaticAnchor(this.findAnchor()));
    }
    removeAutomaticAnchorCallback(e) {
        this._automaticAnchorCallbacks = ti().without(this._automaticAnchorCallbacks, e);
    }
    addScrollCompleteCallback(e) {
        (this._scrollCompleteCallbacks.push(e),
            (this._scrollCompleteCallbacks = ti().uniq(this._scrollCompleteCallbacks)));
    }
    removeScrollCompleteCallback(e) {
        this._scrollCompleteCallbacks = ti().without(this._scrollCompleteCallbacks, e);
    }
    cleanup() {
        ((this.acking = !1),
            this.updateStoreDimensionsDebounced.cancel(),
            this.updateVisibleMessagesDebounced.cancel(),
            this._automaticAnchorCallbacks.forEach((e) => this.removeAutomaticAnchorCallback(e)),
            (0, nn.Z5)(this.props.channel.id, this.props.windowId));
    }
}
n(667532);
var nh = n(149468),
    nm = n(486227),
    ng = n(731738),
    np = n(192308),
    nA = n(832712),
    nf = n(913379),
    nC = n(440121),
    nE = n(754302),
    nx = n(632738),
    nS = n(544231),
    nI = n(349435),
    nb = n(665909),
    ny = n(62617);
function n_(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: i, size: s = 64 } = e,
        o = r.useMemo(() => (0, ny.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }), [s]);
    return (0, a.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/8bebc44873d2e7c35f88dbb91386484816332e49b46e9379ef31b1fd9d01e85c.svg",
        className: (0, ny.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: i ?? "img",
    });
}
n_.asset = { kind: "illocon", width: 64, height: 64 };
var nT = n(771800);
function nj(e) {
    let { header: t, description: n, onDismiss: l, buttons: i, dismissible: s = !0 } = e,
        o = r.useCallback(() => {
            l?.();
        }, [l]);
    return (0, a.jsxs)("div", {
        className: nT.HZ,
        children: [
            (0, a.jsxs)("div", {
                className: nT.Be,
                children: [
                    (0, a.jsx)(n_, { alt: "", size: 32 }),
                    (0, a.jsxs)("div", {
                        children: [
                            (0, a.jsx)(ew.D, { variant: "heading-sm/semibold", color: "text-strong", children: t }),
                            (0, a.jsx)(ej.E, { variant: "body-sm/normal", color: "text-strong", children: n }),
                        ],
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: nT.Uo,
                children: i?.map((e, t) =>
                    (0, a.jsx)(
                        eB.$,
                        { text: e.text, variant: e.variant ?? "secondary", onClick: e.onClick, size: "sm" },
                        t,
                    ),
                ),
            }),
            s
                ? (0, a.jsx)(eb.D, {
                      className: nT.b,
                      onClick: o,
                      role: "button",
                      "aria-label": eU.intl.string(eU.t.WAI6xu),
                      children: (0, a.jsx)(eH.XSmallIcon, { size: "md", color: "currentColor", className: nT.b }),
                  })
                : null,
        ],
    });
}
function nv(e) {
    let {
        channelId: t,
        warningId: n,
        senderId: l,
        warningType: i,
        header: s,
        description: o,
        onDismiss: c,
        buttons: d,
    } = e;
    r.useEffect(() => {
        nf.A.increment({ name: ng.K.SAFETY_WARNING_VIEW });
    }, []);
    let u = r.useCallback(() => {
        (c?.(),
            (0, nb._$)({ channelId: t, warningId: n, senderId: l, warningType: i, cta: nb.Wm.USER_BANNER_DISMISS }));
    }, [c, t, n, l, i]);
    return (0, a.jsx)(nj, { buttons: d, description: o, header: s, onDismiss: u });
}
var nN = n(477427);
function nM(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        s = [
            { title: eU.intl.string(eU.t.wSZfJR), description: eU.intl.string(eU.t.CRwzW5) },
            { title: eU.intl.string(eU.t.cmMUaB), description: eU.intl.string(eU.t.n6G1ue) },
            { title: eU.intl.string(eU.t["5SPKSy"]), description: eU.intl.string(eU.t.eyjeJQ) },
        ],
        o = r.useCallback(() => {
            (0, nS.xi)(t, [l]);
        }, [t, l]);
    function c(e) {
        (nA.A.updateChannelOverrideSettings({
            guildId: null,
            channelId: t,
            settings: { muted: !0 },
            label: nN.fd.Muted,
        }),
            nC.A.showMuteSuccessToast(i, t),
            (0, nb._$)({ channelId: t, warningId: l, senderId: i, warningType: nI._j.LIKELY_ATO, cta: e }),
            o());
    }
    return (
        r.useEffect(() => {
            ((0, nb.mO)(es.HAw.SAFETY_WARNING_VIEWED, {
                channelId: t,
                warningId: l,
                senderId: i,
                warningType: nI._j.LIKELY_ATO,
            }),
                nf.A.increment({ name: ng.K.SAFETY_WARNING_VIEW }));
        }, [t, l, i]),
        (0, a.jsx)(nv, {
            channelId: t,
            warningId: l,
            senderId: i,
            warningType: nI._j.LIKELY_ATO,
            header: eU.intl.string(eU.t.R8UsiI),
            description: eU.intl.string(eU.t.lI8nQl),
            onDismiss: o,
            buttons: [
                {
                    text: eU.intl.string(eU.t.tC1pvL),
                    variant: "primary",
                    onClick: function () {
                        ((0, np.mM)(async () => {
                            let { default: e } = await Promise.all([n.e(532648), n.e(482911), n.e(741029)]).then(
                                n.bind(n, 198916),
                            );
                            return (n) => {
                                let { transitionState: r, onClose: o } = n;
                                return (0, a.jsx)(e, {
                                    transitionState: r,
                                    onClose: o,
                                    channelId: t,
                                    warningId: l,
                                    senderId: i,
                                    description: eU.intl.string(eU.t["/uid3p"]),
                                    safetyTipRows: s.map((e, t) =>
                                        (0, a.jsx)(
                                            nE.B,
                                            {
                                                listType: "numbered",
                                                index: t,
                                                title: e.title,
                                                description: e.description,
                                            },
                                            t,
                                        ),
                                    ),
                                    actionRows: [
                                        (0, a.jsx)(
                                            nx.PQ,
                                            {
                                                title: eU.intl.string(eU.t.ftIK2A),
                                                description: eU.intl.string(eU.t.w2ve0t),
                                                buttonText: eU.intl.string(eU.t.ftIK2A),
                                                onButtonPress: () => {
                                                    (c(nb.Wm.USER_MODAL_MUTE), o());
                                                },
                                            },
                                            "likely-ato-mute",
                                        ),
                                    ],
                                    learnMore: (0, a.jsx)(eb.D, {
                                        onClick: () =>
                                            (0, nb._$)({
                                                channelId: t,
                                                warningId: l,
                                                senderId: i,
                                                warningType: nI._j.LIKELY_ATO,
                                                cta: nb.Wm.USER_MODAL_LEARN_MORE,
                                            }),
                                        children: (0, a.jsx)(ew.D, {
                                            variant: "heading-xs/medium",
                                            color: "text-link",
                                            children: eU.intl.format(eU.t.UkH122, {
                                                learnMoreLink:
                                                    "https://discord.com/safety/understanding-and-avoiding-common-scams",
                                            }),
                                        }),
                                    }),
                                });
                            };
                        }),
                            (0, nb._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: nI._j.LIKELY_ATO,
                                cta: nb.Wm.OPEN_MORE_TIPS,
                            }));
                    },
                },
                { text: eU.intl.string(eU.t.ftIK2A), onClick: () => c(nb.Wm.USER_BANNER_MUTE) },
            ],
        })
    );
}
var nR = n(183150),
    nD = n(906137),
    nL = n(905394),
    nk = n(245748),
    nP = n(866660);
function nO(e) {
    let { channel: t, scrollManager: n, flashKey: l } = e,
        i = r.useRef(null),
        { refocusSelectedConversation: s } = W(),
        o = (0, u.bG)([B.A, w.A], () => w.A.getConversation(B.A.getSelectedConversationId(t.id))),
        { isShifted: c } = (function (e) {
            let { bannerRef: t, scrollManager: n } = e,
                { bannerMeasurementRef: l } = W(),
                [i, s] = r.useState(!1),
                a = r.useRef(!1);
            return (
                r.useEffect(() => {
                    if (null == t.current) return;
                    let e = n.ref.current?.getScrollerNode();
                    if (null != e)
                        return (
                            e.addEventListener("scroll", i, { passive: !0 }),
                            () => {
                                (e.removeEventListener("scroll", i), (l.current = null), (a.current = !1), s(!1));
                            }
                        );
                    function i() {
                        if (null == e || null == t.current) return;
                        let n = t.current.getBoundingClientRect().top - e.getBoundingClientRect().top;
                        l.current = n;
                        let i = e.clientHeight / 2,
                            r = n < i + 50 && n + 40 > i - 50;
                        r !== a.current && ((a.current = r), s(r));
                    }
                }, [l, t, n]),
                { isShifted: i }
            );
        })({ bannerRef: i, scrollManager: n }),
        d = r.useRef(o?.id ?? null);
    if (
        (r.useEffect(() => {
            let e = d.current;
            if (null != e)
                return () => {
                    (0, F.P7)(t.id, e);
                };
        }, [t.id]),
        null == o)
    )
        return null;
    let h = (0, a.jsx)("div", {
        ref: i,
        className: nP.A,
        children: (0, a.jsx)(eq, {
            channel: t,
            conversation: o,
            actionsShifted: c,
            onFocusToggle: s,
            suppressBorder: !0,
        }),
    });
    return null != l ? (0, a.jsx)(nk.A, { flashKey: l, className: nP.j, children: h }) : h;
}
var nU = n(495273),
    nG = n(885071),
    nw = n(176781),
    nF = n(314307),
    nH = n(463930),
    nB = n(442433),
    nV = n(793574),
    nK = n(688810),
    nz = n(967144),
    nW = n(342296),
    n$ = n(209516);
function nq(e) {
    let { userId: t, channel: l, noUserFallback: i = null } = e,
        s = r.useRef(null),
        { analyticsLocations: o } = (0, nK.Ay)(nV.A.USERNAME),
        c = (0, u.bG)([tQ.default], () => tQ.default.getUser(t)),
        d = (0, u.bG)([e1.Ay], () => (null != t ? e1.Ay.getMember(l.guild_id, t) : null)),
        h = (0, nz.gn)(l.guild_id, t ?? void 0, d?.colorStrings ?? null);
    function m(e) {
        if (null == c) return null;
        (0, nB.L3)(e, async () => {
            let { default: e } = await Promise.all([
                n.e(926132),
                n.e(893190),
                n.e(146652),
                n.e(576432),
                n.e(229787),
                n.e(451162),
                n.e(576665),
                n.e(715038),
                n.e(624198),
                n.e(144472),
                n.e(242204),
                n.e(823427),
                n.e(343116),
                n.e(70515),
                n.e(666939),
                n.e(278544),
            ]).then(n.bind(n, 202643));
            return (t) => (0, a.jsx)(e, { ...t, user: c, guildId: l.guild_id, channel: l });
        });
    }
    let g = d?.nick ?? e2.Ay.getName(c) ?? "???",
        p = d?.colorString;
    return null == c
        ? i
        : (0, a.jsx)(nK.f5, {
              value: o,
              children: (0, a.jsx)(nW.A, {
                  targetElementRef: s,
                  user: c,
                  guildId: l.guild_id,
                  channelId: l.id,
                  roleId: d?.colorRoleId,
                  clickTrap: !0,
                  children: (e) =>
                      (0, a.jsx)(eb.D, {
                          ...e,
                          innerRef: s,
                          tag: "span",
                          onContextMenu: m,
                          children: (0, a.jsx)(ej.E, {
                              className: n$.e,
                              tag: "span",
                              variant: "body-md/semibold",
                              color: "text-strong",
                              children: (0, a.jsx)(nH.g, { name: g, colorString: p ?? null, colorStrings: h }),
                          }),
                      }),
              }),
          });
}
var nZ = n(984951),
    nX = n(91172);
function nJ(e) {
    let { channel: t } = e,
        n = (0, U.Ay)(t);
    return (0, a.jsxs)(nF.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)("div", {
                className: nX.P,
                children: (0, a.jsx)(nw.ClipsIcon, { size: "lg", color: Z.A.colors.ICON_SUBTLE }),
            }),
            (0, a.jsx)(nF.cr, { children: n }),
            null != t.ownerId &&
                (0, a.jsx)(ej.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eU.intl.format(nZ.default["UocED+"], {
                        usernameHook: (e, n) =>
                            (0, a.jsx)(nq, { userId: t.ownerId, channel: t, noUserFallback: null }, n),
                    }),
                }),
        ],
    });
}
var nY = n(433380),
    nQ = n(95701),
    n0 = n(808728),
    n1 = n(534890),
    n2 = n(713654),
    n3 = n(969043),
    n4 = n(691060),
    n7 = n(376310),
    n5 = n(959717);
function n6(e) {
    let { appliedTags: t, setAppliedTags: n, wrap: l } = e,
        i =
            null != n
                ? (e) => {
                      t.has(e) && (t.delete(e), n(new Set(t)));
                  }
                : void 0;
    return (0, a.jsx)("div", {
        className: c()(n5._, { [n5.L]: l }),
        children: Array.from(t).map((e) =>
            (0, a.jsx)(n7.Ay, { tag: e, onRemove: i, size: null == i ? n7.Ay.Sizes.SMALL : n7.Ay.Sizes.MEDIUM }, e.id),
        ),
    });
}
var n8 = n(151582);
function n9(e) {
    let { channel: t } = e,
        n = (0, n4.kt)(t),
        { firstMessage: l } = (0, u.cf)([n3.A], () => n3.A.getMessage(t.id)),
        i = new Set((0, n4.zt)(t, n)),
        s = (0, n2.gU)(t) ?? n1.ChatIcon,
        r = (0, U.Ay)(t);
    return (0, a.jsxs)(nF.Ay, {
        channelId: t.id,
        className: n8.kL,
        children: [
            (0, a.jsx)("div", { className: n8.P0, children: (0, a.jsx)(s, { className: n8.Kk, strokeWidth: 1.75 }) }),
            (0, a.jsx)(nF.cr, { className: n8.wx, children: r }),
            null == l &&
                (0, a.jsx)(ej.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eU.intl.string(eU.t.mE3KJN),
                }),
            (0, a.jsx)(n6, { appliedTags: i, wrap: t.isModeratorReportChannel() }),
        ],
    });
}
var le = n(289873),
    lt = n(682163),
    ln = n(513461),
    ll = n(654265),
    li = n(561446),
    ls = n(881817);
function la(e) {
    let { joinRequest: t, guild: n } = e,
        l = (0, u.bG)([tQ.default], () => tQ.default.getUser(t.userId));
    return (0, a.jsxs)("div", {
        className: ls.I8,
        children: [
            (0, a.jsxs)("div", {
                className: ls.Ov,
                children: [
                    null != n &&
                        (0, a.jsxs)("div", {
                            className: ls.yB,
                            children: [
                                (0, a.jsx)(lt.Ay, { guild: n, active: !0, size: lt.Ay.Sizes.SMOL, className: ls.$f }),
                                (0, a.jsx)(ew.D, {
                                    variant: "heading-xs/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                    null != l &&
                        (0, a.jsx)(ew.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: eU.intl.format(eU.t.jDV3i6, { username: l.globalName }),
                        }),
                ],
            }),
            t.formResponses
                ?.filter((e) => e.field_type !== ln.rX.TERMS)
                .map((e) => {
                    let t =
                        e.field_type === ln.rX.MULTIPLE_CHOICE && null != e.response
                            ? e.choices[e.response]
                            : e.response;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)("hr", { className: ls.g2 }),
                            (0, a.jsxs)("div", {
                                className: ls.fs,
                                children: [
                                    (0, a.jsx)(ej.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: e.label,
                                    }),
                                    (0, a.jsx)(ej.E, { variant: "body-md/medium", color: "text-strong", children: t }),
                                ],
                            }),
                        ],
                    });
                }),
        ],
    });
}
function lr(e) {
    let { channel: t } = e,
        { loading: n, joinRequest: l, joinRequestGuild: i } = (0, ll.A)(t.id);
    return (0, a.jsx)(nF.Ay, {
        channelId: t.id,
        className: ls.kL,
        children:
            null != l && null != l.formResponses
                ? (0, a.jsxs)("div", {
                      className: ls.KJ,
                      children: [
                          (0, a.jsx)("div", { children: (0, a.jsx)(la, { guild: i, joinRequest: l }) }),
                          (0, a.jsx)(li.A, { channelId: t.id, showProfile: !0 }),
                      ],
                  })
                : n
                  ? (0, a.jsx)(le.y, {})
                  : null,
    });
}
var lo = n(825484),
    lc = n(241541),
    ld = n(22231),
    lu = n(571694),
    lh = n(922301),
    lm = n(16371),
    lg = n(598104),
    lp = n(396787),
    lA = n(117534);
function lf(e) {
    let { channel: t, children: n, className: l, editable: i, location: s } = e;
    return i
        ? (0, a.jsx)(eI.m, {
              position: "bottom",
              text: eU.intl.string(eU.t["0qPSMV"]),
              children: (0, a.jsxs)(eb.D, {
                  className: c()(lA.e, l),
                  onClick: () => (0, lp.jv)(t.id, s),
                  children: [
                      n,
                      (0, a.jsx)("div", {
                          className: lA.Z,
                          children: (0, a.jsx)(ld.PencilIcon, { size: "xs", color: "currentColor" }),
                      }),
                  ],
              }),
          })
        : (0, a.jsx)("div", { className: l, children: n });
}
var lC = n(73028),
    lE = n(142920),
    lx = n(151440);
function lS(e) {
    let t,
        { channel: n, children: l, user: i } = e,
        s = (0, u.bG)([j.Ay], () => j.Ay.useReducedMotion),
        o = (0, U.Ay)(n) ?? "",
        {
            avatarDecorationSrc: c,
            eventHandlers: d,
            isAnimating: h,
        } = (0, tj.A)({ userId: i?.id, size: ty._3.SIZE_80, animateOnHover: !0 }),
        [m, g] = r.useState(!1),
        p = r.useCallback(() => {
            (d.onMouseEnter(), g(!0));
        }, [d]),
        A = r.useCallback(() => {
            (d.onMouseLeave(), g(!1));
        }, [d]),
        f = !n.isMultiUserDM() && i?.displayNameStyles != null;
    return (0, a.jsxs)(nF.Ay, {
        channelId: n.id,
        onMouseEnter: p,
        onMouseLeave: A,
        children: [
            ((t = !s && h),
            n.isMultiUserDM()
                ? (0, a.jsx)(lf, {
                      channel: n,
                      editable: !0,
                      location: nV.A.EMPTY_GROUP_DM,
                      children: (0, a.jsx)(lg.A, { channel: n, size: ty._3.SIZE_80, animated: t, "aria-label": o }),
                  })
                : (0, a.jsx)(t_.eu, {
                      "aria-label": o,
                      size: ty._3.SIZE_80,
                      src: (0, lu.Y)(n, 80, t),
                      avatarDecoration: c,
                  })),
            (0, a.jsx)(nF.cr, {
                children: f
                    ? (0, a.jsx)(lm.A, {
                          userName: o,
                          displayNameStyles: i?.displayNameStyles,
                          effectDisplayType: m ? lh.G.ANIMATED : lh.G.STATIC,
                          loop: !0,
                      })
                    : o,
            }),
            (0, a.jsx)(nF.j1, { children: l }),
            n.isMultiUserDM() &&
                (0, a.jsxs)(lo.e, {
                    className: lx.U,
                    children: [
                        (0, a.jsx)(lE.NE, { channel: n, text: eU.intl.string(eU.t.NB5DFD), icon: lc.GroupPlusIcon }),
                        (0, a.jsx)(eB.$, {
                            icon: ld.PencilIcon,
                            variant: "secondary",
                            text: eU.intl.string(eU.t["5Q9+/L"]),
                            "aria-label": eU.intl.string(eU.t["5Q9+/L"]),
                            onClick: () => (0, lC.U)(n.id, nV.A.EMPTY_GROUP_DM),
                        }),
                    ],
                }),
        ],
    });
}
var lI = n(136722),
    lb = n(342952),
    ly = n(177953),
    l_ = n(725570),
    lT = n(435183),
    lj = n(155718),
    lv = n(685374),
    lN = n(63104),
    lM = n(597367);
function lR(e) {
    let t,
        { className: n, children: l, verified: i, roleColor: s, roleName: r } = e;
    return (
        (t = i
            ? (0, a.jsx)(lN.A, { size: 12, color: s, className: lM.TS })
            : (0, a.jsx)("div", { className: lM.yY, style: { backgroundColor: s } })),
        (0, a.jsxs)("div", { className: c()(n, lM.JC), style: { "--custom-role-label-color": s }, children: [t, r, l] })
    );
}
var lD = n(727419),
    lL = n(46054),
    lk = n(34457),
    lP = n(317525),
    lO = n(71393),
    lU = n(488926),
    lG = n(869685);
function lw(e) {
    let {
        className: t,
        roleColor: n,
        roleName: l,
        hasRemoveIcon: i = !1,
        onClick: s,
        disabled: r = !1,
        verified: o = !1,
    } = e;
    return (0, a.jsx)(eb.D, {
        className: c()(t, lG.x6, { [lG.r9]: r }),
        onClick: r ? void 0 : s,
        "aria-disabled": r,
        role: "button",
        children: (0, a.jsx)(lR, {
            className: lG.JC,
            roleColor: n,
            roleName: l,
            verified: o,
            children:
                i &&
                (0, a.jsx)(eH.XSmallIcon, {
                    size: "custom",
                    color: "currentColor",
                    height: 6,
                    width: 6,
                    className: lG.Tj,
                    colorClass: lG.eG,
                }),
        }),
    });
}
var lF = n(314040),
    lH = n(165648);
function lB(e) {
    let { channel: t } = e,
        [n, l] = r.useState(!1),
        i = (0, U.Ay)(t, !0),
        s = t.guild_id,
        o = (0, u.bG)([lP.A], () => (null != s ? lP.A.getSortedRoles(s) : void 0)),
        d = (0, u.bG)([tQ.default, lO.A], () => tQ.default.getUser(lO.A.getGuild(s)?.ownerId)),
        h = r.useMemo(() => (null != o ? o.filter((e) => !(0, lk.Oy)(e)) : []), [o]),
        m = r.useMemo(
            () =>
                ti()(h)
                    .filter((e) => {
                        if (null == s) return !1;
                        let n = lU.aH({ forceRoles: { [e.id]: e }, context: t });
                        return lI.X8(n, lI.kg(es.xBc.ADMINISTRATOR, es.xBc.VIEW_CHANNEL));
                    })
                    .value(),
            [t, s, h],
        ),
        g = (0, u.yK)(
            [tQ.default],
            () => {
                let e = {};
                for (let n of (null != d && (e[d.id] = d), Object.values(t.permissionOverwrites))) {
                    if (n.type !== lj.r2.MEMBER || null != e[n.id]) continue;
                    let t = tQ.default.getUser(n.id);
                    null != t && (e[t.id] = t);
                }
                return ti()(e)
                    .filter((e) => {
                        let n = lU.$3({ permission: es.xBc.ADMINISTRATOR, user: e, context: t }),
                            l = t.permissionOverwrites[e.id] ?? lU.x3,
                            i = lI.zy(l.allow, es.xBc.VIEW_CHANNEL);
                        return n || i;
                    })
                    .value();
            },
            [t, d],
        ),
        p = tX.A.can(es.xBc.MANAGE_CHANNELS, t) || tX.A.can(es.xBc.MANAGE_ROLES, t),
        A = (0, u.bG)([lO.A, tX.A], () => {
            let e = lO.A.getGuild(s);
            return null != e && tX.A.canAccessGuildSettings(e) && tX.A.canAccessMemberSafetyPage(e);
        }),
        f = r.useCallback(() => l(!1), []);
    return (0, a.jsxs)(nF.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)(nF.WK, { locked: !0, channelType: t.type }),
            (0, a.jsx)(nF.cr, { children: eU.intl.format(eU.t.I3R7Vn, { channelName: i }) }),
            (0, a.jsx)(nF.j1, {
                className: lH.PT,
                children: eU.intl.format(eU.t.QuwqjG, {
                    channelName: i,
                    topicHook: () => lL.A.parseTopic(t.topic, !0, { channelId: t.id }),
                }),
            }),
            p
                ? (0, a.jsxs)("div", {
                      className: lF.$x,
                      children: [
                          (0, a.jsx)(eB.$, {
                              size: "sm",
                              variant: "secondary",
                              text: eU.intl.string(eU.t.dMJ3Y6),
                              onClick: () => l(!0),
                              icon: ly.GroupIcon,
                          }),
                          (0, a.jsx)(eB.$, {
                              size: "sm",
                              variant: "secondary",
                              text: eU.intl.string(eU.t["3gUsJb"]),
                              onClick: function () {
                                  lT.Ay.open(t.id);
                              },
                              icon: ld.PencilIcon,
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: lF.ol,
                children: [
                    (function () {
                        if (1 !== g.length || m.length > 0)
                            return (0, a.jsx)(lb.A, { guildId: t.guild_id, className: lF.HD, maxUsers: 5, users: g });
                        let e = g[0],
                            n = e2.Ay.getName(e);
                        return (0, a.jsxs)("div", {
                            className: lF.HD,
                            children: [
                                (0, a.jsx)(t_.eu, {
                                    src: e.getAvatarURL(t.guild_id, 24),
                                    "aria-label": n,
                                    size: ty._3.SIZE_24,
                                }),
                                (0, a.jsx)(ej.E, {
                                    tag: "span",
                                    className: lF.Jk,
                                    variant: "body-md/normal",
                                    children: n,
                                }),
                                "\xa0",
                                (0, a.jsx)(ej.E, {
                                    tag: "span",
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    children: eU.intl.string(eU.t.rt0ERW),
                                }),
                            ],
                        });
                    })(),
                    m.map((e, n) => {
                        let l = e.colorString ?? es.TpD,
                            i = e.tags?.guild_connections !== void 0;
                        return A
                            ? (0, a.jsx)(
                                  lw,
                                  {
                                      className: c()(lF.JC, { [lF.HV]: n === m.length - 1 }),
                                      roleName: e.name,
                                      roleColor: l,
                                      verified: i,
                                      onClick: () => {
                                          (lD.A.open(t.guild_id, es.BEX.MEMBERS), lD.A.selectRole(e.id));
                                      },
                                  },
                                  e.id,
                              )
                            : (0, a.jsx)(
                                  lR,
                                  {
                                      className: c()(lF.JC, { [lF.HV]: n === m.length - 1 }),
                                      roleName: e.name,
                                      roleColor: l,
                                      verified: i,
                                  },
                                  e.id,
                              );
                    }),
                ],
            }),
            n
                ? (0, a.jsx)(l_.aF, {
                      renderModal: (e) =>
                          (0, a.jsx)(lv.default, { ...e, onClose: () => (f(), e.onClose()), channelId: t.id }),
                      onCloseRequest: () => l(!1),
                  })
                : null,
        ],
    });
}
var lV = n(270171);
function lK(e) {
    let { channel: t } = e,
        n = (0, U.Ay)(t, !0),
        l = (0, u.bG)([tX.A], () => tX.A.can(es.xBc.MANAGE_CHANNELS, t) && nQ.bk.has(t.type));
    return (0, a.jsxs)(nF.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)(nF.WK, { channelType: t.type }),
            (0, a.jsx)(nF.cr, { children: eU.intl.format(eU.t.I3R7Vn, { channelName: n }) }),
            (0, a.jsx)(nF.j1, {
                className: lH.PT,
                children: eU.intl.format(eU.t.pYMVRT, {
                    channelName: n,
                    topicHook: () => lL.A.parseTopic(t.topic, !0, { channelId: t.id }),
                }),
            }),
            l
                ? (0, a.jsx)("div", {
                      className: lV.U,
                      children: (0, a.jsx)(eB.$, {
                          size: "sm",
                          variant: "secondary",
                          text: eU.intl.string(eU.t["3gUsJb"]),
                          onClick: () => {
                              lT.Ay.open(t.id);
                          },
                          icon: ld.PencilIcon,
                      }),
                  })
                : null,
        ],
    });
}
var lz = n(163328),
    lW = n(909833);
function l$(e) {
    let { channel: t } = e,
        { threadMetadata: n } = t;
    return null == n
        ? (0, a.jsx)("div", { style: { marginTop: -8 } })
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(ej.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      children: (0, a.jsx)("div", {
                          className: lW.VA,
                          children: eU.intl.format(eU.t.imPXd5, {
                              usernameHook: (e, n) =>
                                  (0, a.jsx)(
                                      nq,
                                      {
                                          userId: t.ownerId,
                                          channel: t,
                                          noUserFallback: (0, a.jsx)("span", {
                                              className: c()(lW.eM, lW.sL),
                                              children: "???",
                                          }),
                                      },
                                      n,
                                  ),
                          }),
                      }),
                  }),
                  t.type === es.rbe.PRIVATE_THREAD
                      ? (0, a.jsx)(ej.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eU.intl.string(eU.t["1awbZG"]),
                        })
                      : null,
              ],
          });
}
function lq(e) {
    let { channel: t } = e,
        n = (0, n2.gU)(t) ?? lz.ThreadIcon,
        l = (0, U.Ay)(t);
    return (0, a.jsxs)(nF.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)("div", { className: lW.P0, children: (0, a.jsx)(n, { className: lW.Kk }) }),
            (0, a.jsx)(nF.cr, { children: l }),
            (0, a.jsx)(l$, { channel: t }),
        ],
    });
}
var lZ = n(302125),
    lX = n(321404),
    lJ = n(957283),
    lY = n(436726);
function lQ() {
    return (0, a.jsx)("div", {
        className: lY.k,
        children: (0, a.jsx)(ej.E, {
            variant: "body-md/normal",
            color: "text-muted",
            className: lY.Q,
            children: eU.intl.string(eU.t.eeJvfA),
        }),
    });
}
var l0 = n(959698),
    l1 = n(994500),
    l2 = n(404938),
    l3 = n(933958),
    l4 = n(988534),
    l7 = n(851767);
function l5(e) {
    return (0, u.bG)([l7.A], () => (null !== e ? l7.A.getUserProfile(e ?? "")?.application : void 0)) ?? void 0;
}
var l6 = n(260498),
    l8 = n(5960),
    l9 = n(32639),
    ie = n(712440),
    it = n(733110),
    il = n(543465),
    ii = n(129230),
    is = n(607399),
    ia = n(308528),
    ir = n(928658),
    io = n(978914),
    ic = n(977347);
function id(e) {
    let { channel: t, user: n } = e,
        l = !0 === n.bot,
        {
            message: i,
            isReportable: s,
            isLoaded: o,
        } = (function (e, t, n) {
            let l,
                i =
                    (l = (0, u.bG)([l1.A], () => l1.A.getRelationshipType(t), [t])) === es.eA$.NONE ||
                    l === es.eA$.BLOCKED ||
                    l === es.eA$.PENDING_INCOMING,
                s = l5(n ? t : null),
                a = !0 === (0, l8.A)(n ? (s?.id ?? t) : null, n),
                r = n ? !a : i,
                o = (0, ic.D)(e.id, t),
                { message: c, loaded: d, error: h } = (0, io.I)(e, { enabled: r }),
                m = o ?? (c?.author?.id === t ? c : null);
            return { message: m, isReportable: r, isLoaded: null != m || d || h };
        })(t, n.id, l),
        { channelId: c } = (0, lJ.N)(),
        d = t.id === c,
        h = !is.Fr && !d,
        m = r.useCallback(() => {
            null != i &&
                (0, ir.b8)(i, () => {
                    ia.default.closePrivateChannel(t.id, h);
                });
        }, [t.id, i, h]);
    return !s || (null == i && o)
        ? null
        : (0, a.jsx)(eB.$, {
              size: "sm",
              variant: "critical-primary",
              disabled: null == i,
              onClick: m,
              text: eU.intl.string(eU.t.HHZmDn),
          });
}
var iu = n(215380);
function ih(e) {
    let { channel: t } = e,
        l = (0, u.bG)([il.Ay], () => il.Ay.isChannelMuted(null, t.id));
    return (0, a.jsx)(eB.$, {
        variant: l ? "secondary" : "critical-primary",
        text: l ? eU.intl.string(eU.t.YqAjXy) : eU.intl.string(eU.t.w4m945),
        onClick: function () {
            (0, np.mM)(async () => {
                let { default: e } = await n.e(499312).then(n.bind(n, 259763));
                return (n) => (0, a.jsx)(e, { channelId: t.id, ...n });
            });
        },
    });
}
function im(e) {
    let { application: t, project: n } = e;
    return (0, a.jsx)(eB.$, {
        variant: "secondary",
        text: eU.intl.string(iu.default.jMMrDM),
        onClick: () => (0, l9.A)(n, t.id),
    });
}
function ig(e) {
    let { channel: t, application: n, oauth2Token: l } = e,
        i = (0, u.bG)([l3.Ay], () => l3.Ay.getSelfEmbeddedActivities());
    function s() {
        ie.A.delete(l.id);
        let e = i.get(n.id);
        null != e && (0, l4.d)({ location: e.location, applicationId: n.id });
    }
    return (0, a.jsx)(eB.$, {
        variant: "secondary",
        text: eU.intl.string(eU.t.xUqheM),
        onClick: () => {
            ((0, np.qf)((e) =>
                (0, a.jsx)(l2.a, {
                    title: eU.intl.string(eU.t["DT39A+"]),
                    subtitle: eU.intl.formatToPlainString(eU.t.QWGvxA, { applicationName: n.name }),
                    actions: [
                        { text: eU.intl.string(eU.t["ETE/oC"]), variant: "secondary", onClick: e.onClose },
                        {
                            text: eU.intl.string(eU.t.xUqheM),
                            variant: "critical-primary",
                            onClick: () => {
                                (s(), e.onClose());
                            },
                        },
                    ],
                    ...e,
                }),
            ),
                ii.default.track(es.HAw.APP_MANAGE_CTA_CLICKED, {
                    application_id: n.id,
                    channel_id: t.id,
                    channel_type: t.type,
                }));
        },
    });
}
function ip(e) {
    var t, n;
    let l,
        i,
        { channel: s, user: o } = e,
        c = l5(o?.id ?? ""),
        { authorizedAppToken: d, authorizedAppsFetchState: h } = (0, u.cf)([it.A], () => ({
            authorizedAppToken: it.A.getNewestTokenForApplication(c?.id),
            authorizedAppsFetchState: it.A.getFetchState(),
        })),
        { isOwned: m, project: g } =
            ((t = c?.id),
            (n = o.bot),
            (l = (0, l8.A)(t, n)),
            (i = (0, u.bG)([l6.Ay], () => (!0 === l && null != t ? l6.Ay.findProjectByApplicationId(t) : null), [
                l,
                t,
            ])),
            { isOwned: l, project: i });
    return (r.useEffect(() => {
        o.bot && h === it.FetchState.NOT_FETCHED && ie.A.fetch();
    }, [o.bot, h]),
    o.bot && null != c && (null != d || null != g))
        ? (0, a.jsxs)(lo.e, {
              size: "sm",
              children: [
                  (0, a.jsx)(ih, { channel: s }),
                  null != g
                      ? (0, a.jsx)(im, { application: c, project: g })
                      : null != d && !1 === m
                        ? (0, a.jsx)(ig, { application: c, channel: s, oauth2Token: d })
                        : null,
                  (0, a.jsx)(id, { channel: s, user: o }),
              ],
          })
        : (0, a.jsx)(lo.e, { size: "sm", children: (0, a.jsx)(id, { channel: s, user: o }) });
}
var iA = n(692617),
    iC = n(917445),
    iE = n(100663),
    ix = n(518477),
    iS = n(976926);
function iI(e) {
    let { userId: t, channelId: n, showDivider: l = !1, compact: i = !1 } = e,
        s = (0, u.bG)([l7.A], () => l7.A.getMutualGuilds(t), [t]),
        o = tQ.default.getUser(t);
    r.useEffect(() => {
        null == s && null != o && (0, iC.A)(t, o.getAvatarURL(null, 80), { withMutualGuilds: !0 });
    }, [s, t, o]);
    let d = r.useMemo(
        () =>
            (s ?? []).map((e) => {
                let { guild: t } = e;
                return t;
            }),
        [s],
    );
    return null == s || 0 === s.length
        ? (0, a.jsx)("div", {
              className: c()(iS.kL, l ? iS.yF : null),
              children: (0, a.jsx)(ej.E, {
                  color: "text-default",
                  variant: "body-sm/normal",
                  children: eU.intl.string(eU.t.zjVh8h),
              }),
          })
        : (0, a.jsxs)(eb.D, {
              className: c()(iS.kL, iS.vk, { [iS.yF]: l }),
              onClick: function () {
                  (0, iE.openUserProfileModal)({
                      userId: t,
                      channelId: n,
                      tabSection: ix.RP.MUTUAL_GUILDS,
                      sourceAnalyticsLocations: [nV.A.DM_CHANNEL],
                  });
              },
              children: [
                  (0, a.jsx)(iA.A, {
                      guilds: d,
                      maxGuilds: 3,
                      size: i ? lt.Ay.Sizes.SMOL : lt.Ay.Sizes.SMALLER,
                      hideOverflowCount: !0,
                  }),
                  (0, a.jsx)(ej.E, {
                      className: iS.NI,
                      variant: "body-sm/normal",
                      children: eU.intl.format(eU.t.eE3oep, { count: s.length }),
                  }),
              ],
          });
}
var ib = n(492366),
    iy = n(327166),
    i_ = n(390848),
    iT = n(156328);
function ij(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eB.$, {
        size: "sm",
        variant: "secondary",
        onClick: async function () {
            (await ib.A.blockUser(t, { location: es.liQ.DM_CHANNEL }), nC.A.showBlockSuccessToast(t));
        },
        text: eU.intl.string(eU.t.l4Emac),
    });
}
function iv(e) {
    let { userId: t, showingBanner: n, variant: l = "primary", label: i } = e,
        s = (0, iy.D)(t, i),
        r = (0, u.bG)([l1.A], () => l1.A.getRelationshipType(t), [t]),
        o = (0, u.bG)([l1.A], () => l1.A.getOriginApplicationId(t), [t]),
        { acceptFriendRequest: c } = (0, i_.I)({
            userId: t,
            applicationId: o,
            isGameRelationship: !1,
            location: es.liQ.DM_CHANNEL,
        });
    return n
        ? null
        : (0, a.jsx)(eB.$, {
              variant: l,
              onClick: function () {
                  r === es.eA$.PENDING_INCOMING
                      ? c()
                      : ib.A.addRelationship({ userId: t, context: { location: es.liQ.DM_CHANNEL } });
              },
              text: s,
          });
}
function iN(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eB.$, {
        variant: "secondary",
        onClick: function () {
            ib.A.removeFriend(t, { location: es.liQ.DM_CHANNEL });
        },
        text: eU.intl.string(eU.t.cvSt1J),
    });
}
function iM(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eB.$, {
        variant: "secondary",
        onClick: function () {
            ib.A.unblockUser(t, { location: es.liQ.DM_CHANNEL });
        },
        text: eU.intl.string(eU.t.XyHpKH),
    });
}
function iR(e) {
    let { channel: t, user: n, showingBanner: l } = e,
        i = (0, u.bG)([l1.A], () => l1.A.getOriginApplicationId(n.id), [n.id]),
        { acceptFriendRequest: s } = (0, i_.I)({
            userId: n.id,
            applicationId: i,
            isGameRelationship: !1,
            location: es.liQ.DM_CHANNEL,
        });
    return (0, a.jsxs)("div", {
        className: iT.K,
        children: [
            (0, a.jsx)(ej.E, {
                color: "text-default",
                variant: "body-sm/normal",
                children: eU.intl.format(eU.t.uIomXw, { username: e2.Ay.getName(n) }),
            }),
            (0, a.jsxs)(lo.e, {
                size: "sm",
                children: [
                    (0, a.jsx)(eB.$, { variant: "primary", onClick: s, text: eU.intl.string(eU.t["+WbSn5"]) }),
                    (0, a.jsx)(eB.$, {
                        variant: "secondary",
                        onClick: function () {
                            ib.A.cancelFriendRequest(n.id, { location: es.liQ.DM_CHANNEL });
                        },
                        text: eU.intl.string(eU.t.rQSndv),
                    }),
                    (0, a.jsx)(ij, { userId: n.id }),
                    l ? null : (0, a.jsx)(id, { channel: t, user: n }),
                ],
            }),
        ],
    });
}
function iD(e) {
    let t,
        {
            channel: n,
            user: l,
            showingBanner: i,
            addFriendVariant: s = "primary",
            addFriendLabel: r,
            compactPendingIncoming: o = !1,
        } = e,
        c = (0, u.bG)([l1.A], () => l1.A.getRelationshipType(l.id), [l.id]);
    if (c === es.eA$.PENDING_INCOMING && !o) return (0, a.jsx)(iR, { channel: n, user: l, showingBanner: i });
    switch (c) {
        case es.eA$.NONE:
        case es.eA$.PENDING_INCOMING:
            l.bot || (t = (0, a.jsx)(iv, { userId: l.id, showingBanner: i, variant: s, label: r }));
            break;
        case es.eA$.FRIEND:
            t = (0, a.jsx)(iN, { userId: l.id });
            break;
        case es.eA$.BLOCKED:
            t = (0, a.jsx)(iM, { userId: l.id });
            break;
        case es.eA$.PENDING_OUTGOING:
            t = (0, a.jsx)(eB.$, { variant: "primary", disabled: !0, text: eU.intl.string(eU.t.xMH6vD) });
            break;
        default:
            t = null;
    }
    let d = c !== es.eA$.BLOCKED;
    return (0, a.jsxs)(lo.e, {
        size: "sm",
        children: [t, d ? (0, a.jsx)(ij, { userId: l.id }) : null, i ? null : (0, a.jsx)(id, { channel: n, user: l })],
    });
}
var iL = n(190857),
    ik = n(138298),
    iP = n(799704);
function iO(e) {
    let { channel: t, user: n } = e,
        l = r.useCallback(() => {
            (0, eN.P0)({ text: eU.intl.string(eU.t.a2j0hv), variant: "critical" });
        }, []),
        i = r.useCallback(() => {
            ik.A.closeChannelSidebar(iP.fe);
        }, []),
        s = r.useCallback(() => {
            ik.A.closeChannelSidebar(iP.fe);
        }, []),
        {
            acceptMessageRequest: o,
            rejectMessageRequest: c,
            isAcceptLoading: d,
            isRejectLoading: u,
            isOptimisticAccepted: h,
            isOptimisticRejected: m,
        } = (0, iL.t)({ user: tQ.default.getUser(n.id), onError: l, onAcceptSuccess: s, onRejectSuccess: i }),
        g = d || u || h || m;
    return (0, a.jsxs)(lo.e, {
        size: "sm",
        children: [
            (0, a.jsx)(eB.$, {
                variant: "primary",
                disabled: g,
                onClick: () => o(t.id),
                loading: d,
                text: eU.intl.string(eU.t.Kz8Pwr),
            }),
            (0, a.jsx)(eB.$, {
                variant: "secondary",
                disabled: g,
                onClick: () => c(t.id),
                loading: u,
                text: eU.intl.string(eU.t.B2nygW),
            }),
            (0, a.jsx)(id, { channel: t, user: n }),
        ],
    });
}
var iU = n(693833);
function iG(e) {
    var t;
    let n,
        { channel: l, user: i, showingBanner: s } = e,
        { channelId: r } = (0, lJ.N)(),
        o = (0, u.bG)([l1.A], () => l1.A.getRelationshipType(i.id), [i.id]),
        c = l.id === r,
        d = (0, lX.c)(l.id),
        h =
            ((t = l.id),
            (0, u.bG)(
                [eC.A],
                () => {
                    var e;
                    return (e = eC.A.getMessages(t)).ready && 0 === e.length && !e.hasMoreBefore && !e.hasMoreAfter;
                },
                [t],
            )),
        m = !0 === i.bot,
        g = i.isNonUserBot(),
        p = (0, l0.U)(),
        A = iU.n;
    return (
        g
            ? (n = null)
            : p
              ? ((n = (0, a.jsx)(iD, {
                    channel: l,
                    user: i,
                    showingBanner: s,
                    addFriendVariant: "active",
                    addFriendLabel: eU.intl.string(eU.t["PMsq/b"]),
                    compactPendingIncoming: !0,
                })),
                (A = iU.O))
              : c && d
                ? (n = (0, a.jsx)(iO, { channel: l, user: i }))
                : m
                  ? (n = (0, a.jsx)(ip, { channel: l, user: i }))
                  : ((n = (0, a.jsx)(iD, { channel: l, user: i, showingBanner: s })),
                    o === es.eA$.PENDING_INCOMING && (A = iU.O)),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)("div", {
                    className: A,
                    children: [
                        (0, a.jsx)(iI, { userId: i.id, channelId: l.id, showDivider: A !== iU.O, compact: p }),
                        n,
                    ],
                }),
                d && h ? (0, a.jsx)(lQ, {}) : null,
            ],
        })
    );
}
var iw = n(746080),
    iF = n(221851);
function iH(e) {
    let { canManageRoles: t, channel: n } = e,
        l = t && (0, nU.Ae)(n),
        i = (0, u.bG)([n0.A], () => null != n.guild_id && n === n0.A.getDefaultChannel(n.guild_id), [n]);
    if ((0, nG.A)(n.id)) return null;
    if (n.isForumPost()) return (0, a.jsx)(n9, { channel: n });
    if (n.isMediaThread()) return (0, a.jsx)(nJ, { channel: n });
    if (nQ.Le.has(n.type)) return (0, a.jsx)(lq, { channel: n });
    if (i) return (0, a.jsx)(lZ.A, { channel: n });
    else if (l) return (0, a.jsx)(lB, { channel: n });
    return (0, a.jsx)(lK, { channel: n });
}
function iB(e) {
    let { channel: t, showingBanner: n } = e,
        l = (0, U.Ay)(t),
        { type: i } = t,
        s = (0, u.bG)([tQ.default], () => (t.isPrivate() ? tQ.default.getUser(t.getRecipientId()) : null)),
        r = e2.Ay.useUserTag(s),
        { canManageRoles: o, canReadMessageHistory: c } = (0, u.cf)([tX.A], () => ({
            canManageRoles: tX.A.can(es.xBc.MANAGE_ROLES, t),
            canReadMessageHistory: tX.A.can(es.xBc.READ_MESSAGE_HISTORY, t),
        }));
    if (t.isSystemDM()) return (0, a.jsx)(lS, { channel: t, children: eU.intl.string(eU.t.Rzvnig) });
    if (i === es.rbe.DM)
        return (0, a.jsxs)(lS, {
            channel: t,
            user: s,
            children: [
                null == s || s.isProvisional
                    ? null
                    : (0, a.jsx)(ew.D, { variant: "heading-xl/medium", className: iF.SX, children: r }),
                eU.intl.format(eU.t["Qvg+6+"], { username: l }),
                s?.isProvisional ? (0, a.jsx)(nY.Y, { userId: s.id }) : null,
                null != s ? (0, a.jsx)(iG, { channel: t, user: s, showingBanner: n }) : null,
            ],
        });
    if (t.isMultiUserDM())
        if (t.isManaged())
            return (0, a.jsxs)(nF.Ay, {
                channelId: t.id,
                children: [
                    (0, a.jsx)(nF.cr, { children: eU.intl.format(eU.t.I3R7Vn, { channelName: l }) }),
                    (0, a.jsx)(nF.j1, { children: eU.intl.string(eU.t.M8Ao6I) }),
                ],
            });
        else if (t.hasFlag(iw.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)) return (0, a.jsx)(lr, { channel: t });
        else return (0, a.jsx)(lS, { channel: t, children: eU.intl.format(eU.t.MFwcqO, { name: l }) });
    return c
        ? (0, a.jsx)(iH, { channel: t, canManageRoles: o })
        : (0, a.jsx)(nF.Ay, {
              channelId: t.id,
              children: (0, a.jsx)(nF.j1, { children: eU.intl.format(eU.t.hPVEQG, { channelName: l }) }),
          });
}
var iV = n(506774),
    iK = n(933832),
    iz = n(782603),
    iW = n(408278),
    i$ = n(763175),
    iq = n(56562),
    iZ = n(765671),
    iX = n(304072),
    iJ = n(265072),
    iY = n(164636),
    iQ = n(696986),
    i0 = n(734057),
    i1 = n(147036),
    i2 = n(975571),
    i3 = n(36491),
    i4 = n(953727);
function i7(e) {
    let { width: t = 45, height: n = 46, ...l } = e;
    return (0, a.jsxs)("svg", {
        ...(0, i4.A)(l),
        width: t,
        height: n,
        viewBox: "0 0 49 50",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, a.jsx)("path", {
                d: "M29.424 22.375L30.9908 17.9974C31.6183 16.242 32.8917 14.792 34.5514 13.943L46.105 8.03515C47.7328 7.19988 49.3851 9.15697 48.2694 10.6141C47.1536 12.0713 45.1905 13.7662 42.0689 15.0465L45.5563 15.0222C46.9464 15.01 47.4829 16.8268 46.3123 17.5767C44.3247 18.8632 41.3372 19.924 37.4962 18.8144L38.9229 20.1557C39.6728 20.863 39.1119 22.1128 38.0815 22.0397C36.6183 21.9238 34.8746 21.4909 33.6857 20.2106C33.6857 20.2106 32.8992 22.375 30.8201 23.5639C30.0397 24.0089 29.1252 23.2224 29.424 22.375Z",
                fill: "white",
            }),
            (0, a.jsx)("path", {
                d: "M19.5767 46.8513C20.112 45.2515 18.84 43.3838 16.7357 42.6798C14.6314 41.9757 12.4916 42.7018 11.9563 44.3016C11.421 45.9014 12.6929 47.769 14.7973 48.4731C16.9016 49.1772 19.0414 48.4511 19.5767 46.8513Z",
                fill: "#66B9FF",
            }),
            (0, a.jsx)("path", {
                d: "M25.2658 39.551C25.0403 40.2339 24.4915 40.7521 23.7172 41.0996C23.9001 41.6423 23.9184 42.1788 23.7477 42.6848C23.577 43.1909 23.1685 43.6847 22.6198 44.0261C22.7379 44.4329 22.7336 44.8655 22.6076 45.2699C21.9918 47.0929 18.791 47.666 15.456 46.5441C12.121 45.4223 9.90783 43.0384 10.5175 41.2155C10.6648 40.8046 10.9325 40.4476 11.2857 40.1912C11.0662 39.6059 11.0236 39.0206 11.2065 38.478C11.3894 37.9354 11.7186 37.5574 12.1881 37.2342C11.7796 36.4904 11.6576 35.7405 11.8832 35.0637C12.56 33.0457 16.1083 32.4116 19.803 33.6493C23.4978 34.8869 25.9426 37.533 25.2658 39.551Z",
                fill: "#89D6FF",
            }),
            (0, a.jsx)("path", {
                d: "M9.76155 19.8454C11.6089 14.3277 19.0166 11.8341 26.2963 14.279C33.5759 16.7238 37.984 23.1743 36.1366 28.692C34.9294 32.2891 31.3628 34.5998 27.0096 35.0998C26.5376 35.1499 26.0849 35.3144 25.6908 35.5789C25.2966 35.8435 24.9729 36.2001 24.7477 36.6179L23.9855 38.0506C23.1686 39.3737 20.6079 39.7517 17.9557 38.8615C15.1146 37.9104 13.2368 35.868 13.694 34.2584L13.9318 33.0207C14.0215 32.5411 13.9898 32.0467 13.8397 31.5824C13.6895 31.1181 13.4257 30.6988 13.0722 30.3625C9.97494 27.3506 8.56657 23.406 9.76155 19.8454Z",
                fill: "#FFEFA3",
            }),
            (0, a.jsx)("path", {
                d: "M21.0407 42.2577C19.8335 42.2577 18.5166 42.0321 17.2119 41.5932C15.1755 40.9164 13.4013 39.7763 12.3344 38.4716C12.2837 38.4193 12.2444 38.3572 12.2191 38.289C12.1938 38.2207 12.1829 38.148 12.1872 38.0754C12.1915 38.0027 12.2109 37.9318 12.2441 37.8671C12.2773 37.8023 12.3236 37.7452 12.3801 37.6993C12.4366 37.6535 12.502 37.6199 12.5722 37.6006C12.6423 37.5814 12.7158 37.577 12.7877 37.5877C12.8597 37.5984 12.9287 37.624 12.9902 37.6628C13.0518 37.7016 13.1046 37.7528 13.1453 37.8131C14.0903 38.9654 15.6938 39.9836 17.5411 40.6055C19.2848 41.1908 21.0895 41.3615 22.504 41.0749C22.5736 41.0547 22.6467 41.0491 22.7186 41.0586C22.7905 41.068 22.8597 41.0923 22.9217 41.1298C22.9838 41.1674 23.0374 41.2174 23.0791 41.2767C23.1208 41.336 23.1498 41.4033 23.1642 41.4744C23.1786 41.5455 23.1781 41.6188 23.1627 41.6897C23.1473 41.7605 23.1174 41.8275 23.0748 41.8862C23.0322 41.9449 22.9779 41.9941 22.9154 42.0308C22.8528 42.0675 22.7833 42.0908 22.7113 42.0992C22.1613 42.2092 21.6015 42.2623 21.0407 42.2577V42.2577ZM20.8761 45.0745C21.0147 45.062 21.1429 44.9956 21.233 44.8896C21.3231 44.7835 21.3679 44.6463 21.3577 44.5075C21.3453 44.3693 21.2787 44.2417 21.1725 44.1526C21.0662 44.0635 20.9289 44.0201 20.7907 44.0319C19.5043 44.1416 17.9862 43.9283 16.5229 43.4344C14.9377 42.904 13.5233 42.0931 12.5478 41.1481C12.4458 41.0675 12.3175 41.0276 12.1878 41.0362C12.058 41.0448 11.9361 41.1014 11.8457 41.1948C11.7553 41.2882 11.7029 41.4119 11.6985 41.5419C11.6942 41.6718 11.7383 41.7987 11.8222 41.898C12.9075 42.9528 14.4622 43.849 16.1876 44.4282C17.5228 44.8733 18.858 45.105 20.0957 45.105C20.364 45.105 20.62 45.0928 20.8761 45.0745V45.0745Z",
                fill: "#3F96EF",
            }),
            (0, a.jsx)("path", {
                d: "M11.6396 20.8698C13.2065 16.1813 19.4924 14.0657 25.6746 16.1386C31.8568 18.2116 35.5942 23.6865 34.0212 28.375C32.9969 31.4296 29.9729 33.3867 26.2782 33.8074C25.8773 33.851 25.493 33.9914 25.1584 34.2166C24.8238 34.4418 24.549 34.7449 24.3577 35.0999L23.7114 36.3193C23.0163 37.4411 20.8459 37.7642 18.59 37.0082C16.1817 36.1973 14.5844 34.4658 14.9746 33.1001L15.1819 32.0454C15.2562 31.6382 15.2283 31.2189 15.1006 30.8252C14.9729 30.4314 14.7494 30.0756 14.4502 29.7895C11.8164 27.2349 10.6275 23.8877 11.6396 20.8698Z",
                fill: "url(#paint0_linear_859_60333)",
            }),
            (0, a.jsx)("path", {
                d: "M18.8521 39.1186C19.1939 39.1973 19.54 39.2563 19.8886 39.2954C21.5042 33.412 23.2053 28.7905 24.7234 26.0652C28.1254 27.1627 29.3875 26.6993 29.8387 26.1018C30.2898 25.5043 30.1374 24.6691 29.3875 23.5838C28.6376 22.4986 27.9121 22.151 27.0341 22.3096C26.1562 22.4681 25.2111 23.2851 24.2539 24.8032C23.3483 24.4754 22.4627 24.0947 21.6018 23.6631C21.7908 21.6572 21.553 20.3098 20.9007 19.5965C20.5105 19.1697 19.7666 18.749 18.468 19.1575C17.1694 19.566 16.9316 20.2305 16.9255 20.7183C16.9072 21.9072 18.5351 23.1997 20.48 24.2545C19.9617 28.0589 18.1571 33.6985 16.4377 38.2041C16.7412 38.3718 17.0547 38.5205 17.3767 38.6492C18.0412 36.8933 18.9801 34.3021 19.8032 31.6073C20.6263 28.9125 21.1994 26.5896 21.4677 24.7605C22.2298 25.1263 22.998 25.4495 23.7174 25.7177C22.9187 27.1688 22.0895 29.0954 21.2421 31.4549C20.6507 33.0949 19.7971 35.6556 18.8521 39.1186ZM27.217 23.3399C27.3816 23.3095 27.8694 23.2241 28.5278 24.1752C29.0766 24.9739 29.0887 25.3641 29.0095 25.4677C28.8022 25.7421 27.6133 25.8579 25.2782 25.1446C25.9854 24.0655 26.6439 23.4375 27.217 23.3399ZM20.6019 23.1204C18.9862 22.1876 17.962 21.2548 17.9681 20.7366C17.9742 20.4439 18.5412 20.2366 18.785 20.1574C19.0013 20.0837 19.2273 20.0426 19.4557 20.0354C19.8825 20.0354 20.0593 20.2244 20.1263 20.3037C20.5653 20.7793 20.6995 21.7791 20.6019 23.1204Z",
                fill: "#FFC31A",
            }),
            (0, a.jsx)("path", {
                d: "M32.5883 3.43255C32.9256 3.21613 33.2127 2.93007 33.4304 2.59358C33.648 2.25708 33.7912 1.87793 33.8503 1.48156L34.0515 0.115857C34.0573 0.0830328 34.0746 0.0533456 34.1003 0.0321176C34.126 0.0108896 34.1584 -0.000490999 34.1918 1.62532e-05C34.2244 -0.000288277 34.256 0.0113057 34.2807 0.032628C34.3054 0.0539503 34.3215 0.0835394 34.3259 0.115857L34.5271 1.48156C34.5862 1.87793 34.7294 2.25708 34.9471 2.59358C35.1647 2.93007 35.4519 3.21613 35.7892 3.43255L35.966 3.54839C35.9867 3.55964 36.004 3.57641 36.0158 3.59685C36.0277 3.6173 36.0336 3.64062 36.033 3.66423C36.0336 3.68785 36.0277 3.71117 36.0158 3.73162C36.004 3.75206 35.9867 3.76883 35.966 3.78007L35.7892 3.90201C35.4524 4.11903 35.1657 4.40525 34.9481 4.74163C34.7305 5.07802 34.587 5.45688 34.5271 5.85301L34.3259 7.21871C34.3216 7.25162 34.3057 7.28194 34.2812 7.30426C34.2566 7.32659 34.2249 7.33948 34.1918 7.34065V7.34065C34.1579 7.33971 34.1254 7.32703 34.0998 7.30479C34.0742 7.28256 34.0572 7.25213 34.0515 7.21871L33.8503 5.85301C33.7905 5.45688 33.647 5.07802 33.4294 4.74163C33.2118 4.40525 32.9251 4.11903 32.5883 3.90201L32.4115 3.78617C32.3918 3.77413 32.3758 3.75702 32.3651 3.73663C32.3543 3.71624 32.3493 3.69334 32.3505 3.67033V3.67033C32.3493 3.64732 32.3543 3.62442 32.3651 3.60403C32.3758 3.58364 32.3918 3.56653 32.4115 3.55449L32.5883 3.43255Z",
                fill: "#55EF84",
            }),
            (0, a.jsx)("path", {
                d: "M39.3804 39.3185C39.7181 39.1011 40.0054 38.8141 40.2231 38.4765C40.4408 38.139 40.5837 37.7588 40.6424 37.3614L40.8497 35.9957C40.8541 35.9634 40.8702 35.9338 40.8949 35.9125C40.9196 35.8912 40.9512 35.8796 40.9838 35.8799V35.8799C41.0165 35.8796 41.0481 35.8912 41.0728 35.9125C41.0974 35.9338 41.1135 35.9634 41.118 35.9957L41.3253 37.3614C41.3851 37.7584 41.5285 38.1382 41.7461 38.4755C41.9636 38.8129 42.2504 39.1003 42.5873 39.3185L42.7641 39.4283C42.7826 39.4415 42.7977 39.4589 42.8083 39.479C42.8189 39.4991 42.8246 39.5214 42.8251 39.5441V39.5563C42.8246 39.5782 42.8189 39.5996 42.8082 39.6187C42.7976 39.6379 42.7825 39.6541 42.7641 39.666L42.5873 39.7819C42.2498 39.9996 41.9627 40.2867 41.7451 40.6242C41.5274 40.9617 41.3843 41.3418 41.3253 41.739L41.118 43.0986C41.1137 43.1315 41.0978 43.1618 41.0733 43.1841C41.0487 43.2065 41.017 43.2194 40.9838 43.2205V43.2205C40.9507 43.2194 40.919 43.2065 40.8944 43.1841C40.8699 43.1618 40.854 43.1315 40.8497 43.0986L40.6424 41.739C40.5845 41.3414 40.4419 40.9609 40.2241 40.6233C40.0064 40.2856 39.7186 39.9987 39.3804 39.7819L39.2035 39.666C39.1852 39.6541 39.1701 39.6379 39.1594 39.6187C39.1488 39.5996 39.143 39.5782 39.1426 39.5563V39.5441C39.143 39.5214 39.1488 39.4991 39.1594 39.479C39.17 39.4589 39.1851 39.4415 39.2035 39.4283L39.3804 39.3185Z",
                fill: "#FF78B5",
            }),
            (0, a.jsx)("path", {
                d: "M26.5035 8.52263C26.7308 8.37742 26.9245 8.18538 27.0717 7.95934C27.2189 7.73329 27.3162 7.47844 27.3571 7.2118L27.4912 6.29118C27.4953 6.2696 27.5065 6.25004 27.5231 6.23565C27.5397 6.22127 27.5607 6.21291 27.5826 6.21192V6.21192C27.6049 6.21172 27.6265 6.21966 27.6433 6.23426C27.6602 6.24885 27.6711 6.26909 27.6741 6.29118L27.8143 7.2118C27.8541 7.47805 27.9503 7.73273 28.0964 7.95879C28.2426 8.18486 28.4353 8.37709 28.6618 8.52263L28.7776 8.60189C28.7914 8.60981 28.8027 8.62143 28.8103 8.63544C28.8178 8.64944 28.8213 8.66527 28.8203 8.68115C28.8208 8.69613 28.8171 8.71096 28.8096 8.72391C28.802 8.73686 28.7909 8.7474 28.7776 8.75431L28.6618 8.83357C28.4353 8.97911 28.2426 9.17135 28.0964 9.39741C27.9503 9.62348 27.8541 9.87815 27.8143 10.1444L27.6741 11.065C27.6711 11.0871 27.6602 11.1074 27.6433 11.1219C27.6265 11.1365 27.6049 11.1445 27.5826 11.1443V11.1443C27.5607 11.1433 27.5397 11.1349 27.5231 11.1206C27.5065 11.1062 27.4953 11.0866 27.4912 11.065L27.3571 10.1444C27.3162 9.87776 27.2189 9.62291 27.0717 9.39686C26.9245 9.17082 26.7308 8.97878 26.5035 8.83357L26.3876 8.75431C26.3752 8.74646 26.3648 8.73571 26.3573 8.72297C26.3499 8.71023 26.3457 8.69588 26.345 8.68115V8.68115C26.3452 8.66548 26.3492 8.6501 26.3566 8.6363C26.364 8.62251 26.3747 8.6107 26.3876 8.60189L26.5035 8.52263Z",
                fill: "#89D6FF",
            }),
            (0, a.jsx)("path", {
                d: "M0.524839 29.6125C0.752168 29.4673 0.945898 29.2752 1.09309 29.0492C1.24028 28.8231 1.33755 28.5683 1.3784 28.3016L1.51253 27.381C1.51663 27.3594 1.52789 27.3399 1.54448 27.3255C1.56108 27.3111 1.58204 27.3027 1.60399 27.3018V27.3018C1.62627 27.3016 1.64786 27.3095 1.6647 27.3241C1.68154 27.3387 1.69247 27.3589 1.69544 27.381L1.83567 28.3016C1.87543 28.5679 1.9716 28.8226 2.11776 29.0486C2.26391 29.2747 2.45667 29.4669 2.68313 29.6125L2.79897 29.6917C2.81276 29.6997 2.82407 29.7113 2.83161 29.7253C2.83915 29.7393 2.84263 29.7551 2.84165 29.771V29.771C2.84218 29.786 2.83846 29.8008 2.8309 29.8138C2.82335 29.8267 2.81228 29.8372 2.79897 29.8442L2.68313 29.9295C2.45667 30.0751 2.26391 30.2673 2.11776 30.4934C1.9716 30.7194 1.87543 30.9741 1.83567 31.2403L1.69544 32.161C1.69247 32.1831 1.68154 32.2033 1.6647 32.2179C1.64786 32.2325 1.62627 32.2404 1.60399 32.2402C1.58204 32.2392 1.56108 32.2309 1.54448 32.2165C1.52789 32.2021 1.51663 32.1825 1.51253 32.161L1.3784 31.2403C1.33755 30.9737 1.24028 30.7189 1.09309 30.4928C0.945898 30.2668 0.752168 30.0747 0.524839 29.9295L0.408999 29.8503C0.396513 29.8424 0.386111 29.8317 0.378679 29.8189C0.371248 29.8062 0.367008 29.7918 0.366321 29.7771V29.7771C0.365528 29.7604 0.369036 29.7438 0.37651 29.7288C0.383983 29.7139 0.39517 29.7011 0.408999 29.6917L0.524839 29.6125Z",
                fill: "#3541D6",
            }),
            (0, a.jsx)("path", {
                d: "M14.5781 21.0834L14.8647 16.6449C14.9792 14.8659 14.41 13.1103 13.2734 11.7369L5.37186 2.17094C4.25003 0.823536 2.06735 1.91488 2.49413 3.6159C2.92091 5.31693 3.99396 7.55448 6.2559 9.8591L3.20137 8.51778C1.98809 7.98126 0.829688 9.37135 1.57351 10.4749C2.83556 12.3527 5.05482 14.4135 8.84707 14.8951L7.08508 15.5353C6.15835 15.8706 6.17664 17.1814 7.10946 17.5046C8.43858 17.9618 10.1335 18.2423 11.6638 17.5655C11.6638 17.5655 11.5297 19.7604 12.9076 21.5956C13.4258 22.2845 14.5233 21.9431 14.5781 21.0834Z",
                fill: "white",
            }),
            (0, a.jsx)("path", {
                d: "M32.7407 25.4545C32.9236 27.1067 32.9663 28.3992 33.6369 28.3261C34.3076 28.2529 35.3441 26.8384 35.1611 25.1862C34.9782 23.5339 33.643 22.2658 32.9724 22.339C32.3017 22.4121 32.5578 23.8022 32.7407 25.4545Z",
                fill: "white",
            }),
            (0, a.jsx)("defs", {
                children: (0, a.jsxs)("linearGradient", {
                    id: "paint0_linear_859_60333",
                    x1: "34.2419",
                    y1: "5.70262",
                    x2: "5.61649",
                    y2: "53.1558",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        (0, a.jsx)("stop", { offset: "0.14", stopColor: "#FFE45C" }),
                        (0, a.jsx)("stop", { offset: "0.83", stopColor: "#FFC31A" }),
                    ],
                }),
            }),
        ],
    });
}
var i5 = n(201001);
function i6(e) {
    let { threadId: t } = e,
        n = (0, iY.bG)([i0.A], () => i0.A.getChannel(t)),
        l = (0, iY.bG)([i0.A], () => i0.A.getChannel(n?.parent_id)),
        i = r.useCallback(() => {
            null != n &&
                null != l &&
                ((0, nh.zV)(es.HAw.MEDIA_POST_SHARE_PROMPT_CLICKED, { media_post_id: n.id }),
                (0, ek.C)((0, i1.af)(n, l)));
        }, [n, l]);
    return (0, a.jsxs)("div", {
        className: i5.BQ,
        children: [
            (0, a.jsx)(i7, {}),
            (0, a.jsxs)("div", {
                className: i5.BB,
                children: [
                    (0, a.jsx)(ej.E, {
                        variant: "body-md/semibold",
                        color: "text-strong",
                        children: eU.intl.string(eU.t["5uAO7d"]),
                    }),
                    (0, a.jsx)(ej.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: eU.intl.format(eU.t.WnfPV3, {
                            helpArticleUrl: i2.A.getCreatorSupportArticleURL(es.MVz.MEDIA_CHANNEL),
                        }),
                    }),
                    (0, a.jsx)(iQ.h, { size: 4 }),
                    (0, a.jsx)(eB.$, {
                        text: eU.intl.string(eU.t.C5UQC9),
                        variant: "primary",
                        icon: eD.LinkIcon,
                        onClick: i,
                    }),
                ],
            }),
            (0, a.jsx)(eb.D, {
                className: i5.b,
                onClick: function () {
                    (0, i3.sF)(t);
                },
                "aria-label": eU.intl.string(eU.t["0+xZH0"]),
                children: (0, a.jsx)(eH.XSmallIcon, { color: "currentColor", size: "xs" }),
            }),
        ],
    });
}
var i8 = n(505527),
    i9 = n(467073),
    se = n(960538),
    st = n(604121),
    sn = n(406704),
    sl = n(31717),
    si = n(988904);
function ss() {
    return n
        .e(515423)
        .then(n.t.bind(n, 155147, 19))
        .then((e) => {
            let { default: t } = e;
            return t;
        });
}
function sa(e) {
    return (
        v.h.subscribe("DRAFT_CHANGE", e),
        v.h.subscribe("DRAFT_SAVE", e),
        v.h.subscribe("DRAFT_CLEAR", e),
        () => {
            (v.h.unsubscribe("DRAFT_CHANGE", e), v.h.unsubscribe("DRAFT_SAVE", e), v.h.unsubscribe("DRAFT_CLEAR", e));
        }
    );
}
let sr = r.memo(function (e) {
    var t;
    let { channel: n, isLastItem: l } = e,
        i = (0, u.bG)([j.Ay], () => j.Ay.useReducedMotion),
        s = (0, u.bG)([tX.A], () => tX.A.can(es.xBc.SEND_MESSAGES_IN_THREADS, n)),
        o = (0, sn.s5)(n),
        c = (0, u.bG)([eh.default], () => eh.default.getId()),
        d = ((t = n.id), r.useSyncExternalStore(sa, () => "" !== sl.A.getDraft(t, sl.C.ChannelMessage)));
    return l
        ? !s || o || d || n.ownerId === c
            ? null
            : (0, a.jsxs)("div", {
                  className: si.aP,
                  children: [
                      (0, a.jsx)(st.a, { importData: ss, shouldAnimate: !i, className: si.lY, loop: 2 }),
                      (0, a.jsxs)("div", {
                          className: si.FS,
                          children: [
                              (0, a.jsx)(ew.D, {
                                  variant: "heading-sm/semibold",
                                  children: eU.intl.string(eU.t.OmBThA),
                              }),
                              (0, a.jsx)(ej.E, {
                                  variant: "body-sm/normal",
                                  color: "text-default",
                                  children: eU.intl.string(eU.t.zcs5ko),
                              }),
                          ],
                      }),
                  ],
              })
        : (0, a.jsx)("div", { className: si.yF });
});
var so = n(367790),
    sc = n(30492),
    sd = n(226698),
    su = n(374710),
    sh = n(715757),
    sm = n(390897),
    sg = n(862482),
    sp = n(215026),
    sA = n(778858),
    sf = n(964486),
    sC = n(351001),
    sE = n(400528);
function sx(e) {
    let { text: t, icon: n, onClick: l, disabled: i, submitting: s } = e;
    return (0, a.jsx)(eI.m, {
        __unsupportedReactNodeAsText: t ?? void 0,
        children: (0, a.jsx)(iW.K, {
            icon: n,
            variant: "secondary",
            onClick: l,
            disabled: i,
            loading: s,
            "aria-label": t,
            size: "sm",
        }),
    });
}
var sS = n(177451),
    sI = n(241326),
    sb = n(145530),
    sy = n(905499),
    s_ = n(406810),
    sT = n(991982),
    sj = n(838111),
    sv = n(870136);
function sN(e) {
    let { channel: t, message: l, snapshot: i } = e,
        { moderatorReport: s } = i,
        o = s?.reported_user_id,
        c = (0, u.bG)([tQ.default], () => (null != o ? tQ.default.getUser(o) : null)),
        d = (0, u.bG)([lO.A], () => lO.A.getGuild(t.guild_id));
    (0, sh.ml)(l);
    let h = (function (e) {
            let { channel: t, user: l, guild: i } = e,
                s = (0, u.bG)([sE.A], () => null != l && sE.A.isUserBanned(l.id)),
                o = null != l && null == s,
                [c, d] = r.useState(o),
                h = (0, u.bG)([tX.A], () => null != l && null != i && (0, sC.fJ)(l, i, [tX.A]));
            if (
                ((0, sf.Ay)(() => {
                    o && sA.A.searchGuildBans(t.guild_id, void 0, [l?.id]).finally(() => d(!1));
                }),
                !h)
            )
                return null;
            let m = !0 === s ? eU.intl.string(sS.default.dpfwQ1) : eU.intl.string(sS.default.ASv23S),
                g = `ban-user-${l?.id}`;
            return (0, a.jsx)(
                sx,
                {
                    text: m,
                    icon: sp.HammerIcon,
                    onClick: function () {
                        null != l &&
                            (0, np.mM)(async () => {
                                let { default: e } = await Promise.all([n.e(420282), n.e(802504)]).then(
                                    n.bind(n, 333179),
                                );
                                return (n) => (0, a.jsx)(e, { ...n, guildId: t.guild_id, user: l, modReportId: t.id });
                            });
                    },
                    disabled: !0 === s || c,
                    submitting: c,
                    color: sg.$n.Colors.RED,
                },
                g,
            );
        })({ channel: t, user: c, guild: d }),
        m = (function (e) {
            let { channel: t, user: l, guild: i } = e,
                s = (0, u.bG)([tX.A], () => null != l && null != i && (0, sC.KX)(l, i, [tX.A])),
                r = (0, u.bG)([e1.Ay], () => null == l || null == e1.Ay.getMember(t.guild_id, l.id));
            if (!s) return null;
            let o = r ? eU.intl.string(sS.default.Ux67nW) : eU.intl.string(sS.default["snp/lJ"]),
                c = `kick-user-${l?.id}`;
            return (0, a.jsx)(
                sx,
                {
                    text: o,
                    icon: sy.UserMinusIcon,
                    onClick: function () {
                        null != l &&
                            (0, np.mM)(async () => {
                                let { default: e } = await Promise.all([
                                    n.e(657874),
                                    n.e(253335),
                                    n.e(916758),
                                    n.e(356664),
                                    n.e(807476),
                                    n.e(967874),
                                    n.e(899202),
                                    n.e(736621),
                                    n.e(479971),
                                    n.e(753376),
                                    n.e(806979),
                                    n.e(140243),
                                ]).then(n.bind(n, 547166));
                                return (n) => (0, a.jsx)(e, { ...n, guildId: t.guild_id, user: l, modReportId: t.id });
                            });
                    },
                    disabled: r,
                },
                c,
            );
        })({ channel: t, user: c, guild: d }),
        g = [
            (function (e) {
                let { message: t, user: n, guild: l, channel: i } = e,
                    s = (0, u.bG)([tX.A], () => null != n && null != l && (0, sC.Kd)(n, l, [tX.A])),
                    { messageReference: r } = t,
                    o = (0, u.bG)([eC.A], () => (null != r ? eC.A.getMessage(r.channel_id, r.message_id) : null)),
                    c = (0, u.bG)([i0.A], () => (null != o ? i0.A.getChannel(o.channel_id) : null)),
                    d = (0, u.bG)([i0.A], () => i0.A.getChannel(i.id)?.isArchivedThread() ?? !1);
                if (!s) return null;
                let h = null == o ? eU.intl.string(sS.default["0IZbwC"]) : eU.intl.string(sS.default.Uj6oD4),
                    m = null == o,
                    g = `delete-message-${t.id}`;
                return (0, a.jsx)(
                    sx,
                    {
                        text: h,
                        icon: sI.TrashIcon,
                        onClick: function () {
                            null != c &&
                                null != o &&
                                sb.A.confirmDelete(c, o, !1, { isFlagResolved: d, moderatorReportChannelId: i.id });
                        },
                        disabled: m,
                        color: sg.$n.Colors.RED,
                    },
                    g,
                );
            })({ channel: t, message: l, user: c, guild: d }),
            h,
            m,
            (function (e) {
                let { channel: t, user: n, guild: l } = e,
                    i = (0, u.bG)(
                        [tQ.default, lO.A, tX.A],
                        () => null != n && null != l && (0, sj.b)(l.id, n.id, [tQ.default, lO.A, tX.A]),
                    ),
                    [s, r] = (0, sv.Ay)(n?.id, t.guild_id),
                    o = (0, u.bG)([e1.Ay], () => null != l && null != n && null != e1.Ay.getMember(l.id, n.id));
                if (!i || !o) return null;
                let c = `timeout-user-${n?.id}`;
                return (0, a.jsx)(
                    sx,
                    {
                        text: r ? eU.intl.string(sS.default["6uMZbv"]) : eU.intl.string(sS.default["Sgg/uI"]),
                        icon: s_.ClockIcon,
                        onClick: function () {
                            null != n && (0, sT.R)({ guildId: t.guild_id, userId: n.id, modReportId: t.id });
                        },
                        disabled: r,
                    },
                    c,
                );
            })({ channel: t, user: c, guild: d }),
        ].filter((e) => null != e);
    return t.isModeratorReportChannel() && 0 !== g.length
        ? (0, a.jsx)(a.Fragment, { children: g.map((e, t) => (0, a.jsx)(r.Fragment, { children: e }, t)) })
        : null;
}
function sM(e) {
    let { message: t, channel: n } = e;
    return (0, a.jsx)(a.Fragment, {
        children: t.messageSnapshots.map((e, l) => (0, a.jsx)(sN, { channel: n, message: t, snapshot: e }, l)),
    });
}
var sR = n(152007),
    sD = n(7909),
    sL = n(435470),
    sk = n(473503),
    sP = n(853742),
    sO = n(371476),
    sU = n(356974),
    sG = n(65406);
function sw(e) {
    let { channel: t } = e,
        l = t.isArchivedThread(),
        i = (0, su.uW)(t),
        [s, o] = r.useState(!1);
    function c() {
        (o(!0),
            sd.A.resolveFlag(t.id).then(() => {
                o(!1);
            }));
    }
    return i
        ? (0, a.jsx)(eB.$, {
              size: "sm",
              variant: "secondary",
              text: l ? eU.intl.string(sS.default["2Y4vkk"]) : eU.intl.string(sS.default.YIbR4r),
              onClick: function () {
                  !0 === iV.w.get(sm.f)
                      ? c()
                      : (0, np.mM)(async () => {
                            let { default: e } = await Promise.resolve().then(n.bind(n, 390897));
                            return (t) => {
                                let { transitionState: n, onClose: l } = t;
                                return (0, a.jsx)(e, { transitionState: n, onClose: l, handleResolveFlag: c });
                            };
                        });
              },
              loading: s,
              icon: iK.CheckmarkLargeIcon,
              disabled: l,
          })
        : null;
}
function sF(e) {
    let {
            postId: t,
            isFirstMessage: n,
            isLastItem: l = !1,
            parentChannelId: i,
            hideDivider: s = !1,
            hideFollowButton: o = !1,
            hideUnfollowButton: d = !1,
            className: h,
        } = e,
        { ref: m, width: g } = (0, iZ.Ay)(),
        [p, A] = r.useState(3),
        [f, C] = r.useState(!n),
        [E, x] = (0, iX.A)(!1, 2e3),
        S = (0, u.bG)([i0.A], () => i0.A.getChannel(t), [t]),
        { firstMessage: I } = (0, sk.OA)(S),
        b = (0, u.bG)([sR.A], () => sR.A.hasJoined(t)),
        { disableReactionUpdates: _, disableReactionCreates: T, isLurking: j, isPendingMember: v } = (0, i9.A)(S),
        N = (0, sh.W1)(S),
        M = (0, u.bG)([i0.A], () => i0.A.getChannel(i)),
        R = (0, sL.Ck)(M),
        D = (0, u.bG)([iJ.A], () => iJ.A.shouldDisplayPrompt(t) && !0 === n, [t, n]),
        L = r.useCallback(
            (e) => {
                let t = e[0];
                if (null != t && n) {
                    let e = t.intersectionRect,
                        n = t.boundingClientRect;
                    C((e.bottom - e.top) / (n.bottom - n.top) < 1);
                }
            },
            [n],
        );
    if (
        (r.useLayoutEffect(() => {
            let e = m.current;
            if (null == e || !n) return;
            let t = new IntersectionObserver(L, { threshold: 1 });
            return (
                t.observe(e),
                () => {
                    t.disconnect();
                }
            );
        }),
        r.useLayoutEffect(() => {
            null == g || A(Math.floor((g - 280) / 58));
        }, [g]),
        null == S)
    )
        return null;
    let k = null != I && I.reactions.length > 0;
    function P() {
        null != S &&
            ((0, sP.jC)({ postId: S.id, location: { section: es.JJy.CHANNEL_HEADER } }),
            (0, ek.C)((0, i1.af)(S, M), () => x(!0)));
    }
    let O = b ? iK.CheckmarkLargeIcon : iz.BellIcon;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: c()(sO.kL, { [sO.wx]: f }, h),
                ref: m,
                children: [
                    N
                        ? (0, a.jsx)("div", {
                              className: sO.kX,
                              children: null != I && (0, a.jsx)(sM, { message: I, channel: S }),
                          })
                        : (0, a.jsx)("div", {
                              className: sO.hY,
                              children:
                                  null != I &&
                                  (0, a.jsxs)(a.Fragment, {
                                      children: [
                                          !k &&
                                              !T &&
                                              null != R &&
                                              (0, a.jsx)("div", {
                                                  className: sU.reactions,
                                                  children: (0, a.jsx)(sc.q, {
                                                      message: I,
                                                      readOnly: !1,
                                                      useChatFontScaling: !1,
                                                      isLurking: j,
                                                      isPendingMember: v,
                                                      emoji: R,
                                                      type: i8.v6.NORMAL,
                                                      hideCount: !0,
                                                      count: 0,
                                                      me: !1,
                                                      burst_count: 0,
                                                      me_burst: !1,
                                                      emojiSize: "reaction",
                                                  }),
                                              }),
                                          (0, a.jsx)(so.A, {
                                              message: I,
                                              channel: S,
                                              disableReactionCreates: !0,
                                              disableReactionUpdates: _,
                                              isLurking: j,
                                              isPendingMember: v,
                                              maxReactions: p,
                                              className: sO.Br,
                                              useChatFontScaling: !1,
                                              isForumToolbar: !0,
                                              forceHideReactionCreates: !0,
                                          }),
                                          !T &&
                                              (0, a.jsx)(se.t, {
                                                  message: I,
                                                  channel: S,
                                                  useChatFontScaling: !1,
                                                  className: c()(sG.secondary, sO.vU, sU.visible, { [sO.w$]: !k }),
                                                  isForumToolbar: !0,
                                                  children: !k && eU.intl.string(eU.t.xpOyTO),
                                              }),
                                      ],
                                  }),
                          }),
                    (0, a.jsxs)("div", {
                        className: sO.Uo,
                        children: [
                            N
                                ? (0, a.jsx)(sw, { channel: S })
                                : !j &&
                                  (!o || b) &&
                                  (!d || !b) &&
                                  (0, a.jsx)(eI.m, {
                                      text: eU.intl.string(eU.t.F7oeDv),
                                      children: (0, a.jsx)(eB.$, {
                                          icon: O,
                                          size: "sm",
                                          variant: "secondary",
                                          text: b ? eU.intl.string(eU.t["7OkUzs"]) : eU.intl.string(eU.t["3aOv+h"]),
                                          onClick: function () {
                                              null != S &&
                                                  (b
                                                      ? sD.A.leaveThread(S, "Forum Toolbar")
                                                      : sD.A.joinThread(S, "Forum Toolbar"));
                                          },
                                      }),
                                  }),
                            (0, a.jsx)(eI.m, {
                                text: eU.intl.string(eU.t.WqhZss),
                                children: E
                                    ? (0, a.jsx)(eB.$, {
                                          icon: iK.CheckmarkLargeIcon,
                                          size: "sm",
                                          variant: "secondary",
                                          onClick: P,
                                          text: eU.intl.string(eU.t.t5VZ88),
                                      })
                                    : (0, a.jsx)(iW.K, {
                                          icon: eD.LinkIcon,
                                          size: "sm",
                                          variant: "secondary",
                                          onClick: P,
                                          "aria-label": eU.intl.string(eU.t.WqhZss),
                                      }),
                            }),
                            f &&
                                (0, a.jsx)(eI.m, {
                                    text: eU.intl.string(eU.t.nFP4oa),
                                    children: (0, a.jsx)(iW.K, {
                                        icon: i$.ArrowLargeUpIcon,
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: function () {
                                            null != S &&
                                                y.A.jumpToMessage({
                                                    channelId: S.id,
                                                    messageId: S.id,
                                                    flash: !0,
                                                    jumpType: iq.vx.INSTANT,
                                                });
                                        },
                                        "aria-label": eU.intl.string(eU.t.nFP4oa),
                                    }),
                                }),
                        ],
                    }),
                ],
            }),
            D && (0, a.jsx)(i6, { threadId: t }),
            !s && (0, a.jsx)(sr, { channel: S, isLastItem: l }),
        ],
    });
}
var sH = n(95362),
    sB = n(80682),
    sV = n(656941),
    sK = n(983851),
    sz = n(367513),
    sW = n(104171),
    s$ = n(323073),
    sq = n(597306),
    sZ = n(262763),
    sX = n(753727),
    sJ = n(499211),
    sY = n(977997),
    sQ = n(607567),
    s0 = n(42826),
    s1 = n(307687),
    s2 = n(477569);
function s3(e) {
    let { channel: t, className: n } = e,
        l = (0, sn.lK)(t),
        i = t.isActiveThread() || l,
        s = (0, u.bG)([tX.A], () => tX.A.can(es.xBc.CONNECT, t)) && i,
        o = (0, sX.A)(),
        d = (0, sq.a)() && (0, s$.UK)(t.id),
        h = !o && t.isVocalThread() && s && !d,
        m = (0, u.bG)([sY.A], () => sY.A.isInChannel(t.id)),
        p = (0, u.bG)([sQ.Ay], () => sQ.Ay.getVoiceStatesForChannel(t), [t]),
        { needSubscriptionToAccess: A } = (0, sJ.A)(t.id),
        f = r.useCallback(async () => {
            (await sZ.A.handleVoiceConnect({ channel: t, connected: m, needSubscriptionToAccess: A, locked: !1 }),
                (0, s0.A)(t.id) && sz.A.updateChatOpen(t.id, !0));
        }, [t, m, A]),
        C = r.useMemo(() => p.map((e) => e.user.id), [p]),
        E = (0, sL.$I)(t, C),
        x = r.useMemo(() => E.slice(0, 6), [E]),
        S = E.length > 0,
        I = s ? (h ? void 0 : eU.intl.string(s1.default.yaoRu1)) : eU.intl.string(s1.default.yBjQ3q),
        b = eU.intl.string(s1.default.ficpp7),
        y = m ? eU.intl.string(eU.t["3xjX0U"]) : b;
    return (0, a.jsxs)("div", {
        className: c()(s2.kL, n),
        children: [
            (0, a.jsxs)("div", {
                className: s2.pq,
                children: [
                    (0, a.jsxs)("div", {
                        className: s2.Xt,
                        children: [
                            (0, a.jsx)(sK.VoiceNormalIcon, {
                                size: "refresh_sm",
                                color: S ? Z.A.colors.ICON_FEEDBACK_POSITIVE : Z.A.colors.ICON_SUBTLE,
                                className: s2.Ow,
                            }),
                            (0, a.jsx)(ej.E, {
                                variant: "body-md/medium",
                                color: m ? "text-strong" : "text-muted",
                                lineClamp: 1,
                                className: s2.Gp,
                                children: eU.intl.string(s1.default.Xd2NFi),
                            }),
                        ],
                    }),
                    S
                        ? (0, a.jsx)(sW.Ay, {
                              className: s2.L_,
                              guildId: t.guild_id,
                              users: x,
                              count: E.length,
                              max: E.length + 1,
                              size: sW.DN.SIZE_24,
                              showUserPopout: !0,
                          })
                        : null,
                ],
            }),
            i
                ? (0, a.jsx)("div", {
                      className: s2.PD,
                      children: (0, a.jsx)(eI.m, {
                          text: I,
                          asContainer: !0,
                          tag: "div",
                          ariaHidden: !0,
                          children: (0, a.jsx)(g.vN, {
                              enabled: !h,
                              children: (0, a.jsx)("div", {
                                  tabIndex: h ? void 0 : 0,
                                  role: h ? void 0 : "group",
                                  "aria-label": h ? void 0 : `${y}: ${I}`,
                                  children: (0, a.jsx)(eB.$, {
                                      variant: m ? "secondary" : "active",
                                      size: "sm",
                                      text: m ? eU.intl.string(eU.t["3xjX0U"]) : eU.intl.string(eU.t.VJlc0S),
                                      "aria-label": y,
                                      onClick: f,
                                      disabled: !h,
                                  }),
                              }),
                          }),
                      }),
                  })
                : null,
        ],
    });
}
var s4 = n(950490);
function s7(e) {
    let { message: t, compact: n, channel: l, id: i } = e,
        s = (0, n4.kt)(l),
        o = (0, tH.IO)(l),
        c = t?.author.id,
        d = (0, r.useMemo)(() => (null != c ? { [l.guild_id]: [c] } : {}), [l.guild_id, c]);
    return (
        (0, sB.Eq)(d, "GameInviteChannelFirstMessage"),
        (0, a.jsxs)("div", {
            className: s4.TX,
            children: [
                (0, a.jsxs)(sH.Ar, {
                    children: [
                        null != t
                            ? (0, a.jsx)("ol", {
                                  children: (0, a.jsx)(eJ.Ay, {
                                      className: s4.iU,
                                      compact: n,
                                      channel: l,
                                      message: t,
                                      groupId: t.id,
                                      id: i,
                                      isLastItem: !1,
                                      renderContentOnly: !1,
                                      hideInviteEmbedBanner: !0,
                                      hideActivityInvite: !0,
                                  }),
                              })
                            : null,
                        (0, a.jsxs)("div", {
                            className: s4.iQ,
                            children: [
                                null == t &&
                                    (0, a.jsx)(ej.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: eU.intl.string(eU.t.mE3KJN),
                                    }),
                                s.length > 0 &&
                                    (0, a.jsx)("div", {
                                        className: s4.GA,
                                        children: s.map((e) =>
                                            (0, a.jsx)(n7.Ay, { tag: e, size: n7.Ay.Sizes.SMALL }, e.id),
                                        ),
                                    }),
                                t?.activity != null &&
                                    (0, a.jsx)(sV.A, {
                                        channel: l,
                                        message: t,
                                        hideParty: !1,
                                        hideInviteEmbedBanner: !0,
                                    }),
                                (0, a.jsx)("div", { className: s4.b1 }),
                                (0, a.jsx)(sF, {
                                    className: s4.Jr,
                                    parentChannelId: l.parent_id,
                                    postId: l.id,
                                    isFirstMessage: !0,
                                    isLastItem: !0,
                                    hideDivider: !0,
                                    hideFollowButton: !0,
                                }),
                                o &&
                                    (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            (0, a.jsx)("div", { className: s4.b1 }),
                                            (0, a.jsx)(s3, { channel: l }),
                                        ],
                                    }),
                            ],
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s4.ld }),
            ],
        })
    );
}
var s5 = n(640708),
    s6 = n(378570),
    s8 = n(452082),
    s9 = n(327337);
function ae(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        s = r.useCallback(() => {
            (0, nS.xi)(t, [l]);
        }, [t, l]),
        o = (0, u.bG)([l1.A], () => l1.A.isBlocked(i)),
        c = r.useMemo(
            () => ({ channelId: t, warningId: l, senderId: i, warningType: nI._j.INAPPROPRIATE_CONVERSATION_TIER_2 }),
            [t, l, i],
        );
    r.useEffect(() => {
        ((0, nb.QF)({ ...c, viewName: nb.gN.SAFETY_WARNING_BANNER }),
            nf.A.increment({ name: ng.K.SAFETY_WARNING_VIEW }));
    }, [c]);
    let d = r.useCallback(
            (e) => {
                (0, nb._$)({ ...c, cta: e });
            },
            [c],
        ),
        h = r.useCallback(() => {
            ((0, np.mM)(
                async () => {
                    let { default: e } = await Promise.all([
                        n.e(456510),
                        n.e(506627),
                        n.e(770940),
                        n.e(302033),
                        n.e(882830),
                        n.e(120884),
                    ]).then(n.bind(n, 556127));
                    return (n) => {
                        let { transitionState: s, onClose: r } = n;
                        return (0, a.jsx)(e, {
                            otherUserId: i,
                            channelId: t,
                            warningId: l,
                            warningType: nI._j.INAPPROPRIATE_CONVERSATION_TIER_2,
                            transitionState: s,
                            onClose: r,
                        });
                    };
                },
                { modalKey: s9.V },
            ),
                d(nb.Wm.USER_BANNER_OPEN_SAFETY_TOOLS));
        }, [t, i, l, d]),
        m = r.useCallback(() => {
            (s(), d(nb.Wm.USER_BANNER_BLOCK_CONFIRM));
        }, [s, d]),
        g = r.useCallback(() => {
            (s(), d(nb.Wm.USER_BANNER_BLOCK_AND_REPORT_CONFIRM));
        }, [s, d]),
        p = r.useCallback(() => {
            (0, np.mM)(async () => {
                let { default: e } = await Promise.all([n.e(770940), n.e(784938)]).then(n.bind(n, 371185));
                return (n) => {
                    let { transitionState: l, onClose: s } = n;
                    return (0, a.jsx)(e, {
                        transitionState: l,
                        onBlock: m,
                        onBlockAndReport: g,
                        onCancel: () => {
                            (s?.(), d(nb.Wm.USER_BANNER_BLOCK_CANCEL));
                        },
                        onClose: s,
                        userId: i,
                        channelId: t,
                    });
                };
            });
        }, [m, g, i, t, d]);
    return (0, a.jsx)(nv, {
        channelId: t,
        warningId: l,
        senderId: i,
        warningType: nI._j.INAPPROPRIATE_CONVERSATION_TIER_2,
        header: eU.intl.string(eU.t.ZzlB5p),
        description: eU.intl.string(eU.t["D1aU+h"]),
        onDismiss: s,
        buttons: [
            { text: eU.intl.string(eU.t.Qyu4UK), variant: "primary", onClick: h },
            ...(o ? [] : [{ text: eU.intl.string(eU.t["7q0bNY"]), variant: "secondary", onClick: p }]),
        ],
    });
}
var at = n(74114);
function an(e) {
    let { senderId: t, channelId: n, warningId: l } = e,
        { isIgnored: i } = (0, u.cf)([l1.A], () => ({ isIgnored: l1.A.isIgnored(t) }), [t]),
        s = r.useCallback(() => {
            ((0, nb._$)({
                channelId: n,
                warningId: l,
                senderId: t,
                warningType: nI._j.STRANGER_DANGER,
                cta: nb.Wm.USER_MODAL_IGNORE,
            }),
                ib.A.ignoreUser(t, "web_stranger_danger_more", n));
        }, [n, l, t]),
        o = r.useCallback(() => {
            ((0, nb._$)({
                channelId: n,
                warningId: l,
                senderId: t,
                warningType: nI._j.STRANGER_DANGER,
                cta: nb.Wm.USER_MODAL_UNIGNORE,
            }),
                ib.A.unignoreUser(t, "web_stranger_danger_more", n));
        }, [n, l, t]);
    return (0, a.jsx)(nx.PQ, {
        title: eU.intl.string(eU.t.avyV7P),
        description: eU.intl.string(eU.t.naWE6W),
        buttonText: i ? eU.intl.string(eU.t["3SrzRT"]) : eU.intl.string(eU.t.avyV7P),
        onButtonPress: i ? o : s,
    });
}
function al(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        { isBlocked: s } = (0, u.cf)([l1.A], () => ({ isBlocked: l1.A.isBlocked(i) }), [i]),
        o = r.useCallback(() => {
            (0, nS.xi)(t, [l]);
        }, [t, l]),
        c = (0, s9.eT)(),
        d = r.useCallback(
            (e) => () => {
                (ib.A.blockUser(i, { location: s9.Rx }).then(() => {
                    (nC.A.showBlockSuccessToast(i, t), o());
                }),
                    (0, nb._$)({
                        channelId: t,
                        warningId: l,
                        senderId: i,
                        warningType: nI._j.STRANGER_DANGER,
                        cta: e,
                    }));
            },
            [o, t, l, i],
        );
    function h(e, s, r) {
        (0, np.mM)(async () => {
            let { default: o } = await Promise.all([n.e(283887), n.e(164501), n.e(826696), n.e(367554)]).then(
                n.bind(n, 219801),
            );
            return (n) =>
                (0, a.jsx)(o, {
                    ...n,
                    userId: i,
                    confirmBlock: d(e),
                    onCancel: () => {
                        (r?.(),
                            (0, nb._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: nI._j.STRANGER_DANGER,
                                cta: s,
                            }));
                    },
                });
        });
    }
    return (
        r.useEffect(() => {
            ((0, nb.mO)(es.HAw.SAFETY_WARNING_VIEWED, {
                channelId: t,
                warningId: l,
                senderId: i,
                warningType: nI._j.STRANGER_DANGER,
            }),
                nf.A.increment({ name: ng.K.SAFETY_WARNING_VIEW }));
        }, [t, l, i]),
        (0, a.jsx)(nv, {
            channelId: t,
            warningId: l,
            senderId: i,
            warningType: nI._j.STRANGER_DANGER,
            header: eU.intl.string(eU.t.iOkDpM),
            description: eU.intl.string(eU.t.ISUbcM),
            onDismiss: o,
            buttons: [
                {
                    text: eU.intl.string(eU.t["Qk/c48"]),
                    variant: "primary",
                    onClick: function () {
                        ((function e() {
                            (0, np.mM)(async () => {
                                let { default: s } = await Promise.all([n.e(532648), n.e(482911), n.e(741029)]).then(
                                    n.bind(n, 198916),
                                );
                                return (n) => {
                                    let { transitionState: r, onClose: o } = n;
                                    return (0, a.jsx)(s, {
                                        transitionState: r,
                                        onClose: o,
                                        channelId: t,
                                        warningId: l,
                                        senderId: i,
                                        description: eU.intl.string(eU.t.DJMZX6),
                                        safetyTipRows: c.map((e, t) =>
                                            (0, a.jsx)(nE.B, { index: t, listType: "numbered", title: e }, t),
                                        ),
                                        actionRows: (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(
                                                    an,
                                                    { senderId: i, channelId: t, warningId: l },
                                                    "more-tips-button",
                                                ),
                                                (0, a.jsx)(
                                                    nx.PQ,
                                                    {
                                                        title: eU.intl.string(eU.t["5QYPO2"]),
                                                        description: eU.intl.string(eU.t.G08MKu),
                                                        buttonText: eU.intl.string(eU.t["5QYPO2"]),
                                                        buttonVariant: "critical-primary",
                                                        onButtonPress: () => {
                                                            (o(),
                                                                h(
                                                                    nb.Wm.USER_MODAL_BLOCK_CONFIRM,
                                                                    nb.Wm.USER_MODAL_BLOCK_CANCEL,
                                                                    e,
                                                                ));
                                                        },
                                                    },
                                                    "block-button",
                                                ),
                                            ],
                                        }),
                                    });
                                };
                            });
                        })(),
                            (0, nb._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: nI._j.STRANGER_DANGER,
                                cta: nb.Wm.OPEN_MORE_TIPS,
                            }));
                    },
                },
                ...(s
                    ? []
                    : [
                          {
                              text: eU.intl.string(eU.t.ie0QdN),
                              variant: "critical-primary",
                              onClick: () => h(nb.Wm.USER_BANNER_BLOCK_CONFIRM, nb.Wm.USER_BANNER_BLOCK_CANCEL),
                          },
                      ]),
            ],
        })
    );
}
var ai = n(306788),
    as = n(922529),
    aa = n(340833),
    ar = n(913642),
    ao = n(780061),
    ac = n(670455),
    ad = n(912104);
function au(e) {
    let { summary: t, channel: n } = e,
        l = (0, iY.bG)([tz.A], () => tz.A.summaryFeedback(t));
    function i(e, l) {
        (e.stopPropagation(), (0, ao.A)({ summary: t, channel: n, rating: l }));
    }
    let s = (0, Q.p)(
        null == l,
        {
            enter: { from: { opacity: 0 }, to: { opacity: 1 } },
            leave: { opacity: 0 },
            config: { mass: 1, tension: 500, friction: 18, clamp: !0 },
        },
        "animate-always",
    );
    return (0, a.jsx)(a.Fragment, {
        children: s((e, t) =>
            t
                ? (0, a.jsx)("div", {
                      className: ad.RD,
                      children: (0, a.jsxs)(q.animated.div, {
                          style: e,
                          className: ad.GK,
                          children: [
                              (0, a.jsx)(ej.E, {
                                  variant: "body-xs/medium",
                                  color: "interactive-text-default",
                                  children: eU.intl.string(eU.t["5ZsiE9"]),
                              }),
                              (0, a.jsx)(eb.D, {
                                  onClick: (e) => i(e, ac.P0.GOOD),
                                  children: (0, a.jsx)(ar.A, { className: ad.O1, width: 12, height: 12 }),
                              }),
                              (0, a.jsx)(eb.D, {
                                  onClick: (e) => i(e, ac.P0.BAD),
                                  children: (0, a.jsx)(aa.A, { className: ad.O1, width: 12, height: 12 }),
                              }),
                          ],
                      }),
                  })
                : null,
        ),
    });
}
function ah(e) {
    let t,
        { item: n, channel: l, index: i } = e,
        s = (0, iY.bG)([tz.A], () => tz.A.selectedSummary(l.id));
    if (null == s) return null;
    let r = null != n.unreadId,
        o = null != n.content;
    return (
        (t = o
            ? (0, a.jsxs)(a.Fragment, {
                  children: [
                      (0, a.jsx)(ai.TopicsIcon, { size: "xs", color: "currentColor", className: ad.cR }),
                      (0, a.jsx)(ej.E, { variant: "body-sm/medium", color: "none", tag: "span", children: n.content }),
                  ],
              })
            : (0, a.jsxs)(a.Fragment, {
                  children: [
                      (0, a.jsx)(au, { summary: s, channel: l }),
                      (0, a.jsx)(ai.TopicsIcon, { size: "xs", color: "currentColor", className: ad.Jq }),
                  ],
              })),
        (0, a.jsx)(
            as.A,
            {
                className: c()(ad.aK, o ? ad.Ke : ad.hO),
                contentClassName: o ? ad.Ew : ad.rD,
                isUnread: r,
                id: r ? t8.q4 : void 0,
                children: t,
            },
            `divider-${n.contentKey ?? n.unreadId ?? i}`,
        )
    );
}
var am = n(383233),
    ag = n(309010),
    ap = n(675171),
    aA = n(806621),
    af = n(636922),
    aC = n(857740);
let aE = r.memo(function (e) {
    let { loading: t, onClick: n } = e,
        l = r.useCallback(() => {
            t || n();
        }, [t, n]);
    return (0, a.jsx)(eb.D, {
        className: c()(aC.XI, { [aC.Lq]: t }),
        onClick: l,
        "aria-label": eU.intl.string(t ? eU.t.hC8KHg : eU.t.XBlaiC),
        children: (0, a.jsx)(ej.E, {
            variant: "body-sm/normal",
            color: "text-link",
            className: aC.Qq,
            children: t ? eU.intl.string(eU.t.hC8KHg) : eU.intl.string(eU.t.XBlaiC),
        }),
    });
});
var ax = n(383055),
    aS = n(330001),
    aI = n(631576),
    ab = n(898578),
    ay = n(148355),
    a_ = n(143413),
    aT = n(845321);
let aj = "749054660769218631";
function av(e) {
    let { channel: t } = e,
        [n, l] = r.useState("");
    r.useEffect(() => {
        (0, aI.zk)("847199849233514549", !0);
    }, []);
    let i = (0, u.bG)(
            [eC.A, eh.default],
            () =>
                !!ti()(eC.A.getMessages(t.id).toArray())
                    .reverse()
                    .find((e) => e.author.id !== eh.default.getId() && e.state === es.cmJ.SENT && !(0, a_.A)(e)),
        ),
        s = (0, u.bG)([tQ.default], () => tQ.default.getUser(t.isPrivate() ? t.getRecipientId() : null)),
        o = e2.Ay.useName(s) ?? eU.intl.string(eU.t.y1Wu2f),
        c = (0, u.bG)([ab.A], () => ab.A.getStickerById(aj)),
        d = r.useCallback(async () => {
            if (null == n || "" === n)
                try {
                    ((0, aS.W)({ channelId: t.id, source: "In-channel greet" }), await y.A.sendGreetMessage(t.id, aj));
                } catch (e) {
                    e.ok || 429 !== e.status || l(eU.intl.string(eU.t.Whhv4w));
                }
        }, [t.id, n]),
        h = eU.intl.formatToPlainString(eU.t.m0zYbV, { username: o }),
        m =
            null != n && "" !== n
                ? (0, a.jsx)(ej.E, {
                      className: aT.z3,
                      color: "text-feedback-critical",
                      variant: "body-sm/normal",
                      children: n,
                  })
                : null;
    return i
        ? (0, a.jsxs)("div", {
              className: aT.ft,
              children: [
                  (0, a.jsxs)(eb.D, {
                      className: null != n && "" !== n ? aT.AO : aT.Iq,
                      "aria-label": h,
                      onClick: d,
                      children: [
                          (0, a.jsx)(ay.A, { sticker: c, size: 24 }),
                          (0, a.jsx)(ej.E, { className: aT.Qq, variant: "body-md/medium", children: h }),
                      ],
                  }),
                  m,
              ],
          })
        : (0, a.jsxs)("div", {
              className: aT.nj,
              children: [
                  (0, a.jsx)(ay.A, { sticker: c, size: 160, className: aT.Xr }),
                  (0, a.jsx)(eB.$, {
                      fullWidth: !0,
                      variant: "primary",
                      size: "md",
                      onClick: d,
                      disabled: !!n,
                      text: h,
                  }),
                  m,
              ],
          });
}
var aN = n(649963),
    aM = n(900210),
    aR = n(626360);
function aD(e) {
    return null != e && e.type === es.TZK.MESSAGE && e.content.id === e.groupId;
}
function aL(e) {
    return (
        e.type === es.TZK.MESSAGE_GROUP_BLOCKED ||
        e.type === es.TZK.MESSAGE_GROUP_IGNORED ||
        e.type === es.TZK.MESSAGE_GROUP_SPAMMER ||
        e.type === es.TZK.MESSAGE_GROUP_SUSPENDED_USER ||
        e.type === es.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS
    );
}
let ak = r.memo(function (e) {
    let { file: t, channel: n, user: l, isGroupStart: i, compact: s } = e;
    return (0, a.jsx)(af.A, {
        compact: s,
        isGroupStart: i,
        channel: n,
        message: new am.Ay({
            id: t.id,
            key: `pending-upload-${t.id}`,
            type: es.lAJ.DEFAULT,
            author: l,
            channel_id: n.id,
            customRenderedContent: {
                hasSpoilerEmbeds: !1,
                hasBailedAst: !1,
                content: (0, a.jsx)(nL.e, { channelId: n.id, file: t }),
            },
        }),
    });
});
var aP = n(33176);
let aO = { bottom: 16 },
    aU = (0, k.P)(S);
function aG(e) {
    let t,
        n,
        l,
        i,
        {
            className: s,
            messageGroupSpacing: o,
            scrollerClassName: m,
            channel: g,
            messages: p,
            unreadCount: A,
            showNewMessagesBar: f,
            messageDisplayCompact: C,
            channelStream: E,
            uploads: x,
            hasUnreads: S,
            editingMessageId: N,
            fontSize: M,
            keyboardModeEnabled: R,
            filterAfterTimestamp: D,
            showingQuarantineBanner: L,
            hideSummaries: k = !1,
            jumpBarClassName: P,
            typingGradient: O,
            isGameInvitesPost: w,
        } = e,
        [F, H] = r.useState(t$.A.isAtBottom(g.id) ?? !0),
        B = (0, U.Ay)(g),
        V = (0, t2.I)(C, M),
        K = C ? V : Math.round(0.87 * V),
        W = Math.max(1, Math.round((K / 30) * 8)),
        $ = r.useMemo(
            () =>
                (function (e) {
                    let {
                        compact: t,
                        messageGroups: n,
                        groupRange: l,
                        attachments: i,
                        fontSize: s,
                        groupSpacing: a,
                    } = e;
                    if (i > n)
                        throw Error(`generateMessageSpecs: too many attachments relative to messageGroups: ${n}, ${i}`);
                    let r = s / es.hH7.FONT_SIZE_DEFAULT,
                        o = t ? 26 : 44,
                        c = t ? 26 : 22,
                        d = 0,
                        u = Array(n)
                            .fill(null)
                            .map(() => {
                                let e = ti().random(1, l);
                                return ((d += a * r), (d += o * r), (d += (e - 1) * c * r), e);
                            }),
                        h = u.map((e, t) => t),
                        m = [];
                    for (; m.length < i;) {
                        let e = { width: ti().random(140, 400), height: ti().random(100, 320) };
                        (m.push([h.splice(ti().random(0, h.length - 1), 1)[0], e]), (d += e.height + 6 * r));
                    }
                    return { messages: u, attachmentSpecs: m, totalHeight: d, groupSpacing: a };
                })({ compact: C, messageGroups: K, groupRange: 4, attachments: W, fontSize: M, groupSpacing: o }),
            [C, K, W, M, o],
        ),
        q = (0, u.bG)([tV.A], () =>
            tX.A.can(es.xBc.READ_MESSAGE_HISTORY, g) ? null : tV.A.getViewingRolesTimestamp(g.getGuildId()),
        ),
        Z = D ?? q,
        X = p.hasMoreBefore && null == Z,
        J = X ? $.totalHeight : 0,
        Y = p.hasMoreAfter ? $.totalHeight : 0,
        Q = (function (e) {
            let {
                    messages: t,
                    channel: n,
                    compact: l,
                    hasUnreads: i,
                    focusId: s,
                    topPlaceholderHeight: a,
                    bottomPlaceholderHeight: o,
                    canLoadMore: c = !0,
                    handleScrollToBottom: d,
                    handleScrollFromBottom: u,
                    additionalMessagePadding: h = 0,
                } = e,
                { windowId: m } = r.useContext(nl.Ay),
                [g] = r.useState(
                    () =>
                        new nu({
                            messages: t,
                            channel: n,
                            compact: l,
                            hasUnreads: i,
                            focusId: s,
                            topPlaceholderHeight: a,
                            bottomPlaceholderHeight: o,
                            canLoadMore: c,
                            windowId: m,
                            handleScrollToBottom: d,
                            handleScrollFromBottom: u,
                            additionalMessagePadding: h,
                        }),
                );
            return (
                g.getSnapshotBeforeUpdate(s),
                r.useLayoutEffect(() =>
                    g.mergePropsAndUpdate({
                        messages: t,
                        channel: n,
                        compact: l,
                        hasUnreads: i,
                        focusId: s,
                        topPlaceholderHeight: a,
                        bottomPlaceholderHeight: o,
                        canLoadMore: c,
                        windowId: m,
                        handleScrollToBottom: d,
                        handleScrollFromBottom: u,
                        additionalMessagePadding: h,
                    }),
                ),
                r.useLayoutEffect(() => () => g.cleanup(), [g]),
                g
            );
        })({
            messages: p,
            channel: g,
            compact: C,
            hasUnreads: S,
            focusId: N,
            topPlaceholderHeight: J,
            bottomPlaceholderHeight: Y,
            canLoadMore: null == D,
            handleScrollToBottom: r.useCallback(() => H(!0), [H]),
            handleScrollFromBottom: r.useCallback(() => H(!1), [H]),
            additionalMessagePadding: 48,
        }),
        ee = r.useMemo(
            () => ({
                lockScrollPosition: () => Q.lockScrollPosition(),
                getScrollerElement: () => Q.ref.current?.getScrollerNode() ?? null,
                padding: { top: 0, bottom: 48 },
            }),
            [Q],
        ),
        et = (function (e) {
            let { scrollerRef: t, ...n } = e,
                l = (0, T.A)(() => {
                    let e = t.current;
                    return null == e
                        ? Promise.resolve()
                        : new Promise((t) => {
                              e.scrollToBottom({ callback: () => requestAnimationFrame(t) });
                          });
                }),
                i = (0, T.A)(() => {
                    let e = t.current;
                    return null == e
                        ? Promise.resolve()
                        : new Promise((t) => {
                              e.scrollToTop({ callback: () => requestAnimationFrame(t) });
                          });
                }),
                s = r.useCallback(
                    (e) => {
                        if (!n.keyboardModeEnabled) return;
                        let l = t.current?.getScrollerNode()?.ownerDocument,
                            i = l?.querySelector(e);
                        null != i &&
                            t.current?.scrollIntoViewNode({ node: i, padding: 64, callback: () => i?.focus() });
                    },
                    [n.keyboardModeEnabled, t],
                ),
                a = r.useCallback(() => {
                    n.hasMoreAfter || eE._.dispatchToLastSubscribed(es.jej.TEXTAREA_FOCUS);
                }, [n.hasMoreAfter]),
                o = (0, t5.Ay)({
                    id: t6.D,
                    preserveFocusPosition: !1,
                    setFocus: s,
                    isEnabled: n.keyboardModeEnabled && !n.isEditing,
                    scrollToStart: i,
                    scrollToEnd: l,
                    onNavigateNextAtEnd: a,
                }),
                c = r.useCallback(
                    (e) => {
                        let { atEnd: t = !1 } = e;
                        t ? o.focusLastVisibleItem() : o.focusFirstVisibleItem();
                    },
                    [o],
                );
            return ((0, t0.Vo)({ event: es.jej.FOCUS_MESSAGES, handler: c }), o);
        })({ scrollerRef: Q.ref, isEditing: null != N, keyboardModeEnabled: R, hasMoreAfter: p.hasMoreAfter }),
        {
            channelStreamMarkup: en,
            newMessagesBar: ea,
            jumpToPresentBar: eo,
            forumPostActionBar: ec,
            pinnedFirstMessage: ed,
            safetyWarningBanner: eu,
        } = (function (e) {
            let t,
                n,
                l,
                i,
                {
                    channel: s,
                    messages: o,
                    unreadCount: c,
                    showNewMessagesBar: d,
                    messageDisplayCompact: h,
                    channelStream: m,
                    uploads: g,
                    loadMore: p,
                    scrollManager: A,
                    specs: f,
                    filterAfterTimestamp: C,
                    hasTopPlaceholders: E,
                    showingQuarantineBanner: x,
                    hideSummaries: S,
                    jumpBarClassName: I,
                    isGameInvitesPost: b,
                } = e,
                T = tQ.default.getCurrentUser();
            function N() {
                return A.isInitialized() || o.ready;
            }
            let M = (0, aA.r)(s),
                R = m.some((e) => e.type === es.TZK.FORUM_POST_ACTION_BAR),
                D = (0, _.cI)(s),
                L = (0, u.bG)([tz.A], () => tz.A.shouldShowTopicsBar() && !S),
                k = (0, at.l)(s.id),
                P = (0, s8.j)(s.id, s9.Rx),
                O = (0, nm.E)(s.id),
                U = (0, ap.A)(),
                G = (function (e, t) {
                    if (e.isDM() && null != t)
                        if (t.type === nI._j.STRANGER_DANGER)
                            return (0, a.jsx)(al, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                        else if (t.type === nI._j.LIKELY_ATO)
                            return (0, a.jsx)(nM, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                        else return (0, a.jsx)(ae, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                    return null;
                })(s, k ?? P ?? O),
                w = !s.isForumPost() || R || b ? null : (0, a.jsx)(sF, { postId: s.id }),
                { firstMessage: F, loaded: H } = (0, tH.n5)(s, b),
                B =
                    b && H
                        ? (0, a.jsx)(
                              s7,
                              {
                                  compact: h,
                                  channel: s,
                                  message: F,
                                  id: null != F ? (0, t6.j)(s.id, F.id) : `deleted-${s.id}`,
                              },
                              F?.id ?? `deleted-${s.id}`,
                          )
                        : null,
                V = (0, nG.A)(s.id),
                K = (0, sh.W1)(s);
            ((t = tv.Sf.useSetting()),
                (n = (0, iY.bG)([j.Ay], () => j.Ay.useReducedMotion)),
                r.useEffect(() => {
                    function e(e) {
                        let { messageId: l, channelId: i, emoji: s, optimistic: a, reactionType: r } = e;
                        a ||
                            r !== i8.v6.BURST ||
                            !t ||
                            n ||
                            (0, aN.on)({ channelId: i, messageId: l, emoji: s, key: aM.W.EXTERNAL });
                    }
                    return (
                        v.h.subscribe("MESSAGE_REACTION_ADD", e),
                        () => {
                            v.h.unsubscribe("MESSAGE_REACTION_ADD", e);
                        }
                    );
                }, [t, n]));
            let z = null,
                W = [],
                $ = m.map((e, t) => {
                    if (e.type === es.TZK.DIVIDER) {
                        let n = null != e.unreadId;
                        return null != C
                            ? null
                            : e.isConversationChannelHeader
                              ? (0, a.jsx)(
                                    nO,
                                    { channel: s, scrollManager: A, flashKey: e.flashKey },
                                    `conversation-${e.contentKey ?? t}`,
                                )
                              : e.isSummaryDivider
                                ? (0, a.jsx)(
                                      ah,
                                      {
                                          index: t,
                                          item: e,
                                          channel: s,
                                          isBeforeGroup: null == e.content && aD(m[t + 1]),
                                      },
                                      `summary-divider-${e.contentKey ?? t}`,
                                  )
                                : (0, a.jsx)(
                                      as.A,
                                      {
                                          isUnread: n,
                                          isBeforeGroup: null == e.content && aD(m[t + 1]),
                                          id: n ? t8.q4 : void 0,
                                          itemId: null != e.content ? `divider-${e.contentKey ?? t}` : void 0,
                                          children: e.content,
                                      },
                                      `divider-${e.contentKey ?? e.unreadId ?? t}`,
                                  );
                    }
                    if (e.type === es.TZK.FORUM_POST_ACTION_BAR)
                        return (0, a.jsx)(
                            sF,
                            {
                                parentChannelId: s.parent_id,
                                postId: s.id,
                                isLastItem: t + 1 === m.length,
                                isFirstMessage: !0,
                            },
                            `forum-post-action-bar-${s.id}`,
                        );
                    if (e.type === es.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS)
                        return (0, a.jsx)(e7, { unreadId: t8.q4, messages: e, channel: s, compact: h }, e.key);
                    if (aL(e)) {
                        let t,
                            n = (0, nR.LZ)(e),
                            l = !0;
                        return (e.type === es.TZK.MESSAGE_GROUP_BLOCKED
                            ? (t = eU.t["+FcYM/"])
                            : e.type === es.TZK.MESSAGE_GROUP_IGNORED
                              ? (t = eU.t["VFWjc+"])
                              : e.type === es.TZK.MESSAGE_GROUP_SUSPENDED_USER
                                ? ((t = eU.t.rHRovo), (l = !1))
                                : (t = eU.t.xfkfTK),
                        null != n)
                            ? (0, a.jsx)(nD.Mq, { unreadId: t8.q4, messages: e, channel: s, compact: h }, e.key)
                            : (0, a.jsx)(
                                  eY.A,
                                  {
                                      unreadId: t8.q4,
                                      messages: e,
                                      channel: s,
                                      compact: h,
                                      collapsedReason: t,
                                      canUncollapse: l,
                                  },
                                  e.key,
                              );
                    }
                    if (null != C && C > e.content.timestamp.getTime()) return;
                    e.type === es.TZK.MESSAGE && null == z && (z = e);
                    let n = e.groupId === z?.groupId ? z.content.id : e.groupId,
                        l = K && e.content.isFirstMessageInForumPost(s),
                        i = e.type === es.TZK.THREAD_STARTER_MESSAGE ? eJ.VO : eJ.Ay;
                    return (0, a.jsx)(
                        i,
                        {
                            compact: h && !l,
                            channel: s,
                            message: e.content,
                            groupId: n,
                            flashKey: e.flashKey,
                            id: (0, t6.j)(s.id, e.content.id),
                            isLastItem: t >= m.length - 1,
                            renderContentOnly: V || l,
                        },
                        e.content.id,
                    );
                });
            W.push(...$);
            let q = m[m.length - 1];
            if (
                (null != T &&
                    g.forEach((e, t) => {
                        let n = 0 === t && (0, er.l)(s, q, new am.Ay({ type: es.lAJ.DEFAULT, author: T }));
                        W.push(
                            (0, a.jsx)(
                                ak,
                                { file: e, channel: s, user: T, isGroupStart: n, compact: h },
                                `upload-${e.id}`,
                            ),
                        );
                    }),
                E)
            ) {
                o.length > 0 &&
                    (o.length > 1 &&
                        o.length < 120 &&
                        (function (e) {
                            let t = 0,
                                n = 0;
                            for (let l of e)
                                l.type !== es.TZK.DIVIDER &&
                                    (aL(l)
                                        ? (t += l.content.filter((e) => e.type !== es.TZK.DIVIDER).length)
                                        : (n += 1));
                            return t > n;
                        })(m) &&
                        W.unshift(
                            (0, a.jsx)(
                                aE,
                                {
                                    loading: o.loadingMore,
                                    onClick: () => p(!1, { pauseUntilUserScroll: !0, truncate: !1 }),
                                },
                                "load-more-before",
                            ),
                        ),
                    W.unshift((0, a.jsx)("div", { style: { height: 16, flex: "0 0 auto" } }, "buffer")));
                let { useReducedMotion: e } = j.Ay;
                ((e && N()) || !e) && W.unshift((0, a.jsx)(t4, { compact: h, ...f }, "has-more"));
            }
            if (
                (E || b || W.unshift((0, a.jsx)(iB, { channel: s, showingBanner: x }, "empty-message")),
                o.hasMoreAfter && W.push((0, a.jsx)(t4, { compact: h, ...f }, "has-more-after")),
                !x && M && N() && W.push((0, a.jsx)(av, { channel: s })),
                c > 0 && d && N())
            ) {
                let e,
                    t,
                    n = tJ.Ay.getOldestUnreadTimestamp(s.id),
                    i = 0 !== n ? n : ei.default.extractTimestamp(s.id),
                    r = (0, el.ro)(new Date(), new Date(i));
                if (
                    (tJ.Ay.isEstimated(s.id)
                        ? ((e = r ? eU.t.wvtbbG : eU.t.tHqbtg), (t = eU.t.vaPWFe))
                        : ((e = r ? eU.t["BctFH/"] : eU.t["3wXb9P"]), (t = eU.t["4H8ldG"])),
                    D && (0, _.Kc)(s) && U.includes(aR.i.SUMMARIES))
                ) {
                    let n = tJ.Ay.ackMessageId(s.id),
                        r = (function (e, t) {
                            let n = tz.A.summaries(e) ?? [],
                                l = 0;
                            for (let e of n) ei.default.compare(e.endId, t) > 0 && (l += 1);
                            return l;
                        })(s.id, tJ.Ay.getOldestUnreadMessageId(s.id));
                    if (
                        ((0, nh.zV)(es.HAw.SUMMARIES_UNREAD_BAR_VIEWED, {
                            num_unread_summaries: r,
                            num_unread_messages: c,
                            last_ack_message_id: n,
                            summaries_enabled_by_user: L,
                            summaries_enabled_for_channel: (0, _.pk)(s),
                        }),
                        (0, _.pk)(s))
                    ) {
                        let n = L ? eU.intl.format(t, { count: c }) : eU.intl.format(e, { count: c, timestamp: i });
                        if (L) {
                            let e =
                                r > 0
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)(ej.E, {
                                                  variant: "body-sm/medium",
                                                  color: "currentColor",
                                                  children: eU.intl.format(t, { count: c }),
                                              }),
                                              (0, a.jsx)(s5.A, {
                                                  style: { paddingLeft: 8, paddingRight: 8 },
                                                  height: 4,
                                                  width: 4,
                                              }),
                                              (0, a.jsx)(ej.E, {
                                                  variant: "body-sm/medium",
                                                  color: "currentColor",
                                                  children: eU.intl.format(eU.t.CBftDc, { count: r }),
                                              }),
                                          ],
                                      })
                                    : (0, a.jsx)(ej.E, {
                                          variant: "body-sm/medium",
                                          color: "currentColor",
                                          children: n,
                                      });
                            l = (0, a.jsx)(ax.OZ, { scrollManager: A, content: e, channel: s });
                        } else {
                            let e = (0, a.jsx)("div", {
                                style: { display: "flex", textTransform: "none", alignItems: "center" },
                                children:
                                    r > 0
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(ej.E, {
                                                      variant: "body-sm/medium",
                                                      color: "currentColor",
                                                      children: eU.intl.format(t, { count: c }),
                                                  }),
                                                  (0, a.jsx)(s5.A, {
                                                      style: { paddingLeft: 8, paddingRight: 8 },
                                                      height: 4,
                                                      width: 4,
                                                  }),
                                                  (0, a.jsx)(ej.E, {
                                                      variant: "body-sm/medium",
                                                      color: "currentColor",
                                                      children: eU.intl.format(eU.t.CBftDc, { count: r }),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsx)(ej.E, {
                                              variant: "body-sm/medium",
                                              color: "currentColor",
                                              children: n,
                                          }),
                            });
                            l = (0, a.jsx)(ax.GN, { content: e, channelId: s.id });
                        }
                    }
                } else
                    U.includes(aR.i.NEW_MESSAGES) &&
                        (l = (0, a.jsx)(ax.GN, {
                            content: eU.intl.format(e, { count: c, timestamp: i }),
                            channelId: s.id,
                        }));
            }
            if (
                (null == l &&
                    (0, _.pk)(s) &&
                    L &&
                    U.includes(aR.i.SUMMARIES) &&
                    (l = (0, a.jsx)(ax.UK, { channel: s, scrollManager: A })),
                o.error)
            )
                i = (0, a.jsx)(ax.Ez, {
                    loading: o.loadingMore,
                    onClick: () => {
                        var e;
                        return (
                            (e = s.id),
                            void y.A.fetchMessages({
                                channelId: e,
                                limit: (0, t2.h)("renderStream.reload"),
                                truncate: !0,
                            })
                        );
                    },
                    className: I,
                });
            else if (o.hasMoreAfter && N()) {
                let { jumpReturnTargetId: e } = o;
                i =
                    o.loadingMore && o.jumpedToPresent
                        ? (0, a.jsx)(ax.Ab, { className: I })
                        : null != e
                          ? (0, a.jsx)(ax.Ab, {
                                type: ax.ks.REPLY,
                                onClick: () => {
                                    y.A.jumpToMessage({ channelId: s.id, messageId: e, flash: !0 });
                                },
                                className: I,
                            })
                          : (0, a.jsx)(ax.Ab, {
                                onClick: () => {
                                    let e;
                                    return (
                                        y.A.jumpToPresent(s.id, (0, t2.h)("renderStream.jumpToPresent")),
                                        (e = ag.Ay.getChannelId()),
                                        void (s.id === e && (0, s6.iN)(s.id))
                                    );
                                },
                                className: I,
                            });
            }
            return {
                channelStreamMarkup: W,
                newMessagesBar: l,
                jumpToPresentBar: i,
                forumPostActionBar: w,
                pinnedFirstMessage: B,
                safetyWarningBanner: G,
            };
        })({
            channel: g,
            messages: p,
            unreadCount: A,
            showNewMessagesBar: f,
            messageDisplayCompact: C,
            channelStream: E,
            uploads: x,
            loadMore: Q.loadMore,
            scrollManager: Q,
            specs: $,
            hasTopPlaceholders: X,
            filterAfterTimestamp: Z,
            showingQuarantineBanner: L,
            hideSummaries: k,
            jumpToPresent: function () {
                p.hasPresent()
                    ? Q.ref.current?.scrollToBottom({ animate: !j.Ay.useReducedMotion })
                    : y.A.jumpToPresent(g.id, V);
            },
            jumpBarClassName: P,
            isGameInvitesPost: w,
        });
    ((t = Q.ref),
        (n = r.useCallback(() => t.current?.scrollToBottom(), [t])),
        (l = r.useCallback(() => {
            (Q.handleUserScrollGesture(), t.current?.scrollPageUp({ animate: !j.Ay.useReducedMotion }));
        }, [Q, t])),
        (i = r.useCallback(() => {
            (Q.handleUserScrollGesture(), t.current?.scrollPageDown({ animate: !j.Ay.useReducedMotion }));
        }, [Q, t])),
        (0, t0.Vo)({ event: es.jej.SCROLLTO_PRESENT, handler: n }),
        (0, t0.Vo)({ event: es.jej.SCROLL_PAGE_UP, handler: l }),
        (0, t0.Vo)({ event: es.jej.SCROLL_PAGE_DOWN, handler: i }));
    let eh = (0, I.R7)(),
        { ref: em, ...eg } = (0, d.LT)(et),
        ep = r.useRef(null),
        eA = r.useMemo(() => ({ ref: ep, padding: aO }), []),
        ef = (0, T.A)((e) => {
            let t = e?.getScrollerNode() ?? null;
            ((Q.ref.current = e), (em.current = t), (ep.current = t));
        }),
        eC = (0, u.bG)([G.A], () => G.A.gradientPreset),
        ex = tv.eh.useSetting().customUserThemeSettings,
        eS = (0, tW.V)(),
        eI = (0, tB.Q)(),
        eb = null != eC || (null != ex && !eS) || null != eI,
        ey = r.useMemo(() => (O ? (F ? aP.gA : aP.ru) : aP.Zd), [O, F]),
        e_ = r.useMemo(() => (O ? (F ? aP.cz : aP.XF) : aP.U6), [O, F]);
    return (0, a.jsxs)(d.hD, {
        navigator: et,
        children: [
            ed,
            null != eu && eu,
            (0, a.jsxs)("div", {
                className: c()(aP.Og, s, `group-spacing-${o}`),
                children: [
                    null == eu && ea,
                    (0, a.jsxs)(z, {
                        channel: g,
                        scrollManager: Q,
                        children: [
                            (0, a.jsx)(aU, {
                                ref: ef,
                                customTheme: !0,
                                className: c()(m, aP.XG, eb ? e_ : void 0),
                                contentClassName: aP.gT,
                                onResize: Q.handleResize,
                                onScroll: Q.handleScroll,
                                onMouseDown: Q.handleMouseDown,
                                onMouseUp: Q.handleMouseUp,
                                onWheel: Q.handleUserScrollGesture,
                                onTouchMove: Q.handleUserScrollGesture,
                                onKeyDown: Q.handleKeyDown,
                                ...eh,
                                tabIndex: -1,
                                role: "group",
                                children: (0, a.jsxs)(b.W.Provider, {
                                    value: eA,
                                    children: [
                                        ec,
                                        (0, a.jsx)(h.U, {
                                            value: ee,
                                            children: (0, a.jsxs)("ol", {
                                                className: aP.bv,
                                                "aria-label": eU.intl.formatToPlainString(eU.t.XarRiL, {
                                                    channelName: B ?? "",
                                                }),
                                                ...eg,
                                                children: [
                                                    (0, a.jsx)("span", {
                                                        className: aP.$4,
                                                        id: "messagesNavigationDescription",
                                                        "aria-hidden": !0,
                                                        children: eU.intl.string(eU.t["Spb3s/"]),
                                                    }),
                                                    en,
                                                    (0, a.jsx)("div", {
                                                        className: c()({
                                                            [aP.lB]: !L,
                                                            [aP.Ie]: 0 === p.length && !p.loadingMore,
                                                            [aP.Fb]:
                                                                1 === p.length &&
                                                                !p.loadingMore &&
                                                                g.isForumPost() &&
                                                                p.first()?.isFirstMessageInForumPost(g),
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                            eb ? null : (0, a.jsx)("div", { className: ey }),
                            eo,
                            (0, a.jsx)(tw, { channel: g, scrollManager: Q }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let aw = r.memo(function (e) {
    let {
            channel: t,
            showingQuarantineBanner: n,
            hideSummaries: l = !1,
            forceCompact: i = !1,
            forceCozy: s = !1,
            typingGradient: o = !1,
            ...c
        } = e,
        {
            canManageMessages: d,
            permissionVersion: h,
            canChat: m,
        } = (function (e) {
            let t = e.getGuildId(),
                n = (0, u.bG)([tZ.A], () => null == t || tZ.A.canChatInGuild(t), [t]),
                { canManageMessages: l, permissionVersion: i } = (0, u.cf)(
                    [tX.A],
                    () => ({
                        canManageMessages: tX.A.can(es.xBc.MANAGE_MESSAGES, e),
                        permissionVersion: null != t ? tX.A.getGuildVersion(t) : null,
                    }),
                    [e, t],
                );
            return { canChat: n, permissionVersion: i, canManageMessages: l };
        })(t),
        {
            messageGroupSpacing: g,
            fontSize: p,
            messageDisplayCompact: A,
            renderSpoilers: f,
            keyboardModeEnabled: C,
        } = (function () {
            let e = tv.hH.useSetting(),
                t = tv.gs.useSetting(),
                {
                    messageGroupSpacing: n,
                    fontSize: l,
                    keyboardModeEnabled: i,
                } = (0, u.cf)([j.Ay], () => {
                    let { messageGroupSpacing: e, fontSize: t, keyboardModeEnabled: n } = j.Ay;
                    return { messageGroupSpacing: e, fontSize: t, keyboardModeEnabled: n };
                });
            return {
                messageGroupSpacing: n,
                messageDisplayCompact: e,
                renderSpoilers: t,
                fontSize: l,
                keyboardModeEnabled: i,
            };
        })(),
        {
            messages: E,
            channelStream: x,
            oldestUnreadMessageId: S,
            editingMessageId: I,
            isGameInvitesPost: b,
        } = (function (e) {
            var t, n;
            let l,
                i = (0, u.bG)([eC.A], () => eC.A.getMessages(e.id), [e.id]),
                s = (0, u.bG)([tJ.Ay], () => tJ.Ay.getOldestUnreadMessageId(e.id) ?? null, [e.id]),
                { enabled: a } = en.useExperiment({ location: "41de6d_1" }, { autoTrackExposure: !1 }),
                o = tQ.default.getUser(eh.default.getId())?.hasFlag(es.nhx.SPAMMER) ?? !1,
                c = (0, _.cI)(e),
                d = (0, tF.A)("use_topic_dividers_in_chat"),
                h = (0, u.yK)([tz.A], () => (c && d ? (tz.A.summaries(e.id) ?? []) : []), [c, e.id, d]),
                m = (0, u.bG)([tz.A], () => (c ? tz.A.selectedSummary(e.id) : null), [c, e.id]),
                g =
                    ((t = e.id),
                    (0, u.bG)([B.A, w.A], () => w.A.getConversation(B.A.getSelectedConversationId(t)), [t])),
                p =
                    ((n = i),
                    (l = r.useMemo(() => {
                        let e = new Set();
                        return (
                            n.forEach((t) => {
                                null != t.applicationId && null == t.application && e.add(t.applicationId);
                            }),
                            Array.from(e)
                        );
                    }, [n])),
                    (0, P.A)(l));
            !(function (e, t) {
                let [n, l] = (function (e, t) {
                    let [n, l] = r.useMemo(
                            () =>
                                (function (e, t) {
                                    if (!t.isPrivate()) return [L, D];
                                    let n = e.filter((e) => e.application?.id != null && e.activity?.party_id != null),
                                        l = n.map((e) => e.id);
                                    return [n, l];
                                })(e, t),
                            [e, t],
                        ),
                        i = (0, u.yK)(
                            [M.A],
                            () => {
                                let e = [];
                                return (
                                    n.forEach((t) => {
                                        null !=
                                            M.A.findActivity(
                                                t.author.id,
                                                (e) =>
                                                    e.application_id === t.application?.id &&
                                                    e.party?.id === t.activity?.party_id,
                                                null,
                                                !0,
                                            ) && e.push(t.id);
                                    }),
                                    e
                                );
                            },
                            [n],
                        );
                    return [
                        l,
                        r.useMemo(
                            () =>
                                (function (e, t) {
                                    if (0 === e.length) return R;
                                    let n = [];
                                    return (
                                        e.forEach((e) => {
                                            let l = e.application?.id,
                                                i = e.activity?.party_id;
                                            if (e.id in t || null == l || null == i) return;
                                            let s = e.timestamp.getTime(),
                                                a = {
                                                    userId: e.author.id,
                                                    applicationId: l,
                                                    partyId: i,
                                                    messageId: e.id,
                                                    channelId: e.channel_id,
                                                    inviteTime: s,
                                                };
                                            n.push(a);
                                        }),
                                        n
                                    );
                                })(n, i),
                            [n, i],
                        ),
                    ];
                })(e, t);
                r.useEffect(() => {
                    for (let e of l)
                        N.A.isSubscribed(e) || v.h.dispatch({ type: "PRESENCE_SUBSCRIPTIONS_ADD", subscription: e });
                }, [l]);
            })(i, e);
            let A = (0, tH.YG)(e),
                f = r.useMemo(
                    () =>
                        (function (e) {
                            let t,
                                n,
                                l,
                                {
                                    channel: i,
                                    messages: s,
                                    oldestUnreadMessageId: a,
                                    treatSpam: r,
                                    summaries: o,
                                    selectedSummary: c,
                                    selectedConversation: d,
                                    pinFirstMessage: u = !1,
                                } = e,
                                h = [],
                                m = !1,
                                g = null != a ? ei.default.extractTimestamp(a) : null,
                                p = null;
                            return (
                                !u &&
                                    i.isForumPost() &&
                                    !s.hasMoreBefore &&
                                    !s.first()?.isFirstMessageInForumPost(i) &&
                                    h.push({ type: es.TZK.FORUM_POST_ACTION_BAR }),
                                s.forEach((e) => {
                                    var A, f;
                                    let C, E, x;
                                    if (u && e.isFirstMessageInForumPost(i)) return;
                                    if (null != o && o.length > 0) {
                                        let t = ei.default.extractTimestamp(e.id);
                                        for (let e = 0; e < o.length; e++) {
                                            if (null == o[e]) continue;
                                            let n = ei.default.extractTimestamp(o[e].startId),
                                                l = ei.default.extractTimestamp(o[e].endId);
                                            if (t >= n && t <= l) {
                                                if (p === o[e].id) break;
                                                (h.push({
                                                    type: es.TZK.DIVIDER,
                                                    content: o[e].topic,
                                                    contentKey: o[e].id,
                                                }),
                                                    (p = o[e].id));
                                                break;
                                            }
                                        }
                                    }
                                    let S = (0, el.i$)(e.timestamp, "LL");
                                    S !== t &&
                                        null == p &&
                                        (h.push({ type: es.TZK.DIVIDER, content: S, contentKey: S }), (t = S));
                                    let I = h[h.length - 1],
                                        b = null,
                                        y = (0, eo.kf)(e);
                                    m = m || y;
                                    let _ = ef(i, e, y && r);
                                    (null !== _ &&
                                        ([b, I] =
                                            ((E = A = I),
                                            null == A || A.type !== _
                                                ? ((C = { type: _, content: [], key: e.id }), h.push(C))
                                                : (E = (C = A).content[C.content.length - 1]),
                                            [C, E])),
                                    a === e.id && null != g)
                                        ? (null != I && I.type === es.TZK.DIVIDER
                                              ? (I.unreadId = e.id)
                                              : null !== b
                                                ? ((f = b),
                                                  e.isFirstMessageInForumPost(i) ||
                                                      f.content.push({ type: es.TZK.DIVIDER, unreadId: e.id }),
                                                  (f.hasUnread = !0))
                                                : e.isFirstMessageInForumPost(i) ||
                                                  h.push({ type: es.TZK.DIVIDER, unreadId: e.id }),
                                          (g = null))
                                        : null != g &&
                                          ei.default.extractTimestamp(e.id) > g &&
                                          (e.isFirstMessageInForumPost(i) ||
                                              h.push({ type: es.TZK.DIVIDER, unreadId: e.id }),
                                          (g = null));
                                    let T =
                                        null !=
                                        (x = (function (e, t) {
                                            if (ep.get(t.id) === e.id) return eA(e, t.id);
                                            if (
                                                null == e.applicationId ||
                                                !(0, ed.Lt)(e.flags, es.pr7.SENT_BY_SOCIAL_LAYER_INTEGRATION) ||
                                                !t.isDM() ||
                                                e.author.id === eh.default.getId() ||
                                                null != e.activity ||
                                                (0, ed.Lt)(t.recipientFlags ?? 0, ec.o.DISMISSED_IN_GAME_MESSAGE_NUX) ||
                                                ep.has(t.id)
                                            )
                                                return null;
                                            let n = eA(e, t.id);
                                            ep.set(t.id, e.id);
                                            let l = (0, ed.lA)(
                                                t.recipientFlags ?? 0,
                                                ec.o.DISMISSED_IN_GAME_MESSAGE_NUX,
                                                !0,
                                            );
                                            return (eu.A.updatePrivateChannelRecipientFlags(t.id, l), n);
                                        })(e, i))
                                            ? { message: x, position: "before" }
                                            : null;
                                    null != T &&
                                        "before" === T.position &&
                                        h.push({ type: es.TZK.MESSAGE, content: T.message, groupId: T.message.id });
                                    let j = I?.type === es.TZK.MESSAGE ? l : I;
                                    (0, er.l)(i, j, e) && (n = e.id);
                                    let v = {
                                        type:
                                            e.type === es.lAJ.THREAD_STARTER_MESSAGE
                                                ? es.TZK.THREAD_STARTER_MESSAGE
                                                : es.TZK.MESSAGE,
                                        content: e,
                                        groupId: n,
                                    };
                                    n === e.id && (l = v);
                                    let { jumpSequenceId: N, jumpFlash: M, jumpTargetId: R } = s;
                                    (M && e.id === R && null != N && (v.flashKey = N),
                                        s.jumpTargetId === e.id && (v.jumpTarget = !0),
                                        null != c &&
                                            e.id === c.startId &&
                                            c.count > 1 &&
                                            h.push({
                                                type: es.TZK.DIVIDER,
                                                content: c.topic,
                                                contentKey: c.startId,
                                                isSummaryDivider: !0,
                                            }),
                                        null != d &&
                                            e.id === d.startMessageId &&
                                            d.messageCount > 1 &&
                                            (h.push({
                                                type: es.TZK.DIVIDER,
                                                content: d.title,
                                                contentKey: `conv-start-${d.id}`,
                                                isConversationChannelHeader: !0,
                                                flashKey: v.flashKey,
                                            }),
                                            (v.flashKey = void 0)),
                                        null !== b
                                            ? (b.content.push(v), v.jumpTarget && (b.hasJumpTarget = !0))
                                            : h.push(v),
                                        e.isFirstMessageInForumPost(i) &&
                                            h.push({ type: es.TZK.FORUM_POST_ACTION_BAR }),
                                        null != T &&
                                            "after" === T.position &&
                                            h.push({ type: es.TZK.MESSAGE, content: T.message, groupId: T.message.id }),
                                        null != c &&
                                            e.id === c.endId &&
                                            c.count > 1 &&
                                            h.push({
                                                type: es.TZK.DIVIDER,
                                                contentKey: c.endId,
                                                isSummaryDivider: !0,
                                            }));
                                }),
                                m && (0, eo.iJ)(i) && en.trackExposure({ location: "416cc9_1" }),
                                h
                            );
                        })({
                            channel: e,
                            messages: i,
                            oldestUnreadMessageId: s,
                            treatSpam: a && !o,
                            summaries: h,
                            selectedSummary: m,
                            selectedConversation: g,
                            pinFirstMessage: A,
                        }),
                    [i, e, s, a, h, m, g, p, o, A],
                );
            return {
                messages: i,
                channelStream: (0, O.qk)(f, e),
                oldestUnreadMessageId: s,
                editingMessageId: (0, u.bG)([tq.A], () => tq.A.getEditingMessage(e.id)?.id),
                isGameInvitesPost: A,
            };
        })(t),
        y = (0, t1.A)(f, d);
    return (0, a.jsx)(tK.Bs.Provider, {
        value: y,
        children: (0, a.jsx)(t7.t, {
            children: (0, a.jsx)(aG, {
                ...c,
                messageGroupSpacing: g,
                showNewMessagesBar: !0,
                channel: t,
                messageDisplayCompact: !s && (i || A),
                messages: E,
                channelStream: x,
                permissionVersion: h,
                uploads: (0, u.bG)([tY.A], () => tY.A.getFiles(t.id), [t]),
                unreadCount: (0, u.bG)([tJ.Ay], () => tJ.Ay.getUnreadCount(t.id), [t]),
                hasUnreads: null != S,
                canChat: m,
                editingMessageId: I,
                fontSize: p,
                keyboardModeEnabled: C,
                showingQuarantineBanner: n,
                hideSummaries: l,
                typingGradient: o,
                isGameInvitesPost: b,
            }),
        }),
    });
});
