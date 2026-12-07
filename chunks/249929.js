(n.d(t, { Ay: () => e3, vm: () => eJ }), n(321073));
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
    h = n(460905),
    g = n(797285),
    E = n(391242),
    I = n(516521),
    p = n(497685),
    A = n(817281),
    x = n(537652),
    y = n(770178),
    j = n(822123),
    _ = n(484333),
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
    $ = n(914374),
    W = n(740527),
    z = n(646514),
    X = n(708988),
    Z = n(775602),
    Y = n(240248),
    q = n(656334);
let Q = "data-expression-search-section",
    ee = (0, Y.xI)(z.A.space.PX_40),
    et = (0, Y.xI)(z.A.space.PX_12);
function en(e, t) {
    return e.querySelector(`[${Q}="${t}"]`);
}
let ei = [];
function el(e) {
    let { scroller: t, stuckIds: n, footers: l, className: s } = e,
        a = (0, d.bG)([Z.Ay], () => Z.Ay.useReducedMotion, []);
    return null == t || 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: r()(q.t$, s),
              children: n.map((e) => {
                  let n = l[e];
                  return (0, i.jsx)(
                      H.A,
                      {
                          className: q.qr,
                          icon: n.icon,
                          onClick: () => {
                              let n;
                              null != (n = en(t, e)) &&
                                  (n.querySelector('[role="button"]')?.focus({ preventScroll: !0 }),
                                  t.scrollTo({ top: n.offsetTop, behavior: a ? "auto" : "smooth" }));
                          },
                          accessory: (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(X.ArrowSmallDownIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      width: 16,
                                      height: 16,
                                      className: q.UE,
                                  }),
                                  n.preview,
                              ],
                          }),
                          children: n.label,
                      },
                      e,
                  );
              }),
          });
}
var es = n(770335),
    er = n(956396),
    ea = n(413599),
    eo = n(253932),
    ec = n(71393),
    eu = n(531685),
    ed = n(400041),
    em = n(974504),
    ef = n(148960),
    eh = n(888600),
    eg = n(745421),
    eE = n(753670),
    eI = n(377912);
let ep = new Set();
function eA(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: a } = (0, eI.A)(t?.type === "gif" ? null : t),
        o = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, d.bG)([ec.A], () => (o?.type === es.i.GUILD ? ec.A.getGuild(o.guildId) : null)),
        m = (0, d.bG)([er.A], () => (o?.type === es.i.PACK ? er.A.getPack(o.packId) : null)),
        f = (0, d.bG)([eu.A], () => eu.A.isFocused()),
        h = (0, d.bG)([Z.Ay], () => Z.Ay.useReducedMotion),
        g = eo.Sf.useSetting(),
        E = (0, eh.A)(o),
        I = (0, eE.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(em.A, {
            isClosing: a,
            className: s,
            graphicPrimary: (0, ef.fZ)(r.emoji, {
                allowAnimatedEmoji: g,
                sectionsExpandedFromThreeRows: ep,
                theme: ea.A.theme,
            }),
            graphicSecondary: null != u ? (0, i.jsx)(ed.A, { guild: u, size: 32, shouldAnimate: !h && f }) : null,
            titlePrimary: (0, J.N)(r.emoji),
            titleSecondary: (0, ef.zU)({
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
    let { graphic: p, title: A } = (0, eg.s)(r.sticker);
    return (0, i.jsx)(em.A, {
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
var ex = n(710790),
    ey = n(652215),
    ej = n(732139),
    e_ = n(650583),
    eN = n(522174),
    eC = n(792996),
    eS = n(524177),
    eb = n(703305),
    ev = n(510366),
    eO = n(581184);
let eR = "data-search-index",
    eT = "data-search-columns",
    eL = "search-emoji",
    ek = "search-stickers",
    eP = "search-gifs",
    eM = "expression-search-results",
    ew = ["emoji", "sticker", "gif"];
function eD(e) {
    return `${eM}-${e}`;
}
function eU(e) {
    return `${eM}-${e}`;
}
function eG(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
let eF = W.WZ.slice(0, 6).map((e, t) => ({ key: `${eP}:skeleton:${t}`, width: 100, height: e })),
    eK = (0, c.v)(() => ({ item: null, focusedIndex: null, listboxIds: null }));
function eJ() {
    let e = eK((e) => e.focusedIndex),
        t = eK((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eD(e) }), [e, t]);
}
function eV(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    eK.setState({ item: e, focusedIndex: t });
}
function eH(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function eB(e) {
    switch (e.type) {
        case "emoji":
            return `emoji:${eH(e.emoji)}`;
        case "sticker":
            return `sticker:${e.sticker.id}`;
        case "gif":
            return `gif:${(0, W.se)(e.gif)}`;
    }
}
let e$ = o()(j.bo, 200),
    eW = o()(j.Wi, 200),
    ez = o()(R.Qz, 200),
    eX = o()(R.HA, 200),
    eZ = l.memo(function (e) {
        let { emoji: t, index: n, isLocked: s, onInspect: a, onSelect: o } = e,
            c = eK((e) => e.focusedIndex === n),
            [u, d] = l.useState(!1),
            f = (0, J.N)(t),
            h = (0, $.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == h
            ? null
            : (0, i.jsx)(m.D, {
                  [eR]: n,
                  id: eD(n),
                  role: "option",
                  "aria-selected": c,
                  className: r()(eO._X, ev._, { [eO.VB]: c }),
                  tabIndex: -1,
                  "aria-label": s ? `${f}, ${eC.intl.string(eN.default.q1D42l)}` : f,
                  onMouseEnter: () => a(n),
                  onClick: (e) => o(n, e),
                  children: (0, i.jsx)(
                      "img",
                      {
                          className: eO.mp,
                          src: h,
                          alt: "",
                          draggable: !1,
                          loading: "lazy",
                          onLoad: () => d(!0),
                          onError: () => d(!0),
                          [b.J]: !u || void 0,
                      },
                      h,
                  ),
              });
    }),
    eY = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: a } = e,
            o = eK((e) => e.focusedIndex === n),
            c = (0, M.h)(t);
        return (0, i.jsx)(m.D, {
            [eR]: n,
            id: eD(n),
            role: "option",
            "aria-selected": o,
            className: r()(eO.fo, ev._, { [eO.VB]: o }),
            tabIndex: -1,
            "aria-label": l ? `${c}, ${eC.intl.string(eN.default.q1D42l)}` : c,
            onMouseEnter: () => s(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    }),
    eq = l.memo(function (e) {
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
            f = eK((e) => e.focusedIndex === n),
            h = l.useRef(null),
            g = (function (e, t) {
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
            })(h, c),
            E = l.useCallback((e, t, i) => m(n, i), [m, n]);
        return (0, i.jsx)("div", {
            ref: h,
            [eR]: n,
            className: eO.$7,
            style: eG(r),
            onMouseEnter: () => d(n),
            children:
                g || f
                    ? (0, i.jsx)(v.uG, {
                          id: eD(n),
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
function eQ(e) {
    let { gifs: t, isPending: n, firstIndex: s, scrollerNode: r, onInspect: a, onSelect: o } = e,
        c = l.useRef(null),
        u = (function (e) {
            let [t, n] = l.useState(0),
                i = l.useCallback((e) => n(e.contentRect.width), []);
            return ((0, y.g)(e, i, [], { fireOnMount: !0 }), t);
        })(c),
        { imagePool: d, videoPool: m } = (0, v.d5)(),
        f = l.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        h = l.useMemo(() => {
            var e;
            let i, l;
            return u > 0
                ? ((e = n ? eF : t),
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
        id: eU("gifs"),
        role: "listbox",
        "aria-label": eC.intl.string(eN.default.uSmpaV),
        className: eO.p8,
        style: { height: h?.height ?? 0 },
        [eT]: 2,
        children:
            null == h
                ? null
                : n
                  ? h.positions.map((e, t) =>
                        (0, i.jsx)(W.ow, { style: { position: "absolute", ...eG(e) } }, eF[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            eq,
                            {
                                gif: e,
                                index: s + t,
                                gifIndex: t,
                                position: h.positions[t],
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
function e0(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)("div", { className: eO.R_, children: (0, i.jsx)(B.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(eO.R_, eb.ES, eb.yW, eb.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: eO.Dq,
                        children: [
                            (0, i.jsx)(H.A, {
                                className: r()(eO.wx, eO.a3),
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
function e1(e) {
    let t = e.closest(`[${eT}]`)?.getAttribute(eT);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function e2(e, t) {
    return e?.querySelector(`[${eR}="${t}"]`) ?? null;
}
function e3(e) {
    var t;
    let n,
        s,
        {
            channel: a,
            pickerIntention: o,
            config: { onSelectEmoji: c, stickers: u, gifs: m },
            primaryType: f,
            setUpsellConfigs: y,
            analyticsLocation: b,
            closePopout: v,
            isBurstReaction: J = !1,
            messageId: B,
            ref: z,
        } = e,
        X = l.useRef(null),
        Z = (0, S.RQ)((e) => e.searchQuery),
        Y = (0, S.RQ)((e) => e.isSearchSuggestion),
        q = l.useMemo(() => ({ ...b, section: ey.JJy.EMOJI_PICKER_POPOUT }), [b]),
        es = (0, j.sL)(Z, a, o),
        er = l.useMemo(() => es?.unlocked ?? [], [es]),
        ea = l.useMemo(() => es?.locked ?? [], [es]);
    (0, T.XQ)();
    let eo = (0, d.bG)([F.default], () => F.default.getCurrentUser()),
        ec = (0, d.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        eu = null != u,
        ed = l.useMemo(() => (eu && ec ? (0, D.y)(Z, eo, a) : null), [eu, ec, Z, eo, a]),
        em = l.useMemo(() => ed?.sendable ?? [], [ed]),
        ef = l.useMemo(() => ed?.sendableWithPremium ?? [], [ed]),
        eh = em.length + ef.length,
        eg = (0, O.P)((e) => e.showPremiumUpsell),
        eE = null != m,
        eI = (0, d.bG)([K.A], () => K.A.getQuery());
    (l.useEffect(() => {
        eE && "" !== Z && eI !== Z && p.$P(Z, ey.dD.SEARCH, !1, void 0, b);
    }, [eE, Z, eI, b]),
        l.useEffect(() => {
            eE && (0, ex.X)({ trackOpened: !1 });
        }, [eE]));
    let ep = (0, d.bG)([K.A], () => K.A.getResultQuery()),
        eb = (0, d.bG)([K.A], () => K.A.getResultItems()),
        ev = eE && ep !== Z,
        eR = l.useMemo(() => (eE ? eb : []), [eE, eb]),
        eT = ev && 0 === eR.length;
    (l.useEffect(() => {
        null == C.Om.getAnalyticsId() && (0, j.V$)({ intention: o, location: q });
    }, [o, q]),
        l.useEffect(() => {
            if ("" === Z) return;
            let e = C.Om.getAnalyticsId();
            er.length + ea.length === 0
                ? e$({ location: q, searchQuery: Z, intention: o, loadId: e })
                : eW({
                      totalResults: er.length + ea.length,
                      numEmojiLocked: ea.length,
                      location: q,
                      searchQuery: Z,
                      intention: o,
                      loadId: e,
                  });
        }, [Z, er.length, ea.length, q, o]),
        l.useEffect(() => {
            "" !== Z && null != ed && (0 === eh ? ez(Z) : eX(Z, eh, Y));
        }, [Z, ed, eh, Y]),
        l.useEffect(
            () => () => {
                (e$.cancel(), eW.cancel(), ez.cancel(), eX.cancel(), eV(null));
            },
            [],
        ));
    let eD = (0, d.bG)([G.Ay], () => G.Ay.expressionSearchCollapsedSections),
        eG = l.useCallback(
            (e) => {
                let t = eD.includes(e) ? eD.filter((t) => t !== e) : [...eD, e];
                A.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: t });
            },
            [eD],
        ),
        eF = l.useCallback(() => eG(eL), [eG]),
        eJ = l.useCallback(() => eG(ek), [eG]),
        eq = l.useCallback(() => eG(eP), [eG]),
        e3 = eD.includes(eL),
        e5 = eD.includes(ek),
        e4 = eD.includes(eP),
        e8 = l.useMemo(() => [f, ...ew.filter((e) => e !== f)], [f]),
        {
            items: e6,
            groups: e9,
            gifGroupStart: e7,
        } = l.useMemo(() => {
            let e = [],
                t = [],
                n = 0;
            function i(n) {
                0 !== n.length && (t.push({ start: e.length, count: n.length }), e.push(...n));
            }
            for (let t of e8)
                switch (t) {
                    case "emoji":
                        if (e3) break;
                        (i(er.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                            i(ea.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 }))));
                        break;
                    case "sticker":
                        if (e5) break;
                        (i(em.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                            i(ef.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 }))));
                        break;
                    case "gif":
                        if (((n = e.length), e4)) break;
                        i(eR.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [e8, er, ea, em, ef, eR, e3, e5, e4]),
        te = l.useMemo(() => {
            let e = new Map();
            return (e6.forEach((t, n) => e.set(eB(t), n)), e);
        }, [e6]);
    (l.useEffect(() => {
        eV(null);
    }, [Z]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t } = eK.getState();
            if (null == e) return;
            let n = te.get(eB(e));
            null == n ? eV(null) : n !== t && eV(e, n);
        }, [te]));
    let tt = l.useCallback(
            (e) => {
                let t = e6[e];
                null != t && eV(t, e);
            },
            [e6],
        ),
        tn = l.useCallback(() => eV(null), []),
        [ti, tl] = l.useState(null),
        ts = (0, _.Mq)({
            pickerIntention: o,
            selectedChannel: a,
            fallbackGuildId: a?.guild_id,
            closePopout: v,
            onSelectEmoji: c,
            setUpsellConfigs: y ?? tl,
            emojiSelectAnalytics: (e, t) => {
                (0, j.Wf)({
                    emoji: e.emoji,
                    location: { ...q, object: ey.ZSU.EMOJI },
                    searchQuery: Z,
                    isLocked: null != t,
                    intention: o,
                    messageId: B,
                });
            },
        }),
        tr = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void ts(
                        {
                            type: _.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: ej.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: ej.s.SEARCH_RESULTS,
                            subCategory: ej.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: J },
                    );
                if ("gif" === e.type) {
                    if (null == m) return;
                    let t = eR.indexOf(e.gif);
                    (p.g4({
                        type: ey.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: eR.length,
                        totalResults: eR.length,
                        query: ep,
                        gifId: e.gif.id,
                        location: b,
                    }),
                        m.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == u || null == a) return;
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
                    currentUser: eo,
                    channel: a,
                    onSelect: () => {
                        ((0, R.nQ)(i, Z, eh), u.onSelect(e.sticker, k.D6.STICKER_PICKER));
                    },
                });
            },
            [ts, J, u, m, eR, ep, eo, a, Z, eh, b],
        ),
        ta = l.useCallback(
            (e, t) => {
                let n = e6[e];
                null != n && tr(n, { shiftKey: t.shiftKey });
            },
            [e6, tr],
        ),
        to = l.useMemo(() => {
            switch (f) {
                case "emoji": {
                    let e = er[0] ?? ea[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === er.length };
                }
                case "sticker": {
                    let e = em[0] ?? ef[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === em.length };
                }
                case "gif":
                    return;
            }
        }, [f, er, ea, em, ef]),
        tc = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(e6.length - 1, e)),
                    n = e6[t];
                null != n && (eV(n, t), e2(X.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [e6],
        ),
        tu = l.useCallback(
            (e, t) => {
                let n = e9.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = e9[n];
                if (null == i) return;
                let l = e1(e2(X.current, e) ?? document.body),
                    s = e - i.start,
                    r = Math.floor(s / l),
                    a = Math.floor((i.count - 1) / l);
                if (1 === t && r < a) return void tc(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tc(i.start + s - l);
                let o = e9[n + t];
                if (null == o) return;
                let c = e1(e2(X.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                tc(o.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), o.count - 1));
            },
            [e9, tc],
        ),
        td = l.useCallback(
            (e) => {
                let t = eK.getState().focusedIndex;
                switch (e.key) {
                    case e_.dh.ARROW_RIGHT:
                        (e.preventDefault(), tc(null == t ? 0 : t + 1));
                        break;
                    case e_.dh.ARROW_LEFT:
                        (e.preventDefault(), tc(null == t ? 0 : t - 1));
                        break;
                    case e_.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tc(0) : tu(t, 1));
                        break;
                    case e_.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tc(0) : tu(t, -1));
                        break;
                    case e_.dh.ENTER: {
                        let n = null == t ? to : e6[t];
                        if (null == n) return;
                        (e.preventDefault(), tr(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [e6, tc, tu, tr, to],
        );
    l.useImperativeHandle(z, () => ({ handleKeyDown: td }), [td]);
    let tm = eK((e) => e.item),
        tf = null != tm && te.has(eB(tm)) ? tm : null,
        th = er.length > 0 || ea.length > 0,
        tg = eh > 0,
        tE = eE && (ev || eR.length > 0),
        tI = eu && !ec,
        tp = th || tg || tE,
        [tA, tx] = l.useState(null),
        ty = l.useCallback((e) => tx(e?.getScrollerNode() ?? null), []);
    ((s =
        "" ===
        (n = [
            th && !e3 && er.length > 0 && "emoji",
            th && !e3 && ea.length > 0 && "emoji-locked",
            tg && !e5 && em.length > 0 && "stickers",
            tg && !e5 && ef.length > 0 && "stickers-locked",
            tE && !e4 && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(eU)
            .join(" "))
            ? null
            : n),
        l.useLayoutEffect(() => (eK.setState({ listboxIds: s }), () => eK.setState({ listboxIds: null })), [s]));
    let tj = (0, i.jsx)($.A, { emojis: [...er, ...ea].slice(0, 3), totalCount: er.length + ea.length }),
        t_ = (0, i.jsx)(V.A, {
            items: [...em, ...ef]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: eh,
            framed: !0,
        }),
        tN = eR.length > 0 ? (0, i.jsx)(W.JB, { items: eR }) : void 0,
        tC = {
            emoji: {
                icon: (0, i.jsx)(h.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: eC.intl.string(eN.default["T/w5HF"]),
                preview: tj,
            },
            sticker: {
                icon: (0, i.jsx)(g.StickerIcon, { size: "xs", color: "currentColor" }),
                label: eC.intl.string(eN.default.u3qPjv),
                preview: t_,
            },
            gif: {
                icon: (0, i.jsx)(E.GifIcon, { size: "xs", color: "currentColor" }),
                label: eC.intl.string(eN.default.uSmpaV),
                preview: tN,
            },
        },
        tS = (function (e, t) {
            let [n, i] = l.useState({ scroller: null, sectionIds: [], ids: [] });
            return (l.useEffect(() => {
                if (null == e) return;
                let n = () => {
                    let n,
                        l =
                            ((n = e.scrollTop + e.clientHeight - et),
                            t.filter((i, l) => {
                                if (0 === l) return !1;
                                let s = en(e, i);
                                if (null == s) return !1;
                                let r = n - (t.length - 1 - l) * ee;
                                return s.offsetTop + ee > r;
                            }));
                    i((n) =>
                        n.scroller === e && n.sectionIds === t && n.ids.join() === l.join()
                            ? n
                            : { scroller: e, sectionIds: t, ids: l },
                    );
                };
                e.addEventListener("scroll", n, { passive: !0 });
                let l = new ResizeObserver(n);
                for (let n of (l.observe(e), t)) {
                    let t = en(e, n);
                    null != t && l.observe(t);
                }
                return () => {
                    (e.removeEventListener("scroll", n), l.disconnect());
                };
            }, [e, t]),
            n.scroller !== e)
                ? ei
                : n.sectionIds === t
                  ? n.ids
                  : n.ids.filter((e) => t.includes(e));
        })(
            tp ? tA : null,
            l.useMemo(() => e8.filter((e) => ("emoji" === e ? th : "sticker" === e ? tg : tE)), [e8, th, tg, tE]),
        ),
        tb = {
            emoji: th
                ? (0, i.jsxs)("section", {
                      role: "group",
                      [Q]: "emoji",
                      className: r()(eO.uW, eS.uW),
                      "aria-label": tC.emoji.label,
                      children: [
                          (0, i.jsx)(H.A, {
                              className: r()(eO.wx, eS.ln),
                              icon: tC.emoji.icon,
                              isCollapsed: e3,
                              onClick: eF,
                              collapsedPreview: tj,
                              children: tC.emoji.label,
                          }),
                          !e3 && er.length > 0
                              ? (0, i.jsx)("div", {
                                    id: eU("emoji"),
                                    role: "listbox",
                                    "aria-label": eC.intl.string(eN.default["T/w5HF"]),
                                    className: eO.fP,
                                    children: er.map((e) =>
                                        (0, i.jsx)(
                                            eZ,
                                            {
                                                emoji: e,
                                                index: te.get(`emoji:${eH(e)}`) ?? -1,
                                                isLocked: !1,
                                                onInspect: tt,
                                                onSelect: ta,
                                            },
                                            eH(e),
                                        ),
                                    ),
                                })
                              : null,
                          !e3 && ea.length > 0
                              ? (0, i.jsx)(e0, {
                                    label: eC.intl.string(eN.default.flJBig),
                                    children: (0, i.jsx)("div", {
                                        id: eU("emoji-locked"),
                                        role: "listbox",
                                        "aria-label": eC.intl.string(eN.default.flJBig),
                                        className: eO.fP,
                                        children: ea.map((e) =>
                                            (0, i.jsx)(
                                                eZ,
                                                {
                                                    emoji: e,
                                                    index: te.get(`emoji:${eH(e)}`) ?? -1,
                                                    isLocked: !0,
                                                    onInspect: tt,
                                                    onSelect: ta,
                                                },
                                                eH(e),
                                            ),
                                        ),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            sticker: tg
                ? (0, i.jsxs)("section", {
                      role: "group",
                      [Q]: "sticker",
                      className: r()(eO.uW, eS.uW),
                      "aria-label": tC.sticker.label,
                      children: [
                          (0, i.jsx)(H.A, {
                              className: r()(eO.wx, eS.ln),
                              icon: tC.sticker.icon,
                              isCollapsed: e5,
                              onClick: eJ,
                              collapsedPreview: t_,
                              children: tC.sticker.label,
                          }),
                          !e5 && em.length > 0
                              ? (0, i.jsx)("div", {
                                    id: eU("stickers"),
                                    role: "listbox",
                                    "aria-label": eC.intl.string(eN.default.u3qPjv),
                                    className: eO.sd,
                                    children: em.map((e) =>
                                        (0, i.jsx)(
                                            eY,
                                            {
                                                sticker: e,
                                                index: te.get(`sticker:${e.id}`) ?? -1,
                                                isLocked: !1,
                                                onInspect: tt,
                                                onSelect: ta,
                                            },
                                            e.id,
                                        ),
                                    ),
                                })
                              : null,
                          !e5 && ef.length > 0
                              ? (0, i.jsx)(e0, {
                                    label: eC.intl.string(eN.default.ewW6pM),
                                    children: (0, i.jsx)("div", {
                                        id: eU("stickers-locked"),
                                        role: "listbox",
                                        "aria-label": eC.intl.string(eN.default.ewW6pM),
                                        className: eO.sd,
                                        children: ef.map((e) =>
                                            (0, i.jsx)(
                                                eY,
                                                {
                                                    sticker: e,
                                                    index: te.get(`sticker:${e.id}`) ?? -1,
                                                    isLocked: !0,
                                                    onInspect: tt,
                                                    onSelect: ta,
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
            gif: tE
                ? (0, i.jsxs)("section", {
                      role: "group",
                      [Q]: "gif",
                      className: r()(eO.uW, eS.uW),
                      "aria-label": tC.gif.label,
                      children: [
                          (0, i.jsx)(H.A, {
                              className: r()(eO.wx, eS.ln),
                              icon: tC.gif.icon,
                              isCollapsed: e4,
                              onClick: eq,
                              collapsedPreview: tN,
                              children: tC.gif.label,
                          }),
                          e4
                              ? null
                              : (0, i.jsx)(eQ, {
                                    gifs: eR,
                                    isPending: eT,
                                    firstIndex: e7,
                                    scrollerNode: tA,
                                    onInspect: tt,
                                    onSelect: ta,
                                }),
                      ],
                  })
                : null,
        };
    return (0, i.jsxs)("div", {
        ref: X,
        id: eM,
        role: "group",
        tabIndex: -1,
        "aria-label": eC.intl.string(eN.default.bGjkAy),
        className: eO.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (t = tS.length) ? 0 : t * ee + et}px` },
        onMouseLeave: tn,
        children: [
            tp || tI ? null : (0, i.jsx)(x.A, { className: eO.wV, message: eC.intl.string(eN.default.prSmEH) }),
            tp
                ? (0, i.jsx)(I.Ch, {
                      className: eO.XG,
                      ref: ty,
                      children: (0, i.jsx)("div", {
                          className: eO.Qs,
                          children: e8.map((e) => (0, i.jsx)(l.Fragment, { children: tb[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(el, { scroller: tA, stuckIds: tS, footers: tC }),
            (0, i.jsx)(eA, { className: eO.qV, item: tf, channel: a, pickerIntention: o }),
            eg ? (0, i.jsx)(U.A, { onUpsellClicked: v }) : null,
            null == y && ti?.type === _.a2.PREMIUM
                ? (0, i.jsx)(N.default, {
                      onUpsellClicked: v,
                      emojiDescriptor: ti.emojiDescriptor,
                      pickerIntention: o,
                      analyticsLocation: q,
                      onClose: () => tl(null),
                      channel: a,
                  })
                : null,
        ],
    });
}
