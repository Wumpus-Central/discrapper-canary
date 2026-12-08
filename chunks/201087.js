(n.d(t, { Ay: () => ta, vm: () => eX }), n(321073));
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
    f = n(939249),
    h = n(403581),
    g = n(460905),
    E = n(797285),
    p = n(391242),
    I = n(516521),
    A = n(497685),
    x = n(817281),
    y = n(537652),
    _ = n(770178),
    j = n(822123),
    N = n(484333),
    C = n(148361),
    S = n(850992),
    v = n(151271),
    b = n(336615),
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
    K = n(287809),
    J = n(821102),
    V = n(690521),
    H = n(415078),
    $ = n(546117),
    B = n(37925),
    W = n(126136),
    z = n(914374),
    X = n(740527),
    Z = n(182694),
    q = n(646514),
    Y = n(708988),
    Q = n(212245),
    ee = n(775602),
    et = n(149468),
    en = n(240248),
    ei = n(652215),
    el = n(656334);
let es = "data-expression-search-section",
    er = (0, en.xI)(q.A.space.PX_40),
    eo = (0, en.xI)(q.A.space.PX_12);
function ea(e, t) {
    return e.querySelector(`[${es}="${t}"]`);
}
let ec = [];
function eu(e) {
    let { scroller: t, stuckIds: n, footers: l, numSections: s, className: o } = e,
        a = (0, m.bG)([ee.Ay], () => ee.Ay.useReducedMotion, []),
        { location: c } = (0, Q.p)(),
        u = (0, v.RQ)((e) => e.activeView);
    return null == t || 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: r()(el.t$, o),
              children: n.map((e) => {
                  let n = l[e];
                  return (0, i.jsx)(
                      $.A,
                      {
                          className: el.qr,
                          icon: n.icon,
                          onClick: () => {
                              let n;
                              (et.Ay.trackWithMetadata(ei.HAw.EXPRESSION_PICKER_SEARCH_SECTION_JUMPED, {
                                  location: c,
                                  section: e,
                                  from_tab: u,
                                  num_sections: s,
                              }),
                                  null != (n = ea(t, e)) &&
                                      (n.querySelector('[role="button"]')?.focus({ preventScroll: !0 }),
                                      t.scrollTo({ top: n.offsetTop, behavior: a ? "auto" : "smooth" })));
                          },
                          accessory: (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(Y.ArrowSmallDownIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      width: 16,
                                      height: 16,
                                      className: el.UE,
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
var ed = n(770335),
    em = n(956396),
    ef = n(413599),
    eh = n(253932),
    eg = n(71393),
    eE = n(531685),
    ep = n(400041),
    eI = n(974504),
    eA = n(148960),
    ex = n(888600),
    ey = n(745421),
    e_ = n(753670),
    ej = n(377912);
let eN = new Set();
function eC(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: o } = (0, ej.A)(t?.type === "gif" ? null : t),
        a = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, m.bG)([eg.A], () => (a?.type === ed.i.GUILD ? eg.A.getGuild(a.guildId) : null)),
        d = (0, m.bG)([em.A], () => (a?.type === ed.i.PACK ? em.A.getPack(a.packId) : null)),
        f = (0, m.bG)([eE.A], () => eE.A.isFocused()),
        h = (0, m.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        g = eh.Sf.useSetting(),
        E = (0, ex.A)(a),
        p = (0, e_.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(eI.A, {
            isClosing: o,
            className: s,
            graphicPrimary: (0, eA.fZ)(r.emoji, {
                allowAnimatedEmoji: g,
                sectionsExpandedFromThreeRows: eN,
                theme: ef.A.theme,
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
    let { graphic: I, title: A } = (0, ey.s)(r.sticker);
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
    ek = n(792996),
    eL = n(510366),
    eP = n(581184);
let ew = "data-search-index",
    eM = "data-search-columns",
    eD = "search-emoji",
    eU = "search-stickers",
    eG = "search-gifs",
    eF = "expression-search-results",
    eK = ["emoji", "sticker", "gif"];
function eJ(e) {
    return `${eF}-${e}`;
}
function eV(e) {
    return `${eF}-${e}`;
}
function eH(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
function e$(e, t) {
    let n = (t - X.j$) / 2,
        i = [, ,].fill(0);
    return {
        positions: e.map((e, t) => {
            let l = t % 2,
                s = e.width > 0 ? Math.round((n * e.height) / e.width) : n,
                r = { top: i[l], inlineStart: l * (n + X.j$), width: n, height: s };
            return ((i[l] += s + X.j$), r);
        }),
        height: Math.max(0, Math.max(...i) - X.j$),
    };
}
let eB = X.WZ.slice(0, 6).map((e, t) => ({ key: `${eG}:skeleton:${t}`, width: 100, height: e })),
    eW = "";
v.RQ.subscribe((e) => {
    "" === e.searchQuery && (eW = "");
});
let ez = (0, c.v)(() => ({ item: null, focusedIndex: null, isFromPointer: !1, listboxIds: null }));
function eX() {
    let e = ez((e) => e.focusedIndex),
        t = ez((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eJ(e) }), [e, t]);
}
function eZ(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    ez.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function eq() {
    ez.getState().isFromPointer && eZ(null);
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
            return `gif:${(0, X.se)(e.gif)}`;
    }
}
let e1 = a()(j.bo, 200),
    e2 = a()(j.Wi, 200),
    e3 = a()(T.Qz, 200),
    e5 = a()(T.HA, 200);
function e4(e) {
    e.currentTarget.removeAttribute(b.J);
}
function e8(e) {
    let { indexOf: t, channel: n, pickerIntention: l } = e,
        s = ez((e) => e.item);
    return (0, i.jsx)(eC, {
        className: eP.qV,
        item: null != s && t.has(e0(s)) ? s : null,
        channel: n,
        pickerIntention: l,
    });
}
let e6 = l.memo(function (e) {
        let { emoji: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = ez((e) => e.focusedIndex === n),
            c = (0, V.N)(t),
            u = (0, z.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == u
            ? null
            : (0, i.jsx)(f.D, {
                  [ew]: n,
                  id: eJ(n),
                  role: "option",
                  "aria-selected": a,
                  className: r()(eP._X, eL._, { [eP.VB]: a }),
                  tabIndex: -1,
                  "aria-label": l ? `${c}, ${ek.intl.string(eT.default.q1D42l)}` : c,
                  onMouseEnter: () => s(n),
                  onClick: (e) => o(n, e),
                  children: (0, i.jsx)(
                      "img",
                      {
                          className: eP.mp,
                          src: u,
                          alt: "",
                          draggable: !1,
                          loading: "lazy",
                          onLoad: e4,
                          onError: e4,
                          [b.J]: !0,
                      },
                      u,
                  ),
              });
    }),
    e9 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: o } = e,
            a = ez((e) => e.focusedIndex === n),
            c = (0, M.h)(t);
        return (0, i.jsx)(f.D, {
            [ew]: n,
            id: eJ(n),
            role: "option",
            "aria-selected": a,
            className: r()(eP.fo, eL._, { [eP.VB]: a }),
            tabIndex: -1,
            "aria-label": l ? `${c}, ${ek.intl.string(eT.default.q1D42l)}` : c,
            onMouseEnter: () => s(n),
            onClick: (e) => o(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: a, disableAnimation: !a }),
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
            f = ez((e) => e.focusedIndex === n),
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
            [ew]: n,
            className: eP.$7,
            style: eH(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(R.uG, {
                          id: eJ(n),
                          role: "option",
                          "aria-selected": f,
                          item: t,
                          index: s,
                          format: t.format,
                          src: t.src,
                          coords: { position: "absolute", top: 0, left: 0, width: r.width, height: r.height },
                          onClick: E,
                          onContextMenu: X.TB,
                          renderExtras: X.Sb,
                          focused: f,
                          imagePool: o,
                          videoPool: a,
                          "aria-label": (0, R.$A)(t.src, s),
                      })
                    : null,
        });
    });
function te(e) {
    let [t, n] = l.useState(0),
        i = l.useCallback((e) => n(e.contentRect.width), []);
    return ((0, _.g)(e, i, [], { fireOnMount: !0 }), t);
}
function tt(e) {
    let { gifs: t, isPending: n, firstIndex: s, scrollerNode: r, onInspect: o, onSelect: a } = e,
        c = l.useRef(null),
        u = te(c),
        { imagePool: d, videoPool: m } = (0, R.d5)(),
        f = l.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        h = l.useMemo(() => (u > 0 ? e$(n ? eB : t, u) : null), [t, n, u]);
    return (0, i.jsx)("div", {
        ref: c,
        id: eV("gifs"),
        role: "listbox",
        "aria-label": ek.intl.string(eT.default.uSmpaV),
        className: eP.p8,
        style: { height: h?.height ?? 0 },
        [eM]: 2,
        children:
            null == h
                ? null
                : n
                  ? h.positions.map((e, t) =>
                        (0, i.jsx)(X.ow, { style: { position: "absolute", ...eH(e) } }, eB[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e7,
                            {
                                gif: e,
                                index: s + t,
                                gifIndex: t,
                                position: h.positions[t],
                                imagePool: d,
                                videoPool: m,
                                viewportObserverOptions: f,
                                onInspect: o,
                                onSelect: a,
                            },
                            (0, X.se)(e),
                        ),
                    ),
    });
}
let tn = { emoji: eP.Wj, sticker: eP.Tk, gif: eP.I_ };
function ti(e, t, n, i) {
    let l = Math.max(1, Math.floor((e + n) / (t + n)));
    return l * i + Math.ceil(0.6 * l);
}
function tl(e) {
    let { type: t } = e,
        n = l.useRef(null),
        s = te(n),
        o = null;
    if (s > 0)
        switch (t) {
            case "emoji":
                o = Array.from({ length: ti(s, 48, 2, 2) }, (e, t) => (0, i.jsx)("div", { className: eP.gj }, t));
                break;
            case "sticker":
                o = Array.from({ length: ti(s, 96, 4, 1) }, (e, t) => (0, i.jsx)("div", { className: eP.d8 }, t));
                break;
            case "gif":
                o = e$(eB, s).positions.map((e, t) =>
                    (0, i.jsx)(X.ow, { style: { position: "absolute", ...eH(e) } }, eB[t].key),
                );
        }
    return (0, i.jsxs)("div", {
        className: eP.uW,
        children: [
            (0, i.jsxs)("div", {
                className: r()(eP.wx, eP.b6),
                children: [
                    (0, i.jsx)("div", { className: r()(eP.D2, eP.VR) }),
                    (0, i.jsx)("div", { className: r()(eP.D2, tn[t]) }),
                ],
            }),
            (0, i.jsx)("div", {
                ref: n,
                className: "emoji" === t ? eP.fP : "sticker" === t ? eP.sd : eP.p8,
                style: "gif" === t && s > 0 ? { height: e$(eB, s).height } : void 0,
                children: o,
            }),
        ],
    });
}
function ts(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)("div", { className: eP.R_, children: (0, i.jsx)(B.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(eP.R_, eb.ES, eb.yW, eb.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: eP.Dq,
                        children: [
                            (0, i.jsx)($.A, {
                                className: r()(eP.wx, eP.a3),
                                icon: (0, i.jsx)(h.NitroWheelIcon, { size: "xs", color: "currentColor" }),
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
function tr(e) {
    let t = e.closest(`[${eM}]`)?.getAttribute(eM);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function to(e, t) {
    return e?.querySelector(`[${ew}="${t}"]`) ?? null;
}
function ta(e) {
    var t, n, s;
    let o,
        a,
        {
            channel: c,
            pickerIntention: d,
            config: { onSelectEmoji: f, stickers: h, gifs: _ },
            primaryType: b,
            setUpsellConfigs: R,
            analyticsLocation: V,
            closePopout: B,
            isBurstReaction: W = !1,
            messageId: q,
            ref: Y,
        } = e,
        Q = l.useRef(null),
        ee = (0, v.RQ)((e) => e.searchQuery),
        et = (function (e) {
            let t = (0, v.RQ)((e) => e.searchQuery),
                [n, i] = l.useState(() => eW),
                s = l.useCallback((e) => {
                    ((eW = e), i(e));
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
                        let i = v.RQ.getState().searchQuery;
                        i !== eW && (s(i), t.preventDefault(), t.stopPropagation());
                    }
                    return (
                        document.addEventListener("keydown", t, !0),
                        () => document.removeEventListener("keydown", t, !0)
                    );
                }, [e, s]),
                "" === t ? "" : n
            );
        })(Q),
        en = (0, v.RQ)((e) => e.isSearchSuggestion),
        el = l.useMemo(() => ({ ...V, section: ei.JJy.EMOJI_PICKER_POPOUT }), [V]),
        ed = (0, j.sL)(et, c, d),
        em = l.useMemo(() => ed?.unlocked ?? [], [ed]),
        ef = l.useMemo(() => ed?.locked ?? [], [ed]);
    (0, k.XQ)();
    let eh = (0, m.bG)([K.default], () => K.default.getCurrentUser()),
        eg = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        eE = null != h,
        ep = l.useMemo(() => (eE && eg ? (0, U.y)(et, eh, c) : null), [eE, eg, et, eh, c]),
        eI = l.useMemo(() => ep?.sendable ?? [], [ep]),
        eA = l.useMemo(() => ep?.sendableWithPremium ?? [], [ep]),
        ex = eI.length + eA.length,
        ey = (0, O.P)((e) => e.showPremiumUpsell),
        e_ = null != _,
        ej = (0, m.bG)([J.A], () => J.A.getQuery());
    (l.useEffect(() => {
        e_ && "" !== et && ej !== et && A.$P(et, ei.dD.SEARCH, !1, void 0, V);
    }, [e_, et, ej, V]),
        l.useEffect(() => {
            e_ && (0, eS.X)({ trackOpened: !1 });
        }, [e_]));
    let eN = (0, m.bG)([J.A], () => J.A.getResultQuery()),
        eC = (0, m.bG)([J.A], () => J.A.getResultItems()),
        eL = e_ && eN !== et,
        ew = l.useMemo(() => (e_ ? eC : []), [e_, eC]),
        eM = eL && 0 === ew.length;
    (l.useEffect(() => {
        null == S.Om.getAnalyticsId() && (0, j.V$)({ intention: d, location: el });
    }, [d, el]),
        l.useEffect(() => {
            if ("" === et) return;
            let e = S.Om.getAnalyticsId();
            em.length + ef.length === 0
                ? e1({ location: el, searchQuery: et, intention: d, loadId: e })
                : e2({
                      totalResults: em.length + ef.length,
                      numEmojiLocked: ef.length,
                      location: el,
                      searchQuery: et,
                      intention: d,
                      loadId: e,
                  });
        }, [et, em.length, ef.length, el, d]),
        l.useEffect(() => {
            "" !== et && null != ep && (0 === ex ? e3(et) : e5(et, ex, en));
        }, [et, ep, ex, en]),
        l.useEffect(
            () => () => {
                (e1.cancel(), e2.cancel(), e3.cancel(), e5.cancel(), eZ(null));
            },
            [],
        ));
    let [eJ, eH] = l.useState(null),
        e$ = l.useCallback((e) => eH(e?.getScrollerNode() ?? null), []),
        eB = l.useRef(null);
    l.useLayoutEffect(() => {
        eB.current =
            null == eJ
                ? null
                : {
                      getScrollerNode: () => eJ,
                      getListDimensions: () => ({ height: eJ.clientHeight, totalHeight: eJ.scrollHeight }),
                      getSectionDescriptors: () => {
                          let e;
                          return (
                              (e = eJ.getBoundingClientRect().top - eJ.scrollTop),
                              Array.from(eJ.querySelectorAll(`[${Z.uQ}]`), (t) => ({
                                  offset: { top: t.getBoundingClientRect().top - e },
                              }))
                          );
                      },
                      scrollToSync: (e) => {
                          eJ.scrollTop = e;
                      },
                  };
    }, [eJ]);
    let eX = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        e4 = l.useMemo(() => new Set(eX), [eX]),
        e7 = l.useCallback((e) => {
            x.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: te,
            isHeaderCollapsed: tn,
            getSectionClassName: ti,
            getPreview: ta,
        } = (0, Z.Ay)({ listRef: eB, collapsedSections: e4, setCollapsedSections: e7 }),
        tc = e4.has(eD),
        tu = e4.has(eU),
        td = e4.has(eG),
        tm = l.useMemo(() => [b, ...eK.filter((e) => e !== b)], [b]),
        {
            items: tf,
            groups: th,
            gifGroupStart: tg,
        } = l.useMemo(() => {
            let e = [],
                t = [],
                n = 0;
            function i(n) {
                0 !== n.length && (t.push({ start: e.length, count: n.length }), e.push(...n));
            }
            for (let t of tm)
                switch (t) {
                    case "emoji":
                        if (tc) break;
                        (i(em.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                            i(ef.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 }))));
                        break;
                    case "sticker":
                        if (tu) break;
                        (i(eI.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                            i(eA.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 }))));
                        break;
                    case "gif":
                        if (((n = e.length), td)) break;
                        i(ew.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [tm, em, ef, eI, eA, ew, tc, tu, td]),
        tE = l.useMemo(() => {
            let e = new Map();
            return (tf.forEach((t, n) => e.set(e0(t), n)), e);
        }, [tf]);
    (l.useEffect(() => {
        eZ(null);
    }, [et]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = ez.getState();
            if (null == e) return;
            let i = tE.get(e0(e));
            null == i ? eZ(null) : i !== t && eZ(e, i, n);
        }, [tE]));
    let tp = l.useCallback(
            (e) => {
                let t = tf[e];
                null != t && eZ(t, e, !0);
            },
            [tf],
        ),
        [tI, tA] = l.useState(null),
        tx = (0, N.Mq)({
            pickerIntention: d,
            selectedChannel: c,
            fallbackGuildId: c?.guild_id,
            closePopout: B,
            onSelectEmoji: f,
            setUpsellConfigs: R ?? tA,
            emojiSelectAnalytics: (e, t) => {
                (0, j.Wf)({
                    emoji: e.emoji,
                    location: { ...el, object: ei.ZSU.EMOJI },
                    searchQuery: et,
                    isLocked: null != t,
                    intention: d,
                    messageId: q,
                });
            },
        }),
        ty = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void tx(
                        {
                            type: N.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: eR.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: eR.s.SEARCH_RESULTS,
                            subCategory: eR.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: W },
                    );
                if ("gif" === e.type) {
                    if (null == _) return;
                    let t = ew.indexOf(e.gif);
                    (A.g4({
                        type: ei.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: ew.length,
                        totalResults: ew.length,
                        query: eN,
                        gifId: e.gif.id,
                        location: V,
                    }),
                        _.onSelect(e.gif, { shiftKey: n }));
                    return;
                }
                if (null == h || null == c) return;
                let i = {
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
                    descriptor: i,
                    currentUser: eh,
                    channel: c,
                    onSelect: () => {
                        ((0, T.nQ)(i, et, ex), h.onSelect(e.sticker, P.D6.STICKER_PICKER));
                    },
                });
            },
            [tx, W, h, _, ew, eN, eh, c, et, ex, V],
        ),
        t_ = l.useCallback(
            (e, t) => {
                let n = tf[e];
                null != n && ty(n, { shiftKey: t.shiftKey });
            },
            [tf, ty],
        ),
        tj = l.useMemo(() => {
            switch (b) {
                case "emoji": {
                    let e = em[0] ?? ef[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === em.length };
                }
                case "sticker": {
                    let e = eI[0] ?? eA[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === eI.length };
                }
                case "gif":
                    return;
            }
        }, [b, em, ef, eI, eA]),
        tN = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tf.length - 1, e)),
                    n = tf[t];
                null != n && (eZ(n, t), to(Q.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [tf],
        ),
        tC = l.useCallback(
            (e, t) => {
                let n = th.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = th[n];
                if (null == i) return;
                let l = tr(to(Q.current, e) ?? document.body),
                    s = e - i.start,
                    r = Math.floor(s / l),
                    o = Math.floor((i.count - 1) / l);
                if (1 === t && r < o) return void tN(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tN(i.start + s - l);
                let a = th[n + t];
                if (null == a) return;
                let c = tr(to(Q.current, a.start) ?? document.body),
                    u = Math.floor((a.count - 1) / c) * c;
                tN(a.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), a.count - 1));
            },
            [th, tN],
        ),
        tS = l.useCallback(
            (e) => {
                let t = ez.getState().focusedIndex;
                switch (e.key) {
                    case eO.dh.ARROW_RIGHT:
                        (e.preventDefault(), tN(null == t ? 0 : t + 1));
                        break;
                    case eO.dh.ARROW_LEFT:
                        (e.preventDefault(), tN(null == t ? 0 : t - 1));
                        break;
                    case eO.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tN(0) : tC(t, 1));
                        break;
                    case eO.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tN(0) : tC(t, -1));
                        break;
                    case eO.dh.ENTER: {
                        let n = null == t ? tj : tf[t];
                        if (null == n) return;
                        (e.preventDefault(), ty(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tf, tN, tC, ty, tj],
        );
    l.useImperativeHandle(Y, () => ({ handleKeyDown: tS }), [tS]);
    let tv = em.length > 0 || ef.length > 0,
        tb = ex > 0,
        tR = e_ && (eL || ew.length > 0),
        tO = eE && !eg,
        tT = tv || tb || tR,
        tk = "" === et && "" !== ee,
        tL = "" !== et && !tT && !tO;
    function tP(e) {
        return (0, i.jsx)(z.A, { emojis: [...em, ...ef].slice(0, 3), totalCount: em.length + ef.length, className: e });
    }
    function tw(e) {
        return (0, i.jsx)(H.A, {
            items: [...eI, ...eA]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: ex,
            framed: !0,
            className: e,
        });
    }
    function tM(e) {
        return ew.length > 0 ? (0, i.jsx)(X.JB, { items: ew, className: e }) : void 0;
    }
    ((a =
        "" ===
        (o = [
            tv && !tc && em.length > 0 && "emoji",
            tv && !tc && ef.length > 0 && "emoji-locked",
            tb && !tu && eI.length > 0 && "stickers",
            tb && !tu && eA.length > 0 && "stickers-locked",
            tR && !td && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(eV)
            .join(" "))
            ? null
            : o),
        l.useLayoutEffect(() => (ez.setState({ listboxIds: a }), () => ez.setState({ listboxIds: null })), [a]));
    let tD = tP(),
        tU = tw(),
        tG = tM(),
        tF = ta(eD),
        tK = ta(eU),
        tJ = ta(eG),
        tV = {
            emoji: {
                icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default["T/w5HF"]),
                preview: tD,
            },
            sticker: {
                icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.u3qPjv),
                preview: tU,
            },
            gif: {
                icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }),
                label: ek.intl.string(eT.default.uSmpaV),
                preview: tG,
            },
        },
        tH = l.useMemo(() => tm.filter((e) => ("emoji" === e ? tv : "sticker" === e ? tb : tR)), [tm, tv, tb, tR]),
        t$ = (function (e, t) {
            let [n, i] = l.useState({ scroller: null, sectionIds: [], ids: [] });
            return (l.useEffect(() => {
                if (null == e) return;
                let n = () => {
                    let n,
                        l =
                            ((n = e.scrollTop + e.clientHeight - eo),
                            t.filter((i, l) => {
                                if (0 === l) return !1;
                                let s = ea(e, i);
                                if (null == s) return !1;
                                let r = n - (t.length - 1 - l) * er;
                                return s.offsetTop + er > r;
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
                    let t = ea(e, n);
                    null != t && l.observe(t);
                }
                return () => {
                    (e.removeEventListener("scroll", n), l.disconnect());
                };
            }, [e, t]),
            n.scroller !== e)
                ? ec
                : n.sectionIds === t
                  ? n.ids
                  : n.ids.filter((e) => t.includes(e));
        })(tT ? eJ : null, tH);
    function tB(e, t) {
        return te(e, tH.indexOf(t));
    }
    ((t = tT ? eJ : null),
        (n = eP.eK),
        l.useEffect(() => {
            if (null == t) return;
            let e = `.${CSS.escape(ev.ln)}`,
                i = `.${CSS.escape(eb.yW)}`;
            function l() {
                if (null != t)
                    for (let l of t.querySelectorAll(e)) {
                        let e = l.parentElement?.querySelector(i),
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
    let tW = {
        emoji: tv
            ? (0, i.jsxs)("section", {
                  role: "group",
                  [es]: "emoji",
                  [Z.uQ]: tH.indexOf("emoji"),
                  className: r()(eP.uW, ev.uW, ti(eD)),
                  "aria-label": tV.emoji.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(eP.wx, ev.ln),
                          icon: tV.emoji.icon,
                          isCollapsed: tn(eD),
                          onClick: () => tB(eD, "emoji"),
                          collapsedPreview: tP(tF.className),
                          isPreviewShown: tF.isVisible,
                          children: tV.emoji.label,
                      }),
                      !tc && em.length > 0
                          ? (0, i.jsx)("div", {
                                id: eV("emoji"),
                                role: "listbox",
                                "aria-label": ek.intl.string(eT.default["T/w5HF"]),
                                className: eP.fP,
                                children: em.map((e) =>
                                    (0, i.jsx)(
                                        e6,
                                        {
                                            emoji: e,
                                            index: tE.get(`emoji:${eQ(e)}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: tp,
                                            onSelect: t_,
                                        },
                                        eQ(e),
                                    ),
                                ),
                            })
                          : null,
                      !tc && ef.length > 0
                          ? (0, i.jsx)(ts, {
                                label: ek.intl.string(eT.default.flJBig),
                                children: (0, i.jsx)("div", {
                                    id: eV("emoji-locked"),
                                    role: "listbox",
                                    "aria-label": ek.intl.string(eT.default.flJBig),
                                    className: eP.fP,
                                    children: ef.map((e) =>
                                        (0, i.jsx)(
                                            e6,
                                            {
                                                emoji: e,
                                                index: tE.get(`emoji:${eQ(e)}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: tp,
                                                onSelect: t_,
                                            },
                                            eQ(e),
                                        ),
                                    ),
                                }),
                            })
                          : null,
                  ],
              })
            : null,
        sticker: tb
            ? (0, i.jsxs)("section", {
                  role: "group",
                  [es]: "sticker",
                  [Z.uQ]: tH.indexOf("sticker"),
                  className: r()(eP.uW, ev.uW, ti(eU)),
                  "aria-label": tV.sticker.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(eP.wx, ev.ln),
                          icon: tV.sticker.icon,
                          isCollapsed: tn(eU),
                          onClick: () => tB(eU, "sticker"),
                          collapsedPreview: tw(tK.className),
                          isPreviewShown: tK.isVisible,
                          children: tV.sticker.label,
                      }),
                      !tu && eI.length > 0
                          ? (0, i.jsx)("div", {
                                id: eV("stickers"),
                                role: "listbox",
                                "aria-label": ek.intl.string(eT.default.u3qPjv),
                                className: eP.sd,
                                children: eI.map((e) =>
                                    (0, i.jsx)(
                                        e9,
                                        {
                                            sticker: e,
                                            index: tE.get(`sticker:${e.id}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: tp,
                                            onSelect: t_,
                                        },
                                        e.id,
                                    ),
                                ),
                            })
                          : null,
                      !tu && eA.length > 0
                          ? (0, i.jsx)(ts, {
                                label: ek.intl.string(eT.default.ewW6pM),
                                children: (0, i.jsx)("div", {
                                    id: eV("stickers-locked"),
                                    role: "listbox",
                                    "aria-label": ek.intl.string(eT.default.ewW6pM),
                                    className: eP.sd,
                                    children: eA.map((e) =>
                                        (0, i.jsx)(
                                            e9,
                                            {
                                                sticker: e,
                                                index: tE.get(`sticker:${e.id}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: tp,
                                                onSelect: t_,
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
        gif: tR
            ? (0, i.jsxs)("section", {
                  role: "group",
                  [es]: "gif",
                  [Z.uQ]: tH.indexOf("gif"),
                  className: r()(eP.uW, ev.uW, ti(eG)),
                  "aria-label": tV.gif.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(eP.wx, ev.ln),
                          icon: tV.gif.icon,
                          isCollapsed: tn(eG),
                          onClick: () => tB(eG, "gif"),
                          collapsedPreview: tM(tJ.className),
                          isPreviewShown: tJ.isVisible,
                          children: tV.gif.label,
                      }),
                      td
                          ? null
                          : (0, i.jsx)(tt, {
                                gifs: ew,
                                isPending: eM,
                                firstIndex: tg,
                                scrollerNode: eJ,
                                onInspect: tp,
                                onSelect: t_,
                            }),
                  ],
              })
            : null,
    };
    return (0, i.jsxs)("div", {
        ref: Q,
        id: eF,
        role: "group",
        tabIndex: -1,
        "aria-label": ek.intl.string(eT.default.bGjkAy),
        className: eP.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (s = t$.length) ? 0 : s * er + eo}px` },
        onMouseLeave: eq,
        onMouseMove: eY,
        children: [
            tL ? (0, i.jsx)(y.A, { className: eP.wV, message: ek.intl.string(eT.default.prSmEH) }) : null,
            tk
                ? (0, i.jsx)(I.Ch, {
                      className: eP.XG,
                      children: (0, i.jsx)("div", {
                          className: eP.Qs,
                          "aria-busy": !0,
                          children: tm
                              .filter((e) => ("sticker" === e ? eE : "gif" !== e || e_))
                              .map((e) => (0, i.jsx)(tl, { type: e }, e)),
                      }),
                  })
                : null,
            tT && !tk
                ? (0, i.jsx)(I.Ch, {
                      className: eP.XG,
                      ref: e$,
                      children: (0, i.jsx)("div", {
                          className: eP.Qs,
                          children: tm.map((e) => (0, i.jsx)(l.Fragment, { children: tW[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(eu, { scroller: eJ, stuckIds: t$, footers: tV, numSections: tH.length }),
            (0, i.jsx)(e8, { indexOf: tE, channel: c, pickerIntention: d }),
            ey ? (0, i.jsx)(G.A, { onUpsellClicked: B }) : null,
            null == R && tI?.type === N.a2.PREMIUM
                ? (0, i.jsx)(C.default, {
                      onUpsellClicked: B,
                      emojiDescriptor: tI.emojiDescriptor,
                      pickerIntention: d,
                      analyticsLocation: el,
                      onClose: () => tA(null),
                      channel: c,
                  })
                : null,
        ],
    });
}
