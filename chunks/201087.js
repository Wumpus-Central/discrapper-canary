(n.d(t, { Ay: () => tr, vm: () => ez }), n(321073));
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
    A = n(516521),
    y = n(497685),
    x = n(817281),
    _ = n(537652),
    j = n(770178),
    C = n(962125),
    N = n(822123),
    S = n(484333),
    v = n(148361),
    b = n(121681),
    R = n(850992),
    O = n(151271),
    T = n(884037),
    k = n(410558),
    w = n(891090),
    L = n(256449),
    P = n(898578),
    M = n(832628),
    D = n(378058),
    U = n(148355),
    G = n(172552),
    F = n(633014),
    K = n(984539),
    J = n(964404),
    H = n(253932),
    V = n(287809),
    $ = n(821102),
    B = n(690521),
    W = n(415078),
    z = n(546117),
    Z = n(37925),
    X = n(126136),
    q = n(914374),
    Y = n(414603),
    Q = n(740527),
    ee = n(182694),
    et = n(646514),
    en = n(708988),
    ei = n(212245),
    el = n(775602),
    es = n(149468),
    er = n(240248),
    eo = n(652215),
    ea = n(656334);
let ec = "data-expression-search-section",
    eu = (0, er.xI)(et.A.space.PX_40),
    ed = (0, er.xI)(et.A.space.PX_12),
    em = [];
function ef(e) {
    let { list: t, sections: n, stuckIds: l, footers: s, className: o } = e,
        a = (0, m.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        { location: c } = (0, ei.p)(),
        u = (0, O.RQ)((e) => e.activeView);
    return 0 === l.length
        ? null
        : (0, i.jsx)("div", {
              className: r()(ea.t$, o),
              children: l.map((e) => {
                  let l = s[e];
                  return (0, i.jsx)(
                      z.A,
                      {
                          className: ea.qr,
                          icon: l.icon,
                          onClick: () => {
                              var i;
                              let l;
                              es.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_SEARCH_SECTION_JUMPED, {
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
                                                      .querySelector(`[${ec}="${n}"]`)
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
                                  (0, i.jsx)(en.ArrowSmallDownIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      width: 16,
                                      height: 16,
                                      className: ea.UE,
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
var eh = n(770335),
    eg = n(956396),
    eE = n(413599),
    ep = n(71393),
    eI = n(531685),
    eA = n(400041),
    ey = n(974504),
    ex = n(148960),
    e_ = n(888600),
    ej = n(745421),
    eC = n(753670),
    eN = n(377912);
let eS = new Set();
function ev(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: o } = (0, eN.A)(t?.type === "gif" ? null : t),
        a = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, m.bG)([ep.A], () => (a?.type === eh.i.GUILD ? ep.A.getGuild(a.guildId) : null)),
        d = (0, m.bG)([eg.A], () => (a?.type === eh.i.PACK ? eg.A.getPack(a.packId) : null)),
        f = (0, m.bG)([eI.A], () => eI.A.isFocused()),
        h = (0, m.bG)([el.Ay], () => el.Ay.useReducedMotion),
        g = H.Sf.useSetting(),
        E = (0, e_.A)(a),
        p = (0, eC.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(ey.A, {
            isClosing: o,
            className: s,
            graphicPrimary: (0, ex.fZ)(r.emoji, {
                allowAnimatedEmoji: g,
                sectionsExpandedFromThreeRows: eS,
                theme: eE.A.theme,
            }),
            graphicSecondary: null != u ? (0, i.jsx)(eA.A, { guild: u, size: 32, shouldAnimate: !h && f }) : null,
            titlePrimary: (0, B.N)(r.emoji),
            titleSecondary: (0, ex.zU)({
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
    let { graphic: I, title: A } = (0, ej.s)(r.sticker);
    return (0, i.jsx)(ey.A, {
        isClosing: o,
        className: s,
        graphicPrimary: (0, i.jsx)(U.A, { isInteracting: !0, size: 40, sticker: r.sticker, disableAnimation: !0 }),
        graphicSecondary: I,
        titlePrimary: r.sticker.name,
        titleSecondary: A,
        isLocked: r.isLocked,
        glowColors: p,
    });
}
var eb = n(710790),
    eR = n(524177),
    eO = n(703305),
    eT = n(732139),
    ek = n(650583),
    ew = n(522174),
    eL = n(146587),
    eP = n(510366),
    eM = n(581184);
let eD = "data-search-index",
    eU = "search-gifs",
    eG = "expression-search-results",
    eF = ["emoji", "sticker", "gif"];
function eK(e) {
    return `${eG}-${e}`;
}
function eJ(e) {
    return `${eG}-${e}`;
}
function eH(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
function eV(e, t) {
    let n = (t - Q.j$) / 2,
        i = [, ,].fill(0);
    return {
        positions: e.map((e, t) => {
            let l = t % 2,
                s = e.width > 0 ? Math.round((n * e.height) / e.width) : n,
                r = { top: i[l], inlineStart: l * (n + Q.j$), width: n, height: s };
            return ((i[l] += s + Q.j$), r);
        }),
        height: Math.max(0, Math.max(...i) - Q.j$),
    };
}
let e$ = Q.WZ.slice(0, 6).map((e, t) => ({ key: `${eU}:skeleton:${t}`, width: 100, height: e })),
    eB = "";
O.RQ.subscribe((e) => {
    "" === e.searchQuery && (eB = "");
});
let eW = (0, c.v)(() => ({ item: null, focusedIndex: null, isFromPointer: !1, listboxIds: null }));
function ez() {
    let e = eW((e) => e.focusedIndex),
        t = eW((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eK(e) }), [e, t]);
}
function eZ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eW.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function eX() {
    eW.getState().isFromPointer && eZ(null);
}
function eq(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${X.se}]`))) ||
        eX();
}
function eY(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eQ(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eY(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, Q.se)(e.gif)}`;
    }
}
let e0 = a()(N.bo, 200),
    e1 = a()(N.Wi, 200),
    e2 = a()(w.Qz, 200),
    e3 = a()(w.HA, 200);
function e5(e) {
    let { indexOf: t, channel: n, pickerIntention: l } = e,
        s = eW((e) => e.item);
    return (0, i.jsx)(ev, {
        className: eM.qV,
        item: null != s && t.has(eQ(s)) ? s : null,
        channel: n,
        pickerIntention: l,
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
            u = eW((e) => e.focusedIndex === n),
            d = (0, B.N)(t);
        return (0, i.jsx)(h.D, {
            [eD]: n,
            id: eK(n),
            role: "option",
            "aria-selected": u,
            className: r()(eM._X, eP._, { [eM.VB]: u }),
            tabIndex: -1,
            "aria-label": l ? `${d}, ${eL.intl.string(ew.default.q1D42l)}` : d,
            onMouseEnter: () => a(n),
            onClick: (e) => c(n, e),
            children: (0, i.jsx)(Y.A, {
                emoji: "defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t,
                size: eT.as.MEDIUM,
                surrogateCodePoint: s,
                allowAnimatedEmoji: o,
            }),
        });
    }),
    e4 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = eW((e) => e.focusedIndex === n),
            c = (0, U.h)(t);
        return (0, i.jsx)(h.D, {
            [eD]: n,
            id: eK(n),
            role: "option",
            "aria-selected": a,
            className: r()(eM.fo, eP._, { [eM.VB]: a }),
            tabIndex: -1,
            "aria-label": l ? `${c}, ${eL.intl.string(ew.default.q1D42l)}` : c,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            children: (0, i.jsx)(U.A, { sticker: t, size: 96, isInteracting: a, disableAnimation: !a }),
        });
    }),
    e6 = l.memo(function (e) {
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
            f = eW((e) => e.focusedIndex === n),
            h = l.useRef(null),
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
            [eD]: n,
            className: eM.$7,
            style: eH(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(T.uG, {
                          id: eK(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: s,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: Q.TB,
                          renderExtras: Q.Sb,
                          focused: f,
                          imagePool: o,
                          videoPool: a,
                          "aria-label": (0, T.$A)(t.src, s),
                      })
                    : null,
        });
    });
function e7(e) {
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
        "aria-label": eL.intl.string(ew.default.uSmpaV),
        className: eM.p8,
        style: { height: s?.height ?? 0 },
        "data-search-columns": 2,
        children:
            null == s
                ? null
                : n
                  ? s.positions.map((e, t) =>
                        (0, i.jsx)(Q.ow, { style: { position: "absolute", ...eH(e) } }, e$[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e6,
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
                            (0, Q.se)(e),
                        ),
                    ),
    });
}
let e9 = { emoji: eM.Wj, sticker: eM.Tk, gif: eM.I_ };
function te(e, t, n, i) {
    let l = Math.max(1, Math.floor((e + n) / (t + n)));
    return l * i + Math.ceil(0.6 * l);
}
function tt(e) {
    let { type: t } = e,
        n = l.useRef(null),
        s = (function (e) {
            let [t, n] = l.useState(0),
                i = l.useCallback((e) => n(e.contentRect.width), []);
            return ((0, j.g)(e, i, [], { fireOnMount: !0 }), t);
        })(n),
        o = null;
    if (s > 0)
        switch (t) {
            case "emoji":
                o = Array.from({ length: te(s, 48, 2, 2) }, (e, t) => (0, i.jsx)("div", { className: eM.gj }, t));
                break;
            case "sticker":
                o = Array.from({ length: te(s, 96, 4, 1) }, (e, t) => (0, i.jsx)("div", { className: eM.d8 }, t));
                break;
            case "gif":
                o = eV(e$, s).positions.map((e, t) =>
                    (0, i.jsx)(Q.ow, { style: { position: "absolute", ...eH(e) } }, e$[t].key),
                );
        }
    return (0, i.jsxs)("div", {
        className: eM.uW,
        children: [
            (0, i.jsxs)("div", {
                className: r()(eM.wx, eM.b6),
                children: [
                    (0, i.jsx)("div", { className: r()(eM.D2, eM.VR) }),
                    (0, i.jsx)("div", { className: r()(eM.D2, e9[t]) }),
                ],
            }),
            (0, i.jsx)("div", {
                ref: n,
                className: "emoji" === t ? eM.fP : "sticker" === t ? eM.sd : eM.p8,
                style: "gif" === t && s > 0 ? { height: eV(e$, s).height } : void 0,
                children: o,
            }),
        ],
    });
}
let tn = [0, 8, 72, 16];
function ti(e, t) {
    let n = [];
    for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
    return n;
}
function tl(e, t) {
    return t === e.rows.length - 1 ? e.rowHeight - e.rowGap : e.rowHeight;
}
function ts(e, t) {
    return e?.querySelector(`[${eD}="${t}"]`) ?? null;
}
function tr(e) {
    var t, n, s, o;
    let a,
        c,
        {
            channel: d,
            pickerIntention: h,
            config: { onSelectEmoji: j, stickers: B, gifs: X },
            primaryType: Y,
            setUpsellConfigs: et,
            analyticsLocation: en,
            closePopout: ei,
            isBurstReaction: el = !1,
            messageId: es,
            ref: er,
        } = e,
        ea = l.useRef(null),
        eh = (0, O.RQ)((e) => e.searchQuery),
        eg = (function (e) {
            let t = (0, O.RQ)((e) => e.searchQuery),
                [n, i] = l.useState(() => eB),
                s = l.useCallback((e) => {
                    ((eB = e), i(e));
                }, []);
            return (
                l.useEffect(() => {
                    let e = setTimeout(() => s(t), 300 * ("" !== t));
                    return () => clearTimeout(e);
                }, [t, s]),
                l.useEffect(() => {
                    function t(t) {
                        if ("Enter" !== t.key || !(0, u.vq)(t.target, HTMLInputElement) || t.isComposing) return;
                        let n = e.current?.closest('[role="dialog"]');
                        if (null == n || !n.contains(t.target)) return;
                        let i = O.RQ.getState().searchQuery;
                        i !== eB && (s(i), t.preventDefault(), t.stopPropagation());
                    }
                    return (
                        document.addEventListener("keydown", t, !0),
                        () => document.removeEventListener("keydown", t, !0)
                    );
                }, [e, s]),
                "" === t ? "" : n
            );
        })(ea),
        eE = (0, O.RQ)((e) => e.isSearchSuggestion),
        ep = l.useMemo(() => ({ ...en, section: eo.JJy.EMOJI_PICKER_POPOUT }), [en]),
        eI = (0, N.sL)(eg, d, h),
        eA = l.useMemo(() => eI?.unlocked ?? [], [eI]),
        ey = l.useMemo(() => eI?.locked ?? [], [eI]);
    (0, L.XQ)();
    let ex = (0, m.bG)([V.default], () => V.default.getCurrentUser()),
        e_ = (0, m.bG)([P.A], () => P.A.hasLoadedStickerPacks),
        ej = null != B,
        eC = l.useMemo(() => (ej && e_ ? (0, F.y)(eg, ex, d) : null), [ej, e_, eg, ex, d]),
        eN = l.useMemo(() => eC?.sendable ?? [], [eC]),
        eS = l.useMemo(() => eC?.sendableWithPremium ?? [], [eC]),
        ev = eN.length + eS.length,
        eP = (0, k.P)((e) => e.showPremiumUpsell),
        eD = null != X,
        eK = (0, m.bG)([$.A], () => $.A.getQuery());
    (l.useEffect(() => {
        eD && "" !== eg && eK !== eg && y.$P(eg, eo.dD.SEARCH, !1, void 0, en);
    }, [eD, eg, eK, en]),
        l.useEffect(() => {
            eD && (0, eb.X)({ trackOpened: !1 });
        }, [eD]));
    let eH = (0, m.bG)([$.A], () => $.A.getResultQuery()),
        ez = (0, m.bG)([$.A], () => $.A.getResultItems()),
        e6 = eD && eH !== eg,
        e9 = l.useMemo(() => (eD ? ez : []), [eD, ez]),
        te = e6 && 0 === e9.length;
    (l.useEffect(() => {
        null == R.Om.getAnalyticsId() && (0, N.V$)({ intention: h, location: ep });
    }, [h, ep]),
        l.useEffect(() => {
            if ("" === eg) return;
            let e = R.Om.getAnalyticsId();
            eA.length + ey.length === 0
                ? e0({ location: ep, searchQuery: eg, intention: h, loadId: e })
                : e1({
                      totalResults: eA.length + ey.length,
                      numEmojiLocked: ey.length,
                      location: ep,
                      searchQuery: eg,
                      intention: h,
                      loadId: e,
                  });
        }, [eg, eA.length, ey.length, ep, h]),
        l.useEffect(() => {
            "" !== eg && null != eC && (0 === ev ? e2(eg) : e3(eg, ev, eE));
        }, [eg, eC, ev, eE]),
        l.useEffect(
            () => () => {
                (e0.cancel(), e1.cancel(), e2.cancel(), e3.cancel(), eZ(null));
            },
            [],
        ));
    let tr = l.useRef(null),
        [to, ta] = l.useState(null),
        tc = l.useCallback((e) => {
            let { height: t } = e,
                n = tr.current?.getScrollerNode();
            null != n &&
                ta((e) =>
                    e?.scroller === n && e.width === n.clientWidth && e.height === t
                        ? e
                        : { scroller: n, width: n.clientWidth, height: t },
                );
        }, []),
        tu = to?.scroller ?? null;
    l.useLayoutEffect(() => {
        tr.current?.scrollToSync(0);
    }, [eg]);
    let td = Math.max(0, (to?.width ?? 0) - tn[3] - tn[1]),
        [tm, tf] = l.useState(0),
        th = (0, m.bG)([J.Ay], () => J.Ay.expressionSearchCollapsedSections),
        tg = l.useMemo(() => new Set(th), [th]),
        tE = l.useCallback((e) => {
            x.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tp,
            isHeaderCollapsed: tI,
            getSectionClassName: tA,
            getPreview: ty,
        } = (0, ee.Ay)({ listRef: tr, collapsedSections: tg, setCollapsedSections: tE }),
        tx = l.useMemo(() => [Y, ...eF.filter((e) => e !== Y)], [Y]),
        t_ = eA.length > 0 || ey.length > 0,
        tj = eN.length + eS.length > 0,
        tC = eD && (e6 || e9.length > 0),
        tN = l.useMemo(() => tx.filter((e) => ("emoji" === e ? t_ : "sticker" === e ? tj : tC)), [tx, t_, tj, tC]),
        tS = l.useMemo(() => (td > 0 ? eV(te ? e$ : e9, td - 8) : null), [td, te, e9]),
        {
            items: tv,
            groups: tb,
            searchSections: tR,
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
                                rows: a ? [] : ti(i, s.columns).map((e, t) => o(e, g + t * s.columns)),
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
                                    rows: f ? ti(l, s.columns).map((e, t) => o(e, E + t * s.columns)) : [],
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
                                let e = c.has(eU),
                                    t = m.length;
                                (e ||
                                    p(
                                        "gif",
                                        a.map((e) => ({ type: "gif", gif: e })),
                                        2,
                                    ),
                                    h.push({
                                        type: "gif",
                                        sectionId: eU,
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
                    shownSectionTypes: tN,
                    emojis: eA,
                    lockedEmojis: ey,
                    sendableStickers: eN,
                    lockedStickers: eS,
                    gifItems: e9,
                    collapsedSections: tg,
                    gridWidth: td,
                    gifHeight: tS?.height ?? 0,
                }),
            [tN, eA, ey, eN, eS, e9, tg, td, tS],
        ),
        tO = tb.find((e) => "gif" === e.type)?.start ?? 0,
        tT = l.useMemo(() => {
            let e = new Map();
            return (tv.forEach((t, n) => e.set(eQ(t), n)), e);
        }, [tv]);
    (l.useEffect(() => {
        eZ(null);
    }, [eg]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eW.getState();
            if (null == e) return;
            let i = tT.get(eQ(e));
            null == i ? eZ(null) : i !== t && eZ(e, i, n);
        }, [tT]));
    let tk = l.useCallback(
            (e) => {
                let t = tv[e];
                null != t && eZ(t, e, !0);
            },
            [tv],
        ),
        [tw, tL] = l.useState(null),
        tP = (0, S.Mq)({
            pickerIntention: h,
            selectedChannel: d,
            fallbackGuildId: d?.guild_id,
            closePopout: ei,
            onSelectEmoji: j,
            setUpsellConfigs: et ?? tL,
            emojiSelectAnalytics: (e, t) => {
                (0, N.Wf)({
                    emoji: e.emoji,
                    location: { ...ep, object: eo.ZSU.EMOJI },
                    searchQuery: eg,
                    isLocked: null != t,
                    intention: h,
                    messageId: es,
                });
            },
        }),
        tM = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tP(
                        {
                            type: S.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eT.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eT.s.SEARCH_RESULTS,
                            subCategory: eT.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: el },
                    );
                if ("gif" === e.type) {
                    if (null == X) return;
                    let t = e9.indexOf(e.gif);
                    (y.g4({
                        type: eo.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: e9.length,
                        totalResults: e9.length,
                        query: eH,
                        gifId: e.gif.id,
                        location: en,
                    }),
                        X.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == B || null == d) return;
                let i = {
                    type: M.op.STICKER,
                    sticker: e.sticker,
                    category: M.Z2.SEARCH_RESULTS,
                    packId: (0, D.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, G.F)({
                    descriptor: i,
                    currentUser: ex,
                    channel: d,
                    onSelect: () => {
                        ((0, w.nQ)(i, eg, ev), B.onSelect(e.sticker, M.D6.STICKER_PICKER));
                    },
                });
            },
            [tP, el, B, X, e9, eH, ex, d, eg, ev, en],
        ),
        tD = l.useCallback(
            (e, t) => {
                let n = tv[e];
                null != n && tM(n, { shiftKey: t.shiftKey });
            },
            [tv, tM],
        ),
        tU = (0, m.bG)([b.Ay], () => b.Ay.diversitySurrogate),
        tG = l.useMemo(() => ("" !== tU ? f.A.convert.toCodePoint(tU) : ""), [tU]),
        tF = H.Sf.useSetting(),
        tK = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e8,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !1,
                        surrogateCodePoint: tG,
                        allowAnimatedEmoji: tF,
                        onInspect: tk,
                        onSelect: tD,
                    },
                    eY(e),
                ),
            [tG, tF, tk, tD],
        ),
        tJ = l.useCallback(
            (e, t) =>
                (0, i.jsx)(
                    e8,
                    {
                        emoji: e,
                        index: t,
                        isLocked: !0,
                        surrogateCodePoint: tG,
                        allowAnimatedEmoji: tF,
                        onInspect: tk,
                        onSelect: tD,
                    },
                    eY(e),
                ),
            [tG, tF, tk, tD],
        ),
        tH = l.useCallback(
            (e, t) => (0, i.jsx)(e4, { sticker: e, index: t, isLocked: !1, onInspect: tk, onSelect: tD }, e.id),
            [tk, tD],
        ),
        tV = l.useCallback(
            (e, t) => (0, i.jsx)(e4, { sticker: e, index: t, isLocked: !0, onInspect: tk, onSelect: tD }, e.id),
            [tk, tD],
        ),
        t$ = l.useMemo(() => {
            switch (Y) {
                case "emoji": {
                    let e = eA[0] ?? ey[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === eA.length };
                }
                case "sticker": {
                    let e = eN[0] ?? eS[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === eN.length };
                }
                case "gif":
                    return;
            }
        }, [Y, eA, ey, eN, eS]),
        tB = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tv.length - 1, e)),
                    n = tv[t];
                if (null == n) return;
                eZ(n, t);
                let i = ts(ea.current, t);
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
                })(tR, t);
                null != l &&
                    (tr.current?.scrollRowIntoView(l),
                    (function e(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        requestAnimationFrame(() => {
                            let l = ts(t.current, n);
                            null != l ? l.scrollIntoView({ block: "nearest" }) : i < 10 && e(t, n, i + 1);
                        });
                    })(ea, t));
            },
            [tv, tR],
        ),
        tW = l.useCallback(
            (e, t) => {
                let n = tb.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = tb[n];
                if (null == i) return;
                let l = i.columns,
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void tB(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tB(i.start + s - l);
                let a = tb[n + t];
                if (null == a) return;
                let c = a.columns,
                    u = Math.floor((a.count - 1) / c) * c;
                tB(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [tb, tB],
        ),
        tz = l.useCallback(
            (e) => {
                let t = eW.getState().focusedIndex;
                switch (e.key) {
                    case ek.dh.ARROW_RIGHT:
                        (e.preventDefault(), tB(null == t ? 0 : t + 1));
                        break;
                    case ek.dh.ARROW_LEFT:
                        (e.preventDefault(), tB(null == t ? 0 : t - 1));
                        break;
                    case ek.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tB(0) : tW(t, 1));
                        break;
                    case ek.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tB(0) : tW(t, -1));
                        break;
                    case ek.dh.ENTER: {
                        let n = null == t ? t$ : tv[t];
                        if (null == n) return;
                        (e.preventDefault(), tM(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tv, tB, tW, tM, t$],
        );
    l.useImperativeHandle(er, () => ({ handleKeyDown: tz }), [tz]);
    let tZ = ej && !e_,
        tX = t_ || tj || tC,
        tq = "" === eg && "" !== eh,
        tY = "" !== eg && !tX && !tZ;
    function tQ(e) {
        return (0, i.jsx)(q.A, { emojis: [...eA, ...ey].slice(0, 3), totalCount: eA.length + ey.length, className: e });
    }
    function t0(e) {
        return (0, i.jsx)(W.A, {
            items: [...eN, ...eS]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(U.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: ev,
            framed: !0,
            className: e,
        });
    }
    function t1(e) {
        return e9.length > 0 ? (0, i.jsx)(Q.JB, { items: e9, className: e }) : void 0;
    }
    ((c =
        "" ===
        (a = tR
            .filter((e) => e.rows.length > 0)
            .map((e) => e.listbox)
            .filter((e) => !1 !== e)
            .map(eJ)
            .join(" "))
            ? null
            : a),
        l.useLayoutEffect(() => (eW.setState({ listboxIds: c }), () => eW.setState({ listboxIds: null })), [c]));
    let t2 = {
            emoji: {
                icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: eL.intl.string(ew.default["T/w5HF"]),
                preview: tQ(),
            },
            sticker: {
                icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }),
                label: eL.intl.string(ew.default.u3qPjv),
                preview: t0(),
            },
            gif: {
                icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }),
                label: eL.intl.string(ew.default.uSmpaV),
                preview: t1(),
            },
        },
        t3 = l.useMemo(() => {
            let e,
                t =
                    ((e = tn[0]),
                    tR.map((t) => {
                        let n = e;
                        return (
                            (e += t.headerHeight + t.rows.reduce((e, n, i) => e + tl(t, i), 0) + t.footerHeight), n
                        );
                    }));
            return tR.flatMap((e, n) => (e.isLocked ? [] : [{ id: e.type, sectionIndex: n, top: t[n] }]));
        }, [tR]),
        t5 =
            ((t = tX ? (to?.height ?? 0) : 0),
            l.useMemo(() => {
                if (t <= 0) return em;
                let e = tm + t - ed;
                return t3.flatMap((t, n) => {
                    let { id: i, top: l } = t;
                    if (0 === n) return [];
                    let s = e - (t3.length - 1 - n) * eu;
                    return l + eu > s ? [i] : [];
                });
            }, [t3, tm, t]));
    ((n = tX ? tu : null),
        (s = eM.eK),
        l.useEffect(() => {
            if (null == n) return;
            let e = `.${CSS.escape(eR.ln)}`,
                t = `.${CSS.escape(eO.yW)}`;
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
    let { imagePool: t8, videoPool: t4 } = (0, T.d5)(),
        t6 = l.useMemo(() => ({ root: tu, rootMargin: "100% 0px" }), [tu]),
        t7 = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: l } = t,
                    s = tR[n],
                    r = s?.rows[l];
                if (null == s || null == r) return null;
                if ("gif" === r.kind)
                    return (0, i.jsx)(
                        e7,
                        {
                            gifs: e9,
                            isPending: te,
                            firstIndex: tO,
                            layout: tS,
                            imagePool: t8,
                            videoPool: t4,
                            viewportObserverOptions: t6,
                            onInspect: tk,
                            onSelect: tD,
                        },
                        e,
                    );
                let o = "emoji" === r.kind ? (s.isLocked ? tJ : tK) : null;
                return (0, i.jsx)(
                    "div",
                    {
                        role: "none",
                        className: "emoji" === r.kind ? eM.fP : eM.sd,
                        style: { gridTemplateColumns: r.template, height: tl(s, l), alignContent: "start" },
                        children:
                            "emoji" === r.kind
                                ? r.items.map((e, t) => o?.(e, r.startIndex + t))
                                : r.items.map((e, t) =>
                                      s.isLocked ? tV(e, r.startIndex + t) : tH(e, r.startIndex + t),
                                  ),
                    },
                    e,
                );
            },
            [tR, e9, te, tO, tS, t8, t4, t6, tk, tD, tK, tJ, tH, tV],
        ),
        t9 = l.useMemo(() => tR.map((e) => e.rows.length), [tR]),
        ne = l.useMemo(() => t9.reduce((e, t) => e + t, 0), [t9]),
        nt = l.useCallback(
            (e, t) => {
                let { sectionIndex: n, sectionRowIndex: i } = t,
                    l = tR[n];
                return null == l ? 0 : tl(l, i);
            },
            [tR],
        ),
        nn = l.useCallback((e) => tR[e]?.headerHeight ?? 0, [tR]),
        ni = l.useCallback((e) => tR[e]?.footerHeight ?? 0, [tR]);
    return (0, i.jsxs)("div", {
        ref: ea,
        id: eG,
        role: "group",
        tabIndex: -1,
        "aria-label": eL.intl.string(ew.default.bGjkAy),
        className: eM.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (o = t5.length) ? 0 : o * eu + ed}px` },
        onMouseLeave: eX,
        onMouseMove: eq,
        children: [
            tY ? (0, i.jsx)(_.A, { className: eM.wV, message: eL.intl.string(ew.default.prSmEH) }) : null,
            tq
                ? (0, i.jsx)(A.Ch, {
                      className: eM.XG,
                      children: (0, i.jsx)("div", {
                          className: eM.Qs,
                          "aria-busy": !0,
                          children: tx
                              .filter((e) => ("sticker" === e ? ej : "gif" !== e || eD))
                              .map((e) => (0, i.jsx)(tt, { type: e }, e)),
                      }),
                  })
                : null,
            tX && !tq
                ? (0, i.jsx)(C.A, {
                      role: "none presentation",
                      className: eM.XG,
                      listPadding: tn,
                      renderRow: t7,
                      renderSection: function (e, t) {
                          let n = tR[e];
                          if (null == n) return null;
                          let l = t2[n.type],
                              s = tR[e + 1],
                              o = s?.isLocked === !0 && s.type === n.type;
                          if (n.isLocked) {
                              let l = eL.intl.string("emoji" === n.type ? ew.default.flJBig : ew.default.ewW6pM);
                              return (0, i.jsxs)(
                                  "div",
                                  {
                                      role: "group",
                                      "aria-label": l,
                                      [ee.uQ]: e,
                                      className: r()(eM.R_, eO.ES, eO.yW, eO.Mk, tA(n.sectionId)),
                                      children: [
                                          (0, i.jsxs)("div", {
                                              className: eM.Dq,
                                              children: [
                                                  n.rows.length > 0
                                                      ? (0, i.jsx)(z.A, {
                                                            className: r()(eM.wx, eM.a3),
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
                                          n.rows.length > 0 ? (0, i.jsx)(Z.v, {}) : null,
                                      ],
                                  },
                                  n.listbox,
                              );
                          }
                          let a = ty(n.sectionId),
                              c =
                                  "emoji" === n.type
                                      ? tQ(a.className)
                                      : "sticker" === n.type
                                        ? t0(a.className)
                                        : t1(a.className);
                          return (0, i.jsxs)(
                              "section",
                              {
                                  role: "group",
                                  [ec]: n.type,
                                  [ee.uQ]: e,
                                  className: r()(eM.uW, eR.uW, tA(n.sectionId)),
                                  "aria-label": l.label,
                                  children: [
                                      (0, i.jsx)(z.A, {
                                          className: r()(eM.wx, eR.ln),
                                          icon: l.icon,
                                          isCollapsed: tI(n.sectionId),
                                          onClick: () => tp(n.sectionId, e),
                                          collapsedPreview: c,
                                          isPreviewShown: a.isVisible,
                                          children: l.label,
                                      }),
                                      "gif" === n.type
                                          ? t
                                          : (0, i.jsx)("div", {
                                                id: eJ(n.listbox),
                                                role: "listbox",
                                                "aria-label": l.label,
                                                children: t,
                                            }),
                                      o && s.rows.length > 0
                                          ? (0, i.jsx)("div", {
                                                className: eM.R_,
                                                [ee.zZ]: !0,
                                                children: (0, i.jsx)(Z.p, {}),
                                            })
                                          : null,
                                  ],
                              },
                              n.listbox,
                          );
                      },
                      rowCount: ne,
                      rowCountBySection: t9,
                      rowHeight: nt,
                      sectionHeaderHeight: nn,
                      sectionFooterHeight: ni,
                      stickyHeaders: !0,
                      onScroll: tf,
                      onResize: tc,
                      ref: tr,
                  })
                : null,
            (0, i.jsx)(ef, { list: tr, sections: t3, stuckIds: t5, footers: t2 }),
            (0, i.jsx)(e5, { indexOf: tT, channel: d, pickerIntention: h }),
            eP ? (0, i.jsx)(K.A, { onUpsellClicked: ei }) : null,
            null == et && tw?.type === S.a2.PREMIUM
                ? (0, i.jsx)(v.default, {
                      onUpsellClicked: ei,
                      emojiDescriptor: tw.emojiDescriptor,
                      pickerIntention: h,
                      analyticsLocation: ep,
                      onClose: () => tL(null),
                      channel: d,
                  })
                : null,
        ],
    });
}
