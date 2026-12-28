(t.r(s), t.d(s, { ConnectedSearchResults: () => sm, default: () => sp }));
var n = t(477900),
    r = t(582128),
    l = t(503698),
    a = t.n(l),
    i = t(855986),
    o = t(554146),
    c = t(516521),
    u = t(683071),
    d = t(263775),
    h = t(160963),
    g = t(911605),
    m = t(672499),
    p = t(534514),
    x = t(834730),
    f = t(866665),
    j = t(408278),
    A = t(900797),
    S = t(847374),
    k = t(844902),
    y = t(809291),
    I = t(435558),
    E = t.n(I),
    M = t(118751),
    b = t(342952),
    R = t(778712),
    C = t(570597),
    v = t(146587),
    L = t(993195);
function N(e) {
    let { citations: s, guildId: t } = e,
        l = r.useMemo(
            () =>
                (0, I.uniqBy)(
                    s.map((e) => e.message.author),
                    (e) => e.id,
                ),
            [s],
        );
    return 0 === l.length
        ? null
        : (0, n.jsxs)("div", {
              role: "img",
              "aria-label": (0, C.X)(l.map((e) => e.username)),
              className: L.tF,
              children: [
                  (0, n.jsx)(b.I, {
                      className: L.UX,
                      users: l,
                      maxUsers: 3,
                      size: R._3.SIZE_20,
                      guildId: t,
                      hideOverflowCount: !0,
                      "aria-hidden": !0,
                  }),
                  l.length > 3 &&
                      (0, n.jsxs)(x.E, {
                          variant: "body-md/semibold",
                          color: "text-default",
                          className: L.qs,
                          "aria-hidden": !0,
                          children: ["+", (0, M.tg)(l.length - 3, v.intl.currentLocale)],
                      }),
              ],
          });
}
var F = t(53788),
    _ = t(148795),
    w = t(143133),
    T = t(221355),
    D = t(743175),
    H = t(685874),
    W = t(664490);
function O(e) {
    let { smartSearchQuery: s } = e,
        t = (0, i.bG)([D.A], () => D.A.getResultFeedback(s.guildId, s.requestKey), [s.guildId, s.requestKey]),
        [l] = r.useState(null !== t),
        a = r.useRef(null);
    if (l) return null;
    function o(e) {
        (a.current?.focus(),
            (0, T.X)({ smartSearchQuery: s, hasPositiveFeedback: e, SearchSessionAnalyticsManager: k.A }));
    }
    let c = v.intl.string(H.default["x/H32X"]),
        u = v.intl.string(H.default.FoToeH);
    return (0, n.jsxs)("div", {
        className: L.mp,
        ref: a,
        tabIndex: -1,
        children: [
            (0, n.jsx)("div", {
                role: "status",
                children: (0, n.jsx)(x.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    children: v.intl.string(null === t ? H.default.uij9Dy : (0, w.dU)(v.t.kZbFIO, W.default.K18L8G)),
                }),
            }),
            null === t &&
                (0, n.jsxs)("div", {
                    className: L.BX,
                    children: [
                        (0, n.jsx)(f.m, {
                            text: c,
                            children: (0, n.jsx)(j.K, {
                                icon: F.ThumbsUpIcon,
                                size: "sm",
                                variant: "secondary",
                                "aria-label": c,
                                onClick: () => o(!0),
                            }),
                        }),
                        (0, n.jsx)(f.m, {
                            text: u,
                            children: (0, n.jsx)(j.K, {
                                icon: _.ThumbsDownIcon,
                                size: "sm",
                                variant: "secondary",
                                "aria-label": u,
                                onClick: () => o(!1),
                            }),
                        }),
                    ],
                }),
        ],
    });
}
var z = t(844222),
    Q = t(140735),
    P = t(336288),
    B = t(408634),
    q = t(114212);
t(163839);
let V = [
    { headerWidth: 144, cardHeight: 64 },
    { headerWidth: 176, cardHeight: 88 },
    { headerWidth: 120, cardHeight: 64 },
    { headerWidth: 160, cardHeight: 88 },
];
function G(e) {
    let { isCollapsed: s } = e,
        { reducedMotion: t } = r.useContext(z.C),
        l = r.useMemo(
            () =>
                [
                    H.default.ffCCEe,
                    ...E().shuffle([
                        H.default.Sb2fo2,
                        H.default.rXNe0Z,
                        H.default["22g6Ju"],
                        H.default.IogGZY,
                        H.default.UEnMJF,
                        H.default.kk7BVL,
                        H.default.UVa49v,
                    ]),
                ].map((e) => v.intl.string(e)),
            [],
        ),
        i = t.enabled ? 4800 : 2400;
    return (0, n.jsxs)("div", {
        role: "status",
        className: a()(L.qV, { [L.yZ]: s }),
        children: [
            (0, n.jsx)(Q.A, { children: v.intl.string(H.default.ffCCEe) }),
            (0, n.jsxs)("div", {
                className: L.uH,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)(P.i, { size: 12 }),
                    (0, n.jsx)(B.o, {
                        text: l,
                        variant: "body-sm/semibold",
                        color: "text-subtle",
                        delay: i - (t.enabled ? 450 : 1e3),
                        initialDelay: t.enabled ? 550 : 300,
                        duration: 1e3,
                        className: L.h5,
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: L.Ft,
                "aria-hidden": !0,
                children: V.map((e, s) => {
                    let { headerWidth: t, cardHeight: r } = e;
                    return (0, n.jsxs)(
                        "div",
                        {
                            className: L.HC,
                            children: [
                                (0, n.jsx)(q.F, { opacity: 0.06, width: t, height: 12, className: L.qf }),
                                (0, n.jsx)("div", { className: L.Yf, style: { height: r, opacity: 0.06 } }),
                            ],
                        },
                        s,
                    );
                }),
            }),
        ],
    });
}
var U = t(531685);
let K = Array.from({ length: 101 }, (e, s) => s / 100);
function Z(e) {
    return (
        e.intersectionRect.height >= e.boundingClientRect.height - 1 ||
        (null != e.rootBounds && e.rootBounds.height > 0 && e.intersectionRect.height / e.rootBounds.height >= 0.33)
    );
}
let Y = r.memo(function (e) {
    let {
            scrollerRoot: s,
            isVisible: t = !0,
            searchSubmissionId: l,
            query: o,
            result: c,
            isKeywordLoading: u,
            isKeywordSearchSettled: d,
            hasKeywordResults: g,
            renderCitations: m,
        } = e,
        [I, E] = r.useState(null),
        M = !d || g,
        b = !M || I === l,
        R = r.useId(),
        C = r.useId(),
        F = r.useRef(null),
        _ = (function (e) {
            let { query: s, result: t, hasKeywordResults: n, isShown: l, scrollerRoot: a } = e,
                o = (0, i.bG)([U.A], () => U.A.isFocused() && U.A.isVisible()),
                [c, u] = r.useState(null),
                d = r.useRef(null),
                g = r.useCallback(
                    (e) => {
                        e.target === c && ((d.current = { entry: e, root: a }), y.A.setIsRowViewable(Z(e), k.A));
                    },
                    [a, c],
                );
            return (
                r.useEffect(() => {
                    if (!l || null == c || null == a) return;
                    let e = !0,
                        s = new IntersectionObserver(
                            (s) => {
                                e && s.forEach(g);
                            },
                            { root: a, threshold: K },
                        );
                    return (
                        s.observe(c),
                        () => {
                            ((e = !1), s.disconnect());
                        }
                    );
                }, [l, c, a, g]),
                r.useEffect(() => {
                    l && y.A.setIsAppActive(o, k.A);
                }, [o, l]),
                r.useEffect(() => {
                    if (!l) return;
                    let e = d.current;
                    y.A.setIsRowViewable(null != e && e.root === a && e.entry.target === c && Z(e.entry), k.A);
                }, [l, c, a]),
                r.useEffect(() => {
                    if (l)
                        return (
                            y.A.setIsNavigationFocused(l, k.A),
                            y.A.setIsTabActive(l, k.A),
                            () => {
                                (y.A.setIsRowViewable(!1, k.A),
                                    y.A.setIsNavigationFocused(!1, k.A),
                                    y.A.setIsTabActive(!1, k.A),
                                    y.A.setAnswer(null, k.A));
                            }
                        );
                }, [l]),
                r.useEffect(() => {
                    l &&
                        y.A.setAnswer(
                            t.status === h.o.LOADED
                                ? {
                                      smartSearchQuery: s,
                                      answerText: t.answerText,
                                      presentedCitations: t.citations,
                                      hasKeywordResults: n,
                                  }
                                : null,
                            k.A,
                        );
                }, [l, s, t.status, t.answerText, t.citations, n]),
                u
            );
        })({ query: o, result: c, hasKeywordResults: g, isShown: t && !u, scrollerRoot: s });
    if (
        (r.useLayoutEffect(() => {
            b || F.current !== document.activeElement || F.current?.scrollIntoView({ block: "nearest" });
        }, [b]),
        !t || u)
    )
        return null;
    let w = c.status === h.o.LOADING && !M;
    return (0, n.jsx)("section", {
        ref: _,
        className: a()(L.om, { [L.$M]: !M }),
        "aria-label": v.intl.string(H.default.ydAwWi),
        children: (0, n.jsxs)("div", {
            className: a()(L.Gt, { [L.Td]: b && M && c.status === h.o.LOADED }),
            children: [
                c.status === h.o.LOADING
                    ? (0, n.jsx)(G, { isCollapsed: !b })
                    : (0, n.jsxs)("div", {
                          id: C,
                          className: a()(L.VH, { [L.yZ]: !b }),
                          children: [
                              (0, n.jsxs)("div", {
                                  className: L.wx,
                                  children: [
                                      (0, n.jsxs)("div", {
                                          className: L.qd,
                                          children: [
                                              (0, n.jsx)(p.D, {
                                                  id: R,
                                                  variant: "heading-sm/semibold",
                                                  color: "text-subtle",
                                                  lineClamp: 1,
                                                  children: v.intl.string(H.default.ydAwWi),
                                              }),
                                              (0, n.jsx)(x.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-subtle",
                                                  lineClamp: 1,
                                                  children: v.intl.string(H.default.QIdSmb),
                                              }),
                                          ],
                                      }),
                                      (0, n.jsx)(N, { citations: c.citations, guildId: o.guildId }),
                                  ],
                              }),
                              (0, n.jsx)(x.E, {
                                  variant: "body-md/normal",
                                  color: "text-default",
                                  className: L.z,
                                  children: c.answerText,
                              }),
                              (0, n.jsx)("div", { inert: !b, children: m?.(o, c) }),
                              (0, n.jsx)("div", { hidden: !b, children: (0, n.jsx)(O, { smartSearchQuery: o }) }),
                          ],
                      }),
                (!b || w) && (0, n.jsx)("div", { className: a()(L.aE, { [L.OQ]: w }), "aria-hidden": !0 }),
                M &&
                    c.status === h.o.LOADED &&
                    (0, n.jsx)("div", {
                        className: L.fT,
                        children: (0, n.jsx)("div", {
                            className: L.os,
                            children: (0, n.jsx)(f.m, {
                                text: v.intl.string(b ? H.default.FKLBbW : H.default.NuTbB9),
                                children: (0, n.jsx)(j.K, {
                                    buttonRef: F,
                                    icon: b ? A.ChevronSmallUpIcon : S.ChevronSmallDownIcon,
                                    variant: "secondary",
                                    size: "sm",
                                    "aria-label": v.intl.string(b ? H.default.FKLBbW : H.default.NuTbB9),
                                    onClick: () => {
                                        (E(b ? null : l),
                                            y.A.trackSmartSearchAnswerToggled(
                                                { smartSearchQuery: o, isCollapsed: b },
                                                k.A,
                                            ));
                                    },
                                    "aria-expanded": b,
                                    "aria-controls": C,
                                }),
                            }),
                        }),
                    }),
            ],
        }),
    });
});
t(321073);
var X = t(347347),
    $ = t(775602),
    J = t(58241),
    ee = t(461207),
    es = t(856896),
    et = t(120570),
    en = t(457699),
    er = t(146849),
    el = t(81437),
    ea = t(378570),
    ei = t(222),
    eo = t(697530),
    ec = t(354777),
    eu = t(383233),
    ed = t(994500),
    eh = t(517381),
    eg = t(822382),
    em = t(65600);
function ep(e, s, t, n) {
    let r = null != s ? (0, eo.wG)(s) : void 0,
        l = [];
    return (
        e.forEach((e) => {
            let s = new eu.Ay(e);
            ((s = (function (e, s) {
                let [t] = s,
                    n = t.getMessage(e.id, e.channel_id);
                return (null != n && (e = e.merge({ attachments: n.attachments, embeds: n.embeds })), e);
            })(s, n)),
                t ||
                    (s = s.set(
                        "customRenderedContent",
                        (0, ec.Ay)(s, { postProcessor: r, allowHeading: !0, allowList: !0, allowGameMentions: !0 }),
                    )),
                l.push(s));
        }),
        l
    );
}
let ex = [];
var ef = t(253932),
    ej = t(734057),
    eA = t(576705),
    eS = t(309010),
    ek = t(583231),
    ey = t(652215);
function eI(e) {
    let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [ej.A, eA.A, ed.A],
        [t, n, r] = s,
        l = t.getChannel(e.channelId);
    return (
        null != l &&
        n.can(ey.xBc.VIEW_CHANNEL, l) &&
        n.can(ey.xBc.READ_MESSAGE_HISTORY, l) &&
        !r.isBlockedForMessage(e.message) &&
        !r.isIgnoredForMessage(e.message)
    );
}
function eE(e) {
    let { query: s, result: t } = e,
        l = (0, er.I2)({ location: "useRenderedSearchResults" }).enabled,
        a = ef.rs.useSetting(),
        o = r.useId(),
        c = r.useRef([]),
        u = (0, i.bG)(
            [en.A],
            () =>
                ep(
                    t.citations.map((e) => e.message),
                    null,
                    l,
                    [en.A],
                ),
            [t.citations, l],
            i.My,
        ),
        d = r.useCallback(
            (e, n) => {
                let r = t.citations[n];
                null != r &&
                    (y.A.trackSmartSearchCitationOpened(
                        { smartSearchQuery: s, citation: r, index: n, numCitationsPresented: t.citations.length },
                        k.A,
                    ),
                    (async function (e) {
                        if (!eI(e)) return;
                        let s = async () => {
                            if ("conversation" === e.sourceType)
                                try {
                                    await (0, J.Al)({
                                        channelId: e.channelId,
                                        conversationId: (0, ek.E2)(e.sourceId),
                                        messageId: e.messageId,
                                    });
                                } catch {}
                            if (!eI(e)) return;
                            let s = ee.A.getConversation(et.A.getSelectedConversationId(e.channelId));
                            if (s?.messageIds.includes(e.messageId) === !0) {
                                (eS.Ay.getChannelId() !== e.channelId && (0, ea.ci)(e.channelId, s.startMessageId),
                                    (0, es.Rl)(e.messageId));
                                return;
                            }
                            (0, ea.ci)(e.channelId, e.messageId);
                        };
                        (0, el.A)(e.message, () => {
                            s();
                        }) && (await s());
                    })(r));
            },
            [s, t.citations],
        ),
        h = (0, X.Ay)({
            navId: o,
            itemCount: u.length,
            focusedIndex: 0,
            focusOnMount: !1,
            setFocus: (e) => {
                $.Ay.keyboardModeEnabled && document.getElementById(e)?.focus();
            },
            onSelect: (e) => c.current[e]?.jumpTo(),
        }),
        g = r.useMemo(() => {
            let e = [];
            return (
                u.forEach((s, t) => {
                    let n = ej.A.getChannel(s.channel_id);
                    if (null == n) return;
                    let r = e[e.length - 1];
                    ((null == r || r.channel.id !== n.id) &&
                        ((r = { channel: n, messages: [], startIndex: t }), e.push(r)),
                        r.messages.push(s));
                }),
                e
            );
        }, [u]),
        m = r.useCallback(() => {}, []);
    return (0, n.jsx)("div", {
        ...h.getContainerProps(),
        className: L.zH,
        children: g.map((e) =>
            (0, n.jsx)(
                ei.l,
                {
                    ...e,
                    resultRefs: c,
                    totalResults: u.length,
                    scrollTo: m,
                    renderEmbeds: a,
                    offset: 0,
                    jumpToMessage: d,
                    listNavigator: h,
                    resultIdPrefix: o,
                },
                `${e.channel.id}-${e.startIndex}`,
            ),
        ),
    });
}
var eM = t(765178),
    eb = t(939249),
    eR = t(7689),
    eC = t(753806),
    ev = t(721430),
    eL = t(768570);
function eN(e) {
    let {
        query: s,
        suggestions: t,
        suggestionSource: l,
        isEmptyScreen: i = !1,
        hasError: o = !1,
        isLoading: c = !1,
    } = e;
    return (
        r.useEffect(() => {
            0 !== t.length &&
                y.A.trackSuggestedSearchesShownDeduped(
                    { smartSearchQuery: s, suggestedSearches: t, suggestionSource: l },
                    k.A,
                );
        }, [s, t, l]),
        r.useEffect(() => {
            i && eM.O.announce(v.intl.string(o ? v.t.uvDZBZ : v.t.V6nAfF), "polite");
        }, [i, o]),
        (0, n.jsxs)("div", {
            className: a()(L.Gn, { [L.sM]: i, [L.h2]: !i }),
            children: [
                (0, n.jsx)(p.D, {
                    variant: "heading-sm/semibold",
                    color: "text-default",
                    children: v.intl.string(H.default.bzswFC),
                }),
                (0, n.jsxs)("div", {
                    className: L.aG,
                    children: [
                        c &&
                            Array.from({ length: 4 }, (e, s) =>
                                (0, n.jsxs)(
                                    "div",
                                    {
                                        className: L.bC,
                                        "aria-hidden": !0,
                                        children: [
                                            (0, n.jsx)(q.F, { opacity: 0.06, width: 16, height: 16, className: L.WX }),
                                            (0, n.jsx)(q.F, { opacity: 0.06, width: 240, height: 16, className: L.WX }),
                                        ],
                                    },
                                    s,
                                ),
                            ),
                        t.map((e, r) =>
                            (0, n.jsx)(
                                eb.D,
                                {
                                    className: a()(L.bC, ev.u),
                                    onClick: () => {
                                        let n;
                                        return (
                                            y.A.trackSuggestedSearchStarted(
                                                {
                                                    smartSearchQuery: s,
                                                    suggestedSearch: e,
                                                    suggestionSource: l,
                                                    index: r,
                                                    numSuggestedSearches: t.length,
                                                },
                                                k.A,
                                            ),
                                            (n = (0, eg._o)(s.searchQueryString)
                                                .flatMap((e, t, n) =>
                                                    e.type === ey.LWr.ANSWER_IN
                                                        ? [s.searchQueryString.slice(n[t - 1].start, e.end)]
                                                        : [],
                                                )
                                                .join(" ")),
                                            void (eC.A.dispatchSetSearchQuery({
                                                query: [n, e.suggestedSearchText].filter(Boolean).join(" "),
                                                replace: !0,
                                                performSearch: !0,
                                                searchQuerySource: eL.Q_.SEARCH_RESULTS_HINT,
                                            }),
                                            (0, g.A)(s, k.A, 4))
                                        );
                                    },
                                    children: (0, n.jsxs)("div", {
                                        className: L.IY,
                                        children: [
                                            (0, n.jsx)(eR.MagnifyingGlassIcon, {
                                                size: "sm",
                                                color: "currentColor",
                                                className: L.Av,
                                            }),
                                            (0, n.jsx)(ev.b, {
                                                variant: "body-md/medium",
                                                children: e.suggestedSearchText,
                                            }),
                                        ],
                                    }),
                                },
                                e.suggestionId,
                            ),
                        ),
                    ],
                }),
                i &&
                    (0, n.jsxs)("div", {
                        className: L.p$,
                        children: [
                            (0, n.jsx)("div", { className: o ? L.b1 : L.hd }),
                            (0, n.jsx)("div", {
                                className: L.p3,
                                children: o
                                    ? (0, n.jsx)(x.E, {
                                          variant: "body-md/medium",
                                          color: "text-default",
                                          children: v.intl.string(v.t.uvDZBZ),
                                      })
                                    : (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(x.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-default",
                                                  children: v.intl.string(H.default["HX/WYf"]),
                                              }),
                                              (0, n.jsx)(x.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-default",
                                                  children: v.intl.string(H.default["0ySxbu"]),
                                              }),
                                          ],
                                      }),
                            }),
                        ],
                    }),
            ],
        })
    );
}
var eF = t(705912),
    e_ = t(624018),
    ew = t(203982),
    eT = t(224467),
    eD = t(616252),
    eH = t(775427),
    eW = t(477654),
    eO = t(369013),
    ez = t(43105),
    eQ = t(43990),
    eP = t(783977),
    eB = t(289873),
    eq = t(28863),
    eV = t(954040),
    eG = t(165862),
    eU = t(477782),
    eK = t(625903),
    eZ = t(112173),
    eY = t(93055),
    eX = t(975571),
    e$ = t(121806),
    eJ = t(49999),
    e1 = t(120410);
function e2(e) {
    let s,
        {
            searchContext: t,
            searchMode: l,
            onSearchModeChange: c,
            totalResults: u,
            isIndexing: h,
            isSearching: g,
            documentsIndexed: m,
            selectedChannelId: p,
        } = e,
        x =
            ((s = (0, i.bG)([em.A], () => {
                let e = (0, eg.bS)(t);
                return em.A.getSearchResultsQueryString(e);
            })),
            r.useMemo(() => (0, eg._o)(s ?? ""), [s])),
        { totalFilters: f } = (0, e$.vj)(x, t),
        j = r.useMemo(() => {
            if (t.type === ey.I4_.DMS) {
                let e = (0, eg.Zf)(x),
                    s = e.channel_id?.length ?? 0;
                return s > 0 ? v.intl.format(v.t.A2dqWG, { filterCount: s }) : v.intl.string(v.t.tc619d);
            }
            return null;
        }, [t.type, x]),
        [A, S] = r.useState(null),
        k = r.useMemo(() => (g ? [] : [o.M.CROSS_DM_SEARCH_SETTING_EDUCATION_POPOVER]), [g]),
        [y, I] = (0, d.kn)(k),
        E = y === o.M.CROSS_DM_SEARCH_SETTING_EDUCATION_POPOVER,
        M = r.useCallback(
            (e) => {
                (null != e && E && I(eJ.i.USER_DISMISS), S(e));
            },
            [E, I, S],
        ),
        b = r.useCallback(
            (e) => {
                I("user:explicit" === e ? eJ.i.USER_DISMISS : eJ.i.AUTO_DISMISS);
            },
            [I],
        ),
        R = r.useCallback(() => {
            (M(null), eC.A.openSearchFiltersModal(t));
        }, [M, t]),
        C = r.useMemo(() => (f > 0 ? v.intl.format(v.t.uaR4sI, { filterCount: f }) : v.intl.string(v.t.UdhTtk)), [f]),
        L = !(0, eY.DZ)() && (t.type === ey.I4_.DMS || t.type === ey.I4_.CHANNEL);
    return (0, n.jsxs)("header", {
        className: a()(e1.wL, { [e1.g$]: null != j }),
        children: [
            (0, n.jsx)("div", {
                className: e1.TN,
                role: "status",
                children: (0, n.jsx)(e0, {
                    totalResults: u,
                    subtitle: j,
                    isIndexing: h,
                    isSearching: g,
                    documentsIndexed: m,
                }),
            }),
            (0, n.jsxs)("div", {
                className: e1.vd,
                children: [
                    (0, n.jsx)(eQ.$, {
                        variant: "secondary",
                        onClick: R,
                        text: C,
                        icon: eP.FiltersHorizontalIcon,
                        size: "sm",
                    }),
                    (0, n.jsx)(e4, {
                        searchMode: l,
                        onSearchModeChange: c,
                        isPopoutOpen: "sort" === A,
                        setOpenPopout: M,
                    }),
                    L &&
                        (0, n.jsx)(e9, {
                            searchContext: t,
                            selectedChannelId: p,
                            isPopoutOpen: "settings" === A,
                            setOpenPopout: M,
                            isPopoverVisible: E,
                            onPopoverRequestClose: b,
                        }),
                ],
            }),
        ],
    });
}
function e0(e) {
    let { totalResults: s, subtitle: t, isSearching: r, isIndexing: l, documentsIndexed: a } = e;
    return l
        ? (0, n.jsx)(e5, { documentsIndexed: a })
        : r
          ? (0, n.jsx)(e6, {})
          : (0, n.jsx)(e8, { totalResults: s, subtitle: t });
}
function e3() {
    return (0, n.jsx)("div", {
        className: e1.zp,
        children: (0, n.jsx)(eB.y, { type: eB.y.Type.SPINNING_CIRCLE, className: e1.u1, itemClassName: e1.pu }),
    });
}
function e5(e) {
    let { documentsIndexed: s } = e;
    return (0, n.jsx)(f.m, {
        asContainer: !0,
        text: v.intl.formatToPlainString(v.t["4Y3O+O"], { count: s ?? "" }),
        children: (0, n.jsxs)("div", {
            className: e1.q_,
            children: [
                (0, n.jsx)(x.E, {
                    variant: "body-md/medium",
                    color: "text-muted",
                    children: (0, n.jsx)(eq.Anchor, {
                        className: e1.Zd,
                        href: eX.A.getArticleURL(ey.MVz.SEARCH_INDEXING),
                        children: v.intl.string(v.t["G3EA+4"]),
                    }),
                }),
                (0, n.jsx)(e3, {}),
            ],
        }),
    });
}
function e6() {
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(x.E, { variant: "body-md/medium", color: "text-default", children: v.intl.string(v.t.uixzLf) }),
            (0, n.jsx)(e3, {}),
        ],
    });
}
function e8(e) {
    let { totalResults: s, subtitle: t } = e,
        r = (0, n.jsx)(x.E, {
            variant: "body-md/medium",
            color: "text-strong",
            children: v.intl.format(v.t.ZGVL3g, { count: s }),
        });
    return null != t
        ? (0, n.jsxs)("div", {
              className: e1.hy,
              children: [r, (0, n.jsx)(x.E, { variant: "body-xs/medium", color: "text-subtle", children: t })],
          })
        : r;
}
function e9(e) {
    let {
            searchContext: s,
            selectedChannelId: t,
            isPopoutOpen: l,
            setOpenPopout: a,
            onPopoverRequestClose: i,
            isPopoverVisible: o,
        } = e,
        c = r.useRef(null),
        u = ef.Hu.useSetting(),
        d = r.useCallback(
            (e) => {
                if (u !== e) {
                    if (
                        ((0, eO._k)({
                            searchContext: s,
                            prevIsCrossDMSettingEnabled: ef.Hu.getSetting(),
                            isCrossDMSettingEnabled: e,
                            location: eO.vy.SEARCH_HEADER,
                        }),
                        e)
                    ) {
                        let e = { type: ey.I4_.DMS };
                        eC.A.transitionStateToSearchContext(s, e, eC.A.cleanUpPrivateChannelSearchState);
                    } else {
                        let e = { type: ey.I4_.CHANNEL, channelId: t };
                        eC.A.transitionStateToSearchContext(s, e);
                    }
                    (a(null), ef.Hu.updateSetting(e));
                }
            },
            [u, a, s, t],
        ),
        [h, g] = r.useMemo(
            () => [
                u ? v.intl.string(v.t["8lklch"]) : v.intl.string(v.t.ji3jTF),
                u ? v.intl.string(v.t.RMQZCa) : v.intl.string(v.t["v/PagC"]),
            ],
            [u],
        ),
        m = r.useMemo(() => ({ align: "end" }), []);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(eV.Y, {
                targetElementRef: c,
                shouldShow: l,
                animation: eV.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                onRequestClose: () => a(null),
                renderPopout: (e) => {
                    let { closePopout: s } = e;
                    return (0, n.jsx)(eG.W, {
                        "data-menu-migrated-auto": !0,
                        navId: "search-settings-cog",
                        onClose: s,
                        "aria-label": v.intl.string(v.t.fb59v0),
                        onSelect: () => a(null),
                        children: (0, n.jsxs)(
                            eU.rX,
                            {
                                label: v.intl.string(v.t["/tMwrA"]),
                                children: [
                                    (0, n.jsx)(eU.iD, {
                                        id: "xdm-search-disabled",
                                        group: "xdm-search-items",
                                        label: v.intl.string(v.t.jRkYAh),
                                        checked: !u,
                                        action: () => d(!1),
                                    }),
                                    (0, n.jsx)(eU.iD, {
                                        id: "xdm-search-enabled",
                                        group: "xdm-search-items",
                                        label: v.intl.string(v.t["lWpJ/t"]),
                                        checked: u,
                                        action: () => d(!0),
                                    }),
                                ],
                            },
                            "xdm-search-items",
                        ),
                    });
                },
                children: (e) =>
                    (0, n.jsx)(j.K, {
                        ...e,
                        buttonRef: c,
                        variant: "secondary",
                        icon: eK.SettingsIcon,
                        onClick: () => {
                            a(l ? null : "settings");
                        },
                        "aria-label": v.intl.string(v.t["3D5yo/"]),
                        size: "sm",
                    }),
            }),
            (0, n.jsx)(ez.A, {
                targetElementRef: c,
                shouldShow: o,
                onRequestClose: i,
                title: h,
                body: g,
                caretConfig: m,
                badge: "new",
            }),
        ],
    });
}
function e4(e) {
    let { searchMode: s, onSearchModeChange: t, isPopoutOpen: l, setOpenPopout: a } = e,
        i = r.useRef(null),
        o = r.useMemo(
            () => [
                { label: v.intl.string(v.t.CbaapP), value: ey.BBH.NEWEST },
                { label: v.intl.string(v.t.OukXZj), value: ey.BBH.OLDEST },
                { label: v.intl.string(v.t.q8gB52), value: ey.BBH.MOST_RELEVANT },
            ],
            [],
        ),
        c = r.useCallback(
            (e) => {
                (a(null), t(e));
            },
            [a, t],
        );
    return (0, n.jsx)(eV.Y, {
        targetElementRef: i,
        shouldShow: l,
        animation: eV.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        onRequestClose: () => a(null),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(eG.W, {
                "data-menu-migrated-auto": !0,
                navId: "search-result-sort-menu",
                onClose: t,
                "aria-label": v.intl.string(v.t.utp2hS),
                onSelect: () => a(null),
                children: (0, n.jsx)(
                    eU.rX,
                    {
                        children: o.map((e) => {
                            let { label: t, value: r } = e;
                            return (0, n.jsx)(
                                eU.iD,
                                {
                                    group: "sort-by",
                                    id: `sort-by-option-${r}`,
                                    label: t,
                                    action: () => c(r),
                                    checked: s === r,
                                },
                                r,
                            );
                        }),
                    },
                    "sort-by",
                ),
            });
        },
        children: (e) =>
            (0, n.jsx)(eQ.$, {
                ...e,
                buttonRef: i,
                variant: "secondary",
                icon: eZ.ArrowsUpDownIcon,
                onClick: () => {
                    a(l ? null : "sort");
                },
                text: v.intl.string(v.t.XvNMNk),
                "aria-label": v.intl.string(v.t.XvNMNk),
                size: "sm",
            }),
    });
}
var e7 = t(481613),
    se = t.n(e7),
    ss = t(615300),
    st = t(346905);
function sn(e) {
    function s(e) {
        return e.interpolate({ inputRange: [0, 1], outputRange: ["0px", "1px"] });
    }
    return { transform: [{ translateX: s(e.x) }, { translateY: s(e.y) }] };
}
class sr extends r.Component {
    state = { x: new ss.A.Value(0), y: new ss.A.Value(0) };
    _isMounted = !1;
    componentDidMount() {
        ((this._isMounted = !0), this.startAnimations());
    }
    componentDidUpdate(e) {
        e.reducedMotion !== this.props.reducedMotion &&
            (this.props.reducedMotion ? (this.state.x.setValue(0), this.state.y.setValue(0)) : this.startAnimations());
    }
    componentWillUnmount() {
        this._isMounted = !1;
    }
    shouldLoop = () => this._isMounted && !this.props.reducedMotion && "Firefox" !== se().name;
    startAnimations() {
        if (!this.shouldLoop()) return;
        let { x: e, y: s } = this.state;
        (ss.A.animate(e, {
            loop: !0,
            toValueMin: -74,
            toValueMax: 95,
            overshootClamping: !0,
            friction: 5,
            tension: 1,
            shouldLoop: this.shouldLoop,
        }),
            ss.A.animate(s, {
                loop: !0,
                toValueMin: -59,
                toValueMax: 75,
                overshootClamping: !0,
                friction: 5,
                tension: 1,
                shouldLoop: this.shouldLoop,
            }));
    }
    render() {
        return (0, n.jsxs)("div", {
            className: st.dJ,
            children: [
                (0, n.jsx)("div", { className: st.LU }),
                (0, n.jsxs)("svg", {
                    className: st.GR,
                    width: "320",
                    height: "280",
                    children: [
                        (0, n.jsx)("defs", {
                            children: (0, n.jsx)("rect", {
                                id: "search-index-foreground-mask-a",
                                width: "80",
                                height: "80",
                                rx: "40",
                            }),
                        }),
                        (0, n.jsxs)("g", {
                            fill: "none",
                            fillRule: "evenodd",
                            children: [
                                (0, n.jsxs)("g", {
                                    transform: "translate(120 80)",
                                    children: [
                                        (0, n.jsx)("mask", {
                                            id: "search-index-foreground-mask-b",
                                            fill: "#fff",
                                            children: (0, n.jsx)(ss.A.use, {
                                                style: sn(this.state),
                                                className: st.dK,
                                                xlinkHref: "#search-index-foreground-mask-a",
                                            }),
                                        }),
                                        (0, n.jsxs)("g", {
                                            mask: "url(#search-index-foreground-mask-b)",
                                            children: [
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-7.1156 170.8361c0 10.68-8.658 19.338-19.339 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.681 0 19.339 8.658 19.339 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-7.1156 170.8361c0 10.68-8.658 19.338-19.339 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.681 0 19.339 8.658 19.339 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFD773",
                                                    d: "M-7.1156 170.8361c0 10.68-8.658 19.338-19.339 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.681 0 19.339 8.658 19.339 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-7.1156 170.8361c0 10.68-8.658 19.338-19.339 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.681 0 19.339 8.658 19.339 19.338z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-15.0267 170.8361c0 6.311-5.116 11.427-11.428 11.427-6.31 0-11.426-5.116-11.426-11.427s5.116-11.427 11.426-11.427c6.312 0 11.428 5.116 11.428 11.427z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M6.9479 154.135c0 10.68-8.658 19.338-19.338 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M6.9479 154.135c0 10.68-8.658 19.338-19.338 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFD773",
                                                    d: "M6.9479 154.135c0 10.68-8.658 19.338-19.338 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M6.9479 154.135c0 10.68-8.658 19.338-19.338 19.338-10.68 0-19.338-8.658-19.338-19.338 0-10.68 8.658-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-12.39 165.5622c-6.311 0-11.427-5.116-11.427-11.427s5.116-11.427 11.427-11.427 11.427 5.116 11.427 11.427c0 2.727-.955 5.231-2.55 7.196",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-4.4789 140.9499c0 10.68-8.658 19.338-19.338 19.338-10.681 0-19.338-8.658-19.338-19.338 0-10.68 8.657-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-4.4789 140.9499c0 10.68-8.658 19.338-19.338 19.338-10.681 0-19.338-8.658-19.338-19.338 0-10.68 8.657-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFD773",
                                                    d: "M-4.4789 140.9499c0 10.68-8.658 19.338-19.338 19.338-10.681 0-19.338-8.658-19.338-19.338 0-10.68 8.657-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-4.4789 140.9499c0 10.68-8.658 19.338-19.338 19.338-10.681 0-19.338-8.658-19.338-19.338 0-10.68 8.657-19.338 19.338-19.338 10.68 0 19.338 8.658 19.338 19.338z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-23.8168 129.5232c6.311 0 11.427 5.116 11.427 11.427s-5.116 11.427-11.427 11.427c-6.312 0-11.427-5.116-11.427-11.427",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M100.5348-15.3089c-10.639.941-20.026-6.919-20.968-17.558-.941-10.638 6.92-20.026 17.559-20.967 10.638-.942 20.025 6.919 20.967 17.558.941 10.638-6.919 20.026-17.558 20.967",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M100.5348-15.3089c-10.639.941-20.026-6.919-20.968-17.558-.941-10.638 6.92-20.026 17.559-20.967 10.638-.942 20.025 6.919 20.967 17.558.941 10.638-6.919 20.026-17.558 20.967",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFD773",
                                                    d: "M100.5348-15.3089c-10.639.941-20.026-6.919-20.968-17.558-.941-10.638 6.92-20.026 17.559-20.967 10.638-.942 20.025 6.919 20.967 17.558.941 10.638-6.919 20.026-17.558 20.967",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M100.5348-15.3089c-10.639.941-20.026-6.919-20.968-17.558-.941-10.638 6.92-20.026 17.559-20.967 10.638-.942 20.025 6.919 20.967 17.558.941 10.638-6.919 20.026-17.558 20.967z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M110.2125-35.5789c.556 6.286-4.089 11.833-10.375 12.39-6.287.556-11.834-4.089-12.391-10.375-.555-6.286 4.089-11.834 10.376-12.39",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#C2FFF9",
                                                    d: "M-76.4877 122.3928l14.704 5.777-8.133 24.358-25.269-4.57 1.997-15.671",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-76.4877 122.3928l14.704 5.777-8.133 24.358-25.269-4.57 1.997-15.671zm-18.6982 25.5654l33.402-19.788",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-93.1889 132.2868l23.272 20.241-6.571-30.135",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#C2FFF9",
                                                    d: "M151.5172-63.3406l4.276 12.99-20.723 8.042-10.921-19.362 11.546-7.33",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M151.5172-63.3406l4.276 12.99-20.723 8.042-10.921-19.362 11.546-7.33z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M135.6949-69.0003l-.625 26.692 16.447-21.032m-27.3679 1.6701l31.645 11.319",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#E4E9F8",
                                                    d: "M59.7897 13.2502l-102.171 25.055c-2.453.602-4.93-.899-5.531-3.352l-17.794-72.557c-.602-2.454.9-4.93 3.353-5.532l102.171-25.055c2.454-.601 4.931.899 5.533 3.353l17.793 72.556c.601 2.454-.9 4.93-3.354 5.532",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#7687B2",
                                                    d: "M45.3502-64.8382c-.602-2.453-3.078-3.954-5.532-3.353l-102.171 25.056c-2.454.601-3.954 3.078-3.353 5.531l3.489 14.228 111.056-27.234-3.489-14.228z",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M59.7897 13.2502l-102.171 25.055c-2.453.602-4.93-.899-5.531-3.352l-17.794-72.557c-.602-2.454.9-4.93 3.353-5.532l102.171-25.055c2.454-.601 4.931.899 5.533 3.353l17.793 72.556c.601 2.454-.9 4.93-3.354 5.532zM-62.2172-23.3763l111.057-27.234m-95.9164 3.7287l-8.367 21.844m30.0096-27.1517l-8.366 21.844m30.0096-27.1516l-8.366 21.844M17.8522-62.804L9.4862-40.96m30.0095-27.1516l-8.366 21.844",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FF7B78",
                                                    d: "M28.693-19.9388c3.986 16.254-5.959 32.661-22.213 36.647-16.254 3.986-32.661-5.959-36.646-22.213-3.987-16.253 5.959-32.661 22.213-36.646 16.252-3.986 32.661 5.959 36.646 22.212",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M28.693-19.9388c3.986 16.254-5.959 32.661-22.213 36.647-16.254 3.986-32.661-5.959-36.646-22.213-3.987-16.253 5.959-32.661 22.213-36.646 16.252-3.986 32.661 5.959 36.646 22.212z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-16.3051-26.1936l7.999 32.618 26.541-23.798",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-16.3051-26.1936l7.999 32.618 26.541-23.798z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M101.5895 23.7946l33.137 35.518-29.647-1.029c-2.585-.09-4.608-2.258-4.518-4.843l1.028-29.646z",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#E4E9F8",
                                                    d: "M134.7262 59.3127l-3.195 92.059c-.089 2.585-2.258 4.608-4.843 4.519l-93.619-3.249c-2.586-.09-4.609-2.258-4.519-4.844l4.223-121.705c.09-2.585 2.259-4.608 4.844-4.518l63.972 2.22",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M134.7262 59.3127l-3.195 92.059c-.089 2.585-2.258 4.608-4.843 4.519l-93.619-3.249c-2.586-.09-4.609-2.258-4.519-4.844l4.223-121.705c.09-2.585 2.259-4.608 4.844-4.518l63.972 2.22",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M101.5895 23.7946l33.137 35.518-29.647-1.029c-2.585-.09-4.608-2.258-4.518-4.843l1.028-29.646z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M104.15 6.4353l39.81 27.834-29.21 5.171c-2.547.451-4.978-1.248-5.429-3.796l-5.171-29.209z",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#E4E9F8",
                                                    d: "M143.9596 34.2692l16.058 90.704c.45 2.547-1.249 4.978-3.796 5.429l-92.242 16.329c-2.546.452-4.977-1.248-5.428-3.795l-21.229-119.914c-.451-2.547 1.248-4.978 3.796-5.428l63.031-11.159",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M143.9596 34.2692l16.058 90.704c.45 2.547-1.249 4.978-3.796 5.429l-92.242 16.329c-2.546.452-4.977-1.248-5.428-3.795l-21.229-119.914c-.451-2.547 1.248-4.978 3.796-5.428l63.031-11.159",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M104.15 6.4353l39.81 27.834-29.21 5.171c-2.547.451-4.978-1.248-5.429-3.796l-5.171-29.209z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#5871B7",
                                                    d: "M10.7613-26.0428h117.831c2.829 0 5.123 2.294 5.123 5.123v7.341c0 1.565.716 3.045 1.943 4.016l7 5.542c.659.522.646 1.525-.026 2.029l-6.867 5.151c-1.29.967-2.05 2.485-2.05 4.098v7.685c0 2.829-2.294 5.123-5.123 5.123H10.7613c-2.83 0-5.124-2.294-5.124-5.123v-35.862c0-2.829 2.294-5.123 5.124-5.123",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M10.7613-26.0428h117.831c2.829 0 5.123 2.294 5.123 5.123v7.341c0 1.565.716 3.045 1.943 4.016l7 5.542c.659.522.646 1.525-.026 2.029l-6.867 5.151c-1.29.967-2.05 2.485-2.05 4.098v7.685c0 2.829-2.294 5.123-5.123 5.123H10.7613c-2.83 0-5.124-2.294-5.124-5.123v-35.862c0-2.829 2.294-5.123 5.124-5.123zM64.1588 1.2805h-43.147m21.5738-8.1114h-21.574m91.3894 0H49.816m33.9815-8.1118h-62.786",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M166.0641 58.8137l-21.664 89.53c-.608 2.514-3.14 4.06-5.654 3.451l-91.048-22.031c-2.515-.608-4.06-3.14-3.451-5.654l28.64-118.362c.609-2.515 3.14-4.059 5.655-3.451l62.215 15.055",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#E4E9F8",
                                                    d: "M140.7574 17.3513l25.307 41.462-28.832-6.976c-2.515-.609-4.06-3.14-3.452-5.654l6.977-28.832z",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M166.0641 58.8137l-21.664 89.53c-.608 2.514-3.14 4.06-5.654 3.451l-91.048-22.031c-2.515-.608-4.06-3.14-3.451-5.654l28.64-118.362c.609-2.515 3.14-4.059 5.655-3.451l62.215 15.055",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M140.7574 17.3513l25.307 41.462-28.832-6.976c-2.515-.609-4.06-3.14-3.452-5.654l6.977-28.832z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#5865f2",
                                                    d: "M84.6422 57.6999h-117.832c-2.829 0-5.123-2.293-5.123-5.123v-7.34c0-1.566-.716-3.045-1.943-4.017l-7-5.542c-.659-.521-.646-1.525.027-2.029l6.867-5.151c1.29-.967 2.049-2.485 2.049-4.098v-7.685c0-2.829 2.294-5.123 5.123-5.123h117.832c2.829 0 5.123 2.294 5.123 5.123v35.862c0 2.83-2.294 5.123-5.123 5.123",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M84.6422 57.6999h-117.832c-2.829 0-5.123-2.293-5.123-5.123v-7.34c0-1.566-.716-3.045-1.943-4.017l-7-5.542c-.659-.521-.646-1.525.027-2.029l6.867-5.151c1.29-.967 2.049-2.485 2.049-4.098v-7.685c0-2.829 2.294-5.123 5.123-5.123h117.832c2.829 0 5.123 2.294 5.123 5.123v35.862c0 2.83-2.294 5.123-5.123 5.123zM-26.3637 22.2653h48.67M6.0826 30.3767h68.309m-100.7553 0h22.799m53.1942 8.1118h14.942m-24.3346 0h4.534m-71.1346 0h54.093m-54.093 8.1113h63.186",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#98AFED",
                                                    d: "M63.191 113.1003h-130.64c-2.829 0-5.123-2.293-5.123-5.123v-7.34c0-1.566-.716-3.046-1.943-4.017l-7-5.542c-.658-.521-.646-1.525.026-2.029l6.868-5.151c1.291-.967 2.049-2.485 2.049-4.098v-7.685c0-2.829 2.294-5.123 5.123-5.123h130.64c2.829 0 5.123 2.294 5.123 5.123v35.862c0 2.83-2.294 5.123-5.123 5.123",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M63.191 113.1003h-130.64c-2.829 0-5.123-2.293-5.123-5.123v-7.34c0-1.566-.716-3.046-1.943-4.017l-7-5.542c-.658-.521-.646-1.525.026-2.029l6.868-5.151c1.291-.967 2.049-2.485 2.049-4.098v-7.685c0-2.829 2.294-5.123 5.123-5.123h130.64c2.829 0 5.123 2.294 5.123 5.123v35.862c0 2.83-2.294 5.123-5.123 5.123zM-60.6225 77.6657h99.433m-23.4398 8.1114h7.949m-19.6892 0h-64.253m0 8.1118h47.398m-47.398 8.1113h116.122",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#E4E9F8",
                                                    d: "M37.8805 30.8191h-105.198c-2.527 0-4.574-2.048-4.574-4.574v-74.706c0-2.527 2.047-4.574 4.574-4.574h105.198c2.526 0 4.574 2.047 4.574 4.574v74.706c0 2.526-2.048 4.574-4.574 4.574",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#7687B2",
                                                    d: "M42.4547-33.7181v-14.743c0-2.527-2.048-4.574-4.574-4.574h-105.198c-2.527 0-4.575 2.047-4.575 4.574v14.743h114.347z",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M37.8805 30.8191h-105.198c-2.527 0-4.574-2.048-4.574-4.574v-74.706c0-2.527 2.047-4.574 4.574-4.574h105.198c2.526 0 4.574 2.047 4.574 4.574v74.706c0 2.526-2.048 4.574-4.574 4.574zM-71.892-33.8123H42.455m-94.0442-19.2231l-13.328 19.223m35.6121-19.223l-13.328 19.223m35.6132-19.223l-13.328 19.223m35.6122-19.223l-13.328 19.223m35.6121-19.223l-13.328 19.223",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FF7B78",
                                                    d: "M15.5836-8.8211c0 16.735-13.566 30.302-30.302 30.302-16.735 0-30.302-13.567-30.302-30.302s13.567-30.302 30.302-30.302c16.736 0 30.302 13.567 30.302 30.302",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M15.5836-8.8211c0 16.735-13.566 30.302-30.302 30.302-16.735 0-30.302-13.567-30.302-30.302s13.567-30.302 30.302-30.302c16.736 0 30.302 13.567 30.302 30.302z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                                (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M-26.6293-25.6136v33.584l31.445-16.792",
                                                }),
                                                (0, n.jsx)("path", {
                                                    stroke: "#1E2126",
                                                    strokeWidth: "2",
                                                    d: "M-26.6293-25.6136v33.584l31.445-16.792zM184.3375 8.3772v6.43m3.2149-3.2152h-6.43m-292.9079 79.082v6.43m3.2148-3.2151h-6.43M195.901-43.6692l-1.516 1.515m-6.0611 6.0621l-1.516 1.516m9.0931-.0004l-1.516-1.516m-6.0611-6.0616l-1.516-1.515M-88.642 168.9265l-1.516 1.516m-6.0621 6.0616l-1.516 1.515m9.0941.0001l-1.516-1.515m-6.0621-6.0621l-1.516-1.516M174.3463-8.8211c0 1.775-1.439 3.215-3.215 3.215-1.776 0-3.215-1.44-3.215-3.215s1.439-3.215 3.215-3.215c1.776 0 3.215 1.44 3.215 3.215z",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, n.jsxs)(ss.A.g, {
                                    className: st.KS,
                                    style: sn(this.state),
                                    children: [
                                        (0, n.jsx)("path", {
                                            fill: "#C9D2F0",
                                            d: "M89.8311 190.9259c-2.441-2.441-2.441-6.4 0-8.841l36.771-36.771 8.841 8.841-36.771 36.771c-2.441 2.441-6.4 2.441-8.841 0",
                                        }),
                                        (0, n.jsx)("path", {
                                            stroke: "#1E2126",
                                            strokeWidth: "2",
                                            d: "M89.8311 190.9259c-2.441-2.441-2.441-6.4 0-8.841l36.771-36.771 8.841 8.841-36.771 36.771c-2.441 2.441-6.4 2.441-8.841 0z",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                        }),
                                        (0, n.jsx)("path", {
                                            fill: "#9F7373",
                                            d: "M100.1458 189.4524l-8.841-8.841c-1.628-1.628-1.628-4.267 0-5.894l17.437-17.437c1.627-1.628 4.266-1.628 5.894 0l8.841 8.841c1.628 1.628 1.628 4.267 0 5.894l-17.437 17.437c-1.627 1.628-4.266 1.628-5.894 0",
                                        }),
                                        (0, n.jsx)("path", {
                                            stroke: "#1E2126",
                                            strokeWidth: "2",
                                            d: "M100.1458 189.4524l-8.841-8.841c-1.628-1.628-1.628-4.267 0-5.894l17.437-17.437c1.627-1.628 4.266-1.628 5.894 0l8.841 8.841c1.628 1.628 1.628 4.267 0 5.894l-17.437 17.437c-1.627 1.628-4.266 1.628-5.894 0z",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                        }),
                                        (0, n.jsx)("path", {
                                            fill: "#F3F9FF",
                                            d: "M132.1122 148.6448c-15.621-15.621-15.621-40.948 0-56.569 15.621-15.621 40.948-15.621 56.569 0 15.621 15.621 15.621 40.948 0 56.569-15.621 15.621-40.948 15.621-56.569 0m63.895-63.895c-19.667-19.667-51.554-19.667-71.221 0s-19.667 51.554 0 71.221 51.554 19.667 71.221 0 19.667-51.554 0-71.221",
                                        }),
                                        (0, n.jsx)("path", {
                                            stroke: "#1E2126",
                                            strokeWidth: "2",
                                            d: "M196.0069 155.9708c-19.667 19.667-51.554 19.667-71.221 0s-19.667-51.554 0-71.221 51.554-19.667 71.221 0 19.667 51.554 0 71.221z",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                        }),
                                        (0, n.jsx)("path", {
                                            stroke: "#1E2126",
                                            strokeWidth: "2",
                                            d: "M132.1122 148.6448c-15.621-15.621-15.621-40.948 0-56.569 15.621-15.621 40.948-15.621 56.569 0 15.621 15.621 15.621 40.948 0 56.569-15.621 15.621-40.948 15.621-56.569 0z",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                        }),
                                        (0, n.jsx)("path", { d: "M84 66h130v130H84z" }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }
}
function sl() {
    let e = (0, i.bG)([$.Ay], () => $.Ay.useReducedMotion);
    return (0, n.jsx)(sr, { reducedMotion: e });
}
var sa = t(876689),
    si = t(229374),
    so = t(36537);
class sc extends r.Component {
    componentDidMount() {
        this.autoAnalytics();
    }
    componentDidUpdate(e) {
        (this.props.searchRequestAnalyticsId !== e.searchRequestAnalyticsId ||
            this.props.searchOffset !== e.searchOffset) &&
            this.autoAnalytics(e.searchRequestAnalyticsId);
    }
    autoAnalytics = (() => {
        var e = this;
        return function () {
            let s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            if (null == e.props.searchRequestAnalyticsId || e.props.isSearching) return;
            let t = 0,
                n = 0,
                r = 0,
                l = 0;
            (e.props.messages.forEach((e) => {
                (null != e.content && "" !== e.content && (t++, /https?:\/\/[^\s]+/.test(e.content) && l++),
                    null != e.embeds && e.embeds.length > 0 && r++,
                    null != e.attachments && e.attachments.length > 0 && n++);
            }),
                0 === e.props.messages.length
                    ? (0, eO.oK)({
                          searchContext: e.props.searchContext,
                          contextualProperties: e.props.contextualProperties,
                          searchRequestAnalyticsId: e.props.searchRequestAnalyticsId,
                          searchQueryString: e.props.searchQueryString,
                          searchQuery: e.props.searchQuery,
                      })
                    : (0, eO.H9)({
                          searchContext: e.props.searchContext,
                          contextualProperties: e.props.contextualProperties,
                          searchRequestAnalyticsId: e.props.searchRequestAnalyticsId,
                          prevSearchRequestAnalyticsId: s !== e.props.searchRequestAnalyticsId ? s : null,
                          isError: e.props.searchHasError,
                          limit: e.props.searchLimit,
                          offset: e.props.searchOffset,
                          page: Math.floor(e.props.searchOffset / e.props.searchLimit) + 1,
                          totalResults: e.props.searchTotalResults,
                          pageResults: null != e.props.messages ? e.props.messages.length : null,
                          isIndexing: e.props.searchIsIndexing,
                          pageNumMessages: t,
                          pageNumLinks: l,
                          pageNumEmbeds: r,
                          pageNumAttachments: n,
                          searchQueryString: e.props.searchQueryString,
                          searchQuery: e.props.searchQuery,
                      }));
        };
    })();
    render() {
        return null;
    }
}
function su(e) {
    let { children: s } = e;
    return (0, n.jsx)("div", { className: so.Oq, children: (0, n.jsx)("div", { className: so.de, children: s }) });
}
function sd(e) {
    let {
            suppressEmptyState: s,
            smartEmptyState: t,
            messages: r,
            blockCount: l,
            ignoreCount: i,
            search: o,
            searchContext: c,
            renderEmbeds: u,
            onClick: d,
            onScrollTo: h,
            onBlockedResultsClick: g,
            searchRequestAnalyticsId: m,
            searchResultsQuery: p,
        } = e,
        { totalResults: x, isSearching: f, isIndexing: j, hasError: A } = o;
    if (A)
        return 0 === o.offset && s
            ? null
            : 0 === o.offset && null != t
              ? t
              : (0, n.jsxs)(su, {
                    children: [
                        (0, n.jsx)("div", { className: so.M6 }),
                        (0, n.jsx)("div", { className: a()(so.pZ, so.gJ), children: v.intl.string(v.t.uvDZBZ) }),
                    ],
                });
    if (j) {
        let e = (0, eg.Y7)(c);
        return (0, n.jsxs)(su, {
            children: [(0, n.jsx)(sl, {}), (0, n.jsx)("div", { className: (so.pZ, so.Jy), children: e })],
        });
    }
    if (f) return null;
    if (x > 0)
        return (0, n.jsx)(si.A, {
            search: o,
            messages: r,
            onClick: d,
            blockCount: l,
            ignoreCount: i,
            renderEmbeds: u,
            scrollTo: h,
            onBlockedResultsClick: g,
            searchRequestAnalyticsId: m,
            searchResultsQuery: p,
        });
    if (s) return null;
    if (null != t) return t;
    let { showNoResultsAlt: S } = o,
        k = S ? v.intl.string(v.t["VrK/2R"]) : v.intl.string(v.t.V6nAfF);
    return (0, n.jsxs)(su, {
        children: [
            (0, n.jsx)("div", { className: a()(so.$l, { [so.CC]: S }) }),
            (0, n.jsx)("div", { className: a()(so.pZ, so.wV, { [so.CC]: S }), children: k }),
        ],
    });
}
let sh = [],
    sg = r.memo(function (e) {
        let s,
            t,
            l,
            {
                smartSearchKeywordState: p,
                searchContext: x,
                search: f,
                renderEmbeds: j,
                searchRequestAnalyticsId: A,
                messages: S,
                blockCount: I,
                ignoreCount: E,
                onSearchModeChange: M,
                onPageChange: b,
                searchMode: R,
                onBlockedResultsClick: C,
                searchResultsQuery: L,
                searchResultsQueryId: N,
                searchResultsQueryString: F,
                selectedChannelId: _,
                className: w,
            } = e,
            T = p.isInitialFetchComplete && !p.isSearching && !p.isIndexing,
            H = p.totalResults > 0 && !(p.hasError && 0 === p.offset),
            [W, O] = r.useState(null),
            z = W?.submissionId;
        r.useLayoutEffect(() => {
            T && z !== p.searchSubmissionId && O({ submissionId: p.searchSubmissionId, hasKeywordResults: H });
        }, [T, z, p.searchSubmissionId, H]);
        let Q = z === p.searchSubmissionId ? W : null,
            P = T || null != Q,
            B = !P && !p.isIndexing,
            q = T && 0 === p.offset ? H : (Q?.hasKeywordResults ?? H),
            V = 0 === f.offset,
            {
                query: G,
                status: K,
                result: Z,
                citationsCount: X,
            } = ((s = r.useMemo(() => (null == F || "" === F.trim() ? null : (0, e_.W)(x, F)), [x, F])),
            (t = (0, eF.fu)(s?.guildId, "fetch_answer")),
            (l = (0, i.bG)(
                [D.A, ej.A, eA.A, ed.A],
                () => {
                    let e = t && null != s ? D.A.getAnswer(s.guildId, s.requestKey) : null;
                    if (null == e || null == s) return { status: h.o.NOT_QUALIFIED, result: null, citationsCount: 0 };
                    let n = (0, ek.Vw)(s.searchContext, s.searchQueryString, q, D.A),
                        r = e.citations.filter((e) => eI(e, [ej.A, eA.A, ed.A])).slice(0, n),
                        l = e.status === h.o.LOADED && 0 === r.length ? h.o.EMPTY : e.status;
                    return {
                        status: l,
                        result: { ...e, status: l, citations: r },
                        citationsCount: l === h.o.LOADED ? r.length : 0,
                    };
                },
                [t, s, q],
                i.My,
            )),
            { query: t ? s : null, ...l }),
            $ = (0, i.bG)([U.A], () => U.A.isFocused() && U.A.isVisible());
        (r.useLayoutEffect(() => {
            k.A.messageResults.setSurfaceActive(x, $);
        }, [x, $]),
            r.useLayoutEffect(() => () => k.A.messageResults.dispose(x), [x]));
        let J = !f.isSearching && !f.isIndexing && !f.hasError && S.length > 0;
        !(function (e) {
            let {
                    searchContext: s,
                    session: t,
                    renderedQueryId: n,
                    queryString: l,
                    isVisible: a,
                    hasValidResults: i,
                    hasKeywordResults: o,
                    smartSearchStatus: c,
                } = e,
                u = r.useSyncExternalStore(t.subscribe, () => (null == s ? null : t.getQueryId(s)));
            (r.useLayoutEffect(() => {
                if (null == s) return;
                let e = null == l ? [] : (0, eg._o)(l),
                    r = (0, eg.Zf)(e).channel_id ?? [];
                t.messageResults.setResults(s, {
                    isVisible: a && (null === n || n === u),
                    hasValidResults: i,
                    properties:
                        null == u
                            ? null
                            : {
                                  search_query_id: u,
                                  search_session_id: t.getSessionId(s),
                                  search_type: s.type,
                                  search_location: t.getLocation(s) ?? null,
                                  guild_id: (0, eg.mt)(s),
                                  channel_id: (0, eg._b)(s),
                                  filter_channel_ids: r,
                                  num_filter_channels: r.length,
                                  parent_suggested_search_id: y.A.getParentSuggestedSearchId((0, eg.Pp)(e)),
                                  smart_search_status: c,
                                  has_keyword_results: o,
                              },
                });
            }, [t, s, u, n, l, a, i, c, o]),
                r.useLayoutEffect(() => {
                    if (null != s) return () => t.messageResults.hide(s);
                }, [t, s]));
        })({
            searchContext: x,
            session: k.A,
            renderedQueryId: N,
            queryString: F,
            isVisible: null != N,
            hasValidResults: J || (V && !B && K === h.o.LOADED),
            hasKeywordResults: J,
            smartSearchStatus: null == G ? null : K,
        });
        let ee = K === h.o.LOADING || K === h.o.LOADED,
            es = K === h.o.EMPTY || K === h.o.ERROR,
            et = es ? G : null,
            { suggestedSearches: en, isLoadingSuggestedSearches: er } = (0, m.H)(et, {
                source: q ? "smart_search_row" : "error_screen",
                windowSize: 4,
            });
        r.useLayoutEffect(() => {
            null == et || p.isSearching || (0, g.E)(et, k.A);
        }, [et, p.isSearching]);
        let el = q || p.isIndexing,
            ea = 0 === en.length && er,
            ei =
                V && null != G && es && (en.length > 0 || (el && ea))
                    ? (0, n.jsx)(eN, {
                          query: G,
                          suggestions: en,
                          isLoading: 0 === en.length,
                          suggestionSource: q ? "smart_search_row" : "error_screen",
                          isEmptyScreen: !q && !p.isIndexing,
                          hasError: p.hasError,
                      })
                    : null,
            eo = r.useRef(null),
            [ec, eu] = r.useState(null),
            eh = r.useCallback((e) => {
                ((eo.current = e), eu(e?.getScrollerNode() ?? null));
            }, []),
            ep =
                ee && null != G && null != Z
                    ? (0, n.jsx)(
                          Y,
                          {
                              scrollerRoot: ec,
                              isVisible: V,
                              searchSubmissionId: p.searchSubmissionId,
                              query: G,
                              result: Z,
                              isKeywordLoading: B,
                              isKeywordSearchSettled: P,
                              hasKeywordResults: q,
                              renderCitations: (e, s) => (0, n.jsx)(eE, { query: e, result: s }),
                          },
                          G.requestKey,
                      )
                    : !B && (q || p.isIndexing)
                      ? ei
                      : null,
            ex = r.useCallback(() => {
                eC.A.cleanUpSearchState(x);
            }, [x]);
        r.useEffect(
            () => (
                ew._.subscribe(ey.jej.SEARCH_RESULTS_CLOSE, ex),
                () => {
                    ew._.unsubscribe(ey.jej.SEARCH_RESULTS_CLOSE, ex);
                }
            ),
            [ex],
        );
        let ef = r.useRef(f.showBlockedResults);
        r.useEffect(() => {
            if (ef.current !== f.showBlockedResults) {
                ef.current = f.showBlockedResults;
                let e = eo.current;
                null != e && e.scrollToBottom();
            }
        }, [f.showBlockedResults]);
        let eS = r.useCallback((e, s, t) => {
                let n = eo.current;
                if (null == n) return;
                let r = n.getScrollerState().scrollTop - e;
                n.scrollTo({ to: r, animate: s, callback: t });
            }, []),
            eM = null != F ? `${R}:${F}` : void 0,
            {
                paginationTotalCount: eb,
                paginationMaxVisiblePage: eR,
                isMaxVisiblePageWarningVisible: ev,
                renderPageWrapper: eL,
            } = (0, eW.o)({
                totalResults: f.totalResults,
                isSearching: f.isSearching,
                offset: f.offset,
                searchResultsPaginationKey: eM,
            }),
            eD = r.useCallback(
                (e) => {
                    e === R ||
                        f.isSearching ||
                        ((0, eO.L6)({ searchContext: x, searchRequestAnalyticsId: A, mode: e }), M(e));
                },
                [M, f.isSearching, x, R, A],
            ),
            eH = r.useCallback(
                (e, s) => {
                    let t = ej.A.getChannel(e.channel_id),
                        n = null != t ? t.getGuildId() : null,
                        r = (0, eg.bS)(x),
                        { offset: l, totalResults: a } = f;
                    (0, eO.i4)({
                        searchContext: x,
                        searchRequestAnalyticsId: A,
                        guildId: n,
                        channelId: e.channel_id,
                        messageId: e.id,
                        pageResults: null != S ? S.length : null,
                        totalResults: a,
                        limit: 25,
                        page: Math.floor(l / 25) + 1,
                        offset: l,
                        index: s,
                        searchQueryString: eC.A.getSearchInputText(x),
                        searchQuery: em.A.getSearchResultsQuery(r),
                    });
                },
                [f, x, A, S],
            ),
            ez = r.useCallback(
                (e) => {
                    ((0, eO.kq)({ searchContext: x, searchRequestAnalyticsId: A, newPageIndex: e }), b(e));
                },
                [b, x, A],
            ),
            eQ = (0, i.yK)([em.A], () => {
                if (0 !== f.offset) return sh;
                let e = S.length;
                if (e < 10) return sh;
                let s = 0;
                if (
                    (S.forEach((e) => {
                        (e.author.bot || null != e.webhookId) && s++;
                    }),
                    s / e < 0.75)
                )
                    return sh;
                let t = (0, eg.bS)(x),
                    n = em.A.getSearchResultsQueryString(t);
                return (0, eg._o)(n ?? "").some((e) => e.type === ey.LWr.FILTER_AUTHOR_TYPE)
                    ? sh
                    : [o.M.SEARCH_AUTHOR_TYPE_SEARCH_RESULTS_HINT];
            }),
            [eP, eB] = (0, d.kn)(eQ),
            eq = eP === o.M.SEARCH_AUTHOR_TYPE_SEARCH_RESULTS_HINT,
            eV = r.useCallback(() => {
                if (f.isSearching) return;
                let e = `${eT.Ay[ey.LWr.FILTER_AUTHOR_TYPE].key} ${v.intl.string(v.t.tPZo4p)} `;
                eC.A.appendToSearchInputText(x, e);
            }, [x, f.isSearching]);
        return (0, n.jsxs)("section", {
            className: a()(so.zt, w),
            "aria-label": v.intl.string(v.t["zkoeq/"]),
            children: [
                (0, n.jsx)(e2, {
                    searchContext: x,
                    searchMode: R,
                    onSearchModeChange: eD,
                    totalResults: f.totalResults + X,
                    isSearching: f.isSearching,
                    isIndexing: f.isHistoricalIndexing,
                    documentsIndexed: f.documentsIndexed,
                    selectedChannelId: _,
                }),
                (0, n.jsxs)(c.Ch, {
                    ref: eh,
                    className: so.XG,
                    children: [
                        ep,
                        ev &&
                            !f.isSearching &&
                            (0, n.jsx)("div", {
                                className: so.VC,
                                children: (0, n.jsx)(u.w, {
                                    type: "warning",
                                    message: v.intl.formatToPlainString(v.t["E+2azY"], { maxPages: eR }),
                                    role: "status",
                                }),
                            }),
                        eq &&
                            (0, n.jsx)("div", {
                                className: so.QR,
                                children: (0, n.jsx)(u.w, {
                                    type: "info",
                                    message: v.intl.format(v.t["gQeg/R"], { handleClick: eV }),
                                    role: "none",
                                }),
                            }),
                        (0, n.jsx)(sd, {
                            suppressEmptyState: V && !q && ee,
                            smartEmptyState: q || f.isSearching ? null : ei,
                            messages: S,
                            blockCount: I,
                            ignoreCount: E,
                            search: f,
                            searchContext: x,
                            renderEmbeds: j,
                            onClick: eH,
                            onScrollTo: eS,
                            onBlockedResultsClick: C,
                            searchRequestAnalyticsId: A,
                            searchResultsQuery: L,
                        }),
                    ],
                }),
                eb > 25 &&
                    (0, n.jsx)(sa.A, {
                        className: so.cu,
                        onPageChange: ez,
                        offset: f.offset,
                        totalCount: eb,
                        pageSize: 25,
                        renderPageWrapper: eL,
                    }),
            ],
        });
    });
function sm(e) {
    let { searchContext: s, selectedChannelId: t, className: l } = e,
        a = (0, eg.bS)(s),
        o = (0, i.cf)([eh.A, em.A], () => ({
            searchSubmissionId: em.A.getSearchSubmissionId(a),
            isInitialFetchComplete: eh.A.getIsInitialFetchComplete(a) ?? !1,
            isSearching: eh.A.getIsFetching(a) ?? !1,
            isIndexing: eh.A.getIsIndexing(a) ?? !1,
            isHistoricalIndexing: eh.A.getIsHistoricalIndexing(a) ?? !1,
            documentsIndexed: eh.A.getDocumentsIndexed(a),
            offset: em.A.getSearchResultsOffset(a) ?? 0,
            totalResults: eh.A.getTotalCount(a) ?? 0,
            hasError: null != eh.A.getError(a),
            showBlockedResults: em.A.shouldShowBlockedResults(a),
            showNoResultsAlt: em.A.shouldShowNoResultsAlt(a),
        })),
        c = (0, i.bG)([eh.A], () => eh.A.getAnalyticsId(a)),
        {
            renderedMessages: u,
            ignoreCount: d,
            blockCount: h,
        } = (function (e) {
            let { searchContext: s } = e,
                t = (0, er.I2)({ location: "useRenderedSearchResults" }).enabled,
                n = (0, i.bG)(
                    [em.A, eh.A, en.A],
                    () => {
                        let e = (0, eg.bS)(s),
                            n = em.A.getSearchResultsQuery(e),
                            r = eh.A.getMessages(e);
                        return null == n || null == r || 0 === r.length ? ex : ep(r, (0, eg.dX)(n) ?? "", t, [en.A]);
                    },
                    [s, t],
                    i.My,
                ),
                { blockCount: r, ignoreCount: l } = (0, i.cf)([ed.A], () => {
                    let e = 0,
                        s = 0;
                    return (
                        n.forEach((t) => {
                            let n = ed.A.isBlockedForMessage(t),
                                r = ed.A.isIgnoredForMessage(t);
                            n ? e++ : r && s++;
                        }),
                        { blockCount: e, ignoreCount: s }
                    );
                });
            return { renderedMessages: n, blockCount: r, ignoreCount: l };
        })({ searchContext: s }),
        g = (0, i.bG)([em.A], () => em.A.getSearchMode(a) ?? ey.BBH.NEWEST),
        m = r.useCallback(
            (e) => {
                if (o.isSearching) return;
                eD.A.updateSearchMode(s, e);
                let t = eC.A.getSearchInputText(s);
                null != t && eC.A.fetchMessages({ searchContext: s, searchQueryString: t, offset: 0 });
            },
            [o.isSearching, s],
        ),
        p = r.useCallback(
            (e) => {
                let t = eC.A.getSearchInputText(s);
                null != t && eC.A.fetchMessages({ searchContext: s, searchQueryString: t, offset: 25 * e });
            },
            [s],
        ),
        {
            searchResultsQuery: x,
            contextualProperties: f,
            searchResultsQueryString: j,
        } = (0, i.cf)(
            [em.A],
            () => ({
                searchResultsQuery: em.A.getSearchResultsQuery(a),
                contextualProperties: em.A.getSearchResultsContextualProperties(a),
                searchResultsQueryString: em.A.getSearchResultsQueryString(a),
            }),
            [a],
        ),
        A = r.useCallback((e) => eD.A.setShowBlockedResults(s, e), [s]),
        S = r.useDeferredValue(
            r.useMemo(
                () => ({
                    search: o,
                    renderedMessages: u,
                    searchAnalyticsId: c,
                    searchResultsQuery: x,
                    contextualProperties: f,
                    searchResultsQueryString: j,
                }),
                [o, u, c, x, f, j],
            ),
        );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(sg, {
                smartSearchKeywordState: o,
                searchContext: s,
                search: S.search,
                searchRequestAnalyticsId: S.searchAnalyticsId,
                messages: S.renderedMessages,
                ignoreCount: d,
                blockCount: h,
                renderEmbeds: ef.rs.useSetting(),
                onPageChange: p,
                onSearchModeChange: m,
                searchMode: g,
                onBlockedResultsClick: A,
                searchResultsQuery: S.searchResultsQuery,
                searchResultsQueryId: S.contextualProperties?.search_query_id ?? null,
                searchResultsQueryString: S.searchResultsQueryString,
                selectedChannelId: t,
                className: l,
            }),
            (0, n.jsx)(sc, {
                searchContext: s,
                contextualProperties: S.contextualProperties,
                searchQueryString: S.searchResultsQueryString,
                searchQuery: S.searchResultsQuery,
                searchRequestAnalyticsId: S.searchAnalyticsId,
                messages: S.renderedMessages,
                searchOffset: S.search.offset,
                searchLimit: 25,
                searchHasError: S.search.hasError,
                searchTotalResults: S.search.totalResults,
                searchIsIndexing: S.search.isHistoricalIndexing,
                isSearching: S.search.isSearching,
            }),
        ],
    });
}
function sp(e) {
    let { guildId: s, channelId: t, className: r } = e,
        l = (0, eH.J)({ guildId: s, channelId: t });
    return null == l ? null : (0, n.jsx)(sm, { searchContext: l, selectedChannelId: t, className: r });
}
