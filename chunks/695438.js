(s.r(t), s.d(t, { ConnectedSearchResults: () => tg, default: () => tm }));
var n = s(477900),
    r = s(582128),
    l = s(503698),
    i = s.n(l),
    a = s(855986),
    o = s(554146),
    c = s(516521),
    u = s(683071),
    d = s(263775),
    h = s(160963),
    g = s(911605),
    m = s(672499),
    p = s(534514),
    x = s(834730),
    f = s(866665),
    j = s(408278),
    A = s(900797),
    S = s(847374),
    k = s(844902),
    y = s(809291),
    I = s(435558),
    E = s.n(I),
    M = s(118751),
    b = s(342952),
    C = s(778712),
    v = s(146587),
    R = s(993195);
function L(e) {
    var t;
    let s,
        { citations: l, guildId: i } = e,
        a = r.useMemo(
            () =>
                (0, I.uniqBy)(
                    l.map((e) => e.message.author),
                    (e) => e.id,
                ),
            [l],
        );
    return 0 === a.length
        ? null
        : (0, n.jsxs)("div", {
              role: "img",
              "aria-label":
                  ((t = a.map((e) => e.username)),
                  0 === (s = void 0 ?? t.length)
                      ? ""
                      : 1 === s
                        ? v.intl.formatToPlainString(v.t["8s9z8P"], { first: t[0] })
                        : 2 === s
                          ? v.intl.formatToPlainString(v.t["i0K/dw"], { first: t[0], second: t[1] })
                          : 3 === s
                            ? v.intl.formatToPlainString(v.t["/KSOKY"], { first: t[0], second: t[1], third: t[2] })
                            : v.intl.formatToPlainString(v.t.xpU76u, {
                                  first: t[0],
                                  second: t[1],
                                  third: t[2],
                                  count: s - 3,
                              })),
              className: R.tF,
              children: [
                  (0, n.jsx)(b.I, {
                      className: R.UX,
                      users: a,
                      maxUsers: 3,
                      size: C._3.SIZE_20,
                      guildId: i,
                      hideOverflowCount: !0,
                      "aria-hidden": !0,
                  }),
                  a.length > 3 &&
                      (0, n.jsxs)(x.E, {
                          variant: "body-md/semibold",
                          color: "text-default",
                          className: R.qs,
                          "aria-hidden": !0,
                          children: ["+", (0, M.tg)(a.length - 3, v.intl.currentLocale)],
                      }),
              ],
          });
}
var N = s(53788),
    F = s(148795),
    _ = s(143133),
    w = s(221355),
    T = s(743175),
    D = s(685874),
    H = s(664490);
function W(e) {
    let { smartSearchQuery: t } = e,
        s = (0, a.bG)([T.A], () => T.A.getResultFeedback(t.guildId, t.requestKey), [t.guildId, t.requestKey]),
        [l] = r.useState(null !== s),
        i = r.useRef(null);
    if (l) return null;
    function o(e) {
        (i.current?.focus(),
            (0, w.X)({ smartSearchQuery: t, hasPositiveFeedback: e, SearchSessionAnalyticsManager: k.A }));
    }
    let c = v.intl.string(D.default["x/H32X"]),
        u = v.intl.string(D.default.FoToeH);
    return (0, n.jsxs)("div", {
        className: R.mp,
        ref: i,
        tabIndex: -1,
        children: [
            (0, n.jsx)("div", {
                role: "status",
                children: (0, n.jsx)(x.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    children: v.intl.string(null === s ? D.default.uij9Dy : (0, _.dU)(v.t.kZbFIO, H.default.K18L8G)),
                }),
            }),
            null === s &&
                (0, n.jsxs)("div", {
                    className: R.BX,
                    children: [
                        (0, n.jsx)(f.m, {
                            text: c,
                            children: (0, n.jsx)(j.K, {
                                icon: N.ThumbsUpIcon,
                                size: "sm",
                                variant: "secondary",
                                "aria-label": c,
                                onClick: () => o(!0),
                            }),
                        }),
                        (0, n.jsx)(f.m, {
                            text: u,
                            children: (0, n.jsx)(j.K, {
                                icon: F.ThumbsDownIcon,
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
var O = s(844222),
    z = s(140735),
    Q = s(336288),
    P = s(408634),
    B = s(114212);
s(163839);
let q = [
    { headerWidth: 144, cardHeight: 64 },
    { headerWidth: 176, cardHeight: 88 },
    { headerWidth: 120, cardHeight: 64 },
    { headerWidth: 160, cardHeight: 88 },
];
function G(e) {
    let { isCollapsed: t } = e,
        { reducedMotion: s } = r.useContext(O.C),
        l = r.useMemo(
            () =>
                [
                    D.default.ffCCEe,
                    ...E().shuffle([
                        D.default.Sb2fo2,
                        D.default.rXNe0Z,
                        D.default["22g6Ju"],
                        D.default.IogGZY,
                        D.default.UEnMJF,
                        D.default.kk7BVL,
                        D.default.UVa49v,
                    ]),
                ].map((e) => v.intl.string(e)),
            [],
        ),
        a = s.enabled ? 4800 : 2400;
    return (0, n.jsxs)("div", {
        role: "status",
        className: i()(R.qV, { [R.yZ]: t }),
        children: [
            (0, n.jsx)(z.A, { children: v.intl.string(D.default.ffCCEe) }),
            (0, n.jsxs)("div", {
                className: R.uH,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)(Q.i, { size: 12 }),
                    (0, n.jsx)(P.o, {
                        text: l,
                        variant: "body-sm/semibold",
                        color: "text-subtle",
                        delay: a - (s.enabled ? 450 : 1e3),
                        initialDelay: s.enabled ? 550 : 300,
                        duration: 1e3,
                        className: R.h5,
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: R.Ft,
                "aria-hidden": !0,
                children: q.map((e, t) => {
                    let { headerWidth: s, cardHeight: r } = e;
                    return (0, n.jsxs)(
                        "div",
                        {
                            className: R.HC,
                            children: [
                                (0, n.jsx)(B.F, { opacity: 0.06, width: s, height: 12, className: R.qf }),
                                (0, n.jsx)("div", { className: R.Yf, style: { height: r, opacity: 0.06 } }),
                            ],
                        },
                        t,
                    );
                }),
            }),
        ],
    });
}
var V = s(531685);
let U = Array.from({ length: 101 }, (e, t) => t / 100);
function K(e) {
    return (
        e.intersectionRect.height >= e.boundingClientRect.height - 1 ||
        (null != e.rootBounds && e.rootBounds.height > 0 && e.intersectionRect.height / e.rootBounds.height >= 0.33)
    );
}
let Z = r.memo(function (e) {
    let {
            scrollerRoot: t,
            isVisible: s = !0,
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
        C = r.useId(),
        N = r.useId(),
        F = r.useRef(null),
        _ = (function (e) {
            let { query: t, result: s, hasKeywordResults: n, isShown: l, scrollerRoot: i } = e,
                o = (0, a.bG)([V.A], () => V.A.isFocused() && V.A.isVisible()),
                [c, u] = r.useState(null),
                d = r.useRef(null),
                g = r.useCallback(
                    (e) => {
                        e.target === c && ((d.current = { entry: e, root: i }), y.A.setIsRowViewable(K(e), k.A));
                    },
                    [i, c],
                );
            return (
                r.useEffect(() => {
                    if (!l || null == c || null == i) return;
                    let e = !0,
                        t = new IntersectionObserver(
                            (t) => {
                                e && t.forEach(g);
                            },
                            { root: i, threshold: U },
                        );
                    return (
                        t.observe(c),
                        () => {
                            ((e = !1), t.disconnect());
                        }
                    );
                }, [l, c, i, g]),
                r.useEffect(() => {
                    l && y.A.setIsAppActive(o, k.A);
                }, [o, l]),
                r.useEffect(() => {
                    if (!l) return;
                    let e = d.current;
                    y.A.setIsRowViewable(null != e && e.root === i && e.entry.target === c && K(e.entry), k.A);
                }, [l, c, i]),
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
                            s.status === h.o.LOADED
                                ? {
                                      smartSearchQuery: t,
                                      answerText: s.answerText,
                                      presentedCitations: s.citations,
                                      hasKeywordResults: n,
                                  }
                                : null,
                            k.A,
                        );
                }, [l, t, s.status, s.answerText, s.citations, n]),
                u
            );
        })({ query: o, result: c, hasKeywordResults: g, isShown: s && !u, scrollerRoot: t });
    if (
        (r.useLayoutEffect(() => {
            b || F.current !== document.activeElement || F.current?.scrollIntoView({ block: "nearest" });
        }, [b]),
        !s || u)
    )
        return null;
    let w = c.status === h.o.LOADING && !M;
    return (0, n.jsx)("section", {
        ref: _,
        className: i()(R.om, { [R.$M]: !M }),
        "aria-label": v.intl.string(D.default.ydAwWi),
        children: (0, n.jsxs)("div", {
            className: i()(R.Gt, { [R.Td]: b && M && c.status === h.o.LOADED }),
            children: [
                c.status === h.o.LOADING
                    ? (0, n.jsx)(G, { isCollapsed: !b })
                    : (0, n.jsxs)("div", {
                          id: N,
                          className: i()(R.VH, { [R.yZ]: !b }),
                          children: [
                              (0, n.jsxs)("div", {
                                  className: R.wx,
                                  children: [
                                      (0, n.jsxs)("div", {
                                          className: R.qd,
                                          children: [
                                              (0, n.jsx)(p.D, {
                                                  id: C,
                                                  variant: "heading-sm/semibold",
                                                  color: "text-subtle",
                                                  lineClamp: 1,
                                                  children: v.intl.string(D.default.ydAwWi),
                                              }),
                                              (0, n.jsx)(x.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-subtle",
                                                  lineClamp: 1,
                                                  children: v.intl.string(D.default.QIdSmb),
                                              }),
                                          ],
                                      }),
                                      (0, n.jsx)(L, { citations: c.citations, guildId: o.guildId }),
                                  ],
                              }),
                              (0, n.jsx)(x.E, {
                                  variant: "body-md/normal",
                                  color: "text-default",
                                  className: R.z,
                                  children: c.answerText,
                              }),
                              (0, n.jsx)("div", { inert: !b, children: m?.(o, c) }),
                              (0, n.jsx)("div", { hidden: !b, children: (0, n.jsx)(W, { smartSearchQuery: o }) }),
                          ],
                      }),
                (!b || w) && (0, n.jsx)("div", { className: i()(R.aE, { [R.OQ]: w }), "aria-hidden": !0 }),
                M &&
                    c.status === h.o.LOADED &&
                    (0, n.jsx)("div", {
                        className: R.fT,
                        children: (0, n.jsx)("div", {
                            className: R.os,
                            children: (0, n.jsx)(f.m, {
                                text: v.intl.string(b ? D.default.FKLBbW : D.default.NuTbB9),
                                children: (0, n.jsx)(j.K, {
                                    buttonRef: F,
                                    icon: b ? A.ChevronSmallUpIcon : S.ChevronSmallDownIcon,
                                    variant: "secondary",
                                    size: "sm",
                                    "aria-label": v.intl.string(b ? D.default.FKLBbW : D.default.NuTbB9),
                                    onClick: () => {
                                        (E(b ? null : l),
                                            y.A.trackSmartSearchAnswerToggled(
                                                { smartSearchQuery: o, isCollapsed: b },
                                                k.A,
                                            ));
                                    },
                                    "aria-expanded": b,
                                    "aria-controls": N,
                                }),
                            }),
                        }),
                    }),
            ],
        }),
    });
});
s(321073);
var Y = s(347347),
    X = s(775602),
    $ = s(58241),
    J = s(461207),
    ee = s(856896),
    et = s(120570),
    es = s(457699),
    en = s(146849),
    er = s(81437),
    el = s(378570),
    ei = s(222),
    ea = s(697530),
    eo = s(354777),
    ec = s(383233),
    eu = s(994500),
    ed = s(517381),
    eh = s(822382),
    eg = s(65600);
function em(e, t, s, n) {
    let r = null != t ? (0, ea.wG)(t) : void 0,
        l = [];
    return (
        e.forEach((e) => {
            let t = new ec.Ay(e);
            ((t = (function (e, t) {
                let [s] = t,
                    n = s.getMessage(e.id, e.channel_id);
                return (null != n && (e = e.merge({ attachments: n.attachments, embeds: n.embeds })), e);
            })(t, n)),
                s ||
                    (t = t.set(
                        "customRenderedContent",
                        (0, eo.Ay)(t, { postProcessor: r, allowHeading: !0, allowList: !0, allowGameMentions: !0 }),
                    )),
                l.push(t));
        }),
        l
    );
}
let ep = [];
var ex = s(253932),
    ef = s(734057),
    ej = s(576705),
    eA = s(309010),
    eS = s(583231),
    ek = s(652215);
function ey(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [ef.A, ej.A, eu.A],
        [s, n, r] = t,
        l = s.getChannel(e.channelId);
    return (
        null != l &&
        n.can(ek.xBc.VIEW_CHANNEL, l) &&
        n.can(ek.xBc.READ_MESSAGE_HISTORY, l) &&
        !r.isBlockedForMessage(e.message) &&
        !r.isIgnoredForMessage(e.message)
    );
}
function eI(e) {
    let { query: t, result: s } = e,
        l = (0, en.I2)({ location: "useRenderedSearchResults" }).enabled,
        i = ex.rs.useSetting(),
        o = r.useId(),
        c = r.useRef([]),
        u = (0, a.bG)(
            [es.A],
            () =>
                em(
                    s.citations.map((e) => e.message),
                    null,
                    l,
                    [es.A],
                ),
            [s.citations, l],
            a.My,
        ),
        d = r.useCallback(
            (e, n) => {
                let r = s.citations[n];
                null != r &&
                    (y.A.trackSmartSearchCitationOpened(
                        { smartSearchQuery: t, citation: r, index: n, numCitationsPresented: s.citations.length },
                        k.A,
                    ),
                    (async function (e) {
                        if (!ey(e)) return;
                        let t = async () => {
                            if ("conversation" === e.sourceType)
                                try {
                                    await (0, $.Al)({
                                        channelId: e.channelId,
                                        conversationId: (0, eS.E2)(e.sourceId),
                                        messageId: e.messageId,
                                    });
                                } catch {}
                            if (!ey(e)) return;
                            let t = J.A.getConversation(et.A.getSelectedConversationId(e.channelId));
                            if (t?.messageIds.includes(e.messageId) === !0) {
                                (eA.Ay.getChannelId() !== e.channelId && (0, el.ci)(e.channelId, t.startMessageId),
                                    (0, ee.Rl)(e.messageId));
                                return;
                            }
                            (0, el.ci)(e.channelId, e.messageId);
                        };
                        (0, er.A)(e.message, () => {
                            t();
                        }) && (await t());
                    })(r));
            },
            [t, s.citations],
        ),
        h = (0, Y.Ay)({
            navId: o,
            itemCount: u.length,
            focusedIndex: 0,
            focusOnMount: !1,
            setFocus: (e) => {
                X.Ay.keyboardModeEnabled && document.getElementById(e)?.focus();
            },
            onSelect: (e) => c.current[e]?.jumpTo(),
        }),
        g = r.useMemo(() => {
            let e = [];
            return (
                u.forEach((t, s) => {
                    let n = ef.A.getChannel(t.channel_id);
                    if (null == n) return;
                    let r = e[e.length - 1];
                    ((null == r || r.channel.id !== n.id) &&
                        ((r = { channel: n, messages: [], startIndex: s }), e.push(r)),
                        r.messages.push(t));
                }),
                e
            );
        }, [u]),
        m = r.useCallback(() => {}, []);
    return (0, n.jsx)("div", {
        ...h.getContainerProps(),
        className: R.zH,
        children: g.map((e) =>
            (0, n.jsx)(
                ei.l,
                {
                    ...e,
                    resultRefs: c,
                    totalResults: u.length,
                    scrollTo: m,
                    renderEmbeds: i,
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
var eE = s(765178),
    eM = s(939249),
    eb = s(7689),
    eC = s(753806),
    ev = s(721430),
    eR = s(768570);
function eL(e) {
    let {
        query: t,
        suggestions: s,
        suggestionSource: l,
        isEmptyScreen: a = !1,
        hasError: o = !1,
        isLoading: c = !1,
    } = e;
    return (
        r.useEffect(() => {
            0 !== s.length &&
                y.A.trackSuggestedSearchesShownDeduped(
                    { smartSearchQuery: t, suggestedSearches: s, suggestionSource: l },
                    k.A,
                );
        }, [t, s, l]),
        r.useEffect(() => {
            a && eE.O.announce(v.intl.string(o ? v.t.uvDZBZ : v.t.V6nAfF), "polite");
        }, [a, o]),
        (0, n.jsxs)("div", {
            className: i()(R.Gn, { [R.sM]: a, [R.h2]: !a }),
            children: [
                (0, n.jsx)(p.D, {
                    variant: "heading-sm/semibold",
                    color: "text-default",
                    children: v.intl.string(D.default.bzswFC),
                }),
                (0, n.jsxs)("div", {
                    className: R.aG,
                    children: [
                        c &&
                            Array.from({ length: 4 }, (e, t) =>
                                (0, n.jsxs)(
                                    "div",
                                    {
                                        className: R.bC,
                                        "aria-hidden": !0,
                                        children: [
                                            (0, n.jsx)(B.F, { opacity: 0.06, width: 16, height: 16, className: R.WX }),
                                            (0, n.jsx)(B.F, { opacity: 0.06, width: 240, height: 16, className: R.WX }),
                                        ],
                                    },
                                    t,
                                ),
                            ),
                        s.map((e, r) =>
                            (0, n.jsx)(
                                eM.D,
                                {
                                    className: i()(R.bC, ev.u),
                                    onClick: () => {
                                        let n;
                                        return (
                                            y.A.trackSuggestedSearchStarted(
                                                {
                                                    smartSearchQuery: t,
                                                    suggestedSearch: e,
                                                    suggestionSource: l,
                                                    index: r,
                                                    numSuggestedSearches: s.length,
                                                },
                                                k.A,
                                            ),
                                            (n = (0, eh._o)(t.searchQueryString)
                                                .flatMap((e, s, n) =>
                                                    e.type === ek.LWr.ANSWER_IN
                                                        ? [t.searchQueryString.slice(n[s - 1].start, e.end)]
                                                        : [],
                                                )
                                                .join(" ")),
                                            void (eC.A.dispatchSetSearchQuery({
                                                query: [n, e.suggestedSearchText].filter(Boolean).join(" "),
                                                replace: !0,
                                                performSearch: !0,
                                                searchQuerySource: eR.Q_.SEARCH_RESULTS_HINT,
                                            }),
                                            (0, g.A)(t, k.A, 4))
                                        );
                                    },
                                    children: (0, n.jsxs)("div", {
                                        className: R.IY,
                                        children: [
                                            (0, n.jsx)(eb.MagnifyingGlassIcon, {
                                                size: "sm",
                                                color: "currentColor",
                                                className: R.Av,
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
                a &&
                    (0, n.jsxs)("div", {
                        className: R.p$,
                        children: [
                            (0, n.jsx)("div", { className: o ? R.b1 : R.hd }),
                            (0, n.jsx)("div", {
                                className: R.p3,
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
                                                  children: v.intl.string(D.default["HX/WYf"]),
                                              }),
                                              (0, n.jsx)(x.E, {
                                                  variant: "body-md/medium",
                                                  color: "text-default",
                                                  children: v.intl.string(D.default["0ySxbu"]),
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
var eN = s(705912),
    eF = s(624018),
    e_ = s(203982),
    ew = s(224467),
    eT = s(616252),
    eD = s(775427),
    eH = s(477654),
    eW = s(369013),
    eO = s(43105),
    ez = s(43990),
    eQ = s(783977),
    eP = s(289873),
    eB = s(28863),
    eq = s(265872),
    eG = s(165862),
    eV = s(477782),
    eU = s(625903),
    eK = s(112173),
    eZ = s(93055),
    eY = s(975571),
    eX = s(121806),
    e$ = s(49999),
    eJ = s(120410);
function e1(e) {
    let t,
        {
            searchContext: s,
            searchMode: l,
            onSearchModeChange: c,
            totalResults: u,
            isIndexing: h,
            isSearching: g,
            documentsIndexed: m,
            selectedChannelId: p,
        } = e,
        x =
            ((t = (0, a.bG)([eg.A], () => {
                let e = (0, eh.bS)(s);
                return eg.A.getSearchResultsQueryString(e);
            })),
            r.useMemo(() => (0, eh._o)(t ?? ""), [t])),
        { totalFilters: f } = (0, eX.vj)(x, s),
        j = r.useMemo(() => {
            if (s.type === ek.I4_.DMS) {
                let e = (0, eh.Zf)(x),
                    t = e.channel_id?.length ?? 0;
                return t > 0 ? v.intl.format(v.t.A2dqWG, { filterCount: t }) : v.intl.string(v.t.tc619d);
            }
            return null;
        }, [s.type, x]),
        [A, S] = r.useState(null),
        k = r.useMemo(() => (g ? [] : [o.M.CROSS_DM_SEARCH_SETTING_EDUCATION_POPOVER]), [g]),
        [y, I] = (0, d.kn)(k),
        E = y === o.M.CROSS_DM_SEARCH_SETTING_EDUCATION_POPOVER,
        M = r.useCallback(
            (e) => {
                (null != e && E && I(e$.i.USER_DISMISS), S(e));
            },
            [E, I, S],
        ),
        b = r.useCallback(
            (e) => {
                I("user:explicit" === e ? e$.i.USER_DISMISS : e$.i.AUTO_DISMISS);
            },
            [I],
        ),
        C = r.useCallback(() => {
            (M(null), eC.A.openSearchFiltersModal(s));
        }, [M, s]),
        R = r.useMemo(() => (f > 0 ? v.intl.format(v.t.uaR4sI, { filterCount: f }) : v.intl.string(v.t.UdhTtk)), [f]),
        L = !(0, eZ.DZ)() && (s.type === ek.I4_.DMS || s.type === ek.I4_.CHANNEL);
    return (0, n.jsxs)("header", {
        className: i()(eJ.wL, { [eJ.g$]: null != j }),
        children: [
            (0, n.jsx)("div", {
                className: eJ.TN,
                role: "status",
                children: (0, n.jsx)(e2, {
                    totalResults: u,
                    subtitle: j,
                    isIndexing: h,
                    isSearching: g,
                    documentsIndexed: m,
                }),
            }),
            (0, n.jsxs)("div", {
                className: eJ.vd,
                children: [
                    (0, n.jsx)(ez.$, {
                        variant: "secondary",
                        onClick: C,
                        text: R,
                        icon: eQ.FiltersHorizontalIcon,
                        size: "sm",
                    }),
                    (0, n.jsx)(e9, {
                        searchMode: l,
                        onSearchModeChange: c,
                        isPopoutOpen: "sort" === A,
                        setOpenPopout: M,
                    }),
                    L &&
                        (0, n.jsx)(e8, {
                            searchContext: s,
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
function e2(e) {
    let { totalResults: t, subtitle: s, isSearching: r, isIndexing: l, documentsIndexed: i } = e;
    return l
        ? (0, n.jsx)(e3, { documentsIndexed: i })
        : r
          ? (0, n.jsx)(e5, {})
          : (0, n.jsx)(e6, { totalResults: t, subtitle: s });
}
function e0() {
    return (0, n.jsx)("div", {
        className: eJ.zp,
        children: (0, n.jsx)(eP.y, { type: eP.y.Type.SPINNING_CIRCLE, className: eJ.u1, itemClassName: eJ.pu }),
    });
}
function e3(e) {
    let { documentsIndexed: t } = e;
    return (0, n.jsx)(f.m, {
        asContainer: !0,
        text: v.intl.formatToPlainString(v.t["4Y3O+O"], { count: t ?? "" }),
        children: (0, n.jsxs)("div", {
            className: eJ.q_,
            children: [
                (0, n.jsx)(x.E, {
                    variant: "body-md/medium",
                    color: "text-muted",
                    children: (0, n.jsx)(eB.Anchor, {
                        className: eJ.Zd,
                        href: eY.A.getArticleURL(ek.MVz.SEARCH_INDEXING),
                        children: v.intl.string(v.t["G3EA+4"]),
                    }),
                }),
                (0, n.jsx)(e0, {}),
            ],
        }),
    });
}
function e5() {
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(x.E, { variant: "body-md/medium", color: "text-default", children: v.intl.string(v.t.uixzLf) }),
            (0, n.jsx)(e0, {}),
        ],
    });
}
function e6(e) {
    let { totalResults: t, subtitle: s } = e,
        r = (0, n.jsx)(x.E, {
            variant: "body-md/medium",
            color: "text-strong",
            children: v.intl.format(v.t.ZGVL3g, { count: t }),
        });
    return null != s
        ? (0, n.jsxs)("div", {
              className: eJ.hy,
              children: [r, (0, n.jsx)(x.E, { variant: "body-xs/medium", color: "text-subtle", children: s })],
          })
        : r;
}
function e8(e) {
    let {
            searchContext: t,
            selectedChannelId: s,
            isPopoutOpen: l,
            setOpenPopout: i,
            onPopoverRequestClose: a,
            isPopoverVisible: o,
        } = e,
        c = r.useRef(null),
        u = ex.Hu.useSetting(),
        d = r.useCallback(
            (e) => {
                if (u !== e) {
                    if (
                        ((0, eW._k)({
                            searchContext: t,
                            prevIsCrossDMSettingEnabled: ex.Hu.getSetting(),
                            isCrossDMSettingEnabled: e,
                            location: eW.vy.SEARCH_HEADER,
                        }),
                        e)
                    ) {
                        let e = { type: ek.I4_.DMS };
                        eC.A.transitionStateToSearchContext(t, e, eC.A.cleanUpPrivateChannelSearchState);
                    } else {
                        let e = { type: ek.I4_.CHANNEL, channelId: s };
                        eC.A.transitionStateToSearchContext(t, e);
                    }
                    (i(null), ex.Hu.updateSetting(e));
                }
            },
            [u, i, t, s],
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
            (0, n.jsx)(eq.Y, {
                targetElementRef: c,
                shouldShow: l,
                animation: eq.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                onRequestClose: () => i(null),
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, n.jsx)(eG.W, {
                        "data-menu-migrated-auto": !0,
                        navId: "search-settings-cog",
                        onClose: t,
                        "aria-label": v.intl.string(v.t.fb59v0),
                        onSelect: () => i(null),
                        children: (0, n.jsxs)(
                            eV.rX,
                            {
                                label: v.intl.string(v.t["/tMwrA"]),
                                children: [
                                    (0, n.jsx)(eV.iD, {
                                        id: "xdm-search-disabled",
                                        group: "xdm-search-items",
                                        label: v.intl.string(v.t.jRkYAh),
                                        checked: !u,
                                        action: () => d(!1),
                                    }),
                                    (0, n.jsx)(eV.iD, {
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
                        icon: eU.SettingsIcon,
                        onClick: () => {
                            i(l ? null : "settings");
                        },
                        "aria-label": v.intl.string(v.t["3D5yo/"]),
                        size: "sm",
                    }),
            }),
            (0, n.jsx)(eO.A, {
                targetElementRef: c,
                shouldShow: o,
                onRequestClose: a,
                title: h,
                body: g,
                caretConfig: m,
                badge: "new",
            }),
        ],
    });
}
function e9(e) {
    let { searchMode: t, onSearchModeChange: s, isPopoutOpen: l, setOpenPopout: i } = e,
        a = r.useRef(null),
        o = r.useMemo(
            () => [
                { label: v.intl.string(v.t.CbaapP), value: ek.BBH.NEWEST },
                { label: v.intl.string(v.t.OukXZj), value: ek.BBH.OLDEST },
                { label: v.intl.string(v.t.q8gB52), value: ek.BBH.MOST_RELEVANT },
            ],
            [],
        ),
        c = r.useCallback(
            (e) => {
                (i(null), s(e));
            },
            [i, s],
        );
    return (0, n.jsx)(eq.Y, {
        targetElementRef: a,
        shouldShow: l,
        animation: eq.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        onRequestClose: () => i(null),
        renderPopout: (e) => {
            let { closePopout: s } = e;
            return (0, n.jsx)(eG.W, {
                "data-menu-migrated-auto": !0,
                navId: "search-result-sort-menu",
                onClose: s,
                "aria-label": v.intl.string(v.t.utp2hS),
                onSelect: () => i(null),
                children: (0, n.jsx)(
                    eV.rX,
                    {
                        children: o.map((e) => {
                            let { label: s, value: r } = e;
                            return (0, n.jsx)(
                                eV.iD,
                                {
                                    group: "sort-by",
                                    id: `sort-by-option-${r}`,
                                    label: s,
                                    action: () => c(r),
                                    checked: t === r,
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
            (0, n.jsx)(ez.$, {
                ...e,
                buttonRef: a,
                variant: "secondary",
                icon: eK.ArrowsUpDownIcon,
                onClick: () => {
                    i(l ? null : "sort");
                },
                text: v.intl.string(v.t.XvNMNk),
                "aria-label": v.intl.string(v.t.XvNMNk),
                size: "sm",
            }),
    });
}
var e4 = s(481613),
    e7 = s.n(e4),
    te = s(615300),
    tt = s(569286);
function ts(e) {
    function t(e) {
        return e.interpolate({ inputRange: [0, 1], outputRange: ["0px", "1px"] });
    }
    return { transform: [{ translateX: t(e.x) }, { translateY: t(e.y) }] };
}
class tn extends r.Component {
    state = { x: new te.A.Value(0), y: new te.A.Value(0) };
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
    shouldLoop = () => this._isMounted && !this.props.reducedMotion && "Firefox" !== e7().name;
    startAnimations() {
        if (!this.shouldLoop()) return;
        let { x: e, y: t } = this.state;
        (te.A.animate(e, {
            loop: !0,
            toValueMin: -74,
            toValueMax: 95,
            overshootClamping: !0,
            friction: 5,
            tension: 1,
            shouldLoop: this.shouldLoop,
        }),
            te.A.animate(t, {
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
            className: tt.dJ,
            children: [
                (0, n.jsx)("div", { className: tt.LU }),
                (0, n.jsxs)("svg", {
                    className: tt.GR,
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
                                            children: (0, n.jsx)(te.A.use, {
                                                style: ts(this.state),
                                                className: tt.dK,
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
                                (0, n.jsxs)(te.A.g, {
                                    className: tt.KS,
                                    style: ts(this.state),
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
function tr() {
    let e = (0, a.bG)([X.Ay], () => X.Ay.useReducedMotion);
    return (0, n.jsx)(tn, { reducedMotion: e });
}
var tl = s(876689),
    ti = s(229374),
    ta = s(36537);
class to extends r.Component {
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
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            if (null == e.props.searchRequestAnalyticsId || e.props.isSearching) return;
            let s = 0,
                n = 0,
                r = 0,
                l = 0;
            (e.props.messages.forEach((e) => {
                (null != e.content && "" !== e.content && (s++, /https?:\/\/[^\s]+/.test(e.content) && l++),
                    null != e.embeds && e.embeds.length > 0 && r++,
                    null != e.attachments && e.attachments.length > 0 && n++);
            }),
                0 === e.props.messages.length
                    ? (0, eW.oK)({
                          searchContext: e.props.searchContext,
                          contextualProperties: e.props.contextualProperties,
                          searchRequestAnalyticsId: e.props.searchRequestAnalyticsId,
                          searchQueryString: e.props.searchQueryString,
                          searchQuery: e.props.searchQuery,
                      })
                    : (0, eW.H9)({
                          searchContext: e.props.searchContext,
                          contextualProperties: e.props.contextualProperties,
                          searchRequestAnalyticsId: e.props.searchRequestAnalyticsId,
                          prevSearchRequestAnalyticsId: t !== e.props.searchRequestAnalyticsId ? t : null,
                          isError: e.props.searchHasError,
                          limit: e.props.searchLimit,
                          offset: e.props.searchOffset,
                          page: Math.floor(e.props.searchOffset / e.props.searchLimit) + 1,
                          totalResults: e.props.searchTotalResults,
                          pageResults: null != e.props.messages ? e.props.messages.length : null,
                          isIndexing: e.props.searchIsIndexing,
                          pageNumMessages: s,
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
function tc(e) {
    let { children: t } = e;
    return (0, n.jsx)("div", { className: ta.Oq, children: (0, n.jsx)("div", { className: ta.de, children: t }) });
}
function tu(e) {
    let {
            suppressEmptyState: t,
            smartEmptyState: s,
            messages: r,
            blockCount: l,
            ignoreCount: a,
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
        return 0 === o.offset && t
            ? null
            : 0 === o.offset && null != s
              ? s
              : (0, n.jsxs)(tc, {
                    children: [
                        (0, n.jsx)("div", { className: ta.M6 }),
                        (0, n.jsx)("div", { className: i()(ta.pZ, ta.gJ), children: v.intl.string(v.t.uvDZBZ) }),
                    ],
                });
    if (j) {
        let e = (0, eh.Y7)(c);
        return (0, n.jsxs)(tc, {
            children: [(0, n.jsx)(tr, {}), (0, n.jsx)("div", { className: (ta.pZ, ta.Jy), children: e })],
        });
    }
    if (f) return null;
    if (x > 0)
        return (0, n.jsx)(ti.A, {
            search: o,
            messages: r,
            onClick: d,
            blockCount: l,
            ignoreCount: a,
            renderEmbeds: u,
            scrollTo: h,
            onBlockedResultsClick: g,
            searchRequestAnalyticsId: m,
            searchResultsQuery: p,
        });
    if (t) return null;
    if (null != s) return s;
    let { showNoResultsAlt: S } = o,
        k = S ? v.intl.string(v.t["VrK/2R"]) : v.intl.string(v.t.V6nAfF);
    return (0, n.jsxs)(tc, {
        children: [
            (0, n.jsx)("div", { className: i()(ta.$l, { [ta.CC]: S }) }),
            (0, n.jsx)("div", { className: i()(ta.pZ, ta.wV, { [ta.CC]: S }), children: k }),
        ],
    });
}
let td = [],
    th = r.memo(function (e) {
        let t,
            s,
            l,
            {
                smartSearchKeywordState: i,
                searchContext: p,
                search: x,
                renderEmbeds: f,
                searchRequestAnalyticsId: j,
                messages: A,
                blockCount: S,
                ignoreCount: I,
                onSearchModeChange: E,
                onPageChange: M,
                searchMode: b,
                onBlockedResultsClick: C,
                searchResultsQuery: R,
                searchResultsQueryId: L,
                searchResultsQueryString: N,
                selectedChannelId: F,
            } = e,
            _ = i.isInitialFetchComplete && !i.isSearching && !i.isIndexing,
            w = i.totalResults > 0 && !(i.hasError && 0 === i.offset),
            [D, H] = r.useState(null),
            W = D?.submissionId;
        r.useLayoutEffect(() => {
            _ && W !== i.searchSubmissionId && H({ submissionId: i.searchSubmissionId, hasKeywordResults: w });
        }, [_, W, i.searchSubmissionId, w]);
        let O = W === i.searchSubmissionId ? D : null,
            z = _ || null != O,
            Q = !z && !i.isIndexing,
            P = _ && 0 === i.offset ? w : (O?.hasKeywordResults ?? w),
            B = 0 === x.offset,
            {
                query: q,
                status: G,
                result: U,
                citationsCount: K,
            } = ((t = r.useMemo(() => (null == N || "" === N.trim() ? null : (0, eF.W)(p, N)), [p, N])),
            (s = (0, eN.fu)(t?.guildId, "fetch_answer")),
            (l = (0, a.bG)(
                [T.A, ef.A, ej.A, eu.A],
                () => {
                    let e = s && null != t ? T.A.getAnswer(t.guildId, t.requestKey) : null;
                    if (null == e || null == t) return { status: h.o.NOT_QUALIFIED, result: null, citationsCount: 0 };
                    let n = (0, eS.Vw)(t.searchContext, t.searchQueryString, P, T.A),
                        r = e.citations.filter((e) => ey(e, [ef.A, ej.A, eu.A])).slice(0, n),
                        l = e.status === h.o.LOADED && 0 === r.length ? h.o.EMPTY : e.status;
                    return {
                        status: l,
                        result: { ...e, status: l, citations: r },
                        citationsCount: l === h.o.LOADED ? r.length : 0,
                    };
                },
                [s, t, P],
                a.My,
            )),
            { query: s ? t : null, ...l }),
            Y = (0, a.bG)([V.A], () => V.A.isFocused() && V.A.isVisible());
        (r.useLayoutEffect(() => {
            k.A.messageResults.setSurfaceActive(p, Y);
        }, [p, Y]),
            r.useLayoutEffect(() => () => k.A.messageResults.dispose(p), [p]));
        let X = !x.isSearching && !x.isIndexing && !x.hasError && A.length > 0;
        !(function (e) {
            let {
                    searchContext: t,
                    session: s,
                    renderedQueryId: n,
                    queryString: l,
                    isVisible: i,
                    hasValidResults: a,
                    hasKeywordResults: o,
                    smartSearchStatus: c,
                } = e,
                u = r.useSyncExternalStore(s.subscribe, () => (null == t ? null : s.getQueryId(t)));
            (r.useLayoutEffect(() => {
                if (null == t) return;
                let e = null == l ? [] : (0, eh._o)(l),
                    r = (0, eh.Zf)(e).channel_id ?? [];
                s.messageResults.setResults(t, {
                    isVisible: i && (null === n || n === u),
                    hasValidResults: a,
                    properties:
                        null == u
                            ? null
                            : {
                                  search_query_id: u,
                                  search_session_id: s.getSessionId(t),
                                  search_type: t.type,
                                  search_location: s.getLocation(t) ?? null,
                                  guild_id: (0, eh.mt)(t),
                                  channel_id: (0, eh._b)(t),
                                  filter_channel_ids: r,
                                  num_filter_channels: r.length,
                                  parent_suggested_search_id: y.A.getParentSuggestedSearchId((0, eh.Pp)(e)),
                                  smart_search_status: c,
                                  has_keyword_results: o,
                              },
                });
            }, [s, t, u, n, l, i, a, c, o]),
                r.useLayoutEffect(() => {
                    if (null != t) return () => s.messageResults.hide(t);
                }, [s, t]));
        })({
            searchContext: p,
            session: k.A,
            renderedQueryId: L,
            queryString: N,
            isVisible: null != L,
            hasValidResults: X || (B && !Q && G === h.o.LOADED),
            hasKeywordResults: X,
            smartSearchStatus: null == q ? null : G,
        });
        let $ = G === h.o.LOADING || G === h.o.LOADED,
            J = G === h.o.EMPTY || G === h.o.ERROR,
            ee = J ? q : null,
            { suggestedSearches: et, isLoadingSuggestedSearches: es } = (0, m.H)(ee, {
                source: P ? "smart_search_row" : "error_screen",
                windowSize: 4,
            });
        r.useLayoutEffect(() => {
            null == ee || i.isSearching || (0, g.E)(ee, k.A);
        }, [ee, i.isSearching]);
        let en = P || i.isIndexing,
            er = 0 === et.length && es,
            el =
                B && null != q && J && (et.length > 0 || (en && er))
                    ? (0, n.jsx)(eL, {
                          query: q,
                          suggestions: et,
                          isLoading: 0 === et.length,
                          suggestionSource: P ? "smart_search_row" : "error_screen",
                          isEmptyScreen: !P && !i.isIndexing,
                          hasError: i.hasError,
                      })
                    : null,
            ei = r.useRef(null),
            [ea, eo] = r.useState(null),
            ec = r.useCallback((e) => {
                ((ei.current = e), eo(e?.getScrollerNode() ?? null));
            }, []),
            ed =
                $ && null != q && null != U
                    ? (0, n.jsx)(
                          Z,
                          {
                              scrollerRoot: ea,
                              isVisible: B,
                              searchSubmissionId: i.searchSubmissionId,
                              query: q,
                              result: U,
                              isKeywordLoading: Q,
                              isKeywordSearchSettled: z,
                              hasKeywordResults: P,
                              renderCitations: (e, t) => (0, n.jsx)(eI, { query: e, result: t }),
                          },
                          q.requestKey,
                      )
                    : !Q && (P || i.isIndexing)
                      ? el
                      : null,
            em = r.useCallback(() => {
                eC.A.cleanUpSearchState(p);
            }, [p]);
        r.useEffect(
            () => (
                e_._.subscribe(ek.jej.SEARCH_RESULTS_CLOSE, em),
                () => {
                    e_._.unsubscribe(ek.jej.SEARCH_RESULTS_CLOSE, em);
                }
            ),
            [em],
        );
        let ep = r.useRef(x.showBlockedResults);
        r.useEffect(() => {
            if (ep.current !== x.showBlockedResults) {
                ep.current = x.showBlockedResults;
                let e = ei.current;
                null != e && e.scrollToBottom();
            }
        }, [x.showBlockedResults]);
        let ex = r.useCallback((e, t, s) => {
                let n = ei.current;
                if (null == n) return;
                let r = n.getScrollerState().scrollTop - e;
                n.scrollTo({ to: r, animate: t, callback: s });
            }, []),
            eA = null != N ? `${b}:${N}` : void 0,
            {
                paginationTotalCount: eE,
                paginationMaxVisiblePage: eM,
                isMaxVisiblePageWarningVisible: eb,
                renderPageWrapper: ev,
            } = (0, eH.o)({
                totalResults: x.totalResults,
                isSearching: x.isSearching,
                offset: x.offset,
                searchResultsPaginationKey: eA,
            }),
            eR = r.useCallback(
                (e) => {
                    e === b ||
                        x.isSearching ||
                        ((0, eW.L6)({ searchContext: p, searchRequestAnalyticsId: j, mode: e }), E(e));
                },
                [E, x.isSearching, p, b, j],
            ),
            eT = r.useCallback(
                (e, t) => {
                    let s = ef.A.getChannel(e.channel_id),
                        n = null != s ? s.getGuildId() : null,
                        r = (0, eh.bS)(p),
                        { offset: l, totalResults: i } = x;
                    (0, eW.i4)({
                        searchContext: p,
                        searchRequestAnalyticsId: j,
                        guildId: n,
                        channelId: e.channel_id,
                        messageId: e.id,
                        pageResults: null != A ? A.length : null,
                        totalResults: i,
                        limit: 25,
                        page: Math.floor(l / 25) + 1,
                        offset: l,
                        index: t,
                        searchQueryString: eC.A.getSearchInputText(p),
                        searchQuery: eg.A.getSearchResultsQuery(r),
                    });
                },
                [x, p, j, A],
            ),
            eD = r.useCallback(
                (e) => {
                    ((0, eW.kq)({ searchContext: p, searchRequestAnalyticsId: j, newPageIndex: e }), M(e));
                },
                [M, p, j],
            ),
            eO = (0, a.yK)([eg.A], () => {
                if (0 !== x.offset) return td;
                let e = A.length;
                if (e < 10) return td;
                let t = 0;
                if (
                    (A.forEach((e) => {
                        (e.author.bot || null != e.webhookId) && t++;
                    }),
                    t / e < 0.75)
                )
                    return td;
                let s = (0, eh.bS)(p),
                    n = eg.A.getSearchResultsQueryString(s);
                return (0, eh._o)(n ?? "").some((e) => e.type === ek.LWr.FILTER_AUTHOR_TYPE)
                    ? td
                    : [o.M.SEARCH_AUTHOR_TYPE_SEARCH_RESULTS_HINT];
            }),
            [ez, eQ] = (0, d.kn)(eO),
            eP = ez === o.M.SEARCH_AUTHOR_TYPE_SEARCH_RESULTS_HINT,
            eB = r.useCallback(() => {
                if (x.isSearching) return;
                let e = `${ew.Ay[ek.LWr.FILTER_AUTHOR_TYPE].key} ${v.intl.string(v.t.tPZo4p)} `;
                eC.A.appendToSearchInputText(p, e);
            }, [p, x.isSearching]);
        return (0, n.jsxs)("section", {
            className: ta.zt,
            "aria-label": v.intl.string(v.t["zkoeq/"]),
            children: [
                (0, n.jsx)(e1, {
                    searchContext: p,
                    searchMode: b,
                    onSearchModeChange: eR,
                    totalResults: x.totalResults + K,
                    isSearching: x.isSearching,
                    isIndexing: x.isHistoricalIndexing,
                    documentsIndexed: x.documentsIndexed,
                    selectedChannelId: F,
                }),
                (0, n.jsxs)(c.Ch, {
                    ref: ec,
                    className: ta.XG,
                    children: [
                        ed,
                        eb &&
                            !x.isSearching &&
                            (0, n.jsx)("div", {
                                className: ta.VC,
                                children: (0, n.jsx)(u.w, {
                                    type: "warning",
                                    message: v.intl.formatToPlainString(v.t["E+2azY"], { maxPages: eM }),
                                    role: "status",
                                }),
                            }),
                        eP &&
                            (0, n.jsx)("div", {
                                className: ta.QR,
                                children: (0, n.jsx)(u.w, {
                                    type: "info",
                                    message: v.intl.format(v.t["gQeg/R"], { handleClick: eB }),
                                    role: "none",
                                }),
                            }),
                        (0, n.jsx)(tu, {
                            suppressEmptyState: B && !P && $,
                            smartEmptyState: P || x.isSearching ? null : el,
                            messages: A,
                            blockCount: S,
                            ignoreCount: I,
                            search: x,
                            searchContext: p,
                            renderEmbeds: f,
                            onClick: eT,
                            onScrollTo: ex,
                            onBlockedResultsClick: C,
                            searchRequestAnalyticsId: j,
                            searchResultsQuery: R,
                        }),
                    ],
                }),
                eE > 25 &&
                    (0, n.jsx)(tl.A, {
                        className: ta.cu,
                        onPageChange: eD,
                        offset: x.offset,
                        totalCount: eE,
                        pageSize: 25,
                        renderPageWrapper: ev,
                    }),
            ],
        });
    });
function tg(e) {
    let { searchContext: t, selectedChannelId: s } = e,
        l = (0, eh.bS)(t),
        i = (0, a.cf)([ed.A, eg.A], () => ({
            searchSubmissionId: eg.A.getSearchSubmissionId(l),
            isInitialFetchComplete: ed.A.getIsInitialFetchComplete(l) ?? !1,
            isSearching: ed.A.getIsFetching(l) ?? !1,
            isIndexing: ed.A.getIsIndexing(l) ?? !1,
            isHistoricalIndexing: ed.A.getIsHistoricalIndexing(l) ?? !1,
            documentsIndexed: ed.A.getDocumentsIndexed(l),
            offset: eg.A.getSearchResultsOffset(l) ?? 0,
            totalResults: ed.A.getTotalCount(l) ?? 0,
            hasError: null != ed.A.getError(l),
            showBlockedResults: eg.A.shouldShowBlockedResults(l),
            showNoResultsAlt: eg.A.shouldShowNoResultsAlt(l),
        })),
        o = (0, a.bG)([ed.A], () => ed.A.getAnalyticsId(l)),
        {
            renderedMessages: c,
            ignoreCount: u,
            blockCount: d,
        } = (function (e) {
            let { searchContext: t } = e,
                s = (0, en.I2)({ location: "useRenderedSearchResults" }).enabled,
                n = (0, a.bG)(
                    [eg.A, ed.A, es.A],
                    () => {
                        let e = (0, eh.bS)(t),
                            n = eg.A.getSearchResultsQuery(e),
                            r = ed.A.getMessages(e);
                        return null == n || null == r || 0 === r.length ? ep : em(r, (0, eh.dX)(n) ?? "", s, [es.A]);
                    },
                    [t, s],
                    a.My,
                ),
                { blockCount: r, ignoreCount: l } = (0, a.cf)([eu.A], () => {
                    let e = 0,
                        t = 0;
                    return (
                        n.forEach((s) => {
                            let n = eu.A.isBlockedForMessage(s),
                                r = eu.A.isIgnoredForMessage(s);
                            n ? e++ : r && t++;
                        }),
                        { blockCount: e, ignoreCount: t }
                    );
                });
            return { renderedMessages: n, blockCount: r, ignoreCount: l };
        })({ searchContext: t }),
        h = (0, a.bG)([eg.A], () => eg.A.getSearchMode(l) ?? ek.BBH.NEWEST),
        g = r.useCallback(
            (e) => {
                if (i.isSearching) return;
                eT.A.updateSearchMode(t, e);
                let s = eC.A.getSearchInputText(t);
                null != s && eC.A.fetchMessages({ searchContext: t, searchQueryString: s, offset: 0 });
            },
            [i.isSearching, t],
        ),
        m = r.useCallback(
            (e) => {
                let s = eC.A.getSearchInputText(t);
                null != s && eC.A.fetchMessages({ searchContext: t, searchQueryString: s, offset: 25 * e });
            },
            [t],
        ),
        {
            searchResultsQuery: p,
            contextualProperties: x,
            searchResultsQueryString: f,
        } = (0, a.cf)(
            [eg.A],
            () => ({
                searchResultsQuery: eg.A.getSearchResultsQuery(l),
                contextualProperties: eg.A.getSearchResultsContextualProperties(l),
                searchResultsQueryString: eg.A.getSearchResultsQueryString(l),
            }),
            [l],
        ),
        j = r.useCallback((e) => eT.A.setShowBlockedResults(t, e), [t]),
        A = r.useDeferredValue(
            r.useMemo(
                () => ({
                    search: i,
                    renderedMessages: c,
                    searchAnalyticsId: o,
                    searchResultsQuery: p,
                    contextualProperties: x,
                    searchResultsQueryString: f,
                }),
                [i, c, o, p, x, f],
            ),
        );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(th, {
                smartSearchKeywordState: i,
                searchContext: t,
                search: A.search,
                searchRequestAnalyticsId: A.searchAnalyticsId,
                messages: A.renderedMessages,
                ignoreCount: u,
                blockCount: d,
                renderEmbeds: ex.rs.useSetting(),
                onPageChange: m,
                onSearchModeChange: g,
                searchMode: h,
                onBlockedResultsClick: j,
                searchResultsQuery: A.searchResultsQuery,
                searchResultsQueryId: A.contextualProperties?.search_query_id ?? null,
                searchResultsQueryString: A.searchResultsQueryString,
                selectedChannelId: s,
            }),
            (0, n.jsx)(to, {
                searchContext: t,
                contextualProperties: A.contextualProperties,
                searchQueryString: A.searchResultsQueryString,
                searchQuery: A.searchResultsQuery,
                searchRequestAnalyticsId: A.searchAnalyticsId,
                messages: A.renderedMessages,
                searchOffset: A.search.offset,
                searchLimit: 25,
                searchHasError: A.search.hasError,
                searchTotalResults: A.search.totalResults,
                searchIsIndexing: A.search.isHistoricalIndexing,
                isSearching: A.search.isSearching,
            }),
        ],
    });
}
function tm(e) {
    let { guildId: t, channelId: s } = e,
        r = (0, eD.J)({ guildId: t, channelId: s });
    return null == r ? null : (0, n.jsx)(tg, { searchContext: r, selectedChannelId: s });
}
