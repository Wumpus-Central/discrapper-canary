(n.d(t, { Ay: () => ez, vm: () => eR }), n(321073));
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
    g = n(460905),
    h = n(797285),
    E = n(391242),
    I = n(516521),
    p = n(497685),
    A = n(817281),
    x = n(537652),
    y = n(770178),
    _ = n(822123),
    j = n(484333),
    N = n(148361),
    C = n(850992),
    S = n(151271),
    b = n(336615),
    v = n(884037),
    O = n(410558),
    T = n(891090),
    R = n(256449),
    L = n(898578),
    P = n(832628),
    k = n(378058),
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
    Z = n(770335),
    X = n(956396),
    Y = n(413599),
    q = n(253932),
    Q = n(71393),
    ee = n(531685),
    et = n(400041),
    en = n(974504),
    ei = n(8517),
    es = n(888600),
    el = n(745421),
    er = n(753670);
let ea = new Set();
function eo(e) {
    let { item: t, channel: n, pickerIntention: s, className: l } = e,
        r = t?.type === "emoji" ? t.emoji : null,
        a = t?.type === "sticker" ? t.sticker : null,
        o = (0, d.bG)([Q.A], () => (r?.type === Z.i.GUILD ? Q.A.getGuild(r.guildId) : null)),
        c = (0, d.bG)([X.A], () => (r?.type === Z.i.PACK ? X.A.getPack(r.packId) : null)),
        u = (0, d.bG)([ee.A], () => ee.A.isFocused()),
        m = (0, d.bG)([$.Ay], () => $.Ay.useReducedMotion),
        f = q.Sf.useSetting(),
        g = (0, es.A)(r),
        h = (0, er.A)(a);
    if (null == t || "gif" === t.type) return null;
    if ("emoji" === t.type)
        return (0, i.jsx)(en.A, {
            className: l,
            graphicPrimary: (0, ei.fZ)(t.emoji, {
                allowAnimatedEmoji: f,
                sectionsExpandedFromThreeRows: ea,
                theme: Y.A.theme,
            }),
            graphicSecondary: null != o ? (0, i.jsx)(et.A, { guild: o, size: 32, shouldAnimate: !m && u }) : null,
            titlePrimary: (0, J.N)(t.emoji),
            titleSecondary: (0, ei.zU)({
                inspectedEmoji: t.emoji,
                channel: n,
                guildId: n?.guild_id ?? null,
                intention: s,
                guild: o,
                pack: c,
            }),
            isLocked: t.isLocked,
            glowColors: g,
        });
    let { graphic: E, title: I } = (0, el.s)(t.sticker);
    return (0, i.jsx)(en.A, {
        className: l,
        graphicPrimary: (0, i.jsx)(M.A, { isInteracting: !0, size: 40, sticker: t.sticker, disableAnimation: !0 }),
        graphicSecondary: E,
        titlePrimary: t.sticker.name,
        titleSecondary: I,
        isLocked: t.isLocked,
        glowColors: h,
    });
}
var ec = n(710790),
    eu = n(652215),
    ed = n(732139),
    em = n(650583),
    ef = n(522174),
    eg = n(792996),
    eh = n(524177),
    eE = n(703305),
    eI = n(510366),
    ep = n(581184);
let eA = "data-search-index",
    ex = "data-search-columns",
    ey = "search-emoji",
    e_ = "search-stickers",
    ej = "search-gifs",
    eN = "expression-search-results",
    eC = ["emoji", "sticker", "gif"];
function eS(e) {
    return `${eN}-${e}`;
}
function eb(e) {
    return `${eN}-${e}`;
}
function ev(e) {
    let { top: t, inlineStart: n, width: i, height: s } = e;
    return { top: t, insetInlineStart: n, width: i, height: s };
}
let eO = W.WZ.slice(0, 6).map((e, t) => ({ key: `${ej}:skeleton:${t}`, width: 100, height: e })),
    eT = (0, c.v)(() => ({ item: null, focusedIndex: null, listboxIds: null }));
function eR() {
    let e = eT((e) => e.focusedIndex),
        t = eT((e) => e.listboxIds);
    return s.useMemo(() => ({ controlsId: t, id: null == e ? null : eS(e) }), [e, t]);
}
function eL(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    eT.setState({ item: e, focusedIndex: t });
}
function eP(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function ek(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eP(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, W.se)(e.gif)}`;
    }
}
let eM = o()(_.bo, 200),
    ew = o()(_.Wi, 200),
    eD = o()(T.Qz, 200),
    eU = o()(T.HA, 200),
    eG = s.memo(function (e) {
        let { emoji: t, index: n, isLocked: l, onInspect: a, onSelect: o } = e,
            c = eT((e) => e.focusedIndex === n),
            [u, d] = s.useState(!1),
            f = (0, J.N)(t),
            g = (0, z.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == g
            ? null
            : (0, i.jsx)(m.D, {
                  [eA]: n,
                  id: eS(n),
                  role: "option",
                  "aria-selected": c,
                  className: r()(ep._X, eI._, { [ep.VB]: c }),
                  tabIndex: -1,
                  "aria-label": l ? `${f}, ${eg.intl.string(ef.default.q1D42l)}` : f,
                  onMouseEnter: () => a(n),
                  onClick: (e) => o(n, e),
                  children: (0, i.jsx)(
                      "img",
                      {
                          className: ep.mp,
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
    eF = s.memo(function (e) {
        let { sticker: t, index: n, isLocked: s, onInspect: l, onSelect: a } = e,
            o = eT((e) => e.focusedIndex === n),
            c = (0, M.h)(t);
        return (0, i.jsx)(m.D, {
            [eA]: n,
            id: eS(n),
            role: "option",
            "aria-selected": o,
            className: r()(ep.fo, eI._, { [ep.VB]: o }),
            tabIndex: -1,
            "aria-label": s ? `${c}, ${eg.intl.string(ef.default.q1D42l)}` : c,
            onMouseEnter: () => l(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    }),
    eK = s.memo(function (e) {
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
            f = eT((e) => e.focusedIndex === n),
            g = s.useRef(null),
            h = (function (e, t) {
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
            })(g, c),
            E = s.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: g,
            [eA]: n,
            className: ep.$7,
            style: ev(r),
            onMouseEnter: () => d(n),
            children:
                h || f
                    ? (0, i.jsx)(v.uG, {
                          id: eS(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: l,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: W.TB,
                          renderExtras: W.Sb,
                          focused: f,
                          imagePool: a,
                          videoPool: o,
                          "aria-label": (0, v.$A)(t.src, l),
                      })
                    : null,
        });
    });
function eJ(e) {
    let { gifs: t, isPending: n, firstIndex: l, scrollerNode: r, onInspect: a, onSelect: o } = e,
        c = s.useRef(null),
        u = (function (e) {
            let [t, n] = s.useState(0),
                i = s.useCallback((e) => n(e.contentRect.width), []);
            return ((0, y.g)(e, i, [], { fireOnMount: !0 }), t);
        })(c),
        { imagePool: d, videoPool: m } = (0, v.d5)(),
        f = s.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        g = s.useMemo(() => {
            var e;
            let i, s;
            return u > 0
                ? ((e = n ? eO : t),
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
        id: eb("gifs"),
        role: "listbox",
        "aria-label": eg.intl.string(ef.default.uSmpaV),
        className: ep.p8,
        style: { height: g?.height ?? 0 },
        [ex]: 2,
        children:
            null == g
                ? null
                : n
                  ? g.positions.map((e, t) =>
                        (0, i.jsx)(W.ow, { style: { position: "absolute", ...ev(e) } }, eO[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            eK,
                            {
                                gif: e,
                                index: l + t,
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
function eV(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)("div", { className: ep.R_, children: (0, i.jsx)(B.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(ep.R_, eE.ES, eE.yW, eE.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: ep.Dq,
                        children: [
                            (0, i.jsx)(H.A, {
                                className: r()(ep.wx, ep.a3),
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
function eH(e) {
    let t = e.closest(`[${ex}]`)?.getAttribute(ex);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function eB(e, t) {
    return e?.querySelector(`[${eA}="${t}"]`) ?? null;
}
function ez(e) {
    let t,
        n,
        {
            channel: l,
            pickerIntention: a,
            config: { onSelectEmoji: o, stickers: c, gifs: u },
            primaryType: m,
            setUpsellConfigs: f,
            analyticsLocation: y,
            closePopout: b,
            isBurstReaction: v = !1,
            messageId: J,
            ref: B,
        } = e,
        $ = s.useRef(null),
        Z = (0, S.RQ)((e) => e.searchQuery),
        X = (0, S.RQ)((e) => e.isSearchSuggestion),
        Y = s.useMemo(() => ({ ...y, section: eu.JJy.EMOJI_PICKER_POPOUT }), [y]),
        q = (0, _.sL)(Z, l, a),
        Q = s.useMemo(() => q?.unlocked ?? [], [q]),
        ee = s.useMemo(() => q?.locked ?? [], [q]);
    (0, R.XQ)();
    let et = (0, d.bG)([F.default], () => F.default.getCurrentUser()),
        en = (0, d.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        ei = null != c,
        es = s.useMemo(() => (ei && en ? (0, D.y)(Z, et, l) : null), [ei, en, Z, et, l]),
        el = s.useMemo(() => es?.sendable ?? [], [es]),
        er = s.useMemo(() => es?.sendableWithPremium ?? [], [es]),
        ea = el.length + er.length,
        eE = (0, O.P)((e) => e.showPremiumUpsell),
        eI = null != u,
        eA = (0, d.bG)([K.A], () => K.A.getQuery());
    (s.useEffect(() => {
        eI && "" !== Z && eA !== Z && p.$P(Z, eu.dD.SEARCH);
    }, [eI, Z, eA]),
        s.useEffect(() => {
            eI && (0, ec.X)();
        }, [eI]));
    let ex = (0, d.bG)([K.A], () => K.A.getResultQuery()),
        eS = (0, d.bG)([K.A], () => K.A.getResultItems()),
        ev = eI && ex !== Z,
        eO = s.useMemo(() => (eI ? eS : []), [eI, eS]),
        eR = ev && 0 === eO.length;
    (s.useEffect(() => {
        null == C.Om.getAnalyticsId() && (0, _.V$)({ intention: a, location: Y });
    }, [a, Y]),
        s.useEffect(() => {
            if ("" === Z) return;
            let e = C.Om.getAnalyticsId();
            Q.length + ee.length === 0
                ? eM({ location: Y, searchQuery: Z, intention: a, loadId: e })
                : ew({
                      totalResults: Q.length + ee.length,
                      numEmojiLocked: ee.length,
                      location: Y,
                      searchQuery: Z,
                      intention: a,
                      loadId: e,
                  });
        }, [Z, Q.length, ee.length, Y, a]),
        s.useEffect(() => {
            "" !== Z && null != es && (0 === ea ? eD(Z) : eU(Z, ea, X));
        }, [Z, es, ea, X]),
        s.useEffect(
            () => () => {
                (eM.cancel(), ew.cancel(), eD.cancel(), eU.cancel(), eL(null));
            },
            [],
        ));
    let eK = (0, d.bG)([G.Ay], () => G.Ay.expressionSearchCollapsedSections),
        ez = s.useCallback(
            (e) => {
                let t = eK.includes(e) ? eK.filter((t) => t !== e) : [...eK, e];
                A.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: t });
            },
            [eK],
        ),
        eW = s.useCallback(() => ez(ey), [ez]),
        e$ = s.useCallback(() => ez(e_), [ez]),
        eZ = s.useCallback(() => ez(ej), [ez]),
        eX = eK.includes(ey),
        eY = eK.includes(e_),
        eq = eK.includes(ej),
        eQ = s.useMemo(() => [m, ...eC.filter((e) => e !== m)], [m]),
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
                        if (eX) break;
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
                        i(eO.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [eQ, Q, ee, el, er, eO, eX, eY, eq]),
        e3 = s.useMemo(() => {
            let e = new Map();
            return (e0.forEach((t, n) => e.set(ek(t), n)), e);
        }, [e0]);
    (s.useEffect(() => {
        eL(null);
    }, [Z]),
        s.useEffect(() => {
            let { item: e, focusedIndex: t } = eT.getState();
            if (null == e) return;
            let n = e3.get(ek(e));
            null == n ? eL(null) : n !== t && eL(e, n);
        }, [e3]));
    let e5 = s.useCallback(
            (e) => {
                let t = e0[e];
                null != t && eL(t, e);
            },
            [e0],
        ),
        e8 = s.useCallback(() => eL(null), []),
        [e4, e6] = s.useState(null),
        e7 = (0, j.Mq)({
            pickerIntention: a,
            selectedChannel: l,
            fallbackGuildId: l?.guild_id,
            closePopout: b,
            onSelectEmoji: o,
            setUpsellConfigs: f ?? e6,
            emojiSelectAnalytics: (e, t) => {
                (0, _.Wf)({
                    emoji: e.emoji,
                    location: { ...Y, object: eu.ZSU.EMOJI },
                    searchQuery: Z,
                    isLocked: null != t,
                    intention: a,
                    messageId: J,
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
                            size: ed.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: ed.s.SEARCH_RESULTS,
                            subCategory: ed.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: v },
                    );
                if ("gif" === e.type) {
                    if (null == u) return;
                    let t = eO.indexOf(e.gif);
                    (p.g4({
                        type: eu.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: eO.length,
                        totalResults: eO.length,
                        query: ex,
                        gifId: e.gif.id,
                    }),
                        u.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == c || null == l) return;
                let i = {
                    type: P.op.STICKER,
                    sticker: e.sticker,
                    category: P.Z2.SEARCH_RESULTS,
                    packId: (0, k.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, w.F)({
                    descriptor: i,
                    currentUser: et,
                    channel: l,
                    onSelect: () => {
                        ((0, T.nQ)(i, Z, ea), c.onSelect(e.sticker, P.D6.STICKER_PICKER));
                    },
                });
            },
            [e7, v, c, u, eO, ex, et, l, Z, ea],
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
                null != n && (eL(n, t), eB($.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [e0],
        ),
        ti = s.useCallback(
            (e, t) => {
                let n = e1.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = e1[n];
                if (null == i) return;
                let s = eH(eB($.current, e) ?? document.body),
                    l = e - i.start,
                    r = Math.floor(l / s),
                    a = Math.floor((i.count - 1) / s);
                if (1 === t && r < a) return void tn(i.start + Math.min(l + s, i.count - 1));
                if (-1 === t && r > 0) return void tn(i.start + l - s);
                let o = e1[n + t];
                if (null == o) return;
                let c = eH(eB($.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                tn(o.start + Math.min((1 === t ? 0 : u) + Math.min(l % s, c - 1), o.count - 1));
            },
            [e1, tn],
        ),
        ts = s.useCallback(
            (e) => {
                let t = eT.getState().focusedIndex;
                switch (e.key) {
                    case em.dh.ARROW_RIGHT:
                        (e.preventDefault(), tn(null == t ? 0 : t + 1));
                        break;
                    case em.dh.ARROW_LEFT:
                        (e.preventDefault(), tn(null == t ? 0 : t - 1));
                        break;
                    case em.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, 1));
                        break;
                    case em.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tn(0) : ti(t, -1));
                        break;
                    case em.dh.ENTER: {
                        let n = null == t ? tt : e0[t];
                        if (null == n) return;
                        (e.preventDefault(), e9(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [e0, tn, ti, e9, tt],
        );
    s.useImperativeHandle(B, () => ({ handleKeyDown: ts }), [ts]);
    let tl = eT((e) => e.item),
        tr = null != tl && e3.has(ek(tl)) ? tl : null,
        ta = Q.length > 0 || ee.length > 0,
        to = ea > 0,
        tc = eI && (ev || eO.length > 0),
        tu = ei && !en,
        td = ta || to || tc,
        tm = !td && !tu,
        tf = td && null != tr && "gif" !== tr.type,
        [tg, th] = s.useState(null),
        tE = s.useCallback((e) => th(e?.getScrollerNode() ?? null), []);
    ((n =
        "" ===
        (t = [
            ta && !eX && Q.length > 0 && "emoji",
            ta && !eX && ee.length > 0 && "emoji-locked",
            to && !eY && el.length > 0 && "stickers",
            to && !eY && er.length > 0 && "stickers-locked",
            tc && !eq && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(eb)
            .join(" "))
            ? null
            : t),
        s.useLayoutEffect(() => (eT.setState({ listboxIds: n }), () => eT.setState({ listboxIds: null })), [n]));
    let tI = {
        emoji: ta
            ? (0, i.jsxs)("section", {
                  role: "group",
                  className: r()(ep.uW, eh.uW),
                  "aria-label": eg.intl.string(ef.default["T/w5HF"]),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(ep.wx, eh.ln),
                          icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eX,
                          onClick: eW,
                          collapsedPreview: (0, i.jsx)(z.A, {
                              emojis: [...Q, ...ee].slice(0, 3),
                              totalCount: Q.length + ee.length,
                          }),
                          children: eg.intl.string(ef.default["T/w5HF"]),
                      }),
                      !eX && Q.length > 0
                          ? (0, i.jsx)("div", {
                                id: eb("emoji"),
                                role: "listbox",
                                "aria-label": eg.intl.string(ef.default["T/w5HF"]),
                                className: ep.fP,
                                children: Q.map((e) =>
                                    (0, i.jsx)(
                                        eG,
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
                      !eX && ee.length > 0
                          ? (0, i.jsx)(eV, {
                                label: eg.intl.string(ef.default.flJBig),
                                children: (0, i.jsx)("div", {
                                    id: eb("emoji-locked"),
                                    role: "listbox",
                                    "aria-label": eg.intl.string(ef.default.flJBig),
                                    className: ep.fP,
                                    children: ee.map((e) =>
                                        (0, i.jsx)(
                                            eG,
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
                  className: r()(ep.uW, eh.uW),
                  "aria-label": eg.intl.string(ef.default.u3qPjv),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(ep.wx, eh.ln),
                          icon: (0, i.jsx)(h.StickerIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eY,
                          onClick: e$,
                          collapsedPreview: (0, i.jsx)(V.A, {
                              items: [...el, ...er]
                                  .slice(0, 3)
                                  .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
                              totalCount: ea,
                              framed: !0,
                          }),
                          children: eg.intl.string(ef.default.u3qPjv),
                      }),
                      !eY && el.length > 0
                          ? (0, i.jsx)("div", {
                                id: eb("stickers"),
                                role: "listbox",
                                "aria-label": eg.intl.string(ef.default.u3qPjv),
                                className: ep.sd,
                                children: el.map((e) =>
                                    (0, i.jsx)(
                                        eF,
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
                          ? (0, i.jsx)(eV, {
                                label: eg.intl.string(ef.default.ewW6pM),
                                children: (0, i.jsx)("div", {
                                    id: eb("stickers-locked"),
                                    role: "listbox",
                                    "aria-label": eg.intl.string(ef.default.ewW6pM),
                                    className: ep.sd,
                                    children: er.map((e) =>
                                        (0, i.jsx)(
                                            eF,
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
                  className: r()(ep.uW, eh.uW),
                  "aria-label": eg.intl.string(ef.default.uSmpaV),
                  children: [
                      (0, i.jsx)(H.A, {
                          className: r()(ep.wx, eh.ln),
                          icon: (0, i.jsx)(E.GifIcon, { size: "xs", color: "currentColor" }),
                          isCollapsed: eq,
                          onClick: eZ,
                          collapsedPreview: eO.length > 0 ? (0, i.jsx)(W.JB, { items: eO }) : void 0,
                          children: eg.intl.string(ef.default.uSmpaV),
                      }),
                      eq
                          ? null
                          : (0, i.jsx)(eJ, {
                                gifs: eO,
                                isPending: eR,
                                firstIndex: e2,
                                scrollerNode: tg,
                                onInspect: e5,
                                onSelect: te,
                            }),
                  ],
              })
            : null,
    };
    return (0, i.jsxs)("div", {
        ref: $,
        id: eN,
        role: "group",
        tabIndex: -1,
        "aria-label": eg.intl.string(ef.default.bGjkAy),
        className: r()(ep.zr, { [ep.oG]: tf }),
        onMouseLeave: e8,
        children: [
            tm ? (0, i.jsx)(x.A, { className: ep.wV, message: eg.intl.string(ef.default.prSmEH) }) : null,
            td
                ? (0, i.jsx)(I.Ch, {
                      className: ep.XG,
                      ref: tE,
                      children: (0, i.jsx)("div", {
                          className: ep.Qs,
                          children: eQ.map((e) => (0, i.jsx)(s.Fragment, { children: tI[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(eo, { className: ep.qV, item: tr, channel: l, pickerIntention: a }),
            eE ? (0, i.jsx)(U.A, { onUpsellClicked: b }) : null,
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
