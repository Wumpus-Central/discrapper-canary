(n.d(t, { Ay: () => ts, vm: () => eB }), n(321073), n(134528), n(947204));
var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(732787),
    a = n.n(o),
    c = n(196765),
    u = n(621466),
    d = n(206692),
    m = n(855986),
    f = n(393001),
    g = n(939249),
    h = n(460905),
    E = n(797285),
    p = n(391242),
    I = n(403581),
    A = n(497685),
    y = n(817281),
    x = n(537652),
    S = n(962125),
    C = n(822123),
    _ = n(484333),
    j = n(148361),
    N = n(121681),
    v = n(850992),
    b = n(151271),
    R = n(884037),
    O = n(410558),
    T = n(891090),
    k = n(256449),
    L = n(898578),
    P = n(832628),
    w = n(378058),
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
    X = n(914374),
    Z = n(414603),
    q = n(740527),
    Y = n(182694),
    Q = n(775602),
    ee = n(770335),
    et = n(956396),
    en = n(413599),
    el = n(71393),
    ei = n(531685),
    es = n(400041),
    er = n(974504),
    eo = n(8517),
    ea = n(52743),
    ec = n(888600),
    eu = n(745421),
    ed = n(753670),
    em = n(377912);
let ef = new Set();
function eg(e) {
    let { item: t, channel: n, pickerIntention: i, burstPreviewMessageId: s = null, className: r } = e,
        { item: o, isClosing: a } = (0, em.A)(t?.type === "gif" ? null : t),
        c = o?.type === "emoji" ? o.emoji : null,
        u = o?.type === "sticker" ? o.sticker : null,
        d = (0, m.bG)([el.A], () => (c?.type === ee.i.GUILD ? el.A.getGuild(c.guildId) : null)),
        f = (0, m.bG)([et.A], () => (c?.type === ee.i.PACK ? et.A.getPack(c.packId) : null)),
        g = (0, m.bG)([ei.A], () => ei.A.isFocused()),
        h = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion),
        E = K.Sf.useSetting(),
        p = (0, ec.A)(c),
        I = (0, ed.A)(u);
    if (null == o) return null;
    if ("emoji" === o.type) {
        let e = (0, eo.fZ)(o.emoji, { allowAnimatedEmoji: E, sectionsExpandedFromThreeRows: ef, theme: en.A.theme });
        return (0, l.jsx)(er.Ay, {
            isClosing: a,
            className: r,
            graphicPrimary:
                null != s && null != n
                    ? (0, l.jsx)(
                          ea.A,
                          { emoji: o.emoji, channelId: n.id, messageId: s, isEnabled: !a, children: e },
                          o.emoji.id ?? o.emoji.name,
                      )
                    : e,
            graphicSecondary: null != d ? (0, l.jsx)(es.A, { guild: d, size: 32, shouldAnimate: !h && g }) : null,
            titlePrimary: (0, V.N)(o.emoji),
            titleSecondary: (0, eo.zU)({
                inspectedEmoji: o.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: i,
                guild: d,
                pack: f,
            }),
            isLocked: o.isLocked,
            glowColors: p,
        });
    }
    let { graphic: A, title: y } = (0, eu.s)(o.sticker);
    return (0, l.jsx)(er.Ay, {
        isClosing: a,
        className: r,
        graphicPrimary: (0, l.jsx)(M.A, { isInteracting: !0, size: 40, sticker: o.sticker, disableAnimation: !0 }),
        graphicSecondary: A,
        titlePrimary: o.sticker.name,
        titleSecondary: y,
        isLocked: o.isLocked,
        glowColors: I,
    });
}
var eh = n(212245),
    eE = n(149468),
    ep = n(950979);
let eI = "data-expression-search-section";
function eA(e, t, n, l) {
    e.scrollToSectionTop(n, { animate: !l });
    let i = e.getScrollerNode();
    null != i &&
        (function e(t, n) {
            let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
                i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            requestAnimationFrame(() => {
                let s = t.querySelector(`[${eI}="${n}"]`)?.querySelector('[role="button"]'),
                    r = t.scrollTop === l;
                null != s && r ? s.focus({ preventScroll: !0 }) : i < 90 && e(t, n, t.scrollTop, i + 1);
            });
        })(i, t);
}
var ey = n(652215),
    ex = n(877158),
    eS = n(146587),
    eC = n(480996);
function e_(e) {
    let { list: t, items: n, activeId: s, prepareSection: r } = e,
        o = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion, []),
        { location: a } = (0, eh.p)(),
        c = (0, b.RQ)((e) => e.activeView),
        u = i.useRef(n);
    i.useLayoutEffect(() => {
        u.current = n;
    });
    let d = n.filter((e) => null != e.sectionIndex).length;
    return (0, l.jsx)("div", {
        className: eC.H,
        role: "group",
        "aria-label": eS.intl.string(ex.default.bGjkAy),
        children: n.map((e) => {
            let { id: n, label: i, icon: m, sectionIndex: f } = e;
            return (0, l.jsx)(
                ep.tC,
                {
                    label: i,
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
                                        l = u.current.find((e) => e.id === n)?.sectionIndex;
                                    null != e && null != l && eA(e, n, l, o);
                                }),
                            );
                        }
                    },
                    children: (0, l.jsx)(m, {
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
var ej = n(710790),
    eN = n(524177),
    ev = n(703305),
    eb = n(732139),
    eR = n(650583),
    eO = n(510366),
    eT = n(581184);
let ek = "data-search-index",
    eL = "search-gifs",
    eP = "expression-search-results",
    ew = ["emoji", "sticker", "gif"];
function eM() {}
let eD = new Set();
function eU(e) {
    return `${eP}-${e}`;
}
function eG(e) {
    return `${eP}-${e}`;
}
function eF(e) {
    let { top: t, inlineStart: n, width: l, height: i } = e;
    return { top: t, insetInlineStart: n, width: l, height: i };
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
    i.useLayoutEffect(() => {
        if (e) return (eH.setState({ isFocusedTileMounted: !0 }), () => eH.setState({ isFocusedTileMounted: !1 }));
    }, [e]);
}
function e$(e) {
    return (t) => t.focusedIndex === e || (null == t.focusedIndex && t.defaultIndex === e);
}
function eB() {
    let e = eH((e) => (e.isFocusedTileMounted ? e.focusedIndex : null)),
        t = eH((e) => e.listboxIds);
    return i.useMemo(() => ({ controlsId: t, id: null == e ? null : eU(e) }), [e, t]);
}
function eW(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eH.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function ez() {
    eH.getState().isFromPointer && eW(null);
}
function eX(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${z.se}]`))) ||
        ez();
}
function eZ(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eq(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eZ(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, q.se)(e.gif)}`;
    }
}
let eY = a()(C.bo, 200),
    eQ = a()(C.Wi, 200),
    e0 = a()(T.Qz, 200),
    e1 = a()(T.HA, 200);
function e2(e) {
    let { indexOf: t, defaultItem: n, channel: s, pickerIntention: r, burstPreviewMessageId: o } = e,
        a = eH((e) => e.item),
        c = eH((e) => e.isFromPointer),
        u = (function () {
            let [e, t] = i.useState(!1);
            return (
                i.useEffect(() => {
                    if (e) return;
                    let n = null,
                        l = (e) => {
                            null == n
                                ? (n = { x: e.clientX, y: e.clientY })
                                : (e.clientX !== n.x || e.clientY !== n.y) && t(!0);
                        };
                    return (
                        document.addEventListener("pointermove", l),
                        () => document.removeEventListener("pointermove", l)
                    );
                }, [e]),
                e
            );
        })(),
        d = null != a && t.has(eq(a)) && (u || !c) ? a : null;
    return (0, l.jsx)(eg, { className: eT.qV, item: d ?? n, channel: s, pickerIntention: r, burstPreviewMessageId: o });
}
let e3 = i.memo(function (e) {
        let {
                emoji: t,
                index: n,
                isLocked: i,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
                onInspect: a,
                onSelect: c,
            } = e,
            u = eH(e$(n));
        eV(eH((e) => e.focusedIndex === n));
        let d = (0, V.N)(t);
        return (0, l.jsx)(g.D, {
            [ek]: n,
            id: eU(n),
            role: "option",
            "aria-selected": u,
            className: r()(eT._X, eO._, { [eT.VB]: u }),
            tabIndex: -1,
            "aria-label": i ? `${d}, ${eS.intl.string(ex.default.q1D42l)}` : d,
            onMouseEnter: () => a(n),
            onClick: (e) => c(n, e),
            children: (0, l.jsx)(Z.A, {
                emoji: "defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t,
                size: eb.as.MEDIUM,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
            }),
        });
    }),
    e5 = i.memo(function (e) {
        let { sticker: t, index: n, isLocked: i, onInspect: s, onSelect: o } = e,
            a = eH(e$(n)),
            c = eH((e) => e.focusedIndex === n);
        eV(c);
        let u = (0, M.h)(t);
        return (0, l.jsx)(g.D, {
            [ek]: n,
            id: eU(n),
            role: "option",
            "aria-selected": a,
            className: r()(eT.fo, eO._, { [eT.VB]: a }),
            tabIndex: -1,
            "aria-label": i ? `${u}, ${eS.intl.string(ex.default.q1D42l)}` : u,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            children: (0, l.jsx)(M.A, { sticker: t, size: 96, isInteracting: c, disableAnimation: !c }),
        });
    }),
    e8 = i.memo(function (e) {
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
        let g = i.useRef(null),
            h = (function (e, t) {
                let [n, l] = i.useState(!1);
                return (
                    i.useEffect(() => {
                        let n = e.current;
                        if (null == n) return;
                        let i = (0, d.e)(t);
                        return ((0, d.wB)(i, n, (e) => l(e.isIntersecting)), () => (0, d.$v)(i, n));
                    }, [e, t]),
                    n
                );
            })(g, c),
            E = i.useCallback((e, t, l) => m(n, l), [m, n]);
        return (0, l.jsx)("div", {
            ref: g,
            [ek]: n,
            className: eT.$7,
            style: eF(r),
            onMouseEnter: () => u(n),
            children:
                h || f
                    ? (0, l.jsx)(R.uG, {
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
function e4(e) {
    let {
        gifs: t,
        isPending: n,
        firstIndex: i,
        layout: s,
        imagePool: r,
        videoPool: o,
        viewportObserverOptions: a,
        onInspect: c,
        onSelect: u,
    } = e;
    return (0, l.jsx)("div", {
        id: eG("gifs"),
        role: "listbox",
        "aria-label": eS.intl.string(ex.default.uSmpaV),
        className: eT.p8,
        style: { height: s?.height ?? 0 },
        "data-search-columns": 2,
        children:
            null == s
                ? null
                : n
                  ? s.positions.map((e, t) =>
                        (0, l.jsx)(q.ow, { style: { position: "absolute", ...eF(e) } }, eK[t].key),
                    )
                  : t.map((e, t) =>
                        (0, l.jsx)(
                            e8,
                            {
                                gif: e,
                                index: i + t,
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
    for (let l = 0; l < e.length; l += t) n.push(e.slice(l, l + t));
    return n;
}
function te(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function tt(e) {
    return e.headerHeight + e.rows.reduce((t, n, l) => t + te(e, l), 0) + e.footerHeight;
}
function tn(e) {
    let t = e6[0];
    return e.map((e) => {
        let n = t;
        return ((t += tt(e)), n);
    });
}
let tl = { emoji: h.ReactionIcon, sticker: E.StickerIcon, gif: p.GifIcon };
function ti(e, t) {
    return e?.querySelector(`[${ek}="${t}"]`) ?? null;
}
function ts(e) {
    var t, n;
    let s,
        o,
        {
            channel: a,
            pickerIntention: c,
            config: { emoji: d, stickers: g, gifs: V, isTabScoped: z },
            primaryType: Z,
            hasRail: Q = !1,
            setUpsellConfigs: ee,
            analyticsLocation: et,
            closePopout: en,
            isBurstReaction: el = !1,
            messageId: ei,
            ref: es,
        } = e,
        er = i.useRef(null),
        eo = (0, b.RQ)((e) => e.searchQuery),
        ea = (function (e, t) {
            let n = (0, b.RQ)((e) => e.searchQuery),
                [l, s] = i.useState(() => eJ),
                r = i.useCallback((e) => {
                    ((eJ = e), s(e));
                }, []);
            return (
                i.useEffect(() => {
                    let e = setTimeout(() => r(n), 300 * ("" !== n));
                    return () => clearTimeout(e);
                }, [n, r]),
                i.useEffect(() => {
                    function n(n) {
                        if ("Enter" !== n.key || !(0, u.vq)(n.target, HTMLInputElement) || n.isComposing) return;
                        let l = e.current?.closest('[role="dialog"]');
                        if (null == l || !l.contains(n.target)) return;
                        let i = b.RQ.getState().searchQuery;
                        i === eJ || (r(i), "gif" === t && (n.preventDefault(), n.stopPropagation()));
                    }
                    return (
                        document.addEventListener("keydown", n, !0),
                        () => document.removeEventListener("keydown", n, !0)
                    );
                }, [e, t, r]),
                "" === n ? "" : l
            );
        })(er, Z),
        ec = (0, b.RQ)((e) => e.isSearchSuggestion),
        eu = i.useMemo(() => ({ ...et, section: ey.JJy.EMOJI_PICKER_POPOUT }), [et]),
        ed = null != d,
        em = (0, C.sL)(ed ? eo : "", a, c),
        ef = i.useMemo(() => em?.unlocked ?? [], [em]),
        eg = i.useMemo(() => em?.locked ?? [], [em]);
    (0, k.XQ)();
    let eh = (0, m.bG)([J.default], () => J.default.getCurrentUser()),
        eE = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        ep = null != g,
        eA = i.useMemo(() => (ep && eE ? (0, U.y)(eo, eh, a) : null), [ep, eE, eo, eh, a]),
        eC = i.useMemo(() => eA?.sendable ?? [], [eA]),
        eO = i.useMemo(() => eA?.sendableWithPremium ?? [], [eA]),
        ek = eC.length + eO.length,
        eU = (0, O.P)((e) => e.showPremiumUpsell),
        eF = null != V,
        eV = (0, m.bG)([H.A], () => H.A.getQuery());
    (i.useEffect(() => {
        eF && "" !== ea && eV !== ea && A.$P(ea, ey.dD.SEARCH, !1, void 0, et);
    }, [eF, ea, eV, et]),
        i.useEffect(() => {
            eF && (0, ej.X)({ trackOpened: !1 });
        }, [eF]));
    let e$ = (0, m.bG)([H.A], () => H.A.getResultQuery()),
        eB = (0, m.bG)([H.A], () => H.A.getResultItems()),
        e8 = eF && e$ !== eo,
        ts = i.useMemo(() => (eF ? eB : []), [eF, eB]),
        tr = e8 && 0 === ts.length;
    (i.useEffect(() => {
        null == v.Om.getAnalyticsId() && (0, C.V$)({ intention: c, location: eu });
    }, [c, eu]),
        i.useEffect(() => {
            if ("" === eo || !ed) return;
            let e = v.Om.getAnalyticsId();
            ef.length + eg.length === 0
                ? eY({ location: eu, searchQuery: eo, intention: c, loadId: e })
                : eQ({
                      totalResults: ef.length + eg.length,
                      numEmojiLocked: eg.length,
                      location: eu,
                      searchQuery: eo,
                      intention: c,
                      loadId: e,
                  });
        }, [eo, ed, ef.length, eg.length, eu, c]),
        i.useEffect(() => {
            "" !== eo && null != eA && (0 === ek ? e0(eo) : e1(eo, ek, ec));
        }, [eo, eA, ek, ec]),
        i.useEffect(
            () => () => {
                (eY.cancel(), eQ.cancel(), e0.cancel(), e1.cancel(), eW(null));
            },
            [],
        ));
    let to = i.useRef(null),
        [ta, tc] = i.useState(null),
        tu = i.useCallback((e) => {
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
    i.useLayoutEffect(() => {
        to.current?.scrollToSync(0);
    }, [eo]);
    let [tm, tf] = i.useState(null),
        tg = tm?.query === eo ? tm.type : null,
        th = Q ? e7 : e6,
        tE = Math.max(0, (ta?.width ?? 0) - th[3] - th[1]),
        [tp, tI] = i.useState(0),
        tA = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        ty = i.useMemo(() => (z ? eD : new Set(tA)), [z, tA]),
        tx = i.useCallback((e) => {
            y.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tS,
            isHeaderCollapsed: tC,
            getSectionClassName: t_,
            getSectionTransition: tj,
            getPreview: tN,
        } = (0, Y.Ay)({ listRef: to, collapsedSections: ty, setCollapsedSections: tx }),
        tv = i.useMemo(() => [Z, ...ew.filter((e) => e !== Z)], [Z]),
        tb = ef.length > 0 || eg.length > 0,
        tR = eC.length + eO.length > 0,
        tO = eF && (e8 || ts.length > 0),
        tT = i.useMemo(() => tv.filter((e) => ("emoji" === e ? tb : "sticker" === e ? tR : tO)), [tv, tb, tR, tO]),
        tk = i.useMemo(() => {
            var e;
            let t, n;
            return tE > 0
                ? ((e = tr ? eK : ts),
                  (t = (tE - 8 - q.j$) / 2),
                  (n = [, ,].fill(0)),
                  {
                      positions: e.map((e, l) => {
                          let i = l % 2,
                              s = e.width > 0 ? Math.round((t * e.height) / e.width) : t,
                              r = { top: n[i], inlineStart: i * (t + q.j$), width: t, height: s };
                          return ((n[i] += s + q.j$), r);
                      }),
                      height: Math.max(0, Math.max(...n) - q.j$),
                  })
                : null;
        }, [tE, tr, ts]),
        {
            items: tL,
            groups: tP,
            searchSections: tw,
        } = i.useMemo(
            () =>
                (function (e) {
                    let t,
                        n,
                        {
                            shownSectionTypes: l,
                            emojis: i,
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
                        g = [],
                        h = [],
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
                            (g.push({ type: e, start: f.length, count: t.length, columns: n }), f.push(...t));
                    }
                    function A(e) {
                        let { type: t, sectionId: n, unlocked: l, locked: i, layout: s, toItem: r, toRow: o } = e,
                            a = "emoji" === t ? "emoji" : "stickers",
                            d = "emoji" === t ? "emoji-locked" : "stickers-locked",
                            m = c.has(n),
                            g = !m && i.length > 0,
                            E = !u || l.length > 0,
                            p = f.length;
                        m ||
                            I(
                                t,
                                l.map((e) => r(e, !1)),
                                s.columns,
                            );
                        let A = f.length;
                        (m ||
                            I(
                                t,
                                i.map((e) => r(e, !0)),
                                s.columns,
                            ),
                            h.push({
                                type: t,
                                sectionId: n,
                                listbox: a,
                                isLocked: !1,
                                rows: m ? [] : e9(l, s.columns).map((e, t) => o(e, p + t * s.columns)),
                                rowHeight: s.rowPitch,
                                rowGap: s.rowGap,
                                headerHeight: 40 * !!E,
                                footerHeight: E && g ? 41 : 0,
                            }),
                            i.length > 0 &&
                                h.push({
                                    type: t,
                                    sectionId: n,
                                    listbox: d,
                                    isLocked: !0,
                                    rows: g ? e9(i, s.columns).map((e, t) => o(e, A + t * s.columns)) : [],
                                    rowHeight: s.rowPitch,
                                    rowGap: s.rowGap,
                                    headerHeight: 40 * !!g,
                                    footerHeight: g ? (u ? 16 : 33) : 0,
                                }));
                    }
                    for (let e of l)
                        switch (e) {
                            case "emoji":
                                A({
                                    type: "emoji",
                                    sectionId: "search-emoji",
                                    unlocked: i,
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
                                    h.push({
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
                    return { items: f, groups: g, searchSections: h };
                })({
                    shownSectionTypes: tT,
                    emojis: ef,
                    lockedEmojis: eg,
                    sendableStickers: eC,
                    lockedStickers: eO,
                    gifItems: ts,
                    collapsedSections: ty,
                    isTabScoped: z,
                    gridWidth: tE,
                    gifHeight: tk?.height ?? 0,
                }),
            [tT, ef, eg, eC, eO, ts, ty, z, tE, tk],
        ),
        tM = ta?.height ?? 0,
        tD = i.useMemo(() => {
            let e = tw.at(-1);
            return null == e ? 0 : Math.max(0, (tn(tw).at(-1) ?? 0) + tt(e) + th[2] - tM);
        }, [tw, th, tM]),
        tU = i.useMemo(() => {
            let e = null == tg ? -1 : tw.findIndex((e) => e.type === tg),
                t = tw.at(-1);
            if (-1 === e || null == t || tM <= 0) return 0;
            let n = tn(tw);
            return Math.max(0, tM - ((n.at(-1) ?? 0) + tt(t) - n[e]) - th[2]);
        }, [tg, tw, tM, th]),
        tG = i.useRef({ hasJumpTarget: !1, naturalMaxScrollTop: 0, isPastNaturalEnd: !1 });
    i.useLayoutEffect(() => {
        ((tG.current.hasJumpTarget = null != tg), (tG.current.naturalMaxScrollTop = tD));
    }, [tg, tD]);
    let tF = i.useCallback((e) => {
            tI(e);
            let t = tG.current;
            t.hasJumpTarget &&
                (e > t.naturalMaxScrollTop + 1
                    ? (t.isPastNaturalEnd = !0)
                    : t.isPastNaturalEnd && ((t.isPastNaturalEnd = !1), tf(null)));
        }, []),
        tK = i.useMemo(() => [th[0], th[1], th[2] + tU, th[3]], [th, tU]),
        tJ = tP.find((e) => "gif" === e.type)?.start ?? 0,
        tH = i.useMemo(() => {
            let e = new Map();
            return (tL.forEach((t, n) => e.set(eq(t), n)), e);
        }, [tL]);
    (i.useEffect(() => {
        eW(null);
    }, [eo]),
        i.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eH.getState();
            if (null == e) return;
            let l = tH.get(eq(e));
            null == l ? eW(null) : l !== t && eW(e, l, n);
        }, [tH]));
    let [tV, t$] = i.useState(null),
        tB = (0, _.Mq)({
            pickerIntention: c,
            selectedChannel: a,
            fallbackGuildId: a?.guild_id,
            closePopout: en,
            onSelectEmoji: d?.onSelect ?? eM,
            setUpsellConfigs: ee ?? t$,
            emojiSelectAnalytics: (e, t) => {
                (0, C.Wf)({
                    emoji: e.emoji,
                    location: { ...eu, object: ey.ZSU.EMOJI },
                    searchQuery: eo,
                    isLocked: null != t,
                    intention: c,
                    messageId: ei,
                });
            },
        }),
        tW = i.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tB(
                        {
                            type: _.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eb.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eb.s.SEARCH_RESULTS,
                            subCategory: eb.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: el },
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
                if (null == g || null == a) return;
                let l = {
                    type: P.op.STICKER,
                    sticker: e.sticker,
                    category: P.Z2.SEARCH_RESULTS,
                    packId: (0, w.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, D.F)({
                    descriptor: l,
                    currentUser: eh,
                    channel: a,
                    onSelect: () => {
                        ((0, T.nQ)(l, eo, ek), g.onSelect(e.sticker, P.D6.STICKER_PICKER));
                    },
                });
            },
            [tB, el, g, V, ts, e$, eh, a, eo, ek, et],
        ),
        tz = i.useRef({ items: tL, selectItem: tW });
    i.useLayoutEffect(() => {
        tz.current = { items: tL, selectItem: tW };
    });
    let tX = i.useCallback((e) => {
            let t = tz.current.items[e];
            null != t && eW(t, e, !0);
        }, []),
        tZ = i.useCallback((e, t) => {
            let n = tz.current,
                l = n.items[e];
            null != l && n.selectItem(l, { shiftKey: t.shiftKey });
        }, []),
        tq = (0, m.bG)([N.Ay], () => N.Ay.diversitySurrogate),
        tY = i.useMemo(() => ("" !== tq ? f.A.convert.toCodePoint(tq) : ""), [tq]),
        tQ = K.Sf.useSetting(),
        t0 = i.useCallback(
            (e, t) =>
                (0, l.jsx)(
                    e3,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        surrogateCodePoint: tY,
                        allowAnimatedEmoji: tQ,
                        onInspect: tX,
                        onSelect: tZ,
                    },
                    eZ(e),
                ),
            [tY, tQ, tX, tZ],
        ),
        t1 = i.useCallback(
            (e, t) =>
                (0, l.jsx)(
                    e3,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        surrogateCodePoint: tY,
                        allowAnimatedEmoji: tQ,
                        onInspect: tX,
                        onSelect: tZ,
                    },
                    eZ(e),
                ),
            [tY, tQ, tX, tZ],
        ),
        t2 = i.useCallback(
            (e, t) => (0, l.jsx)(e5, { sticker: e, index: t, isLocked: !1, onInspect: tX, onSelect: tZ }, e.id),
            [tX, tZ],
        ),
        t3 = i.useCallback(
            (e, t) => (0, l.jsx)(e5, { sticker: e, index: t, isLocked: !0, onInspect: tX, onSelect: tZ }, e.id),
            [tX, tZ],
        ),
        t5 = i.useMemo(() => {
            switch (Z) {
                case "emoji": {
                    let e = ef[0] ?? eg[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === ef.length };
                }
                case "sticker": {
                    let e = eC[0] ?? eO[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === eC.length };
                }
                case "gif":
                    return;
            }
        }, [Z, ef, eg, eC, eO]),
        t8 = null == t5 ? null : (tH.get(eq(t5)) ?? null);
    i.useLayoutEffect(() => (eH.setState({ defaultIndex: t8 }), () => eH.setState({ defaultIndex: null })), [t8]);
    let t4 = i.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tL.length - 1, e)),
                    n = tL[t];
                if (null == n) return;
                eW(n, t);
                let l = ti(er.current, t);
                if (null != l) return void l.scrollIntoView({ block: "nearest" });
                let i = (function (e, t) {
                    let n = 0;
                    for (let l of e)
                        for (let e of l.rows) {
                            let l = "gif" === e.kind ? e.count : e.items.length;
                            if (t >= e.startIndex && t < e.startIndex + l) return n;
                            n += 1;
                        }
                    return null;
                })(tw, t);
                null != i &&
                    (to.current?.scrollRowIntoView(i),
                    (function e(t, n) {
                        let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let i = ti(t.current, n);
                            null != i ? i.scrollIntoView({ block: "nearest" }) : l < 10 && e(t, n, l + 1);
                        });
                    })(er, t));
            },
            [tL, tw],
        ),
        t6 = i.useCallback(
            (e, t) => {
                let n = tP.findIndex((t) => e >= t.start && e < t.start + t.count),
                    l = tP[n];
                if (null == l) return;
                let i = l.columns,
                    s = e - l.start,
                    r = Math.floor(s / i),
                    o = Math.floor((l.count - 1) / i);
                if (1 === t && r < o) return void t4(l.start + Math.min(s + i, l.count - 1));
                if (-1 === t && r > 0) return void t4(l.start + s - i);
                let a = tP[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                t4(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % i, c - 1), a.count - 1));
            },
            [tP, t4],
        ),
        t7 = i.useCallback(
            (e) => {
                let { focusedIndex: t, defaultIndex: n } = eH.getState(),
                    l = t ?? n;
                switch (e.key) {
                    case eR.dh.ARROW_RIGHT:
                        (e.preventDefault(), t4(null == l ? 0 : l + 1));
                        break;
                    case eR.dh.ARROW_LEFT:
                        (e.preventDefault(), t4(null == l ? 0 : l - 1));
                        break;
                    case eR.dh.ARROW_DOWN:
                        (e.preventDefault(), null == l ? t4(0) : t6(l, 1));
                        break;
                    case eR.dh.ARROW_UP:
                        (e.preventDefault(), null == l ? t4(0) : t6(l, -1));
                        break;
                    case eR.dh.ENTER: {
                        let t = null == l ? t5 : tL[l];
                        if (null == t) return;
                        (e.preventDefault(), tW(t, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tL, t4, t6, tW, t5],
        );
    i.useImperativeHandle(
        es,
        () => ({ handleKeyDown: t7, getScrollerNode: () => to.current?.getScrollerNode() ?? null }),
        [t7],
    );
    let t9 = ep && !eE,
        ne = tb || tR || tO,
        nt = "" !== eo && !ne && !t9;
    ((o =
        "" ===
        (s = tw
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(eG)
            .join(" "))
            ? null
            : s),
        i.useLayoutEffect(() => (eH.setState({ listboxIds: o }), () => eH.setState({ listboxIds: null })), [o]));
    let nn = {
            emoji: eS.intl.string(ex.default["T/w5HF"]),
            sticker: eS.intl.string(ex.default.u3qPjv),
            gif: eS.intl.string(ex.default.uSmpaV),
        },
        nl = {
            emoji: { icon: (0, l.jsx)(h.ReactionIcon, { size: "xs", color: "currentColor" }), label: nn.emoji },
            sticker: { icon: (0, l.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }), label: nn.sticker },
            gif: { icon: (0, l.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }), label: nn.gif },
        },
        ni = i.useCallback(
            (e, t) => {
                ((tG.current.isPastNaturalEnd = !1), tf({ type: e, query: eo }));
                let n = tw[t];
                if (null != n && ty.has(n.sectionId)) {
                    let e = tw[t + 1],
                        l = e?.isLocked === !0 && e.type === n.type;
                    tS(n.sectionId, t, l ? t + 1 : t);
                }
                return !0;
            },
            [eo, tw, ty, tS],
        ),
        ns = tv
            .filter((e) => ("emoji" === e ? null != d : "sticker" === e ? ep : eF))
            .map((e) => {
                let t = tw.findIndex((t) => t.type === e);
                return { id: e, label: nn[e], icon: tl[e], sectionIndex: -1 === t ? null : t };
            }),
        nr = i.useMemo(
            () =>
                (function (e, t, n, l) {
                    let i = e.at(-1);
                    if (null == i) return null;
                    let s = tn(e),
                        r = (s.at(-1) ?? 0) + tt(i) + e6[2];
                    if (!l && t > 0 && n > 0 && t + n >= r - 1) return i.type;
                    let o = e[0].type;
                    return (
                        e.forEach((e, n) => {
                            s[n] <= t + 8 && (o = e.type);
                        }),
                        o
                    );
                })(tw, tp, ta?.height ?? 0, tU > 0),
            [tw, tp, ta?.height, tU],
        );
    ((t = ne ? td : null),
        (n = eT.eK),
        i.useEffect(() => {
            if (null == t) return;
            let e = `.${CSS.escape(eN.ln)}`,
                l = `.${CSS.escape(ev.yW)}`;
            function i() {
                if (null != t)
                    for (let i of t.querySelectorAll(e)) {
                        let e = (function (e, t) {
                                let n = e.parentElement,
                                    l = n?.nextElementSibling;
                                return (
                                    e.closest(t) ??
                                    n?.querySelector(t) ??
                                    ((0, u.vq)(l, HTMLElement) && l.matches(t) ? l : null)
                                );
                            })(i, l),
                            t = i.getBoundingClientRect().top,
                            s = e?.getBoundingClientRect(),
                            r = null != s && s.top - 44 < i.getBoundingClientRect().bottom;
                        if (null == s || !r || s.bottom <= t) {
                            i.classList.remove(n);
                            continue;
                        }
                        (i.classList.add(n),
                            i.style.setProperty("--custom-nitro-glow-heading-offset", `${t - (s.top - 44)}px`),
                            i.style.setProperty("--custom-nitro-glow-heading-end", `${s.bottom - t}px`));
                    }
            }
            (i(), t.addEventListener("scroll", i, { passive: !0 }));
            let s = new ResizeObserver(i);
            return (
                null != t.firstElementChild && s.observe(t.firstElementChild),
                () => {
                    (t.removeEventListener("scroll", i), s.disconnect());
                }
            );
        }, [t, n]));
    let { imagePool: no, videoPool: na } = (0, R.d5)(),
        nc = i.useMemo(() => ({ root: td, rootMargin: "100% 0px" }), [td]),
        nu = i.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    s = tw[n],
                    r = s?.rows[i];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, l.jsx)(
                        e4,
                        {
                            gifs: ts,
                            isPending: tr,
                            firstIndex: tJ,
                            layout: tk,
                            imagePool: no,
                            videoPool: na,
                            viewportObserverOptions: nc,
                            onInspect: tX,
                            onSelect: tZ,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? t1 : t0) : null;
                return (0, l.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? eT.fP : eT.sd,
                        style: { gridTemplateColumns: r.template, height: te(s, i), alignContent: "start" },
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
            [tw, ts, tr, tJ, tk, no, na, nc, tX, tZ, t0, t1, t2, t3],
        ),
        nd = i.useMemo(() => tw.map((e) => e.rows.length), [tw]),
        nm = i.useMemo(() => nd.reduce((e, t) => e + t, 0), [nd]),
        nf = i.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    i = tw[n];
                return null == i ? 0 : te(i, l);
            },
            [tw],
        ),
        ng = i.useCallback((e) => tw[e]?.headerHeight ?? 0, [tw]),
        nh = i.useCallback((e) => tw[e]?.footerHeight ?? 0, [tw]),
        nE = (0, l.jsxs)("div", {
            ref: er,
            id: eP,
            role: "group",
            tabIndex: -1,
            "aria-label": eS.intl.string(ex.default.bGjkAy),
            className: r()(eT.zr, { [eT.xK]: Q }),
            onMouseLeave: ez,
            onMouseMove: eX,
            children: [
                nt ? (0, l.jsx)(x.A, { className: eT.wV, message: eS.intl.string(ex.default.prSmEH) }) : null,
                ne
                    ? (0, l.jsx)(S.A, {
                          role: "none presentation",
                          className: eT.XG,
                          listPadding: tK,
                          renderRow: nu,
                          renderSection: function (e, t) {
                              var n, i, s;
                              let o = tw[e];
                              if (null == o) return null;
                              let a = nl[o.type],
                                  c = tw[e + 1],
                                  u = c?.isLocked === !0 && c.type === o.type,
                                  d = o.headerHeight > 0;
                              if (o.isLocked) {
                                  let n = eS.intl.string("emoji" === o.type ? ex.default.flJBig : ex.default.ewW6pM);
                                  return (0, l.jsxs)(
                                      "div",
                                      {
                                          role: "group",
                                          "aria-label": n,
                                          [Y.uQ]: e,
                                          className: r()(eT.R_, ev.ES, ev.yW, ev.Mk, t_(o.sectionId), {
                                              [eN.uW]: !z,
                                              [eT.Pk]: z,
                                              [eT.QK]: "opening" === tj(o.sectionId),
                                              [eT.hw]: "closing" === tj(o.sectionId),
                                          }),
                                          children: [
                                              (0, l.jsxs)("div", {
                                                  className: eT.Dq,
                                                  children: [
                                                      o.rows.length > 0
                                                          ? (0, l.jsx)(B.Ay, {
                                                                className: r()(eT.wx, eN.ln, eT.GS, { [eT.a]: z }),
                                                                icon: (0, l.jsx)(I.NitroWheelIcon, {
                                                                    size: "xs",
                                                                    color: "currentColor",
                                                                }),
                                                                children: n,
                                                            })
                                                          : null,
                                                      (0, l.jsx)("div", {
                                                          id: eG(o.listbox),
                                                          role: "listbox",
                                                          "aria-label": n,
                                                          children: t,
                                                      }),
                                                  ],
                                              }),
                                              !z && o.rows.length > 0 ? (0, l.jsx)(W.v, {}) : null,
                                          ],
                                      },
                                      o.listbox,
                                  );
                              }
                              let m = tN(o.sectionId),
                                  f =
                                      "emoji" === o.type
                                          ? ((n = m.className),
                                            (0, l.jsx)(X.A, {
                                                emojis: [...ef, ...eg].slice(0, 3),
                                                totalCount: ef.length + eg.length,
                                                className: n,
                                            }))
                                          : "sticker" === o.type
                                            ? ((i = m.className),
                                              (0, l.jsx)($.A, {
                                                  items: [...eC, ...eO]
                                                      .slice(0, 3)
                                                      .map((e) =>
                                                          (0, l.jsx)(
                                                              M.A,
                                                              { disableAnimation: !0, size: 20, sticker: e },
                                                              e.id,
                                                          ),
                                                      ),
                                                  totalCount: ek,
                                                  framed: !0,
                                                  className: i,
                                              }))
                                            : ((s = m.className),
                                              ts.length > 0 ? (0, l.jsx)(q.JB, { items: ts, className: s }) : void 0);
                              return (0, l.jsxs)(
                                  "section",
                                  {
                                      role: "group",
                                      [eI]: o.type,
                                      [Y.uQ]: e,
                                      className: r()(eT.uW, t_(o.sectionId), {
                                          [eN.uW]: !z,
                                          [eT.Zd]: d && u && c.rows.length > 0,
                                      }),
                                      "aria-label": a.label,
                                      children: [
                                          d
                                              ? (0, l.jsx)(B.Ay, {
                                                    className: r()(eT.wx, eN.ln, { [eT.a]: z }),
                                                    icon: a.icon,
                                                    ...(z
                                                        ? null
                                                        : {
                                                              isCollapsed: tC(o.sectionId),
                                                              onClick: () => tS(o.sectionId, e, u ? e + 1 : e),
                                                              collapsedPreview: f,
                                                              isPreviewShown: m.isVisible,
                                                          }),
                                                    children: a.label,
                                                })
                                              : null,
                                          "gif" === o.type
                                              ? t
                                              : (0, l.jsx)("div", {
                                                    id: eG(o.listbox),
                                                    role: "listbox",
                                                    "aria-label": a.label,
                                                    children: t,
                                                }),
                                          d && u && c.rows.length > 0
                                              ? (0, l.jsx)("div", {
                                                    className: r()(eT.R_, {
                                                        [eT.q4]: "opening" === tj(o.sectionId),
                                                        [eT.LO]: "closing" === tj(o.sectionId),
                                                    }),
                                                    [Y.zZ]: !0,
                                                    children: (0, l.jsx)(W.p, {}),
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
                          sectionHeaderHeight: ng,
                          sectionFooterHeight: nh,
                          stickyHeaders: !0,
                          onScroll: tF,
                          onResize: tu,
                          ref: to,
                      })
                    : null,
                (0, l.jsx)(e2, {
                    indexOf: tH,
                    defaultItem: t5 ?? null,
                    channel: a,
                    pickerIntention: c,
                    burstPreviewMessageId: el && null != ei ? ei : null,
                }),
                eU ? (0, l.jsx)(G.A, { onUpsellClicked: en }) : null,
                null == ee && tV?.type === _.a2.PREMIUM
                    ? (0, l.jsx)(j.default, {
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
        ? (0, l.jsxs)(l.Fragment, {
              children: [(0, l.jsx)(e_, { list: to, items: ns, activeId: ne ? nr : null, prepareSection: ni }), nE],
          })
        : nE;
}
