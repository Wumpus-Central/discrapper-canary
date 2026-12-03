(n.d(t, { Ay: () => eH, vm: () => eO }), n(321073));
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(649852),
    o = n.n(a),
    c = n(196765),
    u = n(206692),
    d = n(855986),
    m = n(939249),
    f = n(403581),
    E = n(460905),
    g = n(797285),
    h = n(391242),
    I = n(516521),
    p = n(497685),
    A = n(817281),
    x = n(537652),
    _ = n(770178),
    y = n(822123),
    j = n(484333),
    N = n(148361),
    C = n(850992),
    S = n(151271),
    b = n(884037),
    v = n(410558),
    O = n(891090),
    T = n(256449),
    R = n(898578),
    L = n(832628),
    P = n(378058),
    k = n(148355),
    M = n(172552),
    D = n(633014),
    w = n(984539),
    U = n(964404),
    G = n(287809),
    F = n(821102),
    K = n(690521),
    J = n(415078),
    V = n(546117),
    H = n(37925),
    B = n(914374),
    W = n(740527),
    z = n(775602),
    X = n(770335),
    Z = n(956396),
    $ = n(413599),
    Y = n(253932),
    q = n(71393),
    Q = n(531685),
    ee = n(400041),
    et = n(974504),
    en = n(8517),
    ei = n(888600),
    es = n(745421),
    el = n(753670);
let er = new Set();
function ea(e) {
    let { item: t, channel: n, pickerIntention: s, className: l } = e,
        r = t?.type === "emoji" ? t.emoji : null,
        a = t?.type === "sticker" ? t.sticker : null,
        o = (0, d.bG)([q.A], () => (r?.type === X.i.GUILD ? q.A.getGuild(r.guildId) : null)),
        c = (0, d.bG)([Z.A], () => (r?.type === X.i.PACK ? Z.A.getPack(r.packId) : null)),
        u = (0, d.bG)([Q.A], () => Q.A.isFocused()),
        m = (0, d.bG)([z.Ay], () => z.Ay.useReducedMotion),
        f = Y.Sf.useSetting(),
        E = (0, ei.A)(r),
        g = (0, el.A)(a);
    if (null == t || "gif" === t.type) return null;
    if ("emoji" === t.type)
        return (0, i.jsx)(et.A, {
            className: l,
            graphicPrimary: (0, en.fZ)(t.emoji, {
                allowAnimatedEmoji: f,
                sectionsExpandedFromThreeRows: er,
                theme: $.A.theme,
            }),
            graphicSecondary: null != o ? (0, i.jsx)(ee.A, { guild: o, size: 32, shouldAnimate: !m && u }) : null,
            titlePrimary: (0, K.N)(t.emoji),
            titleSecondary: (0, en.zU)({
                inspectedEmoji: t.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: s,
                guild: o,
                pack: c,
            }),
            isLocked: t.isLocked,
            glowColors: E,
        });
    let { graphic: h, title: I } = (0, es.s)(t.sticker);
    return (0, i.jsx)(et.A, {
        className: l,
        graphicPrimary: (0, i.jsx)(k.A, { isInteracting: !0, size: 40, sticker: t.sticker, disableAnimation: !0 }),
        graphicSecondary: h,
        titlePrimary: t.sticker.name,
        titleSecondary: I,
        isLocked: t.isLocked,
        glowColors: g,
    });
}
var eo = n(710790),
    ec = n(652215),
    eu = n(732139),
    ed = n(650583),
    em = n(522174),
    ef = n(792996),
    eE = n(524177),
    eg = n(703305),
    eh = n(581184);
let eI = "data-search-index",
    ep = "data-search-columns",
    eA = "search-emoji",
    ex = "search-stickers",
    e_ = "search-gifs",
    ey = "expression-search-results",
    ej = ["emoji", "sticker", "gif"];
function eN(e) {
    return `${ey}-${e}`;
}
function eC(e) {
    return `${ey}-${e}`;
}
function eS(e) {
    let { top: t, inlineStart: n, width: i, height: s } = e;
    return { top: t, insetInlineStart: n, width: i, height: s };
}
let eb = W.WZ.slice(0, 6).map((e, t) => ({ key: `${e_}:skeleton:${t}`, width: 100, height: e })),
    ev = (0, c.v)(() => ({ item: null, focusedIndex: null, listboxIds: null }));
function eO() {
    let e = ev((e) => e.focusedIndex),
        t = ev((e) => e.listboxIds);
    return s.useMemo(() => ({ controlsId: t, id: null == e ? null : eN(e) }), [e, t]);
}
function eT(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    ev.setState({ item: e, focusedIndex: t });
}
function eR(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eL(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eR(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, W.se)(e.gif)}`;
    }
}
let eP = o()(y.bo, 200),
    ek = o()(y.Wi, 200),
    eM = o()(O.Qz, 200),
    eD = o()(O.HA, 200),
    ew = s.memo(function (e) {
        let { emoji: t, index: n, isLocked: s, onInspect: l, onSelect: a } = e,
            o = ev((e) => e.focusedIndex === n),
            c = (0, K.N)(t),
            u = (0, B.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == u
            ? null
            : (0, i.jsx)(m.D, {
                  [eI]: n,
                  id: eN(n),
                  role: "option",
                  "aria-selected": o,
                  className: r()(eh._X, { [eh.VB]: o }),
                  tabIndex: -1,
                  "aria-label": s ? `${c}, ${ef.intl.string(em.default.q1D42l)}` : c,
                  onMouseEnter: () => l(n),
                  onClick: (e) => a(n, e),
                  children: (0, i.jsx)("img", { className: eh.mp, src: u, alt: "", draggable: !1, loading: "lazy" }),
              });
    }),
    eU = s.memo(function (e) {
        let { sticker: t, index: n, isLocked: s, onInspect: l, onSelect: a } = e,
            o = ev((e) => e.focusedIndex === n),
            c = (0, k.h)(t);
        return (0, i.jsx)(m.D, {
            [eI]: n,
            id: eN(n),
            role: "option",
            "aria-selected": o,
            className: r()(eh.fo, { [eh.VB]: o }),
            tabIndex: -1,
            "aria-label": s ? `${c}, ${ef.intl.string(em.default.q1D42l)}` : c,
            onMouseEnter: () => l(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(k.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    }),
    eG = s.memo(function (e) {
        let {
                gif: t,
                index: n,
                gifIndex: l,
                position: r,
                imagePool: a,
                videoPool: o,
                viewportObserverOptions: c,
                onInspect: d,
                onSelect: m,
            } = e,
            f = ev((e) => e.focusedIndex === n),
            E = s.useRef(null),
            g = (function (e, t) {
                let [n, i] = s.useState(!1);
                return (
                    s.useEffect(() => {
                        let n = e.current;
                        if (null == n) return;
                        let s = (0, u.e)(t);
                        return ((0, u.wB)(s, n, (e) => i(e.isIntersecting)), () => (0, u.$v)(s, n));
                    }, [e, t]),
                    n
                );
            })(E, c),
            h = s.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: E,
            [eI]: n,
            className: eh.$7,
            style: eS(r),
            onMouseEnter: () => d(n),
            children:
                g || f
                    ? (0, i.jsx)(b.uG, {
                          id: eN(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: l,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: h,
                          onContextMenu: W.TB,
                          renderExtras: W.Sb,
                          focused: f,
                          imagePool: a,
                          videoPool: o,
                          "aria-label": (0, b.$A)(t.src, l),
                      })
                    : null,
        });
    });
function eF(e) {
    let { gifs: t, isPending: n, firstIndex: l, scrollerNode: r, onInspect: a, onSelect: o } = e,
        c = s.useRef(null),
        u = (function (e) {
            let [t, n] = s.useState(0),
                i = s.useCallback((e) => n(e.contentRect.width), []);
            return ((0, _.g)(e, i, [], { fireOnMount: !0 }), t);
        })(c),
        { imagePool: d, videoPool: m } = (0, b.d5)(),
        f = s.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        E = s.useMemo(() => {
            var e;
            let i, s;
            return u > 0
                ? ((e = n ? eb : t),
                  (i = (u - W.j$) / 2),
                  (s = [, ,].fill(0)),
                  {
                      positions: e.map((e, t) => {
                          let n = t % 2,
                              l = e.width > 0 ? Math.round((i * e.height) / e.width) : i,
                              r = { top: s[n], inlineStart: n * (i + W.j$), width: i, height: l };
                          return ((s[n] += l + W.j$), r);
                      }),
                      height: Math.max(0, Math.max(...s) - W.j$),
                  })
                : null;
        }, [t, n, u]);
    return (0, i.jsx)("div", {
        ref: c,
        id: eC("gifs"),
        role: "listbox",
        "aria-label": ef.intl.string(em.default.uSmpaV),
        className: eh.p8,
        style: { height: E?.height ?? 0 },
        [ep]: 2,
        children:
            null == E
                ? null
                : n
                  ? E.positions.map((e, t) =>
                        (0, i.jsx)(W.ow, { style: { position: "absolute", ...eS(e) } }, eb[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            eG,
                            {
                                gif: e,
                                index: l + t,
                                gifIndex: t,
                                position: E.positions[t],
                                imagePool: d,
                                videoPool: m,
                                viewportObserverOptions: f,
                                onInspect: a,
                                onSelect: o,
                            },
                            (0, W.se)(e),
                        ),
                    ),
    });
}
function eK(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)("div", { className: eh.R_, children: (0, i.jsx)(H.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(eh.R_, eg.ES, eg.yW, eg.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: eh.Dq,
                        children: [
                            (0, i.jsx)(V.A, {
                                className: r()(eh.wx, eh.a3),
                                icon: (0, i.jsx)(f.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                children: t,
                            }),
                            n,
                        ],
                    }),
                    (0, i.jsx)(H.v, {}),
                ],
            }),
        ],
    });
}
function eJ(e) {
    let t = e.closest(`[${ep}]`)?.getAttribute(ep);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function eV(e, t) {
    return e?.querySelector(`[${eI}="${t}"]`) ?? null;
}
function eH(e) {
    let t,
        n,
        {
            channel: l,
            pickerIntention: a,
            config: { onSelectEmoji: o, stickers: c, gifs: u },
            primaryType: m,
            setUpsellConfigs: f,
            analyticsLocation: _,
            closePopout: b,
            isBurstReaction: K = !1,
            messageId: H,
            ref: z,
        } = e,
        X = s.useRef(null),
        Z = (0, S.RQ)((e) => e.searchQuery),
        $ = (0, S.RQ)((e) => e.isSearchSuggestion),
        Y = s.useMemo(() => ({ ..._, section: ec.JJy.EMOJI_PICKER_POPOUT }), [_]),
        q = (0, y.sL)(Z, l, a),
        Q = s.useMemo(() => q?.unlocked ?? [], [q]),
        ee = s.useMemo(() => q?.locked ?? [], [q]);
    (0, T.XQ)();
    let et = (0, d.bG)([G.default], () => G.default.getCurrentUser()),
        en = (0, d.bG)([R.A], () => R.A.hasLoadedStickerPacks),
        ei = null != c,
        es = s.useMemo(() => (ei && en ? (0, D.y)(Z, et, l) : null), [ei, en, Z, et, l]),
        el = s.useMemo(() => es?.sendable ?? [], [es]),
        er = s.useMemo(() => es?.sendableWithPremium ?? [], [es]),
        eg = el.length + er.length,
        eI = (0, v.P)((e) => e.showPremiumUpsell),
        ep = null != u,
        eN = (0, d.bG)([F.A], () => F.A.getQuery());
    (s.useEffect(() => {
        ep && "" !== Z && eN !== Z && p.$P(Z, ec.dD.SEARCH);
    }, [ep, Z, eN]),
        s.useEffect(() => {
            ep && (0, eo.X)();
        }, [ep]));
    let eS = (0, d.bG)([F.A], () => F.A.getResultQuery()),
        eb = (0, d.bG)([F.A], () => F.A.getResultItems()),
        eO = ep && eS !== Z,
        eG = s.useMemo(() => (ep ? eb : []), [ep, eb]),
        eH = eO && 0 === eG.length;
    (s.useEffect(() => {
        null == C.Om.getAnalyticsId() && (0, y.V$)({ intention: a, location: Y });
    }, [a, Y]),
        s.useEffect(() => {
            if ("" === Z) return;
            let e = C.Om.getAnalyticsId();
            Q.length + ee.length === 0
                ? eP({ location: Y, searchQuery: Z, intention: a, loadId: e })
                : ek({
                      totalResults: Q.length + ee.length,
                      numEmojiLocked: ee.length,
                      location: Y,
                      searchQuery: Z,
                      intention: a,
                      loadId: e,
                  });
        }, [Z, Q.length, ee.length, Y, a]),
        s.useEffect(() => {
            "" !== Z && null != es && (0 === eg ? eM(Z) : eD(Z, eg, $));
        }, [Z, es, eg, $]),
        s.useEffect(
            () => () => {
                (eP.cancel(), ek.cancel(), eM.cancel(), eD.cancel(), eT(null));
            },
            [],
        ));
    let eB = (0, d.bG)([U.Ay], () => U.Ay.expressionSearchCollapsedSections),
        eW = s.useCallback(
            (e) => {
                let t = eB.includes(e) ? eB.filter((t) => t !== e) : [...eB, e];
                A.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: t });
            },
            [eB],
        ),
        ez = s.useCallback(() => eW(eA), [eW]),
        eX = s.useCallback(() => eW(ex), [eW]),
        eZ = s.useCallback(() => eW(e_), [eW]),
        e$ = eB.includes(eA),
        eY = eB.includes(ex),
        eq = eB.includes(e_),
        eQ = s.useMemo(() => [m, ...ej.filter((e) => e !== m)], [m]),
        {
            items: e0,
            groups: e1,
            gifGroupStart: e2,
        } = s.useMemo(() => {
            let e = [],
                t = [],
                n = 0;
            function i(n) {
                0 !== n.length && (t.push({ start: e.length, count: n.length }), e.push(...n));
            }
            for (let t of eQ)
                switch (t) {
                    case "emoji":
                        if (e$) break;
                        (i(Q.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                            i(ee.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 }))));
                        break;
                    case "sticker":
                        if (eY) break;
                        (i(el.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                            i(er.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 }))));
                        break;
                    case "gif":
                        if (((n = e.length), eq)) break;
                        i(eG.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [eQ, Q, ee, el, er, eG, e$, eY, eq]),
        e3 = s.useMemo(() => {
            let e = new Map();
            return (e0.forEach((t, n) => e.set(eL(t), n)), e);
        }, [e0]);
    (s.useEffect(() => {
        eT(null);
    }, [Z]),
        s.useEffect(() => {
            let { item: e, focusedIndex: t } = ev.getState();
            if (null == e) return;
            let n = e3.get(eL(e));
            null == n ? eT(null) : n !== t && eT(e, n);
        }, [e3]));
    let e5 = s.useCallback(
            (e) => {
                let t = e0[e];
                null != t && eT(t, e);
            },
            [e0],
        ),
        e8 = s.useCallback(() => eT(null), []),
        [e4, e6] = s.useState(null),
        e7 = (0, j.Mq)({
            pickerIntention: a,
            selectedChannel: l,
            fallbackGuildId: l?.guild_id,
            closePopout: b,
            onSelectEmoji: o,
            setUpsellConfigs: f ?? e6,
            emojiSelectAnalytics: (e, t) => {
                (0, y.Wf)({
                    emoji: e.emoji,
                    location: { ...Y, object: ec.ZSU.EMOJI },
                    searchQuery: Z,
                    isLocked: null != t,
                    intention: a,
                    messageId: H,
                });
            },
        }),
        e9 = s.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void e7(
                        {
                            type: j.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eu.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eu.s.SEARCH_RESULTS,
                            subCategory: eu.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: K },
                    );
                if ("gif" === e.type) {
                    if (null == u) return;
                    let t = eG.indexOf(e.gif);
                    (p.g4({
                        type: ec.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: eG.length,
                        totalResults: eG.length,
                        query: eS,
                        gifId: e.gif.id,
                    }),
                        u.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == c || null == l) return;
                let i = {
                    type: L.op.STICKER,
                    sticker: e.sticker,
                    category: L.Z2.SEARCH_RESULTS,
                    packId: (0, P.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, M.F)({
                    descriptor: i,
                    currentUser: et,
                    channel: l,
                    onSelect: () => {
                        ((0, O.nQ)(i, Z, eg), c.onSelect(e.sticker, L.D6.STICKER_PICKER));
                    },
                });
            },
            [e7, K, c, u, eG, eS, et, l, Z, eg],
        ),
        te = s.useCallback(
            (e, t) => {
                let n = e0[e];
                null != n && e9(n, { shiftKey: t.shiftKey });
            },
            [e0, e9],
        ),
        tt = s.useMemo(() => {
            switch (m) {
                case "emoji": {
                    let e = Q[0] ?? ee[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === Q.length };
                }
                case "sticker": {
                    let e = el[0] ?? er[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === el.length };
                }
                case "gif":
                    return;
            }
        }, [m, Q, ee, el, er]),
        tn = s.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(e0.length - 1, e)),
                    n = e0[t];
                null != n && (eT(n, t), eV(X.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [e0],
        ),
        ti = s.useCallback(
            (e, t) => {
                let n = e1.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = e1[n];
                if (null == i) return;
                let s = eJ(eV(X.current, e) ?? document.body),
                    l = e - i.start,
                    r = Math.floor(l / s),
                    a = Math.floor((i.count - 1) / s);
                if (1 === t && r < a) return void tn(i.start + Math.min(l + s, i.count - 1));
                if (-1 === t && r > 0) return void tn(i.start + l - s);
                let o = e1[n + t];
                if (null == o) return;
                let c = eJ(eV(X.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                tn(o.start + Math.min((1 === t ? 0 : u) + Math.min(l % s, c - 1), o.count - 1));
            },
            [e1, tn],
        ),
        ts = s.useCallback(
            (e) => {
                let t = ev.getState().focusedIndex;
                switch (e.key) {
                    case ed.dh.ARROW_RIGHT:
                        (e.preventDefault(), tn(null == t ? 0 : t + 1));
                        break;
                    case ed.dh.ARROW_LEFT:
                        (e.preventDefault(), tn(null == t ? 0 : t - 1));
                        break;
                    case ed.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, 1));
                        break;
                    case ed.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, -1));
                        break;
                    case ed.dh.ENTER: {
                        let n = null == t ? tt : e0[t];
                        if (null == n) return;
                        (e.preventDefault(), e9(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [e0, tn, ti, e9, tt],
        );
    s.useImperativeHandle(z, () => ({ handleKeyDown: ts }), [ts]);
    let tl = ev((e) => e.item),
        tr = null != tl && e3.has(eL(tl)) ? tl : null,
        ta = Q.length > 0 || ee.length > 0,
        to = eg > 0,
        tc = ep && (eO || eG.length > 0),
        tu = ei && !en,
        td = ta || to || tc,
        tm = !td && !tu,
        tf = td && null != tr && "gif" !== tr.type,
        [tE, tg] = s.useState(null),
        th = s.useCallback((e) => tg(e?.getScrollerNode() ?? null), []);
    ((n =
        "" ===
        (t = [
            ta && !e$ && Q.length > 0 && "emoji",
            ta && !e$ && ee.length > 0 && "emoji-locked",
            to && !eY && el.length > 0 && "stickers",
            to && !eY && er.length > 0 && "stickers-locked",
            tc && !eq && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(eC)
            .join(" "))
            ? null
            : t),
        s.useLayoutEffect(() => (ev.setState({ listboxIds: n }), () => ev.setState({ listboxIds: null })), [n]));
    let tI = {
        emoji: ta
            ? (0, i.jsxs)("section", {
                  role: "group",
                  className: r()(eh.uW, eE.uW),
                  "aria-label": ef.intl.string(em.default["T/w5HF"]),
                  children: [
                      (0, i.jsx)(V.A, {
                          className: r()(eh.wx, eE.ln),
                          icon: (0, i.jsx)(E.ReactionIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: e$,
                          onClick: ez,
                          collapsedPreview: (0, i.jsx)(B.A, {
                              emojis: [...Q, ...ee].slice(0, 3),
                              totalCount: Q.length + ee.length,
                          }),
                          children: ef.intl.string(em.default["T/w5HF"]),
                      }),
                      !e$ && Q.length > 0
                          ? (0, i.jsx)("div", {
                                id: eC("emoji"),
                                role: "listbox",
                                "aria-label": ef.intl.string(em.default["T/w5HF"]),
                                className: eh.fP,
                                children: Q.map((e) =>
                                    (0, i.jsx)(
                                        ew,
                                        {
                                            emoji: e,
                                            index: e3.get(`emoji:${eR(e)}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: e5,
                                            onSelect: te,
                                        },
                                        eR(e),
                                    ),
                                ),
                            })
                          : null,
                      !e$ && ee.length > 0
                          ? (0, i.jsx)(eK, {
                                label: ef.intl.string(em.default.flJBig),
                                children: (0, i.jsx)("div", {
                                    id: eC("emoji-locked"),
                                    role: "listbox",
                                    "aria-label": ef.intl.string(em.default.flJBig),
                                    className: eh.fP,
                                    children: ee.map((e) =>
                                        (0, i.jsx)(
                                            ew,
                                            {
                                                emoji: e,
                                                index: e3.get(`emoji:${eR(e)}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: e5,
                                                onSelect: te,
                                            },
                                            eR(e),
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : null,
        sticker: to
            ? (0, i.jsxs)("section", {
                  role: "group",
                  className: r()(eh.uW, eE.uW),
                  "aria-label": ef.intl.string(em.default.u3qPjv),
                  children: [
                      (0, i.jsx)(V.A, {
                          className: r()(eh.wx, eE.ln),
                          icon: (0, i.jsx)(g.StickerIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eY,
                          onClick: eX,
                          collapsedPreview: (0, i.jsx)(J.A, {
                              items: [...el, ...er]
                                  .slice(0, 3)
                                  .map((e) => (0, i.jsx)(k.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
                              totalCount: eg,
                              framed: !0,
                          }),
                          children: ef.intl.string(em.default.u3qPjv),
                      }),
                      !eY && el.length > 0
                          ? (0, i.jsx)("div", {
                                id: eC("stickers"),
                                role: "listbox",
                                "aria-label": ef.intl.string(em.default.u3qPjv),
                                className: eh.sd,
                                children: el.map((e) =>
                                    (0, i.jsx)(
                                        eU,
                                        {
                                            sticker: e,
                                            index: e3.get(`sticker:${e.id}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: e5,
                                            onSelect: te,
                                        },
                                        e.id,
                                    ),
                                ),
                            })
                          : null,
                      !eY && er.length > 0
                          ? (0, i.jsx)(eK, {
                                label: ef.intl.string(em.default.ewW6pM),
                                children: (0, i.jsx)("div", {
                                    id: eC("stickers-locked"),
                                    role: "listbox",
                                    "aria-label": ef.intl.string(em.default.ewW6pM),
                                    className: eh.sd,
                                    children: er.map((e) =>
                                        (0, i.jsx)(
                                            eU,
                                            {
                                                sticker: e,
                                                index: e3.get(`sticker:${e.id}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: e5,
                                                onSelect: te,
                                            },
                                            e.id,
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : null,
        gif: tc
            ? (0, i.jsxs)("section", {
                  role: "group",
                  className: r()(eh.uW, eE.uW),
                  "aria-label": ef.intl.string(em.default.uSmpaV),
                  children: [
                      (0, i.jsx)(V.A, {
                          className: r()(eh.wx, eE.ln),
                          icon: (0, i.jsx)(h.GifIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eq,
                          onClick: eZ,
                          collapsedPreview: eG.length > 0 ? (0, i.jsx)(W.JB, { items: eG }) : void 0,
                          children: ef.intl.string(em.default.uSmpaV),
                      }),
                      eq
                          ? null
                          : (0, i.jsx)(eF, {
                                gifs: eG,
                                isPending: eH,
                                firstIndex: e2,
                                scrollerNode: tE,
                                onInspect: e5,
                                onSelect: te,
                            }),
                  ],
              })
            : null,
    };
    return (0, i.jsxs)("div", {
        ref: X,
        id: ey,
        role: "group",
        tabIndex: -1,
        "aria-label": ef.intl.string(em.default.bGjkAy),
        className: r()(eh.zr, { [eh.oG]: tf }),
        onMouseLeave: e8,
        children: [
            tm ? (0, i.jsx)(x.A, { className: eh.wV, message: ef.intl.string(em.default.prSmEH) }) : null,
            td
                ? (0, i.jsx)(I.Ch, {
                      className: eh.XG,
                      ref: th,
                      children: (0, i.jsx)("div", {
                          className: eh.Qs,
                          children: eQ.map((e) => (0, i.jsx)(s.Fragment, { children: tI[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(ea, { className: eh.qV, item: tr, channel: l, pickerIntention: a }),
            eI ? (0, i.jsx)(w.A, { onUpsellClicked: b }) : null,
            null == f && e4?.type === j.a2.PREMIUM
                ? (0, i.jsx)(N.default, {
                      onUpsellClicked: b,
                      emojiDescriptor: e4.emojiDescriptor,
                      pickerIntention: a,
                      analyticsLocation: Y,
                      onClose: () => e6(null),
                      channel: l,
                  })
                : null,
        ],
    });
}
