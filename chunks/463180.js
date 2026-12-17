(n.d(t, { Ay: () => ts, vm: () => eB }), n(321073), n(134528), n(947204));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(649852),
    a = n.n(o),
    c = n(196765),
    u = n(621466),
    d = n(206692),
    m = n(855986),
    f = n(393001),
    h = n(939249),
    g = n(460905),
    E = n(797285),
    p = n(391242),
    I = n(403581),
    A = n(497685),
    y = n(817281),
    x = n(537652),
    C = n(962125),
    _ = n(822123),
    j = n(484333),
    S = n(148361),
    N = n(121681),
    v = n(850992),
    b = n(151271),
    R = n(884037),
    O = n(410558),
    T = n(891090),
    k = n(256449),
    L = n(898578),
    w = n(832628),
    P = n(378058),
    M = n(148355),
    D = n(172552),
    U = n(633014),
    G = n(984539),
    F = n(964404),
    K = n(253932),
    J = n(287809),
    H = n(821102),
    V = n(690521),
    $ = n(415078),
    B = n(546117),
    W = n(37925),
    z = n(126136),
    Z = n(914374),
    X = n(414603),
    q = n(740527),
    Y = n(182694),
    Q = n(775602),
    ee = n(770335),
    et = n(956396),
    en = n(413599),
    ei = n(71393),
    el = n(531685),
    es = n(400041),
    er = n(974504),
    eo = n(8517),
    ea = n(52743),
    ec = n(888600),
    eu = n(745421),
    ed = n(753670),
    em = n(377912);
let ef = new Set();
function eh(e) {
    let { item: t, channel: n, pickerIntention: l, burstPreviewMessageId: s = null, className: r } = e,
        { item: o, isClosing: a } = (0, em.A)(t?.type === "gif" ? null : t),
        c = o?.type === "emoji" ? o.emoji : null,
        u = o?.type === "sticker" ? o.sticker : null,
        d = (0, m.bG)([ei.A], () => (c?.type === ee.i.GUILD ? ei.A.getGuild(c.guildId) : null)),
        f = (0, m.bG)([et.A], () => (c?.type === ee.i.PACK ? et.A.getPack(c.packId) : null)),
        h = (0, m.bG)([el.A], () => el.A.isFocused()),
        g = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion),
        E = K.Sf.useSetting(),
        p = (0, ec.A)(c),
        I = (0, ed.A)(u);
    if (null == o) return null;
    if ("emoji" === o.type) {
        let e = (0, eo.fZ)(o.emoji, { allowAnimatedEmoji: E, sectionsExpandedFromThreeRows: ef, theme: en.A.theme });
        return (0, i.jsx)(er.Ay, {
            isClosing: a,
            className: r,
            graphicPrimary:
                null != s && null != n
                    ? (0, i.jsx)(
                          ea.A,
                          { emoji: o.emoji, channelId: n.id, messageId: s, isEnabled: !a, children: e },
                          o.emoji.id ?? o.emoji.name,
                      )
                    : e,
            graphicSecondary: null != d ? (0, i.jsx)(es.A, { guild: d, size: 32, shouldAnimate: !g && h }) : null,
            titlePrimary: (0, V.N)(o.emoji),
            titleSecondary: (0, eo.zU)({
                inspectedEmoji: o.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: l,
                guild: d,
                pack: f,
            }),
            isLocked: o.isLocked,
            glowColors: p,
        });
    }
    let { graphic: A, title: y } = (0, eu.s)(o.sticker);
    return (0, i.jsx)(er.Ay, {
        isClosing: a,
        className: r,
        graphicPrimary: (0, i.jsx)(M.A, { isInteracting: !0, size: 40, sticker: o.sticker, disableAnimation: !0 }),
        graphicSecondary: A,
        titlePrimary: o.sticker.name,
        titleSecondary: y,
        isLocked: o.isLocked,
        glowColors: I,
    });
}
var eg = n(212245),
    eE = n(149468),
    ep = n(950979);
let eI = "data-expression-search-section";
function eA(e, t, n, i) {
    e.scrollToSectionTop(n, { animate: !i });
    let l = e.getScrollerNode();
    null != l &&
        (function e(t, n) {
            let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            requestAnimationFrame(() => {
                let s = t.querySelector(`[${eI}="${n}"]`)?.querySelector('[role="button"]'),
                    r = t.scrollTop === i;
                null != s && r ? s.focus({ preventScroll: !0 }) : l < 90 && e(t, n, t.scrollTop, l + 1);
            });
        })(l, t);
}
var ey = n(652215),
    ex = n(522174),
    eC = n(146587),
    e_ = n(480996);
function ej(e) {
    let { list: t, items: n, activeId: s, prepareSection: r } = e,
        o = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion, []),
        { location: a } = (0, eg.p)(),
        c = (0, b.RQ)((e) => e.activeView),
        u = l.useRef(n);
    l.useLayoutEffect(() => {
        u.current = n;
    });
    let d = n.filter((e) => null != e.sectionIndex).length;
    return (0, i.jsx)("div", {
        className: e_.H,
        role: "group",
        "aria-label": eC.intl.string(ex.default.bGjkAy),
        children: n.map((e) => {
            let { id: n, label: l, icon: m, sectionIndex: f } = e;
            return (0, i.jsx)(
                ep.tC,
                {
                    label: l,
                    isGlyph: !0,
                    isSelected: n === s,
                    isDisabled: null == f,
                    onClick: () => {
                        let e = t.current;
                        if (null != e && null != f) {
                            if (
                                (eE.Ay.trackWithMetadata(ey.HAw.EXPRESSION_PICKER_SEARCH_SECTION_JUMPED, {
                                    location: a,
                                    section: n,
                                    from_tab: c,
                                    num_sections: d,
                                }),
                                r?.(n, f) !== !0)
                            )
                                return void eA(e, n, f, o);
                            requestAnimationFrame(() =>
                                requestAnimationFrame(() => {
                                    let e = t.current,
                                        i = u.current.find((e) => e.id === n)?.sectionIndex;
                                    null != e && null != i && eA(e, n, i, o);
                                }),
                            );
                        }
                    },
                    children: (0, i.jsx)(m, {
                        size: "custom",
                        color: "currentColor",
                        className: ep.FB.categoryIcon,
                        height: 20,
                        width: 20,
                    }),
                },
                n,
            );
        }),
    });
}
var eS = n(710790),
    eN = n(524177),
    ev = n(703305),
    eb = n(732139),
    eR = n(650583),
    eO = n(510366),
    eT = n(581184);
let ek = "data-search-index",
    eL = "search-gifs",
    ew = "expression-search-results",
    eP = ["emoji", "sticker", "gif"];
function eM() {}
let eD = new Set();
function eU(e) {
    return `${ew}-${e}`;
}
function eG(e) {
    return `${ew}-${e}`;
}
function eF(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eK = q.WZ.slice(0, 6).map((e, t) => ({ key: `${eL}:skeleton:${t}`, width: 100, height: e })),
    eJ = "";
b.RQ.subscribe((e) => {
    "" === e.searchQuery && (eJ = "");
});
let eH = (0, c.v)(() => ({
    item: null,
    focusedIndex: null,
    defaultIndex: null,
    isFocusedTileMounted: !1,
    isFromPointer: !1,
    listboxIds: null,
}));
function eV(e) {
    l.useLayoutEffect(() => {
        if (e) return (eH.setState({ isFocusedTileMounted: !0 }), () => eH.setState({ isFocusedTileMounted: !1 }));
    }, [e]);
}
function e$(e) {
    return (t) => t.focusedIndex === e || (null == t.focusedIndex && t.defaultIndex === e);
}
function eB() {
    let e = eH((e) => (e.isFocusedTileMounted ? e.focusedIndex : null)),
        t = eH((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eU(e) }), [e, t]);
}
function eW(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eH.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function ez() {
    eH.getState().isFromPointer && eW(null);
}
function eZ(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${z.se}]`))) ||
        ez();
}
function eX(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eq(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eX(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, q.se)(e.gif)}`;
    }
}
let eY = a()(_.bo, 200),
    eQ = a()(_.Wi, 200),
    e0 = a()(T.Qz, 200),
    e1 = a()(T.HA, 200);
function e2(e) {
    let { indexOf: t, defaultItem: n, channel: s, pickerIntention: r, burstPreviewMessageId: o } = e,
        a = eH((e) => e.item),
        c = eH((e) => e.isFromPointer),
        u = (function () {
            let [e, t] = l.useState(!1);
            return (
                l.useEffect(() => {
                    if (e) return;
                    let n = null,
                        i = (e) => {
                            null == n
                                ? (n = { x: e.clientX, y: e.clientY })
                                : (e.clientX !== n.x || e.clientY !== n.y) && t(!0);
                        };
                    return (
                        document.addEventListener("pointermove", i),
                        () => document.removeEventListener("pointermove", i)
                    );
                }, [e]),
                e
            );
        })(),
        d = null != a && t.has(eq(a)) && (u || !c) ? a : null;
    return (0, i.jsx)(eh, { className: eT.qV, item: d ?? n, channel: s, pickerIntention: r, burstPreviewMessageId: o });
}
let e3 = l.memo(function (e) {
        let {
                emoji: t,
                index: n,
                isLocked: l,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
                onInspect: a,
                onSelect: c,
            } = e,
            u = eH(e$(n));
        eV(eH((e) => e.focusedIndex === n));
        let d = (0, V.N)(t);
        return (0, i.jsx)(h.D, {
            [ek]: n,
            id: eU(n),
            role: "option",
            "aria-selected": u,
            className: r()(eT._X, eO._, { [eT.VB]: u }),
            tabIndex: -1,
            "aria-label": l ? `${d}, ${eC.intl.string(ex.default.q1D42l)}` : d,
            onMouseEnter: () => a(n),
            onClick: (e) => c(n, e),
            children: (0, i.jsx)(X.A, {
                emoji: "defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t,
                size: eb.as.MEDIUM,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
            }),
        });
    }),
    e5 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = eH(e$(n)),
            c = eH((e) => e.focusedIndex === n);
        eV(c);
        let u = (0, M.h)(t);
        return (0, i.jsx)(h.D, {
            [ek]: n,
            id: eU(n),
            role: "option",
            "aria-selected": a,
            className: r()(eT.fo, eO._, { [eT.VB]: a }),
            tabIndex: -1,
            "aria-label": l ? `${u}, ${eC.intl.string(ex.default.q1D42l)}` : u,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: c, disableAnimation: !c }),
        });
    }),
    e4 = l.memo(function (e) {
        let {
                gif: t,
                index: n,
                gifIndex: s,
                position: r,
                imagePool: o,
                videoPool: a,
                viewportObserverOptions: c,
                onInspect: u,
                onSelect: m,
            } = e,
            f = eH((e) => e.focusedIndex === n);
        eV(f);
        let h = l.useRef(null),
            g = (function (e, t) {
                let [n, i] = l.useState(!1);
                return (
                    l.useEffect(() => {
                        let n = e.current;
                        if (null == n) return;
                        let l = (0, d.e)(t);
                        return ((0, d.wB)(l, n, (e) => i(e.isIntersecting)), () => (0, d.$v)(l, n));
                    }, [e, t]),
                    n
                );
            })(h, c),
            E = l.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: h,
            [ek]: n,
            className: eT.$7,
            style: eF(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(R.uG, {
                          id: eU(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: s,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: q.TB,
                          renderExtras: q.Sb,
                          focused: f,
                          imagePool: o,
                          videoPool: a,
                          "aria-label": (0, R.$A)(t.src, s),
                      })
                    : null,
        });
    });
function e8(e) {
    let {
        gifs: t,
        isPending: n,
        firstIndex: l,
        layout: s,
        imagePool: r,
        videoPool: o,
        viewportObserverOptions: a,
        onInspect: c,
        onSelect: u,
    } = e;
    return (0, i.jsx)("div", {
        id: eG("gifs"),
        role: "listbox",
        "aria-label": eC.intl.string(ex.default.uSmpaV),
        className: eT.p8,
        style: { height: s?.height ?? 0 },
        "data-search-columns": 2,
        children:
            null == s
                ? null
                : n
                  ? s.positions.map((e, t) =>
                        (0, i.jsx)(q.ow, { style: { position: "absolute", ...eF(e) } }, eK[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e4,
                            {
                                gif: e,
                                index: l + t,
                                gifIndex: t,
                                position: s.positions[t],
                                imagePool: r,
                                videoPool: o,
                                viewportObserverOptions: a,
                                onInspect: c,
                                onSelect: u,
                            },
                            (0, q.se)(e),
                        ),
                    ),
    });
}
let e6 = [0, 8, 72, 16],
    e7 = [e6[0], 4, e6[2], 12];
function e9(e, t) {
    let n = [];
    for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
    return n;
}
function te(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function tt(e) {
    return e.headerHeight + e.rows.reduce((t, n, i) => t + te(e, i), 0) + e.footerHeight;
}
function tn(e) {
    let t = e6[0];
    return e.map((e) => {
        let n = t;
        return ((t += tt(e)), n);
    });
}
let ti = { emoji: g.ReactionIcon, sticker: E.StickerIcon, gif: p.GifIcon };
function tl(e, t) {
    return e?.querySelector(`[${ek}="${t}"]`) ?? null;
}
function ts(e) {
    var t, n;
    let s,
        o,
        {
            channel: a,
            pickerIntention: c,
            config: { emoji: d, stickers: h, gifs: V, isTabScoped: z },
            primaryType: X,
            hasRail: Q = !1,
            setUpsellConfigs: ee,
            analyticsLocation: et,
            closePopout: en,
            isBurstReaction: ei = !1,
            messageId: el,
            ref: es,
        } = e,
        er = l.useRef(null),
        eo = (0, b.RQ)((e) => e.searchQuery),
        ea = (function (e, t) {
            let n = (0, b.RQ)((e) => e.searchQuery),
                [i, s] = l.useState(() => eJ),
                r = l.useCallback((e) => {
                    ((eJ = e), s(e));
                }, []);
            return (
                l.useEffect(() => {
                    let e = setTimeout(() => r(n), 300 * ("" !== n));
                    return () => clearTimeout(e);
                }, [n, r]),
                l.useEffect(() => {
                    function n(n) {
                        if ("Enter" !== n.key || !(0, u.vq)(n.target, HTMLInputElement) || n.isComposing) return;
                        let i = e.current?.closest('[role="dialog"]');
                        if (null == i || !i.contains(n.target)) return;
                        let l = b.RQ.getState().searchQuery;
                        l === eJ || (r(l), "gif" === t && (n.preventDefault(), n.stopPropagation()));
                    }
                    return (
                        document.addEventListener("keydown", n, !0),
                        () => document.removeEventListener("keydown", n, !0)
                    );
                }, [e, t, r]),
                "" === n ? "" : i
            );
        })(er, X),
        ec = (0, b.RQ)((e) => e.isSearchSuggestion),
        eu = l.useMemo(() => ({ ...et, section: ey.JJy.EMOJI_PICKER_POPOUT }), [et]),
        ed = null != d,
        em = (0, _.sL)(ed ? eo : "", a, c),
        ef = l.useMemo(() => em?.unlocked ?? [], [em]),
        eh = l.useMemo(() => em?.locked ?? [], [em]);
    (0, k.XQ)();
    let eg = (0, m.bG)([J.default], () => J.default.getCurrentUser()),
        eE = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        ep = null != h,
        eA = l.useMemo(() => (ep && eE ? (0, U.y)(eo, eg, a) : null), [ep, eE, eo, eg, a]),
        e_ = l.useMemo(() => eA?.sendable ?? [], [eA]),
        eO = l.useMemo(() => eA?.sendableWithPremium ?? [], [eA]),
        ek = e_.length + eO.length,
        eU = (0, O.P)((e) => e.showPremiumUpsell),
        eF = null != V,
        eV = (0, m.bG)([H.A], () => H.A.getQuery());
    (l.useEffect(() => {
        eF && "" !== ea && eV !== ea && A.$P(ea, ey.dD.SEARCH, !1, void 0, et);
    }, [eF, ea, eV, et]),
        l.useEffect(() => {
            eF && (0, eS.X)({ trackOpened: !1 });
        }, [eF]));
    let e$ = (0, m.bG)([H.A], () => H.A.getResultQuery()),
        eB = (0, m.bG)([H.A], () => H.A.getResultItems()),
        e4 = eF && e$ !== eo,
        ts = l.useMemo(() => (eF ? eB : []), [eF, eB]),
        tr = e4 && 0 === ts.length;
    (l.useEffect(() => {
        null == v.Om.getAnalyticsId() && (0, _.V$)({ intention: c, location: eu });
    }, [c, eu]),
        l.useEffect(() => {
            if ("" === eo || !ed) return;
            let e = v.Om.getAnalyticsId();
            ef.length + eh.length === 0
                ? eY({ location: eu, searchQuery: eo, intention: c, loadId: e })
                : eQ({
                      totalResults: ef.length + eh.length,
                      numEmojiLocked: eh.length,
                      location: eu,
                      searchQuery: eo,
                      intention: c,
                      loadId: e,
                  });
        }, [eo, ed, ef.length, eh.length, eu, c]),
        l.useEffect(() => {
            "" !== eo && null != eA && (0 === ek ? e0(eo) : e1(eo, ek, ec));
        }, [eo, eA, ek, ec]),
        l.useEffect(
            () => () => {
                (eY.cancel(), eQ.cancel(), e0.cancel(), e1.cancel(), eW(null));
            },
            [],
        ));
    let to = l.useRef(null),
        [ta, tc] = l.useState(null),
        tu = l.useCallback((e) => {
            let { height: t } = e,
                n = to.current?.getScrollerNode();
            null != n &&
                tc((e) =>
                    e?.scroller === n && e.width === n.clientWidth && e.height === t
                        ? e
                        : { scroller: n, width: n.clientWidth, height: t },
                );
        }, []),
        td = ta?.scroller ?? null;
    l.useLayoutEffect(() => {
        to.current?.scrollToSync(0);
    }, [eo]);
    let [tm, tf] = l.useState(null),
        th = tm?.query === eo ? tm.type : null,
        tg = Q ? e7 : e6,
        tE = Math.max(0, (ta?.width ?? 0) - tg[3] - tg[1]),
        [tp, tI] = l.useState(0),
        tA = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        ty = l.useMemo(() => (z ? eD : new Set(tA)), [z, tA]),
        tx = l.useCallback((e) => {
            y.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tC,
            isHeaderCollapsed: t_,
            getSectionClassName: tj,
            getSectionTransition: tS,
            getPreview: tN,
        } = (0, Y.Ay)({ listRef: to, collapsedSections: ty, setCollapsedSections: tx }),
        tv = l.useMemo(() => [X, ...eP.filter((e) => e !== X)], [X]),
        tb = ef.length > 0 || eh.length > 0,
        tR = e_.length + eO.length > 0,
        tO = eF && (e4 || ts.length > 0),
        tT = l.useMemo(() => tv.filter((e) => ("emoji" === e ? tb : "sticker" === e ? tR : tO)), [tv, tb, tR, tO]),
        tk = l.useMemo(() => {
            var e;
            let t, n;
            return tE > 0
                ? ((e = tr ? eK : ts),
                  (t = (tE - 8 - q.j$) / 2),
                  (n = [, ,].fill(0)),
                  {
                      positions: e.map((e, i) => {
                          let l = i % 2,
                              s = e.width > 0 ? Math.round((t * e.height) / e.width) : t,
                              r = { top: n[l], inlineStart: l * (t + q.j$), width: t, height: s };
                          return ((n[l] += s + q.j$), r);
                      }),
                      height: Math.max(0, Math.max(...n) - q.j$),
                  })
                : null;
        }, [tE, tr, ts]),
        {
            items: tL,
            groups: tw,
            searchSections: tP,
        } = l.useMemo(
            () =>
                (function (e) {
                    let t,
                        n,
                        {
                            shownSectionTypes: i,
                            emojis: l,
                            lockedEmojis: s,
                            sendableStickers: r,
                            lockedStickers: o,
                            gifItems: a,
                            collapsedSections: c,
                            isTabScoped: u,
                            gridWidth: d,
                            gifHeight: m,
                        } = e,
                        f = [],
                        h = [],
                        g = [],
                        E = {
                            columns: (t = Math.max(1, Math.floor((d + 2) / 50))),
                            rowPitch: 50,
                            rowGap: 2,
                            rowTemplate: `repeat(${t}, var(--custom-expression-search-emoji-cell))`,
                        },
                        p = {
                            columns: (n = Math.max(1, Math.floor((d + 4) / 100))),
                            rowPitch: (d - (n - 1) * 4) / n + 4,
                            rowGap: 4,
                            rowTemplate: `repeat(${n}, minmax(0, 1fr))`,
                        };
                    function I(e, t, n) {
                        0 !== t.length &&
                            (h.push({ type: e, start: f.length, count: t.length, columns: n }), f.push(...t));
                    }
                    function A(e) {
                        let { type: t, sectionId: n, unlocked: i, locked: l, layout: s, toItem: r, toRow: o } = e,
                            a = "emoji" === t ? "emoji" : "stickers",
                            d = "emoji" === t ? "emoji-locked" : "stickers-locked",
                            m = c.has(n),
                            h = !m && l.length > 0,
                            E = !u || i.length > 0,
                            p = f.length;
                        m ||
                            I(
                                t,
                                i.map((e) => r(e, !1)),
                                s.columns,
                            );
                        let A = f.length;
                        (m ||
                            I(
                                t,
                                l.map((e) => r(e, !0)),
                                s.columns,
                            ),
                            g.push({
                                type: t,
                                sectionId: n,
                                listbox: a,
                                isLocked: !1,
                                rows: m ? [] : e9(i, s.columns).map((e, t) => o(e, p + t * s.columns)),
                                rowHeight: s.rowPitch,
                                rowGap: s.rowGap,
                                headerHeight: 40 * !!E,
                                footerHeight: E && h ? 41 : 0,
                            }),
                            l.length > 0 &&
                                g.push({
                                    type: t,
                                    sectionId: n,
                                    listbox: d,
                                    isLocked: !0,
                                    rows: h ? e9(l, s.columns).map((e, t) => o(e, A + t * s.columns)) : [],
                                    rowHeight: s.rowPitch,
                                    rowGap: s.rowGap,
                                    headerHeight: 40 * !!h,
                                    footerHeight: h ? (u ? 16 : 33) : 0,
                                }));
                    }
                    for (let e of i)
                        switch (e) {
                            case "emoji":
                                A({
                                    type: "emoji",
                                    sectionId: "search-emoji",
                                    unlocked: l,
                                    locked: s,
                                    layout: E,
                                    toItem: (e, t) => ({ type: "emoji", emoji: e, isLocked: t }),
                                    toRow: (e, t) => ({
                                        kind: "emoji",
                                        items: e,
                                        startIndex: t,
                                        template: E.rowTemplate,
                                    }),
                                });
                                break;
                            case "sticker":
                                A({
                                    type: "sticker",
                                    sectionId: "search-stickers",
                                    unlocked: r,
                                    locked: o,
                                    layout: p,
                                    toItem: (e, t) => ({ type: "sticker", sticker: e, isLocked: t }),
                                    toRow: (e, t) => ({
                                        kind: "sticker",
                                        items: e,
                                        startIndex: t,
                                        template: p.rowTemplate,
                                    }),
                                });
                                break;
                            case "gif": {
                                let e = c.has(eL),
                                    t = f.length;
                                (e ||
                                    I(
                                        "gif",
                                        a.map((e) => ({ type: "gif", gif: e })),
                                        2,
                                    ),
                                    g.push({
                                        type: "gif",
                                        sectionId: eL,
                                        listbox: "gifs",
                                        isLocked: !1,
                                        rows: e ? [] : [{ kind: "gif", startIndex: t, count: a.length }],
                                        rowHeight: m,
                                        rowGap: 0,
                                        headerHeight: 40,
                                        footerHeight: 0,
                                    }));
                            }
                        }
                    return { items: f, groups: h, searchSections: g };
                })({
                    shownSectionTypes: tT,
                    emojis: ef,
                    lockedEmojis: eh,
                    sendableStickers: e_,
                    lockedStickers: eO,
                    gifItems: ts,
                    collapsedSections: ty,
                    isTabScoped: z,
                    gridWidth: tE,
                    gifHeight: tk?.height ?? 0,
                }),
            [tT, ef, eh, e_, eO, ts, ty, z, tE, tk],
        ),
        tM = ta?.height ?? 0,
        tD = l.useMemo(() => {
            let e = tP.at(-1);
            return null == e ? 0 : Math.max(0, (tn(tP).at(-1) ?? 0) + tt(e) + tg[2] - tM);
        }, [tP, tg, tM]),
        tU = l.useMemo(() => {
            let e = null == th ? -1 : tP.findIndex((e) => e.type === th),
                t = tP.at(-1);
            if (-1 === e || null == t || tM <= 0) return 0;
            let n = tn(tP);
            return Math.max(0, tM - ((n.at(-1) ?? 0) + tt(t) - n[e]) - tg[2]);
        }, [th, tP, tM, tg]),
        tG = l.useRef({ hasJumpTarget: !1, naturalMaxScrollTop: 0, isPastNaturalEnd: !1 });
    l.useLayoutEffect(() => {
        ((tG.current.hasJumpTarget = null != th), (tG.current.naturalMaxScrollTop = tD));
    }, [th, tD]);
    let tF = l.useCallback((e) => {
            tI(e);
            let t = tG.current;
            t.hasJumpTarget &&
                (e > t.naturalMaxScrollTop + 1
                    ? (t.isPastNaturalEnd = !0)
                    : t.isPastNaturalEnd && ((t.isPastNaturalEnd = !1), tf(null)));
        }, []),
        tK = l.useMemo(() => [tg[0], tg[1], tg[2] + tU, tg[3]], [tg, tU]),
        tJ = tw.find((e) => "gif" === e.type)?.start ?? 0,
        tH = l.useMemo(() => {
            let e = new Map();
            return (tL.forEach((t, n) => e.set(eq(t), n)), e);
        }, [tL]);
    (l.useEffect(() => {
        eW(null);
    }, [eo]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eH.getState();
            if (null == e) return;
            let i = tH.get(eq(e));
            null == i ? eW(null) : i !== t && eW(e, i, n);
        }, [tH]));
    let [tV, t$] = l.useState(null),
        tB = (0, j.Mq)({
            pickerIntention: c,
            selectedChannel: a,
            fallbackGuildId: a?.guild_id,
            closePopout: en,
            onSelectEmoji: d?.onSelect ?? eM,
            setUpsellConfigs: ee ?? t$,
            emojiSelectAnalytics: (e, t) => {
                (0, _.Wf)({
                    emoji: e.emoji,
                    location: { ...eu, object: ey.ZSU.EMOJI },
                    searchQuery: eo,
                    isLocked: null != t,
                    intention: c,
                    messageId: el,
                });
            },
        }),
        tW = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tB(
                        {
                            type: j.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eb.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eb.s.SEARCH_RESULTS,
                            subCategory: eb.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: ei },
                    );
                if ("gif" === e.type) {
                    if (null == V) return;
                    let t = ts.indexOf(e.gif);
                    (A.g4({
                        type: ey.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: ts.length,
                        totalResults: ts.length,
                        query: e$,
                        gifId: e.gif.id,
                        location: et,
                    }),
                        V.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == h || null == a) return;
                let i = {
                    type: w.op.STICKER,
                    sticker: e.sticker,
                    category: w.Z2.SEARCH_RESULTS,
                    packId: (0, P.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, D.F)({
                    descriptor: i,
                    currentUser: eg,
                    channel: a,
                    onSelect: () => {
                        ((0, T.nQ)(i, eo, ek), h.onSelect(e.sticker, w.D6.STICKER_PICKER));
                    },
                });
            },
            [tB, ei, h, V, ts, e$, eg, a, eo, ek, et],
        ),
        tz = l.useRef({ items: tL, selectItem: tW });
    l.useLayoutEffect(() => {
        tz.current = { items: tL, selectItem: tW };
    });
    let tZ = l.useCallback((e) => {
            let t = tz.current.items[e];
            null != t && eW(t, e, !0);
        }, []),
        tX = l.useCallback((e, t) => {
            let n = tz.current,
                i = n.items[e];
            null != i && n.selectItem(i, { shiftKey: t.shiftKey });
        }, []),
        tq = (0, m.bG)([N.Ay], () => N.Ay.diversitySurrogate),
        tY = l.useMemo(() => ("" !== tq ? f.A.convert.toCodePoint(tq) : ""), [tq]),
        tQ = K.Sf.useSetting(),
        t0 = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e3,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        surrogateCodePoint: tY,
                        allowAnimatedEmoji: tQ,
                        onInspect: tZ,
                        onSelect: tX,
                    },
                    eX(e),
                ),
            [tY, tQ, tZ, tX],
        ),
        t1 = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e3,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        surrogateCodePoint: tY,
                        allowAnimatedEmoji: tQ,
                        onInspect: tZ,
                        onSelect: tX,
                    },
                    eX(e),
                ),
            [tY, tQ, tZ, tX],
        ),
        t2 = l.useCallback(
            (e, t) => (0, i.jsx)(e5, { sticker: e, index: t, isLocked: !1, onInspect: tZ, onSelect: tX }, e.id),
            [tZ, tX],
        ),
        t3 = l.useCallback(
            (e, t) => (0, i.jsx)(e5, { sticker: e, index: t, isLocked: !0, onInspect: tZ, onSelect: tX }, e.id),
            [tZ, tX],
        ),
        t5 = l.useMemo(() => {
            switch (X) {
                case "emoji": {
                    let e = ef[0] ?? eh[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === ef.length };
                }
                case "sticker": {
                    let e = e_[0] ?? eO[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === e_.length };
                }
                case "gif":
                    return;
            }
        }, [X, ef, eh, e_, eO]),
        t4 = null == t5 ? null : (tH.get(eq(t5)) ?? null);
    l.useLayoutEffect(() => (eH.setState({ defaultIndex: t4 }), () => eH.setState({ defaultIndex: null })), [t4]);
    let t8 = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tL.length - 1, e)),
                    n = tL[t];
                if (null == n) return;
                eW(n, t);
                let i = tl(er.current, t);
                if (null != i) return void i.scrollIntoView({ block: "nearest" });
                let l = (function (e, t) {
                    let n = 0;
                    for (let i of e)
                        for (let e of i.rows) {
                            let i = "gif" === e.kind ? e.count : e.items.length;
                            if (t >= e.startIndex && t < e.startIndex + i) return n;
                            n += 1;
                        }
                    return null;
                })(tP, t);
                null != l &&
                    (to.current?.scrollRowIntoView(l),
                    (function e(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let l = tl(t.current, n);
                            null != l ? l.scrollIntoView({ block: "nearest" }) : i < 10 && e(t, n, i + 1);
                        });
                    })(er, t));
            },
            [tL, tP],
        ),
        t6 = l.useCallback(
            (e, t) => {
                let n = tw.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = tw[n];
                if (null == i) return;
                let l = i.columns,
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void t8(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void t8(i.start + s - l);
                let a = tw[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                t8(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [tw, t8],
        ),
        t7 = l.useCallback(
            (e) => {
                let { focusedIndex: t, defaultIndex: n } = eH.getState(),
                    i = t ?? n;
                switch (e.key) {
                    case eR.dh.ARROW_RIGHT:
                        (e.preventDefault(), t8(null == i ? 0 : i + 1));
                        break;
                    case eR.dh.ARROW_LEFT:
                        (e.preventDefault(), t8(null == i ? 0 : i - 1));
                        break;
                    case eR.dh.ARROW_DOWN:
                        (e.preventDefault(), null == i ? t8(0) : t6(i, 1));
                        break;
                    case eR.dh.ARROW_UP:
                        (e.preventDefault(), null == i ? t8(0) : t6(i, -1));
                        break;
                    case eR.dh.ENTER: {
                        let t = null == i ? t5 : tL[i];
                        if (null == t) return;
                        (e.preventDefault(), tW(t, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tL, t8, t6, tW, t5],
        );
    l.useImperativeHandle(
        es,
        () => ({ handleKeyDown: t7, getScrollerNode: () => to.current?.getScrollerNode() ?? null }),
        [t7],
    );
    let t9 = ep && !eE,
        ne = tb || tR || tO,
        nt = "" !== eo && !ne && !t9;
    ((o =
        "" ===
        (s = tP
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(eG)
            .join(" "))
            ? null
            : s),
        l.useLayoutEffect(() => (eH.setState({ listboxIds: o }), () => eH.setState({ listboxIds: null })), [o]));
    let nn = {
            emoji: eC.intl.string(ex.default["T/w5HF"]),
            sticker: eC.intl.string(ex.default.u3qPjv),
            gif: eC.intl.string(ex.default.uSmpaV),
        },
        ni = {
            emoji: { icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }), label: nn.emoji },
            sticker: { icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }), label: nn.sticker },
            gif: { icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }), label: nn.gif },
        },
        nl = l.useCallback(
            (e, t) => {
                ((tG.current.isPastNaturalEnd = !1), tf({ type: e, query: eo }));
                let n = tP[t];
                if (null != n && ty.has(n.sectionId)) {
                    let e = tP[t + 1],
                        i = e?.isLocked === !0 && e.type === n.type;
                    tC(n.sectionId, t, i ? t + 1 : t);
                }
                return !0;
            },
            [eo, tP, ty, tC],
        ),
        ns = tv
            .filter((e) => ("emoji" === e ? null != d : "sticker" === e ? ep : eF))
            .map((e) => {
                let t = tP.findIndex((t) => t.type === e);
                return { id: e, label: nn[e], icon: ti[e], sectionIndex: -1 === t ? null : t };
            }),
        nr = l.useMemo(
            () =>
                (function (e, t, n, i) {
                    let l = e.at(-1);
                    if (null == l) return null;
                    let s = tn(e),
                        r = (s.at(-1) ?? 0) + tt(l) + e6[2];
                    if (!i && t > 0 && n > 0 && t + n >= r - 1) return l.type;
                    let o = e[0].type;
                    return (
                        e.forEach((e, n) => {
                            s[n] <= t + 8 && (o = e.type);
                        }),
                        o
                    );
                })(tP, tp, ta?.height ?? 0, tU > 0),
            [tP, tp, ta?.height, tU],
        );
    ((t = ne ? td : null),
        (n = eT.eK),
        l.useEffect(() => {
            if (null == t) return;
            let e = `.${CSS.escape(eN.ln)}`,
                i = `.${CSS.escape(ev.yW)}`;
            function l() {
                if (null != t)
                    for (let l of t.querySelectorAll(e)) {
                        let e = (function (e, t) {
                                let n = e.parentElement,
                                    i = n?.nextElementSibling;
                                return (
                                    e.closest(t) ??
                                    n?.querySelector(t) ??
                                    ((0, u.vq)(i, HTMLElement) && i.matches(t) ? i : null)
                                );
                            })(l, i),
                            t = l.getBoundingClientRect().top,
                            s = e?.getBoundingClientRect(),
                            r = null != s && s.top - 44 < l.getBoundingClientRect().bottom;
                        if (null == s || !r || s.bottom <= t) {
                            l.classList.remove(n);
                            continue;
                        }
                        (l.classList.add(n),
                            l.style.setProperty("--custom-nitro-glow-heading-offset", `${t - (s.top - 44)}px`),
                            l.style.setProperty("--custom-nitro-glow-heading-end", `${s.bottom - t}px`));
                    }
            }
            (l(), t.addEventListener("scroll", l, { passive: !0 }));
            let s = new ResizeObserver(l);
            return (
                null != t.firstElementChild && s.observe(t.firstElementChild),
                () => {
                    (t.removeEventListener("scroll", l), s.disconnect());
                }
            );
        }, [t, n]));
    let { imagePool: no, videoPool: na } = (0, R.d5)(),
        nc = l.useMemo(() => ({ root: td, rootMargin: "100% 0px" }), [td]),
        nu = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    s = tP[n],
                    r = s?.rows[l];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, i.jsx)(
                        e8,
                        {
                            gifs: ts,
                            isPending: tr,
                            firstIndex: tJ,
                            layout: tk,
                            imagePool: no,
                            videoPool: na,
                            viewportObserverOptions: nc,
                            onInspect: tZ,
                            onSelect: tX,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? t1 : t0) : null;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? eT.fP : eT.sd,
                        style: { gridTemplateColumns: r.template, height: te(s, l), alignContent: "start" },
                        children:
                            "emoji" === r.kind
                                ? r.items.map((e, t) => o?.(e, r.startIndex + t))
                                : r.items.map((e, t) =>
                                      s.isLocked ? t3(e, r.startIndex + t) : t2(e, r.startIndex + t),
                                  ),
                    },
                    e,
                );
            },
            [tP, ts, tr, tJ, tk, no, na, nc, tZ, tX, t0, t1, t2, t3],
        ),
        nd = l.useMemo(() => tP.map((e) => e.rows.length), [tP]),
        nm = l.useMemo(() => nd.reduce((e, t) => e + t, 0), [nd]),
        nf = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    l = tP[n];
                return null == l ? 0 : te(l, i);
            },
            [tP],
        ),
        nh = l.useCallback((e) => tP[e]?.headerHeight ?? 0, [tP]),
        ng = l.useCallback((e) => tP[e]?.footerHeight ?? 0, [tP]),
        nE = (0, i.jsxs)("div", {
            ref: er,
            id: ew,
            role: "group",
            tabIndex: -1,
            "aria-label": eC.intl.string(ex.default.bGjkAy),
            className: r()(eT.zr, { [eT.xK]: Q }),
            onMouseLeave: ez,
            onMouseMove: eZ,
            children: [
                nt ? (0, i.jsx)(x.A, { className: eT.wV, message: eC.intl.string(ex.default.prSmEH) }) : null,
                ne
                    ? (0, i.jsx)(C.A, {
                          role: "none presentation",
                          className: eT.XG,
                          listPadding: tK,
                          renderRow: nu,
                          renderSection: function (e, t) {
                              var n, l, s;
                              let o = tP[e];
                              if (null == o) return null;
                              let a = ni[o.type],
                                  c = tP[e + 1],
                                  u = c?.isLocked === !0 && c.type === o.type,
                                  d = o.headerHeight > 0;
                              if (o.isLocked) {
                                  let n = eC.intl.string("emoji" === o.type ? ex.default.flJBig : ex.default.ewW6pM);
                                  return (0, i.jsxs)(
                                      "div",
                                      {
                                          role: "group",
                                          "aria-label": n,
                                          [Y.uQ]: e,
                                          className: r()(eT.R_, ev.ES, ev.yW, ev.Mk, tj(o.sectionId), {
                                              [eN.uW]: !z,
                                              [eT.Pk]: z,
                                              [eT.QK]: "opening" === tS(o.sectionId),
                                              [eT.hw]: "closing" === tS(o.sectionId),
                                          }),
                                          children: [
                                              (0, i.jsxs)("div", {
                                                  className: eT.Dq,
                                                  children: [
                                                      o.rows.length > 0
                                                          ? (0, i.jsx)(B.Ay, {
                                                                className: r()(eT.wx, eN.ln, eT.GS, { [eT.a]: z }),
                                                                icon: (0, i.jsx)(I.NitroWheelIcon, {
                                                                    size: "xs",
                                                                    color: "currentColor",
                                                                }),
                                                                children: n,
                                                            })
                                                          : null,
                                                      (0, i.jsx)("div", {
                                                          id: eG(o.listbox),
                                                          role: "listbox",
                                                          "aria-label": n,
                                                          children: t,
                                                      }),
                                                  ],
                                              }),
                                              !z && o.rows.length > 0 ? (0, i.jsx)(W.v, {}) : null,
                                          ],
                                      },
                                      o.listbox,
                                  );
                              }
                              let m = tN(o.sectionId),
                                  f =
                                      "emoji" === o.type
                                          ? ((n = m.className),
                                            (0, i.jsx)(Z.A, {
                                                emojis: [...ef, ...eh].slice(0, 3),
                                                totalCount: ef.length + eh.length,
                                                className: n,
                                            }))
                                          : "sticker" === o.type
                                            ? ((l = m.className),
                                              (0, i.jsx)($.A, {
                                                  items: [...e_, ...eO]
                                                      .slice(0, 3)
                                                      .map((e) =>
                                                          (0, i.jsx)(
                                                              M.A,
                                                              { disableAnimation: !0, size: 20, sticker: e },
                                                              e.id,
                                                          ),
                                                      ),
                                                  totalCount: ek,
                                                  framed: !0,
                                                  className: l,
                                              }))
                                            : ((s = m.className),
                                              ts.length > 0 ? (0, i.jsx)(q.JB, { items: ts, className: s }) : void 0);
                              return (0, i.jsxs)(
                                  "section",
                                  {
                                      role: "group",
                                      [eI]: o.type,
                                      [Y.uQ]: e,
                                      className: r()(eT.uW, tj(o.sectionId), {
                                          [eN.uW]: !z,
                                          [eT.Zd]: d && u && c.rows.length > 0,
                                      }),
                                      "aria-label": a.label,
                                      children: [
                                          d
                                              ? (0, i.jsx)(B.Ay, {
                                                    className: r()(eT.wx, eN.ln, { [eT.a]: z }),
                                                    icon: a.icon,
                                                    ...(z
                                                        ? null
                                                        : {
                                                              isCollapsed: t_(o.sectionId),
                                                              onClick: () => tC(o.sectionId, e, u ? e + 1 : e),
                                                              collapsedPreview: f,
                                                              isPreviewShown: m.isVisible,
                                                          }),
                                                    children: a.label,
                                                })
                                              : null,
                                          "gif" === o.type
                                              ? t
                                              : (0, i.jsx)("div", {
                                                    id: eG(o.listbox),
                                                    role: "listbox",
                                                    "aria-label": a.label,
                                                    children: t,
                                                }),
                                          d && u && c.rows.length > 0
                                              ? (0, i.jsx)("div", {
                                                    className: r()(eT.R_, {
                                                        [eT.q4]: "opening" === tS(o.sectionId),
                                                        [eT.LO]: "closing" === tS(o.sectionId),
                                                    }),
                                                    [Y.zZ]: !0,
                                                    children: (0, i.jsx)(W.p, {}),
                                                })
                                              : null,
                                      ],
                                  },
                                  o.listbox,
                              );
                          },
                          rowCount: nm,
                          rowCountBySection: nd,
                          rowHeight: nf,
                          sectionHeaderHeight: nh,
                          sectionFooterHeight: ng,
                          stickyHeaders: !0,
                          onScroll: tF,
                          onResize: tu,
                          ref: to,
                      })
                    : null,
                (0, i.jsx)(e2, {
                    indexOf: tH,
                    defaultItem: t5 ?? null,
                    channel: a,
                    pickerIntention: c,
                    burstPreviewMessageId: ei && null != el ? el : null,
                }),
                eU ? (0, i.jsx)(G.A, { onUpsellClicked: en }) : null,
                null == ee && tV?.type === j.a2.PREMIUM
                    ? (0, i.jsx)(S.default, {
                          onUpsellClicked: en,
                          emojiDescriptor: tV.emojiDescriptor,
                          pickerIntention: c,
                          analyticsLocation: eu,
                          onClose: () => t$(null),
                          channel: a,
                      })
                    : null,
            ],
        });
    return Q
        ? (0, i.jsxs)(i.Fragment, {
              children: [(0, i.jsx)(ej, { list: to, items: ns, activeId: ne ? nr : null, prepareSection: nl }), nE],
          })
        : nE;
}
