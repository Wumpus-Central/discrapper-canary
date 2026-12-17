n.d(s, { Ay: () => eM, hf: () => ej });
var t = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(284009),
    c = n.n(r),
    d = n(536637),
    o = n.n(d),
    u = n(462180),
    m = n(837381),
    h = n(855986),
    x = n(346055),
    g = n(707554),
    j = n(939249),
    v = n(834730),
    A = n(863610),
    f = n(866665),
    N = n(251843),
    y = n(654006),
    p = n(765671),
    b = n(478835),
    C = n(171576),
    M = n(47167),
    E = n(810181),
    S = n(607470),
    I = n(390248),
    k = n(338717),
    _ = n(807632),
    L = n(602137),
    w = n(778712),
    P = n(97808),
    T = n(435470),
    R = n(52933),
    G = n(795435),
    z = n(74096),
    F = n(994500),
    W = n(253913),
    B = n(146587),
    D = n(979723);
function O(e) {
    let { channel: s, firstMessage: n, isFirstMessageLoaded: l } = e,
        { user: a, author: i } = (0, T.kn)(s),
        r = i?.nick ?? a?.username ?? "",
        c = a?.getAvatarURL(s.guild_id, (0, w.FT)(w._3.SIZE_24)),
        d = (0, T.Mw)(s, L.T.CREATION_DATE, W.EG.POSTED_DURATION_AGO),
        { forumPostContainsTags: o } = (0, R.BA)({ channel: s, isNew: !1 });
    return (0, t.jsxs)("div", {
        className: D.Qs,
        children: [
            (0, t.jsxs)("div", {
                className: D.wx,
                children: [
                    (0, t.jsx)(P.eu, { src: c, size: w._3.SIZE_24, className: D.my, "aria-hidden": !0 }),
                    (0, t.jsx)(v.E, {
                        variant: "body-md/semibold",
                        color: "text-strong",
                        className: D.fh,
                        children: r,
                    }),
                    (0, t.jsx)(v.E, { variant: "body-xs/medium", color: "text-subtle", className: D.vE, children: d }),
                ],
            }),
            (0, t.jsxs)(x.M, {
                className: D.rf,
                children: [
                    l && null == n
                        ? (0, t.jsx)(v.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: B.intl.string(B.t.mE3KJN),
                          })
                        : null,
                    null != n ? (0, t.jsx)(U, { message: n }) : null,
                ],
            }),
            o
                ? (0, t.jsx)(R.Ay, {
                      channel: s,
                      isNew: !1,
                      className: D.GA,
                      tagsClassName: D.Tc,
                      overflowClassName: D.zh,
                  })
                : null,
        ],
    });
}
function U(e) {
    let { message: s } = e,
        { isBlocked: n, isIgnored: l } = (0, h.cf)([F.A], () => ({
            isBlocked: F.A.isBlockedForMessage(s),
            isIgnored: F.A.isIgnoredForMessage(s),
        })),
        { content: a } = (0, G.A)({ firstMessage: s, formatInline: !1, noStyleAndInteraction: !0 });
    return n || l
        ? (0, t.jsx)(v.E, {
              variant: "body-sm/medium",
              color: "text-muted",
              children: B.intl.string(n ? B.t.Lkp2fB : B.t.yWK7ZM),
          })
        : (0, t.jsx)(v.E, {
              variant: "body-md/normal",
              children: (0, t.jsx)(z.Ay, { message: s, content: a, className: D.BK, compact: !1 }),
          });
}
var $ = n(608253),
    K = n(959161),
    q = n(373570),
    V = n(294520),
    Z = n(863439),
    H = n(383055),
    Q = n(448368),
    Y = n(302031),
    J = n(253932),
    X = n(799704),
    ee = n(734057),
    es = n(576705),
    en = n(531685),
    et = n(5377),
    el = n(422844),
    ea = n(473503),
    ei = n(969043),
    er = n(710948),
    ec = n(151406),
    ed = n(218152),
    eo = n(76959),
    eu = n(534514),
    em = n(805251),
    eh = n(697530),
    ex = n(954403),
    eg = n(768953);
function ej(e) {
    let s = (0, M.Ay)(e),
        n = (0, h.bG)([eg.A], () => eg.A.getHasSearchResults(e.parent_id)),
        a = (0, h.bG)([eg.A], () => eg.A.getSearchQuery(e.parent_id)),
        i = l.useMemo(() => (0, eh.th)(n && null != a ? a : "", !0), [n, a]);
    return (0, t.jsx)(ex.G.Provider, { value: i, children: (0, t.jsx)(ex.z, { text: s ?? "" }) });
}
var ev = n(223139);
function eA(e) {
    let { isGameInvitesPost: s, ...n } = e;
    return s ? null : (0, t.jsx)(ef, { ...n });
}
function ef(e) {
    let { channel: s, isNew: n, hasUnreads: a, containerWidth: r } = e,
        c = ej(s),
        { postTitleRef: d, isNewBadgeOverflow: o } = (function (e, s) {
            let n = l.useRef(null),
                [t, a] = l.useState(!1),
                i = l.useCallback(() => {
                    e && null !== n.current && a(n.current?.offsetHeight > 60);
                }, [a, e, 24]);
            return (
                l.useLayoutEffect(() => {
                    i();
                }, [i, e, s]),
                { postTitleRef: n, isNewBadgeOverflow: t }
            );
        })(n, r);
    return (0, t.jsx)("div", {
        className: i()(ev.wx, { [ev.qN]: o }),
        children: (0, t.jsxs)("div", {
            className: ev.TK,
            children: [
                (0, t.jsx)(eu.D, {
                    variant: "heading-lg/semibold",
                    color: a ? "text-strong" : "text-muted",
                    lineClamp: 2,
                    className: ev.o$,
                    children: (0, t.jsxs)("span", {
                        ref: d,
                        children: [
                            c,
                            n &&
                                (0, t.jsx)("span", {
                                    className: ev.pr,
                                    children: (0, t.jsx)("span", {
                                        className: ev.Ad,
                                        children: (0, t.jsx)(em.E, { type: "new", variant: "primary" }),
                                    }),
                                }),
                        ],
                    }),
                }),
                n &&
                    o &&
                    (0, t.jsx)("div", {
                        className: ev.gi,
                        children: (0, t.jsx)(em.E, { type: "new", variant: "primary" }),
                    }),
            ],
        }),
    });
}
var eN = n(313880),
    ey = n(504261),
    ep = n(505234),
    eb = n(652215);
n(838541);
var eC = n(165648);
let eM = l.memo(function (e) {
    let {
            threadId: s,
            goToThread: n,
            observePostVisibilityAnalytics: a,
            overrideMedia: r,
            className: d,
            containerWidth: o,
        } = e,
        {
            channel: v,
            isOpen: A,
            messageCount: f,
            firstMessage: N,
            isFirstMessageLoaded: y,
            content: b,
            media: C,
        } = (function (e) {
            let { threadId: s, overrideMedia: n } = e,
                t = (0, h.bG)([ee.A], () => ee.A.getChannel(s));
            c()(null != t, "the thread should not be null here, a store must have missed an update");
            let l = (0, h.bG)([X.Ay], () => X.Ay.getCurrentSidebarChannelId(t.parent_id) === t.id),
                { firstMessage: a, loaded: i } = (0, ea.OA)(t),
                { content: r, firstMedia: d } = (0, G.A)({ firstMessage: a }),
                { messageCountText: o } = (0, T.k6)(t);
            return {
                channel: t,
                isOpen: l,
                messageCount: o,
                firstMessage: a,
                isFirstMessageLoaded: i,
                content: r,
                media: n ?? d,
            };
        })({ threadId: s, overrideMedia: r }),
        E = (0, M.Ay)(v),
        S = (0, _.YG)(v),
        I = S && !N?.blocked && N?.activity != null,
        { ref: k, height: L } = (0, p.Ay)(),
        w = (0, ed.kU)((e) => e.setCardHeight, u.x);
    (l.useEffect(() => {
        null != L && w(s, L);
    }, [L, w, s]),
        l.useEffect(() => {
            a?.(k.current, s);
        }, [k, a, s]));
    let P = l.useRef(null),
        { handleLeftClick: R, handleRightClick: z } = (0, ep.A)({ facepileRef: P, goToThread: n, channel: v }),
        { role: F, onFocus: W, ...D } = (0, m.rm)(s),
        { isFocused: U, handleFocus: q, handleBlur: V } = (0, ey.A)(W),
        Z = (0, t.jsxs)(t.Fragment, {
            children: [
                (0, t.jsxs)("div", {
                    className: ev.kb,
                    children: [
                        S
                            ? (0, t.jsx)(x.M, {
                                  children: (0, t.jsx)(O, { channel: v, firstMessage: N, isFirstMessageLoaded: y }),
                              })
                            : (0, t.jsx)(g.F, {
                                  children: (0, t.jsx)(eE, {
                                      channel: v,
                                      firstMessage: N,
                                      content: b,
                                      hasMediaAttachment: null != C,
                                      isGameInvitesPost: S,
                                      containerWidth: o,
                                  }),
                              }),
                        S
                            ? null
                            : (0, t.jsx)(x.M, {
                                  enabled: !U,
                                  children: (0, t.jsx)(eI, {
                                      channel: v,
                                      firstMessage: N,
                                      facepileRef: P,
                                      isGameInvitesPost: S,
                                  }),
                              }),
                    ],
                }),
                I
                    ? (0, t.jsx)("div", {
                          className: ev.qi,
                          children: (0, t.jsx)($.A, { channel: v, firstMessage: N, responsive: !0 }),
                      })
                    : N?.blocked || null == C
                      ? null
                      : (0, t.jsx)(eP, { channel: v, firstMedia: C }),
            ],
        });
    return (0, t.jsxs)("div", {
        ref: k,
        "data-item-id": s,
        onClick: R,
        onContextMenu: z,
        className: i()(ev.kL, d, { [ev.nT]: A, [ev.wr]: S }),
        children: [
            (0, t.jsx)(j.D, {
                onClick: R,
                focusProps: { ringTarget: k },
                onContextMenu: z,
                "aria-label": B.intl.formatToPlainString(B.t.pgYN6c, { title: E ?? "", count: f }),
                className: ev.Kv,
                onFocus: q,
                onBlur: V,
                ...D,
            }),
            S
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", { className: ev.jC, children: Z }),
                          (0, t.jsx)(x.M, {
                              enabled: !U,
                              className: ev.JI,
                              children: (0, t.jsx)(ec.Z, {
                                  channel: v,
                                  firstMessage: N,
                                  facepileRef: P,
                                  leftAccessory: (0, t.jsx)(K.A, { channel: v }),
                                  sizeToContent: !0,
                              }),
                          }),
                      ],
                  })
                : Z,
        ],
    });
});
function eE(e) {
    let { channel: s, firstMessage: n, content: l, hasMediaAttachment: a, isGameInvitesPost: i, containerWidth: r } = e,
        { isNew: c, hasUnreads: d } = (0, T.X5)(s);
    return (0, t.jsxs)("div", {
        className: ev.rf,
        children: [
            (0, t.jsx)(R.Ay, { channel: s, isNew: !i && void 0 }),
            (0, t.jsx)(eA, { channel: s, isNew: c, hasUnreads: d, isGameInvitesPost: i, containerWidth: r }),
            (0, t.jsx)("div", {
                className: ev.iU,
                children: (0, t.jsx)(eS, {
                    channel: s,
                    message: n,
                    content: l,
                    hasMediaAttachment: a,
                    hasUnreads: d,
                    isGameInvitesPost: i,
                }),
            }),
        ],
    });
}
let eS = l.memo(function (e) {
    let { message: s, channel: n, content: l, hasMediaAttachment: a, hasUnreads: r, isGameInvitesPost: c } = e,
        { isBlocked: d, isIgnored: o } = (0, h.cf)([F.A], () => ({
            isBlocked: null != s && F.A.isBlockedForMessage(s),
            isIgnored: null != s && F.A.isIgnoredForMessage(s),
        })),
        u = (0, h.bG)([ei.A], () => ei.A.isLoading(n.id)),
        m = (0, h.bG)([es.A], () => es.A.can(eb.xBc.MANAGE_MESSAGES, n)),
        g = J.gs.useSetting(),
        j = null;
    if (d)
        j = (0, t.jsx)(v.E, {
            className: ev.Wv,
            variant: "body-sm/medium",
            color: "text-muted",
            children: B.intl.string(B.t.Lkp2fB),
        });
    else if (o)
        j = (0, t.jsx)(v.E, {
            className: ev.Wv,
            variant: "body-sm/medium",
            color: "text-muted",
            children: B.intl.string(B.t.yWK7ZM),
        });
    else {
        let { contentPlaceholder: e, renderedContent: n } =
            null == s
                ? { contentPlaceholder: null, renderedContent: null }
                : (0, Q.o)(s, l, d, o, i()(ev.BK, eC.tZ, eC.__invalid_smallFontSize), {
                      leadingIconClass: ev.aG,
                      trailingIconClass: ev.sl,
                      iconSize: 20,
                  });
        j =
            null != n
                ? (0, t.jsx)(v.E, {
                      variant: "body-sm/semibold",
                      color: r ? "text-default" : "text-muted",
                      children: n,
                  })
                : a
                  ? null
                  : (0, t.jsx)(v.E, {
                        tag: "span",
                        variant: "body-sm/medium",
                        color: r ? "text-default" : "text-muted",
                        className: ev.BK,
                        children: null == s ? (u ? null : B.intl.string(B.t.mE3KJN)) : e,
                    });
    }
    let A = (0, Z.A)(g, m);
    return (0, t.jsxs)(Y.Bs.Provider, {
        value: A,
        children: [
            !d && (0, t.jsx)(eN.A, { channel: n, message: s, renderColon: null != j && !c, hasUnreads: r }),
            (0, t.jsx)(x.M, { className: ev.JY, children: j }),
        ],
    });
});
function eI(e) {
    let { channel: s, facepileRef: n, firstMessage: l, isGameInvitesPost: a } = e,
        i = (0, E.m)(s.id),
        r = l?.reactions != null && l.reactions.length > 0;
    return (0, t.jsxs)("div", {
        className: ev.qr,
        children: [
            r || null == l ? null : (0, t.jsx)(eo.NA, { firstMessage: l, channel: s }),
            null == l ? null : (0, t.jsx)(eo.cn, { firstMessage: l, channel: s }),
            (0, t.jsx)(eo.$k, { channel: s, iconSize: 14 }),
            a && (0, t.jsx)(K.A, { channel: s }),
            (0, t.jsx)("span", { className: ev.xE, children: "\u2022" }),
            i.length > 0
                ? (0, t.jsxs)("div", {
                      className: ev.IW,
                      children: [
                          (0, t.jsx)(eo.gL, { channel: s, userIds: i, facepileRef: n }),
                          (0, t.jsx)("div", {
                              className: ev.r$,
                              children: (0, t.jsx)(A.n, { themed: !0, dotRadius: 2 }),
                          }),
                          (0, t.jsx)(y.Ay, { channel: s, className: ev.mD, renderDots: !1, renderSlowmode: !1 }),
                      ],
                  })
                : (0, t.jsx)(ek, { channel: s }),
        ],
    });
}
function ek(e) {
    let { channel: s } = e,
        { sortOrder: n } = (0, el.R)(s.parent_id),
        l = (0, T.Mw)(s, n),
        a = s.threadMetadata?.createTimestamp,
        i = null == a ? null : B.intl.formatToPlainString(B.t["13euCd"], { timestamp: (0, et.i$)(o()(a), "LLLL") });
    return (0, t.jsx)(f.m, {
        text: i,
        children: (0, t.jsx)(v.E, {
            className: ev.__invalid_activityText,
            variant: "body-sm/normal",
            color: "text-default",
            children: l,
        }),
    });
}
function e_(e) {
    return e.startsWith("data:") || e.startsWith("blob:");
}
function eL(e) {
    let { src: s, size: n, alt: l, className: a } = e;
    return (0, t.jsx)(S.A, {
        src: s,
        alt: l ?? B.intl.string(B.t.FlNoSV),
        width: n.width,
        height: n.height,
        className: a,
        preload: "metadata",
    });
}
function ew(e) {
    let { firstMedia: s, shouldObscure: n, obscureReason: l, shouldShowAgeVerification: a } = e,
        r = (0, h.bG)([en.A], () => en.A.isFocused()),
        c = (0, q.yt)(s.src, s.srcIsAnimated),
        d = J.kt.useSetting(),
        o = (0, V.rx)(l),
        { src: u, width: m, height: x, alt: g } = s;
    return a
        ? (0, t.jsx)("div", {
              "aria-label": o ?? g ?? B.intl.string(B.t.hqwnc2),
              className: i()(ev.iT, ev.nh),
              style: { maxWidth: 72, maxHeight: 72, height: x, width: m },
          })
        : e_(u)
          ? (0, t.jsx)(N._, {
                src: u,
                width: m,
                height: x,
                minWidth: 72,
                minHeight: 72,
                alt: null != g && n ? o : g,
                className: ev.iT,
                imageClassName: i()(ev.LW, { [ev.cd]: n }),
                children: s.isVideo ? eL : void 0,
            })
          : (0, H.LL)({
                src: u,
                width: m,
                height: x,
                minWidth: 72,
                minHeight: 72,
                alt: null != g && n ? o : g,
                autoPlay: d,
                animated: c && !n && r,
                srcIsAnimated: s.srcIsAnimated,
                containerClassName: ev.iT,
                imageClassName: i()(ev.LW, { [ev.cd]: n }),
                analyticsSource: "ForumPostMediaPreview",
            });
}
function eP(e) {
    let { channel: s, firstMedia: n } = e,
        l = e_(n.src),
        a = (0, Z.z)(s),
        [i, r] = (0, V.eJ)({ media: l ? null : n, channel: s }),
        c = l ? n.spoiler && a : i,
        d = l && n.spoiler ? k.Oc.SPOILER : r,
        o = (0, I.qZ)(d);
    return (0, t.jsx)(x.M, {
        enabled: !0,
        children: (0, t.jsxs)("div", {
            className: ev.pV,
            onClick: function (e) {
                (e.stopPropagation(),
                    o &&
                        (e.preventDefault(),
                        e.nativeEvent.stopImmediatePropagation(),
                        b.A.showAgeVerificationGetStartedModal({ entryPoint: C.q1.FORUM_POST_MEDIA_PREVIEW })));
            },
            children: [
                (0, t.jsx)(ew, { firstMedia: n, shouldObscure: c, obscureReason: d, shouldShowAgeVerification: o }),
                c && (0, t.jsx)(er.A, { iconClassname: ev.yo, obscureReason: d }),
            ],
        }),
    });
}
