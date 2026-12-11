n.d(t, { q: () => ez });
var i = n(477900),
    o = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(284009),
    s = n.n(a),
    c = n(115560),
    u = n(935399),
    d = n(317097),
    m = n(855986),
    g = n(265872),
    f = n(939249),
    p = n(565645),
    h = n(765548),
    j = n(775602),
    x = n(114166),
    N = n(149468),
    A = n(776310),
    T = n(156150),
    I = n(615300),
    C = n(717421),
    E = n(21161),
    v = n(750506),
    b = n(147421),
    S = n(486020),
    R = n(690521),
    y = n(77183),
    _ = n(889355);
let L = [];
function k(e) {
    let { messageId: t, emoji: n, startPosition: l, targetPosition: r } = e,
        [a, s] = o.useState(0),
        [c, u] = o.useState(0),
        [d, m] = o.useState(null),
        { confettiCanvas: g } = o.useContext(E.x),
        f = (0, A.f9)(g, d),
        h = o.useMemo(
            () => [
                {
                    src: null == n.id ? R.Ay.getURL(n.name) : S.Ay.getEmojiURL({ id: n.id, animated: !1, size: 22 }),
                    colorize: !1,
                },
            ],
            [n.name, n.id],
        ),
        j = r.x - (r.width / 2) * 0.5,
        x = r.y - (r.height / 2) * 0.5,
        N = (0, C.z)({
            from: { y: l.y },
            to: { y: x },
            config: { duration: 450, easing: I.A.Easing.in(I.A.Easing.exp) },
            onChange: (e) => {
                let { y: t } = e;
                u(t);
            },
        }),
        k = (0, C.z)({
            from: { x: l.x, scale: 1, opacity: 1 },
            to: { x: j, scale: 0.5, opacity: 0.4 },
            config: { duration: 450, easing: I.A.Easing.in(I.A.Easing.ease) },
            onRest: () => {
                (0, b.p)(t, n.name, n.id);
            },
            onChange: (e) => {
                let { x: t } = e;
                s(t);
            },
        });
    return (
        o.useEffect(() => {
            a > 0 && c > 0 && f.createConfetti({ ...y.Mw, position: { type: "static", value: { x: a, y: c } } });
        }, [f, a, c]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(A.K_, { ref: m, sprites: h, colors: L, spriteWidth: 28, spriteHeight: 28 }),
                (0, i.jsx)(v.Ay, {
                    children: (0, i.jsx)(T.animated.div, {
                        style: { ...N },
                        className: _.qq,
                        children: (0, i.jsx)(T.animated.div, {
                            style: { ...k, opacity: k.opacity },
                            children: (0, i.jsx)(p.A, {
                                className: _.Zg,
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
var O = n(891734),
    P = n(202384),
    G = n(698405),
    U = n(435558),
    M = n.n(U),
    D = n(164636),
    w = n(3137),
    B = n(620141),
    H = n(19309),
    z = n(224964),
    V = n(31408);
function W(e) {
    let { reactionRef: t, count: n } = e,
        i = o.useRef(n),
        l = (0, D.bG)([w.A], () => w.A.getState()),
        r = (0, z.A)();
    return (
        o.useEffect(() => {
            if (n > i.current) {
                let e = (0, H.A)(t.current);
                if (null != e) {
                    let t = (0, U.clamp)(n, l.confettiCount / 2, 2 * l.confettiCount);
                    r.fire(e.x, e.y, { count: t });
                }
            }
            i.current = n;
        }, [n, r, l.confettiCount, t]),
        null
    );
}
function J(e) {
    return (0, i.jsx)(B.A, { confettiLocation: V.k.REACTION, children: (0, i.jsx)(W, { ...e }) });
}
var q = n(694080),
    F = n(82498),
    Z = n(32605),
    K = n(649963),
    X = n(815807),
    $ = n(834730),
    Q = n(403581),
    Y = n(505527),
    ee = n(465794),
    et = n(287809),
    en = n(927578),
    ei = n(847374),
    eo = n(121681),
    el = n(770335),
    er = n(490035),
    ea = n(433716),
    es = n(624793),
    ec = n(731383),
    eu = n(450707),
    ed = n(103048),
    em = n(188645),
    eg = n(71393),
    ef = n(967198),
    ep = n(682901),
    eh = n(146587),
    ej = n(961814);
function ex(e) {
    let {
        emojiId: t,
        expressionSourceGuild: n,
        hasJoinedExpressionSourceGuild: o,
        onClose: l,
        popoutData: r,
        currentGuildId: a,
        nonce: s,
    } = e;
    (0, ec.i)({ emojiId: t, currentGuildId: a, popoutData: r, emojiSourceGuildId: n?.id, nonce: s });
    let c = n?.isDiscoverable() ?? !1,
        u = null != n && c,
        d = (n?.emojis?.length ?? 0) > 1;
    return u
        ? null == n
            ? null
            : (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)("div", {
                          className: ej.h2,
                          children: (0, i.jsx)(ed.G7, {
                              expressionSourceGuild: n,
                              hasJoinedExpressionSourceGuild: o,
                              isDisplayingJoinGuildButtonInPopout: r.type === eu.u.JOIN_GUILD,
                              closePopout: l,
                          }),
                      }),
                      d &&
                          (0, i.jsx)(ed.mG, {
                              emojiId: t,
                              expressionSourceGuild: n,
                              hasJoinedEmojiSourceGuild: o,
                              onClose: l,
                              popoutData: r,
                              isDisplayingButtonInTopSection: !1,
                          }),
                  ],
              })
        : (0, i.jsx)($.E, { variant: "body-sm/normal", "aria-label": r.type, children: r.emojiDescription });
}
function eN(e) {
    let t,
        { emojiId: n, onClose: l, nonce: a, showingMoreEmojis: s, setShowingMoreEmojis: c } = e,
        u = (0, er.H)("reaction_emoji_details"),
        { joinedEmojiSourceGuild: d } = (0, m.cf)([eo.Ay, eg.A], () => {
            let e = eo.Ay.getCustomEmojiById(n);
            return { joinedEmojiSourceGuild: e?.type === el.i.GUILD ? eg.A.getGuild(e?.guildId) : void 0 };
        }),
        [g, p] = o.useState(void 0),
        [h, j] = o.useState(void 0),
        [x, N] = o.useState(null),
        [A, T] = o.useState(null),
        [I, C] = o.useState(!1),
        [E, v] = o.useState(!1),
        b = null != d,
        S = g?.isDiscoverable() ?? !1,
        R = ef.A.getGuildId(),
        y = null != R && (R === g?.id || R === d?.id),
        _ = et.default.getCurrentUser(),
        L = en.Ay.isPremium(_, ep.PremiumTypes.TIER_2),
        k = (0, eu.O)({
            sourceType: x,
            expressionSourceApplication: h ?? null,
            isPremium: en.Ay.isPremium(_),
            hasJoinedEmojiSourceGuild: b,
            isDiscoverable: S,
            emojiComesFromCurrentGuild: y,
            isUnusableRoleSubscriptionEmoji: !1,
            userIsRoleSubscriber: !1,
            isRoleSubscriptionEmoji: !1,
            shouldHideRoleSubscriptionCTA: !1,
        });
    o.useEffect(() => {
        !s ||
            E ||
            b ||
            (async function () {
                C(!0);
                let e = null != n ? await (0, es.g_)(n) : null;
                if (null != e)
                    switch ((N(e.type), e.type)) {
                        case es.rV.APPLICATION:
                            j(e.application);
                            break;
                        case es.rV.GUILD:
                            p(e.guild);
                            break;
                        case es.rV.PACK:
                            T(e.pack);
                    }
                else p(null);
                (C(!1), v(!0));
            })();
    }, [n, s, E, b]);
    let O = s && E;
    return b
        ? null
        : O && u && x === es.rV.PACK && null != A
          ? (0, i.jsx)(ea.A, { pack: A, isNitroTier2: L, surface: "reaction_emoji_popout", onClose: l })
          : (0, i.jsxs)("div", {
                children: [
                    O
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)("div", { className: ej.Hw }),
                                  null != k.emojiDescription &&
                                      k.type !== eu.u.UNAVAILABLE &&
                                      (0, i.jsx)($.E, {
                                          variant: "body-sm/normal",
                                          "aria-label": k.type,
                                          children: k.emojiDescription,
                                      }),
                              ],
                          })
                        : ((t = eh.intl.string(eh.t["Igv+LS"])),
                          (0, i.jsxs)(f.D, {
                              onClick: function () {
                                  c(!s);
                              },
                              className: ej.s4,
                              children: [
                                  (0, i.jsx)($.E, {
                                      variant: "body-sm/normal",
                                      color: "none",
                                      "aria-label": t,
                                      children: t,
                                  }),
                                  (0, i.jsx)(ei.ChevronSmallDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: r()(ej.Po, { [ej.Kk]: !s }),
                                  }),
                              ],
                          })),
                    I
                        ? (0, i.jsx)(em.Y0, { className: ej.eF })
                        : O &&
                          (0, i.jsx)(ex, {
                              emojiId: n,
                              expressionSourceGuild: g,
                              hasJoinedExpressionSourceGuild: b,
                              onClose: l,
                              popoutData: k,
                              currentGuildId: R,
                              nonce: a,
                          }),
                ],
            });
}
var eA = n(191226),
    eT = n(912842);
function eI(e) {
    let {
        emoji: t,
        message: n,
        type: o,
        meBurst: l,
        isBurstReaction: a = !1,
        tooltipText: s,
        tooltipTextAria: c,
        onMouseEnter: u,
        onMouseLeave: d,
        onReactionClick: g,
        isKeyboardNavigation: h,
        emojiSizeTooltip: j,
        nonce: x,
        showingMoreEmojis: N,
        setShowingMoreEmojis: A,
        readOnly: T = !1,
    } = e;
    function I() {
        d();
        let e = a ? Y.v6.BURST : Y.v6.NORMAL;
        (0, eA.$)(n, { emoji: t, reactionType: e });
    }
    let C = "string" == typeof s ? "" === s.trim() : null == s;
    function E() {
        return C || null == s || null == c
            ? null
            : (0, i.jsx)($.E, { variant: "body-sm/normal", className: eT.Of, "aria-label": c, children: s });
    }
    let v = (0, m.bG)([et.default], () => et.default.getCurrentUser()),
        b = (0, en.TW)(v);
    function S() {
        return (
            null != t.id &&
            (0, i.jsx)(eN, { emojiId: t.id, onClose: d, nonce: x, showingMoreEmojis: N, setShowingMoreEmojis: A })
        );
    }
    if (o === Y.v6.BURST)
        return (0, i.jsxs)("div", {
            className: eT.xQ,
            onMouseEnter: u,
            onMouseLeave: d,
            children: [
                (0, i.jsx)(f.D, {
                    className: eT.fu,
                    onClick: I,
                    children: (0, i.jsxs)("div", {
                        className: eT.Ok,
                        children: [
                            (0, i.jsx)(p.A, {
                                className: eT.JS,
                                emojiId: t.id,
                                emojiName: t.name,
                                animated: t.animated,
                                size: j,
                            }),
                            E(),
                        ],
                    }),
                }),
                l
                    ? (0, i.jsxs)("div", {
                          className: r()(eT.h7, eT.j9),
                          children: [
                              b &&
                                  (0, i.jsx)(Q.NitroWheelIcon, { size: "md", className: eT.eH, color: "currentColor" }),
                              (0, i.jsx)($.E, {
                                  variant: "body-sm/normal",
                                  className: eT.Of,
                                  children: eh.intl.string(eh.t.ZbNJXn),
                              }),
                          ],
                      })
                    : b
                      ? (0, i.jsxs)("div", {
                            className: r()(eT.h7, eT.j9, eT.rL),
                            children: [
                                (0, i.jsx)(Q.NitroWheelIcon, { size: "md", className: eT.eH, color: "currentColor" }),
                                (0, i.jsx)(f.D, {
                                    onClick: g,
                                    children: (0, i.jsx)($.E, {
                                        variant: "body-sm/normal",
                                        className: eT.Of,
                                        "aria-label": "super reaction tooltip cta",
                                        children: eh.intl.string(eh.t.kVfuVu),
                                    }),
                                }),
                            ],
                        })
                      : h
                        ? null
                        : (0, i.jsx)("div", {
                              className: r()(eT.h7, eT.j9),
                              children: (0, i.jsxs)("div", {
                                  children: [
                                      (0, i.jsx)($.E, {
                                          variant: "body-sm/normal",
                                          "aria-label": "super reaction tooltip upsell",
                                          children: eh.intl.string(eh.t.W1bMkq),
                                      }),
                                      (0, i.jsx)("div", {
                                          className: eT.Yq,
                                          children: (0, i.jsx)(ee.A, {
                                              subscriptionTier: ep.pe.TIER_2,
                                              buttonTextOverride: eh.intl.string(eh.t.mr4K7D),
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
    let R = (0, i.jsxs)("div", {
        className: r()(eT.xR, { [eT.Fs]: T }),
        children: [
            (0, i.jsx)(p.A, { className: eT.JS, emojiId: t.id, emojiName: t.name, animated: t.animated, size: j }),
            E(),
        ],
    });
    return (0, i.jsxs)("div", {
        className: eT.xQ,
        onMouseEnter: u,
        onMouseLeave: d,
        children: [T ? R : (0, i.jsx)(f.D, { onClick: I, children: R }), S()],
    });
}
var eC = n(253932),
    eE = n(734057),
    ev = n(956703),
    eb = n(129230),
    eS = n(900210),
    eR = n(994500),
    ey = n(562153);
let e_ = {
    standard: {
        reactionTooltip1NInteractive: eh.t.dgtYDJ,
        reactionTooltip1N: eh.t.mXild1,
        reactionTooltip1: eh.t.Oro30L,
        reactionTooltip2NInteractive: eh.t["0GBwVR"],
        reactionTooltip2N: eh.t.UWGs2n,
        reactionTooltip2: eh.t["p+0jvt"],
        reactionTooltip3NInteractive: eh.t["dK6/7W"],
        reactionTooltip3N: eh.t["UnXdX/"],
        reactionTooltip3: eh.t.bbPMcR,
        reactionTooltipNInteractive: eh.t.Thj7LX,
        reactionTooltipN: eh.t.CRrc7c,
    },
    burst: {
        reactionTooltip1NInteractive: eh.t.G98B0W,
        reactionTooltip1N: eh.t["u/03eN"],
        reactionTooltip1: eh.t["z4q3+w"],
        reactionTooltip2NInteractive: eh.t.wkcffp,
        reactionTooltip2N: eh.t.T4EYUu,
        reactionTooltip2: eh.t.R2HykW,
        reactionTooltip3NInteractive: eh.t.OhtGxz,
        reactionTooltip3N: eh.t["M8bwl+"],
        reactionTooltip3: eh.t.sNl6XR,
        reactionTooltipNInteractive: eh.t.nsITOq,
        reactionTooltipN: eh.t.dkieH5,
    },
};
function eL(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Y.v6.NORMAL,
        i = arguments.length > 3 ? arguments[3] : void 0,
        o = ev.A.getReactions(e.getChannelId(), e.id, t, 3, n),
        l = eE.A.getChannel(e.getChannelId()),
        r = null == l || l.isPrivate() ? null : l.getGuildId(),
        a = e.getReaction(t),
        s = n === Y.v6.BURST,
        c = M()(Array.from(o?.values() ?? []))
            .reject((e) => eR.A.isBlockedOrIgnored(e.id))
            .take(3)
            .map((e) => ey.Ay.getName(r, l?.id, e))
            .value();
    if (0 === c.length) return "";
    let u = s ? e_.burst : e_.standard,
        d = Math.max(0, ((s ? a?.burst_count : a?.count) ?? 0) - c.length),
        m = (0, X.b3)(t);
    if (1 === c.length)
        if (!(d > 0)) return eh.intl.formatToPlainString(u.reactionTooltip1, { a: c[0], emojiName: m });
        else if (null != i)
            return eh.intl.format(u.reactionTooltip1NInteractive, { a: c[0], n: d, emojiName: m, onClick: i });
        else return eh.intl.formatToPlainString(u.reactionTooltip1N, { a: c[0], n: d, emojiName: m });
    if (2 === c.length)
        if (!(d > 0)) return eh.intl.formatToPlainString(u.reactionTooltip2, { a: c[0], b: c[1], emojiName: m });
        else if (null != i)
            return eh.intl.format(u.reactionTooltip2NInteractive, { a: c[0], b: c[1], n: d, emojiName: m, onClick: i });
        else return eh.intl.formatToPlainString(u.reactionTooltip2N, { a: c[0], b: c[1], n: d, emojiName: m });
    return 3 !== c.length
        ? null != i
            ? eh.intl.format(u.reactionTooltipNInteractive, { n: d, emojiName: m, onClick: i })
            : eh.intl.formatToPlainString(u.reactionTooltipN, { n: d, emojiName: m })
        : d > 0
          ? null != i
              ? eh.intl.format(u.reactionTooltip3NInteractive, {
                    a: c[0],
                    b: c[1],
                    c: c[2],
                    n: d,
                    emojiName: m,
                    onClick: i,
                })
              : eh.intl.formatToPlainString(u.reactionTooltip3N, { a: c[0], b: c[1], c: c[2], n: d, emojiName: m })
          : eh.intl.formatToPlainString(u.reactionTooltip3, { a: c[0], b: c[1], c: c[2], emojiName: m });
}
var ek = n(865703),
    eO = n(73153),
    eP = n(297494),
    eG = n(60317),
    eU = n(325817),
    eM = n(608437);
let eD = o.memo(function (e) {
    let { channelId: t, messageId: n, emoji: l, useChatFontScaling: r, color: a, count: s, emojiSize: c } = e,
        u = (0, m.bG)([eS.A], () => eS.A.getEffectForEmojiId(t, n, l)),
        d = o.useMemo(() => (0, eG.e)(l, a, t, { key: u, messageId: n }), [a, u, l, t, n]),
        [g, f] = o.useState(!1),
        p = (0, m.bG)([j.Ay], () => j.Ay.useReducedMotion),
        h = eC.Sf.useSetting(),
        x = o.useCallback(() => {
            eO.h.dispatch({ type: "BURST_REACTION_EFFECT_CLEAR", channelId: t, messageId: n, emoji: l });
        }, [l, t, n]);
    return (o.useEffect(() => {
        function e() {
            if (g) return;
            let e = (0, eP.H)(`${Date.now()}${t}${n}${l.name}`) % 10;
            (e += s > 4 ? 4 : s - 1) > 7 &&
                (f(!0), (0, K.on)({ channelId: t, messageId: n, emoji: l, key: eS.W.RANDOM }));
        }
        if (g || (p && !h) || !h) return;
        e();
        let i = setInterval(e, 5e3);
        return () => {
            clearInterval(i);
        };
    }, [h, t, s, l, l.name, g, n, p]),
    null == u)
        ? null
        : (0, i.jsx)(ek.A, { className: (r ? eM : eU).effect, effect: d, onComplete: x, emojiSize: c });
});
var ew = n(652215),
    eB = n(356974),
    eH = n(988626);
let ez = o.memo(function (e) {
    let t,
        n,
        {
            me: l,
            me_burst: a,
            readOnly: A,
            emoji: T,
            message: I,
            count: C,
            burst_count: E,
            burst_colors: v,
            hideCount: b,
            isLurking: S,
            emojiSize: R,
            emojiSizeTooltip: y = "jumbo",
            isPendingMember: _,
            isForumToolbar: L,
            className: U,
            useChatFontScaling: M,
            type: D,
            showTooltipWhenReadOnly: w = !1,
        } = e,
        B = D === Y.v6.BURST,
        H = (0, X.IN)(l, a, D),
        z = I.getChannelId(),
        V = (0, O.g)(B && null != v ? v : []),
        W = (0, m.bG)([eS.A], () => void 0 !== eS.A.getEffectForEmojiId(z, I.id, T)),
        $ = (0, m.bG)([j.Ay], () => j.Ay.useReducedMotion),
        Q = eC.Sf.useSetting(),
        ee = et.default.getCurrentUser(),
        ei = (0, en.TW)(ee),
        eo = (0, m.bG)([eS.A], () => eS.A.getReactionPickerAnimation(I.id, T.name, T.id)),
        el = B && (W || null != eo),
        [er, ea] = o.useState(null),
        [es, ec] = o.useState(null),
        [eu, ed] = o.useState(!1),
        em = o.useRef(null),
        ef = o.useRef(null),
        eh = o.useRef(null),
        ej = o.useRef(!1),
        ex = o.useRef(!1),
        [eN] = o.useState(() => (0, c.A)()),
        eA = o.useCallback(() => {
            let e = eE.A.getChannel(z),
                t = B
                    ? ei
                        ? ep.e.EMOJI_IN_BURST_REACTION_HOVER
                        : ep.e.EMOJI_IN_BURST_REACTION_HOVER_UPSELL
                    : ep.e.EMOJI_IN_REACTION_HOVER;
            (N.Ay.trackWithMetadata(ew.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                type: t,
                expression_id: T.id,
                expression_name: T.name,
                is_animated: T.animated,
                is_custom: null != T.id,
                nonce: eN,
            }),
                B &&
                    null != e &&
                    !ei &&
                    (eb.default.track(ew.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: ep.e.BURST_REACTION_UPSELL,
                        location: {
                            page: e?.getGuildId() != null ? ew.liQ.GUILD_CHANNEL : ew.liQ.DM_CHANNEL,
                            section: (0, X.sn)(e),
                            object: ew.ZSU.EMOJI_REACTION_TOOLTIP_UPSELL,
                        },
                    }),
                    (0, q.sq)(ew.U7l.PREMIUM_UPSELL_VIEWED, null, () => (0, F.uq)(ep.e.BURST_REACTION_UPSELL))));
        }, [z, T, B, ei, eN]);
    function eT(e) {
        let { closePopout: t } = e,
            n = eE.A.getChannel(I.getChannelId()),
            o = eg.A.getGuild(n?.getGuildId());
        return S && null != o
            ? (0, i.jsx)(G.A, { ctaRef: em, type: G.w.REACTIONS, guild: o, closePopout: t })
            : (0, i.jsx)(i.Fragment, {});
    }
    function eR(e) {
        e.stopPropagation();
        let t = eE.A.getChannel(I.getChannelId());
        if (S) return void em.current?.focus();
        if (B && !ei)
            return void (0, Z.z)({
                analytics: {
                    type: ep.e.BURST_REACTION_UPSELL,
                    page: t?.getGuildId() != null ? ew.liQ.GUILD_CHANNEL : ew.liQ.DM_CHANNEL,
                    section: null != t ? (0, X.sn)(t) : void 0,
                    object: ew.ZSU.EMOJI_REACTION_UPSELL,
                },
            });
        if (_)
            return void (function () {
                if (!_) return;
                let e = eE.A.getChannel(z);
                if (null == e) return;
                let t = e.getGuildId();
                null != t && (0, P.Ze)(t);
            })();
        if (A) return;
        let n = L ? K.qN.FORUM_TOOLBAR : K.qN.MESSAGE_INLINE_BUTTON,
            i = { burst: B };
        H
            ? (0, K.et)({ channelId: z, messageId: I.id, emoji: T, location: n, options: i })
            : (0, K.BB)(z, I.id, T, n, i);
    }
    let ey = (0, h.A)(() => {
            let e = eL(I, T, D),
                t = ej.current ? e : eL(I, T, D, ew.tEg);
            (s()("string" == typeof e, "tooltipTextAria is not a string"), ea(t), ec(e));
        }),
        e_ = o.useCallback(() => {
            (ea(null),
                ec(null),
                ed(!1),
                ev.A.removeChangeListener(ey),
                ex.current && eb.default.track(ew.HAw.CLOSE_POPOUT, { nonce: eN }));
        }, [eN, ey]),
        eO = o.useRef(null);
    o.useEffect(
        () => () => {
            clearTimeout(eO.current);
        },
        [],
    );
    let eP = o.useCallback(() => {
        ((ex.current = !0), clearTimeout(eO.current), ey(), ev.A.addChangeListener(ey));
    }, [ey]);
    function eG(e) {
        let t = D === Y.v6.BURST;
        (t && !$ && Q && (0, K.on)({ channelId: I.getChannelId(), messageId: I.id, emoji: T, key: eS.W.HOVER }),
            (ej.current = "focus" === e.type),
            clearTimeout(eO.current),
            (!A || w) &&
                (eO.current = setTimeout(
                    () => {
                        (eP(), eA());
                    },
                    t ? 750 : 500,
                )));
    }
    function eU() {
        ((ej.current = !1),
            clearTimeout(eO.current),
            (eO.current = setTimeout(() => {
                e_();
            }, 200)));
    }
    (0, u.l0)(() => {
        e_();
    });
    let eM = M ? eH : eB,
        ez = {},
        eV = B ? E : C;
    if (B && null != V) {
        let { accentColor: e, backgroundColor: i, opacity: o } = V,
            l = (0, d.xp)(i ?? "", o) ?? "";
        (H && (ez.borderColor = i), (ez.background = l), (t = e), (n = e));
    }
    let eW = eh.current?.getBoundingClientRect(),
        eJ = null != eo && null != eW,
        eq = null == eo;
    return (0, i.jsx)(g.Y, {
        targetElementRef: eh,
        shouldShow: null != er && "" !== er,
        renderPopout: function () {
            return (0, i.jsx)(eI, {
                emoji: T,
                message: I,
                type: D,
                meBurst: a,
                isBurstReaction: B,
                tooltipText: er,
                tooltipTextAria: es,
                onMouseEnter: eP,
                onMouseLeave: eU,
                onReactionClick: eR,
                isKeyboardNavigation: ej.current,
                emojiSizeTooltip: y,
                nonce: eN,
                showingMoreEmojis: eu,
                setShowingMoreEmojis: ed,
                readOnly: A,
            });
        },
        avoidancePadding: eu ? void 0 : { top: 120 },
        nudgeAlignIntoViewport: !0,
        position: "top",
        align: "center",
        children: () =>
            (0, i.jsx)("div", {
                onMouseEnter: eG,
                onMouseLeave: eU,
                ref: eh,
                children: (0, i.jsx)("div", {
                    className: r()(eM.reaction, U, {
                        [eM.reactionMe]: H,
                        [eM.reactionReadOnly]: A && !S && !_,
                        [eM.shakeReaction]: el && null == eo,
                    }),
                    style: ez,
                    children: (0, i.jsx)(g.Y, {
                        targetElementRef: ef,
                        renderPopout: eT,
                        position: "top",
                        children: (e) =>
                            (0, i.jsxs)(f.D, {
                                ...e,
                                innerRef: ef,
                                className: eM.reactionInner,
                                onClick: eR,
                                "aria-disabled": A,
                                "aria-label": (0, X.mb)(H, eV, T, B),
                                "aria-pressed": H,
                                children: [
                                    (0, i.jsx)("div", {
                                        className: r()({ [eM.burstGlow]: B }),
                                        style: { boxShadow: `0 0 16px ${n}` },
                                    }),
                                    (0, i.jsxs)("div", {
                                        children: [
                                            B
                                                ? (0, i.jsxs)(i.Fragment, {
                                                      children: [
                                                          eJ &&
                                                              (0, i.jsx)(k, {
                                                                  messageId: I.id,
                                                                  emoji: T,
                                                                  startPosition: eo,
                                                                  targetPosition: eW,
                                                              }),
                                                          eq &&
                                                              (0, i.jsx)(eD, {
                                                                  count: E,
                                                                  emoji: T,
                                                                  channelId: I.getChannelId(),
                                                                  messageId: I.id,
                                                                  useChatFontScaling: M,
                                                                  color: n,
                                                                  emojiSize: ek.x.NORMAL,
                                                              }),
                                                      ],
                                                  })
                                                : null,
                                            (0, i.jsx)(p.A, {
                                                className: r()({ [eM.hideEmoji]: el }),
                                                emojiId: T.id,
                                                emojiName: T.name,
                                                size: R,
                                                animated: T.animated,
                                            }),
                                        ],
                                    }),
                                    b
                                        ? null
                                        : (0, i.jsx)(x.A, {
                                              className: eM.reactionCount,
                                              value: eV,
                                              color: t,
                                              digitWidth: 12,
                                          }),
                                    (0, i.jsx)(J, { count: eV, reactionRef: eh }),
                                ],
                            }),
                    }),
                }),
            }),
    });
});
