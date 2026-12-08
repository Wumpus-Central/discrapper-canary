(n.d(t, { Ay: () => tr, vm: () => eW }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(649852),
    o = n.n(a),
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
    y = n(817281),
    x = n(537652),
    j = n(770178),
    N = n(822123),
    C = n(484333),
    S = n(148361),
    _ = n(850992),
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
    Q = n(775602),
    ee = n(240248),
    et = n(656334);
let en = "data-expression-search-section",
    ei = (0, ee.xI)(q.A.space.PX_40),
    el = (0, ee.xI)(q.A.space.PX_12);
function es(e, t) {
    return e.querySelector(`[${en}="${t}"]`);
}
let er = [];
function ea(e) {
    let { scroller: t, stuckIds: n, footers: l, className: s } = e,
        a = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion, []);
    return null == t || 0 === n.length
        ? null
        : (0, i.jsx)("div", {
              className: r()(et.t$, s),
              children: n.map((e) => {
                  let n = l[e];
                  return (0, i.jsx)(
                      $.A,
                      {
                          className: et.qr,
                          icon: n.icon,
                          onClick: () => {
                              let n;
                              null != (n = es(t, e)) &&
                                  (n.querySelector('[role="button"]')?.focus({ preventScroll: !0 }),
                                  t.scrollTo({ top: n.offsetTop, behavior: a ? "auto" : "smooth" }));
                          },
                          accessory: (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(Y.ArrowSmallDownIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      width: 16,
                                      height: 16,
                                      className: et.UE,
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
var eo = n(770335),
    ec = n(956396),
    eu = n(413599),
    ed = n(253932),
    em = n(71393),
    ef = n(531685),
    eh = n(400041),
    eg = n(974504),
    eE = n(148960),
    ep = n(888600),
    eI = n(745421),
    eA = n(753670),
    ey = n(377912);
let ex = new Set();
function ej(e) {
    let { item: t, channel: n, pickerIntention: l, className: s } = e,
        { item: r, isClosing: a } = (0, ey.A)(t?.type === "gif" ? null : t),
        o = r?.type === "emoji" ? r.emoji : null,
        c = r?.type === "sticker" ? r.sticker : null,
        u = (0, m.bG)([em.A], () => (o?.type === eo.i.GUILD ? em.A.getGuild(o.guildId) : null)),
        d = (0, m.bG)([ec.A], () => (o?.type === eo.i.PACK ? ec.A.getPack(o.packId) : null)),
        f = (0, m.bG)([ef.A], () => ef.A.isFocused()),
        h = (0, m.bG)([Q.Ay], () => Q.Ay.useReducedMotion),
        g = ed.Sf.useSetting(),
        E = (0, ep.A)(o),
        p = (0, eA.A)(c);
    if (null == r) return null;
    if ("emoji" === r.type)
        return (0, i.jsx)(eg.A, {
            isClosing: a,
            className: s,
            graphicPrimary: (0, eE.fZ)(r.emoji, {
                allowAnimatedEmoji: g,
                sectionsExpandedFromThreeRows: ex,
                theme: eu.A.theme,
            }),
            graphicSecondary: null != u ? (0, i.jsx)(eh.A, { guild: u, size: 32, shouldAnimate: !h && f }) : null,
            titlePrimary: (0, V.N)(r.emoji),
            titleSecondary: (0, eE.zU)({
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
    let { graphic: I, title: A } = (0, eI.s)(r.sticker);
    return (0, i.jsx)(eg.A, {
        isClosing: a,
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
    eC = n(524177),
    eS = n(703305),
    e_ = n(652215),
    ev = n(732139),
    eb = n(650583),
    eR = n(522174),
    eO = n(792996),
    eT = n(510366),
    ek = n(581184);
let eL = "data-search-index",
    eP = "data-search-columns",
    ew = "search-emoji",
    eM = "search-stickers",
    eD = "search-gifs",
    eU = "expression-search-results",
    eG = ["emoji", "sticker", "gif"];
function eF(e) {
    return `${eU}-${e}`;
}
function eK(e) {
    return `${eU}-${e}`;
}
function eJ(e) {
    let { top: t, inlineStart: n, width: i, height: l } = e;
    return { top: t, insetInlineStart: n, width: i, height: l };
}
function eV(e, t) {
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
let eH = X.WZ.slice(0, 6).map((e, t) => ({ key: `${eD}:skeleton:${t}`, width: 100, height: e })),
    e$ = "";
v.RQ.subscribe((e) => {
    "" === e.searchQuery && (e$ = "");
});
let eB = (0, c.v)(() => ({ item: null, focusedIndex: null, isFromPointer: !1, listboxIds: null }));
function eW() {
    let e = eB((e) => e.focusedIndex),
        t = eB((e) => e.listboxIds);
    return l.useMemo(() => ({ controlsId: t, id: null == e ? null : eF(e) }), [e, t]);
}
function ez(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    eB.setState({ item: e, focusedIndex: t, isFromPointer: n });
}
function eX() {
    eB.getState().isFromPointer && ez(null);
}
function eZ(e) {
    ((0, u.vq)(e.target, Element) &&
        (null != e.target.closest('[role="listbox"]') || null != e.target.closest(`[${W.se}]`))) ||
        eX();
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
            return `gif:${(0, X.se)(e.gif)}`;
    }
}
let eQ = o()(N.bo, 200),
    e0 = o()(N.Wi, 200),
    e1 = o()(T.Qz, 200),
    e2 = o()(T.HA, 200);
function e3(e) {
    e.currentTarget.removeAttribute(b.J);
}
function e5(e) {
    let { indexOf: t, channel: n, pickerIntention: l } = e,
        s = eB((e) => e.item);
    return (0, i.jsx)(ej, {
        className: ek.qV,
        item: null != s && t.has(eY(s)) ? s : null,
        channel: n,
        pickerIntention: l,
    });
}
let e4 = l.memo(function (e) {
        let { emoji: t, index: n, isLocked: l, onInspect: s, onSelect: a } = e,
            o = eB((e) => e.focusedIndex === n),
            c = (0, V.N)(t),
            u = (0, z.I)("defaultDiversityChild" in t ? (t.defaultDiversityChild ?? t) : t);
        return null == u
            ? null
            : (0, i.jsx)(f.D, {
                  [eL]: n,
                  id: eF(n),
                  role: "option",
                  "aria-selected": o,
                  className: r()(ek._X, eT._, { [ek.VB]: o }),
                  tabIndex: -1,
                  "aria-label": l ? `${c}, ${eO.intl.string(eR.default.q1D42l)}` : c,
                  onMouseEnter: () => s(n),
                  onClick: (e) => a(n, e),
                  children: (0, i.jsx)(
                      "img",
                      {
                          className: ek.mp,
                          src: u,
                          alt: "",
                          draggable: !1,
                          loading: "lazy",
                          onLoad: e3,
                          onError: e3,
                          [b.J]: !0,
                      },
                      u,
                  ),
              });
    }),
    e8 = l.memo(function (e) {
        let { sticker: t, index: n, isLocked: l, onInspect: s, onSelect: a } = e,
            o = eB((e) => e.focusedIndex === n),
            c = (0, M.h)(t);
        return (0, i.jsx)(f.D, {
            [eL]: n,
            id: eF(n),
            role: "option",
            "aria-selected": o,
            className: r()(ek.fo, eT._, { [ek.VB]: o }),
            tabIndex: -1,
            "aria-label": l ? `${c}, ${eO.intl.string(eR.default.q1D42l)}` : c,
            onMouseEnter: () => s(n),
            onClick: (e) => a(n, e),
            children: (0, i.jsx)(M.A, { sticker: t, size: 96, isInteracting: o, disableAnimation: !o }),
        });
    }),
    e6 = l.memo(function (e) {
        let {
                gif: t,
                index: n,
                gifIndex: s,
                position: r,
                imagePool: a,
                videoPool: o,
                viewportObserverOptions: c,
                onInspect: u,
                onSelect: m,
            } = e,
            f = eB((e) => e.focusedIndex === n),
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
            [eL]: n,
            className: ek.$7,
            style: eJ(r),
            onMouseEnter: () => u(n),
            children:
                g || f
                    ? (0, i.jsx)(R.uG, {
                          id: eF(n),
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
                          imagePool: a,
                          videoPool: o,
                          "aria-label": (0, R.$A)(t.src, s),
                      })
                    : null,
        });
    });
function e9(e) {
    let [t, n] = l.useState(0),
        i = l.useCallback((e) => n(e.contentRect.width), []);
    return ((0, j.g)(e, i, [], { fireOnMount: !0 }), t);
}
function e7(e) {
    let { gifs: t, isPending: n, firstIndex: s, scrollerNode: r, onInspect: a, onSelect: o } = e,
        c = l.useRef(null),
        u = e9(c),
        { imagePool: d, videoPool: m } = (0, R.d5)(),
        f = l.useMemo(() => ({ root: r, rootMargin: "100% 0px" }), [r]),
        h = l.useMemo(() => (u > 0 ? eV(n ? eH : t, u) : null), [t, n, u]);
    return (0, i.jsx)("div", {
        ref: c,
        id: eK("gifs"),
        role: "listbox",
        "aria-label": eO.intl.string(eR.default.uSmpaV),
        className: ek.p8,
        style: { height: h?.height ?? 0 },
        [eP]: 2,
        children:
            null == h
                ? null
                : n
                  ? h.positions.map((e, t) =>
                        (0, i.jsx)(X.ow, { style: { position: "absolute", ...eJ(e) } }, eH[t].key),
                    )
                  : t.map((e, t) =>
                        (0, i.jsx)(
                            e6,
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
                            (0, X.se)(e),
                        ),
                    ),
    });
}
let te = { emoji: ek.Wj, sticker: ek.Tk, gif: ek.I_ };
function tt(e, t, n, i) {
    let l = Math.max(1, Math.floor((e + n) / (t + n)));
    return l * i + Math.ceil(0.6 * l);
}
function tn(e) {
    let { type: t } = e,
        n = l.useRef(null),
        s = e9(n),
        a = null;
    if (s > 0)
        switch (t) {
            case "emoji":
                a = Array.from({ length: tt(s, 48, 2, 2) }, (e, t) => (0, i.jsx)("div", { className: ek.gj }, t));
                break;
            case "sticker":
                a = Array.from({ length: tt(s, 96, 4, 1) }, (e, t) => (0, i.jsx)("div", { className: ek.d8 }, t));
                break;
            case "gif":
                a = eV(eH, s).positions.map((e, t) =>
                    (0, i.jsx)(X.ow, { style: { position: "absolute", ...eJ(e) } }, eH[t].key),
                );
        }
    return (0, i.jsxs)("div", {
        className: ek.uW,
        children: [
            (0, i.jsxs)("div", {
                className: r()(ek.wx, ek.b6),
                children: [
                    (0, i.jsx)("div", { className: r()(ek.D2, ek.VR) }),
                    (0, i.jsx)("div", { className: r()(ek.D2, te[t]) }),
                ],
            }),
            (0, i.jsx)("div", {
                ref: n,
                className: "emoji" === t ? ek.fP : "sticker" === t ? ek.sd : ek.p8,
                style: "gif" === t && s > 0 ? { height: eV(eH, s).height } : void 0,
                children: a,
            }),
        ],
    });
}
function ti(e) {
    let { label: t, children: n } = e;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)("div", { className: ek.R_, children: (0, i.jsx)(B.p, {}) }),
            (0, i.jsxs)("div", {
                className: r()(ek.R_, eS.ES, eS.yW, eS.Mk),
                children: [
                    (0, i.jsxs)("div", {
                        className: ek.Dq,
                        children: [
                            (0, i.jsx)($.A, {
                                className: r()(ek.wx, ek.a3),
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
function tl(e) {
    let t = e.closest(`[${eP}]`)?.getAttribute(eP);
    if (null != t) return Number(t);
    let n = e.parentElement;
    return null == n ? 1 : getComputedStyle(n).gridTemplateColumns.split(" ").length;
}
function ts(e, t) {
    return e?.querySelector(`[${eL}="${t}"]`) ?? null;
}
function tr(e) {
    var t, n, s;
    let a,
        o,
        {
            channel: c,
            pickerIntention: d,
            config: { onSelectEmoji: f, stickers: h, gifs: j },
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
                [n, i] = l.useState(() => e$),
                s = l.useCallback((e) => {
                    ((e$ = e), i(e));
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
                        i !== e$ && (s(i), t.preventDefault(), t.stopPropagation());
                    }
                    return (
                        document.addEventListener("keydown", t, !0),
                        () => document.removeEventListener("keydown", t, !0)
                    );
                }, [e, s]),
                "" === t ? "" : n
            );
        })(Q),
        eo = (0, v.RQ)((e) => e.isSearchSuggestion),
        ec = l.useMemo(() => ({ ...V, section: e_.JJy.EMOJI_PICKER_POPOUT }), [V]),
        eu = (0, N.sL)(et, c, d),
        ed = l.useMemo(() => eu?.unlocked ?? [], [eu]),
        em = l.useMemo(() => eu?.locked ?? [], [eu]);
    (0, k.XQ)();
    let ef = (0, m.bG)([K.default], () => K.default.getCurrentUser()),
        eh = (0, m.bG)([L.A], () => L.A.hasLoadedStickerPacks),
        eg = null != h,
        eE = l.useMemo(() => (eg && eh ? (0, U.y)(et, ef, c) : null), [eg, eh, et, ef, c]),
        ep = l.useMemo(() => eE?.sendable ?? [], [eE]),
        eI = l.useMemo(() => eE?.sendableWithPremium ?? [], [eE]),
        eA = ep.length + eI.length,
        ey = (0, O.P)((e) => e.showPremiumUpsell),
        ex = null != j,
        ej = (0, m.bG)([J.A], () => J.A.getQuery());
    (l.useEffect(() => {
        ex && "" !== et && ej !== et && A.$P(et, e_.dD.SEARCH, !1, void 0, V);
    }, [ex, et, ej, V]),
        l.useEffect(() => {
            ex && (0, eN.X)({ trackOpened: !1 });
        }, [ex]));
    let eT = (0, m.bG)([J.A], () => J.A.getResultQuery()),
        eL = (0, m.bG)([J.A], () => J.A.getResultItems()),
        eP = ex && eT !== et,
        eF = l.useMemo(() => (ex ? eL : []), [ex, eL]),
        eJ = eP && 0 === eF.length;
    (l.useEffect(() => {
        null == _.Om.getAnalyticsId() && (0, N.V$)({ intention: d, location: ec });
    }, [d, ec]),
        l.useEffect(() => {
            if ("" === et) return;
            let e = _.Om.getAnalyticsId();
            ed.length + em.length === 0
                ? eQ({ location: ec, searchQuery: et, intention: d, loadId: e })
                : e0({
                      totalResults: ed.length + em.length,
                      numEmojiLocked: em.length,
                      location: ec,
                      searchQuery: et,
                      intention: d,
                      loadId: e,
                  });
        }, [et, ed.length, em.length, ec, d]),
        l.useEffect(() => {
            "" !== et && null != eE && (0 === eA ? e1(et) : e2(et, eA, eo));
        }, [et, eE, eA, eo]),
        l.useEffect(
            () => () => {
                (eQ.cancel(), e0.cancel(), e1.cancel(), e2.cancel(), ez(null));
            },
            [],
        ));
    let [eV, eH] = l.useState(null),
        eW = l.useCallback((e) => eH(e?.getScrollerNode() ?? null), []),
        e3 = l.useRef(null);
    l.useLayoutEffect(() => {
        e3.current =
            null == eV
                ? null
                : {
                      getScrollerNode: () => eV,
                      getListDimensions: () => ({ height: eV.clientHeight, totalHeight: eV.scrollHeight }),
                      getSectionDescriptors: () => {
                          let e;
                          return (
                              (e = eV.getBoundingClientRect().top - eV.scrollTop),
                              Array.from(eV.querySelectorAll(`[${Z.uQ}]`), (t) => ({
                                  offset: { top: t.getBoundingClientRect().top - e },
                              }))
                          );
                      },
                      scrollToSync: (e) => {
                          eV.scrollTop = e;
                      },
                  };
    }, [eV]);
    let e6 = (0, m.bG)([F.Ay], () => F.Ay.expressionSearchCollapsedSections),
        e9 = l.useMemo(() => new Set(e6), [e6]),
        te = l.useCallback((e) => {
            y.Ay.updatedUnsyncedSettings({ expressionSearchCollapsedSections: [...e] });
        }, []),
        {
            toggleSection: tt,
            isHeaderCollapsed: tr,
            getSectionClassName: ta,
            getPreview: to,
        } = (0, Z.Ay)({ listRef: e3, collapsedSections: e9, setCollapsedSections: te }),
        tc = e9.has(ew),
        tu = e9.has(eM),
        td = e9.has(eD),
        tm = l.useMemo(() => [b, ...eG.filter((e) => e !== b)], [b]),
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
                        (i(ed.map((e) => ({ type: "emoji", emoji: e, isLocked: !1 }))),
                            i(em.map((e) => ({ type: "emoji", emoji: e, isLocked: !0 }))));
                        break;
                    case "sticker":
                        if (tu) break;
                        (i(ep.map((e) => ({ type: "sticker", sticker: e, isLocked: !1 }))),
                            i(eI.map((e) => ({ type: "sticker", sticker: e, isLocked: !0 }))));
                        break;
                    case "gif":
                        if (((n = e.length), td)) break;
                        i(eF.map((e) => ({ type: "gif", gif: e })));
                }
            return { items: e, groups: t, gifGroupStart: n };
        }, [tm, ed, em, ep, eI, eF, tc, tu, td]),
        tE = l.useMemo(() => {
            let e = new Map();
            return (tf.forEach((t, n) => e.set(eY(t), n)), e);
        }, [tf]);
    (l.useEffect(() => {
        ez(null);
    }, [et]),
        l.useEffect(() => {
            let { item: e, focusedIndex: t, isFromPointer: n } = eB.getState();
            if (null == e) return;
            let i = tE.get(eY(e));
            null == i ? ez(null) : i !== t && ez(e, i, n);
        }, [tE]));
    let tp = l.useCallback(
            (e) => {
                let t = tf[e];
                null != t && ez(t, e, !0);
            },
            [tf],
        ),
        [tI, tA] = l.useState(null),
        ty = (0, C.Mq)({
            pickerIntention: d,
            selectedChannel: c,
            fallbackGuildId: c?.guild_id,
            closePopout: B,
            onSelectEmoji: f,
            setUpsellConfigs: R ?? tA,
            emojiSelectAnalytics: (e, t) => {
                (0, N.Wf)({
                    emoji: e.emoji,
                    location: { ...ec, object: e_.ZSU.EMOJI },
                    searchQuery: et,
                    isLocked: null != t,
                    intention: d,
                    messageId: q,
                });
            },
        }),
        tx = l.useCallback(
            (e, t) => {
                let { shiftKey: n } = t;
                if ("emoji" === e.type)
                    return void ty(
                        {
                            type: C.bm.EMOJI,
                            emoji: e.emoji,
                            isDisabled: e.isLocked,
                            size: ev.as.MEDIUM,
                            rowIndex: 0,
                            columnIndex: 0,
                            visibleRowIndex: 0,
                            category: ev.s.SEARCH_RESULTS,
                            subCategory: ev.tm.NONE,
                        },
                        { isFinalSelection: !n, toggleFavorite: !1, isBurst: W },
                    );
                if ("gif" === e.type) {
                    if (null == j) return;
                    let t = eF.indexOf(e.gif);
                    (A.g4({
                        type: e_.dD.SEARCH,
                        index: t,
                        offset: 0,
                        limit: null,
                        results: eF.length,
                        totalResults: eF.length,
                        query: eT,
                        gifId: e.gif.id,
                        location: V,
                    }),
                        j.onSelect(e.gif, { shiftKey: n }));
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
                    currentUser: ef,
                    channel: c,
                    onSelect: () => {
                        ((0, T.nQ)(i, et, eA), h.onSelect(e.sticker, P.D6.STICKER_PICKER));
                    },
                });
            },
            [ty, W, h, j, eF, eT, ef, c, et, eA, V],
        ),
        tj = l.useCallback(
            (e, t) => {
                let n = tf[e];
                null != n && tx(n, { shiftKey: t.shiftKey });
            },
            [tf, tx],
        ),
        tN = l.useMemo(() => {
            switch (b) {
                case "emoji": {
                    let e = ed[0] ?? em[0];
                    return null == e ? void 0 : { type: "emoji", emoji: e, isLocked: 0 === ed.length };
                }
                case "sticker": {
                    let e = ep[0] ?? eI[0];
                    return null == e ? void 0 : { type: "sticker", sticker: e, isLocked: 0 === ep.length };
                }
                case "gif":
                    return;
            }
        }, [b, ed, em, ep, eI]),
        tC = l.useCallback(
            (e) => {
                let t = Math.max(0, Math.min(tf.length - 1, e)),
                    n = tf[t];
                null != n && (ez(n, t), ts(Q.current, t)?.scrollIntoView({ block: "nearest" }));
            },
            [tf],
        ),
        tS = l.useCallback(
            (e, t) => {
                let n = th.findIndex((t) => e >= t.start && e < t.start + t.count),
                    i = th[n];
                if (null == i) return;
                let l = tl(ts(Q.current, e) ?? document.body),
                    s = e - i.start,
                    r = Math.floor(s / l),
                    a = Math.floor((i.count - 1) / l);
                if (1 === t && r < a) return void tC(i.start + Math.min(s + l, i.count - 1));
                if (-1 === t && r > 0) return void tC(i.start + s - l);
                let o = th[n + t];
                if (null == o) return;
                let c = tl(ts(Q.current, o.start) ?? document.body),
                    u = Math.floor((o.count - 1) / c) * c;
                tC(o.start + Math.min((1 === t ? 0 : u) + Math.min(s % l, c - 1), o.count - 1));
            },
            [th, tC],
        ),
        t_ = l.useCallback(
            (e) => {
                let t = eB.getState().focusedIndex;
                switch (e.key) {
                    case eb.dh.ARROW_RIGHT:
                        (e.preventDefault(), tC(null == t ? 0 : t + 1));
                        break;
                    case eb.dh.ARROW_LEFT:
                        (e.preventDefault(), tC(null == t ? 0 : t - 1));
                        break;
                    case eb.dh.ARROW_DOWN:
                        (e.preventDefault(), null == t ? tC(0) : tS(t, 1));
                        break;
                    case eb.dh.ARROW_UP:
                        (e.preventDefault(), null == t ? tC(0) : tS(t, -1));
                        break;
                    case eb.dh.ENTER: {
                        let n = null == t ? tN : tf[t];
                        if (null == n) return;
                        (e.preventDefault(), tx(n, { shiftKey: e.shiftKey }));
                    }
                }
            },
            [tf, tC, tS, tx, tN],
        );
    l.useImperativeHandle(Y, () => ({ handleKeyDown: t_ }), [t_]);
    let tv = ed.length > 0 || em.length > 0,
        tb = eA > 0,
        tR = ex && (eP || eF.length > 0),
        tO = eg && !eh,
        tT = tv || tb || tR,
        tk = "" === et && "" !== ee,
        tL = "" !== et && !tT && !tO;
    function tP(e) {
        return (0, i.jsx)(z.A, { emojis: [...ed, ...em].slice(0, 3), totalCount: ed.length + em.length, className: e });
    }
    function tw(e) {
        return (0, i.jsx)(H.A, {
            items: [...ep, ...eI]
                .slice(0, 3)
                .map((e) => (0, i.jsx)(M.A, { disableAnimation: !0, size: 20, sticker: e }, e.id)),
            totalCount: eA,
            framed: !0,
            className: e,
        });
    }
    function tM(e) {
        return eF.length > 0 ? (0, i.jsx)(X.JB, { items: eF, className: e }) : void 0;
    }
    ((o =
        "" ===
        (a = [
            tv && !tc && ed.length > 0 && "emoji",
            tv && !tc && em.length > 0 && "emoji-locked",
            tb && !tu && ep.length > 0 && "stickers",
            tb && !tu && eI.length > 0 && "stickers-locked",
            tR && !td && "gifs",
        ]
            .filter((e) => !1 !== e)
            .map(eK)
            .join(" "))
            ? null
            : a),
        l.useLayoutEffect(() => (eB.setState({ listboxIds: o }), () => eB.setState({ listboxIds: null })), [o]));
    let tD = tP(),
        tU = tw(),
        tG = tM(),
        tF = to(ew),
        tK = to(eM),
        tJ = to(eD),
        tV = {
            emoji: {
                icon: (0, i.jsx)(g.ReactionIcon, { size: "xs", color: "currentColor" }),
                label: eO.intl.string(eR.default["T/w5HF"]),
                preview: tD,
            },
            sticker: {
                icon: (0, i.jsx)(E.StickerIcon, { size: "xs", color: "currentColor" }),
                label: eO.intl.string(eR.default.u3qPjv),
                preview: tU,
            },
            gif: {
                icon: (0, i.jsx)(p.GifIcon, { size: "xs", color: "currentColor" }),
                label: eO.intl.string(eR.default.uSmpaV),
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
                            ((n = e.scrollTop + e.clientHeight - el),
                            t.filter((i, l) => {
                                if (0 === l) return !1;
                                let s = es(e, i);
                                if (null == s) return !1;
                                let r = n - (t.length - 1 - l) * ei;
                                return s.offsetTop + ei > r;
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
                    let t = es(e, n);
                    null != t && l.observe(t);
                }
                return () => {
                    (e.removeEventListener("scroll", n), l.disconnect());
                };
            }, [e, t]),
            n.scroller !== e)
                ? er
                : n.sectionIds === t
                  ? n.ids
                  : n.ids.filter((e) => t.includes(e));
        })(tT ? eV : null, tH);
    function tB(e, t) {
        return tt(e, tH.indexOf(t));
    }
    ((t = tT ? eV : null),
        (n = ek.eK),
        l.useEffect(() => {
            if (null == t) return;
            let e = `.${CSS.escape(eC.ln)}`,
                i = `.${CSS.escape(eS.yW)}`;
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
                  [en]: "emoji",
                  [Z.uQ]: tH.indexOf("emoji"),
                  className: r()(ek.uW, eC.uW, ta(ew)),
                  "aria-label": tV.emoji.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(ek.wx, eC.ln),
                          icon: tV.emoji.icon,
                          isCollapsed: tr(ew),
                          onClick: () => tB(ew, "emoji"),
                          collapsedPreview: tP(tF.className),
                          isPreviewShown: tF.isVisible,
                          children: tV.emoji.label,
                      }),
                      !tc && ed.length > 0
                          ? (0, i.jsx)("div", {
                                id: eK("emoji"),
                                role: "listbox",
                                "aria-label": eO.intl.string(eR.default["T/w5HF"]),
                                className: ek.fP,
                                children: ed.map((e) =>
                                    (0, i.jsx)(
                                        e4,
                                        {
                                            emoji: e,
                                            index: tE.get(`emoji:${eq(e)}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: tp,
                                            onSelect: tj,
                                        },
                                        eq(e),
                                    ),
                                ),
                            })
                          : null,
                      !tc && em.length > 0
                          ? (0, i.jsx)(ti, {
                                label: eO.intl.string(eR.default.flJBig),
                                children: (0, i.jsx)("div", {
                                    id: eK("emoji-locked"),
                                    role: "listbox",
                                    "aria-label": eO.intl.string(eR.default.flJBig),
                                    className: ek.fP,
                                    children: em.map((e) =>
                                        (0, i.jsx)(
                                            e4,
                                            {
                                                emoji: e,
                                                index: tE.get(`emoji:${eq(e)}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: tp,
                                                onSelect: tj,
                                            },
                                            eq(e),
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
                  [en]: "sticker",
                  [Z.uQ]: tH.indexOf("sticker"),
                  className: r()(ek.uW, eC.uW, ta(eM)),
                  "aria-label": tV.sticker.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(ek.wx, eC.ln),
                          icon: tV.sticker.icon,
                          isCollapsed: tr(eM),
                          onClick: () => tB(eM, "sticker"),
                          collapsedPreview: tw(tK.className),
                          isPreviewShown: tK.isVisible,
                          children: tV.sticker.label,
                      }),
                      !tu && ep.length > 0
                          ? (0, i.jsx)("div", {
                                id: eK("stickers"),
                                role: "listbox",
                                "aria-label": eO.intl.string(eR.default.u3qPjv),
                                className: ek.sd,
                                children: ep.map((e) =>
                                    (0, i.jsx)(
                                        e8,
                                        {
                                            sticker: e,
                                            index: tE.get(`sticker:${e.id}`) ?? -1,
                                            isLocked: !1,
                                            onInspect: tp,
                                            onSelect: tj,
                                        },
                                        e.id,
                                    ),
                                ),
                            })
                          : null,
                      !tu && eI.length > 0
                          ? (0, i.jsx)(ti, {
                                label: eO.intl.string(eR.default.ewW6pM),
                                children: (0, i.jsx)("div", {
                                    id: eK("stickers-locked"),
                                    role: "listbox",
                                    "aria-label": eO.intl.string(eR.default.ewW6pM),
                                    className: ek.sd,
                                    children: eI.map((e) =>
                                        (0, i.jsx)(
                                            e8,
                                            {
                                                sticker: e,
                                                index: tE.get(`sticker:${e.id}`) ?? -1,
                                                isLocked: !0,
                                                onInspect: tp,
                                                onSelect: tj,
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
                  [en]: "gif",
                  [Z.uQ]: tH.indexOf("gif"),
                  className: r()(ek.uW, eC.uW, ta(eD)),
                  "aria-label": tV.gif.label,
                  children: [
                      (0, i.jsx)($.A, {
                          className: r()(ek.wx, eC.ln),
                          icon: tV.gif.icon,
                          isCollapsed: tr(eD),
                          onClick: () => tB(eD, "gif"),
                          collapsedPreview: tM(tJ.className),
                          isPreviewShown: tJ.isVisible,
                          children: tV.gif.label,
                      }),
                      td
                          ? null
                          : (0, i.jsx)(e7, {
                                gifs: eF,
                                isPending: eJ,
                                firstIndex: tg,
                                scrollerNode: eV,
                                onInspect: tp,
                                onSelect: tj,
                            }),
                  ],
              })
            : null,
    };
    return (0, i.jsxs)("div", {
        ref: Q,
        id: eU,
        role: "group",
        tabIndex: -1,
        "aria-label": eO.intl.string(eR.default.bGjkAy),
        className: ek.zr,
        style: { "--custom-expression-search-footer-stack": `${0 === (s = t$.length) ? 0 : s * ei + el}px` },
        onMouseLeave: eX,
        onMouseMove: eZ,
        children: [
            tL ? (0, i.jsx)(x.A, { className: ek.wV, message: eO.intl.string(eR.default.prSmEH) }) : null,
            tk
                ? (0, i.jsx)(I.Ch, {
                      className: ek.XG,
                      children: (0, i.jsx)("div", {
                          className: ek.Qs,
                          "aria-busy": !0,
                          children: tm
                              .filter((e) => ("sticker" === e ? eg : "gif" !== e || ex))
                              .map((e) => (0, i.jsx)(tn, { type: e }, e)),
                      }),
                  })
                : null,
            tT && !tk
                ? (0, i.jsx)(I.Ch, {
                      className: ek.XG,
                      ref: eW,
                      children: (0, i.jsx)("div", {
                          className: ek.Qs,
                          children: tm.map((e) => (0, i.jsx)(l.Fragment, { children: tW[e] }, e)),
                      }),
                  })
                : null,
            (0, i.jsx)(ea, { scroller: eV, stuckIds: t$, footers: tV }),
            (0, i.jsx)(e5, { indexOf: tE, channel: c, pickerIntention: d }),
            ey ? (0, i.jsx)(G.A, { onUpsellClicked: B }) : null,
            null == R && tI?.type === C.a2.PREMIUM
                ? (0, i.jsx)(S.default, {
                      onUpsellClicked: B,
                      emojiDescriptor: tI.emojiDescriptor,
                      pickerIntention: d,
                      analyticsLocation: ec,
                      onClose: () => tA(null),
                      channel: c,
                  })
                : null,
        ],
    });
}
