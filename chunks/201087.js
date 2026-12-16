(n.d(t, { Ay: () => tl, vm: () => eZ }), n(321073));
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
                      B.Ay,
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
function eS(e) {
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
var eN = n(710790),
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
function eG() {}
let eF = new Set();
function eK(e) {
    return `${eD}-${e}`;
}
function eJ(e) {
    return `${eD}-${e}`;
}
function eH(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eV = q.WZ.slice(0, 6).map((e, t) => ({ key: `${eM}:skeleton:${t}`, width: 100, height: e })),
    e$ = "";
b.RQ.subscribe((e) => {
    "" === e.searchQuery && (e$ = "");
});
let eB = (0, c.v)(() => ({
    item: null,
    focusedIndex: null,
    defaultIndex: null,
    isFocusedTileMounted: !1,
    isFromPointer: !1,
    listboxIds: null,
}));
function ez(e) {
    l.useLayoutEffect(() => {
        if (e) return (eB.setState({ isFocusedTileMounted: !0 }), () => eB.setState({ isFocusedTileMounted: !1 }));
    }, [e]);
}
function eW(e) {
    return (t) => t.focusedIndex === e || (null == t.focusedIndex && t.defaultIndex === e);
}
function eZ() {
    let e = eB((e) => (e.isFocusedTileMounted ? e.focusedIndex : null)),
        t = eB((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eK(e) }), [e, t]);
}
function eX(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eB.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function eq() {
    eB.getState().isFromPointer && eX(null);
}
function eY(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${W.se}]`))) ||
        eq();
}
function eQ(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function e0(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eQ(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, q.se)(e.gif)}`;
    }
}
let e1 = a()(C.bo, 200),
    e2 = a()(C.Wi, 200),
    e3 = a()(T.Qz, 200),
    e5 = a()(T.HA, 200);
function e4(e) {
    let { indexOf: t, defaultItem: n, channel: l, pickerIntention: s } = e,
        r = eB((e) => e.item);
    return (0, i.jsx)(eS, {
        className: ew.qV,
        item: null != r && t.has(e0(r)) ? r : n,
        channel: l,
        pickerIntention: s,
    });
}
let e8 = l.memo(function (e) {
        let {
                emoji: t,
                index: n,
                isLocked: l,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
                onInspect: a,
                onSelect: c,
            } = e,
            u = eB(eW(n));
        ez(eB((e) => e.focusedIndex === n));
        let d = (0, V.N)(t);
        return (0, i.jsx)(h.D, {
            [eP]: n,
            id: eK(n),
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
    e6 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = eB(eW(n)),
            c = eB((e) => e.focusedIndex === n);
        ez(c);
        let u = (0, M.h)(t);
        return (0, i.jsx)(h.D, {
            [eP]: n,
            id: eK(n),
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
    e7 = l.memo(function (e) {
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
            f = eB((e) => e.focusedIndex === n);
        ez(f);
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
            style: eH(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(R.uG, {
                          id: eK(n),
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
function e9(e) {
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
        id: eJ("gifs"),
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
                        (0, i.jsx)(q.ow, { style: { position: "absolute", ...eH(e) } }, eV[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e7,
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
let te = [0, 8, 72, 16];
function tt(e, t) {
    let n = [];
    for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
    return n;
}
function tn(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function ti(e, t) {
    return e?.querySelector(`[${eP}="${t}"]`) ?? null;
}
function tl(e) {
    var t, n, s, o;
    let a,
        c,
        {
            channel: d,
            pickerIntention: h,
            config: { emoji: V, stickers: W, gifs: X, isTabScoped: Q },
            primaryType: ee,
            setUpsellConfigs: et,
            analyticsLocation: en,
            closePopout: ei,
            isBurstReaction: el = !1,
            messageId: er,
            ref: em,
        } = e,
        ef = l.useRef(null),
        eh = (0, b.RQ)((e) => e.searchQuery),
        eg = (function (e, t) {
            let n = (0, b.RQ)((e) => e.searchQuery),
                [i, s] = l.useState(() => e$),
                r = l.useCallback((e) => {
                    ((e$ = e), s(e));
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
                        l === e$ || (r(l), "gif" === t && (n.preventDefault(), n.stopPropagation()));
                    }
                    return (
                        document.addEventListener("keydown", n, !0),
                        () => document.removeEventListener("keydown", n, !0)
                    );
                }, [e, t, r]),
                "" === n ? "" : i
            );
        })(ef, ee),
        eE = (0, b.RQ)((e) => e.isSearchSuggestion),
        ep = l.useMemo(() => ({ ...en, section: es.JJy.EMOJI_PICKER_POPOUT }), [en]),
        eI = null != V,
        eA = (0, C.sL)(eI ? eh : "", d, h),
        ey = l.useMemo(() => eA?.unlocked ?? [], [eA]),
        ex = l.useMemo(() => eA?.locked ?? [], [eA]);
    (0, k.XQ)();
    let e_ = (0, m.bG)([J.default], () => J.default.getCurrentUser()),
        eC = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        ej = null != W,
        eS = l.useMemo(() => (ej && eC ? (0, U.y)(eh, e_, d) : null), [ej, eC, eh, e_, d]),
        eL = l.useMemo(() => eS?.sendable ?? [], [eS]),
        eP = l.useMemo(() => eS?.sendableWithPremium ?? [], [eS]),
        eK = eL.length + eP.length,
        eH = (0, O.P)((e) => e.showPremiumUpsell),
        ez = null != X,
        eW = (0, m.bG)([H.A], () => H.A.getQuery());
    (l.useEffect(() => {
        ez && "" !== eg && eW !== eg && A.$P(eg, es.dD.SEARCH, !1, void 0, en);
    }, [ez, eg, eW, en]),
        l.useEffect(() => {
            ez && (0, eN.X)({ trackOpened: !1 });
        }, [ez]));
    let eZ = (0, m.bG)([H.A], () => H.A.getResultQuery()),
        e7 = (0, m.bG)([H.A], () => H.A.getResultItems()),
        tl = ez && eZ !== eh,
        ts = l.useMemo(() => (ez ? e7 : []), [ez, e7]),
        tr = tl && 0 === ts.length;
    (l.useEffect(() => {
        null == v.Om.getAnalyticsId() && (0, C.V$)({ intention: h, location: ep });
    }, [h, ep]),
        l.useEffect(() => {
            if ("" === eh || !eI) return;
            let e = v.Om.getAnalyticsId();
            ey.length + ex.length === 0
                ? e1({ location: ep, searchQuery: eh, intention: h, loadId: e })
                : e2({
                      totalResults: ey.length + ex.length,
                      numEmojiLocked: ex.length,
                      location: ep,
                      searchQuery: eh,
                      intention: h,
                      loadId: e,
                  });
        }, [eh, eI, ey.length, ex.length, ep, h]),
        l.useEffect(() => {
            "" !== eh && null != eS && (0 === eK ? e3(eh) : e5(eh, eK, eE));
        }, [eh, eS, eK, eE]),
        l.useEffect(
            () => () => {
                (e1.cancel(), e2.cancel(), e3.cancel(), e5.cancel(), eX(null));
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
    }, [eh]);
    let tm = Math.max(0, (ta?.width ?? 0) - te[3] - te[1]),
        [tf, th] = l.useState(0),
        tg = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        tE = l.useMemo(() => (Q ? eF : new Set(tg)), [Q, tg]),
        tp = l.useCallback((e) => {
            y.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tI,
            isHeaderCollapsed: tA,
            getSectionClassName: ty,
            getSectionTransition: tx,
            getPreview: t_,
        } = (0, Y.Ay)({ listRef: to, collapsedSections: tE, setCollapsedSections: tp }),
        tC = l.useMemo(() => [ee, ...eU.filter((e) => e !== ee)], [ee]),
        tj = ey.length > 0 || ex.length > 0,
        tS = eL.length + eP.length > 0,
        tN = ez && (tl || ts.length > 0),
        tv = l.useMemo(() => tC.filter((e) => ("emoji" === e ? tj : "sticker" === e ? tS : tN)), [tC, tj, tS, tN]),
        tb = l.useMemo(() => {
            var e;
            let t, n;
            return tm > 0
                ? ((e = tr ? eV : ts),
                  (t = (tm - 8 - q.j$) / 2),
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
        }, [tm, tr, ts]),
        {
            items: tR,
            groups: tO,
            searchSections: tT,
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
                                rows: m ? [] : tt(i, s.columns).map((e, t) => o(e, p + t * s.columns)),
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
                                    rows: h ? tt(l, s.columns).map((e, t) => o(e, A + t * s.columns)) : [],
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
                                let e = c.has(eM),
                                    t = f.length;
                                (e ||
                                    I(
                                        "gif",
                                        a.map((e) => ({ type: "gif", gif: e })),
                                        2,
                                    ),
                                    g.push({
                                        type: "gif",
                                        sectionId: eM,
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
                    shownSectionTypes: tv,
                    emojis: ey,
                    lockedEmojis: ex,
                    sendableStickers: eL,
                    lockedStickers: eP,
                    gifItems: ts,
                    collapsedSections: tE,
                    isTabScoped: Q,
                    gridWidth: tm,
                    gifHeight: tb?.height ?? 0,
                }),
            [tv, ey, ex, eL, eP, ts, tE, Q, tm, tb],
        ),
        tk = tO.find((e) => "gif" === e.type)?.start ?? 0,
        tL = l.useMemo(() => {
            let e = new Map();
            return (tR.forEach((t, n) => e.set(e0(t), n)), e);
        }, [tR]);
    (l.useEffect(() => {
        eX(null);
    }, [eh]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eB.getState();
            if (null == e) return;
            let i = tL.get(e0(e));
            null == i ? eX(null) : i !== t && eX(e, i, n);
        }, [tL]));
    let [tw, tP] = l.useState(null),
        tM = (0, j.Mq)({
            pickerIntention: h,
            selectedChannel: d,
            fallbackGuildId: d?.guild_id,
            closePopout: ei,
            onSelectEmoji: V?.onSelect ?? eG,
            setUpsellConfigs: et ?? tP,
            emojiSelectAnalytics: (e, t) => {
                (0, C.Wf)({
                    emoji: e.emoji,
                    location: { ...ep, object: es.ZSU.EMOJI },
                    searchQuery: eh,
                    isLocked: null != t,
                    intention: h,
                    messageId: er,
                });
            },
        }),
        tD = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tM(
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
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: el },
                    );
                if ("gif" === e.type) {
                    if (null == X) return;
                    let t = ts.indexOf(e.gif);
                    (A.g4({
                        type: es.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: ts.length,
                        totalResults: ts.length,
                        query: eZ,
                        gifId: e.gif.id,
                        location: en,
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
                    currentUser: e_,
                    channel: d,
                    onSelect: () => {
                        ((0, T.nQ)(i, eh, eK), W.onSelect(e.sticker, w.D6.STICKER_PICKER));
                    },
                });
            },
            [tM, el, W, X, ts, eZ, e_, d, eh, eK, en],
        ),
        tU = l.useRef({ items: tR, selectItem: tD });
    l.useLayoutEffect(() => {
        tU.current = { items: tR, selectItem: tD };
    });
    let tG = l.useCallback((e) => {
            let t = tU.current.items[e];
            null != t && eX(t, e, !0);
        }, []),
        tF = l.useCallback((e, t) => {
            let n = tU.current,
                i = n.items[e];
            null != i && n.selectItem(i, { shiftKey: t.shiftKey });
        }, []),
        tK = (0, m.bG)([N.Ay], () => N.Ay.diversitySurrogate),
        tJ = l.useMemo(() => ("" !== tK ? f.A.convert.toCodePoint(tK) : ""), [tK]),
        tH = K.Sf.useSetting(),
        tV = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e8,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        surrogateCodePoint: tJ,
                        allowAnimatedEmoji: tH,
                        onInspect: tG,
                        onSelect: tF,
                    },
                    eQ(e),
                ),
            [tJ, tH, tG, tF],
        ),
        t$ = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e8,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        surrogateCodePoint: tJ,
                        allowAnimatedEmoji: tH,
                        onInspect: tG,
                        onSelect: tF,
                    },
                    eQ(e),
                ),
            [tJ, tH, tG, tF],
        ),
        tB = l.useCallback(
            (e, t) => (0, i.jsx)(e6, { sticker: e, index: t, isLocked: !1, onInspect: tG, onSelect: tF }, e.id),
            [tG, tF],
        ),
        tz = l.useCallback(
            (e, t) => (0, i.jsx)(e6, { sticker: e, index: t, isLocked: !0, onInspect: tG, onSelect: tF }, e.id),
            [tG, tF],
        ),
        tW = l.useMemo(() => {
            switch (ee) {
                case "emoji": {
                    let e = ey[0] ?? ex[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === ey.length };
                }
                case "sticker": {
                    let e = eL[0] ?? eP[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === eL.length };
                }
                case "gif":
                    return;
            }
        }, [ee, ey, ex, eL, eP]),
        tZ = null == tW ? null : (tL.get(e0(tW)) ?? null);
    l.useLayoutEffect(() => (eB.setState({ defaultIndex: tZ }), () => eB.setState({ defaultIndex: null })), [tZ]);
    let tX = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tR.length - 1, e)),
                    n = tR[t];
                if (null == n) return;
                eX(n, t);
                let i = ti(ef.current, t);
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
                })(tT, t);
                null != l &&
                    (to.current?.scrollRowIntoView(l),
                    (function e(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let l = ti(t.current, n);
                            null != l ? l.scrollIntoView({ block: "nearest" }) : i < 10 && e(t, n, i + 1);
                        });
                    })(ef, t));
            },
            [tR, tT],
        ),
        tq = l.useCallback(
            (e, t) => {
                let n = tO.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = tO[n];
                if (null == i) return;
                let l = i.columns,
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void tX(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tX(i.start + s - l);
                let a = tO[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                tX(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [tO, tX],
        ),
        tY = l.useCallback(
            (e) => {
                let { focusedIndex: t, defaultIndex: n } = eB.getState(),
                    i = t ?? n;
                switch (e.key) {
                    case eO.dh.ARROW_RIGHT:
                        (e.preventDefault(), tX(null == i ? 0 : i + 1));
                        break;
                    case eO.dh.ARROW_LEFT:
                        (e.preventDefault(), tX(null == i ? 0 : i - 1));
                        break;
                    case eO.dh.ARROW_DOWN:
                        (e.preventDefault(), null == i ? tX(0) : tq(i, 1));
                        break;
                    case eO.dh.ARROW_UP:
                        (e.preventDefault(), null == i ? tX(0) : tq(i, -1));
                        break;
                    case eO.dh.ENTER: {
                        let t = null == i ? tW : tR[i];
                        if (null == t) return;
                        (e.preventDefault(), tD(t, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tR, tX, tq, tD, tW],
        );
    l.useImperativeHandle(em, () => ({ handleKeyDown: tY }), [tY]);
    let tQ = ej && !eC,
        t0 = tj || tS || tN,
        t1 = "" !== eh && !t0 && !tQ;
    function t2(e) {
        return (0, i.jsx)(Z.A, { emojis: [...ey, ...ex].slice(0, 3), totalCount: ey.length + ex.length, className: e });
    }
    function t3(e) {
        return (0, i.jsx)($.A, {
            items: [...eL, ...eP]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: eK,
            framed: !0,
            className: e,
        });
    }
    function t5(e) {
        return ts.length > 0 ? (0, i.jsx)(q.JB, { items: ts, className: e }) : void 0;
    }
    ((c =
        "" ===
        (a = tT
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(eJ)
            .join(" "))
            ? null
            : a),
        l.useLayoutEffect(() => (eB.setState({ listboxIds: c }), () => eB.setState({ listboxIds: null })), [c]));
    let t4 = {
            emoji: {
                icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default["T/w5HF"]),
                preview: t2(),
            },
            sticker: {
                icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.u3qPjv),
                preview: t3(),
            },
            gif: {
                icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.uSmpaV),
                preview: t5(),
            },
        },
        t8 = l.useMemo(() => {
            let e,
                t =
                    ((e = te[0]),
                    tT.map((t) => {
                        let n = e;
                        return (
                            (e += t.headerHeight + t.rows.reduce((e, n, i) => e + tn(t, i), 0) + t.footerHeight), n
                        );
                    }));
            return tT.flatMap((e, n) => (e.isLocked ? [] : [{ id: e.type, sectionIndex: n, top: t[n] }]));
        }, [tT]),
        t6 =
            ((t = t0 ? (ta?.height ?? 0) : 0),
            l.useMemo(() => {
                if (t <= 0) return eu;
                let e = tf + t - ec;
                return t8.flatMap((t, n) => {
                    let { id: i, top: l } = t;
                    if (0 === n) return [];
                    let s = e - (t8.length - 1 - n) * ea;
                    return l + ea > s ? [i] : [];
                });
            }, [t8, tf, t]));
    ((n = t0 ? td : null),
        (s = ew.eK),
        l.useEffect(() => {
            if (null == n) return;
            let e = `.${CSS.escape(ev.ln)}`,
                t = `.${CSS.escape(eb.yW)}`;
            function i() {
                if (null != n)
                    for (let i of n.querySelectorAll(e)) {
                        let e = (function (e, t) {
                                let n = e.parentElement,
                                    i = n?.nextElementSibling;
                                return (
                                    e.closest(t) ??
                                    n?.querySelector(t) ??
                                    ((0, u.vq)(i, HTMLElement) && i.matches(t) ? i : null)
                                );
                            })(i, t),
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
    let { imagePool: t7, videoPool: t9 } = (0, R.d5)(),
        ne = l.useMemo(() => ({ root: td, rootMargin: "100% 0px" }), [td]),
        nt = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    s = tT[n],
                    r = s?.rows[l];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, i.jsx)(
                        e9,
                        {
                            gifs: ts,
                            isPending: tr,
                            firstIndex: tk,
                            layout: tb,
                            imagePool: t7,
                            videoPool: t9,
                            viewportObserverOptions: ne,
                            onInspect: tG,
                            onSelect: tF,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? t$ : tV) : null;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? ew.fP : ew.sd,
                        style: { gridTemplateColumns: r.template, height: tn(s, l), alignContent: "start" },
                        children:
                            "emoji" === r.kind
                                ? r.items.map((e, t) => o?.(e, r.startIndex + t))
                                : r.items.map((e, t) =>
                                      s.isLocked ? tz(e, r.startIndex + t) : tB(e, r.startIndex + t),
                                  ),
                    },
                    e,
                );
            },
            [tT, ts, tr, tk, tb, t7, t9, ne, tG, tF, tV, t$, tB, tz],
        ),
        nn = l.useMemo(() => tT.map((e) => e.rows.length), [tT]),
        ni = l.useMemo(() => nn.reduce((e, t) => e + t, 0), [nn]),
        nl = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    l = tT[n];
                return null == l ? 0 : tn(l, i);
            },
            [tT],
        ),
        ns = l.useCallback((e) => tT[e]?.headerHeight ?? 0, [tT]),
        nr = l.useCallback((e) => tT[e]?.footerHeight ?? 0, [tT]);
    return (0, i.jsxs)("div", {
        ref: ef,
        id: eD,
        role: "group",
        tabIndex: -1,
        "aria-label": ek.intl.string(eT.default.bGjkAy),
        className: ew.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (o = t6.length) ? 0 : o * ea + ec}px` },
        onMouseLeave: eq,
        onMouseMove: eY,
        children: [
            t1 ? (0, i.jsx)(x.A, { className: ew.wV, message: ek.intl.string(eT.default.prSmEH) }) : null,
            t0
                ? (0, i.jsx)(_.A, {
                      role: "none presentation",
                      className: ew.XG,
                      listPadding: te,
                      renderRow: nt,
                      renderSection: function (e, t) {
                          let n = tT[e];
                          if (null == n) return null;
                          let l = t4[n.type],
                              s = tT[e + 1],
                              o = s?.isLocked === !0 && s.type === n.type,
                              a = n.headerHeight > 0;
                          if (n.isLocked) {
                              let l = ek.intl.string("emoji" === n.type ? eT.default.flJBig : eT.default.ewW6pM);
                              return (0, i.jsxs)(
                                  "div",
                                  {
                                      role: "group",
                                      "aria-label": l,
                                      [Y.uQ]: e,
                                      className: r()(ew.R_, eb.ES, eb.yW, eb.Mk, ty(n.sectionId), {
                                          [ev.uW]: !Q,
                                          [ew.Pk]: Q,
                                          [ew.QK]: "opening" === tx(n.sectionId),
                                          [ew.hw]: "closing" === tx(n.sectionId),
                                      }),
                                      children: [
                                          (0, i.jsxs)("div", {
                                              className: ew.Dq,
                                              children: [
                                                  n.rows.length > 0
                                                      ? (0, i.jsx)(B.Ay, {
                                                            className: r()(ew.wx, ev.ln, ew.GS, { [ew.a]: Q }),
                                                            icon: (0, i.jsx)(I.NitroWheelIcon, {
                                                                size: "xs",
                                                                color: "currentColor",
                                                            }),
                                                            children: l,
                                                        })
                                                      : null,
                                                  (0, i.jsx)("div", {
                                                      id: eJ(n.listbox),
                                                      role: "listbox",
                                                      "aria-label": l,
                                                      children: t,
                                                  }),
                                              ],
                                          }),
                                          !Q && n.rows.length > 0 ? (0, i.jsx)(z.v, {}) : null,
                                      ],
                                  },
                                  n.listbox,
                              );
                          }
                          let c = t_(n.sectionId),
                              u =
                                  "emoji" === n.type
                                      ? t2(c.className)
                                      : "sticker" === n.type
                                        ? t3(c.className)
                                        : t5(c.className);
                          return (0, i.jsxs)(
                              "section",
                              {
                                  role: "group",
                                  [eo]: n.type,
                                  [Y.uQ]: e,
                                  className: r()(ew.uW, ty(n.sectionId), {
                                      [ev.uW]: !Q,
                                      [ew.Zd]: a && o && s.rows.length > 0,
                                  }),
                                  "aria-label": l.label,
                                  children: [
                                      a
                                          ? (0, i.jsx)(B.Ay, {
                                                className: r()(ew.wx, ev.ln, { [ew.a]: Q }),
                                                icon: l.icon,
                                                ...(Q
                                                    ? null
                                                    : {
                                                          isCollapsed: tA(n.sectionId),
                                                          onClick: () => tI(n.sectionId, e, o ? e + 1 : e),
                                                          collapsedPreview: u,
                                                          isPreviewShown: c.isVisible,
                                                      }),
                                                children: l.label,
                                            })
                                          : null,
                                      "gif" === n.type
                                          ? t
                                          : (0, i.jsx)("div", {
                                                id: eJ(n.listbox),
                                                role: "listbox",
                                                "aria-label": l.label,
                                                children: t,
                                            }),
                                      a && o && s.rows.length > 0
                                          ? (0, i.jsx)("div", {
                                                className: r()(ew.R_, {
                                                    [ew.q4]: "opening" === tx(n.sectionId),
                                                    [ew.LO]: "closing" === tx(n.sectionId),
                                                }),
                                                [Y.zZ]: !0,
                                                children: (0, i.jsx)(z.p, {}),
                                            })
                                          : null,
                                  ],
                              },
                              n.listbox,
                          );
                      },
                      rowCount: ni,
                      rowCountBySection: nn,
                      rowHeight: nl,
                      sectionHeaderHeight: ns,
                      sectionFooterHeight: nr,
                      stickyHeaders: !0,
                      onScroll: th,
                      onResize: tu,
                      ref: to,
                  })
                : null,
            (0, i.jsx)(ed, { list: to, sections: t8, stuckIds: t6, footers: t4 }),
            (0, i.jsx)(e4, { indexOf: tL, defaultItem: tW ?? null, channel: d, pickerIntention: h }),
            eH ? (0, i.jsx)(G.A, { onUpsellClicked: ei }) : null,
            null == et && tw?.type === j.a2.PREMIUM
                ? (0, i.jsx)(S.default, {
                      onUpsellClicked: ei,
                      emojiDescriptor: tw.emojiDescriptor,
                      pickerIntention: h,
                      analyticsLocation: ep,
                      onClose: () => tP(null),
                      channel: d,
                  })
                : null,
        ],
    });
}
