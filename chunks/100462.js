(n.r(t), n.d(t, { CreateGameInvitePostButton: () => sO, default: () => sE }));
var l,
    i = n(477900),
    s = n(582128),
    a = n(503698),
    r = n.n(a),
    o = n(66258),
    c = n.n(o),
    d = n(462180),
    u = n(837381),
    m = n(116903),
    h = n(741918),
    g = n(371444),
    x = n(855986),
    f = n(862482),
    j = n(534514),
    v = n(707554),
    p = n(312138),
    C = n(140735),
    b = n(238399),
    A = n(475825),
    N = n(834730),
    y = n(939249),
    E = n(43990),
    S = n(475358),
    I = n(695366),
    T = n(431527),
    k = n(954040),
    M = n(900797),
    R = n(847374),
    _ = n(866665),
    w = n(112173),
    P = n(738876),
    L = n(765671),
    D = n(964486),
    O = n(775602),
    G = n(47167),
    F = n(890283),
    U = n(769015),
    z = n(807632),
    H = n(847490),
    B = n(371115),
    V = n(409626),
    W = n(692969),
    q = n(870136),
    $ = n(575293),
    K = n(857071),
    Y = n(228098),
    Q = n(157259),
    X = n(941504),
    J = n(212007),
    Z = n(374710),
    ee = n(715757),
    et = n(284009),
    en = n.n(et),
    el = n(536637),
    ei = n.n(el),
    es = n(346055),
    ea = n(97808),
    er = n(778712),
    eo = n(138134),
    ec = n(805251),
    ed = n(863610),
    eu = n(534890),
    em = n(251843),
    eh = n(654006),
    eg = n(104171),
    ex = n(478835),
    ef = n(171576),
    ej = n(114166),
    ev = n(810181),
    ep = n(390248),
    eC = n(422844),
    eb = n(435470),
    eA = n(473503),
    eN = n(256265),
    ey = n(969043),
    eE = n(710948),
    eS = n(218152),
    eI = n(52933),
    eT = n(504261),
    ek = n(505234),
    eM = n(387408),
    eR = n(373570),
    e_ = n(294520),
    ew = n(505527),
    eP = n(863439),
    eL = n(467073),
    eD = n(383055),
    eO = n(30492),
    eG = n(448368),
    eF = n(538355),
    eU = n(302031),
    ez = n(253932),
    eH = n(799704),
    eB = n(734057),
    eV = n(596344),
    eW = n(576705),
    eq = n(967198),
    e$ = n(287809),
    eK = n(531685),
    eY = n(5377),
    eQ = n(763754),
    eX = n(447215);
let eJ = function (e) {
    let { message: t, originalAuthor: n, channel: l } = e,
        s = (0, eQ.d8)(n, l),
        a = s?.nick ?? n?.username ?? "",
        r = (0, eX.P)({
            user: n ?? void 0,
            channelId: l.id,
            guildId: l.guild_id,
            messageId: t?.id,
            stopPropagation: !0,
        })(s ?? void 0)(a, l.id);
    return (0, i.jsx)(N.E, { variant: "body-md/semibold", children: r });
};
var eZ = n(652215);
n(838541);
var e0 = n(146587),
    e1 = n(948389),
    e2 = n(223139),
    e4 = n(165648);
let e6 = s.memo(function (e) {
    let { threadId: t, goToThread: n, observePostVisibilityAnalytics: l, overrideMedia: a, className: o } = e,
        {
            channel: c,
            isOpen: m,
            messageCount: h,
            content: g,
            firstMessage: f,
            media: j,
        } = (function (e) {
            let { threadId: t, overrideMedia: n } = e,
                l = (0, x.bG)([eB.A], () => eB.A.getChannel(t));
            en()(null != l, "the thread should not be null here, a store must have missed an update");
            let i = (0, x.bG)([eH.Ay], () => eH.Ay.getCurrentSidebarChannelId(l.parent_id) === l.id),
                { firstMessage: a } = (0, eA.OA)(l),
                r = (function (e) {
                    let { firstMessage: t, formatInline: n = !0, noStyleAndInteraction: l = !0 } = e,
                        i = s.useMemo(() => (null != t ? (0, eM.A)(t, t?.messageSnapshots[0]) : null), [t]),
                        a = i?.content != null && "" !== i.content,
                        { hasSpoilerEmbeds: r, content: o } = (0, eF.A)(a ? i : null, {
                            formatInline: n,
                            noStyleAndInteraction: l,
                            allowHeading: !0,
                            allowList: !0,
                        }),
                        c = (0, eN.Ky)(t, r),
                        d = (0, eN.L_)(t, r);
                    return null == t ? null : { hasSpoilerEmbeds: r, content: o, firstMedia: c, firstMediaIsEmbed: d };
                })({ firstMessage: a }),
                o = r?.content,
                c = r?.firstMedia,
                { messageCountText: d } = (0, eb.k6)(l);
            return { channel: l, isOpen: i, messageCount: d, firstMessage: a, content: o, media: n ?? c };
        })({ threadId: t, overrideMedia: a }),
        p = (0, G.Ay)(c);
    (0, ee.vb)(f);
    let C = (0, x.bG)([e$.default, eV.A], () => {
            let e = e$.default.getUser(f?.messageSnapshots[0]?.moderatorReport?.reported_user_id);
            if (null != e) return e;
            if (f?.messageReference?.channel_id != null && f?.messageReference?.message_id != null) {
                let e = eV.A.getMessage(f?.messageReference?.channel_id, f?.messageReference?.message_id);
                if (null != e) return e.author;
            }
            return null;
        }),
        { ref: b, height: A } = (0, L.Ay)(),
        N = (0, eS.kU)((e) => e.setCardHeight, d.x);
    (s.useEffect(() => {
        null != A && N(t, A);
    }, [A, N, t]),
        s.useEffect(() => {
            l?.(b.current, t);
        }, [b, l, t]));
    let E = s.useRef(null),
        { handleLeftClick: S, handleRightClick: I } = (0, ek.A)({ facepileRef: E, goToThread: n, channel: c }),
        { role: T, onFocus: k, ...M } = (0, u.rm)(t),
        { isFocused: R, handleFocus: _, handleBlur: w } = (0, eT.A)(k);
    return (0, i.jsxs)("div", {
        ref: b,
        "data-item-id": t,
        onClick: S,
        onContextMenu: I,
        className: r()(e2.kL, e1.kL, o, { [e2.nT]: m }),
        children: [
            (0, i.jsx)(y.D, {
                onClick: S,
                focusProps: { ringTarget: b },
                onContextMenu: I,
                "aria-label": e0.intl.formatToPlainString(e0.t.pgYN6c, { title: p, count: h }),
                className: e2.Kv,
                onFocus: _,
                onBlur: w,
                ...M,
            }),
            (0, i.jsxs)("div", {
                className: e2.kb,
                children: [
                    (0, i.jsx)(v.F, {
                        children: (0, i.jsxs)("div", {
                            className: e1.fx,
                            children: [
                                (0, i.jsx)(e3, {
                                    channel: c,
                                    firstMessage: f,
                                    content: g,
                                    hasMediaAttachment: null != j,
                                    originalAuthor: C,
                                }),
                                f?.blocked || null == j ? null : (0, i.jsx)(tl, { channel: c, firstMedia: j }),
                            ],
                        }),
                    }),
                    (0, i.jsx)(es.M, {
                        enabled: !R,
                        children: (0, i.jsx)(e7, { channel: c, firstMessage: f, facepileRef: E }),
                    }),
                ],
            }),
        ],
    });
});
function e3(e) {
    let { channel: t, firstMessage: n, content: l, hasMediaAttachment: s, originalAuthor: a } = e,
        { hasUnreads: o } = (0, eb.X5)(t);
    return (0, i.jsxs)("div", {
        className: r()(e1.rf, e2.rf),
        children: [
            (0, i.jsx)(eI.Ay, { channel: t }),
            (0, i.jsx)("div", {
                className: (e2.iU, e1.iU),
                children: (0, i.jsx)(e5, {
                    channel: t,
                    message: n,
                    content: l,
                    hasMediaAttachment: s,
                    hasUnreads: o,
                    originalAuthor: a,
                }),
            }),
        ],
    });
}
let e5 = s.memo(function (e) {
    let { message: t, channel: n, content: l, hasMediaAttachment: s, hasUnreads: a, originalAuthor: o } = e,
        c = (0, x.bG)([ey.A], () => ey.A.isLoading(n.id)),
        d = (0, x.bG)([eW.A], () => eW.A.can(eZ.xBc.MANAGE_MESSAGES, n)),
        u = ez.gs.useSetting(),
        m = (0, x.bG)([eq.A], () => eq.A.getGuildId()),
        { contentPlaceholder: h, renderedContent: g } =
            null == t
                ? { contentPlaceholder: null, renderedContent: null }
                : (0, eG.o)(t, l, !1, !1, r()(e2.BK, e1.BK, e4.tZ, e4.__invalid_smallFontSize), {
                      leadingIconClass: e2.aG,
                      trailingIconClass: e2.sl,
                      iconSize: 20,
                  }),
        f =
            null != g
                ? (0, i.jsx)(N.E, { variant: "body-md/normal", children: g })
                : s
                  ? null
                  : (0, i.jsx)(N.E, {
                        tag: "span",
                        variant: "body-sm/medium",
                        color: a ? "text-default" : "text-muted",
                        className: r()(e2.BK, e1.BK),
                        "aria-label": "",
                        children: null == t ? (c ? null : e0.intl.string(e0.t.mE3KJN)) : h,
                    }),
        j = (0, eP.A)(u, d);
    return (0, i.jsxs)(eU.Bs.Provider, {
        value: j,
        children: [
            null != o
                ? (0, i.jsx)(ea.eu, {
                      size: er._3.SIZE_40,
                      src: o.getAvatarURL(m, (0, er.FT)(er._3.SIZE_40)),
                      "aria-label": "",
                      className: e1.Nd,
                  })
                : null,
            (0, i.jsxs)("div", {
                className: e1.IF,
                children: [
                    (0, i.jsx)(eJ, { channel: n, originalAuthor: o, message: t }),
                    (0, i.jsx)(es.M, { className: e2.JY, children: f }),
                ],
            }),
        ],
    });
});
function e7(e) {
    let { channel: t, facepileRef: n, firstMessage: l } = e,
        { isNew: s } = (0, eb.X5)(t),
        a = (0, G.Ay)(t),
        r = (0, ev.m)(t.id),
        o = l?.reactions != null && l.reactions.length > 0;
    return (0, i.jsxs)("div", {
        className: e1.qr,
        children: [
            (0, i.jsxs)("div", {
                className: e1.JS,
                children: [
                    (0, i.jsx)(eo.FlagIcon, { size: "custom", width: 14, height: 14 }),
                    (0, i.jsx)(N.E, { variant: "body-sm/medium", children: a }),
                    s
                        ? (0, i.jsx)("div", {
                              className: e1.Ad,
                              children: (0, i.jsx)(ec.E, { type: "new", variant: "primary" }),
                          })
                        : null,
                ],
            }),
            (0, i.jsxs)("div", {
                className: e1.PQ,
                children: [
                    o || null == l ? null : (0, i.jsx)(e9, { firstMessage: l, channel: t }),
                    (0, i.jsx)(e8, { channel: t, iconSize: 14 }),
                    (0, i.jsx)("span", { className: e2.xE, children: "\u2022" }),
                    r.length > 0
                        ? (0, i.jsxs)("div", {
                              className: e2.IW,
                              children: [
                                  (0, i.jsx)(tt, { channel: t, userIds: r, facepileRef: n }),
                                  (0, i.jsx)("div", {
                                      className: e2.r$,
                                      children: (0, i.jsx)(ed.n, { themed: !0, dotRadius: 2 }),
                                  }),
                                  (0, i.jsx)(eh.Ay, { channel: t, className: e2.mD, renderDots: !1 }),
                              ],
                          })
                        : (0, i.jsx)(te, { channel: t }),
                ],
            }),
        ],
    });
}
function e8(e) {
    let { channel: t, iconSize: n, showReadState: l = !1 } = e,
        { messageCountText: s, unreadCount: a } = (0, eb.k6)(t);
    return (0, i.jsxs)("div", {
        className: r()(e2.Mv, { [e2.hT]: l && null == a }),
        children: [
            (0, i.jsx)("span", {
                className: e2.SZ,
                children: (0, i.jsx)(eu.ChatIcon, { size: "custom", color: "currentColor", width: n, height: n }),
            }),
            "number" == typeof s
                ? (0, i.jsx)(ej.A, { value: s, digitWidth: 9, className: e2.gv })
                : (0, i.jsx)("div", { className: e2.gv, children: s }),
            null == a
                ? null
                : (0, i.jsxs)(N.E, {
                      className: e2.bU,
                      variant: "body-sm/semibold",
                      color: "text-brand",
                      children: ["(", e0.intl.format(e0.t.z3PEth, { count: a }), ")"],
                  }),
        ],
    });
}
function e9(e) {
    let { firstMessage: t, channel: n } = e,
        l = (0, x.bG)([eB.A], () => eB.A.getChannel(n.parent_id)),
        s = (0, eb.Ck)(l),
        { disableReactionCreates: a, isLurking: r, isPendingMember: o } = (0, eL.A)(n);
    return null == s || a
        ? null
        : (0, i.jsx)(eO.q, {
              className: e2.vC,
              message: t,
              readOnly: n.isArchivedLockedThread(),
              useChatFontScaling: !1,
              isLurking: r,
              isPendingMember: o,
              emoji: s,
              hideCount: !0,
              count: 0,
              burst_count: 0,
              me: !1,
              me_burst: !1,
              type: ew.v6.NORMAL,
              emojiSize: "reaction",
              emojiSizeTooltip: "reaction",
          });
}
function te(e) {
    let { channel: t } = e,
        { sortOrder: n } = (0, eC.R)(t.parent_id),
        l = (0, eb.Mw)(t, n),
        s = t.threadMetadata?.createTimestamp,
        a = null == s ? null : e0.intl.formatToPlainString(e0.t["13euCd"], { timestamp: (0, eY.i$)(ei()(s), "LLLL") });
    return (0, i.jsx)(_.m, {
        text: a,
        children: (0, i.jsx)(N.E, {
            className: e2.__invalid_activityText,
            variant: "body-sm/normal",
            color: "text-default",
            children: l,
        }),
    });
}
function tt(e) {
    let { channel: t, userIds: n, facepileRef: l } = e,
        s = (0, eb.$I)(t, n);
    return (0, i.jsx)("div", {
        ref: l,
        children: (0, i.jsx)(eg.Ay, {
            className: e2.__invalid_facepile,
            showDefaultAvatarsForNullUsers: !0,
            guildId: t.guild_id,
            users: s,
            max: 5,
            size: 16,
            hideMoreUsers: !0,
            showUserPopout: !0,
        }),
    });
}
function tn(e) {
    let t,
        n,
        { firstMedia: l, shouldObscure: s, obscureReason: a, shouldShowAgeVerification: o } = e,
        c = (0, x.bG)([eK.A], () => eK.A.isFocused()),
        d = (0, eR.yt)(l.src, l.srcIsAnimated),
        u = ez.kt.useSetting(),
        m = (0, e_.rx)(a),
        { src: h, width: g, height: f, alt: j } = l;
    return (f > g ? (n = 72) : (t = 72), o)
        ? (0, i.jsx)("div", {
              "aria-label": m ?? j ?? e0.intl.string(e0.t.hqwnc2),
              className: r()(e2.iT, e2.nh),
              style: { maxWidth: t, maxHeight: n, height: f, width: g },
          })
        : h.startsWith("data:")
          ? (0, i.jsx)(em._, {
                src: h,
                maxHeight: t,
                maxWidth: n,
                width: g,
                height: f,
                alt: null != j && s ? m : j,
                className: e2.iT,
                imageClassName: r()({ [e2.cd]: s, [e2.LW]: !0 }),
            })
          : (0, eD.LL)({
                src: h,
                maxHeight: t,
                maxWidth: n,
                width: g,
                height: f,
                alt: null != j && s ? m : j,
                autoPlay: u,
                animated: d && !s && c,
                srcIsAnimated: l.srcIsAnimated,
                containerClassName: e2.iT,
                imageClassName: r()({ [e2.cd]: s }),
                analyticsSource: "ForumPostMediaPreview",
            });
}
function tl(e) {
    let { channel: t, firstMedia: n } = e,
        [l, s] = (0, e_.eJ)({ media: n, channel: t }),
        a = (0, ep.qZ)(s);
    return (0, i.jsx)(es.M, {
        enabled: !0,
        children: (0, i.jsxs)("div", {
            className: r()(e2.pV, e1.pV),
            onClick: function (e) {
                (e.stopPropagation(),
                    a &&
                        (e.preventDefault(),
                        e.nativeEvent.stopImmediatePropagation(),
                        ex.A.showAgeVerificationGetStartedModal({ entryPoint: ef.q1.FORUM_POST_MEDIA_PREVIEW })));
            },
            children: [
                (0, i.jsx)(tn, { firstMedia: n, shouldObscure: l, obscureReason: s, shouldShowAgeVerification: a }),
                l && (0, i.jsx)(eE.A, { iconClassname: e2.yo, obscureReason: s }),
            ],
        }),
    });
}
var ti = n(378570),
    ts = n(940382),
    ta = n(748430),
    tr = n(970278),
    to = n(424798),
    tc = n(406704),
    td = n(747926),
    tu = n(31717),
    tm = n(834942),
    th = n(309010),
    tg = n(522602),
    tx = n(234320),
    tf = n(947094),
    tj = n(919577),
    tv = n(207777),
    tp = n(365971),
    tC = n(613999);
let tb = function (e) {
    let { guildId: t, channelId: n } = e,
        l = s.useRef(null),
        i = (0, tp.Xg)(),
        a = !eK.A.isFocused(i);
    return (
        s.useLayoutEffect(
            () => (
                null == l.current &&
                    ((l.current = new tC.Ay({ guildId: t, channelId: n, isPaused: a, windowId: i })),
                    l.current.initialize()),
                () => {
                    (l.current?.terminate(), (l.current = null));
                }
            ),
            [n, t, a, i],
        ),
        l.current
    );
};
var tA = n(853742);
n(321073);
var tN = n(575675),
    ty = n(136722),
    tE = n(646514),
    tS = n(192308),
    tI = n(866323),
    tT = n(789645),
    tk = n(446576),
    tM = n(26430),
    tR = n(885574),
    t_ = n(812993),
    tw = n(933832),
    tP = n(565787),
    tL = n(320448),
    tD = n(435183),
    tO = n(417454),
    tG = n(148719),
    tF = n(7689),
    tU = n(56059),
    tz = n(141628),
    tH = n(696986),
    tB = n(793574),
    tV = n(688810),
    tW = n(359800),
    tq = n(660298),
    t$ = n(307687),
    tK = n(296853),
    tY = n(922396);
function tQ(e) {
    let { channel: t, tagFilter: n } = e,
        l = (0, tc.AI)(t),
        { application: s } = (0, z._k)(t.id);
    function a() {
        return (0, B.d)(t);
    }
    return n.size > 0
        ? (0, i.jsx)(tZ, { tagFilter: n, canCreatePost: l, handleClickCreatePost: a })
        : (0, i.jsxs)("div", {
              className: tK.kL,
              children: [
                  (0, i.jsx)(j.D, {
                      variant: "heading-xl/semibold",
                      color: "text-default",
                      className: tK.DD,
                      children: e0.intl.string(t$.default.NQechc),
                  }),
                  (0, i.jsxs)("ul", {
                      className: tK.Zu,
                      children: [
                          (0, i.jsx)(tJ, {
                              icon: (0, i.jsx)(tF.MagnifyingGlassIcon, { size: "xs", color: tE.A.colors.ICON_SUBTLE }),
                              children: e0.intl.string(t$.default.y5Bork),
                          }),
                          (0, i.jsx)(tJ, {
                              icon: (0, i.jsx)(tU.ForumIcon, { size: "xs", color: tE.A.colors.ICON_SUBTLE }),
                              children: e0.intl.string(t$.default.b77nl3),
                          }),
                          (0, i.jsx)(tX, { application: s }),
                      ],
                  }),
                  l &&
                      (0, i.jsx)(E.$, {
                          variant: "primary",
                          size: "md",
                          text: e0.intl.string(t$.default.QwW8zd),
                          onClick: a,
                      }),
              ],
          });
}
function tX(e) {
    let { application: t } = e,
        { analyticsLocations: n } = (0, tV.Ay)(tB.A.GAME_INVITE_CHANNEL_EMPTY_STATE),
        { startAuthorization: l, hasAlreadyLinked: s, canStartAuthorization: a, fetched: r } = (0, tq.RD)(t),
        o = (0, tW.z)(l, s);
    if (!r) return null;
    let c = (0, i.jsx)(tz.ExperimentalGameControllerLinkIcon, { size: "xs", color: tE.A.colors.ICON_SUBTLE });
    return s
        ? (0, i.jsx)(tJ, { icon: c, children: e0.intl.string(t$.default.BSPpd4) })
        : a
          ? (0, i.jsx)(tJ, {
                icon: c,
                children: e0.intl.format(t$.default.XZapWG, { onClick: () => o({ analyticsLocations: n }) }),
            })
          : null;
}
function tJ(e) {
    let { icon: t, children: n } = e;
    return (0, i.jsxs)("li", {
        className: tK.N4,
        children: [
            (0, i.jsx)("div", { className: tK.xH, children: t }),
            (0, i.jsx)(N.E, { variant: "body-sm/medium", color: "text-default", className: tK.oo, children: n }),
        ],
    });
}
function tZ(e) {
    let { tagFilter: t, canCreatePost: n, handleClickCreatePost: l } = e;
    return (0, i.jsxs)("div", {
        className: tY.k,
        children: [
            (0, i.jsx)(j.D, {
                className: tY.w,
                variant: "heading-sm/semibold",
                children: e0.intl.formatToPlainString(e0.t.lvPci0, { numTags: t.size }),
            }),
            (0, i.jsx)(N.E, {
                color: "text-default",
                variant: "body-sm/normal",
                children: e0.intl.formatToPlainString(t$.default.nJzi8D, { numTags: t.size }),
            }),
            n &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tH.h, { size: 16 }),
                        (0, i.jsx)(E.$, { text: e0.intl.string(t$.default.QwW8zd), variant: "secondary", onClick: l }),
                    ],
                }),
        ],
    });
}
var t0 = n(462887),
    t1 = n(811893),
    t2 = n(736653),
    t4 = n(303136),
    t6 = n(892110),
    t3 = n(29385),
    t5 = n(727419),
    t7 = n(71393),
    t8 = n(975571);
let t9 = { mass: 1, tension: 250, friction: 18, clamp: !0 };
var ne = n(340990);
function nt(e) {
    let { handleHide: t } = e;
    return (0, i.jsx)(y.D, {
        onClick: t,
        className: ne.b,
        "aria-label": e0.intl.string(e0.t.WAI6xu),
        children: (0, i.jsx)(tT.XSmallIcon, { size: "md", color: "currentColor", className: ne.ut }),
    });
}
function nn(e) {
    let { username: t, title: n, videoSrc: l, messageCount: s, reaction: a, reactionCount: o, classname: c } = e;
    return (0, i.jsxs)("div", {
        className: r()(ne.IP, c),
        children: [
            (0, i.jsx)("div", {
                className: ne.Y6,
                children: (0, i.jsxs)("div", {
                    className: ne.wO,
                    children: [
                        (0, i.jsx)(N.E, { tag: "span", className: ne.cy, variant: "body-sm/semibold", children: t }),
                        (0, i.jsx)(N.E, {
                            variant: "body-xs/normal",
                            color: "text-default",
                            className: ne.SD,
                            children: e0.intl.string(e0.t.mA0IvI),
                        }),
                    ],
                }),
            }),
            (0, i.jsx)(j.D, {
                variant: "heading-sm/semibold",
                className: ne.DD,
                color: "text-strong",
                "aria-hidden": !0,
                children: n,
            }),
            (0, i.jsx)(tH.h, { size: 10 }),
            (0, i.jsx)(t4.A, { className: ne.Ki, src: l }),
            (0, i.jsx)(tH.h, { size: 10 }),
            (0, i.jsx)("div", {
                className: ne.qr,
                children: (0, i.jsxs)("div", {
                    className: ne.GD,
                    children: [
                        (0, i.jsxs)("div", {
                            className: ne.Mv,
                            children: [
                                (0, i.jsx)("span", {
                                    className: ne.SZ,
                                    children: (0, i.jsx)(eu.ChatIcon, { size: "xs", color: "currentColor" }),
                                }),
                                (0, i.jsx)(N.E, {
                                    variant: "body-xs/normal",
                                    color: "interactive-text-default",
                                    children: s,
                                }),
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: ne.vi,
                            children: [
                                (0, i.jsx)("span", { role: "img", "aria-label": "", children: a }),
                                (0, i.jsx)(N.E, {
                                    variant: "body-xs/normal",
                                    color: "interactive-text-default",
                                    children: o,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
let nl = (e) => {
    let { channel: t } = e,
        n = (0, t2.Ay)(),
        l = (0, t0.M)(n),
        a = (0, x.bG)([t7.A], () => t7.A.getGuild(t.guild_id)),
        o = (0, x.bG)([tf.A], () => tf.A.hasHidden(t.id)),
        c = (0, t3.e)({ guildId: t.guild_id, channelId: t.id }),
        { transitions: d, setVisible: u } = (function () {
            let [e, t] = s.useState(!0);
            return {
                transitions: (0, tI.p)(e, {
                    keys: (e) => (e ? "shown" : "hidden"),
                    config: t9,
                    from: { opacity: 0 },
                    enter: { opacity: 1 },
                    leave: { opacity: 0 },
                    unique: !0,
                }),
                setVisible: t,
            };
        })(),
        m = s.useCallback(() => {
            (u(!1), tj.A.hideAdminOnboarding(t.id, !0));
        }, [t, u]);
    s.useEffect(() => {
        (0, t6.l)(t.id) || u(!o);
    }, [t, u, o]);
    let h = s.useMemo(
            () => [
                e0.intl.string(e0.t["8pEGAw"]),
                e0.intl.string(e0.t.jwfgDd),
                e0.intl.string(e0.t.mPKs27),
                e0.intl.string(e0.t.StRbvG),
            ],
            [],
        ),
        g = s.useMemo(
            () => [
                e0.intl.string(e0.t["m/b58M"]),
                e0.intl.string(e0.t.MuJSKw),
                e0.intl.string(e0.t["d/Wqvu"]),
                e0.intl.string(e0.t.GJklAw),
            ],
            [],
        );
    function f() {
        t5.A.open(t.guild_id, eZ.BEX.ROLE_SUBSCRIPTIONS);
    }
    let v = a?.features.has(eZ.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE)
            ? e0.intl.string(e0.t.n0q7sI)
            : e0.intl.string(e0.t.QoYdie),
        p =
            (a?.features.has(eZ.GuildFeatures.CREATOR_MONETIZABLE) ||
                a?.features.has(eZ.GuildFeatures.CREATOR_MONETIZABLE_PROVISIONAL)) ??
            !1,
        C = p ? e0.intl.string(e0.t["G/7ciZ"]) : e0.intl.string(e0.t.IFOiit),
        b = p ? e0.intl.string(e0.t.GjgQO1) : e0.intl.string(e0.t.E7AO6t);
    return (0, i.jsx)(i.Fragment, {
        children: d((e, t) =>
            t
                ? (0, i.jsxs)(tN.animated.div, {
                      style: e,
                      className: ne.kL,
                      children: [
                          (0, i.jsxs)("div", {
                              className: ne.U1,
                              children: [
                                  (0, i.jsxs)(N.E, {
                                      variant: "body-xs/normal",
                                      className: ne.l2,
                                      children: [
                                          (0, i.jsx)(tR.CircleInformationIcon, {
                                              size: "xxs",
                                              color: "currentColor",
                                              className: ne.Kk,
                                          }),
                                          e0.intl.string(e0.t.znhX2R),
                                      ],
                                  }),
                                  (0, i.jsx)(nt, { handleHide: m }),
                              ],
                          }),
                          (0, i.jsxs)("div", {
                              className: ne.hQ,
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: r()(ne.CT, p && ne.en),
                                      children: [
                                          (0, i.jsx)("div", {
                                              className: ne.F2,
                                              children: (0, i.jsxs)("div", {
                                                  className: ne.IZ,
                                                  children: [
                                                      (0, i.jsx)(nn, {
                                                          username: e0.intl.string(e0.t.AkORco),
                                                          videoSrc:
                                                              "https://cdn.discordapp.com/assets/media_channel/admin_edu_discord_birthday.mp4",
                                                          title: e0.intl.string(e0.t.yO6Fxu),
                                                          messageCount: "34",
                                                          reaction: "\u26A1\uFE0F",
                                                          reactionCount: "724",
                                                          classname: ne.q6,
                                                      }),
                                                      (0, i.jsx)(nn, {
                                                          username: e0.intl.string(e0.t.DPg3YM),
                                                          videoSrc:
                                                              "https://cdn.discordapp.com/assets/media_channel/admin_edu_wumpus_onboarding.mp4",
                                                          title: e0.intl.string(e0.t["R5XnC/"]),
                                                          messageCount: "34",
                                                          reactionCount: "84",
                                                          reaction: "\uD83D\uDC9E",
                                                          classname: ne.q6,
                                                      }),
                                                      (0, i.jsx)(nn, {
                                                          username: e0.intl.string(e0.t.KIelex),
                                                          videoSrc:
                                                              "https://cdn.discordapp.com/assets/media_channel/admin_edu_scientist_wumpus.mp4",
                                                          title: e0.intl.string(e0.t.pt88Vb),
                                                          messageCount: "7,103",
                                                          reaction: "\u26A1\uFE0F",
                                                          reactionCount: "724",
                                                          classname: ne.Ob,
                                                      }),
                                                  ],
                                              }),
                                          }),
                                          (0, i.jsxs)("article", {
                                              className: ne.n$,
                                              children: [
                                                  (0, i.jsx)(j.D, {
                                                      variant: "heading-lg/semibold",
                                                      color: "text-strong",
                                                      children: C,
                                                  }),
                                                  (0, i.jsx)(tH.h, { size: 8 }),
                                                  (0, i.jsx)(N.E, {
                                                      variant: "body-md/normal",
                                                      color: "text-muted",
                                                      children: b,
                                                  }),
                                                  (0, i.jsx)(tH.h, { size: 16 }),
                                                  (0, i.jsxs)(y.D, {
                                                      onClick: () =>
                                                          open(t8.A.getCreatorSupportArticleURL(eZ.MVz.MEDIA_CHANNEL)),
                                                      className: ne.zy,
                                                      children: [
                                                          (0, i.jsx)(N.E, {
                                                              variant: "body-sm/medium",
                                                              color: "text-link",
                                                              children: e0.intl.string(e0.t.OahzBd),
                                                          }),
                                                          (0, i.jsx)(t1.WindowLaunchIcon, {
                                                              size: "xs",
                                                              color: "currentColor",
                                                              className: ne.QI,
                                                          }),
                                                      ],
                                                  }),
                                                  (0, i.jsx)(tH.h, { size: 16 }),
                                                  (0, i.jsx)("div", {
                                                      className: ne.Qq,
                                                      children: h.map((e) =>
                                                          (0, i.jsx)(
                                                              N.E,
                                                              {
                                                                  variant: "body-sm/medium",
                                                                  color: "text-default",
                                                                  className: ne.U0,
                                                                  children: e,
                                                              },
                                                              e,
                                                          ),
                                                      ),
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  p &&
                                      (0, i.jsxs)("div", {
                                          className: r()(ne.CT, ne.Gw),
                                          children: [
                                              (0, i.jsx)("div", {
                                                  className: ne.F2,
                                                  children: (0, i.jsxs)("div", {
                                                      className: ne.kQ,
                                                      children: [
                                                          (0, i.jsx)("img", {
                                                              src: l
                                                                  ? "/assets/b58ce8ba4d6516a2.png"
                                                                  : "/assets/9ed42f4f17fd8793.png",
                                                              alt: "",
                                                              className: ne.JM,
                                                          }),
                                                          (0, i.jsx)("img", {
                                                              src: l
                                                                  ? "/assets/d0f129a0c1627f7a.png"
                                                                  : "/assets/fddfcda2eca5c8d4.png",
                                                              alt: "",
                                                              className: ne.JM,
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                              (0, i.jsxs)("article", {
                                                  className: ne.n$,
                                                  children: [
                                                      (0, i.jsxs)(N.E, {
                                                          variant: "footnote/semibold",
                                                          className: ne.X4,
                                                          children: [
                                                              e0.intl.string(e0.t.NChGwy),
                                                              " ",
                                                              (0, i.jsx)("span", {
                                                                  role: "img",
                                                                  "aria-label": "",
                                                                  children: "\uD83D\uDD25",
                                                              }),
                                                          ],
                                                      }),
                                                      (0, i.jsx)(tH.h, { size: 10 }),
                                                      (0, i.jsx)(j.D, {
                                                          variant: "heading-lg/semibold",
                                                          color: "text-strong",
                                                          children: e0.intl.string(e0.t["N/TRrT"]),
                                                      }),
                                                      (0, i.jsx)(tH.h, { size: 8 }),
                                                      (0, i.jsx)(N.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: e0.intl.string(e0.t.t3yWxG),
                                                      }),
                                                      (0, i.jsx)(tH.h, { size: 16 }),
                                                      (0, i.jsx)("div", {
                                                          className: ne.Qq,
                                                          children: g.map((e) =>
                                                              (0, i.jsx)(
                                                                  N.E,
                                                                  {
                                                                      variant: "body-sm/medium",
                                                                      color: "text-default",
                                                                      className: ne.U0,
                                                                      children: e,
                                                                  },
                                                                  e,
                                                              ),
                                                          ),
                                                      }),
                                                      (0, i.jsx)(tH.h, { size: 16 }),
                                                      0 === c.length &&
                                                          (0, i.jsx)(E.$, { variant: "primary", onClick: f, text: v }),
                                                  ],
                                              }),
                                          ],
                                      }),
                              ],
                          }),
                      ],
                  })
                : null,
        ),
    });
};
var ni = n(331322),
    ns = n(111159),
    na = n(517461),
    nr = n(284951),
    no = n(95035),
    nc = n(177451),
    nd = n(587240),
    nu = n(253898);
let nm = { mass: 1, tension: 250, friction: 18, clamp: !0 };
function nh(e) {
    let { guild: t } = e,
        n = (0, x.bG)([eW.A], () => eW.A.can(eZ.xBc.MANAGE_GUILD, t));
    return (0, i.jsxs)(ni.B, {
        direction: "horizontal",
        gap: 8,
        children: [
            (0, i.jsxs)(ni.B, {
                direction: "vertical",
                gap: 16,
                children: [
                    (0, i.jsx)(ni.B, {
                        direction: "vertical",
                        gap: 4,
                        children: (0, i.jsx)(N.E, {
                            variant: "body-md/medium",
                            color: "text-default",
                            children: e0.intl.string(nc.default.fP8DVx),
                        }),
                    }),
                    (0, i.jsxs)(ni.B, {
                        direction: "vertical",
                        gap: 8,
                        children: [
                            (0, i.jsx)(N.E, {
                                variant: "body-lg/semibold",
                                color: "text-default",
                                children: e0.intl.string(nc.default["i7CH/I"]),
                            }),
                            (0, i.jsxs)("ol", {
                                className: r()(nd.p_, nd.o8, nd.ap),
                                children: [
                                    (0, i.jsx)("li", {
                                        children: (0, i.jsx)(N.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            children: e0.intl.string(nc.default["+Izoz7"]),
                                        }),
                                    }),
                                    (0, i.jsxs)("li", {
                                        children: [
                                            (0, i.jsx)(N.E, {
                                                variant: "body-md/normal",
                                                color: "text-default",
                                                children: e0.intl.string(nc.default["iu/RkU"]),
                                            }),
                                            (0, i.jsxs)("ul", {
                                                className: r()(nd.p_, nd.t3, nd.zS),
                                                children: [
                                                    (0, i.jsx)("li", {
                                                        children: (0, i.jsx)(N.E, {
                                                            variant: "body-md/normal",
                                                            color: "text-default",
                                                            children: e0.intl.string(nc.default.QogKbP),
                                                        }),
                                                    }),
                                                    (0, i.jsx)("li", {
                                                        children: (0, i.jsx)(N.E, {
                                                            variant: "body-md/normal",
                                                            color: "text-default",
                                                            children: e0.intl.string(nc.default.V4orHT),
                                                        }),
                                                    }),
                                                    (0, i.jsx)("li", {
                                                        children: (0, i.jsx)(N.E, {
                                                            variant: "body-md/normal",
                                                            color: "text-default",
                                                            children: e0.intl.string(nc.default.VrrQXe),
                                                        }),
                                                    }),
                                                    (0, i.jsx)("li", {
                                                        children: (0, i.jsx)(N.E, {
                                                            variant: "body-md/normal",
                                                            color: "text-default",
                                                            children: e0.intl.string(nc.default.pSuM5e),
                                                        }),
                                                    }),
                                                    (0, i.jsx)("li", {
                                                        children: (0, i.jsx)(N.E, {
                                                            variant: "body-md/normal",
                                                            color: "text-default",
                                                            children: e0.intl.string(nc.default["/RLXlI"]),
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, i.jsx)("li", {
                                        children: (0, i.jsx)(N.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            children: e0.intl.string(nc.default.j4AmYy),
                                        }),
                                    }),
                                    (0, i.jsx)("li", {
                                        children: (0, i.jsx)(N.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            children: e0.intl.format(nc.default["/g+PvX"], {
                                                termsOfService: eZ.X7G.TERMS,
                                                communityGuidelines: eZ.X7G.GUIDELINES,
                                                helpArticle: t8.A.getArticleURL(eZ.MVz.FLAG_TO_MOD),
                                            }),
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, i.jsxs)(ni.B, {
                        direction: "vertical",
                        gap: 8,
                        children: [
                            (0, i.jsx)(N.E, {
                                variant: "body-lg/semibold",
                                color: "text-default",
                                children: e0.intl.string(nc.default.qJWXsz),
                            }),
                            (0, i.jsxs)("ul", {
                                className: r()(nd.p_, nd.zS, nd.ap),
                                children: [
                                    (0, i.jsx)("li", {
                                        children: (0, i.jsx)(N.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            children: e0.intl.format(nc.default.FUBV1P, {
                                                survey: "https://discord.sjc1.qualtrics.com/jfe/form/SV_3WvT7SqlWpCJ4HQ",
                                            }),
                                        }),
                                    }),
                                    (0, i.jsx)("li", {
                                        children: (0, i.jsx)(N.E, {
                                            variant: "body-md/normal",
                                            color: "text-default",
                                            children: e0.intl.format(nc.default.W4MIAG, {
                                                feedback: "https://forms.gle/RbDhW46PMmR39XUP7",
                                            }),
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, i.jsxs)(ni.B, {
                        direction: "vertical",
                        gap: 8,
                        children: [
                            (0, i.jsx)(N.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                children: e0.intl.string(nc.default.J3HKmx),
                            }),
                            n &&
                                (0, i.jsx)(N.E, {
                                    variant: "body-md/normal",
                                    color: "text-default",
                                    children: e0.intl.format(nc.default["9x2vbP"], {
                                        optOutHook: (e) =>
                                            (0, i.jsx)(no.A, {
                                                onClick: () =>
                                                    t5.A.open(t.id, eZ.BEX.MODERATION, null, eZ.nd0.SAFETY_OVERVIEW),
                                                children: e,
                                            }),
                                    }),
                                }),
                            (0, i.jsx)(N.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                children: e0.intl.string(nc.default.KcCY25),
                            }),
                        ],
                    }),
                ],
            }),
            (0, i.jsx)("img", {
                src: "/assets/c42cecffc003efa2.svg",
                alt: e0.intl.string(nc.default["UxV/3+"]),
                width: 72,
                height: 72,
            }),
        ],
    });
}
function ng(e) {
    var t;
    let { guild: n } = e,
        [l, a] = (0, na.V)("report-to-mod-education-dismissed", !1),
        [o, c] = (0, na.V)("report-to-mod-education-expanded", !1),
        { transitions: d, setVisible: u } = (function () {
            let [e, t] = s.useState(!0);
            return {
                transitions: (0, tI.p)(e, {
                    keys: (e) => (e ? "shown" : "hidden"),
                    config: nm,
                    from: { opacity: 0 },
                    enter: { opacity: 1 },
                    leave: { opacity: 0 },
                    unique: !0,
                }),
                setVisible: t,
            };
        })(),
        m =
            ((t = o ?? !1),
            (0, tI.p)(t, {
                from: { maxHeight: 0 },
                enter: { maxHeight: 850 },
                leave: { maxHeight: 0 },
                config: { duration: 200 },
            }));
    return (s.useEffect(() => {
        l && u(!1);
    }, [l, u]),
    l)
        ? null
        : d((e, t) =>
              t
                  ? (0, i.jsxs)(tN.animated.div, {
                        style: e,
                        onClick: () => c(!o),
                        className: r()(e2.kL, nd.kL, nu.mainCard),
                        children: [
                            (0, i.jsxs)("div", {
                                className: nd.mG,
                                children: [
                                    (0, i.jsxs)("div", {
                                        className: nd.cy,
                                        children: [
                                            (0, i.jsx)(ns.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: nd.Mg,
                                            }),
                                            (0, i.jsx)(N.E, {
                                                variant: "body-sm/semibold",
                                                color: "text-strong",
                                                children: e0.intl.string(e0.t.uvGmCx),
                                            }),
                                            (0, i.jsx)(N.E, {
                                                variant: "body-sm/semibold",
                                                color: "text-strong",
                                                children: "\u2014",
                                            }),
                                            (0, i.jsx)(j.D, {
                                                variant: "body-md/semibold",
                                                color: "text-strong",
                                                children: e0.intl.string(nc.default["95qQRB"]),
                                            }),
                                        ],
                                    }),
                                    (0, i.jsx)(y.D, {
                                        onClick: () => a(!0),
                                        "aria-label": e0.intl.string(e0.t.cpT0Cq),
                                        children: (0, i.jsx)(tT.XSmallIcon, {
                                            size: "xs",
                                            color: "currentColor",
                                            className: nd.ut,
                                        }),
                                    }),
                                ],
                            }),
                            m((e, t) =>
                                t
                                    ? (0, i.jsxs)(tN.animated.div, {
                                          style: e,
                                          children: [
                                              (0, i.jsx)("hr", { className: nd.me }),
                                              (0, i.jsx)(nh, { guild: n }),
                                          ],
                                      })
                                    : null,
                            ),
                        ],
                    })
                  : null,
          );
}
var nx = n(191842),
    nf = n(565645),
    nj = n(21161),
    nv = n(796774),
    np = n(209932),
    nC = n(129230),
    nb = n(102597),
    nA = n(904054),
    nN = n(584014),
    ny = n(77183);
n(980504);
var nE = n(406271);
function nS(e) {
    let { className: t, sound: n, playSound: l, isPlaying: a, text: o } = e,
        c = n?.emojiId != null || n?.emojiName != null,
        d = e0.intl.formatToPlainString(e0.t.tuMUJ2, { emojiName: n?.emojiName, soundName: n?.name }),
        u = s.useCallback(() => {
            (nC.default.track(eZ.HAw.MODERATOR_QUEUE_ACTION, { guild_id: eq.A.getGuildId(), action: "airhorn" }),
                null != l && l());
        }, [l]);
    return (0, i.jsxs)(y.D, {
        "aria-label": d,
        tag: "span",
        onClick: u,
        className: r()(nE.Ls, nE.oR, { [nE.he]: !0 === a }, t),
        children: [
            c && (0, i.jsx)(nf.A, { emojiId: n?.emojiId, emojiName: n?.emojiName, className: nE.JS }),
            (0, i.jsx)("span", { children: ` ${o} ` }),
        ],
    });
}
function nI(e) {
    let { containerRef: t, text: n } = e,
        l = s.useRef(null),
        a = (0, x.bG)([np.A], () => np.A.getSoundsForGuild("0")?.find((e) => "airhorn" === e.name)),
        { createMultipleConfettiAt: r } = s.useContext(nj.x),
        o = (0, x.bG)([O.Ay], () => O.Ay.useReducedMotion),
        { isPlaying: c, playSound: d } = (function (e) {
            let { isPlaying: t, playSound: n } = (0, nN.A)(null != e ? (0, nb.A)(e.soundId) : null);
            return {
                isPlaying: t,
                playSound: s.useCallback(async () => {
                    let t = (0, nA.A)(e?.volume ?? 1);
                    return !!(await n({ volume: t }));
                }, [n, e?.volume]),
            };
        })(a);
    (0, D.Ay)(() => {
        (0, nv.E7)();
    });
    let u = s.useCallback(async () => {
        if ((await d()) && (l.current?.addAnimation(), !o && t?.current != null)) {
            let e = t.current.getBoundingClientRect(),
                n = { x: e.left + e.width / 2, y: e.top + e.height / 3 },
                l = ny.uI[Math.floor(Math.random() * ny.uI.length)];
            r(
                n.x,
                n.y,
                { velocity: { type: "static-random", minValue: { x: -500, y: -500 }, maxValue: { x: 500, y: -100 } } },
                40,
                { sprite: l },
            );
        }
    }, [d, r, o, t]);
    return void 0 === a ? null : (0, i.jsx)(nS, { sound: a, playSound: u, isPlaying: c, text: n });
}
function nT() {
    let e = s.useRef(null);
    return (0, i.jsxs)(ni.B, {
        className: nE.kL,
        direction: "vertical",
        align: "center",
        justify: "center",
        padding: { top: 24, bottom: 24 },
        ref: e,
        children: [
            (0, i.jsx)(nx.ExperimentalConfettiIcon, { size: "custom", width: 48, height: 48 }),
            (0, i.jsxs)(ni.B, {
                direction: "vertical",
                align: "center",
                justify: "center",
                children: [
                    (0, i.jsx)(j.D, {
                        className: nE.wx,
                        variant: "heading-sm/medium",
                        children: e0.intl.string(nc.default.h6QNky),
                    }),
                    (0, i.jsx)(N.E, {
                        className: nE.Qq,
                        variant: "body-md/medium",
                        color: "text-subtle",
                        children: e0.intl.format(nc.default["8N4c58"], {
                            airhornHook: (t) => (0, i.jsx)(nI, { containerRef: e, text: t }),
                        }),
                    }),
                ],
            }),
        ],
    });
}
var nk = n(34457),
    nM = n(317525),
    nR = n(44234),
    n_ = n(203982),
    nw = n(927813),
    nP = n(661191),
    nL = n(387255);
function nD(e) {
    let { channelName: t, guildId: l, tagFilter: a, channel: r } = e,
        o = (0, eb.S4)(r),
        c = (0, tc.AI)(r),
        d = r.isMediaChannel(),
        u = s.useCallback(() => {
            ((0, tA.zd)(),
                (0, tS.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(571331), n.e(66748)]).then(n.bind(n, 774538));
                    return (t) => (0, i.jsx)(e, { ...t, guildId: l });
                }));
        }, [l]),
        m = a.size > 0,
        h = c || o,
        g = !m && o && !d,
        x = s.useCallback(
            () =>
                g
                    ? u()
                    : c
                      ? void (r.isGameInvitesChannel() ? (0, B.d)(r) : n_._.dispatch(eZ.jej.FOCUS_COMPOSER_TITLE))
                      : (0, eZ.FXj)(),
            [u, g, c, r],
        );
    return (0, i.jsxs)("div", {
        className: tY.k,
        children: [
            (0, i.jsx)(j.D, {
                className: tY.w,
                variant: "heading-sm/semibold",
                children: m
                    ? e0.intl.formatToPlainString(e0.t.lvPci0, { numTags: a.size })
                    : e0.intl.string(e0.t.PwTMG0),
            }),
            (0, i.jsx)(N.E, {
                color: "text-default",
                variant: "body-sm/normal",
                children: m
                    ? e0.intl.formatToPlainString(e0.t.AAeye1, { numTags: a.size })
                    : e0.intl.formatToPlainString(e0.t.YtsXFD, { channelName: t }),
            }),
            h &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(tH.h, { size: 16 }),
                        (0, i.jsx)(E.$, {
                            text: g ? e0.intl.string(e0.t.DgatTQ) : e0.intl.string(e0.t.wOKE8I),
                            variant: "secondary",
                            onClick: x,
                        }),
                    ],
                }),
        ],
    });
}
var nO = n(253913),
    nG = n(208740);
let nF = { width: 28, height: 28 },
    nU = { width: 20, height: 20, borderRadius: 10 };
function nz(e) {
    (0, tA.bh)({ onboardingCTA: e });
}
class nH {
    currentIndex = 0;
    steps = [];
    completedSteps = 0;
    addStep(e) {
        (++this.currentIndex, this.steps.push({ index: this.currentIndex, ...e }), e.isDone && this.completedSteps++);
    }
    getSteps() {
        return this.steps;
    }
    isAllDone() {
        return this.steps.every((e) => e.isDone);
    }
}
function nB(e) {
    let { guild: t, roles: n } = e;
    return (0, i.jsx)("div", {
        className: nG.Ei,
        "aria-label": e0.intl.formatToPlainString(e0.t.PCs0oo, { numRoles: n.length }),
        children: n.map((e) =>
            (0, i.jsx)(tO.b_, { role: e, canRemove: !1, onRemove: eZ.FXj, guildId: t.id, className: nG.Yq }, e.id),
        ),
    });
}
let nV = { mass: 1, tension: 250, friction: 18, clamp: !0 };
function nW(e) {
    let { handleHide: t } = e;
    return (0, i.jsx)(y.D, {
        onClick: t,
        className: nG.b,
        "aria-label": e0.intl.string(e0.t.WAI6xu),
        children: (0, i.jsx)(tT.XSmallIcon, { size: "md", color: "currentColor", className: nG.ut }),
    });
}
function nq(e) {
    let { expanded: t, onClick: n } = e;
    return (0, i.jsx)(y.D, {
        onClick: n,
        className: nG.b,
        "aria-label": t ? e0.intl.string(e0.t.iTcuma) : e0.intl.string(e0.t.dcl9MQ),
        children: t
            ? (0, i.jsx)(tk.MinimizeIcon, { size: "xs", color: "currentColor", className: nG.ut })
            : (0, i.jsx)(tM.MaximizeIcon, { size: "xs", color: "currentColor", className: nG.ut }),
    });
}
let n$ = (e) => {
    var t;
    let { hasAnyThread: l, hasActiveThreads: a, channel: o } = e,
        c = (0, G.Ay)(o),
        { onboardingExpanded: u } = (0, eS.kU)((e) => {
            let { onboardingExpanded: t } = e;
            return { onboardingExpanded: t };
        }, d.x),
        { tagFilter: m } = (0, eC.R)(o.id),
        h = (0, x.bG)([t7.A], () => t7.A.getGuild(o.getGuildId())),
        g = (0, eb.S4)(o),
        { transitions: f, setVisible: p } = (function () {
            let [e, t] = s.useState(!0);
            return {
                transitions: (0, tI.p)(e, {
                    keys: (e) => (e ? "shown" : "hidden"),
                    config: nV,
                    from: { opacity: 0 },
                    enter: { opacity: 1 },
                    leave: { opacity: 0 },
                    unique: !0,
                }),
                setVisible: t,
            };
        })(),
        C = (0, tI.p)(u, {
            from: { maxHeight: 0 },
            enter: { maxHeight: 500 },
            leave: { maxHeight: 0 },
            config: { duration: 200 },
        }),
        b = s.useCallback((e) => {
            e.clickHandler?.();
        }, []),
        A = ((t = o.id), s.useCallback(() => (p(!1), tj.A.hideAdminOnboarding(t, !0)), [t, p])),
        {
            onboardingSteps: E,
            isDismissed: S,
            isHidden: T,
            isAllDone: k,
        } = (function (e) {
            var t;
            let l,
                a,
                r,
                o,
                { guild: c, channel: d, hasAnyThread: u, handleHide: m } = e,
                [h, g] = s.useState(!1),
                f = (0, t6.l)(d.id),
                j = (0, x.bG)([tf.A], () => tf.A.hasHidden(d.id)),
                v =
                    ((l = c?.id),
                    (a = (0, x.bG)([nM.A], () => (null != l ? nM.A.getSortedRoles(l) : void 0))),
                    s.useMemo(() => {
                        var e;
                        let t,
                            l,
                            s,
                            r,
                            o,
                            m,
                            h,
                            x,
                            f,
                            j = new nH(),
                            v = d?.isMediaChannel() === !0;
                        return (
                            null == c ||
                                null == d ||
                                v ||
                                null == a ||
                                j.addStep(
                                    ((t = (0, tG.A)(d)
                                        ? ty.kg(eZ.xBc.VIEW_CHANNEL, eZ.xBc.SEND_MESSAGES)
                                        : eZ.xBc.SEND_MESSAGES),
                                    (s =
                                        (l =
                                            null != c
                                                ? (0, nL.N)(a, d, t).filter(
                                                      (e) =>
                                                          d.permissionOverwrites.hasOwnProperty(e.id) || (0, nk.Oy)(e),
                                                  )
                                                : []).length > 0),
                                    (r = l.some((e) => (0, nk.Oy)(e))),
                                    {
                                        name: e0.intl.string(e0.t["/Ax2gs"]),
                                        description: e0.intl.string(e0.t.gAIOfg),
                                        isDone: s && r,
                                        shouldWarn: s && !r,
                                        children: s ? (0, i.jsx)(nB, { guild: c, roles: l }) : null,
                                        clickHandler: () => {
                                            (nz(nO._G.PERMISSIONS),
                                                (0, tS.mM)(
                                                    async () => {
                                                        let { default: e } = await Promise.all([
                                                            n.e(594996),
                                                            n.e(317110),
                                                        ]).then(n.bind(n, 698325));
                                                        return (
                                                            g(!0),
                                                            (n) =>
                                                                (0, i.jsx)(e, {
                                                                    ...n,
                                                                    channel: d,
                                                                    guild: c,
                                                                    permission: t,
                                                                    currentSelectedRoles: l,
                                                                })
                                                        );
                                                    },
                                                    {
                                                        modalKey: "SEND_MESSAGE_ROLE_PERMISSION_FIX_MODAL_KEY",
                                                        onCloseRequest: eZ.FXj,
                                                        onCloseCallback: () => g(!1),
                                                    },
                                                ));
                                        },
                                    }),
                                ),
                            v ||
                                d.isGameInvitesChannel() ||
                                j.addStep(
                                    ((o = null != d.topic && d.topic.length > 0),
                                    {
                                        name: e0.intl.string(e0.t.UgJu1e),
                                        description: e0.intl.string(e0.t["3C6/G1"]),
                                        clickHandler: () => {
                                            (nz(nO._G.GUIDELINES), tD.Ay.open(d.id, void 0, eZ.b7d.TOPIC));
                                        },
                                        isDone: o,
                                    }),
                                ),
                            d?.isGameInvitesChannel() &&
                                j.addStep(
                                    ((m = null != d.availableTags && d.availableTags.length > 1),
                                    {
                                        name: e0.intl.string(t$.default["5a7Pjb"]),
                                        description: e0.intl.string(t$.default["MKZ+Ky"]),
                                        clickHandler: () => {
                                            (nz(nO._G.RECOMMENDED_TAGS),
                                                (0, tS.mM)(async () => {
                                                    let { default: e } = await Promise.all([
                                                        n.e(248089),
                                                        n.e(666089),
                                                    ]).then(n.bind(n, 537808));
                                                    return (t) => (0, i.jsx)(e, { ...t, channelId: d.id });
                                                }));
                                        },
                                        isDone: m,
                                    }),
                                ),
                            j.addStep(
                                ((h = +!!d.isGameInvitesChannel()),
                                (x = null != d.availableTags && d.availableTags.length > h),
                                {
                                    name: e0.intl.string(e0.t.xiBFCi),
                                    description: e0.intl.string(e0.t.wCv4Oz),
                                    clickHandler: () => {
                                        (nz(nO._G.TAGS),
                                            tD.Ay.open(d.id),
                                            (0, tS.mM)(async () => {
                                                let { default: e } = await Promise.all([n.e(143172), n.e(347326)]).then(
                                                    n.bind(n, 950989),
                                                );
                                                return (t) =>
                                                    (0, i.jsx)(e, { ...t, channelId: d.id, guildId: d.guild_id });
                                            }));
                                    },
                                    isDone: x,
                                }),
                            ),
                            j.addStep(
                                ((f = null != d.defaultReactionEmoji),
                                {
                                    name: e0.intl.string(e0.t.QlyC9s),
                                    description: e0.intl.string(e0.t["+50LJg"]),
                                    clickHandler: () => {
                                        (nz(nO._G.DEFAULT_REACTION),
                                            (0, tS.mM)(async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(571481),
                                                    n.e(634941),
                                                    n.e(508263),
                                                    n.e(394209),
                                                    n.e(785157),
                                                ]).then(n.bind(n, 939940));
                                                return (t) => (0, i.jsx)(e, { ...t, channel: d });
                                            }));
                                    },
                                    isDone: f,
                                }),
                            ),
                            d.isGameInvitesChannel() ||
                                j.addStep(
                                    ((e = c?.id),
                                    {
                                        name: e0.intl.string(e0.t["6A0O64"]),
                                        description: v
                                            ? e0.intl.string(e0.t["8hI5vr"])
                                            : e0.intl.format(e0.t.ysxcAw, {
                                                  onClick: (t) => {
                                                      null != e &&
                                                          (t.preventDefault(),
                                                          t.stopPropagation(),
                                                          (0, tA.zd)(),
                                                          (0, tS.mM)(async () => {
                                                              let { default: t } = await Promise.all([
                                                                  n.e(571331),
                                                                  n.e(66748),
                                                              ]).then(n.bind(n, 774538));
                                                              return (n) => (0, i.jsx)(t, { ...n, guildId: e });
                                                          }));
                                                  },
                                              }),
                                        clickHandler: () => {
                                            (nz(nO._G.CREATE_POST), d.isGameInvitesChannel())
                                                ? (0, B.d)(d)
                                                : n_._.dispatch(eZ.jej.FOCUS_COMPOSER_TITLE);
                                        },
                                        isDone: u,
                                    }),
                                ),
                            j
                        );
                    }, [d, c, a, u, g])),
                p = v.isAllDone(),
                C =
                    f ||
                    j ||
                    ((t = d.id),
                    (r = nP.default.extractTimestamp(t)),
                    !ei()().isBefore(ei()(r).add(ei().duration(15, "days"))));
            return (
                (o = s.useRef(0)),
                s.useEffect(
                    () => (
                        h || !p || C
                            ? clearTimeout(o.current)
                            : (o.current = setTimeout(() => {
                                  m();
                              }, 60 * nw.A.Millis.SECOND)),
                        () => clearTimeout(o.current)
                    ),
                    [p, C, m, h],
                ),
                { onboardingSteps: v, isHidden: j, isDismissed: f, isAllDone: p }
            );
        })({ guild: h, channel: o, hasAnyThread: l, handleHide: A }),
        M = !T && !S,
        R = (0, eS.ST)(),
        _ = o.isMediaChannel();
    function w(e) {
        return R.getState().setOnboardingExpanded(e);
    }
    return ((0, D.Ay)(() => {
        k && M && A();
    }),
    !(function (e) {
        let { isAllDone: t, isVisible: n, canManageChannel: l, guildId: i, channel: a } = e,
            r = (0, x.bG)([nM.A], () => (null != i ? nM.A.partitionVersion(i) : void 0)),
            o = s.useCallback(() => {
                n_._.dispatch(eZ.jej.REMEASURE_TARGET);
            }, []);
        s.useEffect(() => {
            o();
        }, [o, t, n, l, r, a.id, a.permissionOverwrites]);
    })({ isAllDone: k, isVisible: M, canManageChannel: g, guildId: h?.id, channel: o }),
    s.useEffect(() => {
        S || p(!T);
    }, [S, p, T]),
    (0, D.Ay)(() => {
        (l && M) || w(!0);
    }),
    null == h)
        ? null
        : (0, Z.Fo)(o)
          ? a || 0 !== m.size
              ? m.size > 0
                  ? null
                  : (0, i.jsx)(ng, { guild: h })
              : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(ng, { guild: h }), (0, i.jsx)(nT, {})] })
          : M && g
            ? _
                ? l
                    ? null
                    : (0, i.jsx)(nl, { channel: o })
                : (0, i.jsx)(i.Fragment, {
                      children: f((e, t) =>
                          t
                              ? (0, i.jsx)(tN.animated.div, {
                                    style: e,
                                    className: nG.kL,
                                    children: (0, i.jsxs)("div", {
                                        className: nG.iE,
                                        children: [
                                            (0, i.jsx)("div", {
                                                className: nG.U1,
                                                children: (0, i.jsxs)(v.F, {
                                                    component: (0, i.jsx)(j.D, {
                                                        variant: "heading-sm/semibold",
                                                        children: e0.intl.string(e0.t.LhlgY9),
                                                    }),
                                                    children: [
                                                        (0, i.jsx)(j.D, {
                                                            variant: "heading-sm/medium",
                                                            className: nG.wx,
                                                            children: e0.intl.format(e0.t["9L+8bz"], {
                                                                numCompleted: E.completedSteps.toString(),
                                                                numSteps: E.steps.length.toString(),
                                                            }),
                                                        }),
                                                        (0, i.jsxs)(N.E, {
                                                            variant: "body-xs/normal",
                                                            className: nG.l2,
                                                            children: [
                                                                (0, i.jsx)(tR.CircleInformationIcon, {
                                                                    size: "xxs",
                                                                    color: "currentColor",
                                                                    className: nG.Kk,
                                                                }),
                                                                e0.intl.string(e0.t.znhX2R),
                                                            ],
                                                        }),
                                                        (0, i.jsx)(nq, { expanded: u, onClick: () => w(!u) }),
                                                        (0, i.jsx)(nW, { handleHide: A }),
                                                    ],
                                                }),
                                            }),
                                            C((e, t) =>
                                                t
                                                    ? (0, i.jsx)(tN.animated.div, {
                                                          style: e,
                                                          className: nG.qI,
                                                          children: (0, i.jsx)("ol", {
                                                              className: nG.D4,
                                                              children: E.getSteps().map((e) =>
                                                                  (0, i.jsxs)(
                                                                      y.D,
                                                                      {
                                                                          tag: "li",
                                                                          "aria-label": e.name,
                                                                          onClick: () => b(e),
                                                                          className: r()(nG._h, { [nG.so]: e.isDone }),
                                                                          children: [
                                                                              e.shouldWarn
                                                                                  ? (0, i.jsx)(I.CircleErrorIcon, {
                                                                                        size: "custom",
                                                                                        width: 20,
                                                                                        height: 20,
                                                                                        color: tE.A.colors
                                                                                            .ICON_FEEDBACK_CRITICAL,
                                                                                        className: nG.FY,
                                                                                    })
                                                                                  : e.isDone
                                                                                    ? (0, i.jsx)(t_.fk, {
                                                                                          color: tE.A.colors
                                                                                              .STATUS_POSITIVE_BACKGROUND
                                                                                              .css,
                                                                                          icon: tw.CheckmarkLargeIcon,
                                                                                          style: nU,
                                                                                          className: nG.FY,
                                                                                      })
                                                                                    : (0, i.jsx)(t_.fk, {
                                                                                          disableColor: !0,
                                                                                          icon: (0, tP.k)(nR.A),
                                                                                          style: nF,
                                                                                          className: r()(nG.FY, nG.so),
                                                                                      }),
                                                                              (0, i.jsxs)("div", {
                                                                                  className: nG.PM,
                                                                                  children: [
                                                                                      (0, i.jsx)(N.E, {
                                                                                          variant: "body-md/medium",
                                                                                          color: e.isDone
                                                                                              ? "text-default"
                                                                                              : "text-strong",
                                                                                          className: nG.u,
                                                                                          children: e.name,
                                                                                      }),
                                                                                      (0, i.jsx)(N.E, {
                                                                                          variant: "body-sm/normal",
                                                                                          color: "text-default",
                                                                                          className: nG.XK,
                                                                                          children: e.description,
                                                                                      }),
                                                                                      e.children,
                                                                                  ],
                                                                              }),
                                                                              (0, i.jsx)(tL.ChevronSmallRightIcon, {
                                                                                  size: "custom",
                                                                                  color: "currentColor",
                                                                                  width: 12,
                                                                                  className: nG.FY,
                                                                              }),
                                                                          ],
                                                                      },
                                                                      `onboard-step-${e.index}`,
                                                                  ),
                                                              ),
                                                          }),
                                                      })
                                                    : null,
                                            ),
                                        ],
                                    }),
                                })
                              : null,
                      ),
                  })
            : l
              ? null
              : o.isGameInvitesChannel()
                ? (0, i.jsx)(tQ, { channel: o, tagFilter: m })
                : (0, i.jsx)(nD, { channelName: c ?? "", guildId: o.guild_id, tagFilter: m, channel: o });
};
var nK = n(717421),
    nY = n(622629),
    nQ = n(22231),
    nX = n(46054),
    nJ = n(257701);
let nZ = s.memo(function (e) {
    let { channel: t, onChange: l } = e,
        a = (0, eS.ST)(),
        { guidelinesOpen: o } = (0, eS.kU)((e) => {
            let { guidelinesOpen: t } = e;
            return { guidelinesOpen: t };
        }, d.x),
        c = (0, eb.S4)(t),
        [u, m] = s.useState(!1),
        h = s.useCallback(
            (e) => {
                if (null == e) return;
                let t = e.clientHeight >= 220;
                t !== u && m(t);
            },
            [u],
        );
    s.useLayoutEffect(() => {
        setTimeout(l, 350);
    }, [o, l]);
    let [g, x] = s.useState(!o),
        f = (0, nK.z)({ opacity: +!!o, maxHeight: 500 * !!o, config: { duration: 300 }, onRest: () => x(!o) });
    return null != t.topic && t.topic.length > 0
        ? (0, i.jsx)(tN.animated.div, {
              style: f,
              className: g ? nJ.kK : void 0,
              children: (0, i.jsxs)("div", {
                  className: nJ.kL,
                  children: [
                      (0, i.jsxs)("div", {
                          className: nJ.N1,
                          children: [
                              (0, i.jsxs)(j.D, {
                                  variant: "heading-lg/semibold",
                                  className: nJ.$4,
                                  children: [
                                      (0, i.jsx)(nY.BookCheckIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          width: 20,
                                          height: 20,
                                      }),
                                      e0.intl.string(e0.t["4d4T4l"]),
                                      c &&
                                          (0, i.jsx)(y.D, {
                                              onClick: function () {
                                                  tD.Ay.open(t.id, void 0, eZ.b7d.TOPIC);
                                              },
                                              tag: "span",
                                              className: nJ.vk,
                                              children: (0, i.jsx)(nQ.PencilIcon, {
                                                  size: "xs",
                                                  color: "currentColor",
                                              }),
                                          }),
                                  ],
                              }),
                              (0, i.jsx)(y.D, {
                                  "aria-label": e0.intl.string(e0.t.cpT0Cq),
                                  className: nJ.vk,
                                  onClick: function () {
                                      a.getState().setGuidelinesOpen(!1);
                                  },
                                  children: (0, i.jsx)(tT.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          ],
                      }),
                      (0, i.jsxs)("div", {
                          className: nJ.iQ,
                          children: [
                              (0, i.jsx)(N.E, {
                                  selectable: !0,
                                  variant: "body-sm/normal",
                                  color: "text-default",
                                  style: { maxHeight: 220 },
                                  className: r()(nJ.I4, e4.PT),
                                  children: (0, i.jsx)("div", {
                                      ref: h,
                                      children: nX.A.parseForumPostGuidelines(t.topic, !0, {
                                          channelId: t.id,
                                          allowHeading: !0,
                                          allowList: !0,
                                      }),
                                  }),
                              }),
                              u &&
                                  (0, i.jsxs)("div", {
                                      className: nJ.jP,
                                      children: [
                                          (0, i.jsx)("div", { className: nJ.D7 }),
                                          (0, i.jsx)("div", {
                                              className: nJ.kx,
                                              children: (0, i.jsx)(y.D, {
                                                  className: nJ.DD,
                                                  onClick: function () {
                                                      (0, tS.mM)(async () => {
                                                          let { default: e } = await Promise.all([
                                                              n.e(146697),
                                                              n.e(745457),
                                                          ]).then(n.bind(n, 494664));
                                                          return (n) => (0, i.jsx)(e, { ...n, channel: t });
                                                      });
                                                  },
                                                  children: (0, i.jsxs)(N.E, {
                                                      variant: "body-sm/semibold",
                                                      color: "text-brand",
                                                      className: nJ.ur,
                                                      children: [
                                                          e0.intl.string(e0.t.Vu7odK),
                                                          (0, i.jsx)(tM.MaximizeIcon, {
                                                              size: "xs",
                                                              color: "currentColor",
                                                              className: nJ.yS,
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                          }),
                                      ],
                                  }),
                          ],
                      }),
                  ],
              }),
          })
        : null;
});
n(667532);
var n0 = n(621466),
    n1 = n(643135),
    n2 = n(884496),
    n4 = n(281595),
    n6 = n(408278),
    n3 = n(952270),
    n5 = n(39623),
    n7 = n(278416),
    n8 = n(465532),
    n9 = n(732276),
    le = n(355622),
    lt = n(530134),
    ln = n(152678),
    ll = n(194640),
    li = n(960850),
    ls = n(164636),
    la = n(95362),
    lr = n(198554),
    lo = n(65250),
    lc = n(935399),
    ld = n(750943),
    lu = n(844222),
    lm = n(307955),
    lh = n(518960),
    lg = n(160589);
let lx = { scale: 0.95, opacity: 0 },
    lf = { scale: 1, opacity: 1 },
    lj = { scale: 1, opacity: 1 },
    lv = { tension: 2400, friction: 52 },
    lp = `.${lg.EJ}`,
    lC = { behavior: "smooth", block: "nearest", inline: "nearest" };
function lb(e) {
    let { channelId: t, onClick: n, onClose: l, onMouseEnter: a, listItemProps: r } = e,
        o = s.useRef(null),
        c = (0, x.bG)([eB.A], () => eB.A.getChannel(t), [t]);
    return (
        en()(null != c, "Forum Channel is null"),
        (0, i.jsxs)(y.D, {
            ...r,
            "aria-label": e0.intl.string(e0.t.nzoF5p),
            className: lg.EJ,
            onMouseEnter: a,
            onClick: function (e) {
                (0 === e.detail && o.current?.activateUploadDialogue(), (0, tA.ri)({ isMobile: !1 }), n?.());
            },
            children: [
                (0, i.jsx)(lm.A, {
                    className: lg.Fg,
                    ref: o,
                    onChange: function (e) {
                        if (null == c) return;
                        l?.();
                        let { files: t } = e.currentTarget;
                        (null != t &&
                            (0, lh.R)(t, c, tu.C.FirstThreadMessage, { requireConfirm: !0, origin: "file_picker" }),
                            (e.currentTarget.value = ""));
                    },
                    multiple: c.rateLimitPerUser <= 0,
                    tabIndex: -1,
                    "aria-hidden": !0,
                }),
                (0, i.jsx)(ld.ImagePlusIcon, {
                    size: "custom",
                    color: "currentColor",
                    width: 28,
                    height: 28,
                    className: lg.T3,
                }),
            ],
        })
    );
}
function lA(e) {
    let { channelId: t, closePopout: n } = e,
        [l, a] = s.useState(!1),
        { reducedMotion: r } = s.useContext(lu.C),
        o = (0, nK.z)({ from: r.enabled ? lf : lx, to: lj, config: lv }, "animate-always"),
        c = (0, x.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        d = (0, x.bG)([tg.A], () => tg.A.getUploads(t, le.oU.CREATE_FORUM_POST.drafts.type)),
        g = (0, m.Ay)({
            id: "forum-composer-attachments-popout",
            isEnabled: c,
            orientation: h.Gl.HORIZONTAL,
            scrollToStart: () => Promise.resolve(),
            scrollToEnd: () => Promise.resolve(),
        });
    return (
        (0, lc.Ay)(() => {
            g.focusLastVisibleItem();
        }),
        (0, i.jsx)(tN.animated.div, {
            className: lg.jC,
            onMouseLeave: function () {
                l || c || n();
            },
            onFocus: function (e) {
                e.target.scrollIntoView(lC);
            },
            style: o,
            children: (0, i.jsx)(la.Ip, {
                orientation: "horizontal",
                className: lg.SW,
                scrollbarGutter: !1,
                fade: !0,
                disableFocusRingScope: !0,
                children: (0, i.jsx)(u.hD, {
                    navigator: g,
                    children: (0, i.jsx)(u.PR, {
                        children: (e) => {
                            let { ref: n, ...l } = e;
                            return (0, i.jsxs)("div", {
                                className: lg.p8,
                                ref: n,
                                ...l,
                                children: [
                                    d.map((e) =>
                                        (0, i.jsx)(
                                            lo.A,
                                            {
                                                channelId: t,
                                                draftType: le.oU.CREATE_FORUM_POST.drafts.type,
                                                upload: e,
                                                keyboardModeEnabled: c,
                                                hideFileName: !0,
                                                size: lr.L.SMALL,
                                            },
                                            e.id,
                                        ),
                                    ),
                                    (0, i.jsx)(lN, { channelId: t, setFileInputOpen: a }),
                                ],
                            });
                        },
                    }),
                }),
            }),
        })
    );
}
function lN(e) {
    let { channelId: t, setFileInputOpen: n } = e,
        l = { ...(0, u.rm)("upload-button"), tabIndex: 0 };
    return (0, i.jsx)(lb, {
        channelId: t,
        onClick: function () {
            n(!0);
        },
        onClose: function () {
            (n(!1),
                requestAnimationFrame(() => {
                    (0, n0.vq)(document.activeElement, HTMLElement) && document.activeElement.scrollIntoView(lC);
                }));
        },
        listItemProps: l,
    });
}
function ly(e) {
    let { channelId: t } = e,
        [n, l] = s.useState(!1),
        a = s.useRef(null),
        r = (0, x.bG)([tg.A], () => tg.A.getUploads(t, le.oU.CREATE_FORUM_POST.drafts.type)),
        o = r.length,
        c = o > 0;
    function d() {
        c && l(!0);
    }
    function u() {
        l(!1);
    }
    return (
        s.useEffect(() => {
            n && !c && l(!1);
        }, [n, c]),
        s.useEffect(() => {
            if (document.activeElement !== document.body && null != document.activeElement) return;
            l(o > 0);
            let e = requestAnimationFrame(() => {
                let e = a.current?.querySelector(lp);
                e?.focus();
            });
            return () => cancelAnimationFrame(e);
        }, [o]),
        (0, i.jsxs)("div", {
            className: lg.kL,
            ref: a,
            onBlur: function (e) {
                null == e.relatedTarget ||
                    a.current?.contains(e.relatedTarget) ||
                    (e.relatedTarget?.closest('[role="dialog"]') == null && u());
            },
            children: [
                c
                    ? !n &&
                      (0, i.jsxs)(y.D, {
                          "aria-label": e0.intl.string(e0.t.nzoF5p),
                          className: lg.fY,
                          tabIndex: 0,
                          onClick: d,
                          onFocus: function () {
                              (d(),
                                  c &&
                                      requestAnimationFrame(() => {
                                          let e = a.current?.querySelector(lp);
                                          e?.focus();
                                      }));
                          },
                          onMouseEnter: d,
                          children: [
                              (0, i.jsx)(lo.J, { upload: r[0], size: lr.L.SMALL }),
                              (0, i.jsx)(N.E, {
                                  variant: "body-xs/semibold",
                                  color: "text-overlay-light",
                                  className: lg.qS,
                                  children: o,
                              }),
                          ],
                      })
                    : (0, i.jsx)(lb, { onMouseEnter: d, channelId: t }),
                n && (0, i.jsx)(lA, { channelId: t, closePopout: u }),
            ],
        })
    );
}
var lE = n(793654);
function lS(e) {
    let { parentChannel: t } = e,
        n = (0, ls.yK)([tg.A], () => {
            let e = tg.A.getUploads(t.id, le.oU.CREATE_FORUM_POST.drafts.type);
            return e?.filter((e) => !0 !== e.isThumbnail);
        });
    return (0, i.jsxs)("div", {
        className: lE.kL,
        children: [
            (0, i.jsx)(N.E, {
                variant: "body-md/semibold",
                color: "text-muted",
                children: e0.intl.string(e0.t.omKGKu),
            }),
            (0, i.jsx)(N.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: e0.intl.string(e0.t["zUjLl+"]),
            }),
            (0, i.jsx)("div", {
                children: (0, i.jsx)(la.Ip, {
                    className: lE.mw,
                    orientation: "horizontal",
                    scrollbarGutter: !1,
                    fade: !0,
                    children: (0, i.jsxs)("div", {
                        className: lE.p8,
                        children: [
                            n.map((e) =>
                                (0, i.jsx)(
                                    lo.A,
                                    {
                                        channelId: t.id,
                                        draftType: le.oU.CREATE_FORUM_POST.drafts.type,
                                        upload: e,
                                        keyboardModeEnabled: !0,
                                        hideFileName: !0,
                                        size: lr.L.SMALL,
                                    },
                                    e.id,
                                ),
                            ),
                            (0, i.jsx)(lb, { channelId: t.id }),
                        ],
                    }),
                }),
            }),
        ],
    });
}
var lI = n(241326),
    lT = n(851023),
    lk = n(915089),
    lM = n(607470),
    lR = n(703007),
    l_ = n(635377),
    lw = n.n(l_);
let lP = "absolute",
    lL = new (lw())({ max: 100 });
function lD(e) {
    let { numAttachments: t, containerWidth: n, containerHeight: l } = e;
    return s.useMemo(
        () =>
            (function (e) {
                let { numAttachments: t, containerWidth: n, containerHeight: l } = e,
                    i = `${t}-${n}-${l}`,
                    s = lL.get(i);
                if (null != s) return s;
                {
                    let e = (function (e, t, n) {
                        if (0 === n) return [];
                        if (1 === n) return [{ width: e, height: t, top: 0, left: 0, position: lP }];
                        if (2 === n) {
                            let n = Math.ceil((e - 4) / 2);
                            return [
                                { top: 0, left: 0, position: lP, width: n, height: t },
                                { top: 0, left: n + 4, position: lP, width: n, height: t },
                            ];
                        }
                        if (3 === n) {
                            let n = Math.ceil((e - 4) / 2),
                                l = Math.ceil((t - 4) / 2);
                            return [
                                { top: 0, left: 0, position: lP, width: n, height: t },
                                { top: 0, left: n + 4, position: lP, width: n, height: l },
                                { top: l + 4, left: n + 4, position: lP, width: n, height: l },
                            ];
                        }
                        {
                            let n = Math.ceil((e - 4) / 2),
                                l = Math.ceil((t - 4) / 2);
                            return [
                                { top: 0, left: 0, position: lP, width: n, height: l },
                                { top: l + 4, left: 0, position: lP, width: n, height: l },
                                { top: 0, left: n + 4, position: lP, width: n, height: l },
                                { top: l + 4, left: n + 4, position: lP, width: n, height: l },
                            ];
                        }
                    })(n, l, t);
                    return (lL.set(i, e), e);
                }
            })({ numAttachments: t, containerWidth: n, containerHeight: l }),
        [t, n, l],
    );
}
function lO(e) {
    return e.map((t, n) => ({
        minWidth: 2 * e[n].width,
        minHeight: 2 * e[n].height,
        maxWidth: 2 * e[n].width,
        maxHeight: 2 * e[n].height,
    }));
}
(n(323874), n(14289), n(35956));
var lG = n(304162),
    lF = n(435558),
    lU = n(724442),
    lz = n(998218),
    lH = n(36491),
    lB = n(131360);
let lV = [{ name: "Media Post Thumbnail", extensions: ["jpg", "jpeg", "png", "gif", "webp"] }],
    lW = (0, lk.Ld)();
function lq(e) {
    let { mediaAttachments: t, containerWidth: n, containerHeight: l } = e,
        s = lD({ numAttachments: t.length, containerWidth: n, containerHeight: l });
    return (0, i.jsx)(i.Fragment, {
        children: t.map((e, t) =>
            (0, i.jsx)(
                "div",
                {
                    style: s[t],
                    children:
                        !0 === e.isVideo
                            ? (0, i.jsx)(lM.A, { src: e.src, className: lB.xn, "aria-hidden": !0 })
                            : (0, i.jsx)("img", { src: e.src, className: lB.xn, "aria-hidden": !0, alt: e?.alt ?? "" }),
                },
                e.src,
            ),
        ),
    });
}
function l$(e) {
    let { parentChannel: t } = e,
        { textAreaState: l } = (0, eS.kU)((e) => {
            let { textAreaState: t } = e;
            return { textAreaState: t };
        }, d.x),
        a = (0, ls.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        o = (function (e, t) {
            let { mediaAttachments: n, hasThumbnail: l } = (function (e) {
                    let [t, n] = s.useState(null),
                        l = (0, ls.yK)([tg.A], () => {
                            let t = tg.A.getUploads(e.id, le.oU.CREATE_FORUM_POST.drafts.type),
                                n = t.find((e) => e.isThumbnail);
                            return null != n ? [n] : t.filter((e) => e.isVideo || e.isImage);
                        }),
                        i = s.useMemo(() => l.some((e) => e.isThumbnail), [l]);
                    return (
                        s.useEffect(() => {
                            let e = [];
                            return (
                                n(
                                    l.slice(0, 4).flatMap((t) => {
                                        let n = t?.item?.file;
                                        if (null == n) return [];
                                        let l = URL.createObjectURL(n);
                                        return (
                                            e.push(l),
                                            {
                                                id: t.id,
                                                src: l,
                                                spoiler: t.spoiler,
                                                alt: t.description,
                                                isThumbnail: t.isThumbnail,
                                                upload: !0 === t.isThumbnail ? t : void 0,
                                                isVideo: t.isVideo,
                                            }
                                        );
                                    }),
                                ),
                                () => {
                                    (n(null), e.forEach((e) => URL.revokeObjectURL(e)));
                                }
                            );
                        }, [l]),
                        { mediaAttachments: t, hasThumbnail: i }
                    );
                })(e),
                i = Math.max(4 - (n?.length ?? 0), 0),
                { embeds: a } = (function (e, t, n) {
                    let l = s.useRef(new Map()),
                        [, i] = s.useState(null),
                        [a, r] = s.useState(null),
                        o = s.useMemo(
                            () =>
                                lF.debounce((e, n) => {
                                    if (null == n || e || 0 === t) return;
                                    let i = n.match(lz.A.URL_REGEX);
                                    if (null == i || 0 === i.length) {
                                        ((l.current = new Map()), r(null));
                                        return;
                                    }
                                    r(lF.uniq(i).slice(0, 4));
                                }, 1e3),
                            [t, l, r],
                        );
                    (s.useEffect(() => {
                        o(e, n);
                    }, [o, n, e]),
                        s.useEffect(() => {
                            !(async function (e, t) {
                                if (null == t) return;
                                let n = e.current,
                                    l = new Set(n.keys()),
                                    s = t.filter((e) => !l?.has(e));
                                if (0 !== s.length)
                                    try {
                                        var a, r, o;
                                        let t = await lH.L4(s);
                                        ((a = new Map(n)),
                                            (r = s),
                                            (o = t?.embeds),
                                            o?.forEach((e) => {
                                                var t, n;
                                                let l =
                                                    ((t = r),
                                                    (n = e),
                                                    t.find((e) => n?.url != null && e.startsWith(n.url)));
                                                if (null == l) return;
                                                let i = a.get(l);
                                                null == i ? a.set(l, [e]) : i.push(e);
                                            }),
                                            (e.current = a),
                                            i({}));
                                    } catch (e) {}
                            })(l, a);
                        }, [a]));
                    let c = (0, lU.A)(l),
                        d = s.useMemo(() => {
                            let e = [];
                            return (
                                a?.forEach((t) => {
                                    let n = c.get(t);
                                    null != n && e.push(...n);
                                }),
                                e.length > 0 ? e : null
                            );
                        }, [a, c]);
                    return { embeds: e ? null : d };
                })(l, i, t),
                r = s.useMemo(
                    () =>
                        a?.flatMap((e) => {
                            let t = (0, lG.m3)(e);
                            return null == t ? [] : { id: t, src: t, spoiler: !1, alt: e.title };
                        }),
                    [a],
                ),
                o = [...(n ?? [])];
            return (!l && i > 0 && o.push(...(r?.slice(0, i) ?? [])), o);
        })(t, l.textValue?.trim()),
        c = s.useMemo(() => o.find((e) => e.isThumbnail), [o]),
        u = null != o && o.length > 0,
        m = s.useMemo(() => {
            let e = o?.length > 1 ? 1.15 : 1;
            return { width: 153 * e, height: 86 * e };
        }, [o]),
        h = s.useCallback(
            (e) => {
                null != c && n9.A.remove(t.id, c.id, le.oU.CREATE_FORUM_POST.drafts.type);
                let { files: n } = e.currentTarget;
                (null != n &&
                    (0, lh.R)(n, t, le.oU.CREATE_FORUM_POST.drafts.type, {
                        requireConfirm: !0,
                        isThumbnail: !0,
                        origin: "file_picker",
                    }),
                    (e.currentTarget.value = ""));
            },
            [t, c],
        );
    function g(e) {
        (e.stopPropagation(),
            c?.upload != null &&
                (0, tS.mM)(async () => {
                    let e = c.upload;
                    en()(null != e, "upload should not be null");
                    let { default: l } = await n.e(570698).then(n.bind(n, 427281));
                    return (n) =>
                        (0, i.jsx)(l, {
                            ...n,
                            upload: e,
                            onSubmit: (n) => {
                                let { name: l, description: i, spoiler: s } = n;
                                n9.A.update(t.id, e.id, le.oU.CREATE_FORUM_POST.drafts.type, {
                                    filename: l,
                                    description: i,
                                    spoiler: s,
                                });
                            },
                            disableSpoiler: !0,
                        });
                }));
    }
    let x = (0, i.jsx)(lR.A, {
        color: f.XD.CUSTOM,
        className: lB.zL,
        innerClassName: lB.Nr,
        onChange: h,
        multiple: !1,
        "aria-hidden": !0,
        filters: lV,
        "aria-describedby": lW,
        "aria-label": u ? e0.intl.string(e0.t.MxJI3f) : e0.intl.string(e0.t.Cbiofa),
        children: u
            ? (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)(lq, { mediaAttachments: o, containerWidth: m.width, containerHeight: m.height }),
                      (0, i.jsxs)("div", {
                          className: r()(lB.On, { [lB.bP]: o?.length > 2 }),
                          children: [
                              (0, i.jsx)(N.E, {
                                  variant: "body-xs/medium",
                                  color: "text-default",
                                  children: e0.intl.string(e0.t.MxJI3f),
                              }),
                              null == c &&
                                  (0, i.jsx)(nQ.PencilIcon, { size: "xs", color: "currentColor", className: lB.IZ }),
                          ],
                      }),
                  ],
              })
            : (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)(ld.ImagePlusIcon, {
                          size: "custom",
                          width: 39,
                          height: 39,
                          color: "currentColor",
                          className: lB.T3,
                      }),
                      (0, i.jsx)(N.E, {
                          variant: "body-xs/normal",
                          color: "text-muted",
                          children: e0.intl.string(e0.t.Cbiofa),
                      }),
                  ],
              }),
    });
    return (0, i.jsx)("div", {
        className: lB.iT,
        style: m,
        children:
            null != c
                ? (0, i.jsx)(lr.A, {
                      actions: (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(lT.A, {
                                  className: lB.XI,
                                  tooltip: e0.intl.string(e0.t.Y8ujqr),
                                  onClick: g,
                                  children: (0, i.jsx)(nQ.PencilIcon, { size: "xs", color: "currentColor" }),
                              }),
                              (0, i.jsx)(lT.A, {
                                  className: lB.XI,
                                  tooltip: e0.intl.string(e0.t.vN7REz),
                                  onClick: () => n9.A.remove(t.id, c.id, le.oU.CREATE_FORUM_POST.drafts.type),
                                  dangerous: !0,
                                  children: (0, i.jsx)(lI.TrashIcon, { size: "md", color: "currentColor" }),
                              }),
                          ],
                      }),
                      draftType: le.oU.CREATE_FORUM_POST.drafts.type,
                      id: c.id,
                      channelId: t.id,
                      handleEditModal: g,
                      keyboardModeEnabled: a,
                      size: lr.L.SMALL,
                      className: lB.Xc,
                      children: x,
                  })
                : x,
    });
}
var lK = n(451909),
    lY = n(91624),
    lQ = n(931664),
    lX = n(631576),
    lJ = n(474078),
    lZ = n(55294),
    l0 = n(383233),
    l1 = n(101392),
    l2 = n(710272),
    l4 = n(753738);
function l6(e, t) {
    return { type: e, message: t ?? null };
}
function l3(e, t) {
    return l6(1, (0, l4.cw)(e, t?.id));
}
function l5(e, t) {
    return null == e ||
        (0 === e.type && null != t.content && t.content.trim().length > 0) ||
        (2 === e.type && null != t.tags && t.tags.length > 0)
        ? null
        : (e.message ?? null);
}
var l7 = n(774812),
    l8 = n(691060),
    l9 = n(91871),
    ie = n.n(l9),
    it = n(190199),
    il = n(914427),
    ii = n(121681),
    is = n(287683);
function ia(e) {
    let { tag: t } = e,
        { id: n, name: l, emojiId: s, emojiName: a } = t,
        r = (0, x.bG)([ii.Ay], () => (null != s ? ii.Ay.getUsableCustomEmojiById(s) : null)),
        o = null != s || null != a;
    return (0, i.jsx)(
        it.x4,
        {
            value: n,
            children: (0, i.jsx)(it.x4.Label, {
                children: (0, i.jsxs)("div", {
                    className: is.nM,
                    children: [
                        o
                            ? (0, i.jsx)(nf.A, {
                                  className: is.__invalid_emoji,
                                  emojiId: s,
                                  emojiName: a,
                                  animated: !!r?.animated,
                              })
                            : (0, i.jsx)(n7.TagIcon, {
                                  size: "md",
                                  color: "currentColor",
                                  className: is.__invalid_emoji,
                              }),
                        (0, i.jsx)(N.E, { variant: "body-md/semibold", color: "text-default", children: l }),
                    ],
                }),
            }),
        },
        n,
    );
}
function ir(e) {
    let { parentChannel: t, appliedTags: n, maxTagsApplied: l, onSelectTag: s, onClose: a } = e,
        r = (0, l8.OT)(t);
    return (0, i.jsx)(il.p, {
        value: n,
        onChange: function (e) {
            (!l || n.has(e)) && (s(e), a());
        },
        placeholder: e0.intl.string(e0.t.MbhGm7),
        "aria-label": e0.intl.string(e0.t.MbhGm7),
        children: (e) =>
            r.filter((t) => ie()(e.toLowerCase(), t.name.toLowerCase())).map((e) => (0, i.jsx)(ia, { tag: e }, e.id)),
    });
}
var io = n(376310),
    ic = n(230397),
    id = n(770178),
    iu = n(765548);
let im = function () {
    let [e, t] = s.useState(400),
        n = (0, iu.A)((e) => {
            t(e.target.clientWidth);
        });
    return { containerRef: (0, id.w)(n), containerWidth: e };
};
var ih = n(746080),
    ig = n(803181);
let ix = le.oU.CREATE_FORUM_POST;
function ij(e) {
    var t, n;
    let l,
        a,
        { parentChannel: o, isSearchLoading: c, numResults: u, onChange: m, canCreatePost: h, inputRef: g } = e,
        f = !(0, ee.V)(o) && h,
        {
            textAreaState: j,
            formOpen: v,
            previewing: p,
        } = (0, eS.kU)((e) => {
            let { textAreaState: t, formOpen: n, previewing: l } = e;
            return { textAreaState: t, formOpen: n, previewing: l };
        }, d.x),
        [C, b] = s.useState(null),
        A = s.useContext(tx.EH),
        N = s.useCallback(() => {
            A.bumpDispatchPriority();
        }, [A]),
        y = (0, x.bG)([eW.A], () => eW.A.can(eZ.xBc.ATTACH_FILES, o)),
        E = (0, x.yK)([tg.A], () => tg.A.getUploads(o.id, tu.C.FirstThreadMessage)),
        S = v && y && f,
        I = o?.isMediaChannel() === !0,
        T =
            ((t = o),
            (n = g),
            (l = (0, eS.ST)()),
            (a = (0, eb.Hv)(t)),
            s.useCallback(() => {
                let {
                    formOpen: e,
                    setFormOpenFromUserAction: i,
                    name: s,
                    textAreaState: r,
                    hasClickedForm: o,
                } = l.getState();
                if (!e) {
                    if (
                        (setTimeout(() => {
                            (0, n0.vq)(n.current, HTMLTextAreaElement) && n.current?.focus();
                        }, 0),
                        t.isGameInvitesChannel())
                    )
                        return;
                    ((o && s.length > 0) ||
                        (r.textValue.trim().length > 0 && r.textValue.trim() !== a) ||
                        tg.A.getUploads(t.id, tu.C.FirstThreadMessage).length > 0) &&
                        i();
                }
            }, [l, t, a, n])),
        k = (function (e) {
            let { formOpen: t } = (0, eS.kU)((e) => {
                    let { formOpen: t } = e;
                    return { formOpen: t };
                }, d.x),
                n = (0, eS.ST)(),
                l = (0, lZ.NV)({ parentChannel: e }),
                i = iE(e),
                { rateLimitPerUser: a } = e,
                r = (0, x.bG)([l1.A], () => l1.A.getSlowmodeCooldownGuess(e.id, l1.R.CreateThread)),
                o = (0, li._i)(e),
                c = a > 0 && !o && r > 0;
            s.useEffect(() => {
                let { setNameError: e, setMessageError: t } = n.getState();
                (e(null), t(null));
            }, [t, n]);
            let u = s.useCallback(
                (t, l, i) => {
                    let { name: s, textAreaState: a } = n.getState();
                    (null == t && (t = a.textValue), (t = t.trim()));
                    let { content: r } = lK.Ay.parse(e, t);
                    if (
                        ((t = r),
                        (null == l || 0 === l.length) &&
                            (l = lQ.A.getStickerPreview(e.id, ix.drafts.type)?.map((e) => e.id)),
                        (null == i || 0 === i.length) && (i = tg.A.getUploads(e.id, tu.C.FirstThreadMessage)),
                        null != i && i.length > 0 && e.isMediaChannel())
                    ) {
                        let e = i.findIndex((e) => !0 === e.isThumbnail);
                        if (e > -1) {
                            let t = i[e];
                            (i.splice(e, 1), i.unshift(t));
                        }
                    }
                    let o = 0 === s.length,
                        c = (null == t || 0 === t.length) && (null == l || 0 === l.length) && 0 === i.length;
                    return { content: t, stickers: l, uploads: i, hasNameError: o, hasMessageError: c };
                },
                [e, n],
            );
            return s.useCallback(
                async (t, s, a) => {
                    let {
                            setNameError: r,
                            setMessageError: o,
                            setSubmitting: d,
                            resetFormState: m,
                            formOpen: h,
                            setFormOpen: g,
                            setPreviewing: x,
                            setFormOpenFromUserAction: f,
                            setGuidelinesOpen: j,
                        } = n.getState(),
                        v = l7.A.hasSeen(e.id);
                    if (!h)
                        return (
                            e.isGameInvitesChannel() ||
                                ((0, tA.jr)({ guildId: e.guild_id, channelId: e.id }),
                                v || n.getState().setGuidelinesOpen(!0),
                                f()),
                            { shouldClear: !1, shouldRefocus: !1 }
                        );
                    let { content: p, stickers: C, uploads: b, hasNameError: A, hasMessageError: N } = u(t, s, a);
                    if (
                        (r(A ? l6(0, e0.intl.string(e0.t["71wuR0"])) : null),
                        o(N ? l6(0, e0.intl.string(e0.t["w/BT3G"])) : null),
                        A || N || i || c)
                    )
                        return { shouldClear: !1, shouldRefocus: !0 };
                    try {
                        d(!0);
                        let { valid: t } = await (0, l2.i)({
                            content: p,
                            hasStickers: null != C && C.length > 0,
                            hasAttachments: null != b && b.length > 0,
                            type: ix,
                            channel: e,
                        });
                        if (!t) return { shouldClear: !1, shouldRefocus: !0 };
                        let n = await l(p, C, b);
                        return (
                            (0, td.GS)(n),
                            tj.A.resort(e.id),
                            (0, lX.x5)(e.id, ix.drafts.type),
                            m(),
                            g(!1),
                            x(!1),
                            l7.A.markAsSeen(e.id),
                            j(!1),
                            { shouldClear: !0, shouldRefocus: !1 }
                        );
                    } catch (t) {
                        return (
                            t.body?.code === eZ.t02.AUTOMOD_TITLE_BLOCKED
                                ? r(l3(t.body, e))
                                : t.body?.code === eZ.t02.AUTOMOD_MESSAGE_BLOCKED
                                  ? o(l3(t.body, e))
                                  : t.body?.code === eZ.t02.INVALID_FORM_BODY &&
                                    t.body?.errors?.name != null &&
                                    r(l6(3, e0.intl.string(e0.t["71wuR0"]))),
                            { shouldClear: !1, shouldRefocus: !0 }
                        );
                    } finally {
                        d(!1);
                    }
                },
                [l, u, e, n, i, c],
            );
        })(o);
    return (
        s.useLayoutEffect(m, [v, j, E, m]),
        (0, i.jsx)(i.Fragment, {
            children: (0, i.jsx)("div", {
                "aria-label": f ? e0.intl.string(e0.t.dq7mAa) : e0.intl.string(e0.t["5h0QOP"]),
                className: r()(ig.kL, { [ig.yZ]: !v }),
                onClick: !v && f ? T : void 0,
                children: (0, i.jsxs)("form", {
                    onMouseDown: N,
                    onFocus: N,
                    onSubmit: (e) => {
                        (e.preventDefault(), !f || o.isGameInvitesChannel() || k());
                    },
                    children: [
                        (0, i.jsxs)("div", {
                            className: ig.KJ,
                            children: [
                                (0, i.jsx)(iv, { parentChannel: o, isSearchLoading: c, inputRef: g }),
                                (0, i.jsxs)("div", {
                                    className: p ? ig.vJ : ig.Zd,
                                    children: [
                                        (0, i.jsx)(ip, {
                                            editorRef: C,
                                            parentChannel: o,
                                            isSearchLoading: c,
                                            numResults: u,
                                            inputRef: g,
                                            canCreatePost: f,
                                        }),
                                        v &&
                                            (0, i.jsx)(iA, {
                                                editorRef: C,
                                                setEditorRef: b,
                                                parentChannel: o,
                                                submit: k,
                                                disabled: !f,
                                            }),
                                        p && (0, i.jsx)(iN, {}),
                                    ],
                                }),
                                S && (I ? (0, i.jsx)(l$, { parentChannel: o }) : (0, i.jsx)(ly, { channelId: o.id })),
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: ig.Zd,
                            children: [
                                S && I && (0, i.jsx)(lS, { parentChannel: o }),
                                v && (0, i.jsx)(iI, { className: ig.CN, parentChannel: o, canCreatePost: f }),
                            ],
                        }),
                    ],
                }),
            }),
        })
    );
}
let iv = s.memo(function (e) {
        let { parentChannel: t, isSearchLoading: n, inputRef: l } = e,
            {
                formOpen: a,
                name: r,
                textAreaState: o,
                hasClickedForm: c,
                submitting: u,
            } = (0, eS.kU)((e) => {
                let {
                    formOpen: t,
                    nameError: n,
                    name: l,
                    previewing: i,
                    textAreaState: s,
                    hasClickedForm: a,
                    submitting: r,
                } = e;
                return {
                    formOpen: t,
                    nameError: n,
                    name: l,
                    textAreaState: s,
                    previewing: i,
                    hasClickedForm: a,
                    submitting: r,
                };
            }, d.x),
            m = (0, eS.ST)(),
            h = (0, eb.Hv)(t),
            g = s.useCallback(() => {
                (m.getState().resetFormState(),
                    n8.A.clearDraft(t.id, tu.C.ThreadSettings),
                    n8.A.clearDraft(t.id, tu.C.FirstThreadMessage),
                    n9.A.clearAll(t.id, tu.C.FirstThreadMessage),
                    m.getState().setFormOpen(!1),
                    m.getState().setBodyFocused(!1),
                    m.getState().setTitleFocused(!1),
                    m.getState().setHasClickedForm(!1),
                    m.getState().setPreviewing(!1),
                    l.current?.blur(),
                    (0, tA.py)({ guildId: t.guild_id, channelId: t.id }));
            }, [m, t.id, t.guild_id, l]),
            x = s.useMemo(
                () =>
                    !a &&
                    (r.trim().length > 0 ||
                        (o.textValue.trim().length > 0 && o.textValue.trim() !== h) ||
                        tg.A.getUploads(t.id, tu.C.FirstThreadMessage).length > 0) &&
                    c
                        ? (0, i.jsx)(nQ.PencilIcon, { size: "md", color: "currentColor", className: ig.rD })
                        : (0, i.jsx)(n2.B, { onClear: g, hasContent: a, isLoading: n || u, size: "md" }),
                [n, a, c, r, o.textValue, g, t.id, h, u],
            );
        return (0, i.jsx)("div", { className: ig.VB, children: x });
    }),
    ip = s.memo(function (e) {
        let { parentChannel: t, inputRef: n, canCreatePost: l, editorRef: a, isSearchLoading: r, numResults: o } = e,
            {
                formOpen: c,
                nameError: u,
                name: m,
                textAreaState: h,
                previewing: g,
            } = (0, eS.kU)((e) => {
                let {
                    formOpen: t,
                    nameError: n,
                    name: l,
                    previewing: i,
                    textAreaState: s,
                    hasClickedForm: a,
                    submitting: r,
                } = e;
                return {
                    formOpen: t,
                    nameError: n,
                    name: l,
                    textAreaState: s,
                    previewing: i,
                    hasClickedForm: a,
                    submitting: r,
                };
            }, d.x),
            f = (0, eS.ST)(),
            v = null != t.topic && 0 !== t.topic.length,
            p = l7.A.hasSeen(t.id),
            C = (0, eb.Hv)(t),
            b = (0, x.bG)([e$.default], () => e$.default.getCurrentUser());
        (en()(null != b, "current user cannot be null"),
            (0, tx.Vo)({
                event: eZ.jej.FOCUS_COMPOSER_TITLE,
                handler: function () {
                    let e = n.current;
                    (e?.focus(),
                        f.getState().setTitleFocused(!0),
                        t.isGameInvitesChannel() || (f.getState().setFormOpen(!0), f.getState().setHasClickedForm(!0)));
                },
            }));
        let A = s.useCallback(
                async (e) => {
                    let n = e.clipboardData.files[0];
                    if (null != n && n.type.startsWith("image/")) {
                        if (t.isGameInvitesChannel()) return;
                        (e.preventDefault(),
                            await (0, lh.R)([n], t, tu.C.FirstThreadMessage, { origin: "clipboard" }),
                            f.getState().setFormOpenFromUserAction());
                    }
                },
                [t, f],
            ),
            N = l5(u, { content: m });
        return (0, i.jsxs)("div", {
            className: ig.gn,
            onPaste: A,
            children: [
                c && g
                    ? (0, i.jsx)(j.D, { variant: "heading-sm/semibold", className: ig.DD, children: m })
                    : (0, i.jsxs)(ni.B, {
                          gap: 4,
                          children: [
                              (0, i.jsx)(n1.d, {
                                  value: m,
                                  placeholder:
                                      !l || t.isGameInvitesChannel()
                                          ? e0.intl.string(e0.t["5h0QOP"])
                                          : c || (h.textValue.length > 0 && h.textValue.trim() !== C)
                                            ? e0.intl.string(e0.t.lU4dDS)
                                            : e0.intl.string(e0.t.CjmivA),
                                  rows: 1,
                                  maxLength: 100,
                                  onChange: function (e) {
                                      let n = e.target.value,
                                          l = (0, lJ.A)(n, !1);
                                      f.getState().setName(l);
                                      let i = 0 === l.trim().length,
                                          s = 0 === h.textValue.trim().length,
                                          a = h.textValue.trim() === C;
                                      (i && (s || a) && f.getState().setHasClickedForm(!1),
                                          c || tj.A.updateForumSearchQuery(t.id, l));
                                  },
                                  onFocus: function () {
                                      (f.getState().setTitleFocused(!0), f.getState().setBodyFocused(!1));
                                  },
                                  onBlur: function () {
                                      f.getState().setTitleFocused(!1);
                                      let e = (0, lJ.A)(m, !0);
                                      e !== m && (f.getState().setName(e), c || tj.A.updateForumSearchQuery(t.id, e));
                                  },
                                  onKeyDown: function (e) {
                                      "Enter" === e.key &&
                                          (e.preventDefault(),
                                          e.stopPropagation(),
                                          c && m.length > 0
                                              ? a?.focus()
                                              : l && e.shiftKey && !t.isGameInvitesChannel()
                                                ? ((0, tA.sB)({ guildId: t.guild_id, channelId: t.id }),
                                                  v && !p && f.getState().setGuidelinesOpen(!0),
                                                  f.getState().setFormOpenFromUserAction(),
                                                  m.trim().length > 0 && (f.getState().setBodyFocused(!0), a?.focus()))
                                                : c ||
                                                  !(m.length > 0) ||
                                                  null != o ||
                                                  r ||
                                                  tj.A.updateForumSearchQuery(t.id, m));
                                      let i = n.current;
                                      if ("Home" === e.key || "End" === e.key) {
                                          if (null == i) return;
                                          if ((e.preventDefault(), e.stopPropagation(), "Home" === e.key)) {
                                              let t = e.shiftKey ? Math.max(i.selectionStart, i.selectionEnd) : 0;
                                              i.setSelectionRange(0, t, "backward");
                                          } else {
                                              let t = e.shiftKey
                                                      ? Math.min(i.selectionStart, i.selectionEnd)
                                                      : m.length,
                                                  n = m.length;
                                              i.setSelectionRange(t, n, "forward");
                                          }
                                      }
                                      "Escape" !== e.key ||
                                          f.getState().submitting ||
                                          (n.current?.blur(),
                                          f.getState().setFormOpen(!1),
                                          f.getState().setTitleFocused(!1),
                                          f.getState().setBodyFocused(!1),
                                          f.getState().setPreviewing(!1));
                                  },
                                  className: ig.DD,
                                  ref: n,
                              }),
                              null != N ? (0, i.jsx)(n4.U, { error: N }) : null,
                          ],
                      }),
                c
                    ? null
                    : (0, i.jsxs)(ni.B, {
                          direction: "horizontal",
                          gap: 8,
                          justify: "end",
                          fullWidth: !1,
                          children: [
                              (0, i.jsx)(iC, { parentChannel: t }),
                              t.isGameInvitesChannel() ? null : (0, i.jsx)(iT, { parentChannel: t, canCreatePost: l }),
                          ],
                      }),
            ],
        });
    });
function iC(e) {
    let { parentChannel: t } = e,
        { guidelinesOpen: n } = (0, eS.kU)((e) => {
            let { guidelinesOpen: t } = e;
            return { guidelinesOpen: t };
        }, d.x),
        l = (0, eS.ST)();
    return null != t.topic && 0 !== t.topic.length
        ? (0, i.jsx)(_.m, {
              text: e0.intl.string(e0.t["4d4T4l"]),
              children: (0, i.jsx)(n6.K, {
                  size: "sm",
                  variant: "secondary",
                  onClick: function () {
                      l.getState().setGuidelinesOpen(!n);
                  },
                  icon: nY.BookCheckIcon,
                  "aria-label": e0.intl.string(e0.t["4d4T4l"]),
              }),
          })
        : null;
}
let ib = s.memo(function (e) {
        let { parentChannel: t, textValue: n } = e,
            l = new l0.Ay({ channel_id: t.id, content: n }),
            { content: s } = (0, eF.A)(l, { allowList: !0, allowHeading: !0, previewLinkTarget: !0, allowLinks: !0 }),
            a = (0, lY.Ay)({ message: l, channel: t, compact: !1 }, s, !1);
        return (0, i.jsx)("div", { className: r()(ig.SL, ig.ly), children: a });
    }),
    iA = s.memo(function (e) {
        let { parentChannel: t, submit: n, disabled: l = !1, editorRef: a, setEditorRef: o } = e,
            c = (0, x.bG)([e$.default], () => e$.default.getCurrentUser());
        en()(null != c, "current user cannot be null");
        let {
                messageError: u,
                previewing: m,
                textAreaState: h,
                bodyFocused: g,
                formOpen: f,
            } = (0, eS.kU)((e) => {
                let { messageError: t, textAreaState: n, previewing: l, bodyFocused: i, formOpen: s } = e;
                return { messageError: t, textAreaState: n, previewing: l, bodyFocused: i, formOpen: s };
            }, d.x),
            j = (0, eS.ST)();
        s.useEffect(() => () => (0, tA._4)({ guildId: t.guild_id, channelId: t.id }), [t.guild_id, t.id]);
        let v = s.useCallback(() => {
                j.getState().setBodyFocused(!0);
            }, [j]),
            p = s.useCallback(() => {
                j.getState().setBodyFocused(!1);
            }, [j]),
            C = s.useCallback(
                (e, t, n) => {
                    let { setTextAreaState: l } = j.getState();
                    l({ textValue: t, richValue: n });
                },
                [j],
            ),
            b = s.useCallback(
                (e) => {
                    let { value: t, uploads: l, stickers: i } = e;
                    return n(t, i, l);
                },
                [n],
            );
        ((0, tx.Vo)({ event: eZ.jej.TEXTAREA_FOCUS, handler: v }),
            (0, tx.Vo)({ event: eZ.jej.TEXTAREA_BLUR, handler: p }));
        let A = l5(u, { content: h.textValue });
        return (0, i.jsx)("div", {
            className: ig.IP,
            children: (0, i.jsxs)("div", {
                className: ig.hQ,
                children: [
                    m
                        ? (0, i.jsx)(ib, { parentChannel: t, textValue: h.textValue })
                        : (0, i.jsx)("div", {
                              onClick: v,
                              children: (0, i.jsx)(ln.Ay, {
                                  type: ix,
                                  setEditorRef: o,
                                  channel: t,
                                  placeholder: e0.intl.string(e0.t["8IPnv1"]),
                                  textValue: h.textValue,
                                  richValue: h.richValue,
                                  focused: g,
                                  className: ig.gM,
                                  innerClassName: r()(ig.SL, { [ig.cr]: null != A }),
                                  onChange: C,
                                  onFocus: v,
                                  onBlur: p,
                                  onSubmit: b,
                                  promptToUpload: lh.R,
                                  disabled: l,
                                  onKeyDown: function (e) {
                                      (("ArrowUp" === e.key || "ArrowDown" === e.key) && e.stopPropagation(),
                                          f &&
                                              "Escape" === e.key &&
                                              !j.getState().submitting &&
                                              (a?.blur(),
                                              j.getState().setFormOpen(!1),
                                              j.getState().setTitleFocused(!1),
                                              j.getState().setBodyFocused(!1),
                                              j.getState().setPreviewing(!1)));
                                  },
                                  autoCompletePosition: "bottom",
                              }),
                          }),
                    (0, i.jsx)(n4.U, { error: A }),
                ],
            }),
        });
    });
function iN() {
    return (0, i.jsx)("div", {
        className: ig.fv,
        children: (0, i.jsx)(N.E, {
            variant: "body-sm/normal",
            color: "interactive-text-default",
            children: e0.intl.string(e0.t["WE/cYo"]),
        }),
    });
}
function iy(e) {
    let { textAreaState: t } = (0, eS.kU)((e) => {
            let { textAreaState: t } = e;
            return { textAreaState: t };
        }, d.x),
        n = (0, x.yK)([tg.A], () => tg.A.getUploads(e.id, tu.C.FirstThreadMessage)),
        l = (0, x.bG)([lQ.A], () => lQ.A.getStickerPreview(e.id, ix.drafts.type));
    return s.useMemo(
        () => t.textValue.trim().length > 0 || n.length > 0 || (null != l && l.length > 0),
        [t.textValue, n, l],
    );
}
function iE(e) {
    let t = iy(e),
        { appliedTags: n, name: l } = (0, eS.kU)((e) => {
            let { appliedTags: t, name: n } = e;
            return { appliedTags: t, name: n };
        }, d.x);
    return s.useMemo(() => e.hasFlag(ih.lx.REQUIRE_TAG) && 0 === n.size && l.length > 0 && t, [n, l, e, t]);
}
function iS() {
    let { previewing: e } = (0, eS.kU)((e) => {
            let { previewing: t } = e;
            return { previewing: t };
        }, d.x),
        t = (0, eS.ST)(),
        n = s.useCallback(() => {
            (t.getState().setPreviewing(!e), (0, tA.Q_)());
        }, [e, t]),
        l = e ? e0.intl.string(e0.t.ojM1xJ) : e0.intl.string(e0.t.SKNnqq);
    return (0, i.jsx)(_.m, {
        text: l,
        children: (0, i.jsx)(n6.K, {
            variant: "secondary",
            size: "sm",
            onClick: n,
            icon: e ? n3.EyeSlashIcon : n5.EyeIcon,
            "aria-label": l,
        }),
    });
}
let iI = s.memo(function (e) {
    let { parentChannel: t, canCreatePost: n, className: l } = e,
        { textAreaState: a, name: r } = (0, eS.kU)((e) => {
            let { textAreaState: t, name: n } = e;
            return { textAreaState: t, name: n };
        }, d.x),
        { rateLimitPerUser: o } = t,
        c = o > 0,
        u = (0, x.bG)([l1.A], () => l1.A.getSlowmodeCooldownGuess(t.id, l1.R.CreateThread)),
        m = (0, li._i)(t),
        h = iE(t),
        g = (0, eS.ST)(),
        f = s.useCallback(() => {
            g.getState().setBodyFocused(!1);
        }, [g]),
        j = s.useMemo(() => "" !== r.trim() && "" !== a.textValue.trim(), [r, a.textValue]);
    return (
        s.useEffect(() => {
            j || g.getState().setPreviewing(!1);
        }, [j, g]),
        (0, i.jsxs)("div", {
            className: l,
            children: [
                (0, i.jsx)(iM, { parentChannel: t }),
                (0, i.jsx)("div", { className: ig.XJ }),
                (0, i.jsxs)("div", {
                    className: ig.gO,
                    children: [
                        (0, i.jsxs)("div", {
                            className: ig.ne,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: ig.Kk,
                                    children: [
                                        (0, i.jsx)(ll.A, { type: ix, textValue: a.textValue, className: ig.Dq }),
                                        c &&
                                            (0, i.jsx)(ic.A, {
                                                rateLimitPerUser: o,
                                                slowmodeCooldownGuess: u,
                                                isBypassSlowmode: m,
                                                leadingIcon: !0,
                                            }),
                                    ],
                                }),
                                (0, i.jsx)(iC, { parentChannel: t }),
                                j && (0, i.jsx)(iS, {}),
                                (0, i.jsx)(iT, {
                                    parentChannel: t,
                                    disableIfInvalid: !0,
                                    canCreatePost: n,
                                    disabled: c && !m && u > 0,
                                }),
                            ],
                        }),
                        (0, i.jsx)(lt.A, { type: ix, className: ig.n1, onClick: f, channel: t }, "expression"),
                    ],
                }),
                h &&
                    (0, i.jsx)(N.E, {
                        variant: "body-sm/medium",
                        color: "text-feedback-critical",
                        className: ig.ku,
                        children: e0.intl.string(e0.t.xPfNQi),
                    }),
            ],
        })
    );
});
function iT(e) {
    let { parentChannel: t, canCreatePost: n, disabled: l, disableIfInvalid: s = !1 } = e,
        a = (0, ee.V)(t),
        {
            submitting: r,
            name: o,
            formOpen: c,
        } = (0, eS.kU)((e) => {
            let { submitting: t, name: n, formOpen: l } = e;
            return { submitting: t, name: n, formOpen: l };
        }, d.x),
        u = iy(t),
        m = !iE(t) && u && o.trim().length > 0;
    return __OVERLAY__ || a
        ? null
        : (0, i.jsx)(E.$, {
              variant: "primary",
              type: "submit",
              size: "sm",
              loading: r,
              disabled: (s && !m) || l || !n,
              icon: eu.ChatIcon,
              text: c ? e0.intl.string(e0.t.pIuQI6) : e0.intl.string(e0.t.TyAuoT),
          });
}
function ik() {
    return Promise.resolve();
}
function iM(e) {
    let { parentChannel: t } = e,
        {
            appliedTags: n,
            toggleAppliedTag: l,
            setPopoutOpen: a,
        } = (0, eS.kU)((e) => {
            let { appliedTags: t, toggleAppliedTag: n, setPopoutOpen: l } = e;
            return { appliedTags: t, toggleAppliedTag: n, setPopoutOpen: l };
        }, d.x),
        o = n.size >= 5,
        c = (0, m.Ay)({
            id: `${t.id}-post-form-tags-navigator`,
            isEnabled: !0,
            wrap: !0,
            scrollToStart: ik,
            scrollToEnd: ik,
            orientation: h.Gl.HORIZONTAL,
        }),
        { containerRef: g, containerWidth: x } = im(),
        f = s.useRef(null),
        j = s.useRef(null),
        [v, p] = s.useState(!0),
        C = (0, l8.OT)(t),
        [b, A] = s.useState(0);
    return (s.useLayoutEffect(() => {
        let e = f.current,
            t = e?.children?.[0],
            n = null == e || null == t || t.clientHeight > e.clientHeight;
        if ((n !== v && p(n), n && null != g.current && null != t && null != t.children)) {
            let { left: e, top: n } = g.current.getBoundingClientRect(),
                l = 0;
            for (let i of t.children) {
                let { right: t, top: s, height: a } = i.getBoundingClientRect();
                if (s - n > a) break;
                t - e > l && (l = t - e);
            }
            A(l);
        }
    }, [C, v, g, x]),
    0 === C.length)
        ? null
        : (0, i.jsxs)("div", {
              className: ig.Pc,
              ref: g,
              children: [
                  (0, i.jsx)(n7.TagIcon, { size: "xs", color: "currentColor", className: ig.HZ }),
                  (0, i.jsx)("div", {
                      className: ig.Tw,
                      ref: f,
                      children: (0, i.jsx)(u.hD, {
                          navigator: c,
                          children: (0, i.jsx)(u.PR, {
                              children: (e) => {
                                  let { ref: t, ...s } = e;
                                  return (0, i.jsx)("div", {
                                      className: ig.j5,
                                      ref: t,
                                      ...s,
                                      children: C.map((e) =>
                                          (0, i.jsx)(
                                              io.Ay,
                                              {
                                                  ariaLabel: e0.intl.formatToPlainString(e0.t.FSZVIR, {
                                                      tagName: e.name,
                                                  }),
                                                  tag: e,
                                                  onClick: o && !n.has(e.id) ? void 0 : () => l(e.id),
                                                  disabled: !n.has(e.id) && n.size >= 5,
                                                  selected: n.has(e.id),
                                                  size: io.Ay.Sizes.SMALL,
                                              },
                                              e.id,
                                          ),
                                      ),
                                  });
                              },
                          }),
                      }),
                  }),
                  v &&
                      (0, i.jsx)(k.Y, {
                          targetElementRef: j,
                          onRequestOpen: () => a(!0),
                          onRequestClose: () => a(!1),
                          renderPopout: (e) => {
                              let { closePopout: s } = e;
                              return (0, i.jsx)(ir, {
                                  parentChannel: t,
                                  appliedTags: n,
                                  maxTagsApplied: o,
                                  onSelectTag: l,
                                  onClose: s,
                              });
                          },
                          position: "bottom",
                          align: "center",
                          children: (e) =>
                              (0, i.jsx)("div", {
                                  ref: j,
                                  className: ig.Wk,
                                  style: { left: b },
                                  children: (0, i.jsx)(E.$, {
                                      ...e,
                                      size: "sm",
                                      variant: "secondary",
                                      icon: R.ChevronSmallDownIcon,
                                      iconPosition: "end",
                                      text: e0.intl.string(e0.t.w6T0Yc),
                                  }),
                              }),
                      }),
                  (0, i.jsx)("div", {
                      className: r()(ig.Wk, ig.Dz),
                      children: (0, i.jsx)(E.$, {
                          size: "sm",
                          variant: "secondary",
                          icon: R.ChevronSmallDownIcon,
                          iconPosition: "end",
                          text: e0.intl.string(e0.t.w6T0Yc),
                      }),
                  }),
              ],
          });
}
var iR = n(602137),
    i_ = n(782134),
    iw = n(391242),
    iP = n(191023),
    iL = n(234914),
    iD = n(930125),
    iO = n(282108),
    iG = n(151406),
    iF = n(994500),
    iU =
        (((l = {})[(l.THREE_BY_TWO = 0.6666666666666666)] = "THREE_BY_TWO"),
        (l[(l.SIXTEEN_BY_NINE = 0.5625)] = "SIXTEEN_BY_NINE"),
        l);
let iz = { columns: 1, columnWidth: 450 };
function iH(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0.6666666666666666,
        n = e - 2,
        l = Math.ceil(n * t);
    return [n, l];
}
function iB(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0.6666666666666666;
    return 60 + iH(e - 24, t)[1] + 24 + 36;
}
var iV = n(475290);
function iW(e) {
    let { message: t, channel: n, containerWidth: l, aspectRatio: s = iU.THREE_BY_TWO, hideTags: a = !1 } = e,
        { isBlocked: r, isIgnored: o } = (0, x.cf)([iF.A], () => ({
            isBlocked: null != t && iF.A.isBlockedForMessage(t),
            isIgnored: null != t && iF.A.isIgnoredForMessage(t),
        }));
    return r
        ? (0, i.jsx)(iq, {
              message: e0.intl.string(e0.t.Lkp2fB),
              containerWidth: l,
              aspectRatio: s,
              channel: n,
              hideTags: a,
          })
        : o
          ? (0, i.jsx)(iq, {
                message: e0.intl.string(e0.t.yWK7ZM),
                containerWidth: l,
                aspectRatio: s,
                channel: n,
                hideTags: a,
            })
          : null;
}
function iq(e) {
    let { message: t, containerWidth: n, aspectRatio: l, channel: a, hideTags: o = !1 } = e,
        [c, d] = iH(n - 24, l),
        { shouldRenderTagsRow: u } = (0, eI.BA)({ channel: a, isNew: !1 }),
        m = s.useMemo(() => ({ width: c, height: d }), [c, d]);
    return (0, i.jsxs)("div", {
        className: iV.Cv,
        style: m,
        children: [
            (0, i.jsx)("div", {
                className: iV.Qs,
                children: (0, i.jsx)(N.E, {
                    className: iV.Wv,
                    variant: "body-sm/medium",
                    color: "text-muted",
                    children: t,
                }),
            }),
            (0, i.jsx)("div", {
                className: r()(iV.kh, { [iV.ZH]: !u }),
                children: u && !o ? (0, i.jsx)(eI.Ay, { channel: a, tagsClassName: iV.uU }) : null,
            }),
        ],
    });
}
var i$ = n(461771),
    iK = n(602034);
let iY = "data-grid-item-id",
    iQ = "data-grid-section",
    iX = "data-grid-prev-section-boundary",
    iJ = new Set([h.D$.UP, h.D$.DOWN, h.D$.LEFT, h.D$.RIGHT]);
function iZ(e) {
    let { section: t, column: n, row: l } = e,
        i = `[${iQ}="${t}"]`,
        s = `[aria-colindex="${n}"]`,
        a = `[aria-rowindex="${l}"]`;
    return `${i}${s}${a}`;
}
let i0 = { id: "NO_LIST", onKeyDown() {}, ref: s.createRef() },
    i1 = s.createContext({ id: "NO_LIST", setFocus() {} }),
    i2 = s.createContext(i0);
function i4(e) {
    let { id: t, section: n, row: l, column: i, boundaries: a } = e,
        [r, o] = s.useState(0 === l && 0 === i ? 0 : -1),
        { id: c, setFocus: d } = s.useContext(i1),
        u = s.useCallback(() => d(t), [t, d]);
    return (
        s.useLayoutEffect(
            () =>
                (0, i$.e)(c, (e) => {
                    o(e === t ? 0 : -1);
                }),
            [t, c],
        ),
        {
            [iY]: (0, iK.t$)(c, t),
            [iQ]: n,
            [iX]: a[n],
            role: "gridcell",
            "aria-rowindex": l,
            "aria-colindex": i,
            tabIndex: r,
            onFocus: u,
        }
    );
}
function i6(e) {
    let { children: t, navigator: n } = e,
        {
            id: l,
            setFocus: a,
            containerProps: { onKeyDown: r, ref: o },
        } = n,
        c = s.useMemo(() => ({ id: l, setFocus: a }), [l, a]),
        d = s.useMemo(() => ({ onKeyDown: r, ref: o, id: l }), [r, o, l]);
    return (0, i.jsx)(i2.Provider, { value: d, children: (0, i.jsx)(i1.Provider, { value: c, children: t }) });
}
var i3 = n(795435),
    i5 = n(74096),
    i7 = n(608253),
    i8 = n(959161),
    i9 = n(227483);
function se(e) {
    let { message: t, channel: n, containerWidth: l } = e,
        s = iW({ message: t, channel: n, containerWidth: l - 32, hideTags: !0 }),
        { content: a } = (0, i3.A)({ firstMessage: t, formatInline: !1, noStyleAndInteraction: !0 });
    return null != s ? s : (0, i.jsx)(i5.Ay, { message: t, content: a, className: i9.BK, compact: !1 });
}
function st(e) {
    let {
            id: t,
            channel: n,
            goToThread: l,
            coords: a,
            gridCoords: o,
            gridSectionBoundaries: c,
            className: d,
            observePostVisibilityAnalytics: u,
        } = e,
        m = n.id,
        h = s.useRef(null),
        g = (0, x.bG)([eH.Ay], () => eH.Ay.getCurrentSidebarChannelId(n.parent_id) === n.id),
        { firstMessage: f, loaded: j } = (0, eA.OA)(n),
        { user: v, author: p } = (0, eb.kn)(n),
        C = (0, G.Ay)(n),
        { messageCountText: b } = (0, eb.k6)(n),
        A = s.useRef(null),
        { handleLeftClick: E, handleRightClick: S } = (0, ek.A)({ facepileRef: A, goToThread: l, channel: n });
    s.useEffect(() => {
        u?.(h.current?.ref, m);
    }, [u, m]);
    let I = (0, eb.Mw)(n, iR.T.CREATION_DATE, nO.EG.POSTED_DURATION_AGO),
        { shouldRenderTagsRow: T } = (0, eI.BA)({ channel: n, isNew: !1 }),
        { onFocus: k, ...M } = i4({ id: t, row: o.row, column: o.column, section: o.section, boundaries: c }),
        R = p?.nick ?? v?.username ?? "",
        _ = v?.getAvatarURL(n.guild_id, (0, er.FT)(er._3.SIZE_24));
    return (0, i.jsxs)(y.D, {
        ref: h,
        tag: "li",
        onClick: E,
        onFocus: k,
        onContextMenu: S,
        className: r()(i9.kL, d, { [i9.nT]: g }),
        "aria-label": e0.intl.formatToPlainString(e0.t.pgYN6c, { title: C ?? "", count: b }),
        style: { ...a },
        ...M,
        children: [
            (0, i.jsxs)("div", {
                className: i9.wx,
                children: [
                    (0, i.jsx)(ea.eu, { src: _, size: er._3.SIZE_24, className: i9.my, "aria-label": R }),
                    (0, i.jsx)(N.E, {
                        variant: "body-md/semibold",
                        color: "text-strong",
                        className: i9.fh,
                        children: R,
                    }),
                    (0, i.jsx)(N.E, { variant: "body-xs/medium", color: "text-subtle", className: i9.vE, children: I }),
                ],
            }),
            (0, i.jsxs)(es.M, {
                className: i9.rf,
                children: [
                    j &&
                        null == f &&
                        (0, i.jsx)(N.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: e0.intl.string(e0.t.mE3KJN),
                        }),
                    null != f ? (0, i.jsx)(se, { message: f, channel: n, containerWidth: a.width }) : null,
                    T ? (0, i.jsx)(eI.Ay, { channel: n, className: i9.GA }) : null,
                    (0, i.jsx)("div", {
                        className: i9.oO,
                        children: (0, i.jsx)(i7.A, { channel: n, firstMessage: f }),
                    }),
                ],
            }),
            (0, i.jsx)(es.M, {
                className: i9.qr,
                children: (0, i.jsx)(iG.Z, {
                    channel: n,
                    firstMessage: f,
                    facepileRef: A,
                    leftAccessory: (0, i.jsx)(i8.A, { channel: n }),
                }),
            }),
        ],
    });
}
var sn = n(658760),
    sl = n(273185),
    si = n(313880);
let ss = s.memo(function (e) {
    let {
            id: t,
            threadId: n,
            goToThread: l,
            overrideMedia: s,
            className: a,
            coords: r,
            gridCoords: o,
            gridSectionBoundaries: c,
            observePostVisibilityAnalytics: d,
        } = e,
        u = (0, x.bG)([eB.A], () => eB.A.getChannel(n)),
        m = (0, z.YG)(u);
    return null == u
        ? null
        : m
          ? (0, i.jsx)(st, {
                id: t,
                channel: u,
                goToThread: l,
                className: a,
                coords: r,
                gridCoords: o,
                observePostVisibilityAnalytics: d,
                gridSectionBoundaries: c,
            })
          : (0, i.jsx)(sa, {
                id: t,
                channel: u,
                goToThread: l,
                overrideMedia: s,
                className: a,
                coords: r,
                gridCoords: o,
                observePostVisibilityAnalytics: d,
                gridSectionBoundaries: c,
            });
});
function sa(e) {
    let {
            id: t,
            channel: n,
            goToThread: l,
            overrideMedia: a,
            className: o,
            coords: c,
            gridCoords: d,
            gridSectionBoundaries: u,
            observePostVisibilityAnalytics: m,
        } = e,
        h = n.id,
        g = s.useRef(null),
        f = (0, x.bG)([eH.Ay], () => eH.Ay.getCurrentSidebarChannelId(n.parent_id) === n.id),
        { firstMessage: p, loaded: C } = (0, eA.OA)(n),
        b = (0, G.Ay)(n),
        { messageCountText: A } = (0, eb.k6)(n),
        { isNew: E, hasUnreads: S } = (0, eb.X5)(n),
        I = s.useRef(null),
        { handleLeftClick: T, handleRightClick: k } = (0, ek.A)({ facepileRef: I, goToThread: l, channel: n });
    s.useEffect(() => {
        m?.(g.current, h);
    }, [m, h]);
    let M = (0, eb.Mw)(n, iR.T.CREATION_DATE, nO.EG.POSTED_DURATION_AGO),
        R = (0, nr.hf)(n),
        { onFocus: _, ...w } = i4({ id: t, row: d.row, column: d.column, section: d.section, boundaries: u });
    return (0, i.jsxs)("li", {
        ref: g,
        onClick: T,
        onFocus: _,
        onContextMenu: k,
        className: r()(iV.kL, o, { [iV.nT]: f }),
        style: { ...c },
        children: [
            (0, i.jsx)(y.D, {
                onClick: T,
                focusProps: { ringTarget: g },
                onContextMenu: k,
                "aria-label": e0.intl.formatToPlainString(e0.t.pgYN6c, { title: b ?? "", count: A }),
                className: iV.Kv,
                ...w,
            }),
            (0, i.jsxs)("div", {
                className: iV.wx,
                children: [
                    (0, i.jsxs)("div", {
                        className: iV.Y6,
                        children: [
                            (0, i.jsxs)("div", {
                                className: iV.wO,
                                children: [
                                    (0, i.jsx)(si.A, { channel: n, message: p }),
                                    (0, i.jsx)(N.E, {
                                        variant: "body-xs/normal",
                                        color: "text-default",
                                        className: iV.SD,
                                        children: M,
                                    }),
                                ],
                            }),
                            E
                                ? (0, i.jsx)("div", {
                                      className: iV.Ad,
                                      children: (0, i.jsx)(ec.E, { type: "new", variant: "primary" }),
                                  })
                                : null,
                        ],
                    }),
                    (0, i.jsx)(v.F, {
                        children: (0, i.jsx)(j.D, {
                            variant: "heading-sm/semibold",
                            className: iV.DD,
                            color: S ? "text-strong" : "text-muted",
                            style: { width: `${c.width - 24}px` },
                            children: R,
                        }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: iV.PU,
                children: (0, i.jsx)(es.M, {
                    children: (0, i.jsx)(sr, {
                        channel: n,
                        firstMessage: p,
                        isFirstMessageLoaded: C,
                        overrideMedia: a,
                        coords: c,
                    }),
                }),
            }),
            (0, i.jsx)("div", {
                className: iV.qr,
                children: (0, i.jsx)(es.M, {
                    children: (0, i.jsx)(iG.Z, { channel: n, firstMessage: p, facepileRef: I }),
                }),
            }),
        ],
    });
}
function sr(e) {
    let { channel: t, firstMessage: n, isFirstMessageLoaded: l, overrideMedia: s, coords: a } = e,
        r = t.isMediaPost() ? iU.SIXTEEN_BY_NINE : iU.THREE_BY_TWO,
        o = iW({ message: n, channel: t, containerWidth: a.width, aspectRatio: r });
    return null != o
        ? o
        : (0, i.jsx)(so, {
              channel: t,
              firstMessage: n,
              isFirstMessageLoaded: l,
              overrideMedia: s,
              coords: a,
              mediaAspectRatio: r,
          });
}
function so(e) {
    let { channel: t, firstMessage: n, isFirstMessageLoaded: l, overrideMedia: s, coords: a, mediaAspectRatio: r } = e,
        o = (0, x.bG)([eB.A], () => eB.A.getChannel(t.parent_id)),
        { firstMedia: c } = (0, i3.A)({ firstMessage: n, formatInline: !1, noStyleAndInteraction: !1 }),
        { hasUnreads: d } = (0, eb.X5)(t),
        u = (0, x.bG)([eW.A], () => eW.A.can(eZ.xBc.MANAGE_MESSAGES, t)),
        m = ez.kt.useSetting(),
        h = ez.gs.useSetting(),
        g = (0, eP.A)(h, u),
        f = (0, eN.no)(n, o, !1),
        j = t.isMediaPost(),
        [v, p] = iH(a.width - 24, r);
    return n?.blocked || null == (s ?? c)
        ? (0, i.jsx)(sh, {
              channel: t,
              firstMessage: n,
              isFirstMessageLoaded: l,
              containerWidth: a.width,
              aspectRatio: r,
              hasUnreads: d,
          })
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(su, {
                      mediaAttachments: f,
                      globalSpoilerRenderSetting: g,
                      containerWidth: v,
                      containerHeight: p,
                      canAutoPlay: m,
                      shouldMaintainAspectRatio: j,
                  }),
                  (0, i.jsx)("div", {
                      className: iV.GA,
                      children: (0, i.jsx)(eI.Ay, { channel: t, tagsClassName: iV.uU }),
                  }),
              ],
          });
}
function sc(e) {
    return e.preventDefault();
}
let sd = s.memo(function (e) {
        return (0, i.jsx)(i.Fragment, {
            children: (0, eD.LL)({ ...e, analyticsSource: "ForumPostMediaPreviewImage" }),
        });
    }),
    su = s.memo(function (e) {
        let {
                mediaAttachments: t,
                globalSpoilerRenderSetting: n,
                containerWidth: l,
                containerHeight: a,
                canAutoPlay: o,
                shouldMaintainAspectRatio: c = !1,
            } = e,
            { containsVideo: d, containsGif: u } = s.useMemo(() => (0, eN.$2)(t), [t]),
            m = s.useMemo(() => t.slice(0, 4), [t]),
            h = lD({ numAttachments: m.length, containerWidth: l, containerHeight: a }),
            g = (function (e) {
                let { imageContainerStyles: t, containerWidth: n, containerHeight: l } = e,
                    i = s.useRef(lO(t)),
                    a = s.useRef(n),
                    r = s.useRef(l),
                    o = n > a.current + 100,
                    c = l > r.current + 100;
                return ((o || c) && (i.current = lO(t)), i.current);
            })({ imageContainerStyles: h, containerWidth: l, containerHeight: a }),
            x = (0, iO.O8)(iD.v.GUILD),
            f = s.useMemo(
                () =>
                    m.map((e, t) => {
                        let [l, s] = (0, e_.K6)(e, !n, x),
                            a = (0, e_.rx)(s),
                            m = {
                                ...g[t],
                                src: e.src,
                                width: e.width,
                                height: e.height,
                                alt: null != e.alt && l ? a : e.alt,
                                onClick: sc,
                                shouldRenderAccessory: !u && !d,
                            },
                            f = (0, sl.ge)(e.src) ? (0, sn.K)(e.src, "png") : e.src,
                            j = o && !l ? e.src : f;
                        return (0, i.jsxs)(
                            "div",
                            {
                                className: iV.UV,
                                style: h[t],
                                children: [
                                    c
                                        ? (0, i.jsx)(iL.A, {
                                              ...m,
                                              src: j,
                                              backgroundSrc: f,
                                              aspectRatio: m.maxWidth / m.maxHeight,
                                              alt: m.alt ?? "",
                                              className: r()(iV.EN, { [iV.cd]: l }),
                                              imageChildClassName: iV.Rp,
                                          })
                                        : e.src.startsWith("data:")
                                          ? (0, i.jsx)(em._, {
                                                ...m,
                                                className: iV.il,
                                                imageClassName: r()(iV.LW, { [iV.cd]: l }),
                                            })
                                          : (0, i.jsx)(sd, {
                                                ...m,
                                                srcIsAnimated: e.srcIsAnimated,
                                                autoPlay: o && !l,
                                                containerClassName: iV.EK,
                                                imageClassName: r()(iV.rp, { [iV.cd]: l }),
                                                responsive: !0,
                                            }),
                                    l &&
                                        (0, i.jsx)("div", {
                                            className: iV.X,
                                            children: (0, i.jsx)(eE.A, { obscureReason: s, iconClassname: iV.yo }),
                                        }),
                                ],
                            },
                            e.src,
                        );
                    }),
                [o, u, d, n, h, g, m, c, x],
            );
        return (0, i.jsxs)("div", {
            className: iV.pV,
            style: { width: l, height: a },
            children: [
                f,
                (u || d) &&
                    (0, i.jsxs)("div", {
                        className: iV.vz,
                        children: [
                            d &&
                                (0, i.jsx)(i_.PlayIcon, {
                                    color: "currentColor",
                                    size: "custom",
                                    width: 22,
                                    height: 22,
                                    className: iV.cU,
                                }),
                            u &&
                                (0, i.jsx)(iw.GifIcon, {
                                    size: "custom",
                                    width: 29,
                                    height: 29,
                                    color: "currentColor",
                                    className: iV.cU,
                                }),
                        ],
                    }),
                t.length > 4 &&
                    (0, i.jsx)(sm, {
                        text: (t.length - 4).toString(),
                        icon: iP.ImageIcon,
                        pillClassName: iV.v3,
                        iconClassName: iV.In,
                        textClassName: iV.EY,
                    }),
            ],
        });
    });
function sm(e) {
    let { text: t, icon: n, pillClassName: l, iconClassName: s, textClassName: a } = e;
    return (0, i.jsxs)("div", {
        className: l,
        children: [
            (0, i.jsx)(n, { className: s, color: "currentColor" }),
            (0, i.jsxs)(N.E, { variant: "body-xs/medium", className: a, children: ["+", t] }),
        ],
    });
}
function sh(e) {
    let { channel: t, firstMessage: n, isFirstMessageLoaded: l, containerWidth: a, aspectRatio: o, hasUnreads: c } = e,
        d = ez.hH.useSetting(),
        [u, m] = iH(a - 24, o),
        { content: h } = (0, i3.A)({ firstMessage: n, formatInline: !1, noStyleAndInteraction: !0 }),
        { shouldRenderTagsRow: g } = (0, eI.BA)({ channel: t, isNew: !1 }),
        x = s.useMemo(() => ({ width: u, height: m }), [u, m]),
        f = c ? iV.kR : iV.b8;
    return (0, i.jsxs)("div", {
        className: iV.Cv,
        style: x,
        children: [
            (0, i.jsxs)("div", {
                className: iV.Qs,
                children: [
                    l &&
                        null == n &&
                        (0, i.jsx)(N.E, {
                            variant: "body-sm/normal",
                            color: c ? "text-default" : "text-muted",
                            children: e0.intl.string(e0.t.mE3KJN),
                        }),
                    l && null != n && (0, i.jsx)(i5.Ay, { message: n, content: h, className: f, compact: d }),
                ],
            }),
            (0, i.jsx)("div", {
                className: r()(iV.kh, { [iV.ZH]: !g }),
                children: g ? (0, i.jsx)(eI.Ay, { channel: t, tagsClassName: iV.uU }) : null,
            }),
        ],
    });
}
var sg = n(392421),
    sx = n(165862),
    sf = n(477782),
    sj = n(167093),
    sv = n(258268);
function sp(e) {
    let { channel: t, closePopout: n } = e,
        { sortOrder: l, layoutType: s, tagSetting: a } = (0, eC.R)(t.id),
        { showResolvedFlags: r, setShowResolvedFlags: o } = (0, J.T)(t.id),
        c = (0, eC.p)(),
        d = t.isMediaChannel(),
        u = (0, H.A)();
    function m(e) {
        ((0, tA.Cd)({ guildId: t.guild_id, channelId: t.id, sortOrder: e }), c.getState().setSortOrder(t.id, e), n());
    }
    function h(e) {
        ((0, tA.ad)({ guildId: t.guild_id, channelId: t.id, forumLayout: e }),
            c.getState().setLayoutType(t.id, e),
            n());
    }
    function x(e) {
        (c.getState().setTagSetting(t.id, e), n());
    }
    let f = null != t.availableTags && t.availableTags.length > 0;
    return (0, i.jsx)("div", {
        className: sv.k,
        children: (0, i.jsxs)(sx.W, {
            "data-menu-migrated": !0,
            navId: "sort-and-view",
            "aria-label": d ? e0.intl.string(e0.t["kQN/bi"]) : e0.intl.string(e0.t.DJzbkL),
            hideScroller: !0,
            onClose: n,
            onSelect: n,
            children: [
                (0, i.jsxs)(sf.rX, {
                    label: e0.intl.string(e0.t.f8wNDl),
                    children: [
                        (0, i.jsx)(sf.iD, {
                            id: "sort-by-recent-activity",
                            group: "sort-by",
                            label: e0.intl.string(e0.t.jOPmcI),
                            action: () => m(iR.T.LATEST_ACTIVITY),
                            checked: l === iR.T.LATEST_ACTIVITY,
                        }),
                        (0, i.jsx)(sf.iD, {
                            id: "sort-by-date-posted",
                            group: "sort-by",
                            label: e0.intl.string(e0.t.UIltXd),
                            action: () => m(iR.T.CREATION_DATE),
                            checked: l === iR.T.CREATION_DATE,
                        }),
                    ],
                }),
                t.isModeratorReportChannel() &&
                    (0, i.jsx)(sf.rX, {
                        label: e0.intl.string(nc.default.PsM2b4),
                        children: (0, i.jsx)(sf.sL, {
                            id: "resolved-flags-none",
                            label: e0.intl.string(e0.t.XJuakA),
                            action: () => o(!r),
                            checked: r,
                        }),
                    }),
                d || t.isModeratorReportChannel() || (t.isGameInvitesChannel() && !u)
                    ? null
                    : (0, i.jsxs)(sf.rX, {
                          label: e0.intl.string(e0.t.mFMDSq),
                          children: [
                              (0, i.jsx)(sf.iD, {
                                  id: "view-as-list",
                                  group: "view-as",
                                  label: e0.intl.string(e0.t["NJFr+g"]),
                                  action: () => h(g.C.LIST),
                                  checked: s === g.C.LIST,
                              }),
                              (0, i.jsx)(sf.iD, {
                                  id: "view-as-grid",
                                  group: "view-as",
                                  label: e0.intl.string(e0.t.wKeggb),
                                  action: () => h(g.C.GRID),
                                  checked: s === g.C.GRID,
                              }),
                          ],
                      }),
                f
                    ? (0, i.jsxs)(sf.rX, {
                          label: e0.intl.string(e0.t.Paxaug),
                          children: [
                              (0, i.jsx)(sf.iD, {
                                  id: "match-some",
                                  group: "tag-setting",
                                  label: e0.intl.string(e0.t.rQ0ctQ),
                                  action: () => x(sg.n.MATCH_SOME),
                                  checked: a === sg.n.MATCH_SOME,
                              }),
                              (0, i.jsx)(sf.iD, {
                                  id: "match-all",
                                  group: "tag-setting",
                                  label: e0.intl.string(e0.t.FCXUu0),
                                  action: () => x(sg.n.MATCH_ALL),
                                  checked: a === sg.n.MATCH_ALL,
                              }),
                          ],
                      })
                    : null,
                (0, i.jsx)(sf.rX, {
                    children: (0, i.jsx)(sf.Dr, {
                        id: "reset-all",
                        label: e0.intl.string(e0.t["3b//lO"]),
                        action: () => {
                            (m(t.getDefaultSortOrder()), h((0, sj.A)(t)), x(t.getDefaultTagSetting()));
                        },
                    }),
                }),
            ],
        }),
    });
}
var sC = n(305866),
    sb = n(123292);
function sA() {
    return Promise.resolve();
}
function sN(e) {
    let { channel: t, closePopout: n, setPopoutRef: l } = e,
        { enabled: a } = F.A.useConfig({ location: "forum-select-tags-popout" }),
        r = (0, l8.OT)(t),
        { tagFilter: o } = (0, eC.R)(t.id),
        c = (0, eC.p)(),
        d = (0, x.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        h = s.useCallback(
            (e) => {
                ((0, tA.UA)({
                    guildId: t.guild_id,
                    channelId: t.id,
                    tagId: e,
                    filterTagIds: Array.from(o),
                    added: !o.has(e),
                    location: {
                        page: eZ.liQ.GUILD_CHANNEL,
                        section: eZ.JJy.FORUM_CHANNEL_HEADER,
                        object: eZ.ZSU.CHANNEL_TAG,
                    },
                }),
                    c.getState().toggleTagFilter(t.id, e));
            },
            [t, o, c],
        ),
        g = s.useCallback(() => {
            (c.getState().setTagFilter(t.id, new Set()), d || n());
        }, [c, t.id, d, n]),
        f = (0, m.Ay)({
            id: `${t.id}-all-tags-dropdown-navigator`,
            isEnabled: !0,
            wrap: !0,
            scrollToStart: sA,
            scrollToEnd: sA,
        }),
        v = (0, io.cq)(r),
        p = s.useRef(null);
    return (
        s.useEffect(() => {
            requestAnimationFrame(() => {
                if (null != p.current) {
                    let e = p.current.querySelector(a ? '[data-mana-component="tag"]' : `.${is.Tc}`);
                    null != e && e.focus();
                }
            });
        }, [a]),
        (0, i.jsxs)(sC.l, {
            ref: (e) => {
                l?.(e);
            },
            "aria-label": e0.intl.string(e0.t.TdqRTh),
            className: is.kL,
            children: [
                (0, i.jsx)("div", {
                    className: is.wx,
                    children: (0, i.jsxs)("div", {
                        className: is.LD,
                        children: [
                            (0, i.jsx)(j.D, {
                                color: "interactive-text-default",
                                variant: "heading-sm/semibold",
                                className: is.TK,
                                children: e0.intl.string(e0.t.HPu3kq),
                            }),
                            (0, i.jsx)("div", {
                                className: is.d1,
                                children: (0, i.jsx)(N.E, {
                                    className: is.lT,
                                    color: "none",
                                    variant: "body-xs/medium",
                                    tabularNumbers: !0,
                                    children: o.size,
                                }),
                            }),
                        ],
                    }),
                }),
                a
                    ? (0, i.jsx)("div", {
                          className: is.I8,
                          children: (0, i.jsx)(T.C, {
                              variant: "filter",
                              selectionMode: "multiple",
                              label: e0.intl.string(e0.t["P/y+sj"]),
                              items: v,
                              selectedKeys: o,
                              onSelectionChange: (e) => {
                                  if ("all" === e) return;
                                  let t = r.find((t) => e.has(t.id) !== o.has(t.id));
                                  null != t && h(t.id);
                              },
                              listRef: p,
                          }),
                      })
                    : (0, i.jsx)(u.hD, {
                          navigator: f,
                          children: (0, i.jsx)(u.PR, {
                              children: (e) => {
                                  let { ref: t, ...n } = e;
                                  return (0, i.jsx)("div", {
                                      ref: (e) => {
                                          ((t.current = e), (p.current = e));
                                      },
                                      ...n,
                                      className: is.I8,
                                      children: r.map((e) =>
                                          (0, i.jsx)(
                                              io.Ay,
                                              {
                                                  className: is.Tc,
                                                  tag: e,
                                                  selected: o.has(e.id),
                                                  onClick: () => h(e.id),
                                              },
                                              e.id,
                                          ),
                                      ),
                                  });
                              },
                          }),
                      }),
                (0, i.jsx)("div", { className: is.me }),
                (0, i.jsx)(sb.Q, {
                    "aria-label": e0.intl.string(e0.t["98EPQP"]),
                    onClick: g,
                    text: e0.intl.string(e0.t["98EPQP"]),
                }),
            ],
        })
    );
}
var sy = n(37411);
function sE(e) {
    let { channel: t, guild: n, sidebarState: l } = e;
    return (0, i.jsx)(eS.Cp, { channel: t, children: (0, i.jsx)(s_, { channel: t, guild: n, sidebarState: l }) }, t.id);
}
let sS = new (class {
    minWidth;
    maxWidth;
    gap;
    constructor({ minWidth: e, maxWidth: t, gap: n }) {
        (en()(e < t, "minWidth needs to be smaller than maxWidth"),
            (this.minWidth = e),
            (this.maxWidth = t),
            (this.gap = n));
    }
    getWidth(e) {
        return this.getRenderOptions(e).columnWidth;
    }
    getRenderOptions(e) {
        if (e <= this.minWidth) return { columns: 1, columnWidth: this.minWidth };
        let t = e / this.maxWidth,
            n = Math.max(Math.floor(t + (e / this.minWidth - t) / 2), 1),
            l = this.gap * (n - 1);
        return { columns: n, columnWidth: (e - l) / n };
    }
})({ minWidth: 320, maxWidth: 450, gap: 16 });
function sI(e) {
    return `forum-grid-header-section-${e}`;
}
function sT(e) {
    let { itemRole: t, coords: n, section: l } = e;
    return (0, i.jsx)(
        "div",
        {
            className: r()(nu.card, nu.archivedDividerRow, nu.columnsSpan),
            style: n,
            "data-item-role": t,
            children: (0, i.jsx)("div", {
                className: nu.emptyMainCard,
                children: (0, i.jsx)(j.D, {
                    variant: "body-sm/medium",
                    className: nu.archivedDivider,
                    id: sI(l),
                    children: e0.intl.string(e0.t["3+LO1w"]),
                }),
            }),
        },
        "section-divider",
    );
}
function sk(e) {
    let { section: t, coords: n, key: l, isShowingSearchResult: s, hasActiveThreads: a } = e;
    return () =>
        2 === t && !s && a
            ? (0, i.jsx)(
                  sT,
                  { section: t, coords: null == n ? void 0 : { ...n, position: "absolute" }, itemRole: "section" },
                  l,
              )
            : null;
}
function sM(e, t) {
    return `card-${e}-${t}`;
}
function sR(e) {
    if ("string" == typeof e) {
        let t = e.match(/card-{\d+}-({\d+})$/);
        return null == t ? null : t[1];
    }
    return null;
}
function s_(e) {
    let { channel: t, sidebarState: n } = e,
        {
            editorHeight: l,
            editorAdditionRowHeight: a,
            listViewCardHeights: o,
            formOpen: c,
            name: f,
        } = (0, eS.kU)((e) => {
            let {
                editorHeight: t,
                editorAdditionRowHeight: n,
                listViewCardHeights: l,
                formOpen: i,
                cardHeightVersion: s,
                name: a,
            } = e;
            return {
                editorHeight: t,
                editorAdditionRowHeight: n,
                listViewCardHeights: l,
                formOpen: i,
                name: a,
                cardHeightVersion: s,
            };
        }, d.x),
        {
            activeThreadIds: j,
            archivedThreadIds: N,
            searchResults: y,
            canLoadMore: E,
            loadMore: S,
            activeThreadsLoading: I,
            archivedThreadsLoading: T,
            loading: k,
            isSearchLoading: M,
            layoutType: R,
        } = (function (e) {
            let { sortOrder: t, tagFilter: n, layoutType: l, tagSetting: i } = (0, eC.R)(e.id),
                s = (0, eb.V3)({ channel: e, sortOrder: t, tagFilter: n, tagSetting: i, shouldAutomaticallyAck: !0 }),
                a = (0, x.bG)([tr.A, K.A], () => {
                    let t = tr.A.hasLoaded(e.guild_id),
                        n = K.A.isLurking(e.guild_id);
                    return !t && !n;
                }),
                { threadIds: r, canLoadMore: o, loadMore: c, loading: d } = (0, to.Fr)(e, t, n, i),
                { activeThreadIds: u, archivedThreadIds: m } = (0, z.WP)(e, s, r),
                { searchResults: h, isSearchLoading: g } = (0, eb.cA)({ channelId: e.id });
            return (
                (0, eb.yz)(e, t, n, i),
                {
                    activeThreadIds: u,
                    archivedThreadIds: m,
                    searchResults: h,
                    canLoadMore: o,
                    loadMore: c,
                    loading: a || d || g,
                    archivedThreadsLoading: d,
                    activeThreadsLoading: a,
                    isSearchLoading: g,
                    layoutType: l,
                }
            );
        })(t),
        _ = j.length > 0,
        w = _ || N.length > 0;
    (0, z.yk)(t, j);
    let L = (0, Y.A)(t),
        G = (0, X.GH)(t, "forum_channel"),
        { tagFilter: F, tagSetting: U } = (0, eC.R)(t.id);
    ((0, eb.o7)(t, F, U, c),
        (0, D.Ay)(() => {
            !c && f.length > 0 && tj.A.updateForumSearchQuery(t.id, f);
        }));
    let H = (0, eb.O3)(t),
        B = (0, eb.An)(t),
        V = s.useRef(null),
        { observePostVisibilityAnalytics: W } = (function (e) {
            let { guildId: t, channelId: n, scrollerRef: l } = e;
            tb({ guildId: t, channelId: n });
            let i = s.useRef(null),
                a = s.useCallback((e, t) => {
                    for (let n of t) {
                        let t = n.target.dataset.itemId;
                        if (null == t) return;
                        let l = Date.now();
                        n.intersectionRatio >= 0.5 ? (0, tC.xx)(e, t, l) : (0, tC.O_)(e, t, l);
                    }
                }, []);
            return (
                s.useEffect(() => {
                    let e = l.current?.getScrollerNode();
                    if (null != e)
                        return (
                            (i.current = new IntersectionObserver((e) => a(n, e), {
                                root: e,
                                rootMargin: "0px 100000px 0px 100000px",
                                threshold: 0.5,
                            })),
                            () => {
                                (i.current?.disconnect(), (i.current = null));
                            }
                        );
                }, [n, a, l]),
                {
                    observePostVisibilityAnalytics: s.useCallback(
                        (e, t) => {
                            null == e ? (0, tC.O_)(n, t, Date.now()) : i.current?.observe(e);
                        },
                        [n],
                    ),
                }
            );
        })({ scrollerRef: V, channelId: t.id, guildId: t.guild_id }),
        q = R === g.C.GRID,
        { searchQuery: $ } = (0, eb.cA)({ channelId: t.id }),
        ee = null != y && null != $ && $.length > 0,
        et = s.useRef(null),
        { containerRef: en, containerWidth: el } = im(),
        ei = (0, x.bG)([eH.Ay, eB.A], () => {
            let e = eH.Ay.getSidebarState(t.id);
            if (e?.type !== ts.PE.VIEW_CHANNEL) return null;
            let n = eB.A.getChannel(e.channelId);
            return null != n && n.isThread() ? n : null;
        });
    s.useEffect(() => {
        null == et.current && null != ei && (et.current = ei.id);
    }, [ei]);
    let { columns: es } = s.useMemo(() => (q ? sS.getRenderOptions(el) : iz), [q, el]),
        ea = s.useMemo(() => (k ? Math.round((window.innerHeight - 200) / 118) : 0), [k]),
        { showResolvedFlags: er } = (0, J.T)(t.id),
        eo = t.isModeratorReportChannel(),
        ec = s.useMemo(() => {
            let e = Math.ceil(window.innerHeight / iB(sS.getWidth(el))) * es;
            return I ? e : 0;
        }, [el, es, I]),
        ed = s.useMemo(() => {
            let e = Math.ceil(window.innerHeight / iB(sS.getWidth(el))) * es;
            return T ? e : 0;
        }, [el, es, T]),
        eu = s.useMemo(() => {
            let e = Math.ceil(window.innerHeight / iB(sS.getWidth(el))) * es;
            return M && ee ? e : 0;
        }, [el, es, M, ee]),
        em = s.useMemo(() => {
            if (q)
                if (!H && ee) return [1, 0];
                else if (!B) return [1, j.length + ec, 0];
                else if (ee) return [1, y.length + eu, 0];
                else if (eo && !er) return [1, j.length + ec, 0];
                else return [1, j.length + ec, N.length + ed];
            if (!H && ee) return [1, 1];
            if (!B) return [1, j.length, 1];
            if (ee) return [1, y.length, 0, ea];
            if (eo && !er) return [1, j.length, 0, ea];
            else return [1, j.length, N.length, ea];
        }, [q, ee, j.length, N.length, H, B, ea, y, ec, ed, eu, er, eo]),
        eh = s.useMemo(
            () =>
                !H && ee
                    ? [[], []]
                    : B
                      ? ee
                          ? [[], y, [], []]
                          : eo && !er
                            ? [[], j, [], []]
                            : [[], j, N, []]
                      : [[], j, []],
            [ee, H, B, y, j, N, er, eo],
        ),
        eg = s.useCallback(
            (e, n) => {
                ((0, tA.Ml)({
                    guildId: t.guild_id,
                    channelId: t.id,
                    postId: e.id,
                    location: { page: eZ.liQ.GUILD_CHANNEL, section: eZ.JJy.FORUM_CHANNEL_POST },
                }),
                    n ? (0, ti.N9)(e, { source: sy.H9.BROWSER }) : ((et.current = e.id), (0, td.JA)(e)));
            },
            [t.guild_id, t.id, et],
        ),
        [ex, ef] = s.useState(l + a - 24),
        ej = s.useCallback(
            (e, n, l) =>
                0 === e
                    ? (0, i.jsx)(
                          sG,
                          {
                              channel: t,
                              isEmpty: !_,
                              isSearchLoading: M,
                              numResults: y?.length,
                              coords: n,
                              onHeightChange: ef,
                              children:
                                  !k && (0, i.jsx)(n$, { channel: t, hasAnyThread: w, hasActiveThreads: _ }, t.id),
                          },
                          "forum-channel-header",
                      )
                    : 2 !== e || B
                      ? 1 === e && ee && !H
                          ? (0, i.jsx)(sP, { channel: t, coords: n }, "archive-or-search-result")
                          : l()
                      : (0, i.jsx)(sw, { channel: t, coords: n }, "archived-missing-reading-history-perm"),
            [ee, B, y, H, t, _, M, k, w],
        ),
        ev = (0, x.bG)([tf.A], () => tf.A.hasHidden(t.id)),
        ep = { editorHeight: l, isGridLayout: q },
        eA = s.useRef(ep);
    (s.useEffect(() => {
        eA.current = ep;
    }),
        s.useEffect(() => {
            let { editorHeight: e, isGridLayout: t } = eA.current,
                n = t ? eM : V,
                l = n.current?.getScrollerState();
            null != l && !ev && l.scrollTop > e && n.current?.scrollTo({ to: 0 });
        }, [ev]));
    let {
            updateListScrollerRef: eN,
            renderListSection: ey,
            renderListItem: eE,
            getListSectionHeight: eI,
            getListItemHeight: eT,
            getListAnchorId: ek,
        } = (function (e) {
            let {
                    listRef: t,
                    hasActiveThreads: n,
                    threadIdsBySection: l,
                    listViewCardHeights: a,
                    rowGap: o,
                    editorHeight: c,
                    editorAdditionRowHeight: d,
                    renderSectionOrItem: u,
                    goToThread: m,
                    observePostVisibilityAnalytics: h,
                    isShowingSearchResult: g,
                } = e,
                f = (0, x.bG)([th.Ay], () => th.Ay.getChannelId()),
                j = s.useCallback(
                    (e) => (n) => {
                        ((t.current = n), (e.current = n?.getScrollerNode() ?? null));
                    },
                    [t],
                ),
                p = s.useCallback(
                    (e) => sk({ section: e.section, isShowingSearchResult: g, hasActiveThreads: n })(),
                    [n, g],
                ),
                C = s.useCallback(
                    (e) =>
                        u(e.section, void 0, () => {
                            if (3 === e.section)
                                return __OVERLAY__
                                    ? null
                                    : (0, i.jsx)(
                                          "div",
                                          {
                                              "data-item-role": "item",
                                              className: r()(nu.loadingCard, nu[`loadingCard-${e.row % 3}`]),
                                          },
                                          `loading-${e.row}`,
                                      );
                            let t = l[e.section][e.row],
                                n = null != f && (0, Z.iU)(f) ? e6 : nr.Ay;
                            return (0, i.jsx)(
                                "li",
                                {
                                    className: nu.card,
                                    "data-item-role": "item",
                                    children: (0, i.jsx)(v.F, {
                                        children: (0, i.jsx)(n, {
                                            className: nu.mainCard,
                                            threadId: t,
                                            goToThread: m,
                                            observePostVisibilityAnalytics: h,
                                        }),
                                    }),
                                },
                                `${e.section}-${t}`,
                            );
                        }),
                    [u, l, f, m, h],
                ),
                b = s.useCallback(
                    (e, t) => {
                        if (0 === e) return c + d;
                        let n = a[l[e][t]],
                            i = 96 + o;
                        return null == n ? i : n + o;
                    },
                    [l, a, o, c, d],
                );
            return {
                updateListScrollerRef: j,
                renderListSection: p,
                renderListItem: C,
                getListSectionHeight: s.useCallback((e) => (2 === e && n ? 40 : 0), [n]),
                getListItemHeight: b,
                getListAnchorId: s.useCallback((e, t) => (null == t ? void 0 : l[e]?.[t]), [l]),
            };
        })({
            listRef: V,
            hasActiveThreads: _,
            threadIdsBySection: eh,
            listViewCardHeights: o,
            rowGap: t.isGameInvitesChannel() ? 16 : 8,
            editorHeight: l,
            editorAdditionRowHeight: a,
            renderSectionOrItem: ej,
            goToThread: eg,
            observePostVisibilityAnalytics: W,
            isShowingSearchResult: ee,
        }),
        eM = s.useRef(null);
    (0, ta.A)(q ? eM : V, q ? "grid" : "list");
    let {
        updateMasonryListScrollerRef: eR,
        getItemKey: e_,
        renderGridSection: ew,
        renderGridItem: eP,
        getGridSectionHeight: eL,
        getSectionProps: eD,
        handleGridFocus: eO,
    } = (function (e) {
        let {
                masonryListScrollerRef: t,
                threadIdsBySection: n,
                goToThread: l,
                renderSectionOrItem: a,
                hasActiveThreads: o,
                isShowingSearchResult: c,
                canSearchForumPosts: d,
                canViewArchivedPosts: u,
                observePostVisibilityAnalytics: m,
                focusedThreadId: h,
                headerHeight: g,
            } = e,
            x = s.useRef(null),
            f = s.useCallback(
                (e) => {
                    ((t.current = e), (x.current = e?.getScrollerNode()));
                },
                [t],
            ),
            j = s.useCallback(
                (e, n) => {
                    let { current: l } = t;
                    if (null == l) return;
                    let i = document.querySelector(e);
                    if (null == i) return;
                    let s = l.getCoordsMap()[n],
                        a = null != s ? s.height + 20 : 200;
                    (l.scrollIntoViewNode({
                        node: i,
                        padding: a,
                        callback() {
                            requestAnimationFrame(() => {
                                document.querySelector(e)?.focus({ preventScroll: !0 });
                            });
                        },
                    }),
                        (h.current = sR(n)));
                },
                [t, h],
            ),
            v = s.useCallback(
                (e) => {
                    let t = sR(e);
                    if (null == t) return;
                    let n = eB.A.getChannel(t);
                    null != n && l(n, !0);
                },
                [l],
            ),
            p = s.useCallback(
                function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    if (0 === n[e].length) return `section-${e}-${t}`;
                    {
                        let l = n[e][t];
                        return null == l ? sM(e, t) : sM(e, l);
                    }
                },
                [n],
            ),
            C = s.useCallback(
                (e, t, n) =>
                    a(e, t, sk({ section: e, coords: t, key: n, isShowingSearchResult: c, hasActiveThreads: o })),
                [a, o, c],
            ),
            b = s.useCallback((e) => (0 === e ? {} : { role: "grid", "aria-labelledby": `#${sI(e)}` }), []);
        return {
            updateMasonryListScrollerRef: f,
            masonryListContainerRef: x,
            focusedThreadId: h,
            handleGridFocus: j,
            handleGridSelect: v,
            getItemKey: p,
            renderGridSection: C,
            renderGridItem: s.useCallback(
                (e, t, s, a, o) => {
                    if (0 === e) return null;
                    let c = n[e][t];
                    return null != c
                        ? (0, i.jsx)(
                              ss,
                              {
                                  id: `${a}`,
                                  threadId: c,
                                  className: r()(nu.card, nu.mainCard),
                                  goToThread: l,
                                  observePostVisibilityAnalytics: m,
                                  coords: s,
                                  gridCoords: o.coordinates[a],
                                  gridSectionBoundaries: o.boundaries,
                              },
                              a,
                          )
                        : __OVERLAY__
                          ? null
                          : (0, i.jsx)(
                                "div",
                                {
                                    style: { ...s },
                                    "data-item-role": "item",
                                    className: r()(nu.loadingCard, nu[`loadingCard-${t % 3}`]),
                                },
                                a,
                            );
                },
                [n, l, m],
            ),
            getSectionProps: b,
            getGridSectionHeight: s.useCallback(
                (e) => (0 === e ? g - 8 - 24 : 2 === e ? (o || !u ? 40 : 0) : 1 === e && c && !d ? 40 : 0),
                [g, c, d, o, u],
            ),
        };
    })({
        masonryListScrollerRef: eM,
        threadIdsBySection: eh,
        goToThread: eg,
        renderSectionOrItem: ej,
        hasActiveThreads: _,
        isShowingSearchResult: ee,
        canSearchForumPosts: H,
        canViewArchivedPosts: B,
        observePostVisibilityAnalytics: W,
        focusedThreadId: et,
        headerHeight: ex,
    });
    !(function (e) {
        let {
            masonryListScrollerRef: t,
            containerWidth: n,
            isGridLayout: l,
            threadIdsBySection: i,
            focusedThreadId: a,
            parentId: r,
        } = e;
        s.useEffect(() => {
            if (l) {
                let e = setTimeout(() => {
                    if (null == t.current || null == a.current) return;
                    let e = a.current;
                    if ("string" != typeof e) return;
                    null == eH.Ay.getSidebarState(r) && (a.current = null);
                    let n = i.findIndex((t) => null != t.find((t) => t === e)),
                        l = t.current.getCoordsMap(),
                        s = l[`__section__${n}`],
                        o = l[sM(n, e)];
                    null != s &&
                        null != o &&
                        t.current.scrollIntoViewRect({
                            start: s.top + o.top - 100,
                            end: s.top + o.top + o.height + 50,
                        });
                }, 0);
                return () => clearTimeout(e);
            }
        }, [r, n, l, i, a, t]);
    })({
        masonryListScrollerRef: eM,
        containerWidth: el,
        isGridLayout: q,
        threadIdsBySection: eh,
        parentId: t.id,
        focusedThreadId: et,
    });
    let eG = s.useCallback(() => {
            if (ee) return;
            let e = q ? eM.current?.getScrollerState() : V.current?.getScrollerState();
            if (null == e) return;
            (0, tA.pO)({ guildId: t.guild_id, channelId: t.id });
            let n = e.scrollTop + e.offsetHeight;
            e.scrollHeight - n < (q ? Math.max(200, iB(el)) : 200) && S();
        }, [ee, q, t.guild_id, t.id, el, S]),
        eF = (0, x.bG)([O.Ay], () => O.Ay.keyboardModeEnabled),
        eU = (0, eS.kU)((e) => e.titleFocused || e.bodyFocused, d.x),
        ez = (function (e) {
            let { id: t, isEnabled: n, setFocus: l } = e,
                i = s.useRef(null),
                a = s.useRef(!1),
                r = s.useRef(null),
                o = s.useRef(n);
            s.useLayoutEffect(() => {
                o.current = n;
            }, [n]);
            let c = s.useCallback((e) => (r.current ?? document).querySelector(e), []),
                d = s.useCallback(
                    (e, t) => {
                        o.current && l(e, t);
                    },
                    [l],
                ),
                u = s.useCallback((e) => {
                    o.current && document.querySelector(e)?.focus();
                }, []),
                m = s.useCallback(
                    (e) => {
                        i.current = e;
                        let n = (0, iK.Mz)(e, iY),
                            l = (0, iK.HP)(e);
                        (d(n, l), (0, i$.T)(t, l, !0));
                    },
                    [t, d],
                ),
                [g, x] = s.useState(!1),
                f = s.useRef(g);
            (s.useLayoutEffect(() => {
                f.current = g;
            }, [g]),
                s.useLayoutEffect(() => {
                    let e = r.current;
                    if (null != e)
                        return (
                            e.addEventListener("focusin", n),
                            e.addEventListener("focusout", l),
                            e.addEventListener("focus", s),
                            e.addEventListener("scroll", o, { passive: !0 }),
                            () => {
                                (e.removeEventListener("focusin", n),
                                    e.removeEventListener("focusout", l),
                                    e.removeEventListener("focus", s),
                                    e.removeEventListener("scroll", o));
                            }
                        );
                    function n() {
                        x(!0);
                    }
                    function l(e) {
                        e.currentTarget.contains(e.relatedTarget) ||
                            (x(!1),
                            requestAnimationFrame(() => {
                                let e = i.current;
                                null !== e && null == c((0, iK.Mz)(e, iY)) && u((0, iK.Mz)(t, "data-grid-id"));
                            }));
                    }
                    function s() {
                        let e = r.current;
                        if (f.current || null == e) return;
                    }
                    function o() {
                        a.current = !0;
                    }
                }, [t, d, u, m, c]));
            let j = s.useCallback(
                    (e) => {
                        if (!o.current) return;
                        let t = i.current,
                            n = r.current;
                        if (null == t) return;
                        let l = (0, iK.Mz)(t, iY),
                            s = n?.querySelector(l);
                        if (null == s) return;
                        let a = parseInt(s.getAttribute("data-grid-section") ?? ""),
                            d = parseInt(s.getAttribute("aria-rowindex")),
                            u = parseInt(s.getAttribute("aria-colindex"));
                        switch ((iJ.has(e.key) && (e.stopPropagation(), e.preventDefault()), e.key)) {
                            case h.D$.RIGHT: {
                                let e = c(iZ({ section: a, row: d, column: u + 1 }));
                                if (null != e) {
                                    let t = e.getAttribute(iY);
                                    null != t && m(t);
                                }
                                return;
                            }
                            case h.D$.LEFT: {
                                let e = c(iZ({ section: a, row: d, column: u - 1 }));
                                if (null != e) {
                                    let t = e.getAttribute(iY);
                                    null != t && m(t);
                                }
                                return;
                            }
                            case h.D$.DOWN: {
                                let e = c(iZ({ section: a, row: d + 1, column: u }));
                                if ((null == e && (e = c(iZ({ section: a + 1, row: 0, column: u }))), null != e)) {
                                    let t = e.getAttribute(iY);
                                    null != t && m(t);
                                }
                                return;
                            }
                            case h.D$.UP: {
                                let e;
                                if (0 === d) {
                                    let t = parseInt(s.getAttribute(iX));
                                    null == (e = c(iZ({ section: a - 1, row: t, column: u }))) &&
                                        (e = c(iZ({ section: a - 1, row: t - 1, column: u })));
                                } else e = c(iZ({ section: a, row: d - 1, column: u }));
                                if (null != e) {
                                    let t = e.getAttribute(iY);
                                    null != t && m(t);
                                }
                                return;
                            }
                            case h.D$.SPACE:
                            case h.D$.ENTER: {
                                if (e.repeat) return;
                                let t = i.current;
                                if (null != t) {
                                    let n = c((0, iK.Mz)(t, iY)),
                                        l = n?.ownerDocument ?? document,
                                        i = n === l.activeElement;
                                    null != n && i && (e.preventDefault(), e.stopPropagation(), n?.click());
                                }
                            }
                        }
                    },
                    [c, m],
                ),
                v = s.useCallback(
                    (e) => {
                        i.current = null != e ? (0, iK.t$)(t, e) : null;
                    },
                    [t],
                );
            return s.useMemo(() => ({ id: t, containerProps: { onKeyDown: j, ref: r }, setFocus: v }), [t, j, v]);
        })({ id: "forum-grid-view", isEnabled: q && eF && !eU, setFocus: eO }),
        eV = (function (e) {
            let { listRef: t, padding: n, channel: l, isEnabled: i } = e,
                a = s.useCallback(
                    (e) => {
                        let l = t.current,
                            i = document.querySelector(e);
                        null != i &&
                            l?.scrollIntoViewNode({
                                node: i,
                                padding: n,
                                callback: () => {
                                    document.querySelector(e)?.focus({ preventScroll: !0 });
                                },
                            });
                    },
                    [n, t],
                ),
                r = s.useCallback(
                    () =>
                        new Promise((e) => {
                            let n = t.current;
                            n?.scrollToTop({ callback: () => requestAnimationFrame(e) });
                        }),
                    [t],
                ),
                o = s.useCallback(
                    () =>
                        new Promise((e) => {
                            let n = t.current;
                            n?.scrollToBottom({ callback: () => requestAnimationFrame(e) });
                        }),
                    [t],
                );
            return (0, m.Ay)({
                id: `forum-channel-list-${l.id}`,
                isEnabled: i,
                scrollToStart: r,
                scrollToEnd: o,
                setFocus: a,
            });
        })({ listRef: V, padding: 96, isEnabled: !q && eF && !eU, channel: t }),
        eW = s.useCallback(
            (e, n, l) =>
                0 === e
                    ? 0
                    : t.isGameInvitesChannel()
                      ? 280
                      : iB(l, t.isMediaChannel() ? iU.SIXTEEN_BY_NINE : iU.THREE_BY_TWO),
            [t],
        ),
        { ref: eq, ...e$ } = ez.containerProps,
        eK = eH.Ay.getSidebarState(t.id),
        eY = null != eK && (0, eH.JU)(eK),
        eQ = (0, x.bG)([eH.Ay], () => eH.Ay.getSection(t.id)) === eZ.YvQ.MEMBERS;
    return (0, i.jsx)("div", {
        className: nu.container,
        ref: en,
        "data-member-list-open": eQ,
        children: (0, i.jsx)(p.sk, {
            children: (e) =>
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        c &&
                            (0, i.jsx)(P.A, {
                                channel: t,
                                draftType: tu.C.FirstThreadMessage,
                                className: nu.uploadArea,
                                style: { right: eY && n?.isThreadSidebarFloating ? n.threadSidebarWidth : 0 },
                            }),
                        (0, i.jsx)(sL, { channel: t }),
                        (0, i.jsx)(C.A, { children: (0, i.jsx)(v.H, { children: e0.intl.string(e0.t.B2panI) }) }),
                        G.visible || L
                            ? (0, i.jsx)("div", {
                                  className: nu.headerNotice,
                                  children: G.visible
                                      ? (0, i.jsx)(X.KT, { channel: t, onDismiss: G.dismiss })
                                      : (0, i.jsx)(Q.A, { channel: t }),
                              })
                            : null,
                        q
                            ? (0, i.jsx)(i6, {
                                  navigator: ez,
                                  children: (0, i.jsx)(
                                      b.f,
                                      {
                                          ref: (e) => {
                                              ((eq.current = e?.getScrollerNode() ?? null), eR(e));
                                          },
                                          itemGutter: 16,
                                          padding: 24,
                                          className: nu.grid,
                                          columns: es,
                                          sections: em,
                                          getItemKey: e_,
                                          getSectionHeight: eL,
                                          getItemHeight: eW,
                                          renderSection: ew,
                                          renderItem: eP,
                                          getSectionProps: eD,
                                          onScroll: E ? eG : void 0,
                                          chunkSize: 350,
                                          ...e$,
                                          ...e,
                                      },
                                      R,
                                  ),
                              })
                            : (0, i.jsx)(u.hD, {
                                  navigator: eV,
                                  children: (0, i.jsx)(u.PR, {
                                      children: (n) => {
                                          let { ref: l, ...s } = n;
                                          return (0, i.jsx)(
                                              A.Ei,
                                              {
                                                  ref: eN(l),
                                                  className: r()(nu.list, {
                                                      [nu.gameInvitesList]: t.isGameInvitesChannel(),
                                                  }),
                                                  sections: em,
                                                  sectionHeight: eI,
                                                  rowHeight: eT,
                                                  getAnchorId: t.isGameInvitesChannel() ? ek : void 0,
                                                  renderRow: eE,
                                                  renderSection: ey,
                                                  chunkSize: 150,
                                                  onScroll: E ? eG : void 0,
                                                  paddingBottom: 24,
                                                  ...s,
                                                  ...e,
                                                  innerRole: "list",
                                              },
                                              R,
                                          );
                                      },
                                  }),
                              }),
                    ],
                }),
        }),
    });
}
function sw(e) {
    let { channel: t, coords: n } = e,
        l = (0, G.Ay)(t);
    return (0, i.jsx)("div", {
        className: r()(nu.missingReadHistoryPermission, nu.columnsSpan),
        style: n,
        children: (0, i.jsx)(N.E, {
            color: "text-muted",
            variant: "body-md/normal",
            children: e0.intl.format(e0.t.TycmzM, { channelName: l }),
        }),
    });
}
function sP(e) {
    let { channel: t, coords: n } = e,
        l = (0, G.Ay)(t);
    return (0, i.jsx)("div", {
        className: r()(nu.missingReadHistoryPermission, nu.columnsSpan),
        style: n,
        children: (0, i.jsx)(N.E, {
            color: "text-muted",
            variant: "body-md/normal",
            children: e0.intl.format(e0.t.OWZJdS, { channelName: l }),
        }),
    });
}
function sL(e) {
    let { channel: t } = e,
        n = s.useCallback(() => {
            tj.A.resort(t.id);
        }, [t]),
        l = (0, x.bG)([tv.A], () => tv.A.getNewThreadCount());
    return 0 === l
        ? null
        : (0, i.jsx)(y.D, {
              className: nu.newPostsButton,
              onClick: n,
              children: (0, i.jsx)(N.E, {
                  color: "text-brand",
                  variant: "body-md/medium",
                  children: e0.intl.format(e0.t.ue1qfM, { count: l }),
              }),
          });
}
function sD() {
    return Promise.resolve();
}
function sO(e) {
    let { parentChannel: t, canCreatePost: n } = e,
        l = s.useCallback(() => {
            ((0, tA.jr)({ guildId: t.guild_id, channelId: t.id }), (0, B.d)(t));
        }, [t]);
    return __OVERLAY__ || !n
        ? null
        : (0, i.jsx)(E.$, { variant: "primary", size: "md", text: e0.intl.string(t$.default.QwW8zd), onClick: l });
}
function sG(e) {
    let t,
        n,
        l,
        { channel: a, isEmpty: o, isSearchLoading: v, numResults: p, children: C, coords: b, onHeightChange: A } = e,
        { enabled: E } = F.A.useConfig({ location: "forum-channel-header" }),
        _ = (0, H.A)(),
        {
            name: w,
            formOpen: P,
            titleFocused: D,
            hasClickedForm: G,
            textAreaState: U,
            onboardingExpanded: z,
            setEditorAdditionRowHeight: B,
        } = (0, eS.kU)((e) => {
            let {
                name: t,
                formOpen: n,
                titleFocused: l,
                hasClickedForm: i,
                textAreaState: s,
                onboardingExpanded: a,
                setEditorAdditionRowHeight: r,
            } = e;
            return {
                name: t,
                formOpen: n,
                titleFocused: l,
                hasClickedForm: i,
                textAreaState: s,
                onboardingExpanded: a,
                setEditorAdditionRowHeight: r,
            };
        }, d.x),
        { tagFilter: V, layoutType: W } = (0, eC.R)(a.id),
        K = (0, eS.ST)(),
        Y = (0, eC.p)(),
        Q = (0, x.bG)([tm.A], () => tm.A.canChatInGuild(a.guild_id)),
        X = (0, tc.AI)(a),
        [J, et] = s.useState(X),
        [, en] = (0, q.c)(a.getGuildId() ?? void 0),
        el = (0, ee.V)(a),
        ei = Q && (X || (J && en)) && !el;
    X && !J && et(!0);
    let { ref: es, height: ea } = (0, L.Ay)();
    s.useEffect(() => {
        null != ea && A(ea);
    }, [A, ea]);
    let er = s.useCallback(() => {
        c()(() => {
            null != es.current && K.getState().setEditorHeight(es.current.offsetHeight);
        });
    }, [es, K]);
    (s.useLayoutEffect(er, [er, o, ei, z]), (0, tx.Vo)({ event: eZ.jej.REMEASURE_TARGET, handler: er }));
    let eo = (0, x.bG)([tg.A], () => tg.A.getUploads(a.id, tu.C.FirstThreadMessage)),
        ec = (0, eb.Hv)(a),
        { containerRef: ed, containerWidth: eu } = im(),
        em = s.useRef(null),
        eh = s.useRef(null),
        eg = s.useRef(null);
    s.useLayoutEffect(() => {
        let e = E ? em.current : em.current?.children[0],
            t = eg.current;
        if (null != ed.current && null != e && null != t) {
            let { left: n, top: l } = ed.current.getBoundingClientRect(),
                i = 0;
            for (let t of e.children) {
                let { right: e, top: s, height: a } = t.getBoundingClientRect();
                if (s - l > a) break;
                e - n > i && (i = e - n);
            }
            t.style.left = `${i}px`;
        }
    }, [a.availableTags, E, _, ed, eu, V]);
    let ex = w.length > 0 && !P && (v || null != p),
        ef =
            !__OVERLAY__ &&
            !G &&
            !P &&
            D &&
            (0 === U.textValue.trim().length || U.textValue.trim() === ec) &&
            0 === eo.length &&
            !el &&
            !a.isGameInvitesChannel();
    function ej(e) {
        ((0, tA.UA)({
            guildId: a.guild_id,
            channelId: a.id,
            tagId: e,
            filterTagIds: Array.from(V),
            added: !V.has(e),
            location: { page: eZ.liQ.GUILD_CHANNEL, section: eZ.JJy.FORUM_CHANNEL_HEADER, object: eZ.ZSU.CHANNEL_TAG },
        }),
            Y.getState().toggleTagFilter(a.id, e));
    }
    s.useLayoutEffect(() => {
        if (!(ex || ef)) return B(0);
        null != eh.current && B(eh.current.clientHeight);
    }, [B, ex, ef, eh]);
    let ev = (0, m.Ay)({
            id: `${a.id}-tags-navigator`,
            isEnabled: !0,
            wrap: !0,
            scrollToStart: sD,
            scrollToEnd: sD,
            orientation: h.Gl.HORIZONTAL,
        }),
        { role: ep, onFocus: eA, ...eN } = (0, u.rm)("forum-channel-header"),
        ey = s.useRef(null),
        eE =
            ((t = s.useRef(!1)),
            (n = (0, x.bG)([O.Ay], () => O.Ay.keyboardModeEnabled)),
            (l = s.useCallback(
                (e) => {
                    t.current = e.shiftKey;
                },
                [t],
            )),
            s.useLayoutEffect(
                () => (
                    n ? window.addEventListener("keydown", l) : window.removeEventListener("keydown", l),
                    () => window.removeEventListener("keydown", l)
                ),
                [n, l],
            ),
            t),
        eI = s.useCallback(
            (e) => {
                (eA(), e.target !== es.current || eE.current || ey.current?.focus());
            },
            [eA, es, eE],
        ),
        eT = s.useMemo(() => (el ? (0, Z.Yj)(a.availableTags) : a.availableTags), [a.availableTags, el]),
        ek = (0, io.cq)(eT);
    return (0, i.jsx)(
        "div",
        {
            className: r()(nu.card, nu.headerRow, nu.columnsSpan),
            ref: es,
            onFocus: eI,
            ...eN,
            style: { ...b, position: W === g.C.GRID ? "absolute" : "static", height: "auto" },
            children: (0, i.jsxs)(tx.Ah, {
                children: [
                    null != a.guild_id
                        ? (0, i.jsx)($.A, {
                              className: r()(nu.newMemberBanner, { [nu.gridViewBanner]: W === g.C.GRID }),
                              guildId: a.guild_id,
                              channel: a,
                          })
                        : null,
                    (0, i.jsxs)("div", {
                        className: r()(nu.headerContainer, {
                            [nu.gameInvitesHeaderContainer]: a.isGameInvitesChannel(),
                        }),
                        children: [
                            a.isGameInvitesChannel() && (0, i.jsx)(sF, { channel: a }),
                            (0, i.jsxs)("div", {
                                className: nu.mainCardContainer,
                                children: [
                                    (0, i.jsx)("div", {
                                        className: r()(nu.mainCard, nu.header, {
                                            [nu.headerWithMatchingPosts]: ex || ef,
                                        }),
                                        children: (0, i.jsx)(ij, {
                                            parentChannel: a,
                                            onChange: er,
                                            isSearchLoading: v,
                                            numResults: p,
                                            canCreatePost: ei,
                                            inputRef: ey,
                                        }),
                                    }),
                                    (ex || ef) &&
                                        (0, i.jsxs)("div", {
                                            className: nu.matchingPostsRow,
                                            ref: eh,
                                            children: [
                                                ex &&
                                                    (0, i.jsxs)("div", {
                                                        className: nu.matchingPosts,
                                                        children: [
                                                            (0, i.jsx)(j.D, {
                                                                variant: "body-xs/normal",
                                                                color: "text-default",
                                                                children: v
                                                                    ? e0.intl.string(e0.t["/9i3qq"])
                                                                    : 0 === p
                                                                      ? e0.intl.string(e0.t.DbgHxi)
                                                                      : e0.intl.formatToPlainString(e0.t["tBz/8b"], {
                                                                            numPosts: p ?? "",
                                                                            query: w,
                                                                        }),
                                                            }),
                                                            !v &&
                                                                (0, i.jsx)(y.D, {
                                                                    onClick: function () {
                                                                        ((0, tA.hT)({
                                                                            guildId: a.guild_id,
                                                                            channelId: a.id,
                                                                        }),
                                                                            tj.A.clearForumSearch(a.id),
                                                                            K.getState().setName(""));
                                                                    },
                                                                    onMouseDown: (e) => e.preventDefault(),
                                                                    children: (0, i.jsx)(N.E, {
                                                                        variant: "body-xs/semibold",
                                                                        color: "text-brand",
                                                                        className: nu.clear,
                                                                        children: e0.intl.string(e0.t.VkKicb),
                                                                    }),
                                                                }),
                                                        ],
                                                    }),
                                                (0, i.jsx)("div", { className: nu.tagsSpacer }),
                                                ef
                                                    ? ei
                                                        ? (0, i.jsxs)("div", {
                                                              className: nu.startPostHelp,
                                                              children: [
                                                                  (0, i.jsx)(S.e, {
                                                                      shortcut: "SHIFT",
                                                                      className: nu.keyboardShortcut,
                                                                  }),
                                                                  (0, i.jsx)(N.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-subtle",
                                                                      children: "+",
                                                                  }),
                                                                  (0, i.jsx)(S.e, {
                                                                      shortcut: "ENTER",
                                                                      className: nu.keyboardShortcut,
                                                                  }),
                                                                  (0, i.jsx)(N.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-subtle",
                                                                      children: e0.intl.string(e0.t.ZvJ0yh),
                                                                  }),
                                                              ],
                                                          })
                                                        : (0, i.jsxs)("div", {
                                                              className: nu.startPostHelp,
                                                              children: [
                                                                  (0, i.jsx)(I.CircleErrorIcon, {
                                                                      size: "custom",
                                                                      color: "currentColor",
                                                                      height: 14,
                                                                      width: 14,
                                                                      className: nu.warnIcon,
                                                                  }),
                                                                  (0, i.jsx)(N.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-subtle",
                                                                      children: e0.intl.string(e0.t.iyzwnD),
                                                                  }),
                                                              ],
                                                          })
                                                    : null,
                                            ],
                                        }),
                                ],
                            }),
                            a.isGameInvitesChannel() && (0, i.jsx)(sO, { parentChannel: a, canCreatePost: ei }),
                        ],
                    }),
                    (0, i.jsx)(nZ, { channel: a, onChange: er }),
                    (0, i.jsxs)("div", {
                        className: nu.tagsContainer,
                        ref: ed,
                        children: [
                            (0, i.jsx)(sU, { channel: a }),
                            eT.length > 0
                                ? (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          (0, i.jsx)("div", { className: nu.divider }),
                                          E
                                              ? (0, i.jsx)("div", {
                                                    className: nu.tagList,
                                                    children: (0, i.jsx)(T.C, {
                                                        variant: "filter",
                                                        selectionMode: "multiple",
                                                        label: e0.intl.string(e0.t["P/y+sj"]),
                                                        items: ek,
                                                        selectedKeys: V,
                                                        onSelectionChange: (e) => {
                                                            if ("all" === e) return;
                                                            let t = eT.find((t) => e.has(t.id) !== V.has(t.id));
                                                            null != t && ej(t.id);
                                                        },
                                                        listRef: em,
                                                        size: "sm",
                                                    }),
                                                })
                                              : (0, i.jsx)("div", {
                                                    className: nu.tagList,
                                                    ref: em,
                                                    children: (0, i.jsx)(u.hD, {
                                                        navigator: ev,
                                                        children: (0, i.jsx)(u.PR, {
                                                            children: (e) => {
                                                                let { ref: t, ...n } = e;
                                                                return (0, i.jsx)("div", {
                                                                    className: nu.tagListInner,
                                                                    ref: t,
                                                                    ...n,
                                                                    children: eT.map((e) =>
                                                                        (0, i.jsx)(
                                                                            io.Ay,
                                                                            {
                                                                                tag: e,
                                                                                onClick: () => ej(e.id),
                                                                                selected: V.has(e.id),
                                                                            },
                                                                            e.id,
                                                                        ),
                                                                    ),
                                                                });
                                                            },
                                                        }),
                                                    }),
                                                }),
                                          (0, i.jsx)(k.Y, {
                                              targetElementRef: eg,
                                              renderPopout: (e) => {
                                                  let { closePopout: t, setPopoutRef: n } = e;
                                                  return (0, i.jsx)(sN, {
                                                      channel: a,
                                                      closePopout: t,
                                                      setPopoutRef: n,
                                                  });
                                              },
                                              position: "bottom",
                                              align: "right",
                                              children: (e, t) => {
                                                  let { isShown: n } = t;
                                                  return (0, i.jsxs)(f.$n, {
                                                      ...e,
                                                      "data-migration-pending": !0,
                                                      buttonRef: eg,
                                                      size: f.$n.Sizes.MIN,
                                                      color: f.$n.Colors.CUSTOM,
                                                      className: r()(nu.tagsButton, {
                                                          [nu.tagsButtonWithCount]: V.size > 0,
                                                      }),
                                                      innerClassName: nu.tagsButtonInner,
                                                      "aria-label":
                                                          V.size > 0
                                                              ? e0.intl.string(e0.t.IkpM1T)
                                                              : e0.intl.string(e0.t["9vKK/N"]),
                                                      children: [
                                                          V.size > 0
                                                              ? (0, i.jsx)("div", {
                                                                    className: nu.countContainer,
                                                                    children: (0, i.jsx)(N.E, {
                                                                        className: nu.countText,
                                                                        color: "none",
                                                                        variant: "body-xs/medium",
                                                                        children: V.size,
                                                                    }),
                                                                })
                                                              : e0.intl.string(e0.t.fZ8hzm),
                                                          n
                                                              ? (0, i.jsx)(M.ChevronSmallUpIcon, {
                                                                    size: "custom",
                                                                    color: "currentColor",
                                                                    width: 20,
                                                                })
                                                              : (0, i.jsx)(R.ChevronSmallDownIcon, {
                                                                    size: "custom",
                                                                    color: "currentColor",
                                                                    width: 20,
                                                                }),
                                                      ],
                                                  });
                                              },
                                          }),
                                          (0, i.jsxs)(f.$n, {
                                              "data-migration-pending": !0,
                                              size: f.$n.Sizes.MIN,
                                              color: f.$n.Colors.CUSTOM,
                                              className: r()(nu.tagsButton, nu.tagsButtonPlaceholder),
                                              innerClassName: nu.tagsButtonInner,
                                              "aria-label": e0.intl.string(e0.t.IkpM1T),
                                              children: [
                                                  V.size > 0
                                                      ? (0, i.jsx)("div", {
                                                            className: nu.countContainer,
                                                            children: (0, i.jsx)(N.E, {
                                                                className: nu.countText,
                                                                color: "none",
                                                                variant: "body-xs/medium",
                                                                children: V.size,
                                                            }),
                                                        })
                                                      : null,
                                                  (0, i.jsx)(M.ChevronSmallUpIcon, {
                                                      size: "custom",
                                                      color: "currentColor",
                                                      width: 24,
                                                  }),
                                              ],
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    C,
                ],
            }),
        },
        "create-form",
    );
}
function sF(e) {
    let { channel: t } = e,
        { application: n } = (0, z._k)(t.id),
        l = (0, W.A)({ applicationId: n?.id, source: V.GameProfileSources.GameInvitesChannel });
    if (null == n) return null;
    let s = (0, i.jsx)(U.A, { game: n, size: U.M.MEDIUM_LARGE, className: nu.gameIcon });
    return (0, i.jsx)(_.m, {
        text: n.name,
        asContainer: !0,
        children:
            null != l
                ? (0, i.jsx)(y.D, { onClick: l, "aria-label": n.name, className: nu.gameIconClickable, children: s })
                : s,
    });
}
function sU(e) {
    let { channel: t } = e,
        n = t.isMediaChannel(),
        l = t.isGameInvitesChannel(),
        a = (0, H.A)(),
        r = s.useRef(null);
    return (0, i.jsx)(k.Y, {
        targetElementRef: r,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(sp, { channel: t, closePopout: n });
        },
        position: "bottom",
        align: "left",
        children: (e, t) => {
            let { isShown: s } = t;
            return (0, i.jsxs)(f.$n, {
                ...e,
                "data-migration-pending": !0,
                buttonRef: r,
                size: f.$n.Sizes.MIN,
                color: f.$n.Colors.CUSTOM,
                className: nu.sortDropdown,
                innerClassName: nu.sortDropdownInner,
                "aria-label": n ? e0.intl.string(e0.t.JxU0wr) : e0.intl.string(e0.t.xyYt8A),
                children: [
                    (0, i.jsx)(w.ArrowsUpDownIcon, { size: "xs", color: "currentColor" }),
                    (0, i.jsx)(N.E, {
                        className: nu.sortDropdownText,
                        variant: "body-sm/medium",
                        color: "interactive-text-default",
                        children: (0, i.jsx)("span", {
                            className: nu.sortDropdownTextHighContrastForcedColor,
                            children: n || (l && !a) ? e0.intl.string(e0.t.JxU0wr) : e0.intl.string(e0.t.xyYt8A),
                        }),
                    }),
                    s
                        ? (0, i.jsx)(M.ChevronSmallUpIcon, { size: "custom", color: "currentColor", width: 20 })
                        : (0, i.jsx)(R.ChevronSmallDownIcon, { size: "custom", color: "currentColor", width: 20 }),
                ],
            });
        },
    });
}
