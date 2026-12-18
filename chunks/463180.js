(n.d(t, { Ay: () => tm, vm: () => eY }), n(321073), n(134528), n(947204));
var i = n(477900),
    l = n(582128),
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
    A = n(442433),
    y = n(497685),
    x = n(817281),
    S = n(537652),
    j = n(775602),
    C = n(962125),
    _ = n(822123),
    N = n(484333),
    v = n(148361),
    b = n(121681),
    R = n(770335),
    O = n(7584),
    T = n(850992),
    k = n(151271),
    L = n(60587),
    P = n(884037),
    w = n(147421),
    M = n(410558),
    D = n(631576),
    U = n(891090),
    G = n(256449),
    F = n(898578),
    K = n(832628),
    J = n(378058),
    H = n(148355),
    V = n(172552),
    $ = n(633014),
    B = n(984539),
    W = n(964404),
    z = n(253932),
    X = n(287809),
    Z = n(821102),
    q = n(690521),
    Y = n(415078),
    Q = n(546117),
    ee = n(37925),
    et = n(126136),
    en = n(914374),
    ei = n(414603),
    el = n(740527),
    es = n(182694),
    er = n(554375),
    eo = n(956396),
    ea = n(413599),
    ec = n(71393),
    eu = n(531685),
    ed = n(400041),
    em = n(974504),
    ef = n(8517),
    eg = n(52743),
    eh = n(888600),
    eE = n(745421),
    ep = n(753670),
    eI = n(377912);
let eA = new Set();
function ey(e) {
    let { item: t, channel: n, pickerIntention: l, burstPreviewMessageId: s = null, className: r } = e,
        { item: o, isClosing: a } = (0, eI.A)(t?.type === "gif" ? null : t),
        c = o?.type === "emoji" ? o.emoji : null,
        u = o?.type === "sticker" ? o.sticker : null,
        d = (0, m.bG)([ec.A], () => (c?.type === R.i.GUILD ? ec.A.getGuild(c.guildId) : null)),
        f = (0, m.bG)([eo.A], () => (c?.type === R.i.PACK ? eo.A.getPack(c.packId) : null)),
        g = (0, m.bG)([eu.A], () => eu.A.isFocused()),
        h = (0, m.bG)([j.Ay], () => j.Ay.useReducedMotion),
        E = z.Sf.useSetting(),
        p = (0, eh.A)(c),
        I = (0, _.O7)(n?.guild_id, c),
        A = (0, G.ln)(),
        y = (0, ep.A)(u);
    if (null == o) return null;
    if ("emoji" === o.type) {
        let e = (0, ef.fZ)(o.emoji, { allowAnimatedEmoji: E, sectionsExpandedFromThreeRows: eA, theme: ea.A.theme });
        return (0, i.jsx)(em.Ay, {
            isClosing: a,
            className: r,
            graphicPrimary:
                null != s && null != n
                    ? (0, i.jsx)(
                          eg.A,
                          { emoji: o.emoji, channelId: n.id, messageId: s, isEnabled: !a, children: e },
                          o.emoji.id ?? o.emoji.name,
                      )
                    : e,
            graphicSecondary: null != d ? (0, i.jsx)(ed.A, { guild: d, size: 32, shouldAnimate: !h && g }) : null,
            titlePrimary: (0, q.N)(o.emoji),
            titleSecondary: (0, ef.zU)({
                inspectedEmoji: o.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: l,
                guild: d,
                pack: f,
            }),
            isFavorite: I,
            favoriteKey: (0, er.oF)(o.emoji),
            isLocked: o.isLocked,
            glowColors: p,
        });
    }
    let { graphic: x, title: S } = (0, eE.s)(o.sticker);
    return (0, i.jsx)(em.Ay, {
        isClosing: a,
        className: r,
        graphicPrimary: (0, i.jsx)(H.A, { isInteracting: !0, size: 40, sticker: o.sticker, disableAnimation: !0 }),
        graphicSecondary: x,
        titlePrimary: o.sticker.name,
        titleSecondary: S,
        isFavorite: A.includes(o.sticker.id),
        favoriteKey: o.sticker.id,
        isLocked: o.isLocked,
        glowColors: y,
    });
}
var ex = n(212245),
    eS = n(149468),
    ej = n(950979);
let eC = "data-expression-search-section";
function e_(e, t, n, i) {
    e.scrollToSectionTop(n, { animate: !i });
    let l = e.getScrollerNode();
    null != l &&
        (function e(t, n) {
            let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
                l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            requestAnimationFrame(() => {
                let s = t.querySelector(`[${eC}="${n}"]`)?.querySelector('[role="button"]'),
                    r = t.scrollTop === i;
                null != s && r ? s.focus({ preventScroll: !0 }) : l < 90 && e(t, n, t.scrollTop, l + 1);
            });
        })(l, t);
}
var eN = n(652215),
    ev = n(877158),
    eb = n(146587),
    eR = n(480996);
function eO(e) {
    let { list: t, items: n, activeId: s, prepareSection: r } = e,
        o = (0, m.bG)([j.Ay], () => j.Ay.useReducedMotion, []),
        { location: a } = (0, ex.p)(),
        c = (0, k.RQ)((e) => e.activeView),
        u = l.useRef(n);
    l.useLayoutEffect(() => {
        u.current = n;
    });
    let d = n.filter((e) => null != e.sectionIndex).length;
    return (0, i.jsx)("div", {
        className: eR.H,
        role: "group",
        "aria-label": eb.intl.string(ev.default.bGjkAy),
        children: n.map((e) => {
            let { id: n, label: l, icon: m, sectionIndex: f } = e;
            return (0, i.jsx)(
                ej.tC,
                {
                    label: l,
                    isGlyph: !0,
                    isSelected: n === s,
                    isDisabled: null == f,
                    onClick: () => {
                        let e = t.current;
                        if (null != e && null != f) {
                            if (
                                (eS.Ay.trackWithMetadata(eN.HAw.EXPRESSION_PICKER_SEARCH_SECTION_JUMPED, {
                                    location: a,
                                    section: n,
                                    from_tab: c,
                                    num_sections: d,
                                }),
                                r?.(n, f) !== !0)
                            )
                                return void e_(e, n, f, o);
                            requestAnimationFrame(() =>
                                requestAnimationFrame(() => {
                                    let e = t.current,
                                        i = u.current.find((e) => e.id === n)?.sectionIndex;
                                    null != e && null != i && e_(e, n, i, o);
                                }),
                            );
                        }
                    },
                    children: (0, i.jsx)(m, {
                        size: "custom",
                        color: "currentColor",
                        className: ej.FB.categoryIcon,
                        height: 20,
                        width: 20,
                    }),
                },
                n,
            );
        }),
    });
}
var eT = n(710790),
    ek = n(524177),
    eL = n(703305),
    eP = n(732139),
    ew = n(650583),
    eM = n(510366),
    eD = n(581184);
let eU = "data-search-index",
    eG = "search-gifs",
    eF = "expression-search-results",
    eK = ["emoji", "sticker", "gif"];
function eJ() {}
let eH = new Set();
function eV(e) {
    return `${eF}-${e}`;
}
function e$(e) {
    return `${eF}-${e}`;
}
function eB(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eW = el.WZ.slice(0, 6).map((e, t) => ({ key: `${eG}:skeleton:${t}`, width: 100, height: e })),
    ez = "";
k.RQ.subscribe((e) => {
    "" === e.searchQuery && (ez = "");
});
let eX = (0, c.v)(() => ({
    item: null,
    focusedIndex: null,
    defaultIndex: null,
    isFocusedTileMounted: !1,
    isFromPointer: !1,
    listboxIds: null,
}));
function eZ(e) {
    l.useLayoutEffect(() => {
        if (e) return (eX.setState({ isFocusedTileMounted: !0 }), () => eX.setState({ isFocusedTileMounted: !1 }));
    }, [e]);
}
function eq(e) {
    return (t) => t.focusedIndex === e || (null == t.focusedIndex && t.defaultIndex === e);
}
function eY() {
    let e = eX((e) => (e.isFocusedTileMounted ? e.focusedIndex : null)),
        t = eX((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eV(e) }), [e, t]);
}
function eQ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eX.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function e0() {
    eX.getState().isFromPointer && eX.setState({ isFromPointer: !1 });
}
function e1(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${et.se}]`))) ||
        e0();
}
function e2(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function e3(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${e2(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, el.se)(e.gif)}`;
    }
}
let e5 = a()(_.bo, 200),
    e4 = a()(_.Wi, 200),
    e8 = a()(U.Qz, 200),
    e6 = a()(U.HA, 200);
function e7(e) {
    let { indexOf: t, defaultItem: n, channel: l, pickerIntention: s, burstPreviewMessageId: r } = e,
        o = eX((e) => e.item),
        a = null != o && t.has(e3(o)) ? o : null;
    return (0, i.jsx)(ey, { className: eD.qV, item: a ?? n, channel: l, pickerIntention: s, burstPreviewMessageId: r });
}
function e9(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    (0, A.L3)(e, async () => {
        let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
        return (n) => (0, i.jsx)(e, { ...n, showFavoriteOnly: t });
    });
}
let te = l.memo(function (e) {
        let {
                emoji: t,
                index: n,
                isLocked: l,
                isFavorite: s,
                surrogateCodePoint: o,
                allowAnimatedEmoji: a,
                onInspect: c,
                onSelect: u,
            } = e,
            d = eX(eq(n));
        eZ(eX((e) => e.focusedIndex === n));
        let m = (0, q.N)(t),
            f = s ? eb.intl.formatToPlainString(eb.t["9FI9Z0"], { names: m }) : m;
        return (0, i.jsx)(g.D, {
            [eU]: n,
            id: eV(n),
            role: "option",
            "aria-selected": d,
            className: r()(eD._X, eM._, { [eD.VB]: d }),
            tabIndex: -1,
            "aria-label": l ? `${f}, ${eb.intl.string(ev.default.q1D42l)}` : f,
            onMouseEnter: () => c(n),
            onClick: (e) => u(n, e),
            onContextMenu: (e) => e9(e, t.type === R.i.PACK),
            "data-type": L.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            children: (0, i.jsx)(ei.A, {
                emoji: "defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t,
                size: eP.as.MEDIUM,
                surrogateCodePoint: o,
                allowAnimatedEmoji: a,
            }),
        });
    }),
    tt = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = eX(eq(n)),
            c = eX((e) => e.focusedIndex === n);
        eZ(c);
        let u = (0, H.h)(t);
        return (0, i.jsx)(g.D, {
            [eU]: n,
            id: eV(n),
            role: "option",
            "aria-selected": a,
            className: r()(eD.fo, eM._, { [eD.VB]: a }),
            tabIndex: -1,
            "aria-label": l ? `${u}, ${eb.intl.string(ev.default.q1D42l)}` : u,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            onContextMenu: e9,
            "data-type": L.g.STICKER,
            "data-id": t.id,
            "data-name": t.name,
            "data-format-type": t.format_type,
            children: (0, i.jsx)(H.A, { sticker: t, size: 96, isInteracting: c, disableAnimation: !c }),
        });
    }),
    tn = l.memo(function (e) {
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
            f = eX((e) => e.focusedIndex === n);
        eZ(f);
        let g = l.useRef(null),
            h = (function (e, t) {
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
            })(g, c),
            E = l.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: g,
            [eU]: n,
            className: eD.$7,
            style: eB(r),
            onMouseEnter: () => u(n),
            children:
                h || f
                    ? (0, i.jsx)(P.uG, {
                          id: eV(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: s,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: el.TB,
                          renderExtras: el.Sb,
                          focused: f,
                          imagePool: o,
                          videoPool: a,
                          "aria-label": (0, P.$A)(t.src, s),
                      })
                    : null,
        });
    });
function ti(e) {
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
        id: e$("gifs"),
        role: "listbox",
        "aria-label": eb.intl.string(ev.default.uSmpaV),
        className: eD.p8,
        style: { height: s?.height ?? 0 },
        "data-search-columns": 2,
        children:
            null == s
                ? null
                : n
                  ? s.positions.map((e, t) =>
                        (0, i.jsx)(el.ow, { style: { position: "absolute", ...eB(e) } }, eW[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            tn,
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
                            (0, el.se)(e),
                        ),
                    ),
    });
}
let tl = [0, 8, 72, 16],
    ts = [tl[0], 4, tl[2], 12];
function tr(e, t) {
    let n = [];
    for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
    return n;
}
function to(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function ta(e) {
    return e.headerHeight + e.rows.reduce((t, n, i) => t + to(e, i), 0) + e.footerHeight;
}
function tc(e) {
    let t = tl[0];
    return e.map((e) => {
        let n = t;
        return ((t += ta(e)), n);
    });
}
let tu = { emoji: h.ReactionIcon, sticker: E.StickerIcon, gif: p.GifIcon };
function td(e, t) {
    return e?.querySelector(`[${eU}="${t}"]`) ?? null;
}
function tm(e) {
    var t, n;
    let s,
        o,
        {
            channel: a,
            pickerIntention: c,
            config: { emoji: d, stickers: g, gifs: A, isTabScoped: R },
            primaryType: L,
            hasRail: q = !1,
            setUpsellConfigs: et,
            analyticsLocation: ei,
            closePopout: er,
            isBurstReaction: eo = !1,
            messageId: ea,
            ref: ec,
        } = e,
        eu = l.useRef(null),
        ed = (0, k.RQ)((e) => e.searchQuery),
        em = (function (e, t) {
            let n = (0, k.RQ)((e) => e.searchQuery),
                [i, s] = l.useState(() => ez),
                r = l.useCallback((e) => {
                    ((ez = e), s(e));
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
                        let l = k.RQ.getState().searchQuery;
                        l === ez || (r(l), "gif" === t && (n.preventDefault(), n.stopPropagation()));
                    }
                    return (
                        document.addEventListener("keydown", n, !0),
                        () => document.removeEventListener("keydown", n, !0)
                    );
                }, [e, t, r]),
                "" === n ? "" : i
            );
        })(eu, L),
        ef = (0, k.RQ)((e) => e.isSearchSuggestion),
        eg = l.useMemo(() => ({ ...ei, section: eN.JJy.EMOJI_PICKER_POPOUT }), [ei]),
        eh = null != d,
        eE = (0, _.sL)(eh ? ed : "", a, c),
        ep = l.useMemo(() => eE?.unlocked ?? [], [eE]),
        eI = l.useMemo(() => eE?.locked ?? [], [eE]);
    (0, G.XQ)();
    let eA = (0, m.bG)([X.default], () => X.default.getCurrentUser()),
        ey = (0, m.bG)([F.A], () => F.A.hasLoadedStickerPacks),
        ex = null != g,
        eS = l.useMemo(() => (ex && ey ? (0, $.y)(ed, eA, a) : null), [ex, ey, ed, eA, a]),
        ej = l.useMemo(() => eS?.sendable ?? [], [eS]),
        e_ = l.useMemo(() => eS?.sendableWithPremium ?? [], [eS]),
        eR = ej.length + e_.length,
        eM = (0, M.P)((e) => e.showPremiumUpsell),
        eV = null != A,
        eB = (0, m.bG)([Z.A], () => Z.A.getQuery());
    (l.useEffect(() => {
        eV && "" !== em && eB !== em && y.$P(em, eN.dD.SEARCH, !1, void 0, ei);
    }, [eV, em, eB, ei]),
        l.useEffect(() => {
            eV && (0, eT.X)({ trackOpened: !1 });
        }, [eV]));
    let eZ = (0, m.bG)([Z.A], () => Z.A.getResultQuery()),
        eq = (0, m.bG)([Z.A], () => Z.A.getResultItems()),
        eY = eV && eZ !== ed,
        e9 = l.useMemo(() => (eV ? eq : []), [eV, eq]),
        tn = eY && 0 === e9.length;
    (l.useEffect(() => {
        null == T.Om.getAnalyticsId() && (0, _.V$)({ intention: c, location: eg });
    }, [c, eg]),
        l.useEffect(() => {
            if ("" === ed || !eh) return;
            let e = T.Om.getAnalyticsId();
            ep.length + eI.length === 0
                ? e5({ location: eg, searchQuery: ed, intention: c, loadId: e })
                : e4({
                      totalResults: ep.length + eI.length,
                      numEmojiLocked: eI.length,
                      location: eg,
                      searchQuery: ed,
                      intention: c,
                      loadId: e,
                  });
        }, [ed, eh, ep.length, eI.length, eg, c]),
        l.useEffect(() => {
            "" !== ed && null != eS && (0 === eR ? e8(ed) : e6(ed, eR, ef));
        }, [ed, eS, eR, ef]),
        l.useEffect(
            () => () => {
                (e5.cancel(), e4.cancel(), e8.cancel(), e6.cancel(), eQ(null));
            },
            [],
        ));
    let tm = l.useRef(null),
        [tf, tg] = l.useState(null),
        th = l.useCallback((e) => {
            let { height: t } = e,
                n = tm.current?.getScrollerNode();
            null != n &&
                tg((e) =>
                    e?.scroller === n && e.width === n.clientWidth && e.height === t
                        ? e
                        : { scroller: n, width: n.clientWidth, height: t },
                );
        }, []),
        tE = tf?.scroller ?? null;
    l.useLayoutEffect(() => {
        tm.current?.scrollToSync(0);
    }, [ed]);
    let [tp, tI] = l.useState(null),
        tA = tp?.query === ed ? tp.type : null,
        ty = q ? ts : tl,
        tx = Math.max(0, (tf?.width ?? 0) - ty[3] - ty[1]),
        [tS, tj] = l.useState(0),
        tC = (0, m.bG)([W.Ay], () => W.Ay.expressionSearchCollapsedSections),
        t_ = l.useMemo(() => (R ? eH : new Set(tC)), [R, tC]),
        tN = l.useCallback((e) => {
            x.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tv,
            isHeaderCollapsed: tb,
            getSectionClassName: tR,
            getSectionTransition: tO,
            getPreview: tT,
        } = (0, es.Ay)({ listRef: tm, collapsedSections: t_, setCollapsedSections: tN }),
        tk = l.useMemo(() => [L, ...eK.filter((e) => e !== L)], [L]),
        tL = ep.length > 0 || eI.length > 0,
        tP = ej.length + e_.length > 0,
        tw = eV && (eY || e9.length > 0),
        tM = l.useMemo(() => tk.filter((e) => ("emoji" === e ? tL : "sticker" === e ? tP : tw)), [tk, tL, tP, tw]),
        tD = l.useMemo(() => {
            var e;
            let t, n;
            return tx > 0
                ? ((e = tn ? eW : e9),
                  (t = (tx - el.j$) / 2),
                  (n = [, ,].fill(0)),
                  {
                      positions: e.map((e, i) => {
                          let l = i % 2,
                              s = e.width > 0 ? Math.round((t * e.height) / e.width) : t,
                              r = { top: n[l], inlineStart: l * (t + el.j$), width: t, height: s };
                          return ((n[l] += s + el.j$), r);
                      }),
                      height: Math.max(0, Math.max(...n) - el.j$),
                  })
                : null;
        }, [tx, tn, e9]),
        {
            items: tU,
            groups: tG,
            searchSections: tF,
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
                        let { type: t, sectionId: n, unlocked: i, locked: l, layout: s, toItem: r, toRow: o } = e,
                            a = "emoji" === t ? "emoji" : "stickers",
                            d = "emoji" === t ? "emoji-locked" : "stickers-locked",
                            m = c.has(n),
                            g = !m && l.length > 0,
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
                            h.push({
                                type: t,
                                sectionId: n,
                                listbox: a,
                                isLocked: !1,
                                rows: m ? [] : tr(i, s.columns).map((e, t) => o(e, p + t * s.columns)),
                                rowHeight: s.rowPitch,
                                rowGap: s.rowGap,
                                headerHeight: 40 * !!E,
                                footerHeight: E && g ? 41 : 0,
                            }),
                            l.length > 0 &&
                                h.push({
                                    type: t,
                                    sectionId: n,
                                    listbox: d,
                                    isLocked: !0,
                                    rows: g ? tr(l, s.columns).map((e, t) => o(e, A + t * s.columns)) : [],
                                    rowHeight: s.rowPitch,
                                    rowGap: s.rowGap,
                                    headerHeight: 40 * !!g,
                                    footerHeight: g ? (u ? 16 : 33) : 0,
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
                                let e = c.has(eG),
                                    t = f.length;
                                (e ||
                                    I(
                                        "gif",
                                        a.map((e) => ({ type: "gif", gif: e })),
                                        2,
                                    ),
                                    h.push({
                                        type: "gif",
                                        sectionId: eG,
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
                    shownSectionTypes: tM,
                    emojis: ep,
                    lockedEmojis: eI,
                    sendableStickers: ej,
                    lockedStickers: e_,
                    gifItems: e9,
                    collapsedSections: t_,
                    isTabScoped: R,
                    gridWidth: tx,
                    gifHeight: tD?.height ?? 0,
                }),
            [tM, ep, eI, ej, e_, e9, t_, R, tx, tD],
        ),
        tK = tf?.height ?? 0,
        tJ = l.useMemo(() => {
            let e = tF.at(-1);
            return null == e ? 0 : Math.max(0, (tc(tF).at(-1) ?? 0) + ta(e) + ty[2] - tK);
        }, [tF, ty, tK]),
        tH = l.useMemo(() => {
            let e = null == tA ? -1 : tF.findIndex((e) => e.type === tA),
                t = tF.at(-1);
            if (-1 === e || null == t || tK <= 0) return 0;
            let n = tc(tF);
            return Math.max(0, tK - ((n.at(-1) ?? 0) + ta(t) - n[e]) - ty[2]);
        }, [tA, tF, tK, ty]),
        tV = l.useRef({ hasJumpTarget: !1, naturalMaxScrollTop: 0, isPastNaturalEnd: !1 });
    l.useLayoutEffect(() => {
        ((tV.current.hasJumpTarget = null != tA), (tV.current.naturalMaxScrollTop = tJ));
    }, [tA, tJ]);
    let t$ = l.useCallback((e) => {
            tj(e);
            let t = tV.current;
            t.hasJumpTarget &&
                (e > t.naturalMaxScrollTop + 1
                    ? (t.isPastNaturalEnd = !0)
                    : t.isPastNaturalEnd && ((t.isPastNaturalEnd = !1), tI(null)));
        }, []),
        tB = l.useMemo(() => [ty[0], ty[1], ty[2] + tH, ty[3]], [ty, tH]),
        tW = tG.find((e) => "gif" === e.type)?.start ?? 0,
        tz = l.useMemo(() => {
            let e = new Map();
            return (tU.forEach((t, n) => e.set(e3(t), n)), e);
        }, [tU]);
    (l.useEffect(() => {
        eQ(null);
    }, [ed]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eX.getState();
            if (null == e) return;
            let i = tz.get(e3(e));
            null == i ? eQ(null) : i !== t && eQ(e, i, n);
        }, [tz]));
    let [tX, tZ] = l.useState(null),
        tq = (0, N.Mq)({
            pickerIntention: c,
            selectedChannel: a,
            fallbackGuildId: a?.guild_id,
            closePopout: er,
            onSelectEmoji: d?.onSelect ?? eJ,
            setUpsellConfigs: et ?? tZ,
            emojiSelectAnalytics: (e, t) => {
                (0, _.Wf)({
                    emoji: e.emoji,
                    location: { ...eg, object: eN.ZSU.EMOJI },
                    searchQuery: ed,
                    isLocked: null != t,
                    intention: c,
                    messageId: ea,
                });
            },
        }),
        tY = l.useCallback(
            (e, t) => {
                let { shiftKey: n, altKey: i = !1 } = t;
                if ("emoji" === e.type) {
                    if (eo && null != ea && !n && !i && !e.isLocked) {
                        let t = tz.get(e3(e));
                        !(function (e, t, n) {
                            if (null == e || null == t.name || j.Ay.useReducedMotion || !z.Sf.getSetting()) return;
                            let i = e.getBoundingClientRect();
                            i.x = i.right;
                            let l = null == t.id ? O.Ay.convertNameToSurrogate(t.name) : t.name;
                            (0, w.h)(n, l, t.id, i);
                        })(null != t ? td(eu.current, t) : null, e.emoji, ea);
                    }
                    tq(
                        {
                            type: N.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eP.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eP.s.SEARCH_RESULTS,
                            subCategory: eP.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: i, isBurst: eo },
                    );
                    return;
                }
                if ("gif" === e.type) {
                    if (null == A) return;
                    let t = e9.indexOf(e.gif);
                    (y.g4({
                        type: eN.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: e9.length,
                        totalResults: e9.length,
                        query: eZ,
                        gifId: e.gif.id,
                        location: ei,
                    }),
                        A.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == g || null == a) return;
                if (i)
                    return void ((0, J.o1)(e.sticker.id)
                        ? (0, D.vr)(e.sticker.id)
                        : ((0, U.Dt)({ sticker: e.sticker, location: { ...ei, object: eN.ZSU.STICKER } }),
                          (0, D.uK)(e.sticker.id)));
                let l = {
                    type: K.op.STICKER,
                    sticker: e.sticker,
                    category: K.Z2.SEARCH_RESULTS,
                    packId: (0, J.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, V.F)({
                    descriptor: l,
                    currentUser: eA,
                    channel: a,
                    onSelect: () => {
                        ((0, U.nQ)(l, ed, eR), g.onSelect(e.sticker, K.D6.STICKER_PICKER));
                    },
                });
            },
            [tq, eo, ea, tz, g, A, e9, eZ, eA, a, ed, eR, ei],
        ),
        tQ = l.useRef({ items: tU, selectItem: tY });
    l.useLayoutEffect(() => {
        tQ.current = { items: tU, selectItem: tY };
    });
    let t0 = l.useRef(!0);
    l.useLayoutEffect(() => {
        t0.current = !0;
    }, [tz]);
    let t1 = l.useCallback((e) => {
        if (t0.current) return;
        let t = tQ.current.items[e];
        null != t && eQ(t, e, !0);
    }, []);
    l.useEffect(() => {
        let e = null;
        function t(t) {
            let n = null != e && (t.clientX !== e.x || t.clientY !== e.y);
            if (((e = { x: t.clientX, y: t.clientY }), !n || !t0.current)) return;
            t0.current = !1;
            let i = (0, u.vq)(t.target, Element) ? t.target.closest(`[${eU}]`) : null,
                l = Number(i?.getAttribute(eU));
            null == i || eu.current?.contains(i) !== !0 || Number.isNaN(l) || t1(l);
        }
        return (document.addEventListener("pointermove", t), () => document.removeEventListener("pointermove", t));
    }, [t1]);
    let t2 = l.useCallback((e, t) => {
            let n = tQ.current,
                i = n.items[e];
            null != i && n.selectItem(i, { shiftKey: t.shiftKey, altKey: t.altKey });
        }, []),
        t3 = (0, m.bG)([b.Ay], () => b.Ay.diversitySurrogate),
        t5 = l.useMemo(() => ("" !== t3 ? f.A.convert.toCodePoint(t3) : ""), [t3]),
        t4 = z.Sf.useSetting(),
        t8 = (0, m.bG)([b.Ay], () => b.Ay.getDisambiguatedEmojiContext(a?.guild_id)),
        t6 = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    te,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        isFavorite: t8.isFavoriteEmojiWithoutFetchingLatest(e),
                        surrogateCodePoint: t5,
                        allowAnimatedEmoji: t4,
                        onInspect: t1,
                        onSelect: t2,
                    },
                    e2(e),
                ),
            [t5, t4, t1, t2, t8],
        ),
        t7 = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    te,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        isFavorite: t8.isFavoriteEmojiWithoutFetchingLatest(e),
                        surrogateCodePoint: t5,
                        allowAnimatedEmoji: t4,
                        onInspect: t1,
                        onSelect: t2,
                    },
                    e2(e),
                ),
            [t5, t4, t1, t2, t8],
        ),
        t9 = l.useCallback(
            (e, t) => (0, i.jsx)(tt, { sticker: e, index: t, isLocked: !1, onInspect: t1, onSelect: t2 }, e.id),
            [t1, t2],
        ),
        ne = l.useCallback(
            (e, t) => (0, i.jsx)(tt, { sticker: e, index: t, isLocked: !0, onInspect: t1, onSelect: t2 }, e.id),
            [t1, t2],
        ),
        nt = l.useMemo(() => {
            switch (L) {
                case "emoji": {
                    let e = ep[0] ?? eI[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === ep.length };
                }
                case "sticker": {
                    let e = ej[0] ?? e_[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === ej.length };
                }
                case "gif":
                    return;
            }
        }, [L, ep, eI, ej, e_]),
        nn = null == nt ? null : (tz.get(e3(nt)) ?? null);
    l.useLayoutEffect(() => (eX.setState({ defaultIndex: nn }), () => eX.setState({ defaultIndex: null })), [nn]);
    let ni = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tU.length - 1, e)),
                    n = tU[t];
                if (null == n) return;
                eQ(n, t);
                let i = td(eu.current, t);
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
                })(tF, t);
                null != l &&
                    (tm.current?.scrollRowIntoView(l),
                    (function e(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let l = td(t.current, n);
                            null != l ? l.scrollIntoView({ block: "nearest" }) : i < 10 && e(t, n, i + 1);
                        });
                    })(eu, t));
            },
            [tU, tF],
        ),
        nl = l.useCallback(
            (e, t) => {
                let n = tG.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = tG[n];
                if (null == i) return;
                let l = i.columns,
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void ni(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void ni(i.start + s - l);
                let a = tG[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                ni(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [tG, ni],
        ),
        ns = l.useCallback(
            (e) => {
                let { focusedIndex: t, defaultIndex: n } = eX.getState(),
                    i = t ?? n;
                switch (e.key) {
                    case ew.dh.ARROW_RIGHT:
                        (e.preventDefault(), ni(null == i ? 0 : i + 1));
                        break;
                    case ew.dh.ARROW_LEFT:
                        (e.preventDefault(), ni(null == i ? 0 : i - 1));
                        break;
                    case ew.dh.ARROW_DOWN:
                        (e.preventDefault(), null == i ? ni(0) : nl(i, 1));
                        break;
                    case ew.dh.ARROW_UP:
                        (e.preventDefault(), null == i ? ni(0) : nl(i, -1));
                        break;
                    case ew.dh.ENTER: {
                        let t = null == i ? nt : tU[i];
                        if (null == t) return;
                        (e.preventDefault(), tY(t, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tU, ni, nl, tY, nt],
        );
    l.useImperativeHandle(
        ec,
        () => ({ handleKeyDown: ns, getScrollerNode: () => tm.current?.getScrollerNode() ?? null }),
        [ns],
    );
    let nr = ex && !ey,
        no = tL || tP || tw,
        na = "" !== ed && !no && !nr;
    ((o =
        "" ===
        (s = tF
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(e$)
            .join(" "))
            ? null
            : s),
        l.useLayoutEffect(() => (eX.setState({ listboxIds: o }), () => eX.setState({ listboxIds: null })), [o]));
    let nc = {
            emoji: eb.intl.string(ev.default["T/w5HF"]),
            sticker: eb.intl.string(ev.default.u3qPjv),
            gif: eb.intl.string(ev.default.uSmpaV),
        },
        nu = {
            emoji: { icon: (0, i.jsx)(h.ReactionIcon, { size: "xs", color: "currentColor" }), label: nc.emoji },
            sticker: { icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }), label: nc.sticker },
            gif: { icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }), label: nc.gif },
        },
        nd = l.useCallback(
            (e, t) => {
                ((tV.current.isPastNaturalEnd = !1), tI({ type: e, query: ed }));
                let n = tF[t];
                if (null != n && t_.has(n.sectionId)) {
                    let e = tF[t + 1],
                        i = e?.isLocked === !0 && e.type === n.type;
                    tv(n.sectionId, t, i ? t + 1 : t);
                }
                return !0;
            },
            [ed, tF, t_, tv],
        ),
        nm = tk
            .filter((e) => ("emoji" === e ? null != d : "sticker" === e ? ex : eV))
            .map((e) => {
                let t = tF.findIndex((t) => t.type === e);
                return { id: e, label: nc[e], icon: tu[e], sectionIndex: -1 === t ? null : t };
            }),
        nf = l.useMemo(
            () =>
                (function (e, t, n, i) {
                    let l = e.at(-1);
                    if (null == l) return null;
                    let s = tc(e),
                        r = (s.at(-1) ?? 0) + ta(l) + tl[2];
                    if (!i && t > 0 && n > 0 && t + n >= r - 1) return l.type;
                    let o = e[0].type;
                    return (
                        e.forEach((e, n) => {
                            s[n] <= t + 8 && (o = e.type);
                        }),
                        o
                    );
                })(tF, tS, tf?.height ?? 0, tH > 0),
            [tF, tS, tf?.height, tH],
        );
    ((t = no ? tE : null),
        (n = eD.eK),
        l.useEffect(() => {
            if (null == t) return;
            let e = `.${CSS.escape(ek.ln)}`,
                i = `.${CSS.escape(eL.yW)}`;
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
    let { imagePool: ng, videoPool: nh } = (0, P.d5)(),
        nE = l.useMemo(() => ({ root: tE, rootMargin: "100% 0px" }), [tE]),
        np = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    s = tF[n],
                    r = s?.rows[l];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, i.jsx)(
                        ti,
                        {
                            gifs: e9,
                            isPending: tn,
                            firstIndex: tW,
                            layout: tD,
                            imagePool: ng,
                            videoPool: nh,
                            viewportObserverOptions: nE,
                            onInspect: t1,
                            onSelect: t2,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? t7 : t6) : null;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? eD.fP : eD.sd,
                        style: { gridTemplateColumns: r.template, height: to(s, l), alignContent: "start" },
                        children:
                            "emoji" === r.kind
                                ? r.items.map((e, t) => o?.(e, r.startIndex + t))
                                : r.items.map((e, t) =>
                                      s.isLocked ? ne(e, r.startIndex + t) : t9(e, r.startIndex + t),
                                  ),
                    },
                    e,
                );
            },
            [tF, e9, tn, tW, tD, ng, nh, nE, t1, t2, t6, t7, t9, ne],
        ),
        nI = l.useMemo(() => tF.map((e) => e.rows.length), [tF]),
        nA = l.useMemo(() => nI.reduce((e, t) => e + t, 0), [nI]),
        ny = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    l = tF[n];
                return null == l ? 0 : to(l, i);
            },
            [tF],
        ),
        nx = l.useCallback((e) => tF[e]?.headerHeight ?? 0, [tF]),
        nS = l.useCallback((e) => tF[e]?.footerHeight ?? 0, [tF]),
        nj = (0, i.jsxs)("div", {
            ref: eu,
            id: eF,
            role: "group",
            tabIndex: -1,
            "aria-label": eb.intl.string(ev.default.bGjkAy),
            className: r()(eD.zr, { [eD.xK]: q }),
            onMouseLeave: e0,
            onMouseMove: e1,
            children: [
                na ? (0, i.jsx)(S.A, { className: eD.wV, message: eb.intl.string(ev.default.prSmEH) }) : null,
                no
                    ? (0, i.jsx)(C.A, {
                          role: "none presentation",
                          className: eD.XG,
                          listPadding: tB,
                          renderRow: np,
                          renderSection: function (e, t) {
                              var n, l, s;
                              let o = tF[e];
                              if (null == o) return null;
                              let a = nu[o.type],
                                  c = tF[e + 1],
                                  u = c?.isLocked === !0 && c.type === o.type,
                                  d = o.headerHeight > 0;
                              if (o.isLocked) {
                                  let n = eb.intl.string("emoji" === o.type ? ev.default.flJBig : ev.default.ewW6pM);
                                  return (0, i.jsxs)(
                                      "div",
                                      {
                                          role: "group",
                                          "aria-label": n,
                                          [es.uQ]: e,
                                          className: r()(eD.R_, eL.ES, eL.yW, eL.Mk, tR(o.sectionId), {
                                              [ek.uW]: !R,
                                              [eD.Pk]: R,
                                              [eD.QK]: "opening" === tO(o.sectionId),
                                              [eD.hw]: "closing" === tO(o.sectionId),
                                          }),
                                          children: [
                                              (0, i.jsxs)("div", {
                                                  className: eD.Dq,
                                                  children: [
                                                      o.rows.length > 0
                                                          ? (0, i.jsx)(Q.Ay, {
                                                                className: r()(eD.wx, ek.ln, eD.GS, { [eD.a]: R }),
                                                                icon: (0, i.jsx)(I.NitroWheelIcon, {
                                                                    size: "xs",
                                                                    color: "currentColor",
                                                                }),
                                                                children: n,
                                                            })
                                                          : null,
                                                      (0, i.jsx)("div", {
                                                          id: e$(o.listbox),
                                                          role: "listbox",
                                                          "aria-label": n,
                                                          children: t,
                                                      }),
                                                  ],
                                              }),
                                              !R && o.rows.length > 0 ? (0, i.jsx)(ee.v, {}) : null,
                                          ],
                                      },
                                      o.listbox,
                                  );
                              }
                              let m = tT(o.sectionId),
                                  f =
                                      "emoji" === o.type
                                          ? ((n = m.className),
                                            (0, i.jsx)(en.A, {
                                                emojis: [...ep, ...eI].slice(0, 3),
                                                totalCount: ep.length + eI.length,
                                                className: n,
                                            }))
                                          : "sticker" === o.type
                                            ? ((l = m.className),
                                              (0, i.jsx)(Y.A, {
                                                  items: [...ej, ...e_]
                                                      .slice(0, 3)
                                                      .map((e) =>
                                                          (0, i.jsx)(
                                                              H.A,
                                                              { disableAnimation: !0, size: 20, sticker: e },
                                                              e.id,
                                                          ),
                                                      ),
                                                  totalCount: eR,
                                                  framed: !0,
                                                  className: l,
                                              }))
                                            : ((s = m.className),
                                              e9.length > 0 ? (0, i.jsx)(el.JB, { items: e9, className: s }) : void 0);
                              return (0, i.jsxs)(
                                  "section",
                                  {
                                      role: "group",
                                      [eC]: o.type,
                                      [es.uQ]: e,
                                      className: r()(eD.uW, tR(o.sectionId), {
                                          [ek.uW]: !R,
                                          [eD.Zd]: d && u && c.rows.length > 0,
                                      }),
                                      "aria-label": a.label,
                                      children: [
                                          d
                                              ? (0, i.jsx)(Q.Ay, {
                                                    className: r()(eD.wx, ek.ln, { [eD.a]: R }),
                                                    icon: a.icon,
                                                    ...(R
                                                        ? null
                                                        : {
                                                              isCollapsed: tb(o.sectionId),
                                                              onClick: () => tv(o.sectionId, e, u ? e + 1 : e),
                                                              collapsedPreview: f,
                                                              isPreviewShown: m.isVisible,
                                                          }),
                                                    children: a.label,
                                                })
                                              : null,
                                          "gif" === o.type
                                              ? t
                                              : (0, i.jsx)("div", {
                                                    id: e$(o.listbox),
                                                    role: "listbox",
                                                    "aria-label": a.label,
                                                    children: t,
                                                }),
                                          d && u && c.rows.length > 0
                                              ? (0, i.jsx)("div", {
                                                    className: r()(eD.R_, {
                                                        [eD.q4]: "opening" === tO(o.sectionId),
                                                        [eD.LO]: "closing" === tO(o.sectionId),
                                                    }),
                                                    [es.zZ]: !0,
                                                    children: (0, i.jsx)(ee.p, {}),
                                                })
                                              : null,
                                      ],
                                  },
                                  o.listbox,
                              );
                          },
                          rowCount: nA,
                          rowCountBySection: nI,
                          rowHeight: ny,
                          sectionHeaderHeight: nx,
                          sectionFooterHeight: nS,
                          stickyHeaders: !0,
                          onScroll: t$,
                          onResize: th,
                          ref: tm,
                      })
                    : null,
                (0, i.jsx)(e7, {
                    indexOf: tz,
                    defaultItem: nt ?? null,
                    channel: a,
                    pickerIntention: c,
                    burstPreviewMessageId: eo && null != ea ? ea : null,
                }),
                eM ? (0, i.jsx)(B.A, { onUpsellClicked: er }) : null,
                null == et && tX?.type === N.a2.PREMIUM
                    ? (0, i.jsx)(v.default, {
                          onUpsellClicked: er,
                          emojiDescriptor: tX.emojiDescriptor,
                          pickerIntention: c,
                          analyticsLocation: eg,
                          onClose: () => tZ(null),
                          channel: a,
                      })
                    : null,
            ],
        });
    return q
        ? (0, i.jsxs)(i.Fragment, {
              children: [(0, i.jsx)(eO, { list: tm, items: nm, activeId: no ? nf : null, prepareSection: nd }), nj],
          })
        : nj;
}
