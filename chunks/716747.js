(n.d(t, { Ay: () => eW, vm: () => eL }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(649852),
    o = n.n(a),
    c = n(196765),
    u = n(206692),
    d = n(855986),
    m = n(939249),
    f = n(403581),
    g = n(460905),
    h = n(797285),
    E = n(391242),
    I = n(516521),
    p = n(497685),
    A = n(817281),
    y = n(537652),
    x = n(770178),
    _ = n(822123),
    j = n(484333),
    N = n(148361),
    C = n(850992),
    S = n(151271),
    b = n(336615),
    v = n(884037),
    O = n(410558),
    R = n(891090),
    T = n(256449),
    L = n(898578),
    k = n(832628),
    P = n(378058),
    M = n(148355),
    w = n(172552),
    D = n(633014),
    U = n(984539),
    G = n(964404),
    F = n(287809),
    K = n(821102),
    J = n(690521),
    V = n(415078),
    H = n(546117),
    B = n(37925),
    z = n(914374),
    W = n(740527),
    $ = n(775602),
    X = n(770335),
    Z = n(956396),
    Y = n(413599),
    q = n(253932),
    Q = n(71393),
    ee = n(531685),
    et = n(400041),
    en = n(974504),
    ei = n(148960),
    el = n(888600),
    es = n(745421),
    er = n(753670),
    ea = n(377912);
let eo = new Set();
function ec(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: a } = (0, ea.A)(t?.type === "gif" ? null : t),
        o = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, d.bG)([Q.A], () => (o?.type === X.i.GUILD ? Q.A.getGuild(o.guildId) : null)),
        m = (0, d.bG)([Z.A], () => (o?.type === X.i.PACK ? Z.A.getPack(o.packId) : null)),
        f = (0, d.bG)([ee.A], () => ee.A.isFocused()),
        g = (0, d.bG)([$.Ay], () => $.Ay.useReducedMotion),
        h = q.Sf.useSetting(),
        E = (0, el.A)(o),
        I = (0, er.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(en.A, {
            isClosing: a,
            className: s,
            graphicPrimary: (0, ei.fZ)(r.emoji, {
                allowAnimatedEmoji: h,
                sectionsExpandedFromThreeRows: eo,
                theme: Y.A.theme,
            }),
            graphicSecondary: null != u ? (0, i.jsx)(et.A, { guild: u, size: 32, shouldAnimate: !g && f }) : null,
            titlePrimary: (0, J.N)(r.emoji),
            titleSecondary: (0, ei.zU)({
                inspectedEmoji: r.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: l,
                guild: u,
                pack: m,
            }),
            isLocked: r.isLocked,
            glowColors: E,
        });
    let { graphic: p, title: A } = (0, es.s)(r.sticker);
    return (0, i.jsx)(en.A, {
        isClosing: a,
        className: s,
        graphicPrimary: (0, i.jsx)(M.A, { isInteracting: !0, size: 40, sticker: r.sticker, disableAnimation: !0 }),
        graphicSecondary: p,
        titlePrimary: r.sticker.name,
        titleSecondary: A,
        isLocked: r.isLocked,
        glowColors: I,
    });
}
var eu = n(710790),
    ed = n(652215),
    em = n(732139),
    ef = n(650583),
    eg = n(522174),
    eh = n(792996),
    eE = n(524177),
    eI = n(703305),
    ep = n(510366),
    eA = n(581184);
let ey = "data-search-index",
    ex = "data-search-columns",
    e_ = "search-emoji",
    ej = "search-stickers",
    eN = "search-gifs",
    eC = "expression-search-results",
    eS = ["emoji", "sticker", "gif"];
function eb(e) {
    return `${eC}-${e}`;
}
function ev(e) {
    return `${eC}-${e}`;
}
function eO(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eR = W.WZ.slice(0, 6).map((e, t) => ({ key: `${eN}:skeleton:${t}`, width: 100, height: e })),
    eT = (0, c.v)(() => ({ item: null, focusedIndex: null, listboxIds: null }));
function eL() {
    let e = eT((e) => e.focusedIndex),
        t = eT((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eb(e) }), [e, t]);
}
function ek(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    eT.setState({ item: e, focusedIndex: t });
}
function eP(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eM(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eP(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, W.se)(e.gif)}`;
    }
}
let ew = o()(_.bo, 200),
    eD = o()(_.Wi, 200),
    eU = o()(R.Qz, 200),
    eG = o()(R.HA, 200),
    eF = l.memo(function (e) {
        let { emoji: t, index: n, isLocked: s, onInspect: a, onSelect: o } = e,
            c = eT((e) => e.focusedIndex === n),
            [u, d] = l.useState(!1),
            f = (0, J.N)(t),
            g = (0, z.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == g
            ? null
            : (0, i.jsx)(m.D, {
                  [ey]: n,
                  id: eb(n),
                  role: "option",
                  "aria-selected": c,
                  className: r()(eA._X, ep._, { [eA.VB]: c }),
                  tabIndex: -1,
                  "aria-label": s ? `${f}, ${eh.intl.string(eg.default.q1D42l)}` : f,
                  onMouseEnter: () => a(n),
                  onClick: (e) => o(n, e),
                  children: (0, i.jsx)(
                      "img",
                      {
                          className: eA.mp,
                          src: g,
                          alt: "",
                          draggable: !1,
                          loading: "lazy",
                          onLoad: () => d(!0),
                          onError: () => d(!0),
                          [b.J]: !u || void 0,
                      },
                      g,
                  ),
              });
    }),
    eK = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: a } = e,
            o = eT((e) => e.focusedIndex === n),
            c = (0, M.h)(t);
        return (0, i.jsx)(m.D, {
            [ey]: n,
            id: eb(n),
            role: "option",
            "aria-selected": o,
            className: r()(eA.fo, ep._, { [eA.VB]: o }),
            tabIndex: -1,
            "aria-label": l ? `${c}, ${eh.intl.string(eg.default.q1D42l)}` : c,
            onMouseEnter: () => s(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    }),
    eJ = l.memo(function (e) {
        let {
                gif: t,
                index: n,
                gifIndex: s,
                position: r,
                imagePool: a,
                videoPool: o,
                viewportObserverOptions: c,
                onInspect: d,
                onSelect: m,
            } = e,
            f = eT((e) => e.focusedIndex === n),
            g = l.useRef(null),
            h = (function (e, t) {
                let [n, i] = l.useState(!1);
                return (
                    l.useEffect(() => {
                        let n = e.current;
                        if (null == n) return;
                        let l = (0, u.e)(t);
                        return ((0, u.wB)(l, n, (e) => i(e.isIntersecting)), () => (0, u.$v)(l, n));
                    }, [e, t]),
                    n
                );
            })(g, c),
            E = l.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: g,
            [ey]: n,
            className: eA.$7,
            style: eO(r),
            onMouseEnter: () => d(n),
            children:
                h || f
                    ? (0, i.jsx)(v.uG, {
                          id: eb(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: s,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: W.TB,
                          renderExtras: W.Sb,
                          focused: f,
                          imagePool: a,
                          videoPool: o,
                          "aria-label": (0, v.$A)(t.src, s),
                      })
                    : null,
        });
    });
function eV(e) {
    let { gifs: t, isPending: n, firstIndex: s, scrollerNode: r, onInspect: a, onSelect: o } = e,
        c = l.useRef(null),
        u = (function (e) {
            let [t, n] = l.useState(0),
                i = l.useCallback((e) => n(e.contentRect.width), []);
            return ((0, x.g)(e, i, [], { fireOnMount: !0 }), t);
        })(c),
        { imagePool: d, videoPool: m } = (0, v.d5)(),
        f = l.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        g = l.useMemo(() => {
            var e;
            let i, l;
            return u > 0
                ? ((e = n ? eR : t),
                  (i = (u - W.j$) / 2),
                  (l = [, ,].fill(0)),
                  {
                      positions: e.map((e, t) => {
                          let n = t % 2,
                              s = e.width > 0 ? Math.round((i * e.height) / e.width) : i,
                              r = { top: l[n], inlineStart: n * (i + W.j$), width: i, height: s };
                          return ((l[n] += s + W.j$), r);
                      }),
                      height: Math.max(0, Math.max(...l) - W.j$),
                  })
                : null;
        }, [t, n, u]);
    return (0, i.jsx)("div", {
        ref: c,
        id: ev("gifs"),
        role: "listbox",
        "aria-label": eh.intl.string(eg.default.uSmpaV),
        className: eA.p8,
        style: { height: g?.height ?? 0 },
        [ex]: 2,
        children:
            null == g
                ? null
                : n
                  ? g.positions.map((e, t) =>
                        (0, i.jsx)(W.ow, { style: { position: "absolute", ...eO(e) } }, eR[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            eJ,
                            {
                                gif: e,
                                index: s + t,
                                gifIndex: t,
                                position: g.positions[t],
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
function eH(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)("div", { className: eA.R_, children: (0, i.jsx)(B.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(eA.R_, eI.ES, eI.yW, eI.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: eA.Dq,
                        children: [
                            (0, i.jsx)(H.A, {
                                className: r()(eA.wx, eA.a3),
                                icon: (0, i.jsx)(f.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                children: t,
                            }),
                            n,
                        ],
                    }),
                    (0, i.jsx)(B.v, {}),
                ],
            }),
        ],
    });
}
function eB(e) {
    let t = e.closest(`[${ex}]`)?.getAttribute(ex);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function ez(e, t) {
    return e?.querySelector(`[${ey}="${t}"]`) ?? null;
}
function eW(e) {
    let t,
        n,
        {
            channel: s,
            pickerIntention: a,
            config: { onSelectEmoji: o, stickers: c, gifs: u },
            primaryType: m,
            setUpsellConfigs: f,
            analyticsLocation: x,
            closePopout: b,
            isBurstReaction: v = !1,
            messageId: J,
            ref: B,
        } = e,
        $ = l.useRef(null),
        X = (0, S.RQ)((e) => e.searchQuery),
        Z = (0, S.RQ)((e) => e.isSearchSuggestion),
        Y = l.useMemo(() => ({ ...x, section: ed.JJy.EMOJI_PICKER_POPOUT }), [x]),
        q = (0, _.sL)(X, s, a),
        Q = l.useMemo(() => q?.unlocked ?? [], [q]),
        ee = l.useMemo(() => q?.locked ?? [], [q]);
    (0, T.XQ)();
    let et = (0, d.bG)([F.default], () => F.default.getCurrentUser()),
        en = (0, d.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        ei = null != c,
        el = l.useMemo(() => (ei && en ? (0, D.y)(X, et, s) : null), [ei, en, X, et, s]),
        es = l.useMemo(() => el?.sendable ?? [], [el]),
        er = l.useMemo(() => el?.sendableWithPremium ?? [], [el]),
        ea = es.length + er.length,
        eo = (0, O.P)((e) => e.showPremiumUpsell),
        eI = null != u,
        ep = (0, d.bG)([K.A], () => K.A.getQuery());
    (l.useEffect(() => {
        eI && "" !== X && ep !== X && p.$P(X, ed.dD.SEARCH);
    }, [eI, X, ep]),
        l.useEffect(() => {
            eI && (0, eu.X)();
        }, [eI]));
    let ey = (0, d.bG)([K.A], () => K.A.getResultQuery()),
        ex = (0, d.bG)([K.A], () => K.A.getResultItems()),
        eb = eI && ey !== X,
        eO = l.useMemo(() => (eI ? ex : []), [eI, ex]),
        eR = eb && 0 === eO.length;
    (l.useEffect(() => {
        null == C.Om.getAnalyticsId() && (0, _.V$)({ intention: a, location: Y });
    }, [a, Y]),
        l.useEffect(() => {
            if ("" === X) return;
            let e = C.Om.getAnalyticsId();
            Q.length + ee.length === 0
                ? ew({ location: Y, searchQuery: X, intention: a, loadId: e })
                : eD({
                      totalResults: Q.length + ee.length,
                      numEmojiLocked: ee.length,
                      location: Y,
                      searchQuery: X,
                      intention: a,
                      loadId: e,
                  });
        }, [X, Q.length, ee.length, Y, a]),
        l.useEffect(() => {
            "" !== X && null != el && (0 === ea ? eU(X) : eG(X, ea, Z));
        }, [X, el, ea, Z]),
        l.useEffect(
            () => () => {
                (ew.cancel(), eD.cancel(), eU.cancel(), eG.cancel(), ek(null));
            },
            [],
        ));
    let eL = (0, d.bG)([G.Ay], () => G.Ay.expressionSearchCollapsedSections),
        eJ = l.useCallback(
            (e) => {
                let t = eL.includes(e) ? eL.filter((t) => t !== e) : [...eL, e];
                A.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: t });
            },
            [eL],
        ),
        eW = l.useCallback(() => eJ(e_), [eJ]),
        e$ = l.useCallback(() => eJ(ej), [eJ]),
        eX = l.useCallback(() => eJ(eN), [eJ]),
        eZ = eL.includes(e_),
        eY = eL.includes(ej),
        eq = eL.includes(eN),
        eQ = l.useMemo(() => [m, ...eS.filter((e) => e !== m)], [m]),
        {
            items: e0,
            groups: e1,
            gifGroupStart: e2,
        } = l.useMemo(() => {
            let e = [],
                t = [],
                n = 0;
            function i(n) {
                0 !== n.length && (t.push({ start: e.length, count: n.length }), e.push(...n));
            }
            for (let t of eQ)
                switch (t) {
                    case "emoji":
                        if (eZ) break;
                        (i(Q.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                            i(ee.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 }))));
                        break;
                    case "sticker":
                        if (eY) break;
                        (i(es.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                            i(er.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 }))));
                        break;
                    case "gif":
                        if (((n = e.length), eq)) break;
                        i(eO.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [eQ, Q, ee, es, er, eO, eZ, eY, eq]),
        e3 = l.useMemo(() => {
            let e = new Map();
            return (e0.forEach((t, n) => e.set(eM(t), n)), e);
        }, [e0]);
    (l.useEffect(() => {
        ek(null);
    }, [X]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t } = eT.getState();
            if (null == e) return;
            let n = e3.get(eM(e));
            null == n ? ek(null) : n !== t && ek(e, n);
        }, [e3]));
    let e5 = l.useCallback(
            (e) => {
                let t = e0[e];
                null != t && ek(t, e);
            },
            [e0],
        ),
        e8 = l.useCallback(() => ek(null), []),
        [e4, e6] = l.useState(null),
        e9 = (0, j.Mq)({
            pickerIntention: a,
            selectedChannel: s,
            fallbackGuildId: s?.guild_id,
            closePopout: b,
            onSelectEmoji: o,
            setUpsellConfigs: f ?? e6,
            emojiSelectAnalytics: (e, t) => {
                (0, _.Wf)({
                    emoji: e.emoji,
                    location: { ...Y, object: ed.ZSU.EMOJI },
                    searchQuery: X,
                    isLocked: null != t,
                    intention: a,
                    messageId: J,
                });
            },
        }),
        e7 = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void e9(
                        {
                            type: j.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: em.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: em.s.SEARCH_RESULTS,
                            subCategory: em.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: v },
                    );
                if ("gif" === e.type) {
                    if (null == u) return;
                    let t = eO.indexOf(e.gif);
                    (p.g4({
                        type: ed.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: eO.length,
                        totalResults: eO.length,
                        query: ey,
                        gifId: e.gif.id,
                    }),
                        u.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == c || null == s) return;
                let i = {
                    type: k.op.STICKER,
                    sticker: e.sticker,
                    category: k.Z2.SEARCH_RESULTS,
                    packId: (0, P.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, w.F)({
                    descriptor: i,
                    currentUser: et,
                    channel: s,
                    onSelect: () => {
                        ((0, R.nQ)(i, X, ea), c.onSelect(e.sticker, k.D6.STICKER_PICKER));
                    },
                });
            },
            [e9, v, c, u, eO, ey, et, s, X, ea],
        ),
        te = l.useCallback(
            (e, t) => {
                let n = e0[e];
                null != n && e7(n, { shiftKey: t.shiftKey });
            },
            [e0, e7],
        ),
        tt = l.useMemo(() => {
            switch (m) {
                case "emoji": {
                    let e = Q[0] ?? ee[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === Q.length };
                }
                case "sticker": {
                    let e = es[0] ?? er[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === es.length };
                }
                case "gif":
                    return;
            }
        }, [m, Q, ee, es, er]),
        tn = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(e0.length - 1, e)),
                    n = e0[t];
                null != n && (ek(n, t), ez($.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [e0],
        ),
        ti = l.useCallback(
            (e, t) => {
                let n = e1.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = e1[n];
                if (null == i) return;
                let l = eB(ez($.current, e) ?? document.body),
                    s = e - i.start,
                    r = Math.floor(s / l),
                    a = Math.floor((i.count - 1) / l);
                if (1 === t && r < a) return void tn(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tn(i.start + s - l);
                let o = e1[n + t];
                if (null == o) return;
                let c = eB(ez($.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                tn(o.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), o.count - 1));
            },
            [e1, tn],
        ),
        tl = l.useCallback(
            (e) => {
                let t = eT.getState().focusedIndex;
                switch (e.key) {
                    case ef.dh.ARROW_RIGHT:
                        (e.preventDefault(), tn(null == t ? 0 : t + 1));
                        break;
                    case ef.dh.ARROW_LEFT:
                        (e.preventDefault(), tn(null == t ? 0 : t - 1));
                        break;
                    case ef.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, 1));
                        break;
                    case ef.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, -1));
                        break;
                    case ef.dh.ENTER: {
                        let n = null == t ? tt : e0[t];
                        if (null == n) return;
                        (e.preventDefault(), e7(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [e0, tn, ti, e7, tt],
        );
    l.useImperativeHandle(B, () => ({ handleKeyDown: tl }), [tl]);
    let ts = eT((e) => e.item),
        tr = null != ts && e3.has(eM(ts)) ? ts : null,
        ta = Q.length > 0 || ee.length > 0,
        to = ea > 0,
        tc = eI && (eb || eO.length > 0),
        tu = ei && !en,
        td = ta || to || tc,
        [tm, tf] = l.useState(null),
        tg = l.useCallback((e) => tf(e?.getScrollerNode() ?? null), []);
    ((n =
        "" ===
        (t = [
            ta && !eZ && Q.length > 0 && "emoji",
            ta && !eZ && ee.length > 0 && "emoji-locked",
            to && !eY && es.length > 0 && "stickers",
            to && !eY && er.length > 0 && "stickers-locked",
            tc && !eq && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(ev)
            .join(" "))
            ? null
            : t),
        l.useLayoutEffect(() => (eT.setState({ listboxIds: n }), () => eT.setState({ listboxIds: null })), [n]));
    let th = {
        emoji: ta
            ? (0, i.jsxs)("section", {
                  role: "group",
                  className: r()(eA.uW, eE.uW),
                  "aria-label": eh.intl.string(eg.default["T/w5HF"]),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(eA.wx, eE.ln),
                          icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eZ,
                          onClick: eW,
                          collapsedPreview: (0, i.jsx)(z.A, {
                              emojis: [...Q, ...ee].slice(0, 3),
                              totalCount: Q.length + ee.length,
                          }),
                          children: eh.intl.string(eg.default["T/w5HF"]),
                      }),
                      !eZ && Q.length > 0
                          ? (0, i.jsx)("div", {
                                id: ev("emoji"),
                                role: "listbox",
                                "aria-label": eh.intl.string(eg.default["T/w5HF"]),
                                className: eA.fP,
                                children: Q.map((e) =>
                                    (0, i.jsx)(
                                        eF,
                                        {
                                            emoji: e,
                                            index: e3.get(`emoji:${eP(e)}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: e5,
                                            onSelect: te,
                                        },
                                        eP(e),
                                    ),
                                ),
                            })
                          : null,
                      !eZ && ee.length > 0
                          ? (0, i.jsx)(eH, {
                                label: eh.intl.string(eg.default.flJBig),
                                children: (0, i.jsx)("div", {
                                    id: ev("emoji-locked"),
                                    role: "listbox",
                                    "aria-label": eh.intl.string(eg.default.flJBig),
                                    className: eA.fP,
                                    children: ee.map((e) =>
                                        (0, i.jsx)(
                                            eF,
                                            {
                                                emoji: e,
                                                index: e3.get(`emoji:${eP(e)}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: e5,
                                                onSelect: te,
                                            },
                                            eP(e),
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
                  className: r()(eA.uW, eE.uW),
                  "aria-label": eh.intl.string(eg.default.u3qPjv),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(eA.wx, eE.ln),
                          icon: (0, i.jsx)(h.StickerIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eY,
                          onClick: e$,
                          collapsedPreview: (0, i.jsx)(V.A, {
                              items: [...es, ...er]
                                  .slice(0, 3)
                                  .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
                              totalCount: ea,
                              framed: !0,
                          }),
                          children: eh.intl.string(eg.default.u3qPjv),
                      }),
                      !eY && es.length > 0
                          ? (0, i.jsx)("div", {
                                id: ev("stickers"),
                                role: "listbox",
                                "aria-label": eh.intl.string(eg.default.u3qPjv),
                                className: eA.sd,
                                children: es.map((e) =>
                                    (0, i.jsx)(
                                        eK,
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
                          ? (0, i.jsx)(eH, {
                                label: eh.intl.string(eg.default.ewW6pM),
                                children: (0, i.jsx)("div", {
                                    id: ev("stickers-locked"),
                                    role: "listbox",
                                    "aria-label": eh.intl.string(eg.default.ewW6pM),
                                    className: eA.sd,
                                    children: er.map((e) =>
                                        (0, i.jsx)(
                                            eK,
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
                  className: r()(eA.uW, eE.uW),
                  "aria-label": eh.intl.string(eg.default.uSmpaV),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(eA.wx, eE.ln),
                          icon: (0, i.jsx)(E.GifIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eq,
                          onClick: eX,
                          collapsedPreview: eO.length > 0 ? (0, i.jsx)(W.JB, { items: eO }) : void 0,
                          children: eh.intl.string(eg.default.uSmpaV),
                      }),
                      eq
                          ? null
                          : (0, i.jsx)(eV, {
                                gifs: eO,
                                isPending: eR,
                                firstIndex: e2,
                                scrollerNode: tm,
                                onInspect: e5,
                                onSelect: te,
                            }),
                  ],
              })
            : null,
    };
    return (0, i.jsxs)("div", {
        ref: $,
        id: eC,
        role: "group",
        tabIndex: -1,
        "aria-label": eh.intl.string(eg.default.bGjkAy),
        className: eA.zr,
        onMouseLeave: e8,
        children: [
            td || tu ? null : (0, i.jsx)(y.A, { className: eA.wV, message: eh.intl.string(eg.default.prSmEH) }),
            td
                ? (0, i.jsx)(I.Ch, {
                      className: eA.XG,
                      ref: tg,
                      children: (0, i.jsx)("div", {
                          className: eA.Qs,
                          children: eQ.map((e) => (0, i.jsx)(l.Fragment, { children: th[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(ec, { className: eA.qV, item: tr, channel: s, pickerIntention: a }),
            eo ? (0, i.jsx)(U.A, { onUpsellClicked: b }) : null,
            null == f && e4?.type === j.a2.PREMIUM
                ? (0, i.jsx)(N.default, {
                      onUpsellClicked: b,
                      emojiDescriptor: e4.emojiDescriptor,
                      pickerIntention: a,
                      analyticsLocation: Y,
                      onClose: () => e6(null),
                      channel: s,
                  })
                : null,
        ],
    });
}
