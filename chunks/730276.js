let l, i;
n.d(t, { A: () => oA });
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
    I =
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
                    style: I,
                    ref: S,
                    ...y
                } = e,
                b = r.useRef(null),
                _ = r.useRef(null),
                [j, v] = r.useState(!1),
                { scrollerRef: T, getScrollerState: N } = (0, A.A)(),
                M = (0, f.A)(T);
            r.useImperativeHandle(
                S,
                () => ({
                    getScrollerNode: () => T.current,
                    isScrolling: () => null != b.current,
                    getScrollerState: N,
                    ...(0, C.A)(T, N, M),
                }),
                [T, N, M],
            );
            let R = r.useCallback(
                (e) => {
                    (null == b.current ? v(!0) : clearTimeout(b.current),
                        (b.current = setTimeout(() => {
                            ((b.current = null), v(!1));
                        }, 200)),
                        null != u && u(e));
                },
                [u],
            );
            return (
                r.useEffect(() => () => clearTimeout(b.current), []),
                (0, p.A)({ ref: T, key: "container", onUpdate: o, resizeObserver: i, listenerMap: l }),
                (0, p.A)({ ref: _, key: "content", onUpdate: o, resizeObserver: i, listenerMap: l }),
                (0, a.jsx)("div", {
                    ref: T,
                    className: c()(n, { [E.Rv]: m, [E.D8]: x, [s]: !0, [E.fs]: !0, [E.qw]: j && m }),
                    style: I,
                    dir: h,
                    onScroll: R,
                    ...y,
                    children: (0, a.jsx)(g.xp, {
                        containerRef: _,
                        children: (0, a.jsxs)("div", {
                            ref: _,
                            className: c()(d, E.Qs),
                            children: [t, j && (0, a.jsx)("div", { className: E.X3 })],
                        }),
                    }),
                })
            );
        });
var S = n(312138),
    y = n(737992),
    b = n(138399),
    _ = n(432371),
    j = n(765548),
    v = n(775602);
n(321073);
var T = n(73153),
    N = n(911411),
    M = n(290863);
let R = [],
    D = [],
    k = [];
var L = n(717117),
    P = n(429913),
    O = n(47167),
    U = n(47671),
    G = n(856896),
    w = n(727011),
    F = n(120570),
    H = n(319365);
let B = r.createContext(null);
function K(e) {
    let { channel: t, scrollManager: n, children: l } = e,
        i = r.useRef(null),
        { conversationFocus: s, setConversationFocus: o, dismissFocus: c } = (0, H.D7)(),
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
                    e === F.A.getSelectedConversationId(t.id) &&
                        (o({ conversationId: e, messageId: i }),
                        w.X.trackFocusModeImpression({ channelId: t.id, conversationId: e })));
            },
            [t.id, n, s, o, c],
        ),
        h = r.useCallback(
            (e, n) => {
                let { cacheType: l } = n;
                d(e, { jump: () => (0, G.xI)(t.id, e, { cacheType: l }) });
            },
            [t.id, d],
        ),
        m = r.useCallback(() => {
            let e = F.A.getConversation(t.id);
            null != e &&
                d(e.id, { jump: () => b.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 }) });
        }, [t.id, d]),
        g = (0, u.bG)([F.A], () => F.A.getFocusRequest());
    r.useEffect(() => {
        if (null == g) return;
        let e = F.A.getConversation(t.id);
        null != e &&
            null != F.A.consumeFocusRequest() &&
            d(e.id, {
                messageId: g.messageId,
                jump: () => b.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 }),
            });
    }, [g, t.id, d]);
    let p = r.useMemo(
        () => ({ bannerMeasurementRef: i, selectAndFocusConversation: h, refocusSelectedConversation: m }),
        [i, h, m],
    );
    return (0, a.jsx)(B.Provider, { value: p, children: l });
}
function V() {
    let e = r.useContext(B);
    if (null == e) throw Error("useConversationScroll must be used inside <ConversationScrollProvider>");
    return e;
}
var z = n(828488),
    W = n(156150),
    q = n(646514),
    $ = n(602853),
    Z = n(717421),
    J = n(516521),
    X = n(866323),
    Y = n(475743),
    Q = n(448761);
let ee = (0, n(600975).C)({
    kind: "user",
    id: "2021-12_inferno_spam_redaction",
    label: "Inferno Spam Redaction",
    defaultConfig: { enabled: !1 },
    treatments: [
        { id: 1, label: "Allow guild channel messages from spammers to be collapsed", config: { enabled: !0 } },
    ],
});
var et = n(5377),
    en = n(661191),
    el = n(652215);
let ei = /^Sent a message to .+ but has not yet linked their Discord account\.$/;
var es = n(857069),
    ea = n(694318);
n(938796);
var er = n(253506),
    eo = n(665260),
    ec = n(704844),
    ed = n(46653),
    eu = n(432005),
    eh = n(963852);
let em = new Map();
function eg(e, t) {
    let n = (0, eh.Ay)({
            channelId: t,
            type: el.lAJ.IN_GAME_MESSAGE_NUX,
            content: "",
            author: e.author,
            flags: el.pr7.EPHEMERAL,
            state: el.cmJ.SENT,
        }),
        l = (0, eu.rh)(n);
    return ((l.applicationId = e.applicationId), (l.timestamp = e.timestamp), l);
}
function ep(e, t, n) {
    if (Q.M.NON_COLLAPSIBLE.has(t.type));
    else {
        if (t.hasFlag(el.pr7.HIDDEN_SUSPENDED_USER)) return el.TZK.MESSAGE_GROUP_SUSPENDED_USER;
        if (t.blocked) return el.TZK.MESSAGE_GROUP_BLOCKED;
        if (t.ignored) return el.TZK.MESSAGE_GROUP_IGNORED;
        if (
            null != e.linkedLobby &&
            t.type === el.lAJ.DEFAULT &&
            "1384671873593512078" === t.applicationId &&
            (null == t.additionalName || "" === t.additionalName) &&
            t.author.isProvisional &&
            0 === t.attachments.length &&
            0 === t.embeds.length &&
            ei.test(t.content)
        )
            return el.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS;
        if ((0, ea.iJ)(e) && n) return el.TZK.MESSAGE_GROUP_SPAMMER;
    }
    return null;
}
var eA = n(596344),
    ef = n(203982),
    eC = n(446576),
    eE = n(26430),
    ex = n(866665),
    eI = n(939249),
    eS = n(53788),
    ey = n(265872),
    eb = n(148795),
    e_ = n(834730),
    ej = n(181041),
    ev = n(858899),
    eT = n(165862),
    eN = n(477782),
    eM = n(173936),
    eR = n(365199),
    eD = n(957565),
    ek = n(58241),
    eL = n(45607),
    eP = n(792996);
function eO(e) {
    let { conversation: t, feedbackRating: n, onThumbsUp: l, onThumbsDown: i, className: s } = e,
        o = r.useRef(null),
        c = r.useCallback(() => {
            (0, eD.C)((0, ek.zZ)(t), () => (0, ev.P0)({ text: eP.intl.string(eP.t["L/PwZf"]), variant: "success" }));
        }, [t]);
    return (0, a.jsx)(ey.Y, {
        targetElementRef: o,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, a.jsx)(eT.W, {
                "data-menu-migrated": !0,
                navId: "conversation-more-menu",
                onClose: t,
                onSelect: void 0,
                "aria-label": eP.intl.string(eP.t.DEoVWZ),
                children: (0, a.jsxs)(eN.rX, {
                    children: [
                        (0, a.jsx)(eN.Dr, {
                            id: "thumbs-up",
                            label: eP.intl.string(eL.default.sBwxOY),
                            icon: eS.ThumbsUpIcon,
                            leadingAccessory: {
                                type: "icon",
                                icon: eS.ThumbsUpIcon,
                                color: "up" === n ? q.A.colors.ICON_FEEDBACK_POSITIVE : "currentColor",
                            },
                            action: l,
                        }),
                        (0, a.jsx)(eN.Dr, {
                            id: "thumbs-down",
                            label: eP.intl.string(eL.default.tbhdqW),
                            icon: eb.ThumbsDownIcon,
                            leadingAccessory: {
                                type: "icon",
                                icon: eb.ThumbsDownIcon,
                                color: "down" === n ? q.A.colors.ICON_FEEDBACK_CRITICAL : "currentColor",
                            },
                            action: i,
                        }),
                        eD.p5 &&
                            (0, a.jsx)(eN.Dr, {
                                id: "copy-link",
                                label: eP.intl.string(eP.t.WqhZss),
                                icon: eM.LinkIcon,
                                leadingAccessory: { type: "icon", icon: eM.LinkIcon },
                                action: c,
                            }),
                    ],
                }),
            });
        },
        children: (e) =>
            (0, a.jsx)(ex.m, {
                text: eP.intl.string(eP.t["6Ic4Ev"]),
                children: (0, a.jsx)(eI.D, {
                    ...e,
                    innerRef: o,
                    "aria-label": eP.intl.string(eP.t["6Ic4Ev"]),
                    className: s,
                    children: (0, a.jsx)(eR.MoreHorizontalIcon, { color: "currentColor", size: "refresh_sm" }),
                }),
            }),
    });
}
var eU = n(534514),
    eG = n(103557),
    ew = n(789645),
    eF = n(43990),
    eH = n(128904);
let eB = [
    { value: "not_useful", label: eL.default.HcSKAh },
    { value: "off_topic", label: eL.default["1cHvxU"] },
    { value: "missing_messages", label: eL.default.ZAJcv4 },
    { value: "misleading_title", label: eL.default.omVRS3 },
    { value: "inappropriate", label: eL.default.dRzDTy },
    { value: "too_cluttered", label: eL.default.wb6DmY },
    { value: "hard_to_use", label: eL.default.NUVZB6 },
    { value: "too_old", label: eL.default.kAFQd3 },
    { value: "other", label: eL.default.OSgZpc },
];
function eK(e) {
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
            (w.X.trackThumbsDownReasonSelected({
                channelId: t.id,
                conversationId: n.id,
                isFocusMode: l,
                reasons: Array.from(s),
                otherText: m && d.length > 0 ? d : null,
            }),
                (0, ev.P0)({ text: eP.intl.string(eL.default.xrEgG0), variant: "success" }),
                i());
        }, [t.id, n.id, l, s, d, m, i]);
    return (0, a.jsxs)("div", {
        className: eH.oO,
        children: [
            (0, a.jsxs)("div", {
                className: eH.wx,
                children: [
                    (0, a.jsxs)("div", {
                        className: eH.TK,
                        children: [
                            (0, a.jsx)(eU.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                children: eP.intl.string(eL.default.C3suOL),
                            }),
                            (0, a.jsx)(e_.E, {
                                variant: "body-md/medium",
                                color: "text-subtle",
                                className: eH.VA,
                                children: eP.intl.string(eL.default["Lp/NZo"]),
                            }),
                        ],
                    }),
                    (0, a.jsx)(eI.D, {
                        className: eH.b,
                        "aria-label": eP.intl.string(eL.default.HLYa5G),
                        onClick: i,
                        children: (0, a.jsx)(ew.XSmallIcon, { size: "xs", color: q.A.colors.ICON_STRONG }),
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: eH.Ip,
                role: "group",
                "aria-label": eP.intl.string(eL.default["Lp/NZo"]),
                children: eB.map((e) => {
                    let { value: t, label: n } = e;
                    return (0, a.jsx)(
                        eI.D,
                        {
                            className: c()(eH.jw, s.has(t) && eH.gM),
                            onClick: () => g(t),
                            children: (0, a.jsx)(e_.E, {
                                variant: "body-md/normal",
                                color: "text-strong",
                                children: eP.intl.string(n),
                            }),
                        },
                        t,
                    );
                }),
            }),
            m &&
                (0, a.jsxs)("div", {
                    className: eH.Su,
                    children: [
                        (0, a.jsx)(eG.f, {
                            value: d,
                            onChange: (e) => u(e.slice(0, 200)),
                            placeholder: eP.intl.string(eL.default["qQ/xHO"]),
                            maxLength: 200,
                            rows: 3,
                        }),
                        (0, a.jsxs)("div", {
                            className: eH.rP,
                            children: [
                                (0, a.jsx)(e_.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children: eP.intl.string(eL.default.xZzxfK),
                                }),
                                (0, a.jsxs)(e_.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children: [d.length, "/", 200],
                                }),
                            ],
                        }),
                    ],
                }),
            (0, a.jsx)(eF.$, {
                text: eP.intl.string(eL.default.boNboC),
                variant: "primary",
                fullWidth: !0,
                disabled: !h,
                onClick: p,
            }),
        ],
    });
}
var eV = n(808379);
function ez(e) {
    return c()(eV.FW, { [eV.Jl]: "positive" === e, [eV.vF]: "critical" === e });
}
function eW(e) {
    let { channel: t, conversation: n, actionsShifted: l, suppressBorder: i, onFocusToggle: s } = e,
        [o, d] = r.useState(!1),
        h = r.useRef(null),
        m = (0, u.bG)([ej.A], () => ej.A.getConversationFeedbackRating(t.id, n.id), [t.id, n.id]),
        { conversationFocus: g } = (0, H.D7)(),
        p = null != g,
        A = r.useCallback(() => d(!1), []),
        f = r.useCallback(() => {
            ((0, G.oq)(t.id, n.id, "up"),
                w.X.trackThumbsClicked({ channelId: t.id, conversationId: n.id, isThumbsUp: !0, isFocusMode: p }));
        }, [t.id, n.id, p]),
        C = r.useCallback(() => {
            ((0, G.oq)(t.id, n.id, "down"),
                d(!0),
                w.X.trackThumbsClicked({ channelId: t.id, conversationId: n.id, isThumbsUp: !1, isFocusMode: p }));
        }, [t.id, n.id, p]),
        E = r.useCallback(
            () => (0, a.jsx)(eK, { channel: t, conversation: n, isFocusMode: p, onClose: A }),
            [t, n, p, A],
        ),
        x = p ? eC.MinimizeIcon : eE.MaximizeIcon,
        I = p ? eP.intl.string(eL.default.pDD8E1) : eP.intl.string(eL.default["o+pmGy"]),
        S = p ? eP.intl.string(eL.default.XaJ3qC) : eP.intl.string(eL.default.pU5Dut),
        y = (0, a.jsxs)(a.Fragment, {
            children: [
                !p &&
                    (0, a.jsx)(ex.m, {
                        text: eP.intl.string(eL.default.sBwxOY),
                        children: (0, a.jsx)(eI.D, {
                            "aria-label": eP.intl.string(eL.default.vjJjMc),
                            onClick: f,
                            className: ez("up" === m ? "positive" : void 0),
                            children: (0, a.jsx)(eS.ThumbsUpIcon, { color: "currentColor", size: "refresh_sm" }),
                        }),
                    }),
                (0, a.jsx)(ey.Y, {
                    targetElementRef: h,
                    shouldShow: o,
                    position: "bottom",
                    align: "right",
                    spacing: 8,
                    animation: ey.Y.Animation.FADE,
                    onRequestClose: A,
                    renderPopout: E,
                    children: () =>
                        (0, a.jsx)("div", {
                            ref: h,
                            children: p
                                ? (0, a.jsx)(eO, {
                                      conversation: n,
                                      feedbackRating: m,
                                      onThumbsUp: f,
                                      onThumbsDown: C,
                                      className: ez(),
                                  })
                                : (0, a.jsx)(ex.m, {
                                      text: eP.intl.string(eL.default.tbhdqW),
                                      children: (0, a.jsx)(eI.D, {
                                          "aria-label": eP.intl.string(eL.default.TGK5M0),
                                          onClick: C,
                                          className: ez("down" === m ? "critical" : void 0),
                                          children: (0, a.jsx)(eb.ThumbsDownIcon, {
                                              color: "currentColor",
                                              size: "refresh_sm",
                                          }),
                                      }),
                                  }),
                        }),
                }),
                (0, a.jsx)(ex.m, {
                    text: I,
                    children: (0, a.jsx)(eI.D, {
                        "aria-label": S,
                        onClick: s,
                        className: ez(),
                        children: (0, a.jsx)(x, { color: "currentColor", size: "refresh_sm" }),
                    }),
                }),
            ],
        });
    return (0, a.jsxs)("div", {
        className: c()(eV.zr, { [eV.e8]: i }),
        children: [
            (0, a.jsx)(e_.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                className: eV.DD,
                children: n.title,
            }),
            (0, a.jsx)("div", { className: c()(eV.o1, { [eV.jF]: l }), children: y }),
        ],
    });
}
var eq = n(599735);
function e$(e) {
    let { channel: t, conversation: n, requestDismiss: l } = e,
        i = r.useCallback(() => {
            l("return");
        }, [l]);
    return (0, a.jsx)("div", {
        className: eq.A,
        children: (0, a.jsx)(eW, { channel: t, conversation: n, onFocusToggle: i, suppressBorder: !0 }),
    });
}
var eZ = n(284009),
    eJ = n.n(eZ),
    eX = n(256331),
    eY = n(93474),
    eQ = n(384231),
    e0 = n(853145),
    e1 = n(9842),
    e2 = n(69282),
    e3 = n(976860),
    e4 = n(253932),
    e7 = n(734057),
    e5 = n(580745),
    e6 = n(521427),
    e8 = n(375901),
    e9 = n(143413),
    te = n(763754),
    tt = n(75668);
function tn(e) {
    let { children: t, className: n, flashKey: l } = e,
        [i, s] = r.useState(!1),
        [o, d] = r.useState(null),
        u = r.useRef(null),
        h = r.useRef(null);
    return (
        r.useEffect(() => {
            (s(!0),
                (u.current = window.setTimeout(() => {
                    s(!1);
                }, 2e3)));
            let e =
                null == h.current || v.Ay.useReducedMotion
                    ? null
                    : (function (e, t) {
                          let n = e.ownerDocument.defaultView ?? window,
                              l = !1,
                              i = -1,
                              s = null,
                              a = null,
                              r = 0,
                              o = null == n.IntersectionObserver,
                              c =
                                  null != n.IntersectionObserver
                                      ? new n.IntersectionObserver((e) => {
                                            o = e[e.length - 1]?.isIntersecting ?? o;
                                        })
                                      : null;
                          function d() {
                              ((l = !0), n.cancelAnimationFrame(i), c?.disconnect());
                          }
                          return (
                              c?.observe(e),
                              (i = n.requestAnimationFrame(function c(u) {
                                  if (l) return;
                                  if (((s ??= u), u - s >= 1e3)) return void d();
                                  let { top: h, left: m } = e.getBoundingClientRect(),
                                      g = null == a || h !== a.top || m !== a.left;
                                  if (((r = o && !g ? r + 1 : 0), (a = { top: h, left: m }), r >= 3)) {
                                      (d(), t());
                                      return;
                                  }
                                  i = n.requestAnimationFrame(c);
                              })),
                              d
                          );
                      })(h.current, () => d(l));
            return () => {
                (null != u.current && clearTimeout(u.current), e?.());
            };
        }, [l]),
        (0, a.jsxs)("div", {
            ref: h,
            "data-flash": i,
            className: c()(tt.jl, n),
            children: [t, (0, a.jsx)("span", { "data-pulse": o === l, className: tt.Vv, "aria-hidden": "true" }, l)],
        })
    );
}
var tl = n(491182),
    ti = n(860227),
    ts = n(537174),
    ta = n(21299),
    tr = n(516287),
    to = n(843626),
    tc = n(294454),
    td = n(857071),
    tu = n(517997),
    th = n(406704),
    tm = n(747926),
    tg = n(54570),
    tp = n(8880),
    tA = n(834942),
    tf = n(576705),
    tC = n(723702),
    tE = n(697470),
    tx = n(492841),
    tI = n(707985),
    tS = n(519222);
let ty = function (e, t, n) {
    let l = r.useRef(n);
    return (
        (l.current = n),
        r.useCallback(
            (n) => {
                if (!l.current || n.target !== n.currentTarget) return;
                let i = !n.altKey && !n.ctrlKey && !n.metaKey && !n.shiftKey,
                    s = n.altKey && !(n.ctrlKey || n.metaKey || n.shiftKey),
                    a = n.ctrlKey && !(n.altKey || n.metaKey || n.shiftKey),
                    r = n.metaKey && !(n.altKey || n.ctrlKey || n.shiftKey),
                    o = n.shiftKey && !(n.altKey || n.ctrlKey || n.metaKey),
                    c = eA.A.getMessage(t, e),
                    d = e7.A.getChannel(t);
                if (null == c || null == d) return;
                let u = ed.default.getId();
                switch (n.key.toLowerCase()) {
                    case "backspace":
                        i &&
                            (tf.A.can(el.xBc.MANAGE_MESSAGES, d) || c.canDeleteOwnMessage(u)) &&
                            (n.preventDefault(), (0, tS.RC)(d, c, n));
                        break;
                    case "c":
                        ((0, tC.cX)() ? r : a) && eD.p5 && (n.preventDefault(), (0, eD.C)(c.content));
                        break;
                    case "e":
                        i && !d.isSystemDM() && (0, tE.A)(c, u) && (n.preventDefault(), (0, tS.u_)(d, c));
                        break;
                    case "p":
                        (i || o) && (0, tx.A)(c, d) && (n.preventDefault(), (0, tS.rS)(d, c, n));
                        break;
                    case "+":
                        (i || o) &&
                            (function (e) {
                                let t = null == e.guild_id || tA.A.canChatInGuild(e.guild_id),
                                    n = e4.jW.getSetting(),
                                    { disableReactionCreates: l } = (0, tI.A)({
                                        channel: e,
                                        canChat: t,
                                        renderReactions: n,
                                        canAddNewReactions: t && tf.A.can(el.xBc.ADD_REACTIONS, e),
                                        isLurking: null != e.guild_id && td.A.isLurking(e.guild_id),
                                        isActiveChannelOrUnarchivableThread: (0, th.jr)(e),
                                    });
                                return !l && n;
                            })(d) &&
                            (n.preventDefault(),
                            ef._.dispatchKeyed(el.zOV.TOGGLE_REACTION_POPOUT, c.id, { emojiPicker: !0 }));
                        break;
                    case "r":
                        (i || o) && (0, tu.r)(d, c) && (n.preventDefault(), (0, tS.$b)(d, c, n));
                        break;
                    case "f":
                        (i || o) &&
                            (0, to.p)(c) &&
                            (n.preventDefault(), (0, tc.fO)({ message: c, source: "keyboard-shortcut" }));
                        break;
                    case "s":
                        i &&
                            "" !== c.content &&
                            (n.preventDefault(),
                            n.stopPropagation(),
                            tp.A.isSpeakingMessage(t, e) ? (0, tg.pr)() : (0, tg.kP)(d, c));
                        break;
                    case "t":
                        if (i && (0, th.D1)(d, c)) (n.preventDefault(), (0, tm.Tv)(d, c, "Message Shortcut"));
                        else if (c.hasFlag(el.pr7.HAS_THREAD)) {
                            let e = e7.A.getChannel(en.default.castMessageIdAsChannelId(c.id));
                            null != e && (i || o) && (n.preventDefault(), (0, tm.JA)(e, o));
                        }
                        break;
                    case "enter":
                        s && (n.preventDefault(), (0, tS.cl)(d, c));
                        break;
                    case "escape":
                        e5.A.isEditing(d.id, c.id) ? b.A.endEditMessage(d.id) : ef._.dispatch(el.jej.TEXTAREA_FOCUS);
                }
            },
            [e, t],
        )
    );
};
var tb = n(754459),
    t_ = n(538355),
    tj = n(824556),
    tv = n(699352),
    tT = n(469759),
    tN = n(649852),
    tM = n.n(tN),
    tR = n(311283),
    tD = n(473935),
    tk = n(290136),
    tL = n(666492),
    tP = n(606096),
    tO = n(997146),
    tU = n(366605),
    tG = n(163328),
    tw = n(110384),
    tF = n(22231),
    tH = n(563119),
    tB = n(581925),
    tK = n(778492),
    tV = n(241326),
    tz = n(417270),
    tW = n(565645),
    tq = n(812930),
    t$ = n(822123),
    tZ = n(7584),
    tJ = n(635222),
    tX = n(969043),
    tY = n(427209),
    tQ = n(964363),
    t0 = n(973196),
    t1 = n(649963),
    t2 = n(815807),
    t3 = n(429433),
    t4 = n(738125),
    t7 = n(85109),
    t5 = n(71393),
    t6 = n(129230),
    t8 = n(690521),
    t9 = n(403362),
    ne = n(628691),
    nt = n(194085),
    nn = n(81612),
    nl = n(607399),
    ni = n(460905);
function ns(e) {
    let { channel: t, message: n, togglePopout: l, renderEmojiPicker: i, shouldShow: s } = e,
        o = r.useRef(null);
    return (0, a.jsx)(ey.Y, {
        targetElementRef: o,
        animation: ey.Y.Animation.FADE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return i(t, n, l, !1);
        },
        shouldShow: s,
        onRequestClose: l,
        position: nl.Fr ? "top" : "left",
        align: nl.Fr ? "center" : "top",
        clickTrap: !0,
        children: () =>
            (0, a.jsx)(
                nt.qv,
                { ref: o, label: eP.intl.string(eP.t.lfIHs4), icon: ni.ReactionIcon, onClick: l },
                "add-reaction",
            ),
    });
}
var na = n(340579),
    nr = n(307731),
    no = n(338373);
let nc = [tZ.Ay.getByName("100"), tZ.Ay.getByName("laughing"), tZ.Ay.getByName("sparkling_heart")].filter(t9.Vq);
function nd(e) {
    e.stopPropagation();
}
function nu(e) {
    let { message: t, channel: n, canReport: l, onClose: i, updatePosition: s } = e;
    return (0, na.c)({
        message: t,
        channel: n,
        textSelection: "",
        favoriteableType: null,
        favoriteableId: null,
        favoriteableName: null,
        itemHref: void 0,
        itemSrc: void 0,
        itemSafeSrc: void 0,
        itemTextContent: void 0,
        canReport: l,
        onHeightUpdate: s,
        onClose: i,
        navId: "message-actions",
        ariaLabel: eP.intl.string(eP.t.Lv7LxN),
    });
}
let nh = r.memo(function (e) {
    let { channel: t, message: n } = e,
        l = (0, t$.QZ)(t.guild_id).filter(
            (e) =>
                !t8.Ay.isEmojiFilteredOrLocked({
                    emoji: e,
                    channel: t,
                    intention: nr.EmojiIntention.REACTION,
                    guildId: t.guild_id,
                }),
        ),
        i = (l.length >= 3 ? l : [...(0, tJ.A)(l.concat(nc)).values()]).slice(0, 3),
        s = n.reactions.filter((e) => e.me);
    return (0, a.jsx)(a.Fragment, {
        children: i.map((e) => {
            let l = s.find((t) => (0, t2.i6)(t.emoji, (0, t2.jq)(e))),
                i = null != l ? eP.intl.string(eP.t.wunKKA) : eP.intl.string(eP.t.XVx5BN),
                r = null == e.id ? e.uniqueName : e.name,
                o =
                    null != l
                        ? eP.intl.formatToPlainString(eP.t.vjeruO, { emojiName: r })
                        : eP.intl.formatToPlainString(eP.t.L1JQwE, { emojiName: r });
            return (0, a.jsx)(
                nt.qv,
                {
                    tooltipText: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(e_.E, {
                                variant: "body-sm/medium",
                                color: "text-strong",
                                className: no.zM,
                                children: `:${e.name}:`,
                            }),
                            (0, a.jsx)(e_.E, {
                                variant: "body-xs/normal",
                                color: "text-default",
                                className: no.zM,
                                children: i,
                            }),
                        ],
                    }),
                    label: o,
                    onClick: function () {
                        return np({
                            type: null != l ? "remove" : "add",
                            emoji: e,
                            channel: t,
                            message: n,
                            location: t1.qN.MESSAGE_HOVER_BAR,
                        });
                    },
                    children: (0, a.jsx)(tW.A, {
                        emojiId: e.id,
                        emojiName: null == e.id ? e.surrogates : e.name,
                        animated: e.animated,
                        size: "reaction",
                        alt: "",
                        className: no.Zg,
                        canSelect: !1,
                    }),
                },
                `${e.id ?? 0}:${e.name}`,
            );
        }),
    });
});
function nm(e) {
    let {
            channel: t,
            message: n,
            canCopy: l,
            canPin: i,
            canDelete: s,
            canReport: o,
            canEdit: c,
            canPublish: d,
            canReact: h,
            canConfigureJoin: m,
            canReply: g,
            canStartThread: p,
            canViewThread: A,
            canForward: f,
            canManageOfficialMessages: C,
            isGuildOfficial: E,
            isExpanded: x,
            showMoreUtilities: I,
            showEmojiPicker: S,
            isMessageBookmark: y,
            isMessageReminder: _,
            setPopout: j,
            hasDeveloperMode: T,
            isFocused: N,
        } = (function (e) {
            let {
                    channel: t,
                    message: n,
                    showEmojiPicker: l,
                    showEmojiBurstPicker: i,
                    showMoreUtilities: s,
                    messageWindow: a,
                    setPopout: r,
                    isFocused: o,
                } = e,
                { author: c } = n,
                d = (0, u.bG)([t5.A], () => t5.A.getGuild(t.guild_id), [t.guild_id]),
                h = (0, u.bG)([ed.default], () => ed.default.getId()),
                m = (0, th.Id)(t),
                g = (0, th.s5)(t),
                { firstMessage: p } = (0, u.bG)([tX.A], () => tX.A.getMessage(t.id), [t.id]),
                A = e4.jW.useSetting(),
                f = e4.Q_.useSetting(),
                C = (0, u.bG)([tA.A], () => null == t.guild_id || tA.A.canChatInGuild(t.guild_id), [t]),
                {
                    canManageMessages: E,
                    canAddNewReactions: x,
                    canSendMessages: I,
                } = (0, u.cf)(
                    [tf.A],
                    () => ({
                        canAddNewReactions: C && tf.A.can(el.xBc.ADD_REACTIONS, t),
                        canManageMessages: tf.A.can(el.xBc.MANAGE_MESSAGES, t),
                        canSendMessages: tf.A.can(el.xBc.SEND_MESSAGES, t),
                    }),
                    [t, C],
                ),
                S = (0, t0.A)(),
                y = (0, tu.u)(t, n) && !S,
                b = (0, th.n)(t, n),
                _ = (0, th.R)(n),
                j = (0, u.bG)([td.A], () => null != t.guild_id && td.A.isLurking(t.guild_id), [t]),
                T = c.id === h,
                N = (E || n.canDeleteOwnMessage(h)) && m && !el.MRS.UNDELETABLE.has(n.type);
            (n.type === el.lAJ.AUTO_MODERATION_ACTION && (N = N && E),
                t.isModeratorReportChannel() && (N = N && n.id !== p?.id && !(0, e9.A)(n)));
            let M = (0, ne.ul)(n),
                R = (0, tx.A)(n, t),
                D = !t.isSystemDM() && (0, tE.A)(n, h) && m && !g,
                { disableReactionCreates: k } = (0, tI.A)({
                    channel: t,
                    canChat: C,
                    renderReactions: A,
                    canAddNewReactions: x,
                    isLurking: j,
                    isActiveChannelOrUnarchivableThread: m,
                }),
                L =
                    t.type === el.rbe.GUILD_ANNOUNCEMENT &&
                    null != d &&
                    d.features.has(el.GuildFeatures.NEWS) &&
                    I &&
                    (T || E) &&
                    (0, tq.A)(n),
                P = t.getGuildId(),
                O =
                    null != P &&
                    n.type === el.lAJ.USER_JOIN &&
                    tf.A.canWithPartialContext(el.xBc.MANAGE_GUILD, { guildId: P }),
                U = (0, to.m)(n),
                G = (0, e6.kn)(n, t, "MessageHoverBar"),
                w = n.hasFlag(el.pr7.IS_GUILD_OFFICIAL),
                { isMessageBookmark: F, isMessageReminder: H } = (0, u.cf)([t7.A], () => ({
                    isMessageBookmark: t7.A.isMessageBookmarked(t.id, n.id),
                    isMessageReminder: t7.A.isMessageReminder(t.id, n.id),
                })),
                B = (0, tR.A)(a),
                K = (0, u.bG)([v.Ay], () => v.Ay.keyboardModeEnabled);
            return {
                channel: t,
                message: n,
                canPin: R,
                canEdit: D,
                canDelete: N,
                canReport: M,
                canReply: y,
                canStartThread: b,
                canViewThread: _,
                canForward: U,
                canManageOfficialMessages: G,
                isGuildOfficial: w,
                canCopy: eD.p5,
                hasDeveloperMode: f,
                canReact: !k && A,
                canPublish: L,
                canConfigureJoin: O,
                isExpanded: B && !K && !l && !i && !s,
                showEmojiPicker: l,
                showEmojiBurstPicker: i,
                showMoreUtilities: s,
                isMessageBookmark: F,
                isMessageReminder: H,
                setPopout: r,
                isFocused: o,
            };
        })(e),
        M = r.useRef(null),
        R = r.useCallback(() => {
            (I ||
                t6.default.track(el.HAw.MESSAGE_POPOUT_MENU_OPENED_DESKTOP, {
                    message_id: n.id,
                    channel: n.channel_id,
                    location: "expanding_buttons",
                }),
                j({ moreUtilities: !I }));
        }, [I, j, n]),
        D = r.useCallback(() => {
            j({ emojiPicker: !S });
        }, [S, j]),
        k = (0, th.Id)(t),
        L = n.hasFlag(el.pr7.CROSSPOSTED);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            x
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          l && T
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t.zBoHlf),
                                        icon: tD.IdIcon,
                                        onClick: (e) => (0, tS.DT)(t, n, e),
                                    },
                                    "copy-id",
                                )
                              : null,
                          l
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t.WqhZss),
                                        icon: eM.LinkIcon,
                                        onClick: () => (0, tS.S)(t, n),
                                    },
                                    "copy-link",
                                )
                              : null,
                          m
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t.NpHUi1),
                                        icon: tk.CircleQuestionIcon,
                                        onClick: () => (0, tS.vc)(t),
                                    },
                                    "configure",
                                )
                              : null,
                          k
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t.RpE9k7),
                                        icon: tL.ChatMarkUnreadIcon,
                                        onClick: () => (0, tS.cl)(t, n),
                                    },
                                    "mark-unread",
                                )
                              : null,
                          _
                              ? null
                              : (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: y ? eP.intl.string(eP.t.LHUP9D) : eP.intl.string(eP.t["9p3D9p"]),
                                        icon: y ? tP.BookmarkIcon : tO.BookmarkOutlineIcon,
                                        onClick: () => {
                                            var e;
                                            return y
                                                ? void (0, nn.x)({ channelId: t.id, messageId: n.id, displayToast: !0 })
                                                : ((e = t4.r.MESSAGE_TOOLBAR),
                                                  void (0, nn.Y)({
                                                      channelId: t.id,
                                                      messageId: n.id,
                                                      displayToast: !0,
                                                      source: e,
                                                  }));
                                        },
                                    },
                                    "bookmark",
                                ),
                          i
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: n.pinned ? eP.intl.string(eP.t["Bse+F/"]) : eP.intl.string(eP.t.CvQ18w),
                                        icon: tU.PinIcon,
                                        onClick: (e) => (0, tS.rS)(t, n, e),
                                    },
                                    "pin",
                                )
                              : null,
                          p && f
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t.rBIGBL),
                                        icon: tG.ThreadIcon,
                                        onClick: () => (0, tS.Nw)(t, n),
                                    },
                                    "thread",
                                )
                              : null,
                          g && c
                              ? (0, a.jsx)(
                                    nt.qv,
                                    {
                                        label: eP.intl.string(eP.t["5IEsGx"]),
                                        icon: tw.ArrowAngleLeftUpIcon,
                                        onClick: (e) => (0, tS.$b)(t, n, e),
                                    },
                                    "reply-self",
                                )
                              : null,
                      ],
                  })
                : null,
            h
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          x
                              ? null
                              : (0, a.jsxs)(a.Fragment, {
                                    children: [(0, a.jsx)(nh, { channel: t, message: n }), (0, a.jsx)(nt.$$, {})],
                                }),
                          (0, a.jsx)(ns, {
                              togglePopout: D,
                              renderEmojiPicker: nA,
                              shouldShow: S,
                              isFocused: N,
                              channel: t,
                              message: n,
                          }),
                      ],
                  })
                : null,
            g && !c
                ? (0, a.jsx)(
                      nt.qv,
                      {
                          label: eP.intl.string(eP.t["5IEsGx"]),
                          icon: tw.ArrowAngleLeftUpIcon,
                          onClick: (e) => (0, tS.$b)(t, n, e),
                      },
                      "reply-other",
                  )
                : null,
            c
                ? (0, a.jsx)(
                      nt.qv,
                      { label: eP.intl.string(eP.t.bt75uw), icon: tF.PencilIcon, onClick: () => (0, tS.u_)(t, n) },
                      "edit",
                  )
                : null,
            f
                ? (0, a.jsx)(
                      nt.qv,
                      { label: eP.intl.string(eP.t.I3ltXO), icon: tY.A, onClick: () => (0, tS.Z4)(t, n) },
                      "forward",
                  )
                : null,
            p && !f
                ? (0, a.jsx)(
                      nt.qv,
                      { label: eP.intl.string(eP.t.rBIGBL), icon: tG.ThreadIcon, onClick: () => (0, tS.Nw)(t, n) },
                      "thread",
                  )
                : null,
            !p && A
                ? (0, a.jsx)(
                      nt.qv,
                      { label: eP.intl.string(eP.t["39d0Wj"]), icon: tG.ThreadIcon, onClick: () => (0, tS.mF)(t, n) },
                      "view-thread",
                  )
                : null,
            C
                ? (0, a.jsx)(
                      nt.qv,
                      {
                          label: E ? eP.intl.string(eP.t["2km5Gf"]) : eP.intl.string(eP.t["lE/PG3"]),
                          icon: E ? tH.StampXIcon : tB.StampIcon,
                          onClick: () => b.A.patchMessageGuildOfficial(t.id, n.id, !E),
                      },
                      "guild-official",
                  )
                : null,
            d
                ? (0, a.jsx)(
                      nt.qv,
                      {
                          label: L ? eP.intl.string(eP.t["1kWJAr"]) : eP.intl.string(eP.t.MFGE51),
                          icon: tK.AnnouncementsIcon,
                          onClick: () => (0, tS.Le)(t, n),
                          disabled: L,
                      },
                      "publish",
                  )
                : null,
            s && x
                ? (0, a.jsx)(
                      nt.qv,
                      {
                          label: eP.intl.string(eP.t.oyYWHE),
                          icon: tV.TrashIcon,
                          onClick: (e) => (0, tS.RC)(t, n, e),
                          dangerous: !0,
                          separator: !x,
                      },
                      "delete",
                  )
                : null,
            x && s
                ? null
                : (0, a.jsx)(ey.Y, {
                      targetElementRef: M,
                      renderPopout: (e) => {
                          let { updatePosition: l, closePopout: i } = e;
                          return (0, a.jsx)(nu, {
                              channel: t,
                              message: n,
                              canReport: o,
                              onClose: i,
                              updatePosition: l,
                          });
                      },
                      shouldShow: I,
                      onRequestClose: R,
                      position: "left",
                      align: "top",
                      animation: ey.Y.Animation.NONE,
                      children: (e, t) => {
                          let { onClick: n, ...l } = e,
                              { isShown: i } = t;
                          return (0, a.jsx)(
                              nt.qv,
                              {
                                  ref: M,
                                  label: eP.intl.string(eP.t["UKOtz+"]),
                                  icon: eR.MoreHorizontalIcon,
                                  selected: i,
                                  onClick: R,
                                  ...l,
                              },
                              "more",
                          );
                      },
                  }),
        ],
    });
}
function ng(e) {
    let { channel: t, message: n } = e,
        l = (0, u.bG)([eY.A], () => null != eY.A.getMessage(n.id), [n.id]),
        i = null == n.interaction || (null != n.interactionData && (0, tQ.Bl)(n.interactionData));
    return (0, a.jsxs)(a.Fragment, {
        children: [
            !l &&
                i &&
                (0, a.jsx)(
                    nt.qv,
                    { label: eP.intl.string(eP.t["5911Lb"]), icon: tz.RetryIcon, onClick: () => (0, tS.Io)(t, n) },
                    "retry",
                ),
            (0, a.jsx)(
                nt.qv,
                { label: eP.intl.string(eP.t.oyYWHE), icon: tV.TrashIcon, onClick: (e) => (0, tS.RC)(t, n, e) },
                "delete-usent",
            ),
        ],
    });
}
function np(e) {
    let { type: t, emoji: n, channel: l, message: i, location: s, isBurst: a = !1 } = e;
    if (null == n) return;
    let r = (0, t2.jq)(n);
    "add" === t
        ? (0, t1.BB)(l.id, i.id, r, s, { burst: a })
        : (0, t1.et)({ channelId: l.id, messageId: i.id, emoji: r, location: s, options: { burst: a } });
}
function nA(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        i = {
            openPopoutType: "message_reaction_emoji_picker",
            ...(l && {
                openPopoutType: "message_super_reaction_emoji_picker",
                page: null != e.getGuildId() ? el.liQ.GUILD_CHANNEL : el.liQ.DM_CHANNEL,
                section: (0, t2.sn)(e),
                object: el.ZSU.EMOJI_REACTION_PICKER_POPOUT,
            }),
        };
    return (0, a.jsx)(t3.C, {
        channel: e,
        closePopout: n,
        onSelectEmoji: (l) => {
            let { emoji: i, willClose: s, isBurst: a } = l;
            (np({ type: "add", emoji: i, channel: e, message: t, location: t1.qN.MESSAGE_REACTION_PICKER, isBurst: a }),
                s && (a ? tM()(n, 150)() : n()));
        },
        analyticsOverride: i,
        messageId: t.id,
    });
}
let nf = r.memo(function (e) {
    let { channel: t, message: n, isHeader: l, isReply: i } = e,
        s = (0, u.bG)([e5.A], () => e5.A.isEditing(t.id, n.id), [t.id, n.id]),
        r = (function (e) {
            let { channel: t, message: n } = e;
            return n.state === el.cmJ.SEND_FAILED ? (0, a.jsx)(ng, { channel: t, message: n }) : null;
        })(e),
        o = (function (e) {
            let { message: t } = e;
            return t.state !== el.cmJ.SEND_FAILED ? (0, a.jsx)(nm, { ...e }) : null;
        })(e);
    return s || (null == r && null == o)
        ? null
        : (0, a.jsx)("div", {
              className: c()(e.className, { [no.kL]: !0, [no.gN]: l, [no.nK]: i }),
              onClick: nd,
              onContextMenu: nd,
              role: "group",
              "aria-label": eP.intl.string(eP.t.Lv7LxN),
              children: (0, a.jsxs)(nt.Ay, { className: e.innerClassName, children: [r, o] }),
          });
});
var nC = n(13673),
    nE = n(549587),
    nx = n(776579),
    nI = n(54391);
let nS = r.memo(function (e) {
        let {
                message: t,
                channel: n,
                compact: l = !1,
                groupId: i,
                isGroupStart: s,
                usernameProfile: o,
                avatarProfile: c,
                setPopout: d,
                author: u,
                repliedMessage: h,
                roleIcon: m,
            } = e,
            g = (0, ta.r4)(t.author.id, n.id),
            p = (0, ta.m)(t, n, o, d),
            A = (0, ta.Jo)(c, d),
            f = r.useCallback(() => {
                d({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 });
            }, [d]);
        return (0, a.jsx)(nE.Ay, {
            guildId: n.guild_id,
            message: t,
            channel: n,
            repliedMessage: h,
            author: u,
            compact: l,
            subscribeToGroupId: i,
            showTimestampOnHover: !s && l && t.type !== el.lAJ.REPLY,
            renderPopout: nI.A,
            showAvatarPopout: c,
            showUsernamePopout: o,
            onClickAvatar: A,
            onClickUsername: p,
            onContextMenu: g,
            onPopoutRequestClose: f,
            roleIcon: m,
        });
    }),
    ny = r.memo(nx.A);
function nb(e) {
    let {
            messageProps: t,
            setPopout: n,
            messagePopouts: l,
            replyReference: i,
            author: s,
            repliedMessage: r,
            roleIcon: o,
        } = e,
        { message: c, compact: d, channel: u, groupId: h } = t,
        { usernameProfile: m, avatarProfile: g } = l;
    if ((0, e9.A)(c)) return null;
    let p = c.id === h;
    return p || d || null != i
        ? (0, a.jsx)(nS, {
              message: c,
              channel: u,
              compact: d,
              subscribeToGroupId: h,
              isGroupStart: p,
              groupId: h,
              setPopout: n,
              usernameProfile: m,
              avatarProfile: g,
              author: s,
              repliedMessage: r,
              roleIcon: o,
          })
        : (0, a.jsx)(ny, {
              compact: !0,
              timestamp: c.timestamp,
              isInline: !1,
              id: (0, ti.xl)(c),
              isVisibleOnlyOnHover: !0,
              cozyAlt: !0,
          });
}
var n_ = n(91624),
    nj = n(127258),
    nv = n(168186),
    nT = n(994500),
    nN = n(267508),
    nM = n(826059),
    nR = n(387408),
    nD = n(942075),
    nk = n(747407),
    nL = n(808829),
    nP = n(552691),
    nO = n(779014),
    nU = n(448368),
    nG = n(448767),
    nw = n(354777);
function nF(e) {
    let { message: t, options: n } = e;
    return (0, t_.A)(t, n).content;
}
let nH = r.memo(function (e) {
    let {
            baseMessage: t,
            referencedMessage: n,
            channel: l,
            compact: i = !1,
            referencedUsernameProfile: s,
            referencedAvatarProfile: o,
            setPopout: c,
            isReplySpineClickable: d,
            showReplySpine: h,
        } = e,
        m = n.state === e1.a.LOADED ? n.message : void 0,
        g = (0, te.X4)(m),
        p = (0, te.d8)(m?.actor, l).nick,
        A = (0, eQ.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        f = r.useMemo(() => {
            if (null == m) return null;
            let e = (0, nR.A)(m);
            if (e.type === el.lAJ.USER_JOIN)
                return e.author.bot
                    ? nO.A.getSystemMessageAppAdded(null != g ? g.nick : e.author.username, null != e.actor ? p : null)
                    : (0, nM.$)(
                          eP.intl.formatToParts(nO.A.getSystemMessageUserJoin(e.id), {
                              username: null != g ? g.nick : e.author.username,
                              usernameHook: (e) => e,
                          }),
                      );
            if (e.type === el.lAJ.ROLE_SUBSCRIPTION_PURCHASE)
                return (0, nM.$)(
                    (0, nD.WC)({
                        username: null != g ? g.nick : e.author.username,
                        guildId: l?.guild_id,
                        roleSubscriptionData: e.roleSubscriptionData,
                    }),
                );
            if (e.type === el.lAJ.GUILD_APPLICATION_PREMIUM_SUBSCRIPTION)
                return (0, nM.$)((0, nL.P)({ application: e?.application, username: g?.nick }));
            if (e.type === el.lAJ.PRIVATE_CHANNEL_INTEGRATION_ADDED)
                return (0, nM.$)((0, nP.g6)({ application: e?.application, username: g?.nick }));
            if (e.type === el.lAJ.PRIVATE_CHANNEL_INTEGRATION_REMOVED)
                return (0, nM.$)((0, nP.uk)({ application: e?.application, username: g?.nick }));
            else if (e.type === el.lAJ.GUILD_SPACE_MESSAGE) return (0, nk.X)(e, l);
            if (
                null != e.content &&
                "" !== e.content &&
                !(function (e) {
                    if (!(0, nG.k5)(e.embeds)) return !1;
                    let { content: t } = (0, nw.b6)(e, { formatInline: !0, allowLinks: !0 });
                    return Array.isArray(t) && 0 === t.length;
                })(e)
            ) {
                let t = e.isFirstMessageInForumPost(l)
                    ? { formatInline: !0, noStyleAndInteraction: !0, allowLinks: !0, allowHeading: !0, allowList: !0 }
                    : { formatInline: !0, allowLinks: !0, allowHeading: A, allowList: A };
                return (0, a.jsx)(nF, { message: e, options: t });
            }
            return null;
        }, [m, g, p, l, A]),
        { isReplyAuthorBlocked: C, isReplyAuthorIgnored: E } = (0, u.cf)(
            [nT.A],
            () => ({
                isReplyAuthorBlocked: null != m && nT.A.isBlockedForMessage(m),
                isReplyAuthorIgnored: null != m && nT.A.isIgnoredForMessage(m),
            }),
            [m],
        ),
        x = (0, ta.r4)(m?.author.id, l.id),
        I = (0, ta.Ck)(t, n, l),
        S = (0, ta.H9)(m, l, s, c),
        y = (0, ta.Ge)(o, c),
        b = r.useCallback(() => {
            c({ referencedUsernameProfile: !1, referencedAvatarProfile: !1 });
        }, [c]),
        _ = (0, te.X4)(t);
    return (0, a.jsx)(nU.A, {
        repliedAuthor: g,
        baseMessage: t,
        channel: l,
        baseAuthor: _,
        referencedMessage: n,
        content: f,
        compact: i,
        isReplyAuthorBlocked: C,
        isReplyAuthorIgnored: E,
        showAvatarPopout: o,
        showUsernamePopout: s,
        renderPopout: nI.A,
        onClickAvatar: y,
        onClickUsername: S,
        onClickReply: I,
        onContextMenu: x,
        onPopoutRequestClose: b,
        isReplySpineClickable: d,
        showReplySpine: h,
    });
});
function nB(e) {
    let {
        message: t,
        channel: n,
        compact: l,
        setPopout: i,
        referencedUsernameProfile: s,
        referencedAvatarProfile: r,
        replyReference: o,
        replyMessage: c,
        isReplySpineClickable: d,
        showReplySpine: u = !0,
    } = e;
    return (
        null != o &&
        (0, a.jsx)(nH, {
            baseMessage: t,
            replyReference: o,
            referencedMessage: c,
            channel: n,
            compact: l,
            setPopout: i,
            referencedUsernameProfile: s,
            referencedAvatarProfile: r,
            isReplySpineClickable: d,
            showReplySpine: u,
        })
    );
}
let nK = r.memo(function (e) {
    let {
            message: t,
            channel: n,
            compact: l = !1,
            interactionUsernameProfile: i,
            interactionAvatarProfile: s,
            interactionData: o,
            referencedUsernameProfile: c,
            referencedAvatarProfile: d,
            setPopout: h,
        } = e,
        { isInteractionUserBlocked: m, isInteractionUserIgnored: g } = (0, u.cf)(
            [nT.A],
            () => ({
                isInteractionUserBlocked: nT.A.isBlockedForMessage(t),
                isInteractionUserIgnored: nT.A.isIgnoredForMessage(t),
            }),
            [t],
        ),
        p = (0, u.bG)([e1.A], () => e1.A.getMessageByReference(t?.messageReference)),
        A = (0, ta.r4)(t.interaction?.user.id, n.id),
        f = (0, ta.T0)(t.interaction, n, i, h),
        C = (0, ta.Yq)(s, h),
        E = (0, nv.Am)(t),
        x = E?.type === nj.G.APPLICATION_COMMAND ? E.target_user?.id : void 0,
        I = (0, ta.r4)(x, n.id),
        S = (0, ta.I)(x, n, c, h),
        y = (0, ta.Ge)(d, h),
        b = (0, ta.U_)(o, h),
        _ = r.useCallback(() => {
            h({
                interactionUsernameProfile: !1,
                interactionAvatarProfile: !1,
                interactionData: !1,
                referencedUsernameProfile: !1,
                referencedAvatarProfile: !1,
            });
        }, [h]),
        j = r.useCallback(
            () =>
                nB({
                    message: t,
                    channel: n,
                    compact: l,
                    setPopout: h,
                    referencedAvatarProfile: d,
                    referencedUsernameProfile: c,
                    replyReference: t.messageReference,
                    replyMessage: p,
                    isReplySpineClickable: !1,
                    showReplySpine: !1,
                }),
            [n, l, t, d, p, c, h],
        );
    return (0, a.jsx)(nN.A, {
        message: t,
        channel: n,
        compact: l,
        isInteractionUserBlocked: m,
        isInteractionUserIgnored: g,
        showAvatarPopout: s,
        showUsernamePopout: i,
        showDataPopout: o,
        showTargetAvatarPopout: d,
        showTargetUsernamePopout: c,
        onClickAvatar: C,
        onClickUsername: f,
        onClickCommand: b,
        onUserContextMenu: A,
        onClickTargetAvatar: y,
        onClickTargetUsername: S,
        onTargetUserContextMenu: I,
        onPopoutRequestClose: _,
        renderTargetMessage: j,
    });
});
var nV = n(842787),
    nz = n(381941);
function nW(e) {
    let {
        id: t,
        message: n,
        message: { messageReference: l },
        compact: i = !1,
        className: s,
    } = e;
    eJ()(n.type === el.lAJ.THREAD_STARTER_MESSAGE, "Message must be a thread starter message");
    let { ...r } = (0, d.rm)(e.id ?? ""),
        o = (0, u.bG)([e1.A], () => e1.A.getMessageByReference(l)),
        { popouts: h, setPopout: m } = (0, tb.A)(n.id, nz.Fd),
        g = (0, te.Ay)(n),
        p = (0, ti.fF)(n),
        A = (0, ti.ZD)(n);
    if (null != o)
        switch (o.state) {
            case e1.a.LOADED:
                return (0, a.jsx)(nq, {
                    ...e,
                    viewingChannelId: n.channel_id,
                    message: o.message,
                    groupId: o.message.id,
                });
            case e1.a.NOT_LOADED:
            case e1.a.DELETED:
        }
    return (0, a.jsx)(tl.A, {
        ...r,
        id: t,
        compact: i,
        className: c()(s, { [nC.iU]: !0, [nC.HJ]: !i, [nC.H4]: !0, [nC._A]: !0 }),
        childrenHeader: nb({ messageProps: e, setPopout: m, messagePopouts: h, replyReference: l, author: g }),
        childrenSystemMessage: (0, nV.A)(e),
        childrenMessageContent: null,
        "aria-labelledby": p,
        "aria-describedby": A,
        hasThread: !1,
        author: g,
    });
}
function nq(e) {
    let {
            id: t,
            message: n,
            message: { id: l, channel_id: i },
            channel: { guild_id: s },
            compact: o = !1,
            className: h,
            groupId: m,
            viewingChannelId: g,
        } = e,
        p = n.type === el.lAJ.REPLY ? n.messageReference : void 0,
        { onFocus: A, ...f } = (0, d.rm)(e.id ?? ""),
        { isFocused: C, handleFocus: E, handleBlur: x } = (0, ta.G8)(A),
        { popouts: I, selected: S, setPopout: y } = (0, tb.A)(n.id, nz.Fd),
        b = e4.hD.useSetting(),
        _ = e4.rs.useSetting(),
        j = (0, u.bG)([e1.A], () => e1.A.getMessageByReference(p)),
        T = (0, eQ.S)((n.editedTimestamp ?? n.timestamp).valueOf()),
        {
            handleMouseEnter: N,
            handleMouseLeave: M,
            isHovered: R,
        } = (0, ta.yp)({ groupId: m, message: n, defaultValue: S }),
        D = (0, u.bG)([v.Ay], () => v.Ay.keyboardModeEnabled),
        k = S || (D && C),
        L = k || R,
        {
            content: P,
            hasSpoilerEmbeds: O,
            hasBailedAst: U,
        } = (0, t_.A)(n, {
            hideSimpleEmbedContent: b && _,
            allowList: T,
            allowHeading: T,
            allowLinks: !0,
            previewLinkTarget: !0,
            viewingChannelId: g,
        }),
        G = ty(l, i, D),
        w = (0, te.Ay)(n),
        F = (0, ti.fF)(n, m),
        H = (0, ti.ZD)(n),
        B = (0, a.jsx)(tr.x, { value: L, children: (0, n_.Ay)(e, P, !1) }),
        K = r.useCallback(() => (0, e3.uh)(s, i, l), [s, i, l]),
        V = (0, e2.Xx)({ guildId: s, roleId: w.iconRoleId });
    return (0, a.jsxs)("div", {
        className: nC.m5,
        children: [
            (0, a.jsx)(eI.D, {
                className: nC.lA,
                onClick: K,
                "aria-label": eP.intl.string(eP.t.k5WiPf),
                children: eP.intl.string(eP.t.k5WiPf),
            }),
            (0, a.jsx)(tl.A, {
                ...f,
                id: t,
                compact: o,
                className: c()(h, {
                    [nC.iU]: !0,
                    [nC.HJ]: !o,
                    [nC.mK]: n.mentioned,
                    [nC.M1]: (0, eu.ec)(n),
                    [nC.H4]: (0, e9.A)(n),
                    [nC._A]: n.id === m || n.type === el.lAJ.REPLY,
                    [nC.wH]: k,
                }),
                zalgo: !0,
                onKeyDown: G,
                onFocus: E,
                onBlur: x,
                childrenRepliedMessage:
                    n.type === el.lAJ.REPLY &&
                    nB({
                        ...e,
                        setPopout: y,
                        referencedUsernameProfile: I.referencedUsernameProfile,
                        referencedAvatarProfile: I.referencedAvatarProfile,
                        replyReference: p,
                        replyMessage: j,
                        isReplySpineClickable: !0,
                    }),
                childrenHeader: nb({
                    messageProps: e,
                    setPopout: y,
                    messagePopouts: I,
                    replyReference: p,
                    author: w,
                    repliedMessage: j,
                    roleIcon: V,
                }),
                childrenAccessories: (0, tv.A)({
                    channelMessageProps: e,
                    hasSpoilerEmbeds: O,
                    hasBailedAst: U,
                    isInteracting: L,
                    renderThreadAccessory: !1,
                    renderSuppressEmbeds: !1,
                    renderReactions: !1,
                    disableComponentInteractivity: !0,
                    allowFullScreen: !0,
                }),
                childrenSystemMessage: (0, nV.A)(e),
                childrenMessageContent: B,
                onMouseMove: N,
                onMouseLeave: M,
                "aria-labelledby": F,
                "aria-describedby": H,
                hasThread: !1,
                author: w,
            }),
        ],
    });
}
let n$ = r.memo(function (e) {
    let t,
        n,
        {
            id: l,
            message: i,
            message: { id: s },
            channel: o,
            channel: { id: h },
            compact: m = !1,
            className: p,
            flashKey: A,
            groupId: f,
            renderContentOnly: C,
            hideInviteEmbedBanner: E,
            hideActivityInvite: x,
        } = e;
    eJ()(i.type !== el.lAJ.THREAD_STARTER_MESSAGE, "Message must not be a thread starter message");
    let I = el.sl8.has(i.type) ? i.messageReference : void 0,
        { onFocus: S, ...y } = (0, d.rm)(e.id ?? ""),
        b = e4.hD.useSetting(),
        _ = e4.rs.useSetting(),
        j = (0, u.bG)([e1.A], () => e1.A.getMessageByReference(I)),
        { popouts: T, selected: N, setPopout: M } = (0, tb.A)(i.id, nz.Fd),
        R = (0, ta.VL)(i, o, M),
        D = (0, ta.ri)(i, o),
        {
            handleMouseEnter: k,
            handleMouseLeave: L,
            hasHovered: P,
            isHovered: O,
        } = (0, ta.yp)({ groupId: f, message: i, defaultValue: N }),
        { isFocused: U, hasFocused: G, handleFocus: w, handleBlur: F } = (0, ta.G8)(S),
        H = r.useCallback(
            (e) => {
                (w(e), k(e));
            },
            [w, k],
        ),
        B = r.useCallback(
            (e) => {
                (F(e), L());
            },
            [F, L],
        ),
        K = (0, u.bG)([e5.A], () => e5.A.isEditing(h, s), [h, s]),
        V = (0, u.bG)([v.Ay], () => v.Ay.keyboardModeEnabled),
        W = N || K || (V && U),
        q = W || O,
        $ = (0, u.bG)(
            [e7.A],
            () => i.hasFlag(el.pr7.HAS_THREAD) && e7.A.getChannel(en.default.castMessageIdAsChannelId(i.id)),
        ),
        Z = i.isFirstMessageInForumPost(o),
        J = (0, eQ.S)((i.editedTimestamp ?? i.timestamp).valueOf()),
        {
            content: X,
            hasSpoilerEmbeds: Y,
            hasBailedAst: Q,
        } = (0, t_.A)(i, {
            hideSimpleEmbedContent: b && _,
            allowList: Z || J,
            allowHeading: Z || J,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        ee = ty(s, h, V),
        et = (0, te.Ay)(i),
        ei = (0, u.bG)([e0.A], () => e0.A.getPendingReply(h)),
        es =
            ((t = r.useRef(A)),
            r.useEffect(() => {
                t.current = A ?? t.current;
            }),
            A ?? t.current),
        ea = (0, e2.Xx)({ guildId: o.guild_id, roleId: et.iconRoleId }),
        er = (function (e, t) {
            let { enabled: n } = z.LX.useConfig({ location: "useMessageConversation" });
            return (0, u.bG)(
                [ej.A, eX.A],
                () => {
                    if (!n || !eX.A.isHighlightingEnabled()) return null;
                    let l = ej.A.getConversationForMessage(e, t);
                    return null == l ? null : ej.A.getConversationColor(e, l);
                },
                [e, t, n],
            );
        })(h, s),
        ec = (0, ti.fF)(i, f),
        ed = (0, ti.ZD)(i),
        eh = (0, u.bG)([eY.A], () => eY.A.getMessage(s), [s]),
        em = (0, e6.bW)(o.guild_id, "ChatMessage"),
        eg = (0, ts.o)(),
        ep = (0, tj.A)({ message: i, channel: o, officialMessagesEnabled: em }),
        eA = r.useRef(window),
        ef = null != eh;
    ((n = i.type === el.lAJ.CUSTOM_GIFT ? "" : !K && ef ? (0, tT.A)(e, X) : (0, n_.Ay)(e, X, K)),
        (n = (0, a.jsx)(tr.x, { value: q, children: n })));
    let eC = i.id === f,
        eE = (0, a.jsx)(g.vN, {
            offset: { left: 4, right: 4 },
            children: (0, a.jsx)("li", {
                id: l,
                className: nC.Nt,
                "aria-setsize": -1,
                style: null != er ? { backgroundColor: er } : void 0,
                children: (0, a.jsx)(tl.A, {
                    ...y,
                    "aria-setsize": -1,
                    "aria-roledescription": eP.intl.string(eP.t.BAB0yK),
                    "aria-labelledby": ec,
                    "aria-describedby": ed,
                    onFocus: H,
                    onBlur: B,
                    onContextMenu: R,
                    onKeyDown: ee,
                    onClick: D,
                    compact: m,
                    contentOnly: C,
                    className: c()(p, {
                        [nC.iU]: !0,
                        [nC.HJ]: !m,
                        [nC.mK]: i.mentioned,
                        [nC.M1]: (0, eu.ec)(i),
                        [nC.SH]: i.type === el.lAJ.NITRO_NOTIFICATION,
                        [nC.Sg]: i.hasFlag(el.pr7.IS_GUILD_OFFICIAL) && em && !eg,
                        [nC.H4]: (0, e9.A)(i),
                        [nC._A]: !C && (eC || i.type === el.lAJ.REPLY),
                        [nC.wH]: W,
                        [nC.$n]: ei?.message.id === i.id,
                        [nC.$w]: i.isCommandType() && i.state === el.cmJ.SENDING,
                        [nC.DX]: ef,
                    }),
                    zalgo: !K,
                    childrenRepliedMessage:
                        C || i.type !== el.lAJ.REPLY
                            ? void 0
                            : nB({
                                  ...e,
                                  setPopout: M,
                                  referencedUsernameProfile: T.referencedUsernameProfile,
                                  referencedAvatarProfile: T.referencedAvatarProfile,
                                  replyReference: I,
                                  replyMessage: j,
                                  isReplySpineClickable: !0,
                              }),
                    childrenExecutedCommand: (function (e, t, n) {
                        let { message: l, channel: i, compact: s } = e;
                        return null != l.interaction && "" !== l.interaction.displayName
                            ? (0, a.jsx)(nK, { message: l, channel: i, compact: s, setPopout: t, ...n })
                            : null;
                    })(e, M, T),
                    childrenHeader: C
                        ? void 0
                        : nb({
                              messageProps: e,
                              setPopout: M,
                              messagePopouts: T,
                              replyReference: I,
                              author: et,
                              repliedMessage: j,
                              roleIcon: ea,
                          }),
                    childrenAccessories: (0, tv.A)({
                        channelMessageProps: e,
                        hasSpoilerEmbeds: Y,
                        hasBailedAst: Q,
                        handleContextMenu: R,
                        isInteracting: q,
                        isAutomodBlockedMessage: ef,
                        hideInviteEmbedBanner: E,
                        hideActivityInvite: x,
                    }),
                    childrenButtons:
                        P || G
                            ? (function (e) {
                                  let {
                                          setPopout: t,
                                          messagePopouts: { emojiPicker: n, emojiBurstPicker: l, moreUtilities: i },
                                          isFocused: s,
                                          buttonProps: { message: r, channel: o, groupId: c, compact: d = !1 },
                                          messageWindow: u,
                                      } = e,
                                      h = r.state === el.cmJ.SENDING,
                                      m = r.id === c,
                                      g = (0, eo.Lt)(r.flags, el.pr7.EPHEMERAL),
                                      p = r.state === el.cmJ.SEND_FAILED;
                                  return h || (g && !p)
                                      ? null
                                      : (0, a.jsx)(nf, {
                                            className: nC.Uo,
                                            innerClassName: nC.Mc,
                                            isHeader: !d && m && !(0, e9.A)(r),
                                            isReply: !d && r.type === el.lAJ.REPLY && null != r.messageReference,
                                            channel: o,
                                            message: r,
                                            messageWindow: u,
                                            setPopout: t,
                                            showEmojiPicker: n,
                                            showEmojiBurstPicker: l,
                                            showMoreUtilities: i,
                                            isFocused: s,
                                        });
                              })({
                                  buttonProps: e,
                                  setPopout: M,
                                  messagePopouts: T,
                                  isFocused: O || U,
                                  messageWindow: eA.current,
                              })
                            : void 0,
                    childrenSystemMessage: (0, nV.A)(e),
                    childrenMessageContent: n,
                    onMouseMove: k,
                    onMouseLeave: L,
                    hasThread: !C && i.hasFlag(el.pr7.HAS_THREAD) && null != $,
                    isSystemMessage: (0, e9.A)(i),
                    hasReply: i.type === el.lAJ.REPLY,
                    messageRef: (e) => {
                        ((ep.current = e), (eA.current = e?.ownerDocument?.defaultView ?? window));
                    },
                    author: et,
                }),
            }),
        });
    return null != es
        ? (0, a.jsx)(
              tn,
              { flashKey: es, className: c()({ [nC.bB]: !0, [nC._A]: !m && i.id === f }), children: eE },
              `bg-flash-${l}`,
          )
        : eE;
});
n(801541);
var nZ = n(889137),
    nJ = n(952270),
    nX = n(428678),
    nY = n(353182),
    nQ = n(922529),
    n0 = n(888675),
    n1 = n(845806);
function n2(e) {
    let { expanded: t, onClick: n, count: l, compact: i, collapsedReason: s, canUncollapse: r = !0 } = e,
        o = null != e.collapsedReason ? eP.intl.format(e.collapsedReason, { count: l }) : e.collapsedText,
        c =
            e.icon ??
            (0, nZ.YW)({ collapsedReason: s })
                .with({ collapsedReason: eP.t["VFWjc+"] }, () =>
                    (0, a.jsx)(nJ.EyeSlashIcon, { size: "md", color: "currentColor", className: n1.Q6 }),
                )
                .with({ collapsedReason: eP.t["+FcYM/"] }, () =>
                    (0, a.jsx)(nX.DenyIcon, { size: "md", color: "currentColor", className: n1.Q6 }),
                )
                .with({ collapsedReason: eP.t.rHRovo }, () =>
                    (0, a.jsx)(nY.ChatXIcon, { size: "md", color: "currentColor", className: n1.TG }),
                )
                .otherwise(() => (0, a.jsx)(ew.XSmallIcon, { size: "md", color: "currentColor", className: n1.Q6 }));
    return (0, a.jsx)(tl.A, {
        compact: i,
        role: "group",
        childrenMessageContent: (0, a.jsx)(n0.A, {
            compact: i,
            className: n1.L9,
            iconNode: c,
            children: (0, a.jsxs)("div", {
                className: r ? n1.Fo : n1.GU,
                children: [
                    o,
                    r &&
                        (0, a.jsxs)(a.Fragment, {
                            children: [
                                " \u2014 ",
                                (0, a.jsx)(eI.D, {
                                    tag: "span",
                                    onClick: n,
                                    className: n1.rB,
                                    children: t ? eP.intl.string(eP.t.fgq1gs) : eP.intl.string(eP.t.XJuakA),
                                }),
                            ],
                        }),
                ],
            }),
        }),
    });
}
let n3 = r.memo(function (e) {
    let { messages: t, channel: n, compact: l = !1, unreadId: i, canUncollapse: s = !0, ...o } = e,
        { hasJumpTarget: d = !1 } = t,
        [u, h] = r.useState(d && s),
        m = r.useCallback(() => {
            s && h((e) => !e);
        }, [s]);
    r.useEffect(() => {
        d && s && h(!0);
    }, [d, s]);
    let g = t.hasUnread ? t.content.length - 1 : t.content.length;
    return (0, a.jsxs)("div", {
        className: c()({ [nC._A]: !0, [n1.sz]: u }),
        children: [
            t.hasUnread && (!u || t.content[0]?.type === el.TZK.DIVIDER)
                ? (0, a.jsx)(nQ.A, { isUnread: !0, id: i }, "divider")
                : null,
            (0, a.jsx)(
                n2,
                { count: g, compact: l, expanded: u, onClick: m, canUncollapse: s, ...o },
                "collapsed-message-item",
            ),
            u
                ? t.content.map((e, s) => {
                      if (e.type === el.TZK.DIVIDER && s > 0) {
                          let e = t.content[s + 1]?.isGroupStart ?? !1;
                          return (0, a.jsx)(nQ.A, { isUnread: !0, isBeforeGroup: e, id: i }, "divider");
                      }
                      if (e.type === el.TZK.MESSAGE || e.type === el.TZK.THREAD_STARTER_MESSAGE) {
                          let t = e.type === el.TZK.THREAD_STARTER_MESSAGE ? nW : n$;
                          return (0, a.jsx)(
                              t,
                              {
                                  id: (0, e8.j)(n.id, e.content.id),
                                  className: n1.__invalid_blocked,
                                  compact: l,
                                  channel: n,
                                  message: e.content,
                                  groupId: e.groupId,
                                  flashKey: e.flashKey,
                                  isLastItem: !1,
                                  renderContentOnly: !1,
                              },
                              e.content.id,
                          );
                      }
                  })
                : null,
        ],
    });
});
var n4 = n(114212),
    n7 = n(687966),
    n5 = n(696451),
    n6 = n(427262),
    n8 = n(447215);
let n9 = r.memo(function (e) {
    let t,
        { channel: n, messages: l, compact: i, unreadId: s } = e,
        o = r.useMemo(() => {
            let e = [];
            for (let t of l.content) t.type === el.TZK.MESSAGE && e.push(t.content);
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
        d = (0, u.yK)([n5.Ay], () => c.map((e) => n5.Ay.getNick(n.guild_id, e.author.id) ?? n6.Ay.getName(e.author)), [
            c,
            n.guild_id,
        ]),
        [h, m] = c,
        g = (0, n8.P)({ user: h?.author, channelId: n.id, guildId: n.guild_id, messageId: h?.id }),
        p = (0, n8.P)({ user: m?.author, channelId: n.id, guildId: n.guild_id, messageId: m?.id }),
        [A = "", f = ""] = d;
    return (
        (t =
            d.length <= 1
                ? eP.intl.format(eP.t.eyrHuJ, { a: A, aHook: g(), count: o.length })
                : d.length <= 2
                  ? eP.intl.format(eP.t["RjbAw/"], { a: A, aHook: g(), b: f, bHook: p() })
                  : eP.intl.format(eP.t["YDqd/d"], { a: A, aHook: g(), b: f, bHook: p(), count: d.length - 2 })),
        (0, a.jsx)(n3, {
            channel: n,
            messages: l,
            compact: i,
            unreadId: s,
            collapsedText: t,
            icon: (0, a.jsx)(n7.GameControllerIcon, { size: "md", color: "currentColor", className: n1.Q6 }),
        })
    );
});
var le = n(248432);
function lt(e) {
    let { isCollapsed: t, children: n } = e;
    return (0, a.jsx)("div", {
        className: c()(le.dU, t && le.yZ),
        children: (0, a.jsx)("div", { className: le.JN, children: n }),
    });
}
let ln = r.memo(function (e) {
    let { isOnTopic: t, isCollapsed: n, children: l } = e;
    return t ? l : (0, a.jsx)(lt, { isCollapsed: n, children: l });
});
var ll = n(708510);
function li(e) {
    return "group" in e;
}
let ls = (0, a.jsxs)(a.Fragment, {
    children: [
        (0, a.jsx)(n4.A, { messages: 4, groupSpacing: 16, className: ll.Xb }),
        (0, a.jsx)(n4.A, { messages: 2, groupSpacing: 16, className: ll.Xb }),
        (0, a.jsx)(n4.A, { messages: 3, groupSpacing: 16, className: ll.Xb }),
    ],
});
function la(e) {
    let { channel: t, focusStream: n, isCollapsed: l, isHydrating: i, flashTarget: s } = e;
    return (0, a.jsxs)("div", {
        className: ll.XT,
        children: [
            (0, a.jsx)("ol", {
                className: ll.cl,
                children: n.map((e) => {
                    if (li(e)) {
                        var n;
                        return e.group.type === el.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS
                            ? (0, a.jsx)(
                                  ln,
                                  {
                                      isOnTopic: e.isOnTopic,
                                      isCollapsed: l,
                                      children: (0, a.jsx)(n9, { messages: e.group, channel: t, unreadId: "" }),
                                  },
                                  e.group.key,
                              )
                            : (0, a.jsx)(
                                  ln,
                                  {
                                      isOnTopic: e.isOnTopic,
                                      isCollapsed: l,
                                      children: (0, a.jsx)(n3, {
                                          messages: e.group,
                                          channel: t,
                                          unreadId: "",
                                          collapsedReason:
                                              (n = e.group.type) === el.TZK.MESSAGE_GROUP_BLOCKED
                                                  ? eP.t["+FcYM/"]
                                                  : n === el.TZK.MESSAGE_GROUP_IGNORED
                                                    ? eP.t["VFWjc+"]
                                                    : n === el.TZK.MESSAGE_GROUP_SUSPENDED_USER
                                                      ? eP.t.rHRovo
                                                      : eP.t.xfkfTK,
                                          canUncollapse: e.group.type !== el.TZK.MESSAGE_GROUP_SUSPENDED_USER,
                                      }),
                                  },
                                  e.group.key,
                              );
                    }
                    return (0, a.jsx)(
                        ln,
                        {
                            isOnTopic: e.isOnTopic,
                            isCollapsed: l,
                            children: (0, a.jsx)(n$, {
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
            i && ls,
        ],
    });
}
n(30146);
var lr = n(435558),
    lo = n.n(lr);
let lc = { tension: 240, friction: 30 },
    ld = { tension: 320, friction: 28 },
    lu = { tension: 280, friction: 24, clamp: !0 },
    lh = { tension: 170, friction: 22, clamp: !0 },
    lm = { tension: 220, friction: 28, clamp: !0 },
    lg = 6;
function lp(e) {
    return (188 - (6 * e + 36)) / 2;
}
var lA = n(419828);
function lf(e) {
    let { style: t, channel: n, conversationId: l, scrollerRef: i, requestDismiss: s, focusTarget: o } = e,
        { conversationFocus: c, dismissReason: d } = (0, H.D7)(),
        h = c?.conversationId === l,
        m = h ? lu : "navigation" === d ? lm : lh,
        g = (0, $.r)(q.A.colors.BORDER_SUBTLE).spring(),
        p = (0, $.r)(q.A.colors.BORDER_SUBTLE).spring({ opacity: 0 }),
        {
            borderTopRadius: A,
            shadowAlpha: f,
            contentPadding: C,
        } = (0, Z.z)(
            { borderTopRadius: h ? 12 : 8, shadowAlpha: 0.4 * !!h, contentPadding: 4 * !!h, config: m },
            "respect-motion-settings",
        ),
        { borderColor: E } = (0, Z.z)({ borderColor: h ? g : p, config: m }, "respect-motion-settings"),
        [x, I] = r.useState(!0),
        S = r.useRef(null),
        y = r.useCallback(() => {
            let e = i?.current;
            null != e &&
                (null != S.current && (S.current.style.opacity = String(Math.min(1, e.getDistanceFromTop() / 16))),
                I(e.getDistanceFromBottom() > 5));
        }, [i]),
        b = (0, u.bG)([eA.A], () => eA.A.getMessages(n.id), [n.id]),
        {
            isSelected: _,
            selectedConversation: j,
            selectedHydratedMessages: v,
            isSelectionHydrating: T,
        } = (0, u.cf)(
            [F.A],
            () => ({
                isSelected: F.A.getSelectedConversationId(n.id) === l,
                selectedConversation: F.A.getConversation(n.id),
                selectedHydratedMessages: F.A.isFullyHydrated(n.id) ? F.A.getHydratedMessages(n.id) : null,
                isSelectionHydrating: F.A.isConversationFetchPending(n.id, !0),
            }),
            [n.id, l],
        ),
        N = (0, Y.p0)({ value: j, shouldUpdate: _ }),
        M = (0, Y.p0)({ value: v, shouldUpdate: _ }),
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
                                          0 > en.default.compare(t.id, e.startMessageId) ||
                                              en.default.compare(t.id, e.endMessageId) > 0 ||
                                              (l.has(t.id)
                                                  ? i.push({ record: t, isOnTopic: !0 })
                                                  : a < 10 && (i.push({ record: t, isOnTopic: !1 }), a++),
                                              s.add(t.id));
                                      }),
                                      null != n)
                                  )
                                      for (let e of n)
                                          s.has(e.id) || (i.push({ record: e, isOnTopic: !0 }), s.add(e.id));
                                  return (i.sort((e, t) => en.default.compare(e.record.id, t.record.id)), i);
                              })(t, n, l),
                              s = [],
                              a = null,
                              r = "";
                          for (let t of i) {
                              (null == a || (0, es.A)(e, a, t.record)) && (r = t.record.id);
                              let n = ep(e, t.record, (0, ea.kf)(t.record));
                              if (null != n) {
                                  let e,
                                      l = s[s.length - 1];
                                  null != l && li(l) && l.group.type === n
                                      ? (e = l)
                                      : ((e = { group: { type: n, content: [], key: t.record.id }, isOnTopic: !1 }),
                                        s.push(e));
                                  let i = { type: el.TZK.MESSAGE, content: t.record, groupId: r };
                                  (e.group.content.push(i), t.isOnTopic && (e.isOnTopic = !0));
                              } else s.push({ record: t.record, isOnTopic: t.isOnTopic, groupId: r });
                              a = t.record;
                          }
                          return s;
                      })(n, N, b, M)
                    : [],
            [n, N, b, M],
        ),
        [D, k] = r.useState(null),
        L = o?.messageId,
        P = null != L && R.some((e) => !li(e) && e.record.id === L);
    return (r.useEffect(() => {
        if (!P || null == L) return;
        let e = document.getElementById(`overlay-msg-${L}`),
            t = i?.current;
        null != e &&
            null != t &&
            t.scrollIntoViewNode({
                node: e,
                padding: 64,
                animate: !0,
                callback: () => k((e) => ({ messageId: L, key: (e?.key ?? 0) + 1 })),
            });
    }, [o, L, P, i]),
    null == N)
        ? null
        : (0, a.jsxs)(W.animated.div, {
              className: lA.Nr,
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
                  (0, a.jsx)(W.animated.div, { className: lA.sB, style: { opacity: t.bodyTintOpacity } }),
                  (0, a.jsx)(W.animated.div, {
                      style: { paddingTop: C, paddingLeft: C, paddingRight: C },
                      children: (0, a.jsx)(e$, { channel: n, conversation: N, requestDismiss: s }),
                  }),
                  (0, a.jsxs)("div", {
                      className: lA.gk,
                      children: [
                          (0, a.jsx)(J.zC, {
                              className: lA.XG,
                              ref: i,
                              onScroll: y,
                              children: (0, a.jsxs)(W.animated.div, {
                                  style: { paddingLeft: C, paddingRight: C },
                                  children: [
                                      (0, a.jsx)(la, {
                                          channel: n,
                                          focusStream: R,
                                          isCollapsed: h || "navigation" === d,
                                          isHydrating: _ && T,
                                          flashTarget: D,
                                      }),
                                      (0, a.jsx)("div", { className: lA.lB }),
                                  ],
                              }),
                          }),
                          (0, a.jsx)("div", { ref: S, className: lA.iX, "aria-hidden": !0 }),
                          x && (0, a.jsx)("div", { className: lA.aE, "aria-hidden": !0 }),
                      ],
                  }),
              ],
          });
}
function lC(e) {
    let { channel: t } = e,
        { bannerMeasurementRef: n } = V(),
        { conversationFocus: l, dismissReason: i, clearDismissReason: s, dismissFocus: o } = (0, H.D7)(),
        d = null != l,
        [h, m] = r.useState(null),
        g = r.useRef(!1),
        p = r.useRef(null),
        A = r.useCallback(
            async (e) => {
                if (d && !g.current) {
                    if (((g.current = !0), "return" === e)) {
                        let e = F.A.getConversation(t.id);
                        if (null != e)
                            try {
                                await b.A.jumpToMessage({ channelId: t.id, messageId: e.startMessageId, flash: !1 });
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
        let { conversationFocus: n } = (0, H.D7)(),
            l = (0, u.cf)(
                [eA.A],
                () => {
                    let t = eA.A.getMessages(e.id);
                    return { jumpTargetId: t.jumpTargetId ?? null, jumpSequenceId: t.jumpSequenceId };
                },
                [e.id],
            ),
            i = r.useRef(l),
            s = r.useRef(null);
        (r.useEffect(() => {
            if (null == n) return;
            let t = eA.A.getMessages(e.id);
            ((i.current = { jumpTargetId: t.jumpTargetId ?? null, jumpSequenceId: t.jumpSequenceId }),
                (s.current = F.A.getConversation(e.id)));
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
                    ef._.subscribe(el.jej.CONVERSATIONS_FOCUS_MODE_CLOSE, e),
                    () => {
                        ef._.unsubscribe(el.jej.CONVERSATIONS_FOCUS_MODE_CLOSE, e);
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
                config: () => (e) => ("leave" !== e ? lu : "navigation" === i ? lm : lh),
                onRest: (e, t) => {
                    ("leave" === t.phase && s(), "enter" === t.phase && m(t.item ?? null));
                },
            }),
            [i, n, s],
        ),
        E = (0, X.p)(l?.conversationId ?? null, C, "respect-motion-settings");
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: c()(lA.tB, !d && lA.Vq, {
                    [lA.Em]: !d && "navigation" === i,
                    [lA.Zp]: !d && "navigation" !== i,
                }),
                onClick: f,
                "aria-hidden": !0,
            }),
            E((e, n) =>
                null == n
                    ? null
                    : (0, a.jsx)(lf, {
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
function lE(e) {
    let { channel: t } = e,
        { conversationFocus: n, dismissReason: l } = (0, H.D7)();
    return null == n && null === l ? null : (0, a.jsx)(lC, { channel: t });
}
var lx = n(708988),
    lI = n(872351),
    lS = n(359144);
let ly = (0, W.animated)("button"),
    lb = (0, L.P)(e_.E);
function l_(e) {
    e.preventDefault();
}
let lj = r.memo(function (e) {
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
        I = null == h ? "up" : en.default.compare(o.startMessageId, h) > 0 ? "down" : "up",
        S = o.title,
        y = Math.min(16, Math.max(4, Math.round(0.6 * S.length))),
        b = (0, Z.z)({ y: d.y, opacity: +!d.hidden, config: lc }, "respect-motion-settings"),
        _ = (0, Z.z)(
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
                lineWidth: y,
                lineOpacity: +(!u && !d.hidden),
                config: ld,
            },
            "respect-motion-settings",
        ),
        j = r.useCallback(() => A(o.id), [A, o.id]),
        v = r.useCallback(() => A(null), [A]),
        T = r.useCallback(() => f(o.id), [f, o.id]),
        N = d.hidden || d.edge;
    return (0, a.jsxs)(ly, {
        "aria-current": C ? "true" : void 0,
        "aria-hidden": N ? "true" : void 0,
        className: c()(lS.ng, { [lS._D]: C, [lS.DJ]: E, [lS.KZ]: x }),
        style: {
            transform: b.y.to((e) => `translateY(${e}px)`),
            opacity: b.opacity,
            pointerEvents: N ? "none" : void 0,
        },
        onMouseDown: l_,
        onMouseEnter: j,
        onMouseLeave: v,
        onClick: T,
        children: [
            (0, a.jsx)(W.animated.span, {
                className: c()(lS.Og, p && lS.v7),
                style: {
                    opacity: _.pillOpacity,
                    transform: (0, W.to)(
                        [_.pillX, _.pillScale],
                        (e, t) => `translateY(-50%) translateX(${e}px) scale(${t})`,
                    ),
                },
                children: (0, a.jsx)(e_.E, {
                    tag: "span",
                    variant: "body-md/semibold",
                    color: "none",
                    className: lS.B6,
                    children: S,
                }),
            }),
            (0, a.jsx)(lb, {
                tag: "span",
                variant: C ? "body-md/semibold" : "body-md/normal",
                color: C ? "text-strong" : E ? "text-default" : x ? "text-muted" : "text-subtle",
                className: lS.QV,
                lineClamp: 1,
                style: {
                    opacity: _.textOpacity,
                    transform: (0, W.to)([_.textScale, _.textX], (e, t) => `scale(${e}) translateX(${t}px)`),
                },
                children: S,
            }),
            (0, a.jsx)("span", {
                className: lS.iF,
                children: (0, a.jsx)(W.animated.span, {
                    className: lS.iN,
                    style: {
                        width: _.lineWidth,
                        opacity: _.lineOpacity,
                        transform: _.lineScaleX.to((e) => `scaleX(${e})`),
                    },
                }),
            }),
            (0, a.jsx)(W.animated.span, {
                className: lS.$N,
                "aria-hidden": "true",
                style: {
                    opacity: _.arrowOpacity,
                    transform: (0, W.to)([_.arrowX, _.arrowScale], (e, t) => `translateX(${e}px) scale(${t})`),
                },
                children:
                    "down" === I
                        ? (0, a.jsx)(lx.ArrowSmallDownIcon, { size: "refresh_sm", color: "currentColor" })
                        : (0, a.jsx)(lI.ArrowSmallUpIcon, { size: "refresh_sm", color: "currentColor" }),
            }),
        ],
    });
});
function lv(e) {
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
                                ? ((t = lp(28) + 28 * n), l >= 0 && n !== l && (t += n < l ? -8 : 8))
                                : (t = lp(14) + 14 * n),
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
        className: c()(lS._R, n && lS.h1),
        role: "list",
        "aria-label": eP.intl.string(eL.default["Sw/4fg"]),
        children: t.map((e) => {
            let { conversation: t, slot: r } = e,
                o = p.get(r);
            return null == o
                ? null
                : (0, a.jsx)(
                      lj,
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
var lT = n(778712),
    lN = n(97808),
    lM = n(854627),
    lR = n(562153);
n(575279);
var lD = n(437057);
let lk = [
        { name: "40%", l1: "75%", l2: "50%" },
        { name: "55%", l1: "90%", l2: null },
        { name: "30%", l1: "60%", l2: "80%" },
        { name: "65%", l1: "45%", l2: "70%" },
    ],
    lL = {};
function lP(e) {
    let { channel: t, message: n } = e,
        l = lR.Ay.useName(t.guild_id, t.id, n.author),
        { avatarSrc: i, avatarDecorationSrc: s } = (0, lM.A)({
            userId: n.author.id,
            guildId: t.guild_id,
            size: lT._3.SIZE_32,
        }),
        { content: o } = (0, t_.A)(n, lL),
        c = e4.PZ.useSetting(),
        d = r.useMemo(() => (0, et.mk)(n.timestamp, !0, c), [n.timestamp, c]);
    return (0, a.jsxs)("div", {
        className: lD.QS,
        children: [
            (0, a.jsx)(lN.eu, {
                className: lD.MM,
                src: i,
                avatarDecoration: s,
                size: lT._3.SIZE_32,
                "aria-hidden": !0,
            }),
            (0, a.jsxs)("div", {
                className: lD.gp,
                children: [
                    (0, a.jsxs)("div", {
                        className: lD.yl,
                        children: [
                            (0, a.jsx)(e_.E, {
                                variant: "body-sm/semibold",
                                color: "text-default",
                                tag: "span",
                                lineClamp: 1,
                                children: l,
                            }),
                            (0, a.jsx)(e_.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                tag: "span",
                                lineClamp: 1,
                                children: d,
                            }),
                        ],
                    }),
                    (0, a.jsx)(e_.E, { variant: "body-sm/normal", color: "text-default", children: o }),
                ],
            }),
        ],
    });
}
function lO() {
    return (0, a.jsx)("div", {
        className: lD.Rq,
        "aria-hidden": !0,
        children: Array.from({ length: 4 }, (e, t) => {
            let n = lk[t % lk.length];
            return (0, a.jsxs)(
                "div",
                {
                    className: lD.uA,
                    children: [
                        (0, a.jsx)("div", { className: lD.h }),
                        (0, a.jsxs)("div", {
                            className: lD.jE,
                            children: [
                                (0, a.jsx)("div", { className: lD.zw, style: { width: n.name } }),
                                (0, a.jsx)("div", { className: lD.P4, style: { width: n.l1 } }),
                                null != n.l2 && (0, a.jsx)("div", { className: lD.P4, style: { width: n.l2 } }),
                            ],
                        }),
                    ],
                },
                t,
            );
        }),
    });
}
function lU(e) {
    let { channel: t, conversationId: n } = e,
        { conversationFocus: l } = (0, H.D7)(),
        i = (0, u.bG)([ej.A], () => ej.A.getHydratedMessages(t.id, n), [n, t.id]),
        s = r.useMemo(() => i?.slice(0, 4) ?? null, [i]);
    return (0, a.jsx)("div", {
        className: c()(lD.Zt, null != l && lD.CU),
        children: (0, a.jsx)("div", {
            className: lD.eU,
            children:
                null == s
                    ? (0, a.jsx)(lO, {})
                    : s.length > 0
                      ? (0, a.jsx)("div", {
                            className: lD.z0,
                            children: s.map((e) => (0, a.jsx)(lP, { channel: t, message: e }, e.id)),
                        })
                      : null,
        }),
    });
}
var lG = n(130791);
function lw(e) {
    let { channel: t, scrollManager: n, conversations: l } = e,
        i = (0, u.bG)([F.A], () => F.A.getSelectedConversationId(t.id), [t.id]),
        { selectAndFocusConversation: s } = V(),
        { conversationFocus: o, dismissReason: d } = (0, H.D7)(),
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
                              let n = e.findLastIndex((e) => 0 >= en.default.compare(e.startMessageId, t));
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
                    return (0, lr.clamp)(s, n, l);
                })(l, p, A, f),
            [l, p, A, f],
        ),
        [E, x] = r.useState(!1),
        I = r.useCallback(() => x(!1), []),
        S = r.useMemo(
            () =>
                (function (e, t) {
                    let n = [];
                    for (let l = -6; l <= lg; l++) {
                        let i = t + l;
                        i >= 0 && i < e.length && n.push({ conversation: e[i], index: i, slot: 3 + l });
                    }
                    return n;
                })(l, C),
            [l, C],
        ),
        y = r.useMemo(() => S.filter((e) => e.slot >= 0 && e.slot <= 6).map((e) => e.conversation), [S]),
        { showTopFade: b, showBottomFade: _ } = r.useMemo(
            () => ({ showTopFade: C >= 3, showBottomFade: C < l.length - 3 }),
            [C, l.length],
        ),
        j = r.useRef(null),
        [v, T] = r.useState(null),
        N = null != v && v !== i ? v : null;
    r.useEffect(() => {
        (0, G.p7)(t.id, y.length);
    }, [t.id]);
    let M = r.useCallback(
            (e) => {
                (null != e &&
                    e !== i &&
                    w.X.trackPreviewImpression({ channelId: t.id, conversationId: e, isFocusMode: h }),
                    T(e),
                    null != e && e !== i && (0, G.qC)(t.id, e, { previewLimit: 4, cacheType: "channel" }));
            },
            [t.id, h, i],
        ),
        R = r.useCallback(() => {
            (T(null), I());
        }, [I]),
        D = r.useCallback(
            (e) => {
                (w.X.trackTopicsUnitClicked({ channelId: t.id, conversationId: e, isFocusMode: h }),
                    s(e, { cacheType: "channel" }),
                    I());
            },
            [t.id, I, h, s],
        ),
        k = r.useCallback(() => (null != N ? (0, a.jsx)(lU, { channel: t, conversationId: N }) : null), [t, N]),
        L = r.useCallback(
            (e) => {
                let t;
                (null != (t = n.ref.current?.getScrollerNode?.()) && 0 === e.deltaMode && (t.scrollTop += e.deltaY),
                    E && (T(null), I()));
            },
            [n, E, I],
        ),
        P = r.useCallback(() => {
            (x(!0),
                w.X.trackTopicsUnitImpression({
                    channelId: t.id,
                    conversationIds: y.map((e) => e.id),
                    isFocusMode: h,
                }));
        }, [t.id, y, h]);
    return 0 === l.length
        ? null
        : (0, a.jsx)("div", {
              className: c()(lG.kL, h && lG.tW, { [lG._Y]: !h && "navigation" === d, [lG.J_]: !h && "return" === d }),
              children: (0, a.jsxs)("div", {
                  className: c()(lG.rI, E && lG.RK),
                  onMouseEnter: P,
                  onMouseLeave: R,
                  onWheel: h ? void 0 : L,
                  children: [
                      (0, a.jsx)("div", { className: c()(lG.oT, E && lG.RK), "aria-hidden": !0 }),
                      (0, a.jsx)(ey.Y, {
                          targetElementRef: j,
                          shouldShow: E && null != N,
                          position: "top",
                          align: "right",
                          spacing: 12,
                          animation: ey.Y.Animation.FADE,
                          renderPopout: k,
                          children: () =>
                              (0, a.jsx)("div", {
                                  ref: j,
                                  className: c()(lG.nd, { [lG.mc]: E, [lG._z]: !E, [lG.OP]: E && b, [lG.yc]: E && _ }),
                                  style: { height: 188 },
                                  children: (0, a.jsx)(lv, {
                                      items: S,
                                      isExpanded: E,
                                      anchorId: m,
                                      hoveredConversationId: v,
                                      selectedConversationId: i,
                                      showTopFade: b,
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
function lF(e) {
    let { channel: t, scrollManager: n } = e,
        l = (0, z.sV)(t.guild_id, "scrollbar_chips"),
        i = (0, u.yK)([ej.A], () => (l ? (ej.A.getChannelConversations(t.id) ?? []) : []), [t.id, l]);
    return l && 0 !== i.length ? (0, a.jsx)(lw, { channel: t, scrollManager: n, conversations: i }) : null;
}
function lH(e) {
    let { channel: t, scrollManager: n } = e,
        l = (0, z.sV)(t.guild_id, "scrollbar_chips");
    return (0, a.jsxs)(a.Fragment, {
        children: [(0, a.jsx)(lE, { channel: t }), l && (0, a.jsx)(lF, { channel: t, scrollManager: n })],
    });
}
var lB = n(354328),
    lK = n(807632),
    lV = n(875317),
    lz = n(164956),
    lW = n(302031),
    lq = n(391820),
    l$ = n(141343),
    lZ = n(72314),
    lJ = n(217366),
    lX = n(399263),
    lY = n(287809),
    lQ = n(234320),
    l0 = n(863439),
    l1 = n(326337),
    l2 = n(125435);
function l3(e) {
    let { compact: t, messages: n, attachmentSpecs: l, totalHeight: i, groupSpacing: s } = e;
    return r.useMemo(() => {
        let e = Array(n.length).fill(void 0);
        for (let [t, n] of l) e[t] = n;
        return (0, a.jsx)("div", {
            className: l2.i,
            style: { height: i },
            children: n.map((n, l) =>
                (0, a.jsx)(n4.A, { groupSpacing: s, compact: t, messages: n, attachmentSpecs: e[l] }, l),
            ),
        });
    }, [t, n, l, i, s]);
}
var l4 = n(830178),
    l7 = n(116903),
    l5 = n(621466),
    l6 = n(315710),
    l8 = n(951001),
    l9 = n(334738),
    ie = n(267102),
    it = n(863922),
    il = n(965407);
function ii(e, t) {
    let n = e.offsetTop,
        l = e.offsetParent;
    for (; null != l && l !== t && (0, l5.vq)(l, HTMLElement);) ((n += l.offsetTop ?? 0), (l = l.offsetParent));
    return n;
}
let is = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);
function ia(e) {
    if (null == e.jumpTargetId || !e.ready) return null;
    let { jumpTargetId: t, jumpTargetOffset: n } = e;
    if (e.has(t) || (!e.hasMoreBefore && t === en.default.castChannelIdAsMessageId(e.channelId))) {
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
        ].sort(en.default.compare),
        i = l.indexOf(t),
        s = l[i + (Math.abs(n) > 0 ? n : 1)] ?? l[i - 1];
    return null != s ? s : null;
}
let ir = { scrollTop: 0, scrollHeight: 0, offsetHeight: 0 };
class io {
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
            let t = lZ.A.isAtBottom(e.channel.id);
            ((this.pinned = t ?? !0),
                (this.initialScrollTop = t ? null : (lZ.A.getChannelDimensions(e.channel.id)?.scrollTop ?? null)));
            let n = (0, e3.JK)().location.state;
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
        return null == t ? null : t.getElementById((0, e8.j)(n, e));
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
            this.acking && t !== this.props.windowId && ((this.acking = !1), (0, l9.Z5)(this.props.channel.id, t)),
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
            let n = ia(e.messages);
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
                    (l = en.default.extractTimestamp(i.id)),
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
            o = il.A.getOptions(a?.id ?? "");
        if (null != a && a.state === el.cmJ.SENDING && r?.id !== a.id && o?.doNotScroll !== !0)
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
        if (!(0, l5.vq)(l) || null == i) return null;
        let { offsetHeight: s } = l,
            a = ii(l, i),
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
            let t = -1 === (c = r) ? en.default.castChannelIdAsMessageId(n.id) : e._array[c]?.id;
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
            if (!(0, l5.vq)(n)) continue;
            let l = t === this.messageFetchAnchor ? t.offsetHeight - n.offsetHeight : 0;
            return { node: n, fixedScrollTop: ii(n, e) - (t.offsetFromTop + l) };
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
    updateVisibleMessagesDebounced = lo().debounce(it.s_, 300);
    setAutomaticAnchor(e) {
        ((this.automaticAnchor = e),
            this._automaticAnchorCallbacks?.forEach((e) => e(this.automaticAnchor, this._bottomAnchor)),
            this.updateVisibleMessagesDebounced(this.props.channel.id, e?.id, this._bottomAnchor?.id));
    }
    getScrollerState() {
        return this.ref.current?.getScrollerState() ?? ir;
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
        is.has(e.key) && this.handleUserScrollGesture();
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
                (0, l9._9)(this.props.channel.id, this.props.windowId);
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
            let n = ia(e);
            if (null == n) return;
            let l = this.getElementFromMessageId(n);
            (0, l5.vq)(l)
                ? this.scrollTo(this.getOffsetOrientationFromNode(l, "middle", t ? this.newMessageBarBuffer() : 16), !0)
                : this.scrollToNewMessages(!0, "middle");
        } else this.scrollTo(Number.MAX_SAFE_INTEGER, !0);
    }
    scrollToNewMessages() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "top",
            n = arguments.length > 2 ? arguments[2] : void 0,
            l = this.getDocument()?.getElementById(nz.q4),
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
            s = ii(e, l);
        return "middle" === t ? Math.min(s - 0.5 * i.offsetHeight + 0.5 * e.offsetHeight + -8, s - n) : s - n;
    }
    restoreScroll() {
        if (this.isInitialized()) return;
        let { initialScrollTop: e } = this;
        this.initialScrollTop = void 0;
        let t = ia(this.props.messages);
        null != t
            ? this.scrollToMessage({ jumpTargetId: t, animate: !1, onJumpComplete: this.props.messages.onJumpComplete })
            : this.props.hasUnreads &&
                !(this.restoreSavedScroll && null != e) &&
                this.props.channel.type !== el.rbe.GUILD_VOICE &&
                this.props.channel.type !== el.rbe.GUILD_STAGE_VOICE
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
                b.A.fetchMessages({
                    channelId: e.props.channel.id,
                    before: t,
                    after: n,
                    limit: Math.min(30, 2 * (0, l1.h)("scrollManager.loadMore")),
                    ...(i?.truncate === !1 ? null : { truncate: !0 }),
                }));
        };
    })();
    scrollTo(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 ? arguments[2] : void 0;
        (e === Number.MAX_SAFE_INTEGER && this.scrollPositionHolds.size > 0) ||
            (this.ref.current?.scrollTo({ to: e, animate: !v.Ay.useReducedMotion && t, callback: n }),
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
            (b.A.jumpToPresent(n.id, (0, l1.h)("scrollManager.jumpToPresent")),
                (0, e3.uh)(n.getGuildId() ?? el.ME, n.id));
        else
            this.scrollTo(Number.MAX_SAFE_INTEGER, e, () => {
                ((this.jumping = !1), this.handleScroll());
            });
    }
    updateStoreDimensionsDebounced = lo().debounce(this.updateStoreDimensions, 200);
    updateStoreDimensions(e) {
        if (this.isJumping() || !this.isInitialized()) return;
        let { channel: t } = this.props;
        if (this.isPinned()) l8.A.updateChannelDimensions(t.id, Date.now(), 1, 1, 0, e);
        else {
            let { topPlaceholderHeight: n } = this.props,
                { scrollTop: l, scrollHeight: i, offsetHeight: s } = this.getScrollerState();
            l8.A.updateChannelDimensions(t.id, Date.now(), l - n, i - n, s, e);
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
            v.Ay.useReducedMotion ||
            (en.default.extractTimestamp(t) > l ? this.scrollTo(0) : this.scrollTo(Number.MAX_SAFE_INTEGER)),
            (this.pinned = !1),
            (this.jumping = !0));
        let a = () => {
            ((this.jumping = !1),
                (0, l5.vq)(s) && ((s.tabIndex = -1), (0, l6.se)() || s.focus({ preventScroll: !0 })),
                (this.scrollCounter = 0),
                this.handleScroll(),
                i?.(),
                this._scrollCompleteCallbacks.forEach((e) => e()));
        };
        (0, l5.vq)(s)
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
            (this._automaticAnchorCallbacks = lo().uniq(this._automaticAnchorCallbacks)),
            !0 === t && this.setAutomaticAnchor(this.findAnchor()));
    }
    removeAutomaticAnchorCallback(e) {
        this._automaticAnchorCallbacks = lo().without(this._automaticAnchorCallbacks, e);
    }
    addScrollCompleteCallback(e) {
        (this._scrollCompleteCallbacks.push(e),
            (this._scrollCompleteCallbacks = lo().uniq(this._scrollCompleteCallbacks)));
    }
    removeScrollCompleteCallback(e) {
        this._scrollCompleteCallbacks = lo().without(this._scrollCompleteCallbacks, e);
    }
    cleanup() {
        ((this.acking = !1),
            this.updateStoreDimensionsDebounced.cancel(),
            this.updateVisibleMessagesDebounced.cancel(),
            this._automaticAnchorCallbacks.forEach((e) => this.removeAutomaticAnchorCallback(e)),
            (0, l9.Z5)(this.props.channel.id, this.props.windowId));
    }
}
n(667532);
var ic = n(149468),
    id = n(486227),
    iu = n(731738),
    ih = n(192308),
    im = n(832712),
    ig = n(913379),
    ip = n(440121),
    iA = n(754302),
    iC = n(632738),
    iE = n(544231),
    ix = n(349435),
    iI = n(665909),
    iS = n(62617);
function iy(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: i, size: s = 64 } = e,
        o = r.useMemo(() => (0, iS.H)({ width: s, height: s, intrinsicWidth: 64, intrinsicHeight: 64 }), [s]);
    return (0, a.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/8bebc44873d2e7c35f88dbb91386484816332e49b46e9379ef31b1fd9d01e85c.svg",
        className: (0, iS.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: i ?? "img",
    });
}
var ib = n(771800);
function i_(e) {
    let { header: t, description: n, onDismiss: l, buttons: i, dismissible: s = !0 } = e,
        o = r.useCallback(() => {
            l?.();
        }, [l]);
    return (0, a.jsxs)("div", {
        className: ib.HZ,
        children: [
            (0, a.jsxs)("div", {
                className: ib.Be,
                children: [
                    (0, a.jsx)(iy, { alt: "", size: 32 }),
                    (0, a.jsxs)("div", {
                        children: [
                            (0, a.jsx)(eU.D, { variant: "heading-sm/semibold", color: "text-strong", children: t }),
                            (0, a.jsx)(e_.E, { variant: "body-sm/normal", color: "text-strong", children: n }),
                        ],
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: ib.Uo,
                children: i?.map((e, t) =>
                    (0, a.jsx)(
                        eF.$,
                        { text: e.text, variant: e.variant ?? "secondary", onClick: e.onClick, size: "sm" },
                        t,
                    ),
                ),
            }),
            s
                ? (0, a.jsx)(eI.D, {
                      className: ib.b,
                      onClick: o,
                      role: "button",
                      "aria-label": eP.intl.string(eP.t.WAI6xu),
                      children: (0, a.jsx)(ew.XSmallIcon, { size: "md", color: "currentColor", className: ib.b }),
                  })
                : null,
        ],
    });
}
function ij(e) {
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
        ig.A.increment({ name: iu.K.SAFETY_WARNING_VIEW });
    }, []);
    let u = r.useCallback(() => {
        (c?.(),
            (0, iI._$)({ channelId: t, warningId: n, senderId: l, warningType: i, cta: iI.Wm.USER_BANNER_DISMISS }));
    }, [c, t, n, l, i]);
    return (0, a.jsx)(i_, { buttons: d, description: o, header: s, onDismiss: u });
}
var iv = n(477427);
function iT(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        s = [
            { title: eP.intl.string(eP.t.wSZfJR), description: eP.intl.string(eP.t.CRwzW5) },
            { title: eP.intl.string(eP.t.cmMUaB), description: eP.intl.string(eP.t.n6G1ue) },
            { title: eP.intl.string(eP.t["5SPKSy"]), description: eP.intl.string(eP.t.eyjeJQ) },
        ],
        o = r.useCallback(() => {
            (0, iE.xi)(t, [l]);
        }, [t, l]);
    function c(e) {
        (im.A.updateChannelOverrideSettings({
            guildId: null,
            channelId: t,
            settings: { muted: !0 },
            label: iv.fd.Muted,
        }),
            ip.A.showMuteSuccessToast(i, t),
            (0, iI._$)({ channelId: t, warningId: l, senderId: i, warningType: ix._j.LIKELY_ATO, cta: e }),
            o());
    }
    return (
        r.useEffect(() => {
            ((0, iI.mO)(el.HAw.SAFETY_WARNING_VIEWED, {
                channelId: t,
                warningId: l,
                senderId: i,
                warningType: ix._j.LIKELY_ATO,
            }),
                ig.A.increment({ name: iu.K.SAFETY_WARNING_VIEW }));
        }, [t, l, i]),
        (0, a.jsx)(ij, {
            channelId: t,
            warningId: l,
            senderId: i,
            warningType: ix._j.LIKELY_ATO,
            header: eP.intl.string(eP.t.R8UsiI),
            description: eP.intl.string(eP.t.lI8nQl),
            onDismiss: o,
            buttons: [
                {
                    text: eP.intl.string(eP.t.tC1pvL),
                    variant: "primary",
                    onClick: function () {
                        ((0, ih.mM)(async () => {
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
                                    description: eP.intl.string(eP.t["/uid3p"]),
                                    safetyTipRows: s.map((e, t) =>
                                        (0, a.jsx)(
                                            iA.B,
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
                                            iC.PQ,
                                            {
                                                title: eP.intl.string(eP.t.ftIK2A),
                                                description: eP.intl.string(eP.t.w2ve0t),
                                                buttonText: eP.intl.string(eP.t.ftIK2A),
                                                onButtonPress: () => {
                                                    (c(iI.Wm.USER_MODAL_MUTE), o());
                                                },
                                            },
                                            "likely-ato-mute",
                                        ),
                                    ],
                                    learnMore: (0, a.jsx)(eI.D, {
                                        onClick: () =>
                                            (0, iI._$)({
                                                channelId: t,
                                                warningId: l,
                                                senderId: i,
                                                warningType: ix._j.LIKELY_ATO,
                                                cta: iI.Wm.USER_MODAL_LEARN_MORE,
                                            }),
                                        children: (0, a.jsx)(eU.D, {
                                            variant: "heading-xs/medium",
                                            color: "text-link",
                                            children: eP.intl.format(eP.t.UkH122, {
                                                learnMoreLink:
                                                    "https://discord.com/safety/understanding-and-avoiding-common-scams",
                                            }),
                                        }),
                                    }),
                                });
                            };
                        }),
                            (0, iI._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: ix._j.LIKELY_ATO,
                                cta: iI.Wm.OPEN_MORE_TIPS,
                            }));
                    },
                },
                { text: eP.intl.string(eP.t.ftIK2A), onClick: () => c(iI.Wm.USER_BANNER_MUTE) },
            ],
        })
    );
}
var iN = n(905394),
    iM = n(866660);
function iR(e) {
    let { channel: t, scrollManager: n, flashKey: l } = e,
        i = r.useRef(null),
        { refocusSelectedConversation: s } = V(),
        o = (0, u.bG)([F.A], () => F.A.getConversation(t.id)),
        { isShifted: c } = (function (e) {
            let { bannerRef: t, scrollManager: n } = e,
                { bannerMeasurementRef: l } = V(),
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
                    (0, G.P7)(t.id, e);
                };
        }, [t.id]),
        null == o)
    )
        return null;
    let h = (0, a.jsx)("div", {
        ref: i,
        className: iM.A,
        children: (0, a.jsx)(eW, {
            channel: t,
            conversation: o,
            actionsShifted: c,
            onFocusToggle: s,
            suppressBorder: !0,
        }),
    });
    return null != l ? (0, a.jsx)(tn, { flashKey: l, className: iM.j, children: h }) : h;
}
var iD = n(495273),
    ik = n(885071),
    iL = n(176781),
    iP = n(314307),
    iO = n(463930),
    iU = n(442433),
    iG = n(793574),
    iw = n(688810),
    iF = n(967144),
    iH = n(342296),
    iB = n(209516);
function iK(e) {
    let { userId: t, channel: l, noUserFallback: i = null } = e,
        s = r.useRef(null),
        { analyticsLocations: o } = (0, iw.Ay)(iG.A.USERNAME),
        c = (0, u.bG)([lY.default], () => lY.default.getUser(t)),
        d = (0, u.bG)([n5.Ay], () => (null != t ? n5.Ay.getMember(l.guild_id, t) : null)),
        h = (0, iF.gn)(l.guild_id, t ?? void 0, d?.colorStrings ?? null);
    function m(e) {
        if (null == c) return null;
        (0, iU.L3)(e, async () => {
            let { default: e } = await Promise.all([
                n.e(926132),
                n.e(893190),
                n.e(146652),
                n.e(576432),
                n.e(451162),
                n.e(229787),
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
    let g = d?.nick ?? n6.Ay.getName(c) ?? "???",
        p = d?.colorString;
    return null == c
        ? i
        : (0, a.jsx)(iw.f5, {
              value: o,
              children: (0, a.jsx)(iH.A, {
                  targetElementRef: s,
                  user: c,
                  guildId: l.guild_id,
                  channelId: l.id,
                  roleId: d?.colorRoleId,
                  clickTrap: !0,
                  children: (e) =>
                      (0, a.jsx)(eI.D, {
                          ...e,
                          innerRef: s,
                          tag: "span",
                          onContextMenu: m,
                          children: (0, a.jsx)(e_.E, {
                              className: iB.e,
                              tag: "span",
                              variant: "body-md/semibold",
                              color: "text-strong",
                              children: (0, a.jsx)(iO.g, { name: g, colorString: p ?? null, colorStrings: h }),
                          }),
                      }),
              }),
          });
}
var iV = n(636107),
    iz = n(91172);
function iW(e) {
    let { channel: t } = e,
        n = (0, O.Ay)(t);
    return (0, a.jsxs)(iP.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)("div", {
                className: iz.P,
                children: (0, a.jsx)(iL.ClipsIcon, { size: "lg", color: q.A.colors.ICON_SUBTLE }),
            }),
            (0, a.jsx)(iP.cr, { children: n }),
            null != t.ownerId &&
                (0, a.jsx)(e_.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eP.intl.format(iV.default["UocED+"], {
                        usernameHook: (e, n) =>
                            (0, a.jsx)(iK, { userId: t.ownerId, channel: t, noUserFallback: null }, n),
                    }),
                }),
        ],
    });
}
var iq = n(433380),
    i$ = n(95701),
    iZ = n(808728),
    iJ = n(534890),
    iX = n(713654),
    iY = n(691060),
    iQ = n(376310),
    i0 = n(959717);
function i1(e) {
    let { appliedTags: t, setAppliedTags: n, wrap: l } = e,
        i =
            null != n
                ? (e) => {
                      t.has(e) && (t.delete(e), n(new Set(t)));
                  }
                : void 0;
    return (0, a.jsx)("div", {
        className: c()(i0._, { [i0.L]: l }),
        children: Array.from(t).map((e) =>
            (0, a.jsx)(iQ.Ay, { tag: e, onRemove: i, size: null == i ? iQ.Ay.Sizes.SMALL : iQ.Ay.Sizes.MEDIUM }, e.id),
        ),
    });
}
var i2 = n(151582);
function i3(e) {
    let { channel: t } = e,
        n = (0, iY.kt)(t),
        { firstMessage: l } = (0, u.cf)([tX.A], () => tX.A.getMessage(t.id)),
        i = new Set((0, iY.zt)(t, n)),
        s = (0, iX.gU)(t) ?? iJ.ChatIcon,
        r = (0, O.Ay)(t);
    return (0, a.jsxs)(iP.Ay, {
        channelId: t.id,
        className: i2.kL,
        children: [
            (0, a.jsx)("div", { className: i2.P0, children: (0, a.jsx)(s, { className: i2.Kk, strokeWidth: 1.75 }) }),
            (0, a.jsx)(iP.cr, { className: i2.wx, children: r }),
            null == l &&
                (0, a.jsx)(e_.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eP.intl.string(eP.t.mE3KJN),
                }),
            (0, a.jsx)(i1, { appliedTags: i, wrap: t.isModeratorReportChannel() }),
        ],
    });
}
var i4 = n(289873),
    i7 = n(682163),
    i5 = n(513461),
    i6 = n(654265),
    i8 = n(561446),
    i9 = n(881817);
function se(e) {
    let { joinRequest: t, guild: n } = e,
        l = (0, u.bG)([lY.default], () => lY.default.getUser(t.userId));
    return (0, a.jsxs)("div", {
        className: i9.I8,
        children: [
            (0, a.jsxs)("div", {
                className: i9.Ov,
                children: [
                    null != n &&
                        (0, a.jsxs)("div", {
                            className: i9.yB,
                            children: [
                                (0, a.jsx)(i7.Ay, { guild: n, active: !0, size: i7.Ay.Sizes.SMOL, className: i9.$f }),
                                (0, a.jsx)(eU.D, {
                                    variant: "heading-xs/semibold",
                                    color: "text-strong",
                                    children: n.name,
                                }),
                            ],
                        }),
                    null != l &&
                        (0, a.jsx)(eU.D, {
                            variant: "heading-xl/semibold",
                            color: "text-strong",
                            children: eP.intl.format(eP.t.jDV3i6, { username: l.globalName }),
                        }),
                ],
            }),
            t.formResponses
                ?.filter((e) => e.field_type !== i5.rX.TERMS)
                .map((e) => {
                    let t =
                        e.field_type === i5.rX.MULTIPLE_CHOICE && null != e.response
                            ? e.choices[e.response]
                            : e.response;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)("hr", { className: i9.g2 }),
                            (0, a.jsxs)("div", {
                                className: i9.fs,
                                children: [
                                    (0, a.jsx)(e_.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: e.label,
                                    }),
                                    (0, a.jsx)(e_.E, { variant: "body-md/medium", color: "text-strong", children: t }),
                                ],
                            }),
                        ],
                    });
                }),
        ],
    });
}
function st(e) {
    let { channel: t } = e,
        { loading: n, joinRequest: l, joinRequestGuild: i } = (0, i6.A)(t.id);
    return (0, a.jsx)(iP.Ay, {
        channelId: t.id,
        className: i9.kL,
        children:
            null != l && null != l.formResponses
                ? (0, a.jsxs)("div", {
                      className: i9.KJ,
                      children: [
                          (0, a.jsx)("div", { children: (0, a.jsx)(se, { guild: i, joinRequest: l }) }),
                          (0, a.jsx)(i8.A, { channelId: t.id, showProfile: !0 }),
                      ],
                  })
                : n
                  ? (0, a.jsx)(i4.y, {})
                  : null,
    });
}
var sn = n(825484),
    sl = n(241541),
    si = n(571694),
    ss = n(922301),
    sa = n(16371),
    sr = n(598104),
    so = n(396787),
    sc = n(117534);
function sd(e) {
    let { channel: t, children: n, className: l, editable: i, location: s } = e;
    return i
        ? (0, a.jsx)(ex.m, {
              position: "bottom",
              text: eP.intl.string(eP.t["0qPSMV"]),
              children: (0, a.jsxs)(eI.D, {
                  className: c()(sc.e, l),
                  onClick: () => (0, so.jv)(t.id, s),
                  children: [
                      n,
                      (0, a.jsx)("div", {
                          className: sc.Z,
                          children: (0, a.jsx)(tF.PencilIcon, { size: "xs", color: "currentColor" }),
                      }),
                  ],
              }),
          })
        : (0, a.jsx)("div", { className: l, children: n });
}
var su = n(73028),
    sh = n(142920),
    sm = n(151440);
function sg(e) {
    let t,
        { channel: n, children: l, user: i } = e,
        s = (0, u.bG)([v.Ay], () => v.Ay.useReducedMotion),
        o = (0, O.Ay)(n) ?? "",
        {
            avatarDecorationSrc: c,
            eventHandlers: d,
            isAnimating: h,
        } = (0, lM.A)({ userId: i?.id, size: lT._3.SIZE_80, animateOnHover: !0 }),
        [m, g] = r.useState(!1),
        p = r.useCallback(() => {
            (d.onMouseEnter(), g(!0));
        }, [d]),
        A = r.useCallback(() => {
            (d.onMouseLeave(), g(!1));
        }, [d]),
        f = !n.isMultiUserDM() && i?.displayNameStyles != null;
    return (0, a.jsxs)(iP.Ay, {
        channelId: n.id,
        onMouseEnter: p,
        onMouseLeave: A,
        children: [
            ((t = !s && h),
            n.isMultiUserDM()
                ? (0, a.jsx)(sd, {
                      channel: n,
                      editable: !0,
                      location: iG.A.EMPTY_GROUP_DM,
                      children: (0, a.jsx)(sr.A, { channel: n, size: lT._3.SIZE_80, animated: t, "aria-label": o }),
                  })
                : (0, a.jsx)(lN.eu, {
                      "aria-label": o,
                      size: lT._3.SIZE_80,
                      src: (0, si.Y)(n, 80, t),
                      avatarDecoration: c,
                  })),
            (0, a.jsx)(iP.cr, {
                children: f
                    ? (0, a.jsx)(sa.A, {
                          userName: o,
                          displayNameStyles: i?.displayNameStyles,
                          effectDisplayType: m ? ss.G.ANIMATED : ss.G.STATIC,
                          loop: !0,
                      })
                    : o,
            }),
            (0, a.jsx)(iP.j1, { children: l }),
            n.isMultiUserDM() &&
                (0, a.jsxs)(sn.e, {
                    className: sm.U,
                    children: [
                        (0, a.jsx)(sh.NE, { channel: n, text: eP.intl.string(eP.t.NB5DFD), icon: sl.GroupPlusIcon }),
                        (0, a.jsx)(eF.$, {
                            icon: tF.PencilIcon,
                            variant: "secondary",
                            text: eP.intl.string(eP.t["5Q9+/L"]),
                            "aria-label": eP.intl.string(eP.t["5Q9+/L"]),
                            onClick: () => (0, su.U)(n.id, iG.A.EMPTY_GROUP_DM),
                        }),
                    ],
                }),
        ],
    });
}
var sp = n(136722),
    sA = n(342952),
    sf = n(177953),
    sC = n(725570),
    sE = n(435183),
    sx = n(155718),
    sI = n(685374),
    sS = n(63104),
    sy = n(597367);
function sb(e) {
    let t,
        { className: n, children: l, verified: i, roleColor: s, roleName: r } = e;
    return (
        (t = i
            ? (0, a.jsx)(sS.A, { size: 12, color: s, className: sy.TS })
            : (0, a.jsx)("div", { className: sy.yY, style: { backgroundColor: s } })),
        (0, a.jsxs)("div", { className: c()(n, sy.JC), style: { "--custom-role-label-color": s }, children: [t, r, l] })
    );
}
var s_ = n(727419),
    sj = n(46054),
    sv = n(34457),
    sT = n(317525),
    sN = n(488926),
    sM = n(869685);
function sR(e) {
    let {
        className: t,
        roleColor: n,
        roleName: l,
        hasRemoveIcon: i = !1,
        onClick: s,
        disabled: r = !1,
        verified: o = !1,
    } = e;
    return (0, a.jsx)(eI.D, {
        className: c()(t, sM.x6, { [sM.r9]: r }),
        onClick: r ? void 0 : s,
        "aria-disabled": r,
        role: "button",
        children: (0, a.jsx)(sb, {
            className: sM.JC,
            roleColor: n,
            roleName: l,
            verified: o,
            children:
                i &&
                (0, a.jsx)(ew.XSmallIcon, {
                    size: "custom",
                    color: "currentColor",
                    height: 6,
                    width: 6,
                    className: sM.Tj,
                    colorClass: sM.eG,
                }),
        }),
    });
}
var sD = n(314040),
    sk = n(165648);
function sL(e) {
    let { channel: t } = e,
        [n, l] = r.useState(!1),
        i = (0, O.Ay)(t, !0),
        s = t.guild_id,
        o = (0, u.bG)([sT.A], () => (null != s ? sT.A.getSortedRoles(s) : void 0)),
        d = (0, u.bG)([lY.default, t5.A], () => lY.default.getUser(t5.A.getGuild(s)?.ownerId)),
        h = r.useMemo(() => (null != o ? o.filter((e) => !(0, sv.Oy)(e)) : []), [o]),
        m = r.useMemo(
            () =>
                lo()(h)
                    .filter((e) => {
                        if (null == s) return !1;
                        let n = sN.aH({ forceRoles: { [e.id]: e }, context: t });
                        return sp.X8(n, sp.kg(el.xBc.ADMINISTRATOR, el.xBc.VIEW_CHANNEL));
                    })
                    .value(),
            [t, s, h],
        ),
        g = (0, u.yK)(
            [lY.default],
            () => {
                let e = {};
                for (let n of (null != d && (e[d.id] = d), Object.values(t.permissionOverwrites))) {
                    if (n.type !== sx.r2.MEMBER || null != e[n.id]) continue;
                    let t = lY.default.getUser(n.id);
                    null != t && (e[t.id] = t);
                }
                return lo()(e)
                    .filter((e) => {
                        let n = sN.$3({ permission: el.xBc.ADMINISTRATOR, user: e, context: t }),
                            l = t.permissionOverwrites[e.id] ?? sN.x3,
                            i = sp.zy(l.allow, el.xBc.VIEW_CHANNEL);
                        return n || i;
                    })
                    .value();
            },
            [t, d],
        ),
        p = tf.A.can(el.xBc.MANAGE_CHANNELS, t) || tf.A.can(el.xBc.MANAGE_ROLES, t),
        A = (0, u.bG)([t5.A, tf.A], () => {
            let e = t5.A.getGuild(s);
            return null != e && tf.A.canAccessGuildSettings(e) && tf.A.canAccessMemberSafetyPage(e);
        }),
        f = r.useCallback(() => l(!1), []);
    return (0, a.jsxs)(iP.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)(iP.WK, { locked: !0, channelType: t.type }),
            (0, a.jsx)(iP.cr, { children: eP.intl.format(eP.t.I3R7Vn, { channelName: i }) }),
            (0, a.jsx)(iP.j1, {
                className: sk.PT,
                children: eP.intl.format(eP.t.QuwqjG, {
                    channelName: i,
                    topicHook: () => sj.A.parseTopic(t.topic, !0, { channelId: t.id }),
                }),
            }),
            p
                ? (0, a.jsxs)("div", {
                      className: sD.$x,
                      children: [
                          (0, a.jsx)(eF.$, {
                              size: "sm",
                              variant: "secondary",
                              text: eP.intl.string(eP.t.dMJ3Y6),
                              onClick: () => l(!0),
                              icon: sf.GroupIcon,
                          }),
                          (0, a.jsx)(eF.$, {
                              size: "sm",
                              variant: "secondary",
                              text: eP.intl.string(eP.t["3gUsJb"]),
                              onClick: function () {
                                  sE.Ay.open(t.id);
                              },
                              icon: tF.PencilIcon,
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: sD.ol,
                children: [
                    (function () {
                        if (1 !== g.length || m.length > 0)
                            return (0, a.jsx)(sA.A, { guildId: t.guild_id, className: sD.HD, maxUsers: 5, users: g });
                        let e = g[0],
                            n = n6.Ay.getName(e);
                        return (0, a.jsxs)("div", {
                            className: sD.HD,
                            children: [
                                (0, a.jsx)(lN.eu, {
                                    src: e.getAvatarURL(t.guild_id, 24),
                                    "aria-label": n,
                                    size: lT._3.SIZE_24,
                                }),
                                (0, a.jsx)(e_.E, {
                                    tag: "span",
                                    className: sD.Jk,
                                    variant: "body-md/normal",
                                    children: n,
                                }),
                                "\xa0",
                                (0, a.jsx)(e_.E, {
                                    tag: "span",
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    children: eP.intl.string(eP.t.rt0ERW),
                                }),
                            ],
                        });
                    })(),
                    m.map((e, n) => {
                        let l = e.colorString ?? el.TpD,
                            i = e.tags?.guild_connections !== void 0;
                        return A
                            ? (0, a.jsx)(
                                  sR,
                                  {
                                      className: c()(sD.JC, { [sD.HV]: n === m.length - 1 }),
                                      roleName: e.name,
                                      roleColor: l,
                                      verified: i,
                                      onClick: () => {
                                          (s_.A.open(t.guild_id, el.BEX.MEMBERS), s_.A.selectRole(e.id));
                                      },
                                  },
                                  e.id,
                              )
                            : (0, a.jsx)(
                                  sb,
                                  {
                                      className: c()(sD.JC, { [sD.HV]: n === m.length - 1 }),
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
                ? (0, a.jsx)(sC.aF, {
                      renderModal: (e) =>
                          (0, a.jsx)(sI.default, { ...e, onClose: () => (f(), e.onClose()), channelId: t.id }),
                      onCloseRequest: () => l(!1),
                  })
                : null,
        ],
    });
}
var sP = n(270171);
function sO(e) {
    let { channel: t } = e,
        n = (0, O.Ay)(t, !0),
        l = (0, u.bG)([tf.A], () => tf.A.can(el.xBc.MANAGE_CHANNELS, t) && i$.bk.has(t.type));
    return (0, a.jsxs)(iP.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)(iP.WK, { channelType: t.type }),
            (0, a.jsx)(iP.cr, { children: eP.intl.format(eP.t.I3R7Vn, { channelName: n }) }),
            (0, a.jsx)(iP.j1, {
                className: sk.PT,
                children: eP.intl.format(eP.t.pYMVRT, {
                    channelName: n,
                    topicHook: () => sj.A.parseTopic(t.topic, !0, { channelId: t.id }),
                }),
            }),
            l
                ? (0, a.jsx)("div", {
                      className: sP.U,
                      children: (0, a.jsx)(eF.$, {
                          size: "sm",
                          variant: "secondary",
                          text: eP.intl.string(eP.t["3gUsJb"]),
                          onClick: () => {
                              sE.Ay.open(t.id);
                          },
                          icon: tF.PencilIcon,
                      }),
                  })
                : null,
        ],
    });
}
var sU = n(909833);
function sG(e) {
    let { channel: t } = e,
        { threadMetadata: n } = t;
    return null == n
        ? (0, a.jsx)("div", { style: { marginTop: -8 } })
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(e_.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      children: (0, a.jsx)("div", {
                          className: sU.VA,
                          children: eP.intl.format(eP.t.imPXd5, {
                              usernameHook: (e, n) =>
                                  (0, a.jsx)(
                                      iK,
                                      {
                                          userId: t.ownerId,
                                          channel: t,
                                          noUserFallback: (0, a.jsx)("span", {
                                              className: c()(sU.eM, sU.sL),
                                              children: "???",
                                          }),
                                      },
                                      n,
                                  ),
                          }),
                      }),
                  }),
                  t.type === el.rbe.PRIVATE_THREAD
                      ? (0, a.jsx)(e_.E, {
                            variant: "body-md/normal",
                            color: "text-default",
                            children: eP.intl.string(eP.t["1awbZG"]),
                        })
                      : null,
              ],
          });
}
function sw(e) {
    let { channel: t } = e,
        n = (0, iX.gU)(t) ?? tG.ThreadIcon,
        l = (0, O.Ay)(t);
    return (0, a.jsxs)(iP.Ay, {
        channelId: t.id,
        children: [
            (0, a.jsx)("div", { className: sU.P0, children: (0, a.jsx)(n, { className: sU.Kk }) }),
            (0, a.jsx)(iP.cr, { children: l }),
            (0, a.jsx)(sG, { channel: t }),
        ],
    });
}
var sF = n(302125),
    sH = n(321404),
    sB = n(957283),
    sK = n(436726);
function sV() {
    return (0, a.jsx)("div", {
        className: sK.k,
        children: (0, a.jsx)(e_.E, {
            variant: "body-md/normal",
            color: "text-muted",
            className: sK.Q,
            children: eP.intl.string(eP.t.eeJvfA),
        }),
    });
}
var sz = n(959698),
    sW = n(404938),
    sq = n(933958),
    s$ = n(988534),
    sZ = n(851767);
function sJ(e) {
    return (0, u.bG)([sZ.A], () => (null !== e ? sZ.A.getUserProfile(e ?? "")?.application : void 0)) ?? void 0;
}
var sX = n(260498),
    sY = n(5960),
    sQ = n(32639),
    s0 = n(712440),
    s1 = n(733110),
    s2 = n(543465),
    s3 = n(308528),
    s4 = n(928658),
    s7 = n(978914),
    s5 = n(977347);
function s6(e) {
    let { channel: t, user: n } = e,
        l = !0 === n.bot,
        {
            message: i,
            isReportable: s,
            isLoaded: o,
        } = (function (e, t, n) {
            let l,
                i =
                    (l = (0, u.bG)([nT.A], () => nT.A.getRelationshipType(t), [t])) === el.eA$.NONE ||
                    l === el.eA$.BLOCKED ||
                    l === el.eA$.PENDING_INCOMING,
                s = sJ(n ? t : null),
                a = !0 === (0, sY.A)(n ? (s?.id ?? t) : null, n),
                r = n ? !a : i,
                o = (0, s5.D)(e.id, t),
                { message: c, loaded: d, error: h } = (0, s7.I)(e, { enabled: r }),
                m = o ?? (c?.author?.id === t ? c : null);
            return { message: m, isReportable: r, isLoaded: null != m || d || h };
        })(t, n.id, l),
        { channelId: c } = (0, sB.N)(),
        d = t.id === c,
        h = !nl.Fr && !d,
        m = r.useCallback(() => {
            null != i &&
                (0, s4.b8)(i, () => {
                    s3.A.closePrivateChannel(t.id, h);
                });
        }, [t.id, i, h]);
    return !s || (null == i && o)
        ? null
        : (0, a.jsx)(eF.$, {
              size: "sm",
              variant: "critical-primary",
              disabled: null == i,
              onClick: m,
              text: eP.intl.string(eP.t.HHZmDn),
          });
}
var s8 = n(258576);
function s9(e) {
    let { channel: t } = e,
        l = (0, u.bG)([s2.Ay], () => s2.Ay.isChannelMuted(null, t.id));
    return (0, a.jsx)(eF.$, {
        variant: l ? "secondary" : "critical-primary",
        text: l ? eP.intl.string(eP.t.YqAjXy) : eP.intl.string(eP.t.w4m945),
        onClick: function () {
            (0, ih.mM)(async () => {
                let { default: e } = await n.e(499312).then(n.bind(n, 259763));
                return (n) => (0, a.jsx)(e, { channelId: t.id, ...n });
            });
        },
    });
}
function ae(e) {
    let { application: t, project: n } = e;
    return (0, a.jsx)(eF.$, {
        variant: "secondary",
        text: eP.intl.string(s8.default.jMMrDM),
        onClick: () => (0, sQ.A)(n, t.id),
    });
}
function at(e) {
    let { channel: t, application: n, oauth2Token: l } = e,
        i = (0, u.bG)([sq.Ay], () => sq.Ay.getSelfEmbeddedActivities());
    function s() {
        s0.A.delete(l.id);
        let e = i.get(n.id);
        null != e && (0, s$.d)({ location: e.location, applicationId: n.id });
    }
    return (0, a.jsx)(eF.$, {
        variant: "secondary",
        text: eP.intl.string(eP.t.xUqheM),
        onClick: () => {
            ((0, ih.qf)((e) =>
                (0, a.jsx)(sW.a, {
                    title: eP.intl.string(eP.t["DT39A+"]),
                    subtitle: eP.intl.formatToPlainString(eP.t.QWGvxA, { applicationName: n.name }),
                    actions: [
                        { text: eP.intl.string(eP.t["ETE/oC"]), variant: "secondary", onClick: e.onClose },
                        {
                            text: eP.intl.string(eP.t.xUqheM),
                            variant: "critical-primary",
                            onClick: () => {
                                (s(), e.onClose());
                            },
                        },
                    ],
                    ...e,
                }),
            ),
                t6.default.track(el.HAw.APP_MANAGE_CTA_CLICKED, {
                    application_id: n.id,
                    channel_id: t.id,
                    channel_type: t.type,
                }));
        },
    });
}
function an(e) {
    var t, n;
    let l,
        i,
        { channel: s, user: o } = e,
        c = sJ(o?.id ?? ""),
        { authorizedAppToken: d, authorizedAppsFetchState: h } = (0, u.cf)([s1.A], () => ({
            authorizedAppToken: s1.A.getNewestTokenForApplication(c?.id),
            authorizedAppsFetchState: s1.A.getFetchState(),
        })),
        { isOwned: m, project: g } =
            ((t = c?.id),
            (n = o.bot),
            (l = (0, sY.A)(t, n)),
            (i = (0, u.bG)([sX.Ay], () => (!0 === l && null != t ? sX.Ay.findProjectByApplicationId(t) : null), [
                l,
                t,
            ])),
            { isOwned: l, project: i });
    return (r.useEffect(() => {
        o.bot && h === s1.FetchState.NOT_FETCHED && s0.A.fetch();
    }, [o.bot, h]),
    o.bot && null != c && (null != d || null != g))
        ? (0, a.jsxs)(sn.e, {
              size: "sm",
              children: [
                  (0, a.jsx)(s9, { channel: s }),
                  null != g
                      ? (0, a.jsx)(ae, { application: c, project: g })
                      : null != d && !1 === m
                        ? (0, a.jsx)(at, { application: c, channel: s, oauth2Token: d })
                        : null,
                  (0, a.jsx)(s6, { channel: s, user: o }),
              ],
          })
        : (0, a.jsx)(sn.e, { size: "sm", children: (0, a.jsx)(s6, { channel: s, user: o }) });
}
var al = n(692617),
    ai = n(917445),
    as = n(100663),
    aa = n(518477),
    ar = n(976926);
function ao(e) {
    let { userId: t, channelId: n, showDivider: l = !1, compact: i = !1 } = e,
        s = (0, u.bG)([sZ.A], () => sZ.A.getMutualGuilds(t), [t]),
        o = lY.default.getUser(t);
    r.useEffect(() => {
        null == s && null != o && (0, ai.A)(t, o.getAvatarURL(null, 80), { withMutualGuilds: !0 });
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
              className: c()(ar.kL, l ? ar.yF : null),
              children: (0, a.jsx)(e_.E, {
                  color: "text-default",
                  variant: "body-sm/normal",
                  children: eP.intl.string(eP.t.zjVh8h),
              }),
          })
        : (0, a.jsxs)(eI.D, {
              className: c()(ar.kL, ar.vk, { [ar.yF]: l }),
              onClick: function () {
                  (0, as.openUserProfileModal)({
                      userId: t,
                      channelId: n,
                      tabSection: aa.RP.MUTUAL_GUILDS,
                      sourceAnalyticsLocations: [iG.A.DM_CHANNEL],
                  });
              },
              children: [
                  (0, a.jsx)(al.A, {
                      guilds: d,
                      maxGuilds: 3,
                      size: i ? i7.Ay.Sizes.SMOL : i7.Ay.Sizes.SMALLER,
                      hideOverflowCount: !0,
                  }),
                  (0, a.jsx)(e_.E, {
                      className: ar.NI,
                      variant: "body-sm/normal",
                      children: eP.intl.format(eP.t.eE3oep, { count: s.length }),
                  }),
              ],
          });
}
var ac = n(49229),
    ad = n(327166),
    au = n(390848),
    ah = n(156328);
function am(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eF.$, {
        size: "sm",
        variant: "secondary",
        onClick: async function () {
            (await ac.A.blockUser(t, { location: el.liQ.DM_CHANNEL }), ip.A.showBlockSuccessToast(t));
        },
        text: eP.intl.string(eP.t.l4Emac),
    });
}
function ag(e) {
    let { userId: t, showingBanner: n, variant: l = "primary", label: i } = e,
        s = (0, ad.D)(t, i),
        r = (0, u.bG)([nT.A], () => nT.A.getRelationshipType(t), [t]),
        o = (0, u.bG)([nT.A], () => nT.A.getOriginApplicationId(t), [t]),
        { acceptFriendRequest: c } = (0, au.I)({
            userId: t,
            applicationId: o,
            isGameRelationship: !1,
            location: el.liQ.DM_CHANNEL,
        });
    return n
        ? null
        : (0, a.jsx)(eF.$, {
              variant: l,
              onClick: function () {
                  r === el.eA$.PENDING_INCOMING
                      ? c()
                      : ac.A.addRelationship({ userId: t, context: { location: el.liQ.DM_CHANNEL } });
              },
              text: s,
          });
}
function ap(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eF.$, {
        variant: "secondary",
        onClick: function () {
            ac.A.removeFriend(t, { location: el.liQ.DM_CHANNEL });
        },
        text: eP.intl.string(eP.t.cvSt1J),
    });
}
function aA(e) {
    let { userId: t } = e;
    return (0, a.jsx)(eF.$, {
        variant: "secondary",
        onClick: function () {
            ac.A.unblockUser(t, { location: el.liQ.DM_CHANNEL });
        },
        text: eP.intl.string(eP.t.XyHpKH),
    });
}
function af(e) {
    let { channel: t, user: n, showingBanner: l } = e,
        i = (0, u.bG)([nT.A], () => nT.A.getOriginApplicationId(n.id), [n.id]),
        { acceptFriendRequest: s } = (0, au.I)({
            userId: n.id,
            applicationId: i,
            isGameRelationship: !1,
            location: el.liQ.DM_CHANNEL,
        });
    return (0, a.jsxs)("div", {
        className: ah.K,
        children: [
            (0, a.jsx)(e_.E, {
                color: "text-default",
                variant: "body-sm/normal",
                children: eP.intl.format(eP.t.uIomXw, { username: n6.Ay.getName(n) }),
            }),
            (0, a.jsxs)(sn.e, {
                size: "sm",
                children: [
                    (0, a.jsx)(eF.$, { variant: "primary", onClick: s, text: eP.intl.string(eP.t["+WbSn5"]) }),
                    (0, a.jsx)(eF.$, {
                        variant: "secondary",
                        onClick: function () {
                            ac.A.cancelFriendRequest(n.id, { location: el.liQ.DM_CHANNEL });
                        },
                        text: eP.intl.string(eP.t.rQSndv),
                    }),
                    (0, a.jsx)(am, { userId: n.id }),
                    l ? null : (0, a.jsx)(s6, { channel: t, user: n }),
                ],
            }),
        ],
    });
}
function aC(e) {
    let t,
        {
            channel: n,
            user: l,
            showingBanner: i,
            addFriendVariant: s = "primary",
            addFriendLabel: r,
            compactPendingIncoming: o = !1,
        } = e,
        c = (0, u.bG)([nT.A], () => nT.A.getRelationshipType(l.id), [l.id]);
    if (c === el.eA$.PENDING_INCOMING && !o) return (0, a.jsx)(af, { channel: n, user: l, showingBanner: i });
    switch (c) {
        case el.eA$.NONE:
        case el.eA$.PENDING_INCOMING:
            l.bot || (t = (0, a.jsx)(ag, { userId: l.id, showingBanner: i, variant: s, label: r }));
            break;
        case el.eA$.FRIEND:
            t = (0, a.jsx)(ap, { userId: l.id });
            break;
        case el.eA$.BLOCKED:
            t = (0, a.jsx)(aA, { userId: l.id });
            break;
        case el.eA$.PENDING_OUTGOING:
            t = (0, a.jsx)(eF.$, { variant: "primary", disabled: !0, text: eP.intl.string(eP.t.xMH6vD) });
            break;
        default:
            t = null;
    }
    let d = c !== el.eA$.BLOCKED;
    return (0, a.jsxs)(sn.e, {
        size: "sm",
        children: [t, d ? (0, a.jsx)(am, { userId: l.id }) : null, i ? null : (0, a.jsx)(s6, { channel: n, user: l })],
    });
}
var aE = n(190857),
    ax = n(138298),
    aI = n(799704);
function aS(e) {
    let { channel: t, user: n } = e,
        l = r.useCallback(() => {
            (0, ev.P0)({ text: eP.intl.string(eP.t.a2j0hv), variant: "critical" });
        }, []),
        i = r.useCallback(() => {
            ax.A.closeChannelSidebar(aI.fe);
        }, []),
        s = r.useCallback(() => {
            ax.A.closeChannelSidebar(aI.fe);
        }, []),
        {
            acceptMessageRequest: o,
            rejectMessageRequest: c,
            isAcceptLoading: d,
            isRejectLoading: u,
            isOptimisticAccepted: h,
            isOptimisticRejected: m,
        } = (0, aE.t)({ user: lY.default.getUser(n.id), onError: l, onAcceptSuccess: s, onRejectSuccess: i }),
        g = d || u || h || m;
    return (0, a.jsxs)(sn.e, {
        size: "sm",
        children: [
            (0, a.jsx)(eF.$, {
                variant: "primary",
                disabled: g,
                onClick: () => o(t.id),
                loading: d,
                text: eP.intl.string(eP.t.Kz8Pwr),
            }),
            (0, a.jsx)(eF.$, {
                variant: "secondary",
                disabled: g,
                onClick: () => c(t.id),
                loading: u,
                text: eP.intl.string(eP.t.B2nygW),
            }),
            (0, a.jsx)(s6, { channel: t, user: n }),
        ],
    });
}
var ay = n(693833);
function ab(e) {
    var t;
    let n,
        { channel: l, user: i, showingBanner: s } = e,
        { channelId: r } = (0, sB.N)(),
        o = (0, u.bG)([nT.A], () => nT.A.getRelationshipType(i.id), [i.id]),
        c = l.id === r,
        d = (0, sH.c)(l.id),
        h =
            ((t = l.id),
            (0, u.bG)(
                [eA.A],
                () => {
                    var e;
                    return (e = eA.A.getMessages(t)).ready && 0 === e.length && !e.hasMoreBefore && !e.hasMoreAfter;
                },
                [t],
            )),
        m = !0 === i.bot,
        g = i.isNonUserBot(),
        p = (0, sz.U)(),
        A = ay.n;
    return (
        g
            ? (n = null)
            : p
              ? ((n = (0, a.jsx)(aC, {
                    channel: l,
                    user: i,
                    showingBanner: s,
                    addFriendVariant: "active",
                    addFriendLabel: eP.intl.string(eP.t["PMsq/b"]),
                    compactPendingIncoming: !0,
                })),
                (A = ay.O))
              : c && d
                ? (n = (0, a.jsx)(aS, { channel: l, user: i }))
                : m
                  ? (n = (0, a.jsx)(an, { channel: l, user: i }))
                  : ((n = (0, a.jsx)(aC, { channel: l, user: i, showingBanner: s })),
                    o === el.eA$.PENDING_INCOMING && (A = ay.O)),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)("div", {
                    className: A,
                    children: [
                        (0, a.jsx)(ao, { userId: i.id, channelId: l.id, showDivider: A !== ay.O, compact: p }),
                        n,
                    ],
                }),
                d && h ? (0, a.jsx)(sV, {}) : null,
            ],
        })
    );
}
var a_ = n(746080),
    aj = n(221851);
function av(e) {
    let { canManageRoles: t, channel: n } = e,
        l = t && (0, iD.Ae)(n),
        i = (0, u.bG)([iZ.A], () => null != n.guild_id && n === iZ.A.getDefaultChannel(n.guild_id), [n]);
    if ((0, ik.A)(n.id)) return null;
    if (n.isForumPost()) return (0, a.jsx)(i3, { channel: n });
    if (n.isMediaThread()) return (0, a.jsx)(iW, { channel: n });
    if (i$.Le.has(n.type)) return (0, a.jsx)(sw, { channel: n });
    if (i) return (0, a.jsx)(sF.A, { channel: n });
    else if (l) return (0, a.jsx)(sL, { channel: n });
    return (0, a.jsx)(sO, { channel: n });
}
function aT(e) {
    let { channel: t, showingBanner: n } = e,
        l = (0, O.Ay)(t),
        { type: i } = t,
        s = (0, u.bG)([lY.default], () => (t.isPrivate() ? lY.default.getUser(t.getRecipientId()) : null)),
        r = n6.Ay.useUserTag(s),
        { canManageRoles: o, canReadMessageHistory: c } = (0, u.cf)([tf.A], () => ({
            canManageRoles: tf.A.can(el.xBc.MANAGE_ROLES, t),
            canReadMessageHistory: tf.A.can(el.xBc.READ_MESSAGE_HISTORY, t),
        }));
    if (t.isSystemDM()) return (0, a.jsx)(sg, { channel: t, children: eP.intl.string(eP.t.Rzvnig) });
    if (i === el.rbe.DM)
        return (0, a.jsxs)(sg, {
            channel: t,
            user: s,
            children: [
                null == s || s.isProvisional
                    ? null
                    : (0, a.jsx)(eU.D, { variant: "heading-xl/medium", className: aj.SX, children: r }),
                eP.intl.format(eP.t["Qvg+6+"], { username: l }),
                s?.isProvisional ? (0, a.jsx)(iq.Y, { userId: s.id }) : null,
                null != s ? (0, a.jsx)(ab, { channel: t, user: s, showingBanner: n }) : null,
            ],
        });
    if (t.isMultiUserDM())
        if (t.isManaged())
            return (0, a.jsxs)(iP.Ay, {
                channelId: t.id,
                children: [
                    (0, a.jsx)(iP.cr, { children: eP.intl.format(eP.t.I3R7Vn, { channelName: l }) }),
                    (0, a.jsx)(iP.j1, { children: eP.intl.string(eP.t.M8Ao6I) }),
                ],
            });
        else if (t.hasFlag(a_.lx.IS_JOIN_REQUEST_INTERVIEW_CHANNEL)) return (0, a.jsx)(st, { channel: t });
        else return (0, a.jsx)(sg, { channel: t, children: eP.intl.format(eP.t.MFwcqO, { name: l }) });
    return c
        ? (0, a.jsx)(av, { channel: t, canManageRoles: o })
        : (0, a.jsx)(iP.Ay, {
              channelId: t.id,
              children: (0, a.jsx)(iP.j1, { children: eP.intl.format(eP.t.hPVEQG, { channelName: l }) }),
          });
}
var aN = n(506774),
    aM = n(933832),
    aR = n(782603),
    aD = n(408278),
    ak = n(763175),
    aL = n(56562),
    aP = n(765671),
    aO = n(304072),
    aU = n(265072),
    aG = n(164636),
    aw = n(696986),
    aF = n(147036),
    aH = n(975571),
    aB = n(36491),
    aK = n(953727);
function aV(e) {
    let { width: t = 45, height: n = 46, ...l } = e;
    return (0, a.jsxs)("svg", {
        ...(0, aK.A)(l),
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
var az = n(201001);
function aW(e) {
    let { threadId: t } = e,
        n = (0, aG.bG)([e7.A], () => e7.A.getChannel(t)),
        l = (0, aG.bG)([e7.A], () => e7.A.getChannel(n?.parent_id)),
        i = r.useCallback(() => {
            null != n &&
                null != l &&
                ((0, ic.zV)(el.HAw.MEDIA_POST_SHARE_PROMPT_CLICKED, { media_post_id: n.id }),
                (0, eD.C)((0, aF.af)(n, l)));
        }, [n, l]);
    return (0, a.jsxs)("div", {
        className: az.BQ,
        children: [
            (0, a.jsx)(aV, {}),
            (0, a.jsxs)("div", {
                className: az.BB,
                children: [
                    (0, a.jsx)(e_.E, {
                        variant: "body-md/semibold",
                        color: "text-strong",
                        children: eP.intl.string(eP.t["5uAO7d"]),
                    }),
                    (0, a.jsx)(e_.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: eP.intl.format(eP.t.WnfPV3, {
                            helpArticleUrl: aH.A.getCreatorSupportArticleURL(el.MVz.MEDIA_CHANNEL),
                        }),
                    }),
                    (0, a.jsx)(aw.h, { size: 4 }),
                    (0, a.jsx)(eF.$, {
                        text: eP.intl.string(eP.t.C5UQC9),
                        variant: "primary",
                        icon: eM.LinkIcon,
                        onClick: i,
                    }),
                ],
            }),
            (0, a.jsx)(eI.D, {
                className: az.b,
                onClick: function () {
                    (0, aB.sF)(t);
                },
                "aria-label": eP.intl.string(eP.t["0+xZH0"]),
                children: (0, a.jsx)(ew.XSmallIcon, { color: "currentColor", size: "xs" }),
            }),
        ],
    });
}
var aq = n(505527),
    a$ = n(467073),
    aZ = n(960538),
    aJ = n(604121),
    aX = n(31717),
    aY = n(988904);
function aQ() {
    return n
        .e(515423)
        .then(n.t.bind(n, 155147, 19))
        .then((e) => {
            let { default: t } = e;
            return t;
        });
}
function a0(e) {
    return (
        T.h.subscribe("DRAFT_CHANGE", e),
        T.h.subscribe("DRAFT_SAVE", e),
        T.h.subscribe("DRAFT_CLEAR", e),
        () => {
            (T.h.unsubscribe("DRAFT_CHANGE", e), T.h.unsubscribe("DRAFT_SAVE", e), T.h.unsubscribe("DRAFT_CLEAR", e));
        }
    );
}
let a1 = r.memo(function (e) {
    var t;
    let { channel: n, isLastItem: l } = e,
        i = (0, u.bG)([v.Ay], () => v.Ay.useReducedMotion),
        s = (0, u.bG)([tf.A], () => tf.A.can(el.xBc.SEND_MESSAGES_IN_THREADS, n)),
        o = (0, th.s5)(n),
        c = (0, u.bG)([ed.default], () => ed.default.getId()),
        d = ((t = n.id), r.useSyncExternalStore(a0, () => "" !== aX.A.getDraft(t, aX.C.ChannelMessage)));
    return l
        ? !s || o || d || n.ownerId === c
            ? null
            : (0, a.jsxs)("div", {
                  className: aY.aP,
                  children: [
                      (0, a.jsx)(aJ.a, { importData: aQ, shouldAnimate: !i, className: aY.lY, loop: 2 }),
                      (0, a.jsxs)("div", {
                          className: aY.FS,
                          children: [
                              (0, a.jsx)(eU.D, {
                                  variant: "heading-sm/semibold",
                                  children: eP.intl.string(eP.t.OmBThA),
                              }),
                              (0, a.jsx)(e_.E, {
                                  variant: "body-sm/normal",
                                  color: "text-default",
                                  children: eP.intl.string(eP.t.zcs5ko),
                              }),
                          ],
                      }),
                  ],
              })
        : (0, a.jsx)("div", { className: aY.yF });
});
var a2 = n(367790),
    a3 = n(30492),
    a4 = n(226698),
    a7 = n(374710),
    a5 = n(715757),
    a6 = n(390897),
    a8 = n(862482),
    a9 = n(215026),
    re = n(778858),
    rt = n(964486),
    rn = n(351001),
    rl = n(400528);
function ri(e) {
    let { text: t, icon: n, onClick: l, disabled: i, submitting: s } = e;
    return (0, a.jsx)(ex.m, {
        __unsupportedReactNodeAsText: t ?? void 0,
        children: (0, a.jsx)(aD.K, {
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
var rs = n(964079),
    ra = n(145530),
    rr = n(905499),
    ro = n(406810),
    rc = n(991982),
    rd = n(838111),
    ru = n(870136);
function rh(e) {
    let { channel: t, message: l, snapshot: i } = e,
        { moderatorReport: s } = i,
        o = s?.reported_user_id,
        c = (0, u.bG)([lY.default], () => (null != o ? lY.default.getUser(o) : null)),
        d = (0, u.bG)([t5.A], () => t5.A.getGuild(t.guild_id));
    (0, a5.ml)(l);
    let h = (function (e) {
            let { channel: t, user: l, guild: i } = e,
                s = (0, u.bG)([rl.A], () => null != l && rl.A.isUserBanned(l.id)),
                o = null != l && null == s,
                [c, d] = r.useState(o),
                h = (0, u.bG)([tf.A], () => null != l && null != i && (0, rn.fJ)(l, i, [tf.A]));
            if (
                ((0, rt.Ay)(() => {
                    o && re.A.searchGuildBans(t.guild_id, void 0, [l?.id]).finally(() => d(!1));
                }),
                !h)
            )
                return null;
            let m = !0 === s ? eP.intl.string(rs.default.dpfwQ1) : eP.intl.string(rs.default.ASv23S),
                g = `ban-user-${l?.id}`;
            return (0, a.jsx)(
                ri,
                {
                    text: m,
                    icon: a9.HammerIcon,
                    onClick: function () {
                        null != l &&
                            (0, ih.mM)(async () => {
                                let { default: e } = await Promise.all([n.e(420282), n.e(802504)]).then(
                                    n.bind(n, 333179),
                                );
                                return (n) => (0, a.jsx)(e, { ...n, guildId: t.guild_id, user: l, modReportId: t.id });
                            });
                    },
                    disabled: !0 === s || c,
                    submitting: c,
                    color: a8.$n.Colors.RED,
                },
                g,
            );
        })({ channel: t, user: c, guild: d }),
        m = (function (e) {
            let { channel: t, user: l, guild: i } = e,
                s = (0, u.bG)([tf.A], () => null != l && null != i && (0, rn.KX)(l, i, [tf.A])),
                r = (0, u.bG)([n5.Ay], () => null == l || null == n5.Ay.getMember(t.guild_id, l.id));
            if (!s) return null;
            let o = r ? eP.intl.string(rs.default.Ux67nW) : eP.intl.string(rs.default["snp/lJ"]),
                c = `kick-user-${l?.id}`;
            return (0, a.jsx)(
                ri,
                {
                    text: o,
                    icon: rr.UserMinusIcon,
                    onClick: function () {
                        null != l &&
                            (0, ih.mM)(async () => {
                                let { default: e } = await Promise.all([
                                    n.e(304350),
                                    n.e(253335),
                                    n.e(916758),
                                    n.e(929792),
                                    n.e(356664),
                                    n.e(807476),
                                    n.e(967874),
                                    n.e(479971),
                                    n.e(736621),
                                    n.e(376675),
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
                    s = (0, u.bG)([tf.A], () => null != n && null != l && (0, rn.Kd)(n, l, [tf.A])),
                    { messageReference: r } = t,
                    o = (0, u.bG)([eA.A], () => (null != r ? eA.A.getMessage(r.channel_id, r.message_id) : null)),
                    c = (0, u.bG)([e7.A], () => (null != o ? e7.A.getChannel(o.channel_id) : null)),
                    d = (0, u.bG)([e7.A], () => e7.A.getChannel(i.id)?.isArchivedThread() ?? !1);
                if (!s) return null;
                let h = null == o ? eP.intl.string(rs.default["0IZbwC"]) : eP.intl.string(rs.default.Uj6oD4),
                    m = null == o,
                    g = `delete-message-${t.id}`;
                return (0, a.jsx)(
                    ri,
                    {
                        text: h,
                        icon: tV.TrashIcon,
                        onClick: function () {
                            null != c &&
                                null != o &&
                                ra.A.confirmDelete(c, o, !1, { isFlagResolved: d, moderatorReportChannelId: i.id });
                        },
                        disabled: m,
                        color: a8.$n.Colors.RED,
                    },
                    g,
                );
            })({ channel: t, message: l, user: c, guild: d }),
            h,
            m,
            (function (e) {
                let { channel: t, user: n, guild: l } = e,
                    i = (0, u.bG)(
                        [lY.default, t5.A, tf.A],
                        () => null != n && null != l && (0, rd.b)(l.id, n.id, [lY.default, t5.A, tf.A]),
                    ),
                    [s, r] = (0, ru.Ay)(n?.id, t.guild_id),
                    o = (0, u.bG)([n5.Ay], () => null != l && null != n && null != n5.Ay.getMember(l.id, n.id));
                if (!i || !o) return null;
                let c = `timeout-user-${n?.id}`;
                return (0, a.jsx)(
                    ri,
                    {
                        text: r ? eP.intl.string(rs.default["6uMZbv"]) : eP.intl.string(rs.default["Sgg/uI"]),
                        icon: ro.ClockIcon,
                        onClick: function () {
                            null != n && (0, rc.R)({ guildId: t.guild_id, userId: n.id, modReportId: t.id });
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
function rm(e) {
    let { message: t, channel: n } = e;
    return (0, a.jsx)(a.Fragment, {
        children: t.messageSnapshots.map((e, l) => (0, a.jsx)(rh, { channel: n, message: t, snapshot: e }, l)),
    });
}
var rg = n(152007),
    rp = n(7909),
    rA = n(435470),
    rf = n(473503),
    rC = n(853742),
    rE = n(371476),
    rx = n(356974),
    rI = n(65406);
function rS(e) {
    let { channel: t } = e,
        l = t.isArchivedThread(),
        i = (0, a7.uW)(t),
        [s, o] = r.useState(!1);
    function c() {
        (o(!0),
            a4.A.resolveFlag(t.id).then(() => {
                o(!1);
            }));
    }
    return i
        ? (0, a.jsx)(eF.$, {
              size: "sm",
              variant: "secondary",
              text: l ? eP.intl.string(rs.default["2Y4vkk"]) : eP.intl.string(rs.default.YIbR4r),
              onClick: function () {
                  !0 === aN.w.get(a6.f)
                      ? c()
                      : (0, ih.mM)(async () => {
                            let { default: e } = await Promise.resolve().then(n.bind(n, 390897));
                            return (t) => {
                                let { transitionState: n, onClose: l } = t;
                                return (0, a.jsx)(e, { transitionState: n, onClose: l, handleResolveFlag: c });
                            };
                        });
              },
              loading: s,
              icon: aM.CheckmarkLargeIcon,
              disabled: l,
          })
        : null;
}
function ry(e) {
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
        { ref: m, width: g } = (0, aP.Ay)(),
        [p, A] = r.useState(3),
        [f, C] = r.useState(!n),
        [E, x] = (0, aO.A)(!1, 2e3),
        I = (0, u.bG)([e7.A], () => e7.A.getChannel(t), [t]),
        { firstMessage: S } = (0, rf.OA)(I),
        y = (0, u.bG)([rg.A], () => rg.A.hasJoined(t)),
        { disableReactionUpdates: _, disableReactionCreates: j, isLurking: v, isPendingMember: T } = (0, a$.A)(I),
        N = (0, a5.W1)(I),
        M = (0, u.bG)([e7.A], () => e7.A.getChannel(i)),
        R = (0, rA.Ck)(M),
        D = (0, u.bG)([aU.A], () => aU.A.shouldDisplayPrompt(t) && !0 === n, [t, n]),
        k = r.useCallback(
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
            let t = new IntersectionObserver(k, { threshold: 1 });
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
        null == I)
    )
        return null;
    let L = null != S && S.reactions.length > 0;
    function P() {
        null != I &&
            ((0, rC.jC)({ postId: I.id, location: { section: el.JJy.CHANNEL_HEADER } }),
            (0, eD.C)((0, aF.af)(I, M), () => x(!0)));
    }
    let O = y ? aM.CheckmarkLargeIcon : aR.BellIcon;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: c()(rE.kL, { [rE.wx]: f }, h),
                ref: m,
                children: [
                    N
                        ? (0, a.jsx)("div", {
                              className: rE.kX,
                              children: null != S && (0, a.jsx)(rm, { message: S, channel: I }),
                          })
                        : (0, a.jsx)("div", {
                              className: rE.hY,
                              children:
                                  null != S &&
                                  (0, a.jsxs)(a.Fragment, {
                                      children: [
                                          !L &&
                                              !j &&
                                              null != R &&
                                              (0, a.jsx)("div", {
                                                  className: rx.reactions,
                                                  children: (0, a.jsx)(a3.q, {
                                                      message: S,
                                                      readOnly: !1,
                                                      useChatFontScaling: !1,
                                                      isLurking: v,
                                                      isPendingMember: T,
                                                      emoji: R,
                                                      type: aq.v6.NORMAL,
                                                      hideCount: !0,
                                                      count: 0,
                                                      me: !1,
                                                      burst_count: 0,
                                                      me_burst: !1,
                                                      emojiSize: "reaction",
                                                  }),
                                              }),
                                          (0, a.jsx)(a2.A, {
                                              message: S,
                                              channel: I,
                                              disableReactionCreates: !0,
                                              disableReactionUpdates: _,
                                              isLurking: v,
                                              isPendingMember: T,
                                              maxReactions: p,
                                              className: rE.Br,
                                              useChatFontScaling: !1,
                                              isForumToolbar: !0,
                                              forceHideReactionCreates: !0,
                                          }),
                                          !j &&
                                              (0, a.jsx)(aZ.t, {
                                                  message: S,
                                                  channel: I,
                                                  useChatFontScaling: !1,
                                                  className: c()(rI.secondary, rE.vU, rx.visible, { [rE.w$]: !L }),
                                                  isForumToolbar: !0,
                                                  children: !L && eP.intl.string(eP.t.xpOyTO),
                                              }),
                                      ],
                                  }),
                          }),
                    (0, a.jsxs)("div", {
                        className: rE.Uo,
                        children: [
                            N
                                ? (0, a.jsx)(rS, { channel: I })
                                : !v &&
                                  (!o || y) &&
                                  (!d || !y) &&
                                  (0, a.jsx)(ex.m, {
                                      text: eP.intl.string(eP.t.F7oeDv),
                                      children: (0, a.jsx)(eF.$, {
                                          icon: O,
                                          size: "sm",
                                          variant: "secondary",
                                          text: y ? eP.intl.string(eP.t["7OkUzs"]) : eP.intl.string(eP.t["3aOv+h"]),
                                          onClick: function () {
                                              null != I &&
                                                  (y
                                                      ? rp.A.leaveThread(I, "Forum Toolbar")
                                                      : rp.A.joinThread(I, "Forum Toolbar"));
                                          },
                                      }),
                                  }),
                            (0, a.jsx)(ex.m, {
                                text: eP.intl.string(eP.t.WqhZss),
                                children: E
                                    ? (0, a.jsx)(eF.$, {
                                          icon: aM.CheckmarkLargeIcon,
                                          size: "sm",
                                          variant: "secondary",
                                          onClick: P,
                                          text: eP.intl.string(eP.t.t5VZ88),
                                      })
                                    : (0, a.jsx)(aD.K, {
                                          icon: eM.LinkIcon,
                                          size: "sm",
                                          variant: "secondary",
                                          onClick: P,
                                          "aria-label": eP.intl.string(eP.t.WqhZss),
                                      }),
                            }),
                            f &&
                                (0, a.jsx)(ex.m, {
                                    text: eP.intl.string(eP.t.nFP4oa),
                                    children: (0, a.jsx)(aD.K, {
                                        icon: ak.ArrowLargeUpIcon,
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: function () {
                                            null != I &&
                                                b.A.jumpToMessage({
                                                    channelId: I.id,
                                                    messageId: I.id,
                                                    flash: !0,
                                                    jumpType: aL.vx.INSTANT,
                                                });
                                        },
                                        "aria-label": eP.intl.string(eP.t.nFP4oa),
                                    }),
                                }),
                        ],
                    }),
                ],
            }),
            D && (0, a.jsx)(aW, { threadId: t }),
            !s && (0, a.jsx)(a1, { channel: I, isLastItem: l }),
        ],
    });
}
var rb = n(95362),
    r_ = n(80682),
    rj = n(656941),
    rv = n(983851),
    rT = n(104171),
    rN = n(262763),
    rM = n(499211),
    rR = n(495867),
    rD = n(977997),
    rk = n(607567),
    rL = n(917592),
    rP = n(657371),
    rO = n(477569);
function rU(e) {
    let { channel: t, className: n } = e,
        l = (0, th._M)(t),
        i = (0, th.gZ)(t),
        s = (0, u.bG)([rD.A], () => rD.A.isInChannel(t.id)),
        o = (0, u.bG)([rk.Ay], () => rk.Ay.getVoiceStatesForChannel(t), [t]),
        { needSubscriptionToAccess: d } = (0, rM.A)(t.id),
        h = (0, u.bG)([rR.A], () => (rR.A.getChannelId() === t.id ? rR.A.getState() : el.S7L.RTC_DISCONNECTED), [t.id]),
        m = r.useCallback(() => {
            rN.A.handleVoiceConnect({ channel: t, connected: s, needSubscriptionToAccess: d, locked: !1 });
        }, [t, s, d]),
        g = r.useMemo(() => o.map((e) => e.user.id), [o]),
        p = (0, rA.$I)(t, g),
        A = p.length > 0,
        { connectionStatusText: f } = rL.A.getStatus(h, !1);
    return (0, a.jsxs)("div", {
        className: n,
        children: [
            (0, a.jsx)(ex.m, {
                text: i ? (l ? void 0 : eP.intl.string(rP.default.yaoRu1)) : eP.intl.string(rP.default.yBjQ3q),
                caretConfig: { position: "bottom", align: "start" },
                align: "left",
                children: (0, a.jsxs)(eI.D, {
                    className: c()(rO.Xt, l ? null : rO.tW),
                    onClick: l ? m : void 0,
                    children: [
                        (0, a.jsx)(rv.VoiceNormalIcon, {
                            size: "refresh_sm",
                            color: s ? q.A.colors.STATUS_POSITIVE : q.A.colors.ICON_MUTED,
                        }),
                        (0, a.jsx)(e_.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            className: rO.Gp,
                            children: h === el.S7L.RTC_DISCONNECTED ? eP.intl.string(rP.default.ficpp7) : f,
                        }),
                    ],
                }),
            }),
            A
                ? (0, a.jsx)(rT.Ay, {
                      className: rO.L_,
                      guildId: t.guild_id,
                      users: p,
                      size: rT.DN.SIZE_24,
                      showUserPopout: !0,
                  })
                : null,
        ],
    });
}
var rG = n(950490);
function rw(e) {
    let { message: t, compact: n, channel: l, id: i } = e,
        s = (0, iY.kt)(l),
        o = (0, lK.IO)(l),
        c = t?.author.id,
        d = (0, r.useMemo)(() => (null != c ? { [l.guild_id]: [c] } : {}), [l.guild_id, c]);
    return (
        (0, r_.Eq)(d, "GameInviteChannelFirstMessage"),
        (0, a.jsxs)("div", {
            className: rG.TX,
            children: [
                (0, a.jsxs)(rb.Ar, {
                    children: [
                        null != t
                            ? (0, a.jsx)("ol", {
                                  children: (0, a.jsx)(n$, {
                                      className: rG.iU,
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
                            className: rG.iQ,
                            children: [
                                null == t &&
                                    (0, a.jsx)(e_.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: eP.intl.string(eP.t.mE3KJN),
                                    }),
                                s.length > 0 &&
                                    (0, a.jsx)("div", {
                                        className: rG.GA,
                                        children: s.map((e) =>
                                            (0, a.jsx)(iQ.Ay, { tag: e, size: iQ.Ay.Sizes.SMALL }, e.id),
                                        ),
                                    }),
                                t?.activity != null &&
                                    (0, a.jsx)(rj.A, {
                                        channel: l,
                                        message: t,
                                        hideParty: !1,
                                        hideInviteEmbedBanner: !0,
                                    }),
                                (0, a.jsx)("div", { className: rG.b1 }),
                                (0, a.jsx)(ry, {
                                    className: rG.Jr,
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
                                            (0, a.jsx)("div", { className: rG.b1 }),
                                            (0, a.jsx)(rU, { channel: l }),
                                        ],
                                    }),
                            ],
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: rG.ld }),
            ],
        })
    );
}
var rF = n(640708),
    rH = n(378570),
    rB = n(452082),
    rK = n(327337);
function rV(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        s = r.useCallback(() => {
            (0, iE.xi)(t, [l]);
        }, [t, l]),
        o = (0, u.bG)([nT.A], () => nT.A.isBlocked(i)),
        c = r.useMemo(
            () => ({ channelId: t, warningId: l, senderId: i, warningType: ix._j.INAPPROPRIATE_CONVERSATION_TIER_2 }),
            [t, l, i],
        );
    r.useEffect(() => {
        ((0, iI.QF)({ ...c, viewName: iI.gN.SAFETY_WARNING_BANNER }),
            ig.A.increment({ name: iu.K.SAFETY_WARNING_VIEW }));
    }, [c]);
    let d = r.useCallback(
            (e) => {
                (0, iI._$)({ ...c, cta: e });
            },
            [c],
        ),
        h = r.useCallback(() => {
            ((0, ih.mM)(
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
                            warningType: ix._j.INAPPROPRIATE_CONVERSATION_TIER_2,
                            transitionState: s,
                            onClose: r,
                        });
                    };
                },
                { modalKey: rK.V },
            ),
                d(iI.Wm.USER_BANNER_OPEN_SAFETY_TOOLS));
        }, [t, i, l, d]),
        m = r.useCallback(() => {
            (s(), d(iI.Wm.USER_BANNER_BLOCK_CONFIRM));
        }, [s, d]),
        g = r.useCallback(() => {
            (s(), d(iI.Wm.USER_BANNER_BLOCK_AND_REPORT_CONFIRM));
        }, [s, d]),
        p = r.useCallback(() => {
            (0, ih.mM)(async () => {
                let { default: e } = await Promise.all([n.e(770940), n.e(784938)]).then(n.bind(n, 371185));
                return (n) => {
                    let { transitionState: l, onClose: s } = n;
                    return (0, a.jsx)(e, {
                        transitionState: l,
                        onBlock: m,
                        onBlockAndReport: g,
                        onCancel: () => {
                            (s?.(), d(iI.Wm.USER_BANNER_BLOCK_CANCEL));
                        },
                        onClose: s,
                        userId: i,
                        channelId: t,
                    });
                };
            });
        }, [m, g, i, t, d]);
    return (0, a.jsx)(ij, {
        channelId: t,
        warningId: l,
        senderId: i,
        warningType: ix._j.INAPPROPRIATE_CONVERSATION_TIER_2,
        header: eP.intl.string(eP.t.ZzlB5p),
        description: eP.intl.string(eP.t["D1aU+h"]),
        onDismiss: s,
        buttons: [
            { text: eP.intl.string(eP.t.Qyu4UK), variant: "primary", onClick: h },
            ...(o ? [] : [{ text: eP.intl.string(eP.t["7q0bNY"]), variant: "secondary", onClick: p }]),
        ],
    });
}
var rz = n(74114);
function rW(e) {
    let { senderId: t, channelId: n, warningId: l } = e,
        { isIgnored: i } = (0, u.cf)([nT.A], () => ({ isIgnored: nT.A.isIgnored(t) }), [t]),
        s = r.useCallback(() => {
            ((0, iI._$)({
                channelId: n,
                warningId: l,
                senderId: t,
                warningType: ix._j.STRANGER_DANGER,
                cta: iI.Wm.USER_MODAL_IGNORE,
            }),
                ac.A.ignoreUser(t, "web_stranger_danger_more", n));
        }, [n, l, t]),
        o = r.useCallback(() => {
            ((0, iI._$)({
                channelId: n,
                warningId: l,
                senderId: t,
                warningType: ix._j.STRANGER_DANGER,
                cta: iI.Wm.USER_MODAL_UNIGNORE,
            }),
                ac.A.unignoreUser(t, "web_stranger_danger_more", n));
        }, [n, l, t]);
    return (0, a.jsx)(iC.PQ, {
        title: eP.intl.string(eP.t.avyV7P),
        description: eP.intl.string(eP.t.naWE6W),
        buttonText: i ? eP.intl.string(eP.t["3SrzRT"]) : eP.intl.string(eP.t.avyV7P),
        onButtonPress: i ? o : s,
    });
}
function rq(e) {
    let { channelId: t, warningId: l, senderId: i } = e,
        { isBlocked: s } = (0, u.cf)([nT.A], () => ({ isBlocked: nT.A.isBlocked(i) }), [i]),
        o = r.useCallback(() => {
            (0, iE.xi)(t, [l]);
        }, [t, l]),
        c = (0, rK.eT)(),
        d = r.useCallback(
            (e) => () => {
                (ac.A.blockUser(i, { location: rK.Rx }).then(() => {
                    (ip.A.showBlockSuccessToast(i, t), o());
                }),
                    (0, iI._$)({
                        channelId: t,
                        warningId: l,
                        senderId: i,
                        warningType: ix._j.STRANGER_DANGER,
                        cta: e,
                    }));
            },
            [o, t, l, i],
        );
    function h(e, s, r) {
        (0, ih.mM)(async () => {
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
                            (0, iI._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: ix._j.STRANGER_DANGER,
                                cta: s,
                            }));
                    },
                });
        });
    }
    return (
        r.useEffect(() => {
            ((0, iI.mO)(el.HAw.SAFETY_WARNING_VIEWED, {
                channelId: t,
                warningId: l,
                senderId: i,
                warningType: ix._j.STRANGER_DANGER,
            }),
                ig.A.increment({ name: iu.K.SAFETY_WARNING_VIEW }));
        }, [t, l, i]),
        (0, a.jsx)(ij, {
            channelId: t,
            warningId: l,
            senderId: i,
            warningType: ix._j.STRANGER_DANGER,
            header: eP.intl.string(eP.t.iOkDpM),
            description: eP.intl.string(eP.t.ISUbcM),
            onDismiss: o,
            buttons: [
                {
                    text: eP.intl.string(eP.t["Qk/c48"]),
                    variant: "primary",
                    onClick: function () {
                        ((function e() {
                            (0, ih.mM)(async () => {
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
                                        description: eP.intl.string(eP.t.DJMZX6),
                                        safetyTipRows: c.map((e, t) =>
                                            (0, a.jsx)(iA.B, { index: t, listType: "numbered", title: e }, t),
                                        ),
                                        actionRows: (0, a.jsxs)(a.Fragment, {
                                            children: [
                                                (0, a.jsx)(
                                                    rW,
                                                    { senderId: i, channelId: t, warningId: l },
                                                    "more-tips-button",
                                                ),
                                                (0, a.jsx)(
                                                    iC.PQ,
                                                    {
                                                        title: eP.intl.string(eP.t["5QYPO2"]),
                                                        description: eP.intl.string(eP.t.G08MKu),
                                                        buttonText: eP.intl.string(eP.t["5QYPO2"]),
                                                        buttonVariant: "critical-primary",
                                                        onButtonPress: () => {
                                                            (o(),
                                                                h(
                                                                    iI.Wm.USER_MODAL_BLOCK_CONFIRM,
                                                                    iI.Wm.USER_MODAL_BLOCK_CANCEL,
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
                            (0, iI._$)({
                                channelId: t,
                                warningId: l,
                                senderId: i,
                                warningType: ix._j.STRANGER_DANGER,
                                cta: iI.Wm.OPEN_MORE_TIPS,
                            }));
                    },
                },
                ...(s
                    ? []
                    : [
                          {
                              text: eP.intl.string(eP.t.ie0QdN),
                              variant: "critical-primary",
                              onClick: () => h(iI.Wm.USER_BANNER_BLOCK_CONFIRM, iI.Wm.USER_BANNER_BLOCK_CANCEL),
                          },
                      ]),
            ],
        })
    );
}
var r$ = n(306788),
    rZ = n(340833),
    rJ = n(913642),
    rX = n(780061),
    rY = n(670455),
    rQ = n(912104);
function r0(e) {
    let { summary: t, channel: n } = e,
        l = (0, aG.bG)([lq.A], () => lq.A.summaryFeedback(t));
    function i(e, l) {
        (e.stopPropagation(), (0, rX.A)({ summary: t, channel: n, rating: l }));
    }
    let s = (0, X.p)(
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
                      className: rQ.RD,
                      children: (0, a.jsxs)(W.animated.div, {
                          style: e,
                          className: rQ.GK,
                          children: [
                              (0, a.jsx)(e_.E, {
                                  variant: "body-xs/medium",
                                  color: "interactive-text-default",
                                  children: eP.intl.string(eP.t["5ZsiE9"]),
                              }),
                              (0, a.jsx)(eI.D, {
                                  onClick: (e) => i(e, rY.P0.GOOD),
                                  children: (0, a.jsx)(rJ.A, { className: rQ.O1, width: 12, height: 12 }),
                              }),
                              (0, a.jsx)(eI.D, {
                                  onClick: (e) => i(e, rY.P0.BAD),
                                  children: (0, a.jsx)(rZ.A, { className: rQ.O1, width: 12, height: 12 }),
                              }),
                          ],
                      }),
                  })
                : null,
        ),
    });
}
function r1(e) {
    let t,
        { item: n, channel: l, index: i } = e,
        s = (0, aG.bG)([lq.A], () => lq.A.selectedSummary(l.id));
    if (null == s) return null;
    let r = null != n.unreadId,
        o = null != n.content;
    return (
        (t = o
            ? (0, a.jsxs)(a.Fragment, {
                  children: [
                      (0, a.jsx)(r$.TopicsIcon, { size: "xs", color: "currentColor", className: rQ.cR }),
                      (0, a.jsx)(e_.E, { variant: "body-sm/medium", color: "none", tag: "span", children: n.content }),
                  ],
              })
            : (0, a.jsxs)(a.Fragment, {
                  children: [
                      (0, a.jsx)(r0, { summary: s, channel: l }),
                      (0, a.jsx)(r$.TopicsIcon, { size: "xs", color: "currentColor", className: rQ.Jq }),
                  ],
              })),
        (0, a.jsx)(
            nQ.A,
            {
                className: c()(rQ.aK, o ? rQ.Ke : rQ.hO),
                contentClassName: o ? rQ.Ew : rQ.rD,
                isUnread: r,
                id: r ? nz.q4 : void 0,
                children: t,
            },
            `divider-${n.contentKey ?? n.unreadId ?? i}`,
        )
    );
}
var r2 = n(383233),
    r3 = n(309010),
    r4 = n(675171),
    r7 = n(806621),
    r5 = n(636922),
    r6 = n(857740);
let r8 = r.memo(function (e) {
    let { loading: t, onClick: n } = e,
        l = r.useCallback(() => {
            t || n();
        }, [t, n]);
    return (0, a.jsx)(eI.D, {
        className: c()(r6.XI, { [r6.Lq]: t }),
        onClick: l,
        "aria-label": eP.intl.string(t ? eP.t.hC8KHg : eP.t.XBlaiC),
        children: (0, a.jsx)(e_.E, {
            variant: "body-sm/normal",
            color: "text-link",
            className: r6.Qq,
            children: t ? eP.intl.string(eP.t.hC8KHg) : eP.intl.string(eP.t.XBlaiC),
        }),
    });
});
var r9 = n(383055),
    oe = n(330001),
    ot = n(631576),
    on = n(898578),
    ol = n(148355),
    oi = n(845321);
let os = "749054660769218631";
function oa(e) {
    let { channel: t } = e,
        [n, l] = r.useState("");
    r.useEffect(() => {
        (0, ot.zk)("847199849233514549", !0);
    }, []);
    let i = (0, u.bG)(
            [eA.A, ed.default],
            () =>
                !!lo()(eA.A.getMessages(t.id).toArray())
                    .reverse()
                    .find((e) => e.author.id !== ed.default.getId() && e.state === el.cmJ.SENT && !(0, e9.A)(e)),
        ),
        s = (0, u.bG)([lY.default], () => lY.default.getUser(t.isPrivate() ? t.getRecipientId() : null)),
        o = n6.Ay.useName(s) ?? eP.intl.string(eP.t.y1Wu2f),
        c = (0, u.bG)([on.A], () => on.A.getStickerById(os)),
        d = r.useCallback(async () => {
            if (null == n || "" === n)
                try {
                    ((0, oe.W)({ channelId: t.id, source: "In-channel greet" }), await b.A.sendGreetMessage(t.id, os));
                } catch (e) {
                    e.ok || 429 !== e.status || l(eP.intl.string(eP.t.Whhv4w));
                }
        }, [t.id, n]),
        h = eP.intl.formatToPlainString(eP.t.m0zYbV, { username: o }),
        m =
            null != n && "" !== n
                ? (0, a.jsx)(e_.E, {
                      className: oi.z3,
                      color: "text-feedback-critical",
                      variant: "body-sm/normal",
                      children: n,
                  })
                : null;
    return i
        ? (0, a.jsxs)("div", {
              className: oi.ft,
              children: [
                  (0, a.jsxs)(eI.D, {
                      className: null != n && "" !== n ? oi.AO : oi.Iq,
                      "aria-label": eP.intl.string(eP.t.pJObYI),
                      onClick: d,
                      children: [
                          (0, a.jsx)(ol.A, { sticker: c, size: 24 }),
                          (0, a.jsx)(e_.E, { className: oi.Qq, variant: "body-md/medium", children: h }),
                      ],
                  }),
                  m,
              ],
          })
        : (0, a.jsxs)("div", {
              className: oi.nj,
              children: [
                  (0, a.jsx)(ol.A, { sticker: c, size: 160, className: oi.Xr }),
                  (0, a.jsx)(eF.$, {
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
var or = n(900210),
    oo = n(626360);
function oc(e) {
    return null != e && e.type === el.TZK.MESSAGE && e.content.id === e.groupId;
}
function od(e) {
    return (
        e.type === el.TZK.MESSAGE_GROUP_BLOCKED ||
        e.type === el.TZK.MESSAGE_GROUP_IGNORED ||
        e.type === el.TZK.MESSAGE_GROUP_SPAMMER ||
        e.type === el.TZK.MESSAGE_GROUP_SUSPENDED_USER ||
        e.type === el.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS
    );
}
let ou = r.memo(function (e) {
    let { file: t, channel: n, user: l, isGroupStart: i, compact: s } = e;
    return (0, a.jsx)(r5.A, {
        compact: s,
        isGroupStart: i,
        channel: n,
        message: new r2.Ay({
            id: t.id,
            key: `pending-upload-${t.id}`,
            type: el.lAJ.DEFAULT,
            author: l,
            channel_id: n.id,
            customRenderedContent: {
                hasSpoilerEmbeds: !1,
                hasBailedAst: !1,
                content: (0, a.jsx)(iN.e, { channelId: n.id, file: t }),
            },
        }),
    });
});
var oh = n(33176);
let om = { bottom: 16 },
    og = (0, L.P)(I);
function op(e) {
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
            hasUnreads: I,
            editingMessageId: N,
            fontSize: M,
            keyboardModeEnabled: R,
            filterAfterTimestamp: D,
            showingQuarantineBanner: k,
            hideSummaries: L = !1,
            jumpBarClassName: P,
            typingGradient: G,
            isGameInvitesPost: w,
        } = e,
        [F, H] = r.useState(lZ.A.isAtBottom(g.id) ?? !0),
        B = (0, O.Ay)(g),
        V = (0, l1.I)(C, M),
        z = C ? V : Math.round(0.87 * V),
        W = Math.max(1, Math.round((z / 30) * 8)),
        q = r.useMemo(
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
                    let r = s / el.hH7.FONT_SIZE_DEFAULT,
                        o = t ? 26 : 44,
                        c = t ? 26 : 22,
                        d = 0,
                        u = Array(n)
                            .fill(null)
                            .map(() => {
                                let e = lo().random(1, l);
                                return ((d += a * r), (d += o * r), (d += (e - 1) * c * r), e);
                            }),
                        h = u.map((e, t) => t),
                        m = [];
                    for (; m.length < i;) {
                        let e = { width: lo().random(140, 400), height: lo().random(100, 320) };
                        (m.push([h.splice(lo().random(0, h.length - 1), 1)[0], e]), (d += e.height + 6 * r));
                    }
                    return { messages: u, attachmentSpecs: m, totalHeight: d, groupSpacing: a };
                })({ compact: C, messageGroups: z, groupRange: 4, attachments: W, fontSize: M, groupSpacing: o }),
            [C, z, W, M, o],
        ),
        $ = (0, u.bG)([lz.A], () =>
            tf.A.can(el.xBc.READ_MESSAGE_HISTORY, g) ? null : lz.A.getViewingRolesTimestamp(g.getGuildId()),
        ),
        Z = D ?? $,
        J = p.hasMoreBefore && null == Z,
        X = J ? q.totalHeight : 0,
        Y = p.hasMoreAfter ? q.totalHeight : 0,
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
                { windowId: m } = r.useContext(ie.Ay),
                [g] = r.useState(
                    () =>
                        new io({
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
            hasUnreads: I,
            focusId: N,
            topPlaceholderHeight: X,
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
        ei = (function (e) {
            let { scrollerRef: t, ...n } = e,
                l = (0, j.A)(() => {
                    let e = t.current;
                    return null == e
                        ? Promise.resolve()
                        : new Promise((t) => {
                              e.scrollToBottom({ callback: () => requestAnimationFrame(t) });
                          });
                }),
                i = (0, j.A)(() => {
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
                    n.hasMoreAfter || ef._.dispatchToLastSubscribed(el.jej.TEXTAREA_FOCUS);
                }, [n.hasMoreAfter]),
                o = (0, l7.Ay)({
                    id: e8.D,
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
            return ((0, lQ.Vo)({ event: el.jej.FOCUS_MESSAGES, handler: c }), o);
        })({ scrollerRef: Q.ref, isEditing: null != N, keyboardModeEnabled: R, hasMoreAfter: p.hasMoreAfter }),
        {
            channelStreamMarkup: ea,
            newMessagesBar: er,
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
                    hideSummaries: I,
                    jumpBarClassName: S,
                    isGameInvitesPost: y,
                } = e,
                j = lY.default.getCurrentUser();
            function N() {
                return A.isInitialized() || o.ready;
            }
            let M = (0, r7.r)(s),
                R = m.some((e) => e.type === el.TZK.FORUM_POST_ACTION_BAR),
                D = (0, _.cI)(s),
                k = (0, u.bG)([lq.A], () => lq.A.shouldShowTopicsBar() && !I),
                L = (0, rz.l)(s.id),
                P = (0, rB.j)(s.id, rK.Rx),
                O = (0, id.E)(s.id),
                U = (0, r4.A)(),
                G = (function (e, t) {
                    if (e.isDM() && null != t)
                        if (t.type === ix._j.STRANGER_DANGER)
                            return (0, a.jsx)(rq, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                        else if (t.type === ix._j.LIKELY_ATO)
                            return (0, a.jsx)(iT, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                        else return (0, a.jsx)(rV, { channelId: e.id, warningId: t.id, senderId: e.getRecipientId() });
                    return null;
                })(s, L ?? P ?? O),
                w = !s.isForumPost() || R || y ? null : (0, a.jsx)(ry, { postId: s.id }),
                { firstMessage: F, loaded: H } = (0, lK.n5)(s, y),
                B =
                    y && H
                        ? (0, a.jsx)(
                              rw,
                              {
                                  compact: h,
                                  channel: s,
                                  message: F,
                                  id: null != F ? (0, e8.j)(s.id, F.id) : `deleted-${s.id}`,
                              },
                              F?.id ?? `deleted-${s.id}`,
                          )
                        : null,
                K = (0, ik.A)(s.id),
                V = (0, a5.W1)(s);
            ((t = e4.Sf.useSetting()),
                (n = (0, aG.bG)([v.Ay], () => v.Ay.useReducedMotion)),
                r.useEffect(() => {
                    function e(e) {
                        let { messageId: l, channelId: i, emoji: s, optimistic: a, reactionType: r } = e;
                        a ||
                            r !== aq.v6.BURST ||
                            !t ||
                            n ||
                            (0, t1.on)({ channelId: i, messageId: l, emoji: s, key: or.W.EXTERNAL });
                    }
                    return (
                        T.h.subscribe("MESSAGE_REACTION_ADD", e),
                        () => {
                            T.h.unsubscribe("MESSAGE_REACTION_ADD", e);
                        }
                    );
                }, [t, n]));
            let z = null,
                W = [],
                q = m.map((e, t) => {
                    if (e.type === el.TZK.DIVIDER) {
                        let n = null != e.unreadId;
                        return null != C
                            ? null
                            : e.isConversationChannelHeader
                              ? (0, a.jsx)(
                                    iR,
                                    { channel: s, scrollManager: A, flashKey: e.flashKey },
                                    `conversation-${e.contentKey ?? t}`,
                                )
                              : e.isSummaryDivider
                                ? (0, a.jsx)(
                                      r1,
                                      {
                                          index: t,
                                          item: e,
                                          channel: s,
                                          isBeforeGroup: null == e.content && oc(m[t + 1]),
                                      },
                                      `summary-divider-${e.contentKey ?? t}`,
                                  )
                                : (0, a.jsx)(
                                      nQ.A,
                                      {
                                          isUnread: n,
                                          isBeforeGroup: null == e.content && oc(m[t + 1]),
                                          id: n ? nz.q4 : void 0,
                                          itemId: null != e.content ? `divider-${e.contentKey ?? t}` : void 0,
                                          children: e.content,
                                      },
                                      `divider-${e.contentKey ?? e.unreadId ?? t}`,
                                  );
                    }
                    if (e.type === el.TZK.FORUM_POST_ACTION_BAR)
                        return (0, a.jsx)(
                            ry,
                            {
                                parentChannelId: s.parent_id,
                                postId: s.id,
                                isLastItem: t + 1 === m.length,
                                isFirstMessage: !0,
                            },
                            `forum-post-action-bar-${s.id}`,
                        );
                    if (e.type === el.TZK.MESSAGE_GROUP_UNLINKED_GAME_PLAYERS)
                        return (0, a.jsx)(n9, { unreadId: nz.q4, messages: e, channel: s, compact: h }, e.key);
                    if (od(e)) {
                        let t,
                            n = !0;
                        return (
                            e.type === el.TZK.MESSAGE_GROUP_BLOCKED
                                ? (t = eP.t["+FcYM/"])
                                : e.type === el.TZK.MESSAGE_GROUP_IGNORED
                                  ? (t = eP.t["VFWjc+"])
                                  : e.type === el.TZK.MESSAGE_GROUP_SUSPENDED_USER
                                    ? ((t = eP.t.rHRovo), (n = !1))
                                    : (t = eP.t.xfkfTK),
                            (0, a.jsx)(
                                n3,
                                {
                                    unreadId: nz.q4,
                                    messages: e,
                                    channel: s,
                                    compact: h,
                                    collapsedReason: t,
                                    canUncollapse: n,
                                },
                                e.key,
                            )
                        );
                    }
                    if (null != C && C > e.content.timestamp.getTime()) return;
                    e.type === el.TZK.MESSAGE && null == z && (z = e);
                    let n = e.groupId === z?.groupId ? z.content.id : e.groupId,
                        l = V && e.content.isFirstMessageInForumPost(s),
                        i = e.type === el.TZK.THREAD_STARTER_MESSAGE ? nW : n$;
                    return (0, a.jsx)(
                        i,
                        {
                            compact: h && !l,
                            channel: s,
                            message: e.content,
                            groupId: n,
                            flashKey: e.flashKey,
                            id: (0, e8.j)(s.id, e.content.id),
                            isLastItem: t >= m.length - 1,
                            renderContentOnly: K || l,
                        },
                        e.content.id,
                    );
                });
            W.push(...q);
            let $ = m[m.length - 1];
            if (
                (null != j &&
                    g.forEach((e, t) => {
                        let n = 0 === t && (0, es.l)(s, $, new r2.Ay({ type: el.lAJ.DEFAULT, author: j }));
                        W.push(
                            (0, a.jsx)(
                                ou,
                                { file: e, channel: s, user: j, isGroupStart: n, compact: h },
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
                                l.type !== el.TZK.DIVIDER &&
                                    (od(l)
                                        ? (t += l.content.filter((e) => e.type !== el.TZK.DIVIDER).length)
                                        : (n += 1));
                            return t > n;
                        })(m) &&
                        W.unshift(
                            (0, a.jsx)(
                                r8,
                                {
                                    loading: o.loadingMore,
                                    onClick: () => p(!1, { pauseUntilUserScroll: !0, truncate: !1 }),
                                },
                                "load-more-before",
                            ),
                        ),
                    W.unshift((0, a.jsx)("div", { style: { height: 16, flex: "0 0 auto" } }, "buffer")));
                let { useReducedMotion: e } = v.Ay;
                ((e && N()) || !e) && W.unshift((0, a.jsx)(l3, { compact: h, ...f }, "has-more"));
            }
            if (
                (E || y || W.unshift((0, a.jsx)(aT, { channel: s, showingBanner: x }, "empty-message")),
                o.hasMoreAfter && W.push((0, a.jsx)(l3, { compact: h, ...f }, "has-more-after")),
                !x && M && N() && W.push((0, a.jsx)(oa, { channel: s })),
                c > 0 && d && N())
            ) {
                let e,
                    t,
                    n = lJ.Ay.getOldestUnreadTimestamp(s.id),
                    i = 0 !== n ? n : en.default.extractTimestamp(s.id),
                    r = (0, et.ro)(new Date(), new Date(i));
                if (
                    (lJ.Ay.isEstimated(s.id)
                        ? ((e = r ? eP.t.wvtbbG : eP.t.tHqbtg), (t = eP.t.vaPWFe))
                        : ((e = r ? eP.t["BctFH/"] : eP.t["3wXb9P"]), (t = eP.t["4H8ldG"])),
                    D && (0, _.Kc)(s) && U.includes(oo.i.SUMMARIES))
                ) {
                    let n = lJ.Ay.ackMessageId(s.id),
                        r = (function (e, t) {
                            let n = lq.A.summaries(e) ?? [],
                                l = 0;
                            for (let e of n) en.default.compare(e.endId, t) > 0 && (l += 1);
                            return l;
                        })(s.id, lJ.Ay.getOldestUnreadMessageId(s.id));
                    if (
                        ((0, ic.zV)(el.HAw.SUMMARIES_UNREAD_BAR_VIEWED, {
                            num_unread_summaries: r,
                            num_unread_messages: c,
                            last_ack_message_id: n,
                            summaries_enabled_by_user: k,
                            summaries_enabled_for_channel: (0, _.pk)(s),
                        }),
                        (0, _.pk)(s))
                    ) {
                        let n = k ? eP.intl.format(t, { count: c }) : eP.intl.format(e, { count: c, timestamp: i });
                        if (k) {
                            let e =
                                r > 0
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)(e_.E, {
                                                  variant: "body-sm/medium",
                                                  color: "currentColor",
                                                  children: eP.intl.format(t, { count: c }),
                                              }),
                                              (0, a.jsx)(rF.A, {
                                                  style: { paddingLeft: 8, paddingRight: 8 },
                                                  height: 4,
                                                  width: 4,
                                              }),
                                              (0, a.jsx)(e_.E, {
                                                  variant: "body-sm/medium",
                                                  color: "currentColor",
                                                  children: eP.intl.format(eP.t.CBftDc, { count: r }),
                                              }),
                                          ],
                                      })
                                    : (0, a.jsx)(e_.E, {
                                          variant: "body-sm/medium",
                                          color: "currentColor",
                                          children: n,
                                      });
                            l = (0, a.jsx)(r9.OZ, { scrollManager: A, content: e, channel: s });
                        } else {
                            let e = (0, a.jsx)("div", {
                                style: { display: "flex", textTransform: "none", alignItems: "center" },
                                children:
                                    r > 0
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(e_.E, {
                                                      variant: "body-sm/medium",
                                                      color: "currentColor",
                                                      children: eP.intl.format(t, { count: c }),
                                                  }),
                                                  (0, a.jsx)(rF.A, {
                                                      style: { paddingLeft: 8, paddingRight: 8 },
                                                      height: 4,
                                                      width: 4,
                                                  }),
                                                  (0, a.jsx)(e_.E, {
                                                      variant: "body-sm/medium",
                                                      color: "currentColor",
                                                      children: eP.intl.format(eP.t.CBftDc, { count: r }),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsx)(e_.E, {
                                              variant: "body-sm/medium",
                                              color: "currentColor",
                                              children: n,
                                          }),
                            });
                            l = (0, a.jsx)(r9.GN, { content: e, channelId: s.id });
                        }
                    }
                } else
                    U.includes(oo.i.NEW_MESSAGES) &&
                        (l = (0, a.jsx)(r9.GN, {
                            content: eP.intl.format(e, { count: c, timestamp: i }),
                            channelId: s.id,
                        }));
            }
            if (
                (null == l &&
                    (0, _.pk)(s) &&
                    k &&
                    U.includes(oo.i.SUMMARIES) &&
                    (l = (0, a.jsx)(r9.UK, { channel: s, scrollManager: A })),
                o.error)
            )
                i = (0, a.jsx)(r9.Ez, {
                    loading: o.loadingMore,
                    onClick: () => {
                        var e;
                        return (
                            (e = s.id),
                            void b.A.fetchMessages({
                                channelId: e,
                                limit: (0, l1.h)("renderStream.reload"),
                                truncate: !0,
                            })
                        );
                    },
                    className: S,
                });
            else if (o.hasMoreAfter && N()) {
                let { jumpReturnTargetId: e } = o;
                i =
                    o.loadingMore && o.jumpedToPresent
                        ? (0, a.jsx)(r9.Ab, { className: S })
                        : null != e
                          ? (0, a.jsx)(r9.Ab, {
                                type: r9.ks.REPLY,
                                onClick: () => {
                                    b.A.jumpToMessage({ channelId: s.id, messageId: e, flash: !0 });
                                },
                                className: S,
                            })
                          : (0, a.jsx)(r9.Ab, {
                                onClick: () => {
                                    let e;
                                    return (
                                        b.A.jumpToPresent(s.id, (0, l1.h)("renderStream.jumpToPresent")),
                                        (e = r3.Ay.getChannelId()),
                                        void (s.id === e && (0, rH.iN)(s.id))
                                    );
                                },
                                className: S,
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
            specs: q,
            hasTopPlaceholders: J,
            filterAfterTimestamp: Z,
            showingQuarantineBanner: k,
            hideSummaries: L,
            jumpToPresent: function () {
                p.hasPresent()
                    ? Q.ref.current?.scrollToBottom({ animate: !v.Ay.useReducedMotion })
                    : b.A.jumpToPresent(g.id, V);
            },
            jumpBarClassName: P,
            isGameInvitesPost: w,
        });
    ((t = Q.ref),
        (n = r.useCallback(() => t.current?.scrollToBottom(), [t])),
        (l = r.useCallback(() => {
            (Q.handleUserScrollGesture(), t.current?.scrollPageUp({ animate: !v.Ay.useReducedMotion }));
        }, [Q, t])),
        (i = r.useCallback(() => {
            (Q.handleUserScrollGesture(), t.current?.scrollPageDown({ animate: !v.Ay.useReducedMotion }));
        }, [Q, t])),
        (0, lQ.Vo)({ event: el.jej.SCROLLTO_PRESENT, handler: n }),
        (0, lQ.Vo)({ event: el.jej.SCROLL_PAGE_UP, handler: l }),
        (0, lQ.Vo)({ event: el.jej.SCROLL_PAGE_DOWN, handler: i }));
    let eh = (0, S.R7)(),
        { ref: em, ...eg } = (0, d.LT)(ei),
        ep = r.useRef(null),
        eA = r.useMemo(() => ({ ref: ep, padding: om }), []),
        eC = (0, j.A)((e) => {
            let t = e?.getScrollerNode() ?? null;
            ((Q.ref.current = e), (em.current = t), (ep.current = t));
        }),
        eE = (0, u.bG)([U.A], () => U.A.gradientPreset),
        ex = e4.eh.useSetting().customUserThemeSettings,
        eI = (0, l$.V)(),
        eS = (0, lV.Q)(),
        ey = null != eE || (null != ex && !eI) || null != eS,
        eb = r.useMemo(() => (G ? (F ? oh.gA : oh.ru) : oh.Zd), [G, F]),
        ej = r.useMemo(() => (G ? (F ? oh.cz : oh.XF) : oh.U6), [G, F]);
    return (0, a.jsxs)(d.hD, {
        navigator: ei,
        children: [
            ed,
            null != eu && eu,
            (0, a.jsxs)("div", {
                className: c()(oh.Og, s, `group-spacing-${o}`),
                children: [
                    null == eu && er,
                    (0, a.jsxs)(K, {
                        channel: g,
                        scrollManager: Q,
                        children: [
                            (0, a.jsx)(og, {
                                ref: eC,
                                customTheme: !0,
                                className: c()(m, oh.XG, ey ? ej : void 0),
                                contentClassName: oh.gT,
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
                                children: (0, a.jsxs)(y.W.Provider, {
                                    value: eA,
                                    children: [
                                        ec,
                                        (0, a.jsx)(h.U, {
                                            value: ee,
                                            children: (0, a.jsxs)("ol", {
                                                className: oh.bv,
                                                "aria-label": eP.intl.formatToPlainString(eP.t.XarRiL, {
                                                    channelName: B ?? "",
                                                }),
                                                ...eg,
                                                children: [
                                                    (0, a.jsx)("span", {
                                                        className: oh.$4,
                                                        id: "messagesNavigationDescription",
                                                        "aria-hidden": !0,
                                                        children: eP.intl.string(eP.t["Spb3s/"]),
                                                    }),
                                                    ea,
                                                    (0, a.jsx)("div", {
                                                        className: c()({
                                                            [oh.lB]: !k,
                                                            [oh.Ie]: 0 === p.length && !p.loadingMore,
                                                            [oh.Fb]:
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
                            ey ? null : (0, a.jsx)("div", { className: eb }),
                            eo,
                            (0, a.jsx)(lH, { channel: g, scrollManager: Q }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let oA = r.memo(function (e) {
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
                n = (0, u.bG)([tA.A], () => null == t || tA.A.canChatInGuild(t), [t]),
                { canManageMessages: l, permissionVersion: i } = (0, u.cf)(
                    [tf.A],
                    () => ({
                        canManageMessages: tf.A.can(el.xBc.MANAGE_MESSAGES, e),
                        permissionVersion: null != t ? tf.A.getGuildVersion(t) : null,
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
            let e = e4.hH.useSetting(),
                t = e4.gs.useSetting(),
                {
                    messageGroupSpacing: n,
                    fontSize: l,
                    keyboardModeEnabled: i,
                } = (0, u.cf)([v.Ay], () => {
                    let { messageGroupSpacing: e, fontSize: t, keyboardModeEnabled: n } = v.Ay;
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
            oldestUnreadMessageId: I,
            editingMessageId: S,
            isGameInvitesPost: y,
        } = (function (e) {
            var t, n;
            let l,
                i = (0, u.bG)([eA.A], () => eA.A.getMessages(e.id), [e.id]),
                s = (0, u.bG)([lJ.Ay], () => lJ.Ay.getOldestUnreadMessageId(e.id) ?? null, [e.id]),
                { enabled: a } = ee.useExperiment({ location: "41de6d_1" }, { autoTrackExposure: !1 }),
                o = lY.default.getUser(ed.default.getId())?.hasFlag(el.nhx.SPAMMER) ?? !1,
                c = (0, _.cI)(e),
                d = (0, lB.A)("use_topic_dividers_in_chat"),
                h = (0, u.yK)([lq.A], () => (c && d ? (lq.A.summaries(e.id) ?? []) : []), [c, e.id, d]),
                m = (0, u.bG)([lq.A], () => (c ? lq.A.selectedSummary(e.id) : null), [c, e.id]),
                g = ((t = e.id), (0, u.bG)([F.A], () => F.A.getConversation(t) ?? void 0, [t])),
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
                                    if (!t.isPrivate()) return [k, D];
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
                        N.A.isSubscribed(e) || T.h.dispatch({ type: "PRESENCE_SUBSCRIPTIONS_ADD", subscription: e });
                }, [l]);
            })(i, e);
            let A = (0, lK.YG)(e),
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
                                g = null != a ? en.default.extractTimestamp(a) : null,
                                p = null;
                            return (
                                !u &&
                                    i.isForumPost() &&
                                    !s.hasMoreBefore &&
                                    !s.first()?.isFirstMessageInForumPost(i) &&
                                    h.push({ type: el.TZK.FORUM_POST_ACTION_BAR }),
                                s.forEach((e) => {
                                    var A, f;
                                    let C, E, x;
                                    if (u && e.isFirstMessageInForumPost(i)) return;
                                    if (null != o && o.length > 0) {
                                        let t = en.default.extractTimestamp(e.id);
                                        for (let e = 0; e < o.length; e++) {
                                            if (null == o[e]) continue;
                                            let n = en.default.extractTimestamp(o[e].startId),
                                                l = en.default.extractTimestamp(o[e].endId);
                                            if (t >= n && t <= l) {
                                                if (p === o[e].id) break;
                                                (h.push({
                                                    type: el.TZK.DIVIDER,
                                                    content: o[e].topic,
                                                    contentKey: o[e].id,
                                                }),
                                                    (p = o[e].id));
                                                break;
                                            }
                                        }
                                    }
                                    let I = (0, et.i$)(e.timestamp, "LL");
                                    I !== t &&
                                        null == p &&
                                        (h.push({ type: el.TZK.DIVIDER, content: I, contentKey: I }), (t = I));
                                    let S = h[h.length - 1],
                                        y = null,
                                        b = (0, ea.kf)(e);
                                    m = m || b;
                                    let _ = ep(i, e, b && r);
                                    (null !== _ &&
                                        ([y, S] =
                                            ((E = A = S),
                                            null == A || A.type !== _
                                                ? ((C = { type: _, content: [], key: e.id }), h.push(C))
                                                : (E = (C = A).content[C.content.length - 1]),
                                            [C, E])),
                                    a === e.id && null != g)
                                        ? (null != S && S.type === el.TZK.DIVIDER
                                              ? (S.unreadId = e.id)
                                              : null !== y
                                                ? ((f = y),
                                                  e.isFirstMessageInForumPost(i) ||
                                                      f.content.push({ type: el.TZK.DIVIDER, unreadId: e.id }),
                                                  (f.hasUnread = !0))
                                                : e.isFirstMessageInForumPost(i) ||
                                                  h.push({ type: el.TZK.DIVIDER, unreadId: e.id }),
                                          (g = null))
                                        : null != g &&
                                          en.default.extractTimestamp(e.id) > g &&
                                          (e.isFirstMessageInForumPost(i) ||
                                              h.push({ type: el.TZK.DIVIDER, unreadId: e.id }),
                                          (g = null));
                                    let j =
                                        null !=
                                        (x = (function (e, t) {
                                            if (em.get(t.id) === e.id) return eg(e, t.id);
                                            if (
                                                null == e.applicationId ||
                                                !(0, eo.Lt)(e.flags, el.pr7.SENT_BY_SOCIAL_LAYER_INTEGRATION) ||
                                                !t.isDM() ||
                                                e.author.id === ed.default.getId() ||
                                                null != e.activity ||
                                                (0, eo.Lt)(t.recipientFlags ?? 0, er.o.DISMISSED_IN_GAME_MESSAGE_NUX) ||
                                                em.has(t.id)
                                            )
                                                return null;
                                            let n = eg(e, t.id);
                                            em.set(t.id, e.id);
                                            let l = (0, eo.lA)(
                                                t.recipientFlags ?? 0,
                                                er.o.DISMISSED_IN_GAME_MESSAGE_NUX,
                                                !0,
                                            );
                                            return (ec.A.updatePrivateChannelRecipientFlags(t.id, l), n);
                                        })(e, i))
                                            ? { message: x, position: "before" }
                                            : null;
                                    null != j &&
                                        "before" === j.position &&
                                        h.push({ type: el.TZK.MESSAGE, content: j.message, groupId: j.message.id });
                                    let v = S?.type === el.TZK.MESSAGE ? l : S;
                                    (0, es.l)(i, v, e) && (n = e.id);
                                    let T = {
                                        type:
                                            e.type === el.lAJ.THREAD_STARTER_MESSAGE
                                                ? el.TZK.THREAD_STARTER_MESSAGE
                                                : el.TZK.MESSAGE,
                                        content: e,
                                        groupId: n,
                                    };
                                    n === e.id && (l = T);
                                    let { jumpSequenceId: N, jumpFlash: M, jumpTargetId: R } = s;
                                    (M && e.id === R && null != N && (T.flashKey = N),
                                        s.jumpTargetId === e.id && (T.jumpTarget = !0),
                                        null != c &&
                                            e.id === c.startId &&
                                            c.count > 1 &&
                                            h.push({
                                                type: el.TZK.DIVIDER,
                                                content: c.topic,
                                                contentKey: c.startId,
                                                isSummaryDivider: !0,
                                            }),
                                        null != d &&
                                            e.id === d.startMessageId &&
                                            d.messageCount > 1 &&
                                            (h.push({
                                                type: el.TZK.DIVIDER,
                                                content: d.title,
                                                contentKey: `conv-start-${d.id}`,
                                                isConversationChannelHeader: !0,
                                                flashKey: T.flashKey,
                                            }),
                                            (T.flashKey = void 0)),
                                        null !== y
                                            ? (y.content.push(T), T.jumpTarget && (y.hasJumpTarget = !0))
                                            : h.push(T),
                                        e.isFirstMessageInForumPost(i) &&
                                            h.push({ type: el.TZK.FORUM_POST_ACTION_BAR }),
                                        null != j &&
                                            "after" === j.position &&
                                            h.push({ type: el.TZK.MESSAGE, content: j.message, groupId: j.message.id }),
                                        null != c &&
                                            e.id === c.endId &&
                                            c.count > 1 &&
                                            h.push({
                                                type: el.TZK.DIVIDER,
                                                contentKey: c.endId,
                                                isSummaryDivider: !0,
                                            }));
                                }),
                                m && (0, ea.iJ)(i) && ee.trackExposure({ location: "416cc9_1" }),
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
                channelStream: f,
                oldestUnreadMessageId: s,
                editingMessageId: (0, u.bG)([e5.A], () => e5.A.getEditingMessage(e.id)?.id),
                isGameInvitesPost: A,
            };
        })(t),
        b = (0, l0.A)(f, d);
    return (0, a.jsx)(lW.Bs.Provider, {
        value: b,
        children: (0, a.jsx)(l4.t, {
            children: (0, a.jsx)(op, {
                ...c,
                messageGroupSpacing: g,
                showNewMessagesBar: !0,
                channel: t,
                messageDisplayCompact: !s && (i || A),
                messages: E,
                channelStream: x,
                permissionVersion: h,
                uploads: (0, u.bG)([lX.A], () => lX.A.getFiles(t.id), [t]),
                unreadCount: (0, u.bG)([lJ.Ay], () => lJ.Ay.getUnreadCount(t.id), [t]),
                hasUnreads: null != I,
                canChat: m,
                editingMessageId: S,
                fontSize: p,
                keyboardModeEnabled: C,
                showingQuarantineBanner: n,
                hideSummaries: l,
                typingGradient: o,
                isGameInvitesPost: y,
            }),
        }),
    });
});
