n.d(t, { q: () => eJ });
var i = n(477900),
    l = n(582128),
    a = n(503698),
    r = n.n(a),
    o = n(284009),
    s = n.n(o),
    c = n(115560),
    d = n(935399),
    u = n(317097),
    m = n(855986),
    p = n(265872),
    g = n(939249),
    A = n(565645),
    I = n(765548),
    h = n(775602),
    f = n(114166),
    y = n(149468),
    x = n(776310),
    v = n(156150),
    E = n(615300),
    C = n(717421),
    T = n(21161),
    N = n(750506),
    j = n(147421),
    S = n(486020),
    b = n(690521),
    _ = n(77183),
    R = n(889355);
let k = [];
function O(e) {
    let { messageId: t, emoji: n, startPosition: a, targetPosition: r } = e,
        [o, s] = l.useState(0),
        [c, d] = l.useState(0),
        [u, m] = l.useState(null),
        { confettiCanvas: p } = l.useContext(T.x),
        g = (0, x.f9)(p, u),
        I = l.useMemo(
            () => [
                {
                    src: null == n.id ? b.Ay.getURL(n.name) : S.Ay.getEmojiURL({ id: n.id, animated: !1, size: 22 }),
                    colorize: !1,
                },
            ],
            [n.name, n.id],
        ),
        h = r.x - (r.width / 2) * 0.5,
        f = r.y - (r.height / 2) * 0.5,
        y = (0, C.z)({
            from: { y: a.y },
            to: { y: f },
            config: { duration: 450, easing: E.A.Easing.in(E.A.Easing.exp) },
            onChange: (e) => {
                let { y: t } = e;
                d(t);
            },
        }),
        O = (0, C.z)({
            from: { x: a.x, scale: 1, opacity: 1 },
            to: { x: h, scale: 0.5, opacity: 0.4 },
            config: { duration: 450, easing: E.A.Easing.in(E.A.Easing.ease) },
            onRest: () => {
                (0, j.p)(t, n.name, n.id);
            },
            onChange: (e) => {
                let { x: t } = e;
                s(t);
            },
        });
    return (
        l.useEffect(() => {
            o > 0 && c > 0 && g.createConfetti({ ..._.Mw, position: { type: "static", value: { x: o, y: c } } });
        }, [g, o, c]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(x.K_, { ref: m, sprites: I, colors: k, spriteWidth: 28, spriteHeight: 28 }),
                (0, i.jsx)(N.Ay, {
                    children: (0, i.jsx)(v.animated.div, {
                        style: { ...y },
                        className: R.qq,
                        children: (0, i.jsx)(v.animated.div, {
                            style: { ...O, opacity: O.opacity },
                            children: (0, i.jsx)(A.A, {
                                className: R.Zg,
                                emojiId: n.id,
                                emojiName: n.name,
                                animated: n.animated,
                                size: "jumbo",
                            }),
                        }),
                    }),
                }),
            ],
        })
    );
}
var L = n(891734),
    P = n(202384),
    M = n(698405),
    U = n(435558),
    D = n.n(U),
    G = n(164636),
    B = n(3137),
    V = n(620141),
    w = n(19309),
    J = n(224964),
    Y = n(31408);
function z(e) {
    let { reactionRef: t, count: n } = e,
        i = l.useRef(n),
        a = (0, G.bG)([B.A], () => B.A.getState()),
        r = (0, J.A)();
    return (
        l.useEffect(() => {
            if (n > i.current) {
                let e = (0, w.A)(t.current);
                if (null != e) {
                    let t = (0, U.clamp)(n, a.confettiCount / 2, 2 * a.confettiCount);
                    r.fire(e.x, e.y, { count: t });
                }
            }
            i.current = n;
        }, [n, r, a.confettiCount, t]),
        null
    );
}
function H(e) {
    return (0, i.jsx)(V.A, { confettiLocation: Y.k.REACTION, children: (0, i.jsx)(z, { ...e }) });
}
var W = n(694080),
    F = n(82498),
    q = n(983067),
    X = n(649963),
    $ = n(815807),
    Z = n(834730),
    K = n(403581),
    Q = n(505527),
    ee = n(465794),
    et = n(287809),
    en = n(927578),
    ei = n(847374),
    el = n(121681),
    ea = n(770335),
    er = n(490035),
    eo = n(433716),
    es = n(624793),
    ec = n(731383),
    ed = n(450707),
    eu = n(103048),
    em = n(188645),
    ep = n(71393),
    eg = n(967198),
    eA = n(682901),
    eI = n(146587),
    eh = n(961814);
function ef(e) {
    let {
        emojiId: t,
        expressionSourceGuild: n,
        hasJoinedExpressionSourceGuild: l,
        onClose: a,
        popoutData: r,
        currentGuildId: o,
        nonce: s,
    } = e;
    (0, ec.i)({ emojiId: t, currentGuildId: o, popoutData: r, emojiSourceGuildId: n?.id, nonce: s });
    let c = n?.isDiscoverable() ?? !1,
        d = null != n && c,
        u = (n?.emojis?.length ?? 0) > 1;
    return d
        ? null == n
            ? null
            : (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)("div", {
                          className: eh.h2,
                          children: (0, i.jsx)(eu.G7, {
                              expressionSourceGuild: n,
                              hasJoinedExpressionSourceGuild: l,
                              isDisplayingJoinGuildButtonInPopout: r.type === ed.u.JOIN_GUILD,
                              closePopout: a,
                          }),
                      }),
                      u &&
                          (0, i.jsx)(eu.mG, {
                              emojiId: t,
                              expressionSourceGuild: n,
                              hasJoinedEmojiSourceGuild: l,
                              onClose: a,
                              popoutData: r,
                              isDisplayingButtonInTopSection: !1,
                          }),
                  ],
              })
        : (0, i.jsx)(Z.E, { variant: "body-sm/normal", "aria-label": r.type, children: r.emojiDescription });
}
function ey(e) {
    let t,
        { emojiId: n, onClose: a, nonce: o, showingMoreEmojis: s, setShowingMoreEmojis: c } = e,
        d = (0, er.H)("reaction_emoji_details"),
        { joinedEmojiSourceGuild: u } = (0, m.cf)([el.Ay, ep.A], () => {
            let e = el.Ay.getCustomEmojiById(n);
            return { joinedEmojiSourceGuild: e?.type === ea.i.GUILD ? ep.A.getGuild(e?.guildId) : void 0 };
        }),
        [p, A] = l.useState(void 0),
        [I, h] = l.useState(void 0),
        [f, y] = l.useState(null),
        [x, v] = l.useState(null),
        [E, C] = l.useState(!1),
        [T, N] = l.useState(!1),
        j = null != u,
        S = p?.isDiscoverable() ?? !1,
        b = eg.A.getGuildId(),
        _ = null != b && (b === p?.id || b === u?.id),
        R = et.default.getCurrentUser(),
        k = en.Ay.isPremium(R, eA.PremiumTypes.TIER_2),
        O = (0, ed.O)({
            sourceType: f,
            expressionSourceApplication: I ?? null,
            isPremium: en.Ay.isPremium(R),
            hasJoinedEmojiSourceGuild: j,
            isDiscoverable: S,
            emojiComesFromCurrentGuild: _,
            isUnusableRoleSubscriptionEmoji: !1,
            userIsRoleSubscriber: !1,
            isRoleSubscriptionEmoji: !1,
            shouldHideRoleSubscriptionCTA: !1,
        });
    l.useEffect(() => {
        !s ||
            T ||
            j ||
            (async function () {
                C(!0);
                let e = null != n ? await (0, es.g_)(n) : null;
                if (null != e)
                    switch ((y(e.type), e.type)) {
                        case es.rV.APPLICATION:
                            h(e.application);
                            break;
                        case es.rV.GUILD:
                            A(e.guild);
                            break;
                        case es.rV.PACK:
                            v(e.pack);
                    }
                else A(null);
                (C(!1), N(!0));
            })();
    }, [n, s, T, j]);
    let L = s && T;
    return j
        ? null
        : L && d && f === es.rV.PACK && null != x
          ? (0, i.jsx)(eo.A, { pack: x, isNitroTier2: k, surface: "reaction_emoji_popout", onClose: a })
          : (0, i.jsxs)("div", {
                children: [
                    L
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)("div", { className: eh.Hw }),
                                  null != O.emojiDescription &&
                                      O.type !== ed.u.UNAVAILABLE &&
                                      (0, i.jsx)(Z.E, {
                                          variant: "body-sm/normal",
                                          "aria-label": O.type,
                                          children: O.emojiDescription,
                                      }),
                              ],
                          })
                        : ((t = eI.intl.string(eI.t["Igv+LS"])),
                          (0, i.jsxs)(g.D, {
                              onClick: function () {
                                  c(!s);
                              },
                              className: eh.s4,
                              children: [
                                  (0, i.jsx)(Z.E, {
                                      variant: "body-sm/normal",
                                      color: "none",
                                      "aria-label": t,
                                      children: t,
                                  }),
                                  (0, i.jsx)(ei.ChevronSmallDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: r()(eh.Po, { [eh.Kk]: !s }),
                                  }),
                              ],
                          })),
                    E
                        ? (0, i.jsx)(em.Y0, { className: eh.eF })
                        : L &&
                          (0, i.jsx)(ef, {
                              emojiId: n,
                              expressionSourceGuild: p,
                              hasJoinedExpressionSourceGuild: j,
                              onClose: a,
                              popoutData: O,
                              currentGuildId: b,
                              nonce: o,
                          }),
                ],
            });
}
var ex = n(191226),
    ev = n(912842);
function eE(e) {
    let {
        emoji: t,
        message: n,
        type: l,
        meBurst: a,
        isBurstReaction: o = !1,
        tooltipText: s,
        tooltipTextAria: c,
        onMouseEnter: d,
        onMouseLeave: u,
        onReactionClick: p,
        isKeyboardNavigation: I,
        emojiSizeTooltip: h,
        nonce: f,
        showingMoreEmojis: y,
        setShowingMoreEmojis: x,
        readOnly: v = !1,
    } = e;
    function E() {
        u();
        let e = o ? Q.v6.BURST : Q.v6.NORMAL;
        (0, ex.$)(n, { emoji: t, reactionType: e });
    }
    let C = "string" == typeof s ? "" === s.trim() : null == s;
    function T() {
        return C || null == s || null == c
            ? null
            : (0, i.jsx)(Z.E, { variant: "body-sm/normal", className: ev.Of, "aria-label": c, children: s });
    }
    let N = (0, m.bG)([et.default], () => et.default.getCurrentUser()),
        j = (0, en.TW)(N);
    function S() {
        return (
            null != t.id &&
            (0, i.jsx)(ey, { emojiId: t.id, onClose: u, nonce: f, showingMoreEmojis: y, setShowingMoreEmojis: x })
        );
    }
    if (l === Q.v6.BURST)
        return (0, i.jsxs)("div", {
            className: ev.xQ,
            onMouseEnter: d,
            onMouseLeave: u,
            children: [
                (0, i.jsx)(g.D, {
                    className: ev.fu,
                    onClick: E,
                    children: (0, i.jsxs)("div", {
                        className: ev.Ok,
                        children: [
                            (0, i.jsx)(A.A, {
                                className: ev.JS,
                                emojiId: t.id,
                                emojiName: t.name,
                                animated: t.animated,
                                size: h,
                            }),
                            T(),
                        ],
                    }),
                }),
                a
                    ? (0, i.jsxs)("div", {
                          className: r()(ev.h7, ev.j9),
                          children: [
                              j &&
                                  (0, i.jsx)(K.NitroWheelIcon, { size: "md", className: ev.eH, color: "currentColor" }),
                              (0, i.jsx)(Z.E, {
                                  variant: "body-sm/normal",
                                  className: ev.Of,
                                  children: eI.intl.string(eI.t.ZbNJXn),
                              }),
                          ],
                      })
                    : j
                      ? (0, i.jsxs)("div", {
                            className: r()(ev.h7, ev.j9, ev.rL),
                            children: [
                                (0, i.jsx)(K.NitroWheelIcon, { size: "md", className: ev.eH, color: "currentColor" }),
                                (0, i.jsx)(g.D, {
                                    onClick: p,
                                    children: (0, i.jsx)(Z.E, {
                                        variant: "body-sm/normal",
                                        className: ev.Of,
                                        "aria-label": "super reaction tooltip cta",
                                        children: eI.intl.string(eI.t.kVfuVu),
                                    }),
                                }),
                            ],
                        })
                      : I
                        ? null
                        : (0, i.jsx)("div", {
                              className: r()(ev.h7, ev.j9),
                              children: (0, i.jsxs)("div", {
                                  children: [
                                      (0, i.jsx)(Z.E, {
                                          variant: "body-sm/normal",
                                          "aria-label": "super reaction tooltip upsell",
                                          children: eI.intl.string(eI.t.W1bMkq),
                                      }),
                                      (0, i.jsx)("div", {
                                          className: ev.Yq,
                                          children: (0, i.jsx)(ee.A, {
                                              subscriptionTier: eA.pe.TIER_2,
                                              buttonTextOverride: eI.intl.string(eI.t.mr4K7D),
                                              variantOverride: "expressive",
                                              size: "md",
                                              fullWidth: !0,
                                              onClick: (e) => e.stopPropagation(),
                                          }),
                                      }),
                                  ],
                              }),
                          }),
                S(),
            ],
        });
    let b = (0, i.jsxs)("div", {
        className: r()(ev.xR, { [ev.Fs]: v }),
        children: [
            (0, i.jsx)(A.A, { className: ev.JS, emojiId: t.id, emojiName: t.name, animated: t.animated, size: h }),
            T(),
        ],
    });
    return (0, i.jsxs)("div", {
        className: ev.xQ,
        onMouseEnter: d,
        onMouseLeave: u,
        children: [v ? b : (0, i.jsx)(g.D, { onClick: E, children: b }), S()],
    });
}
var eC = n(253932),
    eT = n(734057),
    eN = n(956703),
    ej = n(129230),
    eS = n(900210),
    eb = n(994500),
    e_ = n(562153);
let eR = {
    standard: {
        reactionTooltip1NInteractive: eI.t.dgtYDJ,
        reactionTooltip1N: eI.t.mXild1,
        reactionTooltip1: eI.t.Oro30L,
        reactionTooltip2NInteractive: eI.t["0GBwVR"],
        reactionTooltip2N: eI.t.UWGs2n,
        reactionTooltip2: eI.t["p+0jvt"],
        reactionTooltip3NInteractive: eI.t["dK6/7W"],
        reactionTooltip3N: eI.t["UnXdX/"],
        reactionTooltip3: eI.t.bbPMcR,
        reactionTooltipNInteractive: eI.t.Thj7LX,
        reactionTooltipN: eI.t.CRrc7c,
    },
    burst: {
        reactionTooltip1NInteractive: eI.t.G98B0W,
        reactionTooltip1N: eI.t["u/03eN"],
        reactionTooltip1: eI.t["z4q3+w"],
        reactionTooltip2NInteractive: eI.t.wkcffp,
        reactionTooltip2N: eI.t.T4EYUu,
        reactionTooltip2: eI.t.R2HykW,
        reactionTooltip3NInteractive: eI.t.OhtGxz,
        reactionTooltip3N: eI.t["M8bwl+"],
        reactionTooltip3: eI.t.sNl6XR,
        reactionTooltipNInteractive: eI.t.nsITOq,
        reactionTooltipN: eI.t.dkieH5,
    },
};
function ek(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Q.v6.NORMAL,
        i = arguments.length > 3 ? arguments[3] : void 0,
        l = eN.A.getReactions(e.getChannelId(), e.id, t, 3, n),
        a = eT.A.getChannel(e.getChannelId()),
        r = null == a || a.isPrivate() ? null : a.getGuildId(),
        o = e.getReaction(t),
        s = n === Q.v6.BURST,
        c = D()(Array.from(l?.values() ?? []))
            .reject((e) => eb.A.isBlockedOrIgnored(e.id))
            .take(3)
            .map((e) => e_.Ay.getName(r, a?.id, e))
            .value();
    if (0 === c.length) return "";
    let d = s ? eR.burst : eR.standard,
        u = Math.max(0, ((s ? o?.burst_count : o?.count) ?? 0) - c.length),
        m = (0, $.b3)(t);
    if (1 === c.length)
        if (!(u > 0)) return eI.intl.formatToPlainString(d.reactionTooltip1, { a: c[0], emojiName: m });
        else if (null != i)
            return eI.intl.format(d.reactionTooltip1NInteractive, { a: c[0], n: u, emojiName: m, onClick: i });
        else return eI.intl.formatToPlainString(d.reactionTooltip1N, { a: c[0], n: u, emojiName: m });
    if (2 === c.length)
        if (!(u > 0)) return eI.intl.formatToPlainString(d.reactionTooltip2, { a: c[0], b: c[1], emojiName: m });
        else if (null != i)
            return eI.intl.format(d.reactionTooltip2NInteractive, { a: c[0], b: c[1], n: u, emojiName: m, onClick: i });
        else return eI.intl.formatToPlainString(d.reactionTooltip2N, { a: c[0], b: c[1], n: u, emojiName: m });
    return 3 !== c.length
        ? null != i
            ? eI.intl.format(d.reactionTooltipNInteractive, { n: u, emojiName: m, onClick: i })
            : eI.intl.formatToPlainString(d.reactionTooltipN, { n: u, emojiName: m })
        : u > 0
          ? null != i
              ? eI.intl.format(d.reactionTooltip3NInteractive, {
                    a: c[0],
                    b: c[1],
                    c: c[2],
                    n: u,
                    emojiName: m,
                    onClick: i,
                })
              : eI.intl.formatToPlainString(d.reactionTooltip3N, { a: c[0], b: c[1], c: c[2], n: u, emojiName: m })
          : eI.intl.formatToPlainString(d.reactionTooltip3, { a: c[0], b: c[1], c: c[2], emojiName: m });
}
var eO = n(865703),
    eL = n(73153),
    eP = n(297494),
    eM = n(60317),
    eU = n(325817),
    eD = n(608437);
let eG = l.memo(function (e) {
    let { channelId: t, messageId: n, emoji: a, useChatFontScaling: r, color: o, count: s, emojiSize: c } = e,
        d = (0, m.bG)([eS.A], () => eS.A.getEffectForEmojiId(t, n, a)),
        u = l.useMemo(() => (0, eM.e)(a, o, t, { key: d, messageId: n }), [o, d, a, t, n]),
        [p, g] = l.useState(!1),
        A = (0, m.bG)([h.Ay], () => h.Ay.useReducedMotion),
        I = eC.Sf.useSetting(),
        f = l.useCallback(() => {
            eL.h.dispatch({ type: "BURST_REACTION_EFFECT_CLEAR", channelId: t, messageId: n, emoji: a });
        }, [a, t, n]);
    return (l.useEffect(() => {
        function e() {
            if (p) return;
            let e = (0, eP.H)(`${Date.now()}${t}${n}${a.name}`) % 10;
            (e += s > 4 ? 4 : s - 1) > 7 &&
                (g(!0), (0, X.on)({ channelId: t, messageId: n, emoji: a, key: eS.W.RANDOM }));
        }
        if (p || (A && !I) || !I) return;
        e();
        let i = setInterval(e, 5e3);
        return () => {
            clearInterval(i);
        };
    }, [I, t, s, a, a.name, p, n, A]),
    null == d)
        ? null
        : (0, i.jsx)(eO.A, { className: (r ? eD : eU).effect, effect: u, onComplete: f, emojiSize: c });
});
var eB = n(652215),
    eV = n(356974),
    ew = n(988626);
let eJ = l.memo(function (e) {
    let t,
        n,
        {
            me: a,
            me_burst: o,
            readOnly: x,
            emoji: v,
            message: E,
            count: C,
            burst_count: T,
            burst_colors: N,
            hideCount: j,
            isLurking: S,
            emojiSize: b,
            emojiSizeTooltip: _ = "jumbo",
            isPendingMember: R,
            isForumToolbar: k,
            className: U,
            useChatFontScaling: D,
            type: G,
            showTooltipWhenReadOnly: B = !1,
        } = e,
        V = G === Q.v6.BURST,
        w = (0, $.IN)(a, o, G),
        J = E.getChannelId(),
        Y = (0, L.g)(V && null != N ? N : []),
        z = (0, m.bG)([eS.A], () => void 0 !== eS.A.getEffectForEmojiId(J, E.id, v)),
        Z = (0, m.bG)([h.Ay], () => h.Ay.useReducedMotion),
        K = eC.Sf.useSetting(),
        ee = et.default.getCurrentUser(),
        ei = (0, en.TW)(ee),
        el = (0, m.bG)([eS.A], () => eS.A.getReactionPickerAnimation(E.id, v.name, v.id)),
        ea = V && (z || null != el),
        [er, eo] = l.useState(null),
        [es, ec] = l.useState(null),
        [ed, eu] = l.useState(!1),
        em = l.useRef(null),
        eg = l.useRef(null),
        eI = l.useRef(null),
        eh = l.useRef(!1),
        ef = l.useRef(!1),
        [ey] = l.useState(() => (0, c.A)()),
        ex = l.useCallback(() => {
            let e = eT.A.getChannel(J),
                t = V
                    ? ei
                        ? eA.e.EMOJI_IN_BURST_REACTION_HOVER
                        : eA.e.EMOJI_IN_BURST_REACTION_HOVER_UPSELL
                    : eA.e.EMOJI_IN_REACTION_HOVER;
            (y.Ay.trackWithMetadata(eB.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                type: t,
                expression_id: v.id,
                expression_name: v.name,
                is_animated: v.animated,
                is_custom: null != v.id,
                nonce: ey,
            }),
                V &&
                    null != e &&
                    !ei &&
                    (ej.default.track(eB.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: eA.e.BURST_REACTION_UPSELL,
                        location: {
                            page: e?.getGuildId() != null ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                            section: (0, $.sn)(e),
                            object: eB.ZSU.EMOJI_REACTION_TOOLTIP_UPSELL,
                        },
                    }),
                    (0, W.sq)(eB.U7l.PREMIUM_UPSELL_VIEWED, null, () => (0, F.uq)(eA.e.BURST_REACTION_UPSELL))));
        }, [J, v, V, ei, ey]);
    function ev(e) {
        let { closePopout: t } = e,
            n = eT.A.getChannel(E.getChannelId()),
            l = ep.A.getGuild(n?.getGuildId());
        return S && null != l
            ? (0, i.jsx)(M.A, { ctaRef: em, type: M.w.REACTIONS, guild: l, closePopout: t })
            : (0, i.jsx)(i.Fragment, {});
    }
    function eb(e) {
        e.stopPropagation();
        let t = eT.A.getChannel(E.getChannelId());
        if (S) return void em.current?.focus();
        if (V && !ei)
            return void (0, q.z)({
                analytics: {
                    type: eA.e.BURST_REACTION_UPSELL,
                    page: t?.getGuildId() != null ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                    section: null != t ? (0, $.sn)(t) : void 0,
                    object: eB.ZSU.EMOJI_REACTION_UPSELL,
                },
            });
        if (R)
            return void (function () {
                if (!R) return;
                let e = eT.A.getChannel(J);
                if (null == e) return;
                let t = e.getGuildId();
                null != t && (0, P.Ze)(t);
            })();
        if (x) return;
        let n = k ? X.qN.FORUM_TOOLBAR : X.qN.MESSAGE_INLINE_BUTTON,
            i = { burst: V };
        w
            ? (0, X.et)({ channelId: J, messageId: E.id, emoji: v, location: n, options: i })
            : (0, X.BB)(J, E.id, v, n, i);
    }
    let e_ = (0, I.A)(() => {
            let e = ek(E, v, G),
                t = eh.current ? e : ek(E, v, G, eB.tEg);
            (s()("string" == typeof e, "tooltipTextAria is not a string"), eo(t), ec(e));
        }),
        eR = l.useCallback(() => {
            (eo(null),
                ec(null),
                eu(!1),
                eN.A.removeChangeListener(e_),
                ef.current && ej.default.track(eB.HAw.CLOSE_POPOUT, { nonce: ey }));
        }, [ey, e_]),
        eL = l.useRef(null);
    l.useEffect(
        () => () => {
            clearTimeout(eL.current);
        },
        [],
    );
    let eP = l.useCallback(() => {
        ((ef.current = !0), clearTimeout(eL.current), e_(), eN.A.addChangeListener(e_));
    }, [e_]);
    function eM(e) {
        let t = G === Q.v6.BURST;
        (t && !Z && K && (0, X.on)({ channelId: E.getChannelId(), messageId: E.id, emoji: v, key: eS.W.HOVER }),
            (eh.current = "focus" === e.type),
            clearTimeout(eL.current),
            (!x || B) &&
                (eL.current = setTimeout(
                    () => {
                        (eP(), ex());
                    },
                    t ? 750 : 500,
                )));
    }
    function eU() {
        ((eh.current = !1),
            clearTimeout(eL.current),
            (eL.current = setTimeout(() => {
                eR();
            }, 200)));
    }
    (0, d.l0)(() => {
        eR();
    });
    let eD = D ? ew : eV,
        eJ = {},
        eY = V ? T : C;
    if (V && null != Y) {
        let { accentColor: e, backgroundColor: i, opacity: l } = Y,
            a = (0, u.xp)(i ?? "", l) ?? "";
        (w && (eJ.borderColor = i), (eJ.background = a), (t = e), (n = e));
    }
    let ez = eI.current?.getBoundingClientRect(),
        eH = null != el && null != ez,
        eW = null == el;
    return (0, i.jsx)(p.Y, {
        targetElementRef: eI,
        shouldShow: null != er && "" !== er,
        renderPopout: function () {
            return (0, i.jsx)(eE, {
                emoji: v,
                message: E,
                type: G,
                meBurst: o,
                isBurstReaction: V,
                tooltipText: er,
                tooltipTextAria: es,
                onMouseEnter: eP,
                onMouseLeave: eU,
                onReactionClick: eb,
                isKeyboardNavigation: eh.current,
                emojiSizeTooltip: _,
                nonce: ey,
                showingMoreEmojis: ed,
                setShowingMoreEmojis: eu,
                readOnly: x,
            });
        },
        avoidancePadding: ed ? void 0 : { top: 120 },
        nudgeAlignIntoViewport: !0,
        position: "top",
        align: "center",
        children: () =>
            (0, i.jsx)("div", {
                onMouseEnter: eM,
                onMouseLeave: eU,
                ref: eI,
                children: (0, i.jsx)("div", {
                    className: r()(eD.reaction, U, {
                        [eD.reactionMe]: w,
                        [eD.reactionReadOnly]: x && !S && !R,
                        [eD.shakeReaction]: ea && null == el,
                    }),
                    style: eJ,
                    children: (0, i.jsx)(p.Y, {
                        targetElementRef: eg,
                        renderPopout: ev,
                        position: "top",
                        children: (e) =>
                            (0, i.jsxs)(g.D, {
                                ...e,
                                innerRef: eg,
                                className: eD.reactionInner,
                                onClick: eb,
                                "aria-disabled": x,
                                "aria-label": (0, $.mb)(w, eY, v, V),
                                "aria-pressed": w,
                                children: [
                                    (0, i.jsx)("div", {
                                        className: r()({ [eD.burstGlow]: V }),
                                        style: { boxShadow: `0 0 16px ${n}` },
                                    }),
                                    (0, i.jsxs)("div", {
                                        children: [
                                            V
                                                ? (0, i.jsxs)(i.Fragment, {
                                                      children: [
                                                          eH &&
                                                              (0, i.jsx)(O, {
                                                                  messageId: E.id,
                                                                  emoji: v,
                                                                  startPosition: el,
                                                                  targetPosition: ez,
                                                              }),
                                                          eW &&
                                                              (0, i.jsx)(eG, {
                                                                  count: T,
                                                                  emoji: v,
                                                                  channelId: E.getChannelId(),
                                                                  messageId: E.id,
                                                                  useChatFontScaling: D,
                                                                  color: n,
                                                                  emojiSize: eO.x.NORMAL,
                                                              }),
                                                      ],
                                                  })
                                                : null,
                                            (0, i.jsx)(A.A, {
                                                className: r()({ [eD.hideEmoji]: ea }),
                                                emojiId: v.id,
                                                emojiName: v.name,
                                                size: b,
                                                animated: v.animated,
                                            }),
                                        ],
                                    }),
                                    j
                                        ? null
                                        : (0, i.jsx)(f.A, {
                                              className: eD.reactionCount,
                                              value: eY,
                                              color: t,
                                              digitWidth: 12,
                                          }),
                                    (0, i.jsx)(H, { count: eY, reactionRef: eI }),
                                ],
                            }),
                    }),
                }),
            }),
    });
});
