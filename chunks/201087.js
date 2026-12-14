(n.d(t, { Ay: () => tn, vm: () => ez }), n(321073));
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
    _ = n(962125),
    C = n(822123),
    j = n(484333),
    N = n(148361),
    S = n(121681),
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
    z = n(37925),
    W = n(126136),
    Z = n(914374),
    X = n(414603),
    q = n(740527),
    Y = n(182694),
    Q = n(646514),
    ee = n(708988),
    et = n(212245),
    en = n(775602),
    ei = n(149468),
    el = n(240248),
    es = n(652215),
    er = n(656334);
let eo = "data-expression-search-section",
    ea = (0, el.xI)(Q.A.space.PX_40),
    ec = (0, el.xI)(Q.A.space.PX_12),
    eu = [];
function ed(e) {
    let { list: t, sections: n, stuckIds: l, footers: s, className: o } = e,
        a = (0, m.bG)([en.Ay], () => en.Ay.useReducedMotion, []),
        { location: c } = (0, et.p)(),
        u = (0, b.RQ)((e) => e.activeView);
    return 0 === l.length
        ? null
        : (0, i.jsx)("div", {
              className: r()(er.t$, o),
              children: l.map((e) => {
                  let l = s[e];
                  return (0, i.jsx)(
                      B.A,
                      {
                          className: er.qr,
                          icon: l.icon,
                          onClick: () => {
                              var i;
                              let l;
                              ei.Ay.trackWithMetadata(es.HAw.EXPRESSION_PICKER_SEARCH_SECTION_JUMPED, {
                                  location: c,
                                  section: e,
                                  from_tab: u,
                                  num_sections: n.length,
                              });
                              let s = t.current,
                                  r = n.find((t) => t.id === e);
                              null != s &&
                                  null != r &&
                                  ((i = r.sectionIndex),
                                  s.scrollToSectionTop(i, { animate: !a }),
                                  null != (l = s.getScrollerNode()) &&
                                      (function e(t, n) {
                                          let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
                                              l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                                          requestAnimationFrame(() => {
                                              let s = t
                                                      .querySelector(`[${eo}="${n}"]`)
                                                      ?.querySelector('[role="button"]'),
                                                  r = t.scrollTop === i;
                                              null != s && r
                                                  ? s.focus({ preventScroll: !0 })
                                                  : l < 90 && e(t, n, t.scrollTop, l + 1);
                                          });
                                      })(l, e));
                          },
                          accessory: (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(ee.ArrowSmallDownIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      width: 16,
                                      height: 16,
                                      className: er.UE,
                                  }),
                                  l.preview,
                              ],
                          }),
                          children: l.label,
                      },
                      e,
                  );
              }),
          });
}
var em = n(770335),
    ef = n(956396),
    eh = n(413599),
    eg = n(71393),
    eE = n(531685),
    ep = n(400041),
    eI = n(974504),
    eA = n(148960),
    ey = n(888600),
    ex = n(745421),
    e_ = n(753670),
    eC = n(377912);
let ej = new Set();
function eN(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: o } = (0, eC.A)(t?.type === "gif" ? null : t),
        a = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, m.bG)([eg.A], () => (a?.type === em.i.GUILD ? eg.A.getGuild(a.guildId) : null)),
        d = (0, m.bG)([ef.A], () => (a?.type === em.i.PACK ? ef.A.getPack(a.packId) : null)),
        f = (0, m.bG)([eE.A], () => eE.A.isFocused()),
        h = (0, m.bG)([en.Ay], () => en.Ay.useReducedMotion),
        g = K.Sf.useSetting(),
        E = (0, ey.A)(a),
        p = (0, e_.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(eI.A, {
            isClosing: o,
            className: s,
            graphicPrimary: (0, eA.fZ)(r.emoji, {
                allowAnimatedEmoji: g,
                sectionsExpandedFromThreeRows: ej,
                theme: eh.A.theme,
            }),
            graphicSecondary: null != u ? (0, i.jsx)(ep.A, { guild: u, size: 32, shouldAnimate: !h && f }) : null,
            titlePrimary: (0, V.N)(r.emoji),
            titleSecondary: (0, eA.zU)({
                inspectedEmoji: r.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: l,
                guild: u,
                pack: d,
            }),
            isLocked: r.isLocked,
            glowColors: E,
        });
    let { graphic: I, title: A } = (0, ex.s)(r.sticker);
    return (0, i.jsx)(eI.A, {
        isClosing: o,
        className: s,
        graphicPrimary: (0, i.jsx)(M.A, { isInteracting: !0, size: 40, sticker: r.sticker, disableAnimation: !0 }),
        graphicSecondary: I,
        titlePrimary: r.sticker.name,
        titleSecondary: A,
        isLocked: r.isLocked,
        glowColors: p,
    });
}
var eS = n(710790),
    ev = n(524177),
    eb = n(703305),
    eR = n(732139),
    eO = n(650583),
    eT = n(522174),
    ek = n(146587),
    eL = n(510366),
    ew = n(581184);
let eP = "data-search-index",
    eM = "search-gifs",
    eD = "expression-search-results",
    eU = ["emoji", "sticker", "gif"];
function eG(e) {
    return `${eD}-${e}`;
}
function eF(e) {
    return `${eD}-${e}`;
}
function eK(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eJ = q.WZ.slice(0, 6).map((e, t) => ({ key: `${eM}:skeleton:${t}`, width: 100, height: e })),
    eH = "";
b.RQ.subscribe((e) => {
    "" === e.searchQuery && (eH = "");
});
let eV = (0, c.v)(() => ({
    item: null,
    focusedIndex: null,
    defaultIndex: null,
    isFocusedTileMounted: !1,
    isFromPointer: !1,
    listboxIds: null,
}));
function e$(e) {
    l.useLayoutEffect(() => {
        if (e) return (eV.setState({ isFocusedTileMounted: !0 }), () => eV.setState({ isFocusedTileMounted: !1 }));
    }, [e]);
}
function eB(e) {
    return (t) => t.focusedIndex === e || (null == t.focusedIndex && t.defaultIndex === e);
}
function ez() {
    let e = eV((e) => (e.isFocusedTileMounted ? e.focusedIndex : null)),
        t = eV((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eG(e) }), [e, t]);
}
function eW(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eV.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function eZ() {
    eV.getState().isFromPointer && eW(null);
}
function eX(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${W.se}]`))) ||
        eZ();
}
function eq(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eY(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eq(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, q.se)(e.gif)}`;
    }
}
let eQ = a()(C.bo, 200),
    e0 = a()(C.Wi, 200),
    e1 = a()(T.Qz, 200),
    e2 = a()(T.HA, 200);
function e3(e) {
    let { indexOf: t, defaultItem: n, channel: l, pickerIntention: s } = e,
        r = eV((e) => e.item);
    return (0, i.jsx)(eN, {
        className: ew.qV,
        item: null != r && t.has(eY(r)) ? r : n,
        channel: l,
        pickerIntention: s,
    });
}
let e5 = l.memo(function (e) {
        let {
                emoji: t,
                index: n,
                isLocked: l,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
                onInspect: a,
                onSelect: c,
            } = e,
            u = eV(eB(n));
        e$(eV((e) => e.focusedIndex === n));
        let d = (0, V.N)(t);
        return (0, i.jsx)(h.D, {
            [eP]: n,
            id: eG(n),
            role: "option",
            "aria-selected": u,
            className: r()(ew._X, eL._, { [ew.VB]: u }),
            tabIndex: -1,
            "aria-label": l ? `${d}, ${ek.intl.string(eT.default.q1D42l)}` : d,
            onMouseEnter: () => a(n),
            onClick: (e) => c(n, e),
            children: (0, i.jsx)(X.A, {
                emoji: "defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t,
                size: eR.as.MEDIUM,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
            }),
        });
    }),
    e4 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = eV(eB(n)),
            c = eV((e) => e.focusedIndex === n);
        e$(c);
        let u = (0, M.h)(t);
        return (0, i.jsx)(h.D, {
            [eP]: n,
            id: eG(n),
            role: "option",
            "aria-selected": a,
            className: r()(ew.fo, eL._, { [ew.VB]: a }),
            tabIndex: -1,
            "aria-label": l ? `${u}, ${ek.intl.string(eT.default.q1D42l)}` : u,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: c, disableAnimation: !c }),
        });
    }),
    e8 = l.memo(function (e) {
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
            f = eV((e) => e.focusedIndex === n);
        e$(f);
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
            [eP]: n,
            className: ew.$7,
            style: eK(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(R.uG, {
                          id: eG(n),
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
function e6(e) {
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
        id: eF("gifs"),
        role: "listbox",
        "aria-label": ek.intl.string(eT.default.uSmpaV),
        className: ew.p8,
        style: { height: s?.height ?? 0 },
        "data-search-columns": 2,
        children:
            null == s
                ? null
                : n
                  ? s.positions.map((e, t) =>
                        (0, i.jsx)(q.ow, { style: { position: "absolute", ...eK(e) } }, eJ[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e8,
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
let e7 = [0, 8, 72, 16];
function e9(e, t) {
    let n = [];
    for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
    return n;
}
function te(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function tt(e, t) {
    return e?.querySelector(`[${eP}="${t}"]`) ?? null;
}
function tn(e) {
    var t, n, s, o;
    let a,
        c,
        {
            channel: d,
            pickerIntention: h,
            config: { onSelectEmoji: V, stickers: W, gifs: X },
            primaryType: Q,
            setUpsellConfigs: ee,
            analyticsLocation: et,
            closePopout: en,
            isBurstReaction: ei = !1,
            messageId: el,
            ref: er,
        } = e,
        em = l.useRef(null),
        ef = (0, b.RQ)((e) => e.searchQuery),
        eh = (function (e, t) {
            let n = (0, b.RQ)((e) => e.searchQuery),
                [i, s] = l.useState(() => eH),
                r = l.useCallback((e) => {
                    ((eH = e), s(e));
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
                        l === eH || (r(l), "gif" === t && (n.preventDefault(), n.stopPropagation()));
                    }
                    return (
                        document.addEventListener("keydown", n, !0),
                        () => document.removeEventListener("keydown", n, !0)
                    );
                }, [e, t, r]),
                "" === n ? "" : i
            );
        })(em, Q),
        eg = (0, b.RQ)((e) => e.isSearchSuggestion),
        eE = l.useMemo(() => ({ ...et, section: es.JJy.EMOJI_PICKER_POPOUT }), [et]),
        ep = (0, C.sL)(ef, d, h),
        eI = l.useMemo(() => ep?.unlocked ?? [], [ep]),
        eA = l.useMemo(() => ep?.locked ?? [], [ep]);
    (0, k.XQ)();
    let ey = (0, m.bG)([J.default], () => J.default.getCurrentUser()),
        ex = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        e_ = null != W,
        eC = l.useMemo(() => (e_ && ex ? (0, U.y)(ef, ey, d) : null), [e_, ex, ef, ey, d]),
        ej = l.useMemo(() => eC?.sendable ?? [], [eC]),
        eN = l.useMemo(() => eC?.sendableWithPremium ?? [], [eC]),
        eL = ej.length + eN.length,
        eP = (0, O.P)((e) => e.showPremiumUpsell),
        eG = null != X,
        eK = (0, m.bG)([H.A], () => H.A.getQuery());
    (l.useEffect(() => {
        eG && "" !== eh && eK !== eh && A.$P(eh, es.dD.SEARCH, !1, void 0, et);
    }, [eG, eh, eK, et]),
        l.useEffect(() => {
            eG && (0, eS.X)({ trackOpened: !1 });
        }, [eG]));
    let e$ = (0, m.bG)([H.A], () => H.A.getResultQuery()),
        eB = (0, m.bG)([H.A], () => H.A.getResultItems()),
        ez = eG && e$ !== ef,
        e8 = l.useMemo(() => (eG ? eB : []), [eG, eB]),
        tn = ez && 0 === e8.length;
    (l.useEffect(() => {
        null == v.Om.getAnalyticsId() && (0, C.V$)({ intention: h, location: eE });
    }, [h, eE]),
        l.useEffect(() => {
            if ("" === ef) return;
            let e = v.Om.getAnalyticsId();
            eI.length + eA.length === 0
                ? eQ({ location: eE, searchQuery: ef, intention: h, loadId: e })
                : e0({
                      totalResults: eI.length + eA.length,
                      numEmojiLocked: eA.length,
                      location: eE,
                      searchQuery: ef,
                      intention: h,
                      loadId: e,
                  });
        }, [ef, eI.length, eA.length, eE, h]),
        l.useEffect(() => {
            "" !== ef && null != eC && (0 === eL ? e1(ef) : e2(ef, eL, eg));
        }, [ef, eC, eL, eg]),
        l.useEffect(
            () => () => {
                (eQ.cancel(), e0.cancel(), e1.cancel(), e2.cancel(), eW(null));
            },
            [],
        ));
    let ti = l.useRef(null),
        [tl, ts] = l.useState(null),
        tr = l.useCallback((e) => {
            let { height: t } = e,
                n = ti.current?.getScrollerNode();
            null != n &&
                ts((e) =>
                    e?.scroller === n && e.width === n.clientWidth && e.height === t
                        ? e
                        : { scroller: n, width: n.clientWidth, height: t },
                );
        }, []),
        to = tl?.scroller ?? null;
    l.useLayoutEffect(() => {
        ti.current?.scrollToSync(0);
    }, [ef]);
    let ta = Math.max(0, (tl?.width ?? 0) - e7[3] - e7[1]),
        [tc, tu] = l.useState(0),
        td = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        tm = l.useMemo(() => new Set(td), [td]),
        tf = l.useCallback((e) => {
            y.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: th,
            isHeaderCollapsed: tg,
            getSectionClassName: tE,
            getPreview: tp,
        } = (0, Y.Ay)({ listRef: ti, collapsedSections: tm, setCollapsedSections: tf }),
        tI = l.useMemo(() => [Q, ...eU.filter((e) => e !== Q)], [Q]),
        tA = eI.length > 0 || eA.length > 0,
        ty = ej.length + eN.length > 0,
        tx = eG && (ez || e8.length > 0),
        t_ = l.useMemo(() => tI.filter((e) => ("emoji" === e ? tA : "sticker" === e ? ty : tx)), [tI, tA, ty, tx]),
        tC = l.useMemo(() => {
            var e;
            let t, n;
            return ta > 0
                ? ((e = tn ? eJ : e8),
                  (t = (ta - 8 - q.j$) / 2),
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
        }, [ta, tn, e8]),
        {
            items: tj,
            groups: tN,
            searchSections: tS,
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
                            gridWidth: u,
                            gifHeight: d,
                        } = e,
                        m = [],
                        f = [],
                        h = [],
                        g = {
                            columns: (t = Math.max(1, Math.floor((u + 2) / 50))),
                            rowPitch: 50,
                            rowGap: 2,
                            rowTemplate: `repeat(${t}, var(--custom-expression-search-emoji-cell))`,
                        },
                        E = {
                            columns: (n = Math.max(1, Math.floor((u + 4) / 100))),
                            rowPitch: (u - (n - 1) * 4) / n + 4,
                            rowGap: 4,
                            rowTemplate: `repeat(${n}, minmax(0, 1fr))`,
                        };
                    function p(e, t, n) {
                        0 !== t.length &&
                            (f.push({ type: e, start: m.length, count: t.length, columns: n }), m.push(...t));
                    }
                    function I(e) {
                        let { type: t, sectionId: n, unlocked: i, locked: l, layout: s, toItem: r, toRow: o } = e,
                            a = c.has(n),
                            u = "emoji" === t ? "emoji" : "stickers",
                            d = "emoji" === t ? "emoji-locked" : "stickers-locked",
                            f = !a && l.length > 0,
                            g = m.length;
                        a ||
                            p(
                                t,
                                i.map((e) => r(e, !1)),
                                s.columns,
                            );
                        let E = m.length;
                        (a ||
                            p(
                                t,
                                l.map((e) => r(e, !0)),
                                s.columns,
                            ),
                            h.push({
                                type: t,
                                sectionId: n,
                                listbox: u,
                                isLocked: !1,
                                rows: a ? [] : e9(i, s.columns).map((e, t) => o(e, g + t * s.columns)),
                                rowHeight: s.rowPitch,
                                rowGap: s.rowGap,
                                headerHeight: 40,
                                footerHeight: 41 * !!f,
                            }),
                            l.length > 0 &&
                                h.push({
                                    type: t,
                                    sectionId: n,
                                    listbox: d,
                                    isLocked: !0,
                                    rows: f ? e9(l, s.columns).map((e, t) => o(e, E + t * s.columns)) : [],
                                    rowHeight: s.rowPitch,
                                    rowGap: s.rowGap,
                                    headerHeight: 40 * !!f,
                                    footerHeight: 33 * !!f,
                                }));
                    }
                    for (let e of i)
                        switch (e) {
                            case "emoji":
                                I({
                                    type: "emoji",
                                    sectionId: "search-emoji",
                                    unlocked: l,
                                    locked: s,
                                    layout: g,
                                    toItem: (e, t) => ({ type: "emoji", emoji: e, isLocked: t }),
                                    toRow: (e, t) => ({
                                        kind: "emoji",
                                        items: e,
                                        startIndex: t,
                                        template: g.rowTemplate,
                                    }),
                                });
                                break;
                            case "sticker":
                                I({
                                    type: "sticker",
                                    sectionId: "search-stickers",
                                    unlocked: r,
                                    locked: o,
                                    layout: E,
                                    toItem: (e, t) => ({ type: "sticker", sticker: e, isLocked: t }),
                                    toRow: (e, t) => ({
                                        kind: "sticker",
                                        items: e,
                                        startIndex: t,
                                        template: E.rowTemplate,
                                    }),
                                });
                                break;
                            case "gif": {
                                let e = c.has(eM),
                                    t = m.length;
                                (e ||
                                    p(
                                        "gif",
                                        a.map((e) => ({ type: "gif", gif: e })),
                                        2,
                                    ),
                                    h.push({
                                        type: "gif",
                                        sectionId: eM,
                                        listbox: "gifs",
                                        isLocked: !1,
                                        rows: e ? [] : [{ kind: "gif", startIndex: t, count: a.length }],
                                        rowHeight: d,
                                        rowGap: 0,
                                        headerHeight: 40,
                                        footerHeight: 0,
                                    }));
                            }
                        }
                    return { items: m, groups: f, searchSections: h };
                })({
                    shownSectionTypes: t_,
                    emojis: eI,
                    lockedEmojis: eA,
                    sendableStickers: ej,
                    lockedStickers: eN,
                    gifItems: e8,
                    collapsedSections: tm,
                    gridWidth: ta,
                    gifHeight: tC?.height ?? 0,
                }),
            [t_, eI, eA, ej, eN, e8, tm, ta, tC],
        ),
        tv = tN.find((e) => "gif" === e.type)?.start ?? 0,
        tb = l.useMemo(() => {
            let e = new Map();
            return (tj.forEach((t, n) => e.set(eY(t), n)), e);
        }, [tj]);
    (l.useEffect(() => {
        eW(null);
    }, [ef]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eV.getState();
            if (null == e) return;
            let i = tb.get(eY(e));
            null == i ? eW(null) : i !== t && eW(e, i, n);
        }, [tb]));
    let [tR, tO] = l.useState(null),
        tT = (0, j.Mq)({
            pickerIntention: h,
            selectedChannel: d,
            fallbackGuildId: d?.guild_id,
            closePopout: en,
            onSelectEmoji: V,
            setUpsellConfigs: ee ?? tO,
            emojiSelectAnalytics: (e, t) => {
                (0, C.Wf)({
                    emoji: e.emoji,
                    location: { ...eE, object: es.ZSU.EMOJI },
                    searchQuery: ef,
                    isLocked: null != t,
                    intention: h,
                    messageId: el,
                });
            },
        }),
        tk = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tT(
                        {
                            type: j.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eR.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eR.s.SEARCH_RESULTS,
                            subCategory: eR.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: ei },
                    );
                if ("gif" === e.type) {
                    if (null == X) return;
                    let t = e8.indexOf(e.gif);
                    (A.g4({
                        type: es.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: e8.length,
                        totalResults: e8.length,
                        query: e$,
                        gifId: e.gif.id,
                        location: et,
                    }),
                        X.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == W || null == d) return;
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
                    currentUser: ey,
                    channel: d,
                    onSelect: () => {
                        ((0, T.nQ)(i, ef, eL), W.onSelect(e.sticker, w.D6.STICKER_PICKER));
                    },
                });
            },
            [tT, ei, W, X, e8, e$, ey, d, ef, eL, et],
        ),
        tL = l.useRef({ items: tj, selectItem: tk });
    l.useLayoutEffect(() => {
        tL.current = { items: tj, selectItem: tk };
    });
    let tw = l.useCallback((e) => {
            let t = tL.current.items[e];
            null != t && eW(t, e, !0);
        }, []),
        tP = l.useCallback((e, t) => {
            let n = tL.current,
                i = n.items[e];
            null != i && n.selectItem(i, { shiftKey: t.shiftKey });
        }, []),
        tM = (0, m.bG)([S.Ay], () => S.Ay.diversitySurrogate),
        tD = l.useMemo(() => ("" !== tM ? f.A.convert.toCodePoint(tM) : ""), [tM]),
        tU = K.Sf.useSetting(),
        tG = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e5,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        surrogateCodePoint: tD,
                        allowAnimatedEmoji: tU,
                        onInspect: tw,
                        onSelect: tP,
                    },
                    eq(e),
                ),
            [tD, tU, tw, tP],
        ),
        tF = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e5,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        surrogateCodePoint: tD,
                        allowAnimatedEmoji: tU,
                        onInspect: tw,
                        onSelect: tP,
                    },
                    eq(e),
                ),
            [tD, tU, tw, tP],
        ),
        tK = l.useCallback(
            (e, t) => (0, i.jsx)(e4, { sticker: e, index: t, isLocked: !1, onInspect: tw, onSelect: tP }, e.id),
            [tw, tP],
        ),
        tJ = l.useCallback(
            (e, t) => (0, i.jsx)(e4, { sticker: e, index: t, isLocked: !0, onInspect: tw, onSelect: tP }, e.id),
            [tw, tP],
        ),
        tH = l.useMemo(() => {
            switch (Q) {
                case "emoji": {
                    let e = eI[0] ?? eA[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === eI.length };
                }
                case "sticker": {
                    let e = ej[0] ?? eN[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === ej.length };
                }
                case "gif":
                    return;
            }
        }, [Q, eI, eA, ej, eN]),
        tV = null == tH ? null : (tb.get(eY(tH)) ?? null);
    l.useLayoutEffect(() => (eV.setState({ defaultIndex: tV }), () => eV.setState({ defaultIndex: null })), [tV]);
    let t$ = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tj.length - 1, e)),
                    n = tj[t];
                if (null == n) return;
                eW(n, t);
                let i = tt(em.current, t);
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
                })(tS, t);
                null != l &&
                    (ti.current?.scrollRowIntoView(l),
                    (function e(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let l = tt(t.current, n);
                            null != l ? l.scrollIntoView({ block: "nearest" }) : i < 10 && e(t, n, i + 1);
                        });
                    })(em, t));
            },
            [tj, tS],
        ),
        tB = l.useCallback(
            (e, t) => {
                let n = tN.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = tN[n];
                if (null == i) return;
                let l = i.columns,
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void t$(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void t$(i.start + s - l);
                let a = tN[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                t$(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [tN, t$],
        ),
        tz = l.useCallback(
            (e) => {
                let { focusedIndex: t, defaultIndex: n } = eV.getState(),
                    i = t ?? n;
                switch (e.key) {
                    case eO.dh.ARROW_RIGHT:
                        (e.preventDefault(), t$(null == i ? 0 : i + 1));
                        break;
                    case eO.dh.ARROW_LEFT:
                        (e.preventDefault(), t$(null == i ? 0 : i - 1));
                        break;
                    case eO.dh.ARROW_DOWN:
                        (e.preventDefault(), null == i ? t$(0) : tB(i, 1));
                        break;
                    case eO.dh.ARROW_UP:
                        (e.preventDefault(), null == i ? t$(0) : tB(i, -1));
                        break;
                    case eO.dh.ENTER: {
                        let t = null == i ? tH : tj[i];
                        if (null == t) return;
                        (e.preventDefault(), tk(t, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tj, t$, tB, tk, tH],
        );
    l.useImperativeHandle(er, () => ({ handleKeyDown: tz }), [tz]);
    let tW = e_ && !ex,
        tZ = tA || ty || tx,
        tX = "" !== ef && !tZ && !tW;
    function tq(e) {
        return (0, i.jsx)(Z.A, { emojis: [...eI, ...eA].slice(0, 3), totalCount: eI.length + eA.length, className: e });
    }
    function tY(e) {
        return (0, i.jsx)($.A, {
            items: [...ej, ...eN]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: eL,
            framed: !0,
            className: e,
        });
    }
    function tQ(e) {
        return e8.length > 0 ? (0, i.jsx)(q.JB, { items: e8, className: e }) : void 0;
    }
    ((c =
        "" ===
        (a = tS
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(eF)
            .join(" "))
            ? null
            : a),
        l.useLayoutEffect(() => (eV.setState({ listboxIds: c }), () => eV.setState({ listboxIds: null })), [c]));
    let t0 = {
            emoji: {
                icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default["T/w5HF"]),
                preview: tq(),
            },
            sticker: {
                icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.u3qPjv),
                preview: tY(),
            },
            gif: {
                icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.uSmpaV),
                preview: tQ(),
            },
        },
        t1 = l.useMemo(() => {
            let e,
                t =
                    ((e = e7[0]),
                    tS.map((t) => {
                        let n = e;
                        return (
                            (e += t.headerHeight + t.rows.reduce((e, n, i) => e + te(t, i), 0) + t.footerHeight), n
                        );
                    }));
            return tS.flatMap((e, n) => (e.isLocked ? [] : [{ id: e.type, sectionIndex: n, top: t[n] }]));
        }, [tS]),
        t2 =
            ((t = tZ ? (tl?.height ?? 0) : 0),
            l.useMemo(() => {
                if (t <= 0) return eu;
                let e = tc + t - ec;
                return t1.flatMap((t, n) => {
                    let { id: i, top: l } = t;
                    if (0 === n) return [];
                    let s = e - (t1.length - 1 - n) * ea;
                    return l + ea > s ? [i] : [];
                });
            }, [t1, tc, t]));
    ((n = tZ ? to : null),
        (s = ew.eK),
        l.useEffect(() => {
            if (null == n) return;
            let e = `.${CSS.escape(ev.ln)}`,
                t = `.${CSS.escape(eb.yW)}`;
            function i() {
                if (null != n)
                    for (let i of n.querySelectorAll(e)) {
                        let e = i.parentElement?.querySelector(t),
                            n = i.getBoundingClientRect().top,
                            l = e?.getBoundingClientRect(),
                            r = null != l && l.top - 44 < i.getBoundingClientRect().bottom;
                        if (null == l || !r || l.bottom <= n) {
                            i.classList.remove(s);
                            continue;
                        }
                        (i.classList.add(s),
                            i.style.setProperty("--custom-nitro-glow-heading-offset", `${n - (l.top - 44)}px`),
                            i.style.setProperty("--custom-nitro-glow-heading-end", `${l.bottom - n}px`));
                    }
            }
            (i(), n.addEventListener("scroll", i, { passive: !0 }));
            let l = new ResizeObserver(i);
            return (
                null != n.firstElementChild && l.observe(n.firstElementChild),
                () => {
                    (n.removeEventListener("scroll", i), l.disconnect());
                }
            );
        }, [n, s]));
    let { imagePool: t3, videoPool: t5 } = (0, R.d5)(),
        t4 = l.useMemo(() => ({ root: to, rootMargin: "100% 0px" }), [to]),
        t8 = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    s = tS[n],
                    r = s?.rows[l];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, i.jsx)(
                        e6,
                        {
                            gifs: e8,
                            isPending: tn,
                            firstIndex: tv,
                            layout: tC,
                            imagePool: t3,
                            videoPool: t5,
                            viewportObserverOptions: t4,
                            onInspect: tw,
                            onSelect: tP,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? tF : tG) : null;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? ew.fP : ew.sd,
                        style: { gridTemplateColumns: r.template, height: te(s, l), alignContent: "start" },
                        children:
                            "emoji" === r.kind
                                ? r.items.map((e, t) => o?.(e, r.startIndex + t))
                                : r.items.map((e, t) =>
                                      s.isLocked ? tJ(e, r.startIndex + t) : tK(e, r.startIndex + t),
                                  ),
                    },
                    e,
                );
            },
            [tS, e8, tn, tv, tC, t3, t5, t4, tw, tP, tG, tF, tK, tJ],
        ),
        t6 = l.useMemo(() => tS.map((e) => e.rows.length), [tS]),
        t7 = l.useMemo(() => t6.reduce((e, t) => e + t, 0), [t6]),
        t9 = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    l = tS[n];
                return null == l ? 0 : te(l, i);
            },
            [tS],
        ),
        ne = l.useCallback((e) => tS[e]?.headerHeight ?? 0, [tS]),
        nt = l.useCallback((e) => tS[e]?.footerHeight ?? 0, [tS]);
    return (0, i.jsxs)("div", {
        ref: em,
        id: eD,
        role: "group",
        tabIndex: -1,
        "aria-label": ek.intl.string(eT.default.bGjkAy),
        className: ew.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (o = t2.length) ? 0 : o * ea + ec}px` },
        onMouseLeave: eZ,
        onMouseMove: eX,
        children: [
            tX ? (0, i.jsx)(x.A, { className: ew.wV, message: ek.intl.string(eT.default.prSmEH) }) : null,
            tZ
                ? (0, i.jsx)(_.A, {
                      role: "none presentation",
                      className: ew.XG,
                      listPadding: e7,
                      renderRow: t8,
                      renderSection: function (e, t) {
                          let n = tS[e];
                          if (null == n) return null;
                          let l = t0[n.type],
                              s = tS[e + 1],
                              o = s?.isLocked === !0 && s.type === n.type;
                          if (n.isLocked) {
                              let l = ek.intl.string("emoji" === n.type ? eT.default.flJBig : eT.default.ewW6pM);
                              return (0, i.jsxs)(
                                  "div",
                                  {
                                      role: "group",
                                      "aria-label": l,
                                      [Y.uQ]: e,
                                      className: r()(ew.R_, eb.ES, eb.yW, eb.Mk, tE(n.sectionId)),
                                      children: [
                                          (0, i.jsxs)("div", {
                                              className: ew.Dq,
                                              children: [
                                                  n.rows.length > 0
                                                      ? (0, i.jsx)(B.A, {
                                                            className: r()(ew.wx, ew.a3),
                                                            icon: (0, i.jsx)(I.NitroWheelIcon, {
                                                                size: "xs",
                                                                color: "currentColor",
                                                            }),
                                                            children: l,
                                                        })
                                                      : null,
                                                  (0, i.jsx)("div", {
                                                      id: eF(n.listbox),
                                                      role: "listbox",
                                                      "aria-label": l,
                                                      children: t,
                                                  }),
                                              ],
                                          }),
                                          n.rows.length > 0 ? (0, i.jsx)(z.v, {}) : null,
                                      ],
                                  },
                                  n.listbox,
                              );
                          }
                          let a = tp(n.sectionId),
                              c =
                                  "emoji" === n.type
                                      ? tq(a.className)
                                      : "sticker" === n.type
                                        ? tY(a.className)
                                        : tQ(a.className);
                          return (0, i.jsxs)(
                              "section",
                              {
                                  role: "group",
                                  [eo]: n.type,
                                  [Y.uQ]: e,
                                  className: r()(ew.uW, ev.uW, tE(n.sectionId)),
                                  "aria-label": l.label,
                                  children: [
                                      (0, i.jsx)(B.A, {
                                          className: r()(ew.wx, ev.ln),
                                          icon: l.icon,
                                          isCollapsed: tg(n.sectionId),
                                          onClick: () => th(n.sectionId, e),
                                          collapsedPreview: c,
                                          isPreviewShown: a.isVisible,
                                          children: l.label,
                                      }),
                                      "gif" === n.type
                                          ? t
                                          : (0, i.jsx)("div", {
                                                id: eF(n.listbox),
                                                role: "listbox",
                                                "aria-label": l.label,
                                                children: t,
                                            }),
                                      o && s.rows.length > 0
                                          ? (0, i.jsx)("div", {
                                                className: ew.R_,
                                                [Y.zZ]: !0,
                                                children: (0, i.jsx)(z.p, {}),
                                            })
                                          : null,
                                  ],
                              },
                              n.listbox,
                          );
                      },
                      rowCount: t7,
                      rowCountBySection: t6,
                      rowHeight: t9,
                      sectionHeaderHeight: ne,
                      sectionFooterHeight: nt,
                      stickyHeaders: !0,
                      onScroll: tu,
                      onResize: tr,
                      ref: ti,
                  })
                : null,
            (0, i.jsx)(ed, { list: ti, sections: t1, stuckIds: t2, footers: t0 }),
            (0, i.jsx)(e3, { indexOf: tb, defaultItem: tH ?? null, channel: d, pickerIntention: h }),
            eP ? (0, i.jsx)(G.A, { onUpsellClicked: en }) : null,
            null == ee && tR?.type === j.a2.PREMIUM
                ? (0, i.jsx)(N.default, {
                      onUpsellClicked: en,
                      emojiDescriptor: tR.emojiDescriptor,
                      pickerIntention: h,
                      analyticsLocation: eE,
                      onClose: () => tO(null),
                      channel: d,
                  })
                : null,
        ],
    });
}
