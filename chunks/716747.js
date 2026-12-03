(n.d(t, { A: () => eN }), n(321073));
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(649852),
    o = n.n(a),
    c = n(196765),
    u = n(855986),
    d = n(939249),
    m = n(403581),
    f = n(516521),
    E = n(460905),
    h = n(797285),
    g = n(537652),
    I = n(822123),
    p = n(484333),
    A = n(148361),
    _ = n(850992),
    y = n(151271),
    x = n(410558),
    N = n(891090),
    j = n(256449),
    C = n(898578),
    S = n(832628),
    v = n(378058),
    b = n(148355),
    O = n(172552),
    T = n(633014),
    R = n(984539),
    L = n(287809),
    P = n(690521),
    k = n(415078),
    M = n(546117),
    D = n(37925),
    w = n(914374),
    U = n(775602),
    G = n(770335),
    F = n(956396),
    K = n(413599),
    J = n(253932),
    V = n(71393),
    H = n(531685),
    B = n(400041),
    W = n(974504),
    z = n(8517),
    Z = n(888600),
    X = n(745421),
    $ = n(753670);
let Y = new Set();
function q(e) {
    let { item: t, channel: n, pickerIntention: s, className: l } = e,
        r = t?.type === "emoji" ? t.emoji : null,
        a = t?.type === "sticker" ? t.sticker : null,
        o = (0, u.bG)([V.A], () => (r?.type === G.i.GUILD ? V.A.getGuild(r.guildId) : null)),
        c = (0, u.bG)([F.A], () => (r?.type === G.i.PACK ? F.A.getPack(r.packId) : null)),
        d = (0, u.bG)([H.A], () => H.A.isFocused()),
        m = (0, u.bG)([U.Ay], () => U.Ay.useReducedMotion),
        f = J.Sf.useSetting(),
        E = (0, Z.A)(r),
        h = (0, $.A)(a);
    if (null == t) return null;
    if ("emoji" === t.type)
        return (0, i.jsx)(W.A, {
            className: l,
            graphicPrimary: (0, z.fZ)(t.emoji, {
                allowAnimatedEmoji: f,
                sectionsExpandedFromThreeRows: Y,
                theme: K.A.theme,
            }),
            graphicSecondary: null != o ? (0, i.jsx)(B.A, { guild: o, size: 32, shouldAnimate: !m && d }) : null,
            titlePrimary: (0, P.N)(t.emoji),
            titleSecondary: (0, z.zU)({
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
    let { graphic: g, title: I } = (0, X.s)(t.sticker);
    return (0, i.jsx)(W.A, {
        className: l,
        graphicPrimary: (0, i.jsx)(b.A, { isInteracting: !0, size: 40, sticker: t.sticker, disableAnimation: !0 }),
        graphicSecondary: g,
        titlePrimary: t.sticker.name,
        titleSecondary: I,
        isLocked: t.isLocked,
        glowColors: h,
    });
}
var Q = n(652215),
    ee = n(732139),
    et = n(650583),
    en = n(522174),
    ei = n(792996),
    es = n(524177),
    el = n(703305),
    er = n(581184);
let ea = "data-search-index",
    eo = "search-emoji",
    ec = "search-stickers",
    eu = (0, c.v)(() => ({ item: null, focusedIndex: null }));
function ed(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    eu.setState({ item: e, focusedIndex: t });
}
function em(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function ef(e) {
    return "emoji" === e.type ? `emoji:${em(e.emoji)}` : `sticker:${e.sticker.id}`;
}
let eE = o()(I.bo, 200),
    eh = o()(I.Wi, 200),
    eg = o()(N.Qz, 200),
    eI = o()(N.HA, 200),
    ep = s.memo(function (e) {
        let { emoji: t, index: n, isLocked: s, onInspect: l, onSelect: a } = e,
            o = eu((e) => e.focusedIndex === n),
            c = (0, P.N)(t),
            u = (0, w.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == u
            ? null
            : (0, i.jsx)(d.D, {
                  [ea]: n,
                  className: r()(er._X, { [er.VB]: o }),
                  tabIndex: -1,
                  "aria-label": s ? `${c}, ${ei.intl.string(en.default.q1D42l)}` : c,
                  onMouseEnter: () => l(n),
                  onClick: (e) => a(n, e),
                  children: (0, i.jsx)("img", { className: er.mp, src: u, alt: "", draggable: !1, loading: "lazy" }),
              });
    }),
    eA = s.memo(function (e) {
        let { sticker: t, index: n, isLocked: s, onInspect: l, onSelect: a } = e,
            o = eu((e) => e.focusedIndex === n),
            c = (0, b.h)(t);
        return (0, i.jsx)(d.D, {
            [ea]: n,
            className: r()(er.fo, { [er.VB]: o }),
            tabIndex: -1,
            "aria-label": s ? `${c}, ${ei.intl.string(en.default.q1D42l)}` : c,
            onMouseEnter: () => l(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(b.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    });
function e_(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)("div", { className: er.R_, children: (0, i.jsx)(D.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(er.R_, el.ES, el.yW, el.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: er.Dq,
                        children: [
                            (0, i.jsx)(M.A, {
                                className: r()(er.wx, er.a3),
                                icon: (0, i.jsx)(m.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                children: t,
                            }),
                            n,
                        ],
                    }),
                    (0, i.jsx)(D.v, {}),
                ],
            }),
        ],
    });
}
function ey(e) {
    let t = e.parentElement;
    return null == t ? 1 : getComputedStyle(t).gridTemplateColumns.split(" ").length;
}
function ex(e, t) {
    return e?.querySelector(`[${ea}="${t}"]`) ?? null;
}
function eN(e) {
    let {
            channel: t,
            pickerIntention: n,
            stickers: l,
            onSelectEmoji: a,
            setUpsellConfigs: o,
            analyticsLocation: c,
            closePopout: d,
            isBurstReaction: m = !1,
            messageId: P,
            ref: D,
        } = e,
        U = s.useRef(null),
        G = (0, y.RQ)((e) => e.searchQuery),
        F = (0, y.RQ)((e) => e.isSearchSuggestion),
        K = s.useMemo(() => ({ ...c, section: Q.JJy.EMOJI_PICKER_POPOUT }), [c]),
        J = (0, I.sL)(G, t, n),
        V = s.useMemo(() => J?.unlocked ?? [], [J]),
        H = s.useMemo(() => J?.locked ?? [], [J]);
    (0, j.XQ)();
    let B = (0, u.bG)([L.default], () => L.default.getCurrentUser()),
        W = (0, u.bG)([C.A], () => C.A.hasLoadedStickerPacks),
        z = null != l,
        Z = s.useMemo(() => (z && W ? (0, T.y)(G, B, t) : null), [z, W, G, B, t]),
        X = s.useMemo(() => Z?.sendable ?? [], [Z]),
        $ = s.useMemo(() => Z?.sendableWithPremium ?? [], [Z]),
        Y = X.length + $.length,
        el = (0, x.P)((e) => e.showPremiumUpsell);
    (s.useEffect(() => {
        null == _.Om.getAnalyticsId() && (0, I.V$)({ intention: n, location: K });
    }, [n, K]),
        s.useEffect(() => {
            if ("" === G) return;
            let e = _.Om.getAnalyticsId();
            V.length + H.length === 0
                ? eE({ location: K, searchQuery: G, intention: n, loadId: e })
                : eh({
                      totalResults: V.length + H.length,
                      numEmojiLocked: H.length,
                      location: K,
                      searchQuery: G,
                      intention: n,
                      loadId: e,
                  });
        }, [G, V.length, H.length, K, n]),
        s.useEffect(() => {
            "" !== G && null != Z && (0 === Y ? eg(G) : eI(G, Y, F));
        }, [G, Z, Y, F]),
        s.useEffect(
            () => () => {
                (eE.cancel(), eh.cancel(), eg.cancel(), eI.cancel(), ed(null));
            },
            [],
        ));
    let [ea, eN] = s.useState(() => new Set()),
        ej = s.useCallback((e) => {
            eN((t) => {
                let n = new Set(t);
                return (n.has(e) ? n.delete(e) : n.add(e), n);
            });
        }, []),
        eC = s.useCallback(() => ej(eo), [ej]),
        eS = s.useCallback(() => ej(ec), [ej]),
        ev = ea.has(eo),
        eb = ea.has(ec),
        { items: eO, groups: eT } = s.useMemo(() => {
            let e = [],
                t = [];
            function n(n) {
                0 !== n.length && (t.push({ start: e.length, count: n.length }), e.push(...n));
            }
            return (
                ev ||
                    (n(V.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                    n(H.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 })))),
                eb ||
                    (n(X.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                    n($.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 })))),
                { items: e, groups: t }
            );
        }, [V, H, X, $, ev, eb]),
        eR = s.useMemo(() => {
            let e = new Map();
            return (eO.forEach((t, n) => e.set(ef(t), n)), e);
        }, [eO]);
    (s.useEffect(() => {
        ed(null);
    }, [G]),
        s.useEffect(() => {
            let { item: e, focusedIndex: t } = eu.getState();
            if (null == e) return;
            let n = eR.get(ef(e));
            null == n ? ed(null) : n !== t && ed(e, n);
        }, [eR]));
    let eL = s.useCallback(
            (e) => {
                let t = eO[e];
                null != t && ed(t, e);
            },
            [eO],
        ),
        eP = s.useCallback(() => ed(null), []),
        [ek, eM] = s.useState(null),
        eD = (0, p.Mq)({
            pickerIntention: n,
            selectedChannel: t,
            fallbackGuildId: t?.guild_id,
            closePopout: d,
            onSelectEmoji: a,
            setUpsellConfigs: o ?? eM,
            emojiSelectAnalytics: (e, t) => {
                (0, I.Wf)({
                    emoji: e.emoji,
                    location: { ...K, object: Q.ZSU.EMOJI },
                    searchQuery: G,
                    isLocked: null != t,
                    intention: n,
                    messageId: P,
                });
            },
        }),
        ew = s.useCallback(
            (e, n) => {
                let { shiftKey: i } = n;
                if ("emoji" === e.type)
                    return void eD(
                        {
                            type: p.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: ee.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: ee.s.SEARCH_RESULTS,
                            subCategory: ee.tm.NONE,
                        },
                        { isFinalSelection: !i, toggleFavorite: !1, isBurst: m },
                    );
                if (null == l || null == t) return;
                let s = {
                    type: S.op.STICKER,
                    sticker: e.sticker,
                    category: S.Z2.SEARCH_RESULTS,
                    packId: (0, v.FD)(e.sticker) ? e.sticker.pack_id : e.sticker.guild_id,
                    gridSectionIndex: 0,
                    rowIndex: 0,
                    columnIndex: 0,
                    visibleRowIndex: 0,
                };
                (0, O.F)({
                    descriptor: s,
                    currentUser: B,
                    channel: t,
                    onSelect: () => {
                        ((0, N.nQ)(s, G, Y), l.onSelect(e.sticker, S.D6.STICKER_PICKER));
                    },
                });
            },
            [eD, m, l, B, t, G, Y],
        ),
        eU = s.useCallback(
            (e, t) => {
                let n = eO[e];
                null != n && ew(n, { shiftKey: t.shiftKey });
            },
            [eO, ew],
        ),
        eG = s.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(eO.length - 1, e)),
                    n = eO[t];
                null != n && (ed(n, t), ex(U.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [eO],
        ),
        eF = s.useCallback(
            (e, t) => {
                let n = eT.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = eT[n];
                if (null == i) return;
                let s = ey(ex(U.current, e) ?? document.body),
                    l = e - i.start,
                    r = Math.floor(l / s),
                    a = Math.floor((i.count - 1) / s);
                if (1 === t && r < a) return void eG(i.start + Math.min(l + s, i.count - 1));
                if (-1 === t && r > 0) return void eG(i.start + l - s);
                let o = eT[n + t];
                if (null == o) return;
                let c = ey(ex(U.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                eG(o.start + Math.min((1 === t ? 0 : u) + (l % s), o.count - 1));
            },
            [eT, eG],
        ),
        eK = s.useCallback(
            (e) => {
                let t = eu.getState().focusedIndex;
                switch (e.key) {
                    case et.dh.ARROW_RIGHT:
                        (e.preventDefault(), eG(null == t ? 0 : t + 1));
                        break;
                    case et.dh.ARROW_LEFT:
                        (e.preventDefault(), eG(null == t ? 0 : t - 1));
                        break;
                    case et.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? eG(0) : eF(t, 1));
                        break;
                    case et.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? eG(0) : eF(t, -1));
                        break;
                    case et.dh.ENTER: {
                        let n = null == t ? eO[0] : eO[t];
                        if (null == n) return;
                        (e.preventDefault(), ew(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [eO, eG, eF, ew],
        );
    s.useImperativeHandle(D, () => ({ handleKeyDown: eK }), [eK]);
    let eJ = eu((e) => e.item),
        eV = null != eJ && eR.has(ef(eJ)) ? eJ : null,
        eH = V.length > 0 || H.length > 0,
        eB = Y > 0,
        eW = z && !W,
        ez = eH || eB,
        eZ = !ez && !eW;
    return (0, i.jsxs)("div", {
        ref: U,
        className: r()(er.zr, { [er.oG]: ez && null != eV }),
        onMouseLeave: eP,
        children: [
            eZ ? (0, i.jsx)(g.A, { className: er.wV, message: ei.intl.string(en.default.prSmEH) }) : null,
            ez
                ? (0, i.jsx)(f.Ch, {
                      className: er.XG,
                      children: (0, i.jsxs)("div", {
                          className: er.Qs,
                          children: [
                              eH
                                  ? (0, i.jsxs)("section", {
                                        className: r()(er.uW, es.uW),
                                        "aria-label": ei.intl.string(en.default["T/w5HF"]),
                                        children: [
                                            (0, i.jsx)(M.A, {
                                                className: r()(er.wx, es.ln),
                                                icon: (0, i.jsx)(E.ReactionIcon, { size: "xs", color: "currentColor" }),
                                                isCollapsed: ev,
                                                onClick: eC,
                                                collapsedPreview: (0, i.jsx)(w.A, {
                                                    emojis: [...V, ...H].slice(0, 3),
                                                    totalCount: V.length + H.length,
                                                }),
                                                children: ei.intl.string(en.default["T/w5HF"]),
                                            }),
                                            !ev && V.length > 0
                                                ? (0, i.jsx)("div", {
                                                      className: er.fP,
                                                      children: V.map((e) =>
                                                          (0, i.jsx)(
                                                              ep,
                                                              {
                                                                  emoji: e,
                                                                  index: eR.get(`emoji:${em(e)}`) ?? -1,
                                                                  isLocked: !1,
                                                                  onInspect: eL,
                                                                  onSelect: eU,
                                                              },
                                                              em(e),
                                                          ),
                                                      ),
                                                  })
                                                : null,
                                            !ev && H.length > 0
                                                ? (0, i.jsx)(e_, {
                                                      label: ei.intl.string(en.default.flJBig),
                                                      children: (0, i.jsx)("div", {
                                                          className: er.fP,
                                                          children: H.map((e) =>
                                                              (0, i.jsx)(
                                                                  ep,
                                                                  {
                                                                      emoji: e,
                                                                      index: eR.get(`emoji:${em(e)}`) ?? -1,
                                                                      isLocked: !0,
                                                                      onInspect: eL,
                                                                      onSelect: eU,
                                                                  },
                                                                  em(e),
                                                              ),
                                                          ),
                                                      }),
                                                  })
                                                : null,
                                        ],
                                    })
                                  : null,
                              eB
                                  ? (0, i.jsxs)("section", {
                                        className: r()(er.uW, es.uW),
                                        "aria-label": ei.intl.string(en.default.u3qPjv),
                                        children: [
                                            (0, i.jsx)(M.A, {
                                                className: r()(er.wx, es.ln),
                                                icon: (0, i.jsx)(h.StickerIcon, { size: "xs", color: "currentColor" }),
                                                isCollapsed: eb,
                                                onClick: eS,
                                                collapsedPreview: (0, i.jsx)(k.A, {
                                                    items: [...X, ...$]
                                                        .slice(0, 3)
                                                        .map((e) =>
                                                            (0, i.jsx)(
                                                                b.A,
                                                                { disableAnimation: !0, size: 20, sticker: e },
                                                                e.id,
                                                            ),
                                                        ),
                                                    totalCount: Y,
                                                    framed: !0,
                                                }),
                                                children: ei.intl.string(en.default.u3qPjv),
                                            }),
                                            !eb && X.length > 0
                                                ? (0, i.jsx)("div", {
                                                      className: er.sd,
                                                      children: X.map((e) =>
                                                          (0, i.jsx)(
                                                              eA,
                                                              {
                                                                  sticker: e,
                                                                  index: eR.get(`sticker:${e.id}`) ?? -1,
                                                                  isLocked: !1,
                                                                  onInspect: eL,
                                                                  onSelect: eU,
                                                              },
                                                              e.id,
                                                          ),
                                                      ),
                                                  })
                                                : null,
                                            !eb && $.length > 0
                                                ? (0, i.jsx)(e_, {
                                                      label: ei.intl.string(en.default.ewW6pM),
                                                      children: (0, i.jsx)("div", {
                                                          className: er.sd,
                                                          children: $.map((e) =>
                                                              (0, i.jsx)(
                                                                  eA,
                                                                  {
                                                                      sticker: e,
                                                                      index: eR.get(`sticker:${e.id}`) ?? -1,
                                                                      isLocked: !0,
                                                                      onInspect: eL,
                                                                      onSelect: eU,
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
                          ],
                      }),
                  })
                : null,
            (0, i.jsx)(q, { className: er.qV, item: eV, channel: t, pickerIntention: n }),
            el ? (0, i.jsx)(R.A, { onUpsellClicked: d }) : null,
            null == o && ek?.type === p.a2.PREMIUM
                ? (0, i.jsx)(A.default, {
                      onUpsellClicked: d,
                      emojiDescriptor: ek.emojiDescriptor,
                      pickerIntention: n,
                      analyticsLocation: K,
                      onClose: () => eM(null),
                      channel: t,
                  })
                : null,
        ],
    });
}
