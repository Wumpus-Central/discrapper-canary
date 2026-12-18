let n;
(s.r(t), s.d(t, { default: () => lZ }), s(323874), s(14289), s(35956));
var l,
    r = s(477900),
    i = s(582128),
    a = s(503698),
    o = s.n(a),
    c = s(806163),
    u = s(613412),
    d = s(607399),
    m = s(323889),
    h = s(855986),
    E = s(554146),
    g = s(577473),
    x = s(825484),
    f = s(43990),
    _ = s(509434),
    v = s(331322),
    j = s(683438),
    S = s(944791),
    C = s(775602),
    p = s(793574),
    N = s(139286),
    O = s(197111),
    T = s(10088),
    b = s(969935),
    A = s(726249),
    H = s(607470),
    R = s(826673),
    I = s(840251),
    L = s(688151);
let Q = new I.E([], L.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var M = s(899647),
    y = s(979590),
    U = s(651266),
    F = s(783531),
    k = s(62234),
    D = s(210714),
    w = s(318346),
    P = s(435775),
    q = s(531685),
    B = s(676279),
    W = s(975571),
    V = s(240248),
    G = s(87549),
    z = s(945810);
let $ = (0, z.mj)({
    name: "2026-06-orbs-holdout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var K = s(860996),
    Y = s(194280),
    X = s(859799),
    J = s(557637);
s(321073);
var Z = s(252313),
    ee = s(834730),
    et = s(939249),
    es = s(289873),
    en = s(157695),
    el = s(438457),
    er = s(144779),
    ei = s(122760),
    ea = s(506988),
    eo = s(914313),
    ec = s(760914),
    eu = s(18437),
    ed = s(590202),
    em = s(574112),
    eh = s(415441),
    eE = s(227168),
    eg = s(139384),
    ex = s(821609),
    ef = s(534514),
    e_ = s(770178),
    ev = s(561844),
    ej = s(652215),
    eS = s(691388);
function eC(e, t) {
    let { row_index: s, ...n } = (0, ed.fF)(ea.uF.QUEST_HOME_HERO);
    (0, ev.Qg)({
        adContentId: e,
        adCreativeType: m.p.QUEST_HOME_HERO,
        event: t,
        properties: n,
        sourceQuestContent: ea.uF.QUEST_HOME_HERO,
    });
}
let ep = function (e) {
    let {
            adContentId: t,
            topContent: s,
            title: n,
            subtitle: l,
            buttons: a,
            background: c,
            className: u,
            overlay: d,
            ref: m,
        } = e,
        [h, E] = i.useState("display-lg"),
        g = i.useCallback((e) => {
            E(e.contentRect.width < 500 ? "display-md" : "display-lg");
        }, []),
        x = (0, e_.w)(g, [], { fireOnMount: !0 }),
        f = i.useCallback(() => eC(t, ej.HAw.QUEST_HOVER), [t]),
        _ = i.useCallback(() => eC(t, ej.HAw.QUEST_HOVER_OFF), [t]);
    return (0, r.jsx)(ex.N, {
        theme: ej.NJ8.ONYX,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, r.jsx)("div", {
                "data-testid": "quest-home-hero-banner",
                className: o()(eS.iE, e, u),
                onMouseEnter: f,
                onMouseLeave: _,
                ref: (e) => {
                    ((x.current = e), "function" == typeof m ? m(e) : null != m && (m.current = e));
                },
                children: (0, r.jsxs)("div", {
                    className: eS.FG,
                    children: [
                        d,
                        (0, r.jsxs)(v.B, {
                            className: o()(eS.Qs, { [eS.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != s ? "space-between" : "end",
                            children: [
                                s,
                                (0, r.jsxs)(v.B, {
                                    className: eS.yp,
                                    gap: 16,
                                    children: [
                                        (0, r.jsxs)(v.B, {
                                            gap: 8,
                                            children: [
                                                (0, r.jsx)(ef.D, {
                                                    color: "text-strong",
                                                    variant: h,
                                                    className: eS.DD,
                                                    children: n,
                                                }),
                                                (0, r.jsx)(ee.E, {
                                                    color: "text-strong",
                                                    variant: "body-md/normal",
                                                    className: eS.VA,
                                                    children: l,
                                                }),
                                            ],
                                        }),
                                        a,
                                    ],
                                }),
                            ],
                        }),
                        c,
                    ],
                }),
            }),
    });
};
var eN = s(113597);
(s(134528), s(947204));
var eO = s(749401),
    eT = s(635377),
    eb = s.n(eT),
    eA = s(998304),
    eH = s(515718);
let eR = new (eb())({ max: 50 });
var eI = s(49491),
    eL = s(454908),
    eQ = s(418842),
    eM = s(129230),
    ey = s(403362),
    eU = s(856383);
let eF = (0, z.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var ek = s(792620);
s(775443);
var eD = s(535185),
    ew = s(408278),
    eP = s(548411),
    eq = s(554830),
    eB = s(516521),
    eW = s(321503),
    eV = s(709245),
    eG = s(146587),
    ez = s(915850);
let e$ = "data-scroll-target",
    eK = `[${e$}]`,
    eY = { anchors: [], windowSizes: [] },
    eX = '[role="button"]:not([tabindex="-1"]):not([aria-disabled="true"])',
    eJ = { overflowX: "hidden" };
function eZ(e, t, s) {
    let n = t.length - 1,
        l = Math.max(0, e.scrollWidth - e.clientWidth),
        r = s
            ? t.map((e) => Math.min(l, Math.max(0, e)))
            : t.map((t, s) => (0 === s ? 0 : s === n ? l : t - e.clientWidth / 2));
    function i(t) {
        return Math.abs(t - e.scrollLeft);
    }
    return { currentIndex: r.reduce((e, t, s) => (i(t) < i(r[e]) ? s : e), 0), scrollLefts: r };
}
let e0 = i.memo(function (e) {
    let {
            children: t,
            className: s,
            itemSelector: n = eK,
            maskWidth: l = 24,
            overflowAmount: a = 0,
            maskMarginMultiplier: c = 1,
            disableUserScroll: u = !1,
            groupedArrows: d = !1,
            arrowVariant: m = "overlay-secondary",
            edgeFade: E = !1,
            scrollerRef: g,
            controlRef: x,
            onScrollStart: f,
            onScrollEnd: _,
            singleStep: v = !1,
            autoCycle: j = !1,
        } = e,
        S = i.useRef(null),
        p = i.useCallback(
            (e) => {
                ((S.current = e), null != g && (g.current = e));
            },
            [g],
        ),
        N = i.useRef(null),
        O = i.useRef(0),
        T = i.useRef(null),
        [b, A] = i.useState(!1),
        [H, R] = i.useState(!1),
        [I, L] = i.useState(!0),
        [Q, M] = i.useState([]),
        [y, U] = i.useState([]),
        F = (0, h.bG)([C.Ay], () => C.Ay.useReducedMotion) ? "auto" : "smooth",
        k = i.useCallback(() => {
            let e = S.current?.getScrollerNode();
            null == e ||
                (0 !== e.clientWidth && (A(e.scrollLeft > 0), R(e.scrollLeft + e.clientWidth < e.scrollWidth - 1)));
        }, []),
        D = E ? 48 : l * c,
        w = i.useCallback(() => {
            let { anchors: e, windowSizes: t } = (function (e) {
                let { scrollerRef: t, containerRef: s, itemSelector: n, pagingInset: l, singleStep: r } = e,
                    i = t.current?.getScrollerNode(),
                    a = s.current;
                if (null == i || null == a || i.scrollWidth <= i.clientWidth) return eY;
                let o = Array.from(i.querySelectorAll(n));
                if (0 === o.length) return eY;
                let c = i.clientWidth - 2 * l;
                function u(e) {
                    return e.offsetLeft + e.offsetWidth;
                }
                let d = r ? [] : [0],
                    m = [],
                    h = 0;
                for (let e = 0; e < o.length; e++) {
                    h < e && (h = e);
                    let t = o[e].offsetLeft;
                    for (; h + 1 < o.length && u(o[h + 1]) - t <= c;) h++;
                    let s = h - e + 1;
                    if ((m.push(s), r)) {
                        d.push((0, eV.Rg)(i, o[e], a));
                        continue;
                    }
                    if (h === o.length - 1) break;
                    e > 0 && d.push((t + u(o[h])) / 2);
                }
                return m.length < 2 ? eY : (r || d.push(i.scrollWidth), { anchors: d, windowSizes: m });
            })({ scrollerRef: S, containerRef: T, itemSelector: n, pagingInset: D, singleStep: v });
            (U(t), M((t) => (t.length === e.length && t.every((t, s) => t === e[s]) ? t : e)));
        }, [D, n, v, M]),
        P = i.useCallback(() => {
            if (null == T.current || T.current?.clientWidth === 0) return L(!0);
            L(T.current?.clientWidth >= 1260);
        }, [T]),
        q = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    n = S.current?.getScrollerNode();
                if (null == n || Q.length < 2 || (null != f && !f(e * s))) return !1;
                let { currentIndex: l, scrollLefts: r } = eZ(n, Q, v),
                    i = v ? s : (y[l] ?? 1),
                    a = Math.max(0, Math.min(Q.length - 1, l + e * i));
                return ((N.current = t), n.scrollTo({ left: r[a], behavior: F }), !0);
            },
            [F, Q, y, v, f],
        ),
        B = (function (e) {
            let { isEnabled: t, advance: s } = e,
                n = i.useRef(null),
                l = i.useCallback(() => {
                    t && s(1, ed.pk.AUTO);
                }, [t, s]),
                r = i.useCallback(() => {
                    t &&
                        null != n.current &&
                        (window.clearInterval(n.current), (n.current = window.setInterval(l, 3500)));
                }, [t, l]);
            return (
                i.useEffect(
                    () => (
                        t && (n.current = window.setInterval(l, 3500)),
                        () => {
                            null != n.current && window.clearInterval(n.current);
                        }
                    ),
                    [t, l],
                ),
                r
            );
        })({ isEnabled: j, advance: q }),
        W = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                q(e, t, s) && B();
            },
            [q, B],
        ),
        V = i.useCallback(
            (e) => {
                0 !== e && W(e > 0 ? 1 : -1, ed.pk.AUTO, Math.abs(e));
            },
            [W],
        ),
        G = E ? 48 : l,
        z = i.useCallback(
            (e, t) => {
                let s = S.current?.getScrollerNode();
                if (null == s || null == e || !s.contains(e)) return;
                let n = s.getBoundingClientRect(),
                    l = e.getBoundingClientRect(),
                    r = !v && Q.length >= 2,
                    i = r ? D : G,
                    a = n.left + i - l.left,
                    o = l.right - (n.right - i);
                if (a <= 1 && o <= 1) return;
                N.current = ed.pk.MANUAL;
                let c = a > 1 ? s.scrollLeft - a : s.scrollLeft + o;
                if (!r) return void s.scrollTo({ left: c, behavior: t });
                let { scrollLefts: u } = eZ(s, Q, v),
                    d = a > 1 ? u.findLast((e) => e <= c) : u.find((e) => e >= c);
                s.scrollTo({ left: d ?? c, behavior: t });
            },
            [G, D, Q, v],
        );
    i.useImperativeHandle(x, () => ({ scrollBySteps: V, scrollCardIntoView: (e) => z(e, F) }), [V, z, F]);
    let $ = i.useCallback(
            (e) => {
                let t = e.target;
                if (!t.matches(":focus-visible")) return;
                let s = t.closest(n);
                null != s && z(s, F);
            },
            [n, z, F],
        ),
        K = i.useCallback(() => {
            let e = S.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = eZ(e, Q, v),
                s = N.current ?? ed.pk.MANUAL;
            N.current = null;
            let n = O.current;
            O.current = e.scrollLeft;
            let l = e.scrollLeft > n ? ed.VU.RIGHT : ed.VU.LEFT,
                r = y[t] ?? 1;
            _?.({
                scrollingType: s,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [_, Q, y, v]),
        Y = i.useCallback(
            (e) => {
                let t = "ArrowLeft" === e.key ? -1 : +("ArrowRight" === e.key);
                if (0 === t) return;
                e.preventDefault();
                let s = S.current?.getScrollerNode();
                if (null == s) return;
                let l = Array.from(s.querySelectorAll(n)),
                    r = e.target.closest(n),
                    i = null == r ? -1 : l.indexOf(r),
                    a = l[i + t],
                    o = null == a ? null : a.matches(eX) ? a : a.querySelector(eX);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && z(a, "instant"));
            },
            [n, z],
        ),
        X = i.useCallback(() => {
            (k(), w(), P());
        }, [k, w, P]);
    (0, eD.g)(T, X, [], { fireOnMount: !0 });
    let J = a > 0,
        Z = i.useMemo(
            () => ({
                "--custom-scroller-mask-width": `${l}px`,
                "--custom-scroller-edge-inset": `${G}px`,
                "--custom-scroller-overflow-amount": `${a}px`,
                "--custom-scroller-scroll-behavior": F,
            }),
            [l, G, a, F],
        );
    return (0, r.jsxs)("div", {
        className: o()(s, ez.m7),
        ref: T,
        style: Z,
        children: [
            d &&
                (0, r.jsxs)("div", {
                    className: ez.rU,
                    children: [
                        (0, r.jsx)(ew.K, {
                            icon: eP.ArrowLargeLeftIcon,
                            variant: m,
                            onClick: () => W(-1, ed.pk.ARROW),
                            disabled: !b,
                            "aria-label": eG.intl.string(eG.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, r.jsx)(ew.K, {
                            icon: eq.ArrowLargeRightIcon,
                            variant: m,
                            onClick: () => W(1, ed.pk.ARROW),
                            disabled: !H,
                            "aria-label": eG.intl.string(eG.t.XiOHRX),
                            tabIndex: -1,
                        }),
                    ],
                }),
            !d &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)("div", {
                            className: o()(ez.k9, ez.RW, { [ez.Q2]: b }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ew.K, {
                                icon: eP.ArrowLargeLeftIcon,
                                variant: m,
                                onClick: () => W(-1, ed.pk.ARROW),
                                disabled: !b,
                                "aria-label": eG.intl.string(eG.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: o()(ez.k9, ez.K3, { [ez.Q2]: H }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ew.K, {
                                icon: eq.ArrowLargeRightIcon,
                                variant: m,
                                onClick: () => W(1, ed.pk.ARROW),
                                disabled: !H,
                                tabIndex: -1,
                                "aria-label": eG.intl.string(eG.t.XiOHRX),
                            }),
                        }),
                    ],
                }),
            (0, r.jsx)("div", {
                className: o()({
                    [ez.sF]: b && I && !E,
                    [ez.RC]: H && I && !E,
                    [ez.dJ]: b && E,
                    [ez.a8]: H && E,
                    [ez.Ni]: J && !b,
                    [ez.GA]: J && !H,
                }),
                children: (0, r.jsx)(eB.zC, {
                    ref: p,
                    orientation: "horizontal",
                    onScroll: k,
                    onScrollEnd: K,
                    onFocusCapture: $,
                    onKeyDown: Y,
                    style: u ? eJ : void 0,
                    className: o()({ [ez.x2]: J, [ez.$o]: v }, ez.XG),
                    children: (0, r.jsxs)(eW.X.Provider, {
                        value: S,
                        children: [
                            t,
                            !v &&
                                Q.map((e, t) =>
                                    (0, r.jsx)(
                                        "div",
                                        { "aria-hidden": !0, className: ez.fw, style: { insetInlineStart: `${e}px` } },
                                        t,
                                    ),
                                ),
                        ],
                    }),
                }),
            }),
        ],
    });
});
var e1 = s(156150);
function e4(e, t, s) {
    if (null != s) {
        if (e) {
            let e = s.to({ range: [0, 0.25, 0.75, 1], output: [0, 1, 1, 0] });
            return {
                "--custom-quest-highlight-blur": (0, e1.to)([e], (e) => `${25 * e}px`),
                "--custom-quest-highlight-alpha": (0, e1.to)([e], (e) => `${e}`),
            };
        }
        if (t)
            return { opacity: (0, e1.to)([s.to({ range: [0, 0.25, 0.75, 1], output: [1, 0.4, 0.4, 1] })], (e) => e) };
    }
}
var e2 = s(731355),
    e5 = s(621466),
    e8 = s(646514),
    e6 = s(717421),
    e3 = s(559106),
    e7 = s(805251),
    e9 = s(406810),
    te = s(628284),
    tt = s(65154),
    ts = s(687966),
    tn = s(155718),
    tl = s(496431),
    tr = s(640708),
    ti = s(287809),
    ta = s(5377),
    to = s(927813),
    tc = s(541830),
    tu = s(971649),
    td = s(651892),
    tm = s(417404),
    th = s(814793),
    tE = s(453384),
    tg = s(646764),
    tx = s(398025),
    tf = s(440703);
function t_(e) {
    let t = i.useRef(null),
        [s, n] = i.useState({ top: !1, bottom: !1 }),
        l = i.useCallback(() => {
            let e = t.current;
            if (null == e) return;
            let s = e.getDistanceFromTop() > 4,
                l = e.getDistanceFromBottom() > 4;
            n((e) => (e.top === s && e.bottom === l ? e : { top: s, bottom: l }));
        }, []);
    i.useLayoutEffect(() => {
        l();
    }, [l, e]);
    let { topFade: r, bottomFade: a } = (0, e6.z)({
        topFade: +!!s.top,
        bottomFade: +!!s.bottom,
        config: { ...e1.config.gentle, duration: 100 },
    });
    return {
        scrollerRef: t,
        updateFadeEdges: l,
        maskImage: (0, e1.to)(
            [r, a],
            (e, t) =>
                `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
        ),
    };
}
var tv = s(577090),
    tj = s(818348),
    tS = s(499621);
function tC(e) {
    let [t, s] = i.useState(!1),
        n = i.useCallback(() => {
            t || (s(!0), e?.(!0));
        }, [t, e]),
        l = i.useCallback(() => {
            t && (s(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: n, onMouseLeave: l, onFocus: n, onBlur: l } };
}
function tp(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = i.useRef(null),
        { isHovering: a, hoverProps: c } = tC(
            i.useCallback(
                (e) => {
                    (0, ev.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? ej.HAw.QUEST_HOVER : ej.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: ea.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ed.jO)(ea.uF.QUEST_HOME_HERO_SHELF),
                            content_position: s,
                        },
                        sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, s],
            ),
        );
    i.useEffect(() => {
        let e = l.current;
        (0, e5.vq)(e, HTMLVideoElement) && (a ? ((e.currentTime = 0), e.play().catch(tj.tE)) : e.pause());
    }, [a]);
    let { hoverSpring: u } = (0, e6.z)({ hoverSpring: +!!a, config: e1.config.gentle }),
        d = i.useCallback(() => {
            (0, em._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ea.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: ed.Cy.OPEN_GAME_LINK,
                    position: s,
                    impressionId: n.current?.getId(),
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, s, n]);
    return (0, r.jsxs)(et.D, {
        tag: "div",
        className: o()(tS.FW, tS.Bm),
        onClick: d,
        "aria-label": t.cta.buttonLabel,
        [e$]: !0,
        ...c,
        children: [
            (0, r.jsx)("div", {
                className: tS.Ve,
                children: (0, r.jsx)(eh.N, {
                    showVideo: !0,
                    assetRef: l,
                    imageAsset:
                        null != t.shelfImage
                            ? {
                                  asset: { url: t.shelfImage, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tS.pv, tS.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tS.pv, tS.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsx)(e1.animated.div, {
                className: tS.hn,
                style: { transform: u.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    onClick: (e) => {
                        (e.stopPropagation(), d());
                    },
                    text: t.cta.buttonLabel,
                }),
            }),
        ],
    });
}
function tN(e) {
    let { hero: t, game: s, contentPosition: n, shelfImage: l, impressionRef: a } = e,
        c = i.useRef(null),
        { isHovering: u, hoverProps: d } = tC(
            i.useCallback(
                (e) => {
                    (0, ev.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? ej.HAw.QUEST_HOVER : ej.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: ea.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ed.jO)(ea.uF.QUEST_HOME_HERO_SHELF),
                            content_position: n,
                        },
                        sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        );
    i.useEffect(() => {
        let e = c.current;
        (0, e5.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tj.tE)) : e.pause());
    }, [u]);
    let h = i.useCallback(() => {
            (0, em._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ea.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: ed.Cy.OPEN_GAME_LINK,
                    position: n,
                    impressionId: a.current?.getId(),
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, n, a]),
        { scrollerRef: E, updateFadeEdges: g, maskImage: x } = t_(),
        _ = i.useMemo(() => {
            let e = null != s.firstReleaseDate ? new Date(s.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                n = s.genres.at(0);
            return [
                t,
                null != n ? (0, tc.du)(n) : null,
                s.getCompanyByRole(tn.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [s]),
        v = i.useMemo(() => _.length > 0, [_]);
    return (0, r.jsxs)(et.D, {
        tag: "div",
        className: o()(tS.FW, tS.n7),
        onClick: h,
        [e$]: !0,
        ...d,
        children: [
            (0, r.jsx)("div", { className: tS.hu }),
            (0, r.jsx)("div", {
                className: tS.fQ,
                children: (0, r.jsx)(eh.N, {
                    showVideo: !0,
                    assetRef: c,
                    imageAsset:
                        null != l
                            ? {
                                  asset: { url: l, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tS.pv, tS.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tS.pv, tS.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsxs)("div", {
                className: tS.iq,
                children: [
                    (0, r.jsxs)("div", {
                        className: tS.o7,
                        children: [
                            (0, r.jsx)(ef.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: s.name,
                            }),
                            v &&
                                (0, r.jsx)("p", {
                                    className: tS.c9,
                                    children: _.map((e, t) =>
                                        (0, r.jsxs)(
                                            i.Fragment,
                                            {
                                                children: [
                                                    (0, r.jsx)(ee.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-muted",
                                                        tag: "span",
                                                        children: e,
                                                    }),
                                                    t < _.length - 1 && (0, r.jsx)(tr.A, { width: 3, height: 3 }),
                                                ],
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsx)(e1.animated.div, {
                        className: tS.hX,
                        style: { maskImage: x },
                        children: (0, r.jsx)(e3.vN, {
                            children: (0, r.jsx)(eB.Ch, {
                                ref: E,
                                className: o()(tS.hw, tS.d1),
                                onScroll: g,
                                fade: !u,
                                children: (0, r.jsx)(ee.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tS.W1,
                                    children: s.description,
                                }),
                            }),
                        }),
                    }),
                    (0, r.jsx)(f.$, {
                        fullWidth: !0,
                        variant: "secondary",
                        onClick: (e) => {
                            (e.stopPropagation(), h());
                        },
                        text: t.cta.buttonLabel,
                    }),
                ],
            }),
        ],
    });
}
function tO(e) {
    let { heroId: t, questId: s, contentPosition: n } = e,
        l = (0, eu.WS)(),
        r = i.useCallback(
            (e) => {
                l({
                    adContentId: t,
                    relatedQuestId: s,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    event: e ? ej.HAw.QUEST_HOVER : ej.HAw.QUEST_HOVER_OFF,
                    properties: {
                        content_id: ea.uF.QUEST_HOME_HERO_SHELF,
                        content_name: (0, ed.jO)(ea.uF.QUEST_HOME_HERO_SHELF),
                        content_position: n,
                    },
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                });
            },
            [t, l, n, s],
        ),
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = a || c,
        h = i.useRef(!1);
    return (
        i.useEffect(() => {
            h.current !== d && ((h.current = d), r(d));
        }, [d, r]),
        {
            isHovering: d,
            hoverProps: i.useMemo(
                () => ({
                    onMouseEnter: () => o(!0),
                    onMouseLeave: () => o(!1),
                    onPointerDown: () => u(!1),
                    onFocus: (e) => {
                        e.target.matches(":focus-visible") && u(!0);
                    },
                    onBlur: (e) => {
                        e.currentTarget.contains(e.relatedTarget) || u(!1);
                    },
                }),
                [],
            ),
        }
    );
}
function tT(e) {
    let { heroId: t, questId: s, contentPosition: n, onQuestCtaClick: l } = e,
        { isHovering: r, hoverProps: a } = tO({ heroId: t, questId: s, contentPosition: n }),
        o = (0, tu.wW)();
    return {
        isHovering: r,
        hoverProps: a,
        handleClick: i.useCallback(() => {
            (l(s),
                (0, el.r)({
                    type: er.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    adCreativeId: t,
                    relatedQuestId: s,
                    questContentCTA: ed.Cy.VIEW_QUESTS,
                    surfaceId: ea.uF.QUEST_HOME_HERO_SHELF,
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: n,
                    impressionId: o(),
                }));
        }, [l, t, s, n, o]),
    };
}
function tb(e) {
    let { heroId: t, quest: s, onQuestCtaClick: n, contentPosition: l } = e,
        a = i.useMemo(() => new Date(s.config.expiresAt), [s.config.expiresAt]),
        { days: c, hours: u, minutes: d, seconds: m } = (0, tl.A)(a, to.A.Millis.MINUTE),
        E = i.useMemo(
            () =>
                (0, ta.uN)(
                    { days: c, hours: u, minutes: d, seconds: m },
                    { days: eG.t["Ux/De1"], hours: eG.t.Lzd5Ie, minutes: eG.t.odmpbP },
                ),
            [c, u, d, m],
        ),
        g = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        x = i.useMemo(() => (0, tm.mq)(s.config, g), [s.config, g]),
        _ = i.useMemo(() => {
            var e;
            return (
                (e = s.config),
                (function (e) {
                    switch (e.type) {
                        case tf.l.IN_GAME:
                            return eG.intl.string(eG.t["O/J2kr"]);
                        case tf.l.COLLECTIBLE:
                            return eG.intl.string(eG.t.Jg17Ut);
                        case tf.l.VIRTUAL_CURRENCY:
                            return eG.intl.string(eG.t.ElYQFS);
                        default:
                            return null;
                    }
                })((0, td.xv)(e)) ?? (0, tm.mq)(e, g)
            );
        }, [s.config, g]),
        { completedRatio: j, completedRatioDisplay: S } = (0, X.O9)(s),
        C = i.useMemo(() => (0, tm.wo)(s.config, g), [s.config, g]),
        {
            isHovering: p,
            hoverProps: N,
            handleClick: O,
        } = tT({ heroId: t, questId: s.id, contentPosition: l, onQuestCtaClick: n }),
        { hoverSpring: T } = (0, e6.z)({ hoverSpring: +!!p, config: e1.config.gentle });
    return (0, r.jsxs)(et.D, {
        tag: "div",
        className: o()(tS.FW, tS.$R),
        onClick: O,
        "aria-label": eG.intl.string(eG.t["th2+0j"]),
        [e$]: !0,
        ...N,
        children: [
            (0, r.jsx)("div", { className: tS.hu }),
            (0, r.jsxs)(v.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, r.jsx)(e7.E, { type: { text: _ } }),
                    (0, r.jsx)(e1.animated.div, {
                        style: { opacity: (0, tx.a)(T.to([0, 1], [1, 0])) },
                        children: (0, r.jsx)(e7.E, { type: { text: E }, icon: e9.ClockIcon }),
                    }),
                ],
            }),
            (0, r.jsx)(e1.animated.div, {
                className: tS.Tr,
                style: { transform: T.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, r.jsx)(tE.A, {
                    percentComplete: j,
                    overlayText: p && null != C ? `${C}` : void 0,
                    size: 120,
                    children: (0, r.jsx)(tg.A, {
                        quest: s,
                        location: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: p,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, r.jsx)(e1.animated.div, {
                className: tS.tw,
                style: {
                    opacity: (0, tx.a)(T.to([0, 1], [1, 0])),
                    transform: T.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, r.jsxs)(v.B, {
                    gap: 4,
                    children: [
                        (0, r.jsx)(ee.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tS.Ht,
                            children: x,
                        }),
                        (0, r.jsxs)(v.B, {
                            align: "start",
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, r.jsxs)(v.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tS.tv,
                                    children: [
                                        (0, r.jsx)(te.CircleCheckIcon, {
                                            size: "xs",
                                            color: e8.A.colors.ICON_MUTED.css,
                                            className: tS.K3,
                                        }),
                                        (0, r.jsx)(ee.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tS.eA,
                                            children: s.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)(v.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tS.qB,
                                    children: [
                                        (0, th.pv)(s.config) === e2.Z.VIDEO
                                            ? (0, r.jsx)(tt.CirclePlayIcon, {
                                                  size: "xs",
                                                  color: e8.A.colors.ICON_MUTED.css,
                                              })
                                            : (0, r.jsx)(ts.GameControllerIcon, {
                                                  size: "xs",
                                                  color: e8.A.colors.ICON_MUTED.css,
                                              }),
                                        (0, r.jsx)(ee.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: S,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            }),
            (0, r.jsx)(e1.animated.div, {
                className: tS.um,
                style: { transform: T.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    onClick: (e) => {
                        (e.stopPropagation(), O());
                    },
                    text: eG.intl.string(eG.t["th2+0j"]),
                }),
            }),
        ],
    });
}
var tA = s(531525),
    tH = s(726356);
function tR(e) {
    let { hero: t, shelfQuests: s, isBannerLoading: n, onQuestCtaClick: l } = e,
        a = (0, eQ.C)(),
        { enabled: o } = eF.useConfig({ location: tv.rE.QUEST_HOME_DESKTOP }),
        c = i.useMemo(
            () =>
                o
                    ? (s
                          .map((e) => (0, ek.xc)(e) ?? (0, ek._3)(e)?.at(0) ?? null)
                          .filter(ey.Vq)
                          .at(0) ?? null)
                    : null,
            [s, o],
        ),
        { isLoading: u, data: d, error: h } = (0, eL.I)(c),
        E = (0, eI.A)(d),
        g = o && null != d && !E;
    i.useEffect(() => {
        o &&
            null != c &&
            null != h &&
            (eM.default.track(ej.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: m.p.QUEST_HOME_HERO,
                application_ids: [c],
            }),
            eU.A.captureException(h, { tags: { source: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [o, h, t.id, c]);
    let x = i.useMemo(
            () => (g ? (null != t.shelfImage ? t.shelfImage : (d?.getCoverURL(512) ?? null)) : null),
            [g, t, d],
        ),
        f = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                [s, n] = i.useState(void 0);
            return (
                i.useEffect(() => {
                    let s = !1;
                    return (
                        (null != e
                            ? (async function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                                      s = eR.get(`${e}-${t}`);
                                  if (null != s) return s;
                                  let n = (
                                      await new Promise((s, n) => {
                                          let l = new Image();
                                          ((l.crossOrigin = "Anonymous"),
                                              (l.onerror = (e) => {
                                                  (n(e),
                                                      null != l && ((l.onerror = null), (l.onload = null)),
                                                      (l = null));
                                              }),
                                              (l.onload = () => {
                                                  null != l
                                                      ? (s((0, eH.Sf)(l, t, 10)),
                                                        (l.onerror = null),
                                                        (l.onload = null),
                                                        (l = null))
                                                      : n("image is null");
                                              }),
                                              (l.src = e));
                                      })
                                  ).map((e) => {
                                      let [t, s, n] = e;
                                      return (0, eA.Ob)(t, s, n);
                                  });
                                  return (eR.set(`${e}-${t}`, n), n);
                              })(e, t)
                            : Promise.resolve(void 0)
                        )
                            .then((e) => {
                                s || n(e);
                            })
                            .catch(() => {}),
                        () => {
                            s = !0;
                        }
                    );
                }, [e, t]),
                s
            );
        })(
            i.useMemo(() => (null != x ? (0, ec.UX)(x, { format: "webp", width: 400, height: 600 }) : null), [x]),
            8,
        ),
        _ = i.useMemo(() => (null == f ? null : (0, eO.Z)(f)), [f]),
        j = i.useMemo(() => {
            if (null != _)
                return {
                    "--custom-hero-shelf-scrim-gradient-start": _[0],
                    "--custom-hero-shelf-scrim-gradient-end": _[1],
                };
        }, [_]);
    return n || u
        ? (0, r.jsx)(tI, { numShelfCards: s.length + 1, hasWideLeadingTile: o })
        : (0, r.jsx)(e0, {
              className: tH.vo,
              overflowAmount: 25,
              maskWidth: (0, eV.Qm)(a),
              maskMarginMultiplier: 0.75,
              children: (0, r.jsxs)(v.B, {
                  className: tH.I2,
                  direction: "horizontal",
                  fullWidth: !1,
                  gap: 20,
                  style: j,
                  children: [
                      !o &&
                          (0, r.jsx)(eE.Z, {
                              adContentId: t.id,
                              adCreativeType: m.p.QUEST_HOME_HERO,
                              questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                              questContentPosition: 0,
                              sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                              children: (e, s) =>
                                  (0, r.jsx)("div", {
                                      ref: (t) => {
                                          e.current = t;
                                      },
                                      children: (0, r.jsx)(tp, { hero: t, contentPosition: 0, impressionRef: s }),
                                  }),
                          }),
                      g &&
                          (0, r.jsx)(eE.Z, {
                              adContentId: t.id,
                              adCreativeType: m.p.QUEST_HOME_HERO,
                              questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                              questContentPosition: 0,
                              sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                              children: (e, s) =>
                                  (0, r.jsx)("div", {
                                      ref: (t) => {
                                          e.current = t;
                                      },
                                      children: (0, r.jsx)(tN, {
                                          hero: t,
                                          game: d,
                                          shelfImage: x,
                                          contentPosition: 0,
                                          impressionRef: s,
                                      }),
                                  }),
                          }),
                      s.map((e, s) =>
                          (0, r.jsx)(
                              eE.Z,
                              {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  relatedQuestId: e.id,
                                  questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: s + 1,
                                  sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                  children: (n) =>
                                      (0, r.jsx)("div", {
                                          ref: (e) => {
                                              n.current = e;
                                          },
                                          children: (0, r.jsx)(tb, {
                                              heroId: t.id,
                                              quest: e,
                                              onQuestCtaClick: l,
                                              contentPosition: s + 1,
                                          }),
                                      }),
                              },
                              e.id,
                          ),
                      ),
                  ],
              }),
          });
}
function tI(e) {
    let { numShelfCards: t, hasWideLeadingTile: s, leadingTileClassName: n = tH.E8 } = e,
        l = (0, eQ.C)(),
        i = s ? Math.max(t, 3) : Math.max(t, 4);
    return (0, r.jsx)(e0, {
        className: tH.vo,
        overflowAmount: 25,
        maskWidth: (0, eV.Qm)(l),
        maskMarginMultiplier: 0.75,
        children: (0, r.jsx)(v.B, {
            className: tH.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: i }).map((e, t) =>
                (0, r.jsx)("div", { className: o()(tA.m, tH.W_, { [n]: s && 0 === t }) }, t),
            ),
        }),
    });
}
var tL = s(451988),
    tQ = s(366010),
    tM = s(736653),
    ty = s(262056),
    tU = s(779106),
    tF = (((l = {}).LOCKED = "locked"), (l.CLAIMABLE = "claimable"), (l.CLAIMED = "claimed"), l);
function tk(e) {
    let { isAllCompleted: t, isClaimed: s } = e;
    return s ? "claimed" : t ? "claimable" : "locked";
}
var tD = s(175248),
    tw = s(321538),
    tP = s(334951),
    tq = s(379261),
    tB = s(328162),
    tW = s(866665),
    tV = s(194261),
    tG = s(318254),
    tz = s(947641),
    t$ = s(140735),
    tK = s(870273),
    tY = s(646917),
    tX = s(442734);
function tJ(e) {
    let { reward: t, className: s } = e,
        n = (function (e) {
            switch (e.type) {
                case tf.l.REWARD_CODE:
                    return eG.intl.string(eG.t.Ciw3Z9);
                case tf.l.IN_GAME:
                    return eG.intl.string(eG.t["O/J2kr"]);
                case tf.l.COLLECTIBLE:
                    return eG.intl.string(eG.t.Jg17Ut);
                case tf.l.VIRTUAL_CURRENCY:
                    return eG.intl.string(eG.t.ElYQFS);
                default:
                    return null;
            }
        })(t);
    return null == n
        ? null
        : (0, r.jsx)("div", { className: s, children: (0, r.jsx)(e7.E, { type: { text: n }, variant: "primary" }) });
}
var tZ = s(265872),
    t0 = s(165862),
    t1 = s(477782),
    t4 = s(365199),
    t2 = s(449010);
function t5(e) {
    return (0, h.bG)([ti.default], () => ti.default.getCurrentUser()?.isStaff() === !0)
        ? (0, r.jsx)(t8, { ...e })
        : null;
}
function t8(e) {
    let { heroId: t, className: s, onOpen: n, onClose: l } = e,
        a = (0, eN.c)(t),
        o = i.useRef(null);
    return a
        ? (0, r.jsx)(tZ.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              onRequestOpen: n,
              onRequestClose: l,
              animation: tZ.Y.Animation.NONE,
              renderPopout: (e) => {
                  let { closePopout: s } = e;
                  return (0, r.jsx)(t0.W, {
                      "data-menu-migrated": !0,
                      navId: "quest-series-reward-preview",
                      onClose: s,
                      onSelect: s,
                      "aria-label": eG.intl.string(eG.t.ogxXGq),
                      children: (0, r.jsx)(t1.rX, {
                          label: eG.intl.string(eG.t["Ape+mm"]),
                          children: (0, r.jsx)(t1.Dr, {
                              id: "reset-reward",
                              label: eG.intl.string(eG.t.btEz0m),
                              action: () => (0, t2.s6)(t),
                          }),
                      }),
                  });
              },
              children: (e) =>
                  (0, r.jsx)("div", {
                      ref: o,
                      className: s,
                      children: (0, r.jsx)(ew.K, {
                          ...e,
                          icon: t4.MoreHorizontalIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": eG.intl.string(eG.t["Ape+mm"]),
                      }),
                  }),
          })
        : null;
}
var t6 = s(926304),
    t3 = s(869431);
function t7(e) {
    let { claimState: t, totalCount: s, isClaiming: n, onClick: l } = e;
    switch (t) {
        case tF.CLAIMED:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "secondary",
                onClick: l,
                text: eG.intl.string(eG.t.vTgCWx),
            });
        case tF.CLAIMABLE:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "expressive",
                icon: tB.LockUnlockedIcon,
                loading: n,
                onClick: l,
                text: eG.intl.string(eG.t.cfY4PE),
            });
        case tF.LOCKED:
            return (0, r.jsx)(tW.m, {
                text: eG.intl.formatToPlainString(eG.t.DHHjEO, { count: s }),
                position: "top",
                tag: "div",
                asContainer: !0,
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    disabled: !0,
                    variant: "expressive",
                    icon: tV.LockIcon,
                    text: eG.intl.string(eG.t.cfY4PE),
                }),
            });
    }
}
let t9 = i.memo(function (e) {
    let { quest: t, useQuestName: s, isCompleted: n, onClick: l } = e,
        a = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        c = (0, tm.wo)(t.config, a),
        { completedRatio: u, completedRatioDisplay: d } = (0, X.O9)(t),
        m = (0, X.fc)(t),
        E = (0, tK.mU)({
            quest: t,
            taskDetails: m,
            location: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
            withoutMarkdown: !0,
        }),
        g = s ? t.config.messages.questName : E,
        [x, f] = i.useState(!1),
        [_, v] = i.useState(!1),
        j = x || _,
        S =
            null != c
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(tG.OrbsIcon, { size: "xxs", color: "currentColor" }),
                          (0, r.jsx)(ee.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eG.intl.formatToPlainString(eG.t.YMor7k, { count: c }),
                          }),
                      ],
                  })
                : (0, r.jsx)(ee.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      lineClamp: 1,
                      className: t6.eI,
                      children: (0, tm.mq)(t.config, a),
                  });
    return (0, r.jsxs)(et.D, {
        className: o()(t6.W0, t3.nM),
        "data-marquee-active": _,
        onClick: () => l(t.id),
        onMouseEnter: () => f(!0),
        onMouseLeave: () => f(!1),
        onFocus: () => v(!0),
        onBlur: () => v(!1),
        children: [
            (0, r.jsx)("div", {
                className: o()(t6.Sb, { [t6.Gt]: n && !j }),
                children: (0, r.jsx)(tE.A, {
                    size: 41,
                    style: "small",
                    percentComplete: u,
                    overlayText: j ? d : void 0,
                    overlayTextVariant: "body-xs/medium",
                    children: (0, r.jsxs)("div", {
                        className: t6.LL,
                        children: [
                            (0, r.jsx)(tg.A, {
                                quest: t,
                                location: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                autoplay: !1,
                                fullWidth: !0,
                            }),
                            n &&
                                (0, r.jsx)("div", {
                                    className: t6.Nd,
                                    children: (0, r.jsx)(tz.CheckmarkLargeBoldIcon, {
                                        size: "xs",
                                        color: e8.A.colors.STATUS_POSITIVE,
                                    }),
                                }),
                        ],
                    }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: t6.HG,
                children: [
                    (0, r.jsx)("div", {
                        className: t6.Oj,
                        children: (0, r.jsx)(tq.r, { variant: "body-sm/medium", children: g }),
                    }),
                    n
                        ? (0, r.jsxs)("div", {
                              className: t6.Ki,
                              "data-interacting": j,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: o()(t6.d1, t6.c3),
                                      "aria-hidden": j,
                                      children: (0, r.jsx)(ee.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: eG.intl.string(eG.t.vlGTLf),
                                      }),
                                  }),
                                  (0, r.jsx)("div", { className: o()(t6.d1, t6.tN), "aria-hidden": !j, children: S }),
                              ],
                          })
                        : (0, r.jsx)("div", { className: t6.d1, children: S }),
                ],
            }),
        ],
    });
});
function se(e) {
    let { hero: t, series: s, onTaskClick: n, onClaimClick: l } = e,
        a = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        c = t.features.includes(tP.v.REWARDED_QUEST_SERIES_CHECKLIST_BRANDING),
        { rewardQuest: u } = s,
        d = (0, tm.wo)(u.config, a),
        m = (0, tY.z)(),
        E = (0, X.SD)(u, m),
        g = u.config.rewardsConfig.rewards.at(0),
        x = null != g ? (0, tm.mq)(u.config, a) : null,
        f = tk(s),
        { isHovering: _, hoverProps: j } = tO({ heroId: t.id, contentPosition: 0 }),
        [S, C] = i.useState(!1),
        { scrollerRef: p, updateFadeEdges: N, maskImage: O } = t_(s.quests.length);
    return (0, r.jsxs)("div", {
        className: t6.Nr,
        ...j,
        children: [
            (0, r.jsxs)("div", {
                className: t6.Kg,
                children: [
                    null != g && (0, r.jsx)(tJ, { reward: g, className: t6.b7 }),
                    (0, r.jsxs)(v.B, {
                        align: "center",
                        justify: "center",
                        gap: 16,
                        className: t6.IP,
                        children: [
                            (0, r.jsx)(tW.m, {
                                text: eG.intl.string(eG.t.mNK32X),
                                position: "top",
                                children: (0, r.jsx)("div", {
                                    className: t6.Aj,
                                    children: (0, r.jsx)(ty.A, {
                                        current: s.completedCount,
                                        target: s.totalCount,
                                        strokeWidth: 4,
                                        children: (0, r.jsxs)("div", {
                                            className: t6.Du,
                                            children: [
                                                (0, r.jsx)(tg.A, {
                                                    quest: u,
                                                    location: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                                    questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                                    className: t6.x6,
                                                    autoplay: _,
                                                    fullWidth: !0,
                                                }),
                                                (0, r.jsx)("div", {
                                                    className: t6.B1,
                                                    children: (0, r.jsx)(ee.E, {
                                                        variant: "body-lg/medium",
                                                        color: "text-strong",
                                                        className: t6.sh,
                                                        children: `${s.completedCount}/${s.totalCount}`,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                            (0, r.jsxs)(v.B, {
                                align: "center",
                                gap: 4,
                                className: t6.zN,
                                children: [
                                    (0, r.jsxs)(v.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 4,
                                        wrap: !0,
                                        children: [
                                            null != d &&
                                                (0, r.jsx)(tG.OrbsIcon, {
                                                    size: "xs",
                                                    color: e8.A.colors.TEXT_STRONG,
                                                    "aria-hidden": !0,
                                                }),
                                            (0, r.jsx)(ee.E, {
                                                variant: "body-md/semibold",
                                                color: "text-strong",
                                                lineClamp: 2,
                                                className: t6.Ht,
                                                children:
                                                    null != d
                                                        ? (0, r.jsxs)(r.Fragment, {
                                                              children: [
                                                                  (0, r.jsx)("span", {
                                                                      "aria-hidden": !0,
                                                                      children: eG.intl.formatToPlainString(
                                                                          eG.t.YMor7k,
                                                                          { count: d },
                                                                      ),
                                                                  }),
                                                                  (0, r.jsx)(t$.A, { children: x }),
                                                              ],
                                                          })
                                                        : x,
                                            }),
                                            E &&
                                                (0, r.jsx)(tX.e, {
                                                    questId: u.id,
                                                    questConfig: u.config,
                                                    orbMultiplierEligibility: m,
                                                }),
                                        ],
                                    }),
                                    (0, r.jsx)(ee.E, {
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children:
                                            f === tF.CLAIMED
                                                ? eG.intl.string(eG.t.B2FrZ9)
                                                : eG.intl.format(eG.t.Okjub1, {
                                                      completed: s.completedCount,
                                                      total: s.totalCount,
                                                  }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        children: (0, r.jsx)(t7, {
                            claimState: f,
                            totalCount: s.totalCount,
                            isClaiming: s.isClaiming,
                            onClick: l,
                        }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: t6.Qw,
                children: [
                    (0, r.jsxs)("div", {
                        className: t6.J8,
                        children: [
                            (0, r.jsx)(v.B, {
                                gap: 8,
                                fullWidth: !1,
                                padding: { left: 24, right: 24 },
                                className: t6.Uy,
                                children: (0, r.jsx)(ef.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children:
                                        s.totalCount <= 2
                                            ? eG.intl.string(eG.t.gsBH1Z)
                                            : eG.intl.format(eG.t.YUUS6I, { count: s.totalCount }),
                                }),
                            }),
                            (0, r.jsx)(t5, {
                                heroId: t.id,
                                className: o()(t6.sr, { [t6.e$]: _ || S }),
                                onOpen: () => C(!0),
                                onClose: () => C(!1),
                            }),
                        ],
                    }),
                    (0, r.jsx)(ee.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        className: t6.C7,
                        children: eG.intl.string(eG.t.tXrSEX),
                    }),
                    (0, r.jsx)(e1.animated.div, {
                        className: t6.Ue,
                        style: { maskImage: O },
                        children: (0, r.jsx)(eB.Ch, {
                            ref: p,
                            className: o()(t6.ig, tS.d1),
                            onScroll: N,
                            fade: !_,
                            children: (0, r.jsx)(v.B, {
                                gap: 16,
                                fullWidth: !1,
                                padding: { top: 4, left: 24, right: 24, bottom: 16 },
                                children: s.quests.map((e, t) =>
                                    (0, r.jsx)(
                                        t9,
                                        {
                                            quest: e,
                                            useQuestName: c,
                                            isCompleted: s.completedQuestIds.has(e.id),
                                            onClick: (e) => n(e, t),
                                        },
                                        e.id,
                                    ),
                                ),
                            }),
                        }),
                    }),
                ],
            }),
        ],
    });
}
var st = s(409626),
    ss = s(270045),
    sn = s(614972),
    sl = s(742070),
    sr = s(443541),
    si = s(743368),
    sa = s(452411),
    so = s(79545);
function sc(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, contentPosition: l } = e,
        i = (0, so.Pd)(t),
        a = (0, h.bG)([ei.A], () => i === so.UA.UNENROLLED && null != ei.A.questEnrollmentBlockedUntil, [i]),
        o = !(0, ek.no)(t) || ![so.UA.ENROLLED, so.UA.UNENROLLED, so.UA.INCOMPLETE].includes(i),
        c = i === so.UA.EXPIRED || i === so.UA.EXPIRED_CLAIMED || (i === so.UA.CLAIMED && (0, ek.GL)(t)),
        u = (0, X.do)({ quest: t, content: s, position: l, ctaContent: ed.Cy.OPEN_GAME_LINK, sourceQuestContent: n });
    return (0, r.jsxs)(x.e, {
        direction: "horizontal",
        fullWidth: !0,
        wrap: !1,
        size: "md",
        children: [
            o &&
                (c
                    ? (0, r.jsx)(f.$, { variant: "secondary", text: t.config.ctaConfig.buttonLabel, onClick: u })
                    : (0, r.jsx)(tW.m, {
                          text: eG.intl.string(eG.t.LLLLPD),
                          position: "top",
                          align: "center",
                          ariaHidden: !0,
                          children: (0, r.jsx)(ew.K, {
                              variant: "secondary",
                              icon: si.LinkExternalMediumIcon,
                              "aria-label": eG.intl.string(eG.t.LLLLPD),
                              onClick: u,
                          }),
                      })),
            !c &&
                !a &&
                (0, r.jsx)(sa.A, {
                    quest: t,
                    surface: so.V3.QUEST_HOME_SERIES_SHELF_TILE,
                    analyticsCtxQuestContent: s,
                    analyticsCtxSourceQuestContent: n,
                    analyticsCtxQuestContentPosition: l,
                }),
            a &&
                (0, r.jsx)(f.$, {
                    variant: "primary",
                    text: eG.intl.string(eG.t.vY9GgG),
                    onClick: () => (0, tw.m6)(t, s, n),
                }),
        ],
    });
}
var su = s(875228);
let sd = { width: 300, height: 130 };
function sm(e) {
    let [t, s] = i.useState(0),
        n = i.useCallback((e) => {
            s(e.target.clientHeight);
        }, []);
    return ((0, eD.g)(e, n, [], { fireOnMount: !0 }), t);
}
function sh(e) {
    let { quest: t, contentPosition: s, isHovering: n, hoverProps: l, visibilityRef: a } = e,
        c = t.userStatus?.completedAt != null,
        u = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        d = i.useMemo(() => (0, tm.mq)(t.config, u), [t.config, u]),
        { completedRatio: m, completedRatioDisplay: E } = (0, X.O9)(t),
        g = i.useMemo(() => (0, ec.tW)(t, ec.fY.HERO_IMAGE), [t]),
        x = i.useMemo(() => (0, ec.tW)(t, ec.fY.HERO_VIDEO), [t]),
        f = i.useRef(null),
        _ = (0, tK.A9)(
            t,
            ea.uF.QUEST_HOME_HERO_SHELF,
            tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            st.GameProfileSources.QuestHome,
            f,
        ),
        j = (0, tY.z)(),
        S = (0, X.SD)(t, j),
        [C, p] = i.useState(!1),
        [N, O] = i.useState(!1),
        T = i.useCallback(() => O(!0), []),
        b = i.useCallback(() => O(!1), []),
        A = (0, sn.c)({ onMenuOpen: T, onMenuClose: b }),
        H = n || C || N,
        [R, I] = i.useState(!1),
        L = i.useRef(null),
        Q = sm(L),
        M = H ? 0.6 : 1,
        y = Q > 0 ? Math.max(0.3, Math.min(M, Q / 120)) : M,
        U = i.useRef(null),
        F = sm(U);
    return (0, r.jsxs)("div", {
        ref: (e) => {
            a.current = e;
        },
        className: o()(su.Nr, { [su.uH]: H }),
        ...l,
        children: [
            (0, r.jsx)("div", {
                className: su.vK,
                "aria-hidden": !0,
                children: (0, r.jsx)(eh.N, {
                    imageAsset: { asset: g, assetId: "QuestSeriesShelfCard", alt: "", className: su._e },
                    videoAsset:
                        null != x
                            ? { asset: x, assetId: "QuestSeriesShelfCard_heroAnimated", className: su.AI }
                            : void 0,
                    showVideo: H,
                    imageSize: sd,
                }),
            }),
            (0, r.jsx)("div", { className: su.Am, "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: su.qS, children: (0, r.jsx)(sl.Q, { quest: t }) }),
            (0, r.jsx)("div", {
                className: o()(su.MK, { [su.q_]: H }),
                children: (0, r.jsx)(ss.C, {
                    quest: t,
                    questContent: ea.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ea.uF.QUEST_HOME_DESKTOP,
                    questContentPosition: s,
                    onOpen: () => p(!0),
                    onClose: () => p(!1),
                    hideLearnMore: !0,
                    shouldShowDisclosure: !0,
                    showShareLink: !0,
                    children: (e) =>
                        (0, r.jsx)(ew.K, {
                            ...e,
                            icon: t4.MoreHorizontalIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            "aria-label": eG.intl.string(eG.t.DEoVWZ),
                        }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: su.rf,
                children: [
                    (0, r.jsx)("div", {
                        ref: L,
                        className: su.Q8,
                        children: (0, r.jsx)("div", {
                            className: su.f2,
                            style: { transform: `scale(${y})` },
                            onMouseEnter: () => I(!0),
                            onMouseLeave: () => I(!1),
                            children: (0, r.jsx)(tE.A, {
                                percentComplete: m,
                                size: 120,
                                overlayText: R ? E : void 0,
                                overlayTextVariant: "heading-xxl/medium",
                                children: (0, r.jsxs)("div", {
                                    className: su.CZ,
                                    children: [
                                        (0, r.jsx)(tg.A, {
                                            quest: t,
                                            location: tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                            questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                            sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                            autoplay: H,
                                            fullWidth: !0,
                                        }),
                                        c &&
                                            (0, r.jsx)("div", {
                                                className: su.in,
                                                children: (0, r.jsx)(tz.CheckmarkLargeBoldIcon, {
                                                    size: "md",
                                                    color: e8.A.colors.STATUS_POSITIVE,
                                                }),
                                            }),
                                    ],
                                }),
                            }),
                        }),
                    }),
                    (0, r.jsx)(ee.E, {
                        variant: "body-sm/normal",
                        color: "text-strong",
                        className: o()(su.gO, su.t$),
                        "aria-hidden": H,
                        children: t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)(v.B, {
                        className: su.oV,
                        direction: "horizontal",
                        gap: 4,
                        align: "center",
                        fullWidth: !1,
                        children: [
                            (0, tm.ks)(t.config) &&
                                (0, r.jsx)(tG.OrbsIcon, { size: "xs", color: e8.A.colors.TEXT_STRONG.css }),
                            (0, r.jsx)(ee.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                className: su.gO,
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        ref: f,
                        className: su._c,
                        style: { "--custom-series-tile-reveal-height": `${F + 8}px` },
                        children: (0, r.jsxs)("div", {
                            ref: U,
                            className: su.rL,
                            children: [
                                (0, r.jsx)(ee.E, {
                                    variant: "body-xs/medium",
                                    color: "text-muted",
                                    className: su.h_,
                                    children: _,
                                }),
                                (0, r.jsxs)(v.B, {
                                    className: su.J5,
                                    direction: "horizontal",
                                    gap: 4,
                                    align: "center",
                                    fullWidth: !1,
                                    children: [
                                        (0, r.jsx)(ee.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eG.intl.string(eG.t.o6FLcF),
                                        }),
                                        S &&
                                            (0, r.jsxs)(r.Fragment, {
                                                children: [
                                                    (0, r.jsx)(tr.A, {
                                                        width: 3,
                                                        height: 3,
                                                        color: e8.A.colors.TEXT_MUTED.css,
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: su.HL,
                                                        children: (0, r.jsx)(sr.f, {
                                                            questId: t.id,
                                                            orbMultiplierEligibility: j,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    className: su.R$,
                                    children: (0, r.jsx)(sn.q.Provider, {
                                        value: A,
                                        children: (0, r.jsx)(sc, {
                                            quest: t,
                                            questContent: ea.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                                            sourceQuestContent: ea.uF.QUEST_HOME_DESKTOP,
                                            contentPosition: s,
                                        }),
                                    }),
                                }),
                            ],
                        }),
                    }),
                ],
            }),
        ],
    });
}
function sE(e) {
    let { heroId: t, quest: s, contentPosition: n } = e,
        { isHovering: l, hoverProps: i } = tT({ heroId: t, questId: s.id, contentPosition: n, onQuestCtaClick: tj.tE });
    return (0, r.jsx)(eE.R, {
        questOrQuests: s,
        questContent: ea.uF.QUEST_HOME_HERO_SHELF,
        questContentPosition: n,
        sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
        children: (e) =>
            (0, r.jsx)(sh, { quest: s, contentPosition: n, isHovering: l, hoverProps: i, visibilityRef: e }),
    });
}
var sg = s(288613),
    sx = s(51551);
let sf = 4 * to.A.Millis.SECOND,
    s_ = "checklist";
function sv(e) {
    let { endsAt: t } = e,
        s = i.useMemo(() => new Date(t), [t]),
        { days: n, hours: l } = (0, tl.A)(s, to.A.Millis.MINUTE),
        a =
            n > 0
                ? eG.intl.formatToPlainString(eG.t["TuX+HW"], { days: n })
                : eG.intl.formatToPlainString(eG.t.jvorWm, { hours: Math.max(l, 1) });
    return (0, r.jsx)(e7.E, { type: { text: a }, icon: e9.ClockIcon, variant: "expressive" });
}
function sj(e) {
    let { series: t, onClick: s } = e,
        { rewardQuest: n } = t,
        l = (0, tU.l)(n.config, tv.rE.QUEST_HOME_HERO_SHELF_DESKTOP),
        a = i.useMemo(() => {
            let e = (0, ec.tW)(n, ec.fY.REWARD, void 0, void 0, l);
            return e.isAnimated ? (0, ec.WV)(e.url) : e.url;
        }, [n, l]);
    return (0, r.jsx)(et.D, {
        className: sx.b2,
        "aria-label": eG.intl.string(eG.t.mNK32X),
        onClick: s,
        children: (0, r.jsx)("div", {
            className: sx.Z$,
            children: (0, r.jsx)(ty.A, {
                current: t.completedCount,
                target: t.totalCount,
                strokeWidth: 9,
                segmentGap: 8,
                children: (0, r.jsx)("div", {
                    className: sx.Q$,
                    children:
                        null != a &&
                        (0, r.jsx)(J._M, {
                            id: "QuestHomeSeriesShelf_headerReward",
                            children: (e) => (0, r.jsx)("img", { ref: e, src: a, alt: "", className: sx.rl }),
                        }),
                }),
            }),
        }),
    });
}
function sS(e) {
    let { hero: t, series: s, onTaskClick: n } = e,
        l = (0, tu.wW)(),
        a = (0, X.Hv)(),
        o = i.useCallback(
            (e, t) => {
                ((0, el.r)({
                    type: er.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST,
                    adCreativeId: e,
                    questContentCTA: ed.Cy.QUEST_SERIES_LIST_ITEM,
                    surfaceId: ea.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ea.uF.QUEST_HOME_DESKTOP,
                    questContentPosition: t,
                    impressionId: l(),
                }),
                    n(e, t));
            },
            [l, n],
        ),
        c = i.useCallback(() => {
            let e = tk(s) === tF.CLAIMED,
                n = a && !e;
            if (
                ((0, el.r)({
                    type: er.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    adCreativeId: t.id,
                    relatedQuestId: s.rewardQuest.id,
                    questContentCTA: e ? ed.Cy.SHOW_REWARD : n ? ed.Cy.QUEST_ACCESS_SUSPENDED : ed.Cy.CLAIM_REWARD,
                    surfaceId: ea.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: 0,
                    impressionId: l(),
                }),
                n)
            )
                return void (0, tw.FS)();
            let r = ti.default.getCurrentUser(),
                i = (0, tm.ks)(s.rewardQuest.config) ? r?.verified === !0 : r?.hasVerifiedEmailOrPhone() === !0;
            if (!e && !i) return void (0, tD.E)();
            let o = en.A.getQuestHomeHero();
            (0, tw.Ky)({ hero: o?.id === t.id ? o : t });
        }, [t, s, l, a]);
    return (0, r.jsx)(se, { hero: t, series: s, onTaskClick: o, onClaimClick: c });
}
function sC(e) {
    let { isHighlighted: t, isDimmed: s, highlightAnimationProgress: n, highlightCount: l, ref: a, children: c } = e,
        u = i.useMemo(() => e4(t, s, n), [t, s, n]);
    return (0, r.jsxs)(e1.animated.div, {
        ref: a,
        className: o()(sx.Nr, { [sg.XB]: t, [sx.Gh]: t }),
        style: u,
        [e$]: !0,
        children: [
            t &&
                (0, r.jsx)("div", {
                    className: sg.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: sg.E4 }, l),
                }),
            c,
        ],
    });
}
function sp(e) {
    let { hero: t, series: s, isBannerLoading: n } = e,
        l = (0, eQ.C)(),
        a = (0, tM.Ay)(),
        c = a === ej.NJ8.DARK || a === ej.NJ8.ASH,
        u = (0, eV.Qm)(l),
        d = i.useRef(null),
        h = i.useRef(new Map()),
        [E, g] = i.useState(null),
        [x, f] = i.useState(0),
        [{ highlightAnimationProgress: _ }, j] = (0, e6.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: sf },
        })),
        [S] = i.useState(() => new tL.Ep());
    i.useEffect(() => () => S.stop(), [S]);
    let p = i.useCallback(
            (e) => {
                let t = h.current.get(e);
                null != t &&
                    (d.current?.scrollCardIntoView(t),
                    g(e),
                    f((e) => e + 1),
                    C.Ay.useReducedMotion ||
                        j({
                            from: { highlightAnimationProgress: 0 },
                            to: { highlightAnimationProgress: 1 },
                            reset: !0,
                        }),
                    S.start(sf, () => g(null)));
            },
            [j, S],
        ),
        N = i.useCallback(() => p(s_), [p]),
        O = (function (e) {
            switch (e) {
                case tf.l.REWARD_CODE:
                    return eG.intl.string(eG.t.UvvTv6);
                case tf.l.COLLECTIBLE:
                    return eG.intl.string(eG.t.nWBLJi);
                case tf.l.VIRTUAL_CURRENCY:
                    return eG.intl.string(eG.t["br9VB+"]);
                default:
                    return null;
            }
        })(s.rewardsConfig.rewards.at(0)?.type),
        T = s.rewardQuest.config,
        b = T.cosponsorMetadata?.name ?? T.messages.gamePublisher;
    return n
        ? (0, r.jsx)(tI, { numShelfCards: s.quests.length + 1, hasWideLeadingTile: !0, leadingTileClassName: sx.Ye })
        : (0, r.jsxs)("div", {
              className: o()(sx.kL, { [sx.iY]: (0, tQ.q)(a), [sx.gi]: c }),
              children: [
                  (0, r.jsxs)("div", {
                      className: sx.wx,
                      children: [
                          (0, r.jsx)(sj, { series: s, onClick: N }),
                          (0, r.jsxs)("div", {
                              className: sx.qd,
                              children: [
                                  (0, r.jsx)(ee.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: b,
                                  }),
                                  null != O &&
                                      (0, r.jsx)(ee.E, {
                                          variant: "display-xs",
                                          color: "text-strong",
                                          lineClamp: 1,
                                          className: sx.XD,
                                          children: O,
                                      }),
                              ],
                          }),
                          (0, r.jsx)("div", { className: sx.b4, children: (0, r.jsx)(sv, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, r.jsx)(e0, {
                      controlRef: d,
                      overflowAmount: 25,
                      maskWidth: u,
                      maskMarginMultiplier: 0.75,
                      arrowVariant: "secondary",
                      edgeFade: !0,
                      children: (0, r.jsxs)(v.B, {
                          className: tH.I2,
                          direction: "horizontal",
                          fullWidth: !1,
                          gap: 20,
                          padding: { left: 16, right: 16 },
                          children: [
                              (0, r.jsx)(eE.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e) =>
                                      (0, r.jsx)(sC, {
                                          isHighlighted: E === s_,
                                          isDimmed: null != E && E !== s_,
                                          highlightAnimationProgress: _,
                                          highlightCount: x,
                                          ref: (t) => {
                                              ((e.current = t),
                                                  null != t ? h.current.set(s_, t) : h.current.delete(s_));
                                          },
                                          children: (0, r.jsx)(sS, { hero: t, series: s, onTaskClick: p }),
                                      }),
                              }),
                              s.quests.map((e, s) =>
                                  (0, r.jsx)(
                                      eE.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: m.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: s + 1,
                                          sourceQuestContent: ea.uF.QUEST_HOME_HERO_SHELF,
                                          children: (n) =>
                                              (0, r.jsx)(sC, {
                                                  isHighlighted: E === e.id,
                                                  isDimmed: null != E && E !== e.id,
                                                  highlightAnimationProgress: _,
                                                  highlightCount: x,
                                                  ref: (t) => {
                                                      ((n.current = t),
                                                          null != t ? h.current.set(e.id, t) : h.current.delete(e.id));
                                                  },
                                                  children: (0, r.jsx)(sE, {
                                                      heroId: t.id,
                                                      quest: e,
                                                      contentPosition: s + 1,
                                                  }),
                                              }),
                                      },
                                      e.id,
                                  ),
                              ),
                          ],
                      }),
                  }),
              ],
          });
}
var sN = s(74498);
function sO() {
    return (0, r.jsx)("div", { className: sN.Np });
}
function sT(e) {
    let { heroImage: t, heroVideo: s } = e,
        n = i.useRef(null);
    (0, eg.A)(n);
    let l = i.useMemo(() => (null != s ? (0, ec.WV)(s) : null) ?? t, [s, t]);
    return (0, r.jsx)(J._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, r.jsx)(eh.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: n,
                imageAsset: {
                    alt: "",
                    className: sN.LY,
                    asset: { url: l, mimetype: (0, ec.vm)(l), isAnimated: !1 },
                    assetId: l,
                },
                videoAsset: {
                    alt: "",
                    className: sN.LY,
                    asset: { url: s, mimetype: (0, ec.vm)(s), isAnimated: !0 },
                    assetId: s,
                },
            }),
    });
}
function sb(e) {
    let { heroImage: t, heroVideo: s } = e;
    return null == s
        ? (0, r.jsxs)("div", {
              className: sN.Tv,
              children: [
                  (0, r.jsx)(sO, {}),
                  (0, r.jsx)("div", {
                      className: sN.LO,
                      children: (0, r.jsx)(J._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, r.jsx)("img", { ref: e, className: sN.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(sN.LO, sN.jx, sN.hw),
                      children: (0, r.jsx)("img", { className: sN.LY, src: t, alt: "" }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(sN.LO, sN.jx, sN.Co),
                      children: (0, r.jsx)("img", { className: sN.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: sN.Tv,
              children: [
                  (0, r.jsx)(sO, {}),
                  (0, r.jsx)("div", { className: sN.LO, children: (0, r.jsx)(sT, { heroImage: t, heroVideo: s }) }),
              ],
          });
}
function sA(e) {
    let { hero: t, hasFetchedQuests: s, hasNoAccessibleQuests: n } = e,
        l = (0, eu.WS)(),
        r = i.useRef(!1);
    return (
        i.useEffect(() => {
            let e = t.questIds;
            s &&
                null != e &&
                e.length > 0 &&
                n &&
                !r.current &&
                ((r.current = !0),
                l({
                    adContentId: t.id,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    event: ej.HAw.QUEST_HOME_HERO_MISSING_QUESTS,
                    properties: { missing_quest_ids: e },
                    sourceQuestContent: ea.uF.QUEST_HOME_HERO,
                }));
        }, [s, n, t.id, t.questIds, l]),
        null
    );
}
let sH = new Set();
function sR(e) {
    let { hero: t, hasFetchedQuests: s } = e,
        n = (0, h.bG)([ei.A], () => ei.A.quests),
        l = (0, h.bG)([ei.A], () => ei.A.isFetchingCurrentQuests),
        r = (0, h.bG)([en.A], () => en.A.getAdDecisionsForPlacement(Z.p.QUEST_HOME_BANNER_DESKTOP)[0]),
        a = (0, eu.WS)();
    return (
        i.useEffect(() => {
            if (!s || l || r?.creative?.type !== m.p.QUEST_HOME_HERO || r.creative.questHomeHero.id !== t.id) return;
            let e = r.adDecisionData?.decision_id;
            if (null == e || 0 === e.length || sH.has(e)) return;
            (sH.size >= 5 && sH.clear(), sH.add(e));
            let i = t.questIds ?? [],
                o = [],
                c = [];
            for (let e of i) n.has(e) ? o.push(e) : c.push(e);
            a({
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                event: ej.HAw.QUEST_HOME_HERO_QUESTS_COUNT,
                properties: {
                    expected_quest_ids: i,
                    present_quest_ids: o,
                    missing_quest_ids: c,
                    expected_quest_count: i.length,
                    present_quest_count: o.length,
                    missing_quest_count: c.length,
                },
                sourceQuestContent: ea.uF.QUEST_HOME_HERO,
            });
        }, [t, s, l, n, r, a]),
        null
    );
}
function sI(e) {
    let { hero: t, onQuestCtaClick: s, isBannerLoading: n } = e,
        l = (0, h.bG)([ei.A], () => ei.A.quests),
        a = (0, h.bG)([ei.A], () => ei.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, X.t9)(t),
        d = (0, X.L0)(t),
        { dismissQuestHomeHeroContent: E } = (0, eN.I)();
    i.useEffect(() => {
        E();
    }, [E]);
    let g = i.useMemo(() => t.questIds?.filter((e) => l.has(e)) ?? [], [l, t.questIds]),
        _ = g[0],
        { enabled: j } = eo.Ay.useConfig({ location: tv.rE.QUEST_HOME_HERO });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eE.Z, {
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                questContent: ea.uF.QUEST_HOME_HERO,
                sourceQuestContent: ea.uF.QUEST_HOME_HERO,
                children: (e, l) =>
                    (0, r.jsxs)("div", {
                        className: sN.vN,
                        children: [
                            (0, r.jsx)(sA, { hero: t, hasFetchedQuests: a, hasNoAccessibleQuests: 0 === g.length }),
                            (0, r.jsx)(sR, { hero: t, hasFetchedQuests: a }),
                            (0, r.jsx)(ep, {
                                ref: (t) => {
                                    e.current = n ? null : t;
                                },
                                adContentId: t.id,
                                className: o()({ [sN.lX]: n, [sN.UI]: null != d }),
                                topContent: (0, r.jsxs)(v.B, {
                                    direction: "horizontal",
                                    justify: "space-between",
                                    align: "start",
                                    children: [
                                        null != t.sponsorImage &&
                                            (0, r.jsx)(J._M, {
                                                id: "QuestHomeHeroBackground_sponsorImage",
                                                children: (e) =>
                                                    (0, r.jsx)("img", {
                                                        ref: e,
                                                        src: t.sponsorImage,
                                                        alt: "",
                                                        className: sN.wm,
                                                    }),
                                            }),
                                        (0, r.jsx)(ee.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: sN.yu,
                                            children: eG.intl.string(eG.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    j &&
                                    (0, r.jsx)(et.D, {
                                        tag: "div",
                                        className: sN.fj,
                                        "aria-label": t.cta.buttonLabel,
                                        onClick: () => {
                                            (0, em._Q)(
                                                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                                                {
                                                    content: ea.uF.QUEST_HOME_HERO_BANNER,
                                                    ctaContent: ed.Cy.OPEN_GAME_LINK,
                                                    impressionId: l.current?.getId(),
                                                    sourceQuestContent: ea.uF.QUEST_HOME_HERO,
                                                },
                                            );
                                        },
                                    }),
                                buttons: (0, r.jsxs)(x.e, {
                                    children: [
                                        (0, r.jsx)(f.$, {
                                            onClick: () => {
                                                (0, em._Q)(
                                                    {
                                                        adContentId: t.id,
                                                        adCreativeType: m.p.QUEST_HOME_HERO,
                                                        cta: t.cta,
                                                    },
                                                    {
                                                        content: ea.uF.QUEST_HOME_HERO,
                                                        ctaContent: ed.Cy.OPEN_GAME_LINK,
                                                        impressionId: l.current?.getId(),
                                                        sourceQuestContent: ea.uF.QUEST_HOME_HERO,
                                                    },
                                                );
                                            },
                                            size: "md",
                                            text: t.cta.buttonLabel,
                                            variant: "overlay-primary",
                                        }),
                                        !u &&
                                            null == d &&
                                            null != _ &&
                                            (0, r.jsx)(f.$, {
                                                onClick: () => {
                                                    (s(_),
                                                        (0, el.r)({
                                                            type: er.F.CLICK_INTERNAL,
                                                            adCreativeType: m.p.QUEST_HOME_HERO,
                                                            adCreativeId: t.id,
                                                            questContentCTA: ed.Cy.VIEW_QUESTS,
                                                            surfaceId: ea.uF.QUEST_HOME_HERO,
                                                            sourceQuestContent: ea.uF.QUEST_HOME_HERO,
                                                        }));
                                                },
                                                size: "md",
                                                text: eG.intl.string(eG.t["th2+0j"]),
                                                variant: "color-mix",
                                            }),
                                    ],
                                }),
                                background: (0, r.jsx)(sb, { heroImage: t.heroImage, heroVideo: t.heroVideo }),
                            }),
                        ],
                    }),
            }),
            null != d
                ? (0, r.jsx)(sp, { hero: t, series: d, isBannerLoading: n })
                : u && (0, r.jsx)(tR, { hero: t, isBannerLoading: n, shelfQuests: c, onQuestCtaClick: s }),
        ],
    });
}
function sL() {
    return (0, r.jsx)("div", { className: o()(eS.iE, eS.FG, eS.B3), children: (0, r.jsx)(es.y, {}) });
}
var sQ = s(201805),
    sM = s(73153);
s(667532);
var sy = s(890497),
    sU = s(663417),
    sF = s(624479),
    sk = s(416052),
    sD = s(417098);
function sw(e) {
    let { error: t } = e,
        s = t.getAnyErrorMessage();
    return (0, r.jsx)(sD.$T, {
        color: sD.Hv.DANGER,
        children: (0, r.jsx)("div", { children: null != s ? s : eG.intl.string(eG.t.ZErSg5) }),
    });
}
var sP = s(602853),
    sq = s(817281),
    sB = s(688810),
    sW = s(332132),
    sV = s(413599),
    sG = s(912875);
let sz = function () {
    let { analyticsLocations: e } = (0, sB.Ay)(),
        t = (0, h.bG)([sV.A], () => sV.A.theme),
        s = i.useRef(null);
    i.useEffect(() => {
        null == s.current && (s.current = t);
    }, [t]);
    let n = (0, sP.r)(e8.A.colors.BACKGROUND_BASE_LOW, ej.NJ8.LIGHT),
        l = (0, sP.r)(e8.A.colors.BACKGROUND_BASE_LOW, ej.NJ8.DARK),
        a = (0, sP.r)(e8.A.colors.BACKGROUND_BASE_LOW, ej.NJ8.ONYX),
        o = i.useMemo(
            () => [
                { theme: ej.NJ8.LIGHT, label: eG.t.K2sFfo, color: n.hex() },
                { theme: ej.NJ8.DARK, label: eG.t.b8Cei3, color: l.hex() },
                { theme: ej.NJ8.ONYX, label: eG.t.Do4ZJx, color: a.hex() },
            ],
            [n, l, a],
        ),
        c = i.useCallback(
            (t) => {
                ((0, sW.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, sq.u_)({ theme: t }));
            },
            [e],
        ),
        u = i.useCallback(() => {
            null != s.current && c(s.current);
        }, [c]);
    return (0, r.jsx)("div", {
        className: sG.N,
        children: (0, r.jsxs)("div", {
            className: sG.t7,
            children: [
                o.map((e) =>
                    (0, r.jsxs)(
                        et.D,
                        {
                            tag: "div",
                            className: sG.Du,
                            onClick: () => c(e.theme),
                            "aria-label": eG.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, r.jsx)("div", {
                                    className: `${sG.WT} ${t === e.theme ? sG.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, r.jsx)("span", { className: sG.i, children: eG.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, r.jsx)(ew.K, {
                    onClick: u,
                    "aria-label": eG.intl.string(eG.t.yBZMsQ),
                    icon: sU.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var s$ = s(219354);
let sK = function (e) {
    let { questId: t, setQuestId: s, quest: n, refreshQuest: l } = e,
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = i.useRef(null),
        m = (0, X.pT)(),
        E = (0, h.bG)([ei.A], () => (null != t ? ei.A.getFetchQuestPreviewError(t) : null), [t]),
        g = (0, h.bG)([ei.A], () => null != t && ei.A.isFetchingQuestPreview(t), [t]),
        _ = i.useMemo(() => {
            let e = m.map((e) => ({
                id: e.id,
                label: `${e.config?.messages?.questName ?? e.id} (${e.id})`,
                value: e.id,
            }));
            return (null == t || e.some((e) => e.value === t) || e.unshift({ id: t, label: t, value: t }), e);
        }, [m, t]),
        v = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, t2.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        j = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, t2.UZ)(t);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        S = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    let e = Math.random();
                    await (0, t2.Yb)(t, e);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        C = i.useCallback(
            (e) => {
                (0, V.uJ)(e) || null == s || s(e);
            },
            [s],
        );
    return (0, r.jsxs)("div", {
        className: s$.Fr,
        children: [
            (0, r.jsx)("div", {
                children: (0, r.jsx)("div", {
                    className: s$.Br,
                    children: (0, r.jsxs)("div", {
                        className: s$.bo,
                        children: [
                            (0, r.jsx)(sz, {}),
                            (0, r.jsxs)("div", {
                                className: s$.b8,
                                children: [
                                    (0, r.jsx)(
                                        sy.Z,
                                        {
                                            selectionMode: "single",
                                            label: "Quest ID",
                                            hideLabel: !0,
                                            options: _,
                                            value: t,
                                            onSelectionChange: C,
                                            placeholder: eG.intl.string(eG.t.Zw8jxn),
                                            clearable: !0,
                                            customMatchSorter: (e, t) => {
                                                if ((0, V.uJ)(t?.trim())) return e;
                                                let s = e.filter(
                                                    (e) =>
                                                        e.label.toLowerCase().includes(t.toLowerCase()) ||
                                                        e.value.toLowerCase().includes(t.toLowerCase()),
                                                );
                                                return 0 === s.length && "" !== t.trim()
                                                    ? [{ label: t.trim(), value: t.trim() }]
                                                    : s;
                                            },
                                        },
                                        `${t}-${n?.config?.messages?.questName ?? ""}`,
                                    ),
                                    (0, r.jsx)(ew.K, {
                                        onClick: l,
                                        "aria-label": eG.intl.string(eG.t.wzzjk9),
                                        icon: sU.RefreshIcon,
                                        loading: g,
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            }),
            null != t &&
                null != n &&
                (0, r.jsx)("div", {
                    className: s$.in,
                    children: (0, r.jsxs)(x.e, {
                        className: s$.xv,
                        children: [
                            (0, r.jsx)(f.$, {
                                onClick: v,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: eG.intl.string(eG.t.jQEfRT),
                            }),
                            (0, r.jsx)(f.$, {
                                onClick: j,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: eG.intl.string(eG.t.taqkwK),
                            }),
                            (0, r.jsx)(f.$, {
                                onClick: S,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: eG.intl.string(eG.t.cKSLr4),
                            }),
                            (0, r.jsx)(tZ.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        className: s$.PP,
                                        children: (0, r.jsx)("div", {
                                            className: s$.sH,
                                            children: (0, r.jsx)(sk.A, {
                                                value: tj.Sb.QUEST_PREVIEW_TOOL_2(t),
                                                text: eG.intl.string(eG.t.WqhZss),
                                                autoFocus: !0,
                                            }),
                                        }),
                                    }),
                                children: (e) =>
                                    (0, r.jsx)(ew.K, {
                                        ...e,
                                        buttonRef: d,
                                        onClick: () => u(!c),
                                        "aria-label": eG.intl.string(eG.t.rNGQfD),
                                        icon: sF.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != E ? (0, r.jsx)(sw, { error: E }) : null,
            g ? (0, r.jsx)(es.y, {}) : null,
        ],
    });
};
var sY = s(95362),
    sX = s(761508),
    sJ = s(425069);
function sZ() {
    return (0, r.jsx)("div", { className: sJ.y });
}
var s0 = s(834615),
    s1 = s(34665);
let s4 = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s1.B0,
            children: [
                (0, r.jsx)(ef.D, {
                    className: s1.R_,
                    variant: "heading-sm/semibold",
                    children: eG.intl.string(eG.t.L2mlUb),
                }),
                (0, r.jsx)(eE.R, {
                    questOrQuests: t,
                    questContent: ea.uF.ACTIVITY_PANEL,
                    sourceQuestContent: ea.uF.ACTIVITY_PANEL,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            ref: (t) => {
                                e.current = t;
                            },
                            children: (0, r.jsx)(s0.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var s2 = s(66246),
    s5 = s(717695),
    s8 = s(466209),
    s6 = s(83978);
let s3 = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s8.wp,
            children: [
                (0, r.jsx)(ef.D, {
                    className: s8.Oo,
                    variant: "heading-sm/semibold",
                    children: eG.intl.string(eG.t.rjVPdM),
                }),
                (0, r.jsx)("div", {
                    className: s8.RE,
                    children: (0, r.jsx)("div", {
                        className: s8.Z,
                        children: (0, r.jsx)("div", {
                            className: s6.C3,
                            children: (0, r.jsx)(s5.A, {
                                children: (0, r.jsx)(J.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: m.p.QUEST,
                                    children: (0, r.jsx)(s2.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var s7 = s(425887);
function s9(e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s1.B0,
            children: [
                (0, r.jsx)(ef.D, {
                    className: s1.R_,
                    variant: "heading-sm/semibold",
                    children: eG.intl.string(eG.t.gWinpQ),
                }),
                (0, r.jsx)("div", {
                    className: s1.YT,
                    children: (0, r.jsx)(s7.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var ne = s(632623),
    nt = s(622409);
let ns = function (e) {
    let { questId: t } = e;
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s1.B0,
            children: [
                (0, r.jsx)(ef.D, { variant: "heading-sm/semibold", children: eG.intl.string(eG.t.IcljUu) }),
                (0, r.jsx)("div", {
                    className: nt.wu,
                    children: (0, r.jsx)("span", { className: nt.cy, children: eG.intl.string(eG.t.q97mEu) }),
                }),
                (0, r.jsx)("div", {
                    className: nt.oU,
                    children: (0, r.jsx)("div", {
                        className: nt.zx,
                        children: (0, r.jsx)("div", {
                            className: nt.Lj,
                            children: (0, r.jsx)("div", {
                                className: nt.n0,
                                children: (0, r.jsx)(ne.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nn = s(862253);
function nl(e) {
    let { quest: t, isFeatured: s } = e;
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s1.B0,
            children: [
                (0, r.jsx)(ef.D, {
                    className: s1.R_,
                    variant: "heading-sm/semibold",
                    children: s ? eG.intl.string(eG.t.AzkvWe) : eG.intl.string(eG.t["5wnpF3"]),
                }),
                (0, r.jsx)(nn.Ay, {
                    className: s1.d,
                    quest: t,
                    questContent: ea.uF.QUEST_HOME_DESKTOP,
                    contentPosition: 0,
                    rowIndex: 0,
                    sourceQuestContent: ea.uF.INTERNAL_PREVIEW_TOOL,
                }),
            ],
        }),
    });
}
var nr = s(97808),
    ni = s(778712),
    na = s(87664),
    no = s(427262),
    nc = s(198525),
    nu = s(381351);
let nd = function (e) {
    let { quest: t } = e,
        [s, n] = i.useState(!1),
        l = i.useRef(null),
        a = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        c = no.Ay.useName(a),
        u = (0, na.A)(a?.id),
        d = i.useCallback(
            (e) =>
                (0, r.jsx)(nc.default, {
                    name: c,
                    quest: t,
                    memberListItemRef: l,
                    applicationStream: u,
                    ...e,
                    closePopout: () => {
                        n(!1);
                    },
                }),
            [t, u, c],
        );
    return (0, r.jsx)("div", {
        className: s1.x3,
        children: (0, r.jsxs)("div", {
            className: s1.B0,
            children: [
                (0, r.jsx)(ef.D, {
                    className: nu.R_,
                    variant: "heading-sm/semibold",
                    children: eG.intl.string(eG.t.jY7Zxg),
                }),
                (0, r.jsx)("div", { className: nu.$Q, children: eG.intl.string(eG.t.q3hbne) }),
                (0, r.jsx)("div", {
                    className: nu.k0,
                    children: (0, r.jsx)(tZ.Y, {
                        targetElementRef: l,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: s,
                        onRequestClose: () => n(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: tZ.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, r.jsx)("div", {
                                ref: l,
                                className: o()(nu.Tn, { [nu.wH]: s }),
                                children: (0, r.jsx)(et.D, {
                                    onClick: () => n(!s),
                                    tabIndex: 0,
                                    children: (0, r.jsxs)("div", {
                                        className: nu.lm,
                                        children: [
                                            (0, r.jsx)(nr.eu, {
                                                size: ni._3.SIZE_32,
                                                src: a?.getAvatarURL(void 0, 32),
                                                status: ej.clD.ONLINE,
                                                "aria-label": a?.username,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: nu.Fj,
                                                children: [
                                                    (0, r.jsx)(ee.E, {
                                                        variant: "body-md/semibold",
                                                        color: "text-strong",
                                                        children: c,
                                                    }),
                                                    (0, r.jsx)(ee.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: eG.intl.string(eG.t.b9w3bO),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                }),
                            }),
                    }),
                }),
            ],
        }),
    });
};
function nm(e) {
    let { questId: t, selectedSections: s } = e,
        n = (0, h.bG)([ei.A], () => ei.A.getQuest(t));
    if (null != (0, h.bG)([ei.A], () => ei.A.getFetchQuestPreviewError(t)) || null == n) return null;
    function l(e) {
        return null == s || 0 === s.length || s.includes(e);
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            l("quest_bar") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(s3, { quest: n }), (0, r.jsx)(sZ, {})] }),
            l("home_card") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nl, { quest: n }), (0, r.jsx)(sZ, {})] }),
            l("share_embed") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(ns, { questId: n.id }), (0, r.jsx)(sZ, {})] }),
            l("channel_call_header") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(s9, { quest: n }), (0, r.jsx)(sZ, {})] }),
            l("members_list") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nd, { quest: n }), (0, r.jsx)(sZ, {})] }),
            l("activity_panel") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(s4, { quest: n }), (0, r.jsx)(sZ, {})] }),
        ],
    });
}
var nh = s(875696);
function nE(e) {
    let { children: t, selectedSections: s = [], onSectionSelect: n, controls: l, className: a } = e,
        c = [
            { value: "quest_bar", label: eG.intl.string(eG.t.rjVPdM) },
            { value: "home_card", label: eG.intl.string(eG.t["5wnpF3"]) },
            { value: "share_embed", label: eG.intl.string(eG.t["D/gSWS"]) },
            { value: "channel_call_header", label: eG.intl.string(eG.t.gWinpQ) },
            { value: "members_list", label: eG.intl.string(eG.t.wpYima) },
            { value: "activity_panel", label: eG.intl.string(eG.t.L2mlUb) },
        ],
        u = 0 === s.length || s.length === c.length,
        d = i.useMemo(() => (u ? "all" : 1 === s.length ? s[0] : "all"), [s, u]);
    return (0, r.jsx)(sY.Ip, {
        className: o()(nh.kL, a),
        orientation: "auto",
        children: (0, r.jsxs)("div", {
            className: nh.qE,
            children: [
                (0, r.jsx)(ef.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: eG.intl.string(eG.t.BDUDau),
                }),
                (0, r.jsx)("div", { className: nh.pf, children: l }),
                (0, r.jsxs)(sX.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        n?.(e);
                    },
                    children: [
                        (0, r.jsx)(sX.V.Item, { id: "all", children: eG.intl.string(eG.t.Y9DnPa) }),
                        c.map((e) => (0, r.jsx)(sX.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, r.jsx)("div", { className: nh.tZ, children: (0, r.jsx)("div", { className: nh.Qs, children: t }) }),
            ],
        }),
    });
}
let ng = function (e) {
    let { questId: t, className: s } = e,
        { questId: n, setQuestId: l } = (function (e) {
            let t = (0, c.W6)(),
                { search: s } = (0, c.zy)(),
                n = i.useMemo(() => new URLSearchParams(s).get(X.L1.QUEST_ID) ?? e, [s, e]),
                l = i.useCallback(
                    (e) => {
                        if (e === n) return;
                        let s = new URLSearchParams();
                        (s.set(X.L1.TAB, X.NC.PREVIEW_TOOL),
                            s.set(X.L1.QUEST_ID, e),
                            t.push(`${ej.BVt.QUEST_HOME}?${s.toString()}`));
                    },
                    [t, n],
                );
            return { questId: n, setQuestId: l };
        })(t),
        a = (0, h.bG)([ei.A], () => (null != n ? ei.A.getQuest(n) : void 0), [n]),
        o = (0, h.bG)([ei.A], () => (null != n ? ei.A.getQuestLoadedViaPreview(n) : null), [n]);
    (i.useEffect(() => {
        null != n &&
            (0, t2.dQ)(n).then(() => {
                (0, t2.Gt)(n);
            });
    }, [n]),
        i.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === n && (0, t2.dQ)(n);
            }
            return (
                sM.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    sM.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [n]));
    let [u, d] = i.useState([]);
    return (0, r.jsx)(nE, {
        className: s,
        controls: (0, r.jsx)(sK, {
            questId: n,
            setQuestId: l,
            quest: a,
            refreshQuest: function () {
                null != n && (0, t2.dQ)(n);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: o?.id != null ? (0, r.jsx)(nm, { questId: o?.id, selectedSections: u }) : null,
    });
};
var nx = s(203879),
    nf = s(167417),
    n_ = s(783977),
    nv = s(305866),
    nj = s(915089),
    nS = s(255604);
function nC(e) {
    let { children: t, id: s } = e;
    return (0, r.jsx)(ee.E, { className: nS.g, color: "text-subtle", id: s, variant: "body-sm/semibold", children: t });
}
let np = function (e) {
    let { children: t, renderPopout: s } = e,
        n = (0, nj.GV)(),
        l = i.useRef(null);
    return (0, r.jsx)(tZ.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, r.jsx)(nv.l, { className: nS.S, "aria-labelledby": n, children: s(e, n) }),
        scrollBehavior: "close",
        targetElementRef: l,
        children: (e) => t(e, l),
    });
};
var nN = s(368884);
let nO = function (e) {
    let { onChange: t, selectedFilters: s } = e,
        n = (0, X.Nb)(),
        l = i.useCallback(
            (e) => (n) => {
                let l = e.filter((e) => n.includes(e.filter));
                t([...s.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [s, t],
        );
    return (0, r.jsx)(np, {
        renderPopout: (e, a) => {
            let { closePopout: o } = e;
            return (0, r.jsxs)("div", {
                children: [
                    n.map((e, t) => {
                        let n = e.options.map((e) => ({ label: (0, td.up)(e.filter), value: e.filter })),
                            o = s.filter((t) => e.options.some((e) => e.filter === t.filter)).map((e) => e.filter),
                            c = 0 === t ? a : `${a}-${t}`;
                        return (0, r.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    t > 0 && (0, r.jsx)("hr", { className: nN.B }),
                                    (0, r.jsx)(nC, { id: c, children: e.heading }),
                                    (0, r.jsx)(nf.$, {
                                        "aria-labelledby": c,
                                        options: n,
                                        selectedValues: o,
                                        onChange: l(e.options),
                                    }),
                                ],
                            },
                            t,
                        );
                    }),
                    (0, r.jsx)("hr", { className: nN.B }),
                    (0, r.jsx)("div", {
                        className: nN.W,
                        children: (0, r.jsx)(f.$, {
                            fullWidth: !0,
                            onClick: () => {
                                (t([]), o());
                            },
                            size: "sm",
                            text: eG.intl.string(eG.t.VkKicb),
                            variant: "secondary",
                        }),
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, r.jsx)(f.$, {
                ...e,
                buttonRef: t,
                size: "sm",
                text: eG.intl.formatToPlainString(eG.t.CEfkXl, { numSelectedFilters: s.length }),
                icon: n_.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var nT = s(771871),
    nb = s(715482);
let nA = function (e) {
    let { onChange: t, selectedSortMethod: s } = e,
        n = i.useCallback(
            (e) => {
                t(e);
            },
            [t],
        ),
        l = (0, h.bG)([C.Ay], () => C.Ay.keyboardModeEnabled),
        a = (0, X.XD)(),
        o = i.useMemo(() => a.map((e) => ({ name: e.label, value: e.value })), [a]);
    return (0, r.jsx)(np, {
        renderPopout: (e, t) => {
            let { closePopout: i } = e;
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(nC, { id: t, children: eG.intl.string(eG.t.tZXJIS) }),
                    (0, r.jsx)(nT.z, {
                        "aria-labelledby": t,
                        options: o,
                        onChange: (e) => {
                            (n(e), l || i());
                        },
                        value: s,
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, r.jsx)(f.$, {
                ...e,
                "aria-label": eG.intl.formatToPlainString(eG.t.lPlIMo, { selected: (0, td.Js)(s) }),
                buttonRef: t,
                size: "sm",
                text: (0, td.Js)(s),
                icon: nb.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var nH = s(710969),
    nR = s(858899);
function nI() {
    let e = i.useRef(null);
    return {
        showToast: i.useCallback((t) => {
            e.current !== t &&
                ((0, nR.P0)({ text: eG.intl.string(eG.t["5ABf1w"]), variant: "critical" }),
                eM.default.track(ej.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function nL(e, t, s) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, r] = i.useState(null),
        a = i.useCallback(() => {
            var l;
            r(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(n, Math.floor((l + s) / (t + s))))));
        }, [r, t, s, n, e]);
    return ((0, eD.g)(e, a, [t, s], { fireOnMount: !0 }), l);
}
var nQ = s(768497);
let nM = 4 * to.A.Millis.SECOND;
function ny(e) {
    let { children: t, tileMinWidth: s, gridGap: n } = e,
        l = i.useRef(null),
        a = nL(l, s, n);
    return (0, r.jsx)("div", {
        className: nQ.kL,
        ref: l,
        style: { "--custom-min-quest-tile-width": `${s}px`, "--custom-quest-grid-gap": `${n}px` },
        children: null !== a && t(a),
    });
}
function nU(e) {
    let {
            quests: t,
            excludedQuests: s,
            isFetching: n,
            hasFetched: l,
            hasFiltersApplied: a = !1,
            onClearFilters: u,
            ref: d,
        } = e,
        m = (0, c.zy)(),
        { showToast: h } = nI(),
        E = i.useRef(null),
        [g, x] = i.useState(null),
        [f, _] = i.useState(0),
        [{ highlightAnimationProgress: v }, j] = (0, e6.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: nM },
        })),
        S = i.useCallback(
            (e) => {
                if ((n && 0 === t.length) || !l) return !1;
                let r = (0, nH.vc)(e, t, s);
                return null == r ? (h(e), !1) : (x(r.id), _((e) => e + 1), !0);
            },
            [t, s, n, h, l],
        );
    return (i.useImperativeHandle(d, () => ({ scrollToQuest: S }), [S]),
    i.useLayoutEffect(() => {
        if (0 === m.hash.length) {
            E.current = null;
            return;
        }
        !n && l && m !== E.current && S(m.hash.slice(1)) && (E.current = m);
    }, [m, n, l, S]),
    i.useLayoutEffect(() => {
        if (null == g) return;
        let e = document.getElementById(`quest-tile-${g}`);
        null != e &&
            (e.scrollIntoView({ behavior: "smooth", block: "center" }),
            j({
                from: { highlightAnimationProgress: 0 },
                to: { highlightAnimationProgress: 1 },
                reset: !0,
                onRest: (e) => {
                    e.cancelled || x(null);
                },
            }));
    }, [g, f, j]),
    n && 0 === t.length)
        ? (0, r.jsx)(es.y, { className: nQ.u1 })
        : 0 === t.length
          ? (0, r.jsxs)("div", {
                className: nQ.y7,
                children: [
                    (0, r.jsx)(ef.D, {
                        variant: "heading-xl/semibold",
                        children: eG.intl.string(a ? eG.t.PBfFnx : eG.t.NqFP6z),
                    }),
                    (0, r.jsx)(ee.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: a ? eG.intl.format(eG.t.LdYS1H, { onClick: u }) : eG.intl.string(eG.t.LhD4yH),
                    }),
                ],
            })
          : (0, r.jsx)(ny, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, s) => {
                        let n = Math.floor(s / e),
                            l = g === t.id,
                            i = null != g && !l;
                        return (0, r.jsxs)(
                            e1.animated.div,
                            {
                                className: o()({ [sg.XB]: l }),
                                style: e4(l, i, v),
                                children: [
                                    l &&
                                        (0, r.jsx)("div", {
                                            className: sg.OA,
                                            "aria-hidden": !0,
                                            children: (0, r.jsx)("div", { className: sg.E4 }, f),
                                        }),
                                    (0, r.jsx)(nn.Ay, {
                                        quest: t,
                                        questContent: ea.uF.QUEST_HOME_DESKTOP,
                                        contentPosition: s,
                                        rowIndex: n,
                                        className: nQ.d,
                                        sourceQuestContent: ea.uF.QUEST_HOME_DESKTOP,
                                    }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var nF = s(458518),
    nk = s(349095);
let nD = [],
    nw = X.L1.SORT,
    nP = X.L1.FILTER;
function nq(e) {
    let t,
        s,
        n,
        l,
        { GridComponent: a = nU, ref: o, ...u } = e,
        d = i.useRef(null),
        [m, h] =
            ((t = (0, nF.o)()),
            (s = (0, c.W6)()),
            (n = i.useRef(null)),
            (l = i.useCallback(
                (e) => {
                    let l = new URLSearchParams(n.current ?? t);
                    for (let [t, s] of Object.entries(e)) null == s ? l.delete(t) : l.set(t, s);
                    ((n.current = l),
                        s.replace({ search: l.toString() }),
                        Promise.resolve().then(() => {
                            n.current = null;
                        }));
                },
                [t, s],
            )),
            [t, l]),
        E = i.useMemo(() => {
            var e;
            return (
                (e = m.get(nw)),
                ((0, V.uJ)(e) ? null : (Object.values(tv.kL).find((t) => t === e) ?? null)) ?? tv.kL.SUGGESTED
            );
        }, [m]),
        g = i.useMemo(
            () =>
                (function (e) {
                    if ((0, V.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tv.WQ)(e))
                        .filter(ey.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(nP)) ?? nD,
            [m],
        ),
        x = i.useCallback(
            (e) => {
                h({ [nw]: e });
            },
            [h],
        ),
        f = i.useCallback(
            (e) => {
                h({
                    [nP]:
                        0 === e.length
                            ? null
                            : e
                                  .map((e) => {
                                      let { filter: t } = e;
                                      return t;
                                  })
                                  .join(","),
                });
            },
            [h],
        ),
        {
            quests: _,
            excludedQuests: v,
            isFetchingCurrentQuests: j,
            hasFetched: S,
        } = (0, X.Qh)(
            X.NC.ALL,
            i.useMemo(() => ({ sortMethod: E, filters: g, removeExpiredQuests: !0 }), [E, g]),
        ),
        C = i.useCallback(() => {
            f(nD);
        }, [f]),
        p = i.useRef(null),
        N = i.useRef(null),
        O = (0, c.zy)(),
        T = (0, c.W6)();
    return (
        i.useEffect(() => {
            "" !== O.hash &&
                null != p.current &&
                null != N.current &&
                (E !== p.current || g !== N.current) &&
                T.replace({ ...O, hash: void 0 });
        }, [E, g, O, T]),
        i.useEffect(() => {
            p.current = E;
        }, [E]),
        i.useEffect(() => {
            N.current = g;
        }, [g]),
        (0, X.$P)({ selectedSortMethod: E, selectedFilters: g, numQuestsVisible: _.length }),
        i.useImperativeHandle(
            o,
            () => ({
                scrollToQuest: (e) => {
                    (C(),
                        x(tv.kL.SUGGESTED),
                        requestAnimationFrame(() => {
                            d.current?.scrollToQuest(e);
                        }));
                },
            }),
            [C, x],
        ),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)("div", {
                    className: nk.M,
                    children: [
                        (0, r.jsx)(ef.D, { variant: "heading-lg/medium", children: eG.intl.string(eG.t.giYD00) }),
                        (0, r.jsxs)("div", {
                            className: nk.N,
                            children: [
                                (0, r.jsx)(nA, { onChange: x, selectedSortMethod: E }),
                                (0, r.jsx)(nO, { onChange: f, selectedFilters: g }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsx)(a, {
                    ref: d,
                    quests: _,
                    excludedQuests: v,
                    isFetching: j,
                    hasFetched: S,
                    hasFiltersApplied: g.length > 0,
                    onClearFilters: C,
                }),
            ],
        })
    );
}
var nB = s(575593),
    nW = s(462887),
    nV = s(765671),
    nG = s(162232),
    nz = s(426110),
    n$ = s(734736),
    nK = s(303136),
    nY = s(842245);
let nX = function (e) {
    let { assetUrl: t, className: s, isAnimated: n = !1, questName: l } = e,
        i = t + "?format=webp";
    return (0, r.jsx)("div", {
        className: o()(nY.k, s),
        children: n
            ? (0, r.jsx)(nK.A, {
                  preload: "auto",
                  className: nY.L,
                  fallbackImage: i,
                  children: (0, r.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, r.jsx)("img", { className: nY.L, src: i, alt: l }),
    });
};
var nJ = s(57718),
    nZ = s(966354);
let n0 = (0, i.memo)(function (e) {
    let { quest: t } = e,
        [s, n] = (0, i.useState)(!1),
        [l, a] = (0, i.useState)(24),
        [c, u] = (0, i.useState)(!1),
        d = (0, i.useRef)(null),
        m = (0, i.useRef)(null),
        E = (0, i.useRef)(null),
        g = (0, h.bG)([ti.default], () => ti.default.getCurrentUser()),
        { ref: x, height: f = 0 } = (0, nV.Ay)(),
        _ = (0, tM.Ay)(),
        v = (0, X.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        j = t.userStatus?.claimedTier ?? 0,
        S = t.config.rewards[j],
        C = S?.type === tf.l.FRACTIONAL_PREMIUM,
        p = S?.type === tf.l.COLLECTIBLE,
        N = S?.type === tf.l.VIRTUAL_CURRENCY,
        O = (0, nz.Pk)(t),
        T = S?.collectibleProduct?.items?.[0],
        b = T?.type === nB.R.AVATAR_DECORATION ? T : null,
        A = i.useMemo(
            () =>
                null == S
                    ? null
                    : !0 === N && t.userStatus?.orbQuantityClaimed != null
                      ? eG.intl.format(eG.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : S.name,
            [S, N, t],
        );
    (0, nV.i4)(d, (e) => {
        let { height: t } = e;
        if (!p || null == t || null == m.current || null == d.current || null == E.current) return;
        let s = d.current.getBoundingClientRect(),
            n = m.current.getBoundingClientRect(),
            l = E.current.getBoundingClientRect();
        a((n.top - s.top - l.height) / 2);
    });
    let R = (0, nW.M)(_),
        I = i.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        L = i.useMemo(() => (0, ec.tW)(t, ec.fY.REWARD, void 0, void 0, O), [t, O]),
        Q = s ? f + 8 : 0,
        { content_position: M, row_index: y, ...U } = (0, ed.fF)(ea.uF.TROPHY_CASE_CARD);
    function F() {
        (n(!0), eM.default.track(ej.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function k() {
        n(!1);
    }
    function D(e) {
        (u(!0), eM.default.track(ej.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == S || c
        ? null
        : (0, r.jsx)(e3.vN, {
              children: (0, r.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: k,
                  onMouseEnter: F,
                  onMouseLeave: k,
                  className: o()(nZ.kL, { [nZ.yo]: s }),
                  children: [
                      null != g &&
                          p &&
                          null != b &&
                          (0, r.jsx)("div", {
                              ref: E,
                              className: nZ.FX,
                              style: { top: l },
                              children: (0, r.jsx)(nG.A, {
                                  avatarDecorationOverride: b,
                                  user: g,
                                  guildId: null,
                                  animateOnHover: !s,
                              }),
                          }),
                      C
                          ? (0, r.jsx)(n$.A, { className: nZ.Sl })
                          : N
                            ? (0, r.jsx)(nX, {
                                  className: nZ.Sl,
                                  isAnimated: s,
                                  questName: t.config.messages.questName,
                                  assetUrl: L.url,
                              })
                            : L.isAnimated
                              ? (0, r.jsx)(H.A, {
                                    className: nZ.JU,
                                    autoPlay: !1,
                                    children: (0, r.jsx)("source", {
                                        src: L.url,
                                        type: L.mimetype ?? void 0,
                                        onError: () => D(L.url),
                                    }),
                                })
                              : (0, r.jsx)("img", {
                                    className: nZ.Sl,
                                    src: L.url,
                                    alt: t.config.messages.questName,
                                    onError: () => D(L.url),
                                }),
                      (0, r.jsx)("div", { className: o()(nZ.Lw, { [nZ.en]: R, [nZ.So]: !R }) }),
                      (0, r.jsx)("div", {
                          ref: m,
                          className: nZ.r$,
                          style: { transform: `translateY(-${Q}px)` },
                          children: (0, r.jsx)(nJ.Ay, {
                              logotypeClassName: o()(nZ.wm, { [nZ.A0]: I }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          ref: x,
                          className: nZ.zH,
                          children: [
                              (0, r.jsx)(ef.D, {
                                  className: nZ.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: eG.intl.format(eG.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, r.jsx)(ee.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: eG.intl.format(eG.t["kXVcV+"], { reward: A, claimedDate: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var n1 = s(396478);
function n4(e) {
    let { onClick: t } = e,
        n = (0, tM.Ay)();
    return (0, r.jsxs)(n1.pp, {
        theme: n,
        children: [
            (0, r.jsx)(n1.G8, { lightSrc: s(826223), darkSrc: s(317017), width: 415, height: 200 }),
            (0, r.jsx)(n1.SG, { note: eG.intl.format(eG.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var n2 = s(178093);
function n5(e) {
    let { onSelectTab: t, className: s } = e,
        { claimedQuests: n, isFetchingClaimedQuests: l } = (0, X.Iq)();
    return l && 0 === n.length
        ? (0, r.jsx)(es.y, { className: n2.u })
        : 0 === n.length
          ? (0, r.jsx)(n4, { onClick: () => t(X.NC.ALL) })
          : (0, r.jsx)("div", {
                className: o()(n2.U, s),
                children: [...n]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, r.jsx)(n0, { quest: e }, e.id)),
            });
}
let n8 = i.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
var n6 = s(915655);
function n3(e) {
    return (0, r.jsxs)("div", {
        className: n6.kL,
        ...e,
        children: [
            (0, r.jsx)("div", { className: o()(tA.m, n6.Gf), "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: n6.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, r.jsx)("div", { className: o()(tA.m, n6.Vr) }, t),
                ),
            }),
        ],
    });
}
function n7(e) {
    let { children: t, sectionIdentifier: s, questId: n, duplicate: l } = e,
        {
            targetQuestId: a,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = i.useContext(n8),
        m = a === n && c === s && !l,
        h = l || (null != a && (a !== n || c !== s)),
        E = i.useMemo(() => e4(m, h, d), [m, h, d]);
    return (0, r.jsxs)(e1.animated.div, {
        [e$]: "",
        className: o()({ [sg.XB]: m }),
        style: E,
        children: [
            m &&
                (0, r.jsx)("div", {
                    className: sg.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: sg.E4 }, u),
                }),
            t,
        ],
    });
}
var n9 = s(384343);
function le(e) {
    let { questContent: t, questIds: s, rowIndex: n, sectionIdentifier: l } = e,
        { targetSectionIdentifier: a } = i.useContext(n8),
        { variant: o } = eo.Mk.useConfig({ location: tv.rE.QUEST_HOME_DESKTOP }),
        c = (0, eQ.C)(),
        u = a === l,
        d = i.useCallback(
            (e) => {
                let {
                    scrollingType: n,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    scrollingDirection: a,
                } = e;
                (0, ev.kO)({
                    scrollingType: u ? ed.pk.AUTO : n,
                    scrollingDirection: a,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    questContent: t,
                    carouselSize: s.length,
                });
            },
            [t, s.length, u],
        ),
        m = o === eo.d.LARGE_MASK_MARGIN;
    return (0, r.jsx)(e0, {
        maskWidth: (0, eV.Qm)(c),
        overflowAmount: 25,
        maskMarginMultiplier: m ? 2 : 0.75,
        onScrollEnd: d,
        children: (0, r.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, eV.Hf)(c, m)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": "10px",
            },
            className: n9.FO,
            children: [
                s.map((e, s) =>
                    (0, r.jsx)(
                        n7,
                        {
                            questId: e,
                            sectionIdentifier: l,
                            children: (0, r.jsx)(nn.Ay, {
                                questId: e,
                                isInFeaturedSection: l === eV.gi.FEATURED,
                                questContent: t,
                                contentPosition: s,
                                rowIndex: n,
                                className: n9.d,
                                sourceQuestContent: t,
                                sectionIdentifier: l,
                            }),
                        },
                        `animated-wrapper-${e}-${l}`,
                    ),
                ),
                (0, r.jsx)("div", { className: n9.fu }),
            ],
        }),
    });
}
var lt = s(125822),
    ls = s(977416);
let ln = to.A.Millis.WEEK;
function ll() {
    let e = ei.A.quests;
    if (0 === ei.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let s of n.keys()) {
        let l = e.get(s);
        (null == l || (0, ls.Ic)(l)) && (null == t && (t = new Map(n)), t.delete(s));
    }
    return null != t && ((n = t), !0);
}
class lr extends h.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(ei.A), (n = new Map()));
        let t = !1;
        if (null != e) {
            let s = Date.now() - ln;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < s) {
                    t = !0;
                    continue;
                }
                n.set(l, r);
            }
        }
        return (this.syncWith([ei.A], ll), t);
    }
    getState() {
        let e = {};
        for (let [t, s] of n) e[t] = s;
        return { discoveredAtByQuestId: e };
    }
    getDiscoveredAtByQuestId() {
        return n;
    }
}
let li = new lr(sM.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == ei.A.getQuest(e.questId)) return !1;
        let t = new Map(n);
        (t.set(e.questId, new Date().toISOString()), (n = t));
    },
});
var la = s(948417);
function lo(e, t) {
    if (e === t) return !0;
    let s = new Set(e),
        n = new Set(t);
    return s.size === n.size && [...s].every((e) => n.has(e));
}
let lc = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, no.Gn)(),
        s = (0, X.Cv)(),
        n = (0, h.bG)([ei.A], () => (e ? ei.A.hasSucceededFetchingCurrentQuests : ei.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: r,
            hasFetched: a,
        } = (0, X.Qh)(X.NC.ALL, { sortMethod: tv.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, lt.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            lo,
        ),
        c = (0, sQ.T2)(),
        u = (0, h.bG)([li], () => li.getDiscoveredAtByQuestId(), []),
        d = i.useMemo(() => (e ? !(n || (a && !r)) : (r || !n) && 0 === o.length), [e, r, n, a, o.length]),
        m = e && !n,
        E = i.useMemo(
            () =>
                d || m
                    ? []
                    : (0, la.P_)({
                          allQuestIds: o,
                          hero: c,
                          discoveredAtByQuestId: u,
                          isStaff: t,
                          isPreviewerOnAnyQuest: s,
                      }),
            [o, m, c, u, d, t, s],
        ),
        g = i.useCallback((e) => E.find((t) => t.questIds.includes(e))?.identifier ?? null, [E]);
    return { sections: E, isFetchingCurrentQuests: d, getSectionIdentifierForTargetedQuest: g };
};
var lu = s(113775);
let ld = {
        [eV.gi.FEATURED]: ea.uF.QUEST_HOME_FEATURED_SECTION,
        [eV.gi.IN_PROGRESS]: ea.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [eV.gi.ENDING_SOON]: ea.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [eV.gi.ORB]: ea.uF.QUEST_HOME_ORB_SECTION,
        [eV.gi.DISCOVERED]: ea.uF.QUEST_HOME_DISCOVERED_SECTION,
        [eV.gi.EXPIRED]: ea.uF.QUEST_HOME_EXPIRED_SECTION,
        [eV.gi.PREVIEW]: ea.uF.QUEST_HOME_PREVIEW_SECTION,
        [eV.gi.SPECIAL_QUESTS]: ea.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    lm = 4 * to.A.Millis.SECOND;
function lh(e) {
    let {
            waitForInitialFetch: t = !1,
            ScrollQueueComponent: s,
            scrollQueueRef: n,
            deepLinkedQuestId: l,
            isLoadingQuestHomeHero: a,
            className: u,
            ref: d,
        } = e,
        m = (0, c.zy)(),
        { sections: h, isFetchingCurrentQuests: E, getSectionIdentifierForTargetedQuest: g } = lc(t),
        x = i.useRef(null),
        { showToast: f } = nI(),
        [_, v] = i.useState(null),
        [j, S] = i.useState(null),
        [C, p] = i.useState(0),
        [N, O] = i.useState(null),
        T = i.useRef(null),
        b = i.useCallback(
            (e) => {
                O(e.contentRect.width);
            },
            [O],
        );
    (0, eD.g)(x, b, [b], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: A }, H] = (0, e6.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lm },
        })),
        R = i.useCallback(
            (e, t) => {
                if (null == e || null == N || E || a) return !1;
                t && (0, t2.sB)(e);
                let s = g(e),
                    n = !0 === t && s !== eV.gi.FEATURED ? eV.gi.DISCOVERED : s;
                if (null == s) return (f(e), !1);
                let l = document.getElementById((0, nn.sT)(e, n ?? void 0));
                return (
                    null != l &&
                    (v(e),
                    S(n),
                    p((e) => e + 1),
                    l.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }),
                    H({
                        from: { highlightAnimationProgress: 0 },
                        to: { highlightAnimationProgress: 1 },
                        reset: !0,
                        onRest: (e) => {
                            e.cancelled || (v(null), S(null));
                        },
                    }),
                    !0)
                );
            },
            [v, p, H, E, a, f, N, g],
        );
    (i.useImperativeHandle(d, () => ({ scrollToQuest: R }), [R]),
        i.useLayoutEffect(() => {
            if (null == l) {
                T.current = null;
                return;
            }
            T.current !== m && R(l, !0) && (T.current = m);
        }, [m, l, R]));
    let I = i.useMemo(
        () => ({ targetQuestId: _, targetSectionIdentifier: j, highlightCount: C, highlightAnimationProgress: A }),
        [_, j, C, A],
    );
    return (0, r.jsxs)(n8.Provider, {
        value: I,
        children: [
            null != s && (0, r.jsx)(s, { ref: n, scrollToQuest: R, isReady: null != N && !E && !a }),
            (0, r.jsx)("div", {
                className: o()(lu.kL, u),
                ref: x,
                children: E
                    ? (0, r.jsx)(n3, { role: "status", "aria-label": eG.intl.string(eG.t.ZTNur7) })
                    : h.length > 0
                      ? h.map((e, t) => {
                            let { identifier: s, questIds: n, title: l } = e;
                            return (0, r.jsxs)(
                                "div",
                                {
                                    className: lu.p9,
                                    children: [
                                        (0, r.jsx)(ef.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: lu.Gf,
                                            children: eG.intl.string(l),
                                        }),
                                        (0, r.jsx)(le, {
                                            questIds: n,
                                            rowIndex: t,
                                            sectionIdentifier: s,
                                            questContent: ld[s],
                                        }),
                                    ],
                                },
                                s,
                            );
                        })
                      : (0, r.jsxs)("div", {
                            className: lu.y7,
                            children: [
                                (0, r.jsx)(ef.D, {
                                    variant: "heading-xl/semibold",
                                    children: eG.intl.string(eG.t.NqFP6z),
                                }),
                                (0, r.jsx)(ee.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: eG.intl.string(eG.t.LhD4yH),
                                }),
                            ],
                        }),
            }),
        ],
    });
}
function lE(e) {
    let { ref: t, scrollToQuest: s, isReady: n } = e,
        l = i.useRef(null);
    return (
        i.useImperativeHandle(
            t,
            () => ({
                scrollToQuest: (e, t) => {
                    n
                        ? ei.A.hasSucceededFetchingCurrentQuests && s(e, t)
                        : (l.current = { questId: e, isDiscovered: t });
                },
            }),
            [n, s],
        ),
        i.useEffect(() => {
            if (!n || null == l.current) return;
            let e = requestAnimationFrame(() => {
                if (null == l.current) return;
                let { questId: e, isDiscovered: t } = l.current;
                ((l.current = null), ei.A.hasSucceededFetchingCurrentQuests && s(e, t));
            });
            return () => cancelAnimationFrame(e);
        }, [n, s]),
        null
    );
}
function lg(e) {
    let { ref: t, ...s } = e;
    return (0, r.jsx)(lh, { ...s, waitForInitialFetch: !0, ScrollQueueComponent: lE, scrollQueueRef: t });
}
function lx(e) {
    let { ref: t, ...s } = e,
        n = (0, h.bG)([ei.A], () => ei.A.hasSucceededFetchingCurrentQuests),
        l = n || (s.hasFetched && !s.isFetching),
        a = i.useRef(null),
        o = i.useRef(null);
    return (i.useImperativeHandle(
        t,
        () => ({
            scrollToQuest: (e) => {
                l ? n && a.current?.scrollToQuest(e) : (o.current = e);
            },
        }),
        [l, n],
    ),
    i.useLayoutEffect(() => {
        if (!l || null == o.current) return;
        let e = o.current;
        ((o.current = null), n && a.current?.scrollToQuest(e));
    }, [l, n]),
    l)
        ? (0, r.jsx)(nU, {
              ...s,
              quests: n ? s.quests : [],
              excludedQuests: n ? s.excludedQuests : [],
              ref: a,
              isFetching: s.isFetching,
              hasFetched: !0,
          })
        : (0, r.jsx)(es.y, { className: nQ.u1 });
}
var lf = s(196765),
    l_ = s(121894),
    lv = s(851936);
let lj = (0, lf.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let s = t().logger ?? (0, lv.L)({ location: tv.rE.QUEST_HOME_DESKTOP });
        if (s.info === tj.tE || t().elapsed >= 6e4) return;
        let n = performance.now() - t().startTime;
        n > 6e4 && (n = 6e4);
        let l = { elapsed: n };
        (n - t().lastOutputLogTime > 1e3 &&
            (s.info(`QuestHome asset loading duration so far: ${n}ms`), (l.lastOutputLogTime = n)),
            null == t().logger && (l.logger = s),
            (0, l_.r)(() => e(l)));
    },
}));
var lS = s(516226),
    lC = s(620241);
function lp(e) {
    let { children: t, hasSearchResults: s } = e,
        { showDefaultBanner: n } = K.C.useConfig({ location: tv.rE.QUEST_HOME_DEFAULT_BANNER });
    return n ? (0, r.jsx)("div", { className: o()(lC.iS, { [lC.R]: s }), children: t }) : null;
}
function lN(e) {
    let { children: t, onQuestCtaClick: s, questHomeHero: n, isLoadingQuestHomeHero: l, hasSearchResults: i } = e,
        { hasError: a, isLoading: c } = (0, J.zT)(),
        u = null != n && !a,
        d = l || (u && c);
    return (0, r.jsxs)("div", {
        className: o()(lC.iS, { [lC.R]: i }),
        children: [
            d && (0, r.jsx)(sL, {}),
            !l && (u ? (0, r.jsx)(sI, { hero: n, isBannerLoading: c, onQuestCtaClick: s }) : t),
        ],
    });
}
var lO = s(613956),
    lT = s(604880),
    lb = s(318808);
function lA(e) {
    let { adCreativeIds: t } = e,
        s = i.useCallback(() => (0, tw.zg)(t), [t]);
    return (0, r.jsxs)("div", {
        className: lO.MY,
        children: [
            (0, r.jsx)("img", { className: lO.Bg, src: lb.Ay, alt: "" }),
            (0, r.jsx)("div", { className: lO.r$, children: (0, r.jsx)("img", { src: lT, alt: "" }) }),
            (0, r.jsxs)("div", {
                className: lO.Nr,
                children: [
                    (0, r.jsx)(ef.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: lO.ky,
                        children: eG.intl.string(eG.t.GXmn57),
                    }),
                    (0, r.jsx)(ee.E, {
                        variant: "body-md/normal",
                        className: lO.G3,
                        children: eG.intl.string(eG.t.bWuKqh),
                    }),
                    (0, r.jsx)(f.$, {
                        variant: "primary",
                        text: eG.intl.string(eG.t.UQvCf7),
                        fullWidth: !0,
                        onClick: s,
                    }),
                ],
            }),
        ],
    });
}
var lH = s(143592),
    lR = s(215130);
let lI = function (e) {
    let { matchingQuestIds: t } = e,
        s = (0, eQ.C)(),
        { variant: n } = eo.Mk.useConfig({ location: tv.rE.QUEST_HOME_DESKTOP }),
        l = i.useRef(null),
        a = n === eo.d.LARGE_MASK_MARGIN,
        o = nL(l, (0, eV.Hf)(s, a), 20, 3);
    return (0, r.jsxs)(v.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: lR.kL,
        ref: l,
        children: [
            (0, r.jsxs)(ef.D, {
                variant: "heading-lg/medium",
                children: [eG.intl.string(eG.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, r.jsxs)(v.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: lR.y7,
                      children: [
                          (0, r.jsx)(lH.e, { alt: eG.intl.string(eG.t["Xe+fJM"]) }),
                          (0, r.jsxs)(v.B, {
                              direction: "vertical",
                              align: "center",
                              children: [
                                  (0, r.jsx)(ef.D, {
                                      variant: "heading-lg/medium",
                                      children: eG.intl.string(eG.t["Xe+fJM"]),
                                  }),
                                  (0, r.jsx)(ef.D, {
                                      variant: "heading-xs/medium",
                                      children: eG.intl.string(eG.t["Tc/Ndl"]),
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, r.jsx)("div", {
                      className: lR.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, eV.Hf)(s, a)}px`,
                          "--custom-quest-grid-gap": "20px",
                      },
                      children:
                          null !== o &&
                          t.map((e, t) =>
                              (0, r.jsx)(
                                  nn.Ay,
                                  {
                                      eagerLoadAssets: !0,
                                      questId: e,
                                      questContent: ea.uF.QUEST_HOME_SEARCH_RESULT,
                                      contentPosition: t,
                                      rowIndex: Math.floor(t / o),
                                      className: lR.d,
                                      sourceQuestContent: ea.uF.QUEST_HOME_SEARCH_RESULT,
                                  },
                                  e,
                              ),
                          ),
                  }),
        ],
    });
};
var lL = s(947079);
function lQ() {
    let { enabled: e } = eo.Mk.useConfig({ location: tv.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: t } = (0, lL.V)();
    return e || t;
}
var lM = s(649852),
    ly = s.n(lM),
    lU = s(379078),
    lF = s(704554),
    lk = s(823784);
let lD = {
        searchType: lU.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(ey.Vq);
        },
        sortType: lU.r.JARO_WINKLER,
        throttleMs: 200,
    },
    lw = function () {
        let [e, t] = i.useState(""),
            [s, n] = i.useState(null),
            l = (0, h.yK)([ei.A], () =>
                (0, X.mn)(Array.from(ei.A.quests.values()), { sortMethod: tv.kL.SUGGESTED }).map((e) => e.config),
            ),
            r = e.trim().toLowerCase(),
            a = "" !== r,
            o = i.useMemo(() => ly()(ev.gr, 1e3), []),
            c = i.useCallback(() => {
                o.cancel();
                let e = (0, lk.tv)();
                (null != e &&
                    (0, ev.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, lk.l6)());
            }, [o]),
            u = i.useCallback(() => {
                (c(), t(""));
            }, [c]);
        i.useEffect(
            () => () => {
                c();
            },
            [c],
        );
        let d = i.useCallback(
            (e) => {
                if (
                    (n(
                        a
                            ? e
                                  .map((e) => {
                                      let { id: t } = e;
                                      return t;
                                  })
                                  .filter(ey.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: s } = (0, lk.$N)();
                    (s && (0, ev.OQ)({ searchSessionId: t.uuid }),
                        o({
                            searchSessionId: t.uuid,
                            searchQuery: r,
                            searchQueryLength: r.length,
                            resultsCount: e.length,
                            hasResults: e.length > 0,
                        }));
                } else u();
            },
            [a, r, o, u],
        );
        return ((0, lF.RT)(r, l, d, lD), { matchingQuestIds: s, query: e, setQuery: t, onSearchClose: u });
    };
var lP = s(877227),
    lq = s(839214);
let lB = Object.freeze({ tab: X.NC.ALL }),
    lW = (0, lq.D)((e) => ({
        ...lB,
        initializeFromUrl: (t, s) => {
            let n = new URLSearchParams(t).get(X.L1.TAB);
            (n !== X.NC.PREVIEW_TOOL || s) && null != n && Object.values(X.NC).includes(n)
                ? e({ tab: n })
                : e({ tab: X.NC.ALL });
        },
        setTab: (t) => {
            e({ tab: t });
            let s = new URLSearchParams();
            s.set(X.L1.TAB, t);
            let n = `${ej.BVt.QUEST_HOME}?${s.toString()}`;
            (0, lP.pX)(n.toString());
        },
    }));
var lV = s(758836),
    lG = s(613057);
let lz = i.createContext({});
function l$(e) {
    let { banner: t, children: s, header: n, withFullBleedBanner: l = !1 } = e,
        { onScroll: a, scrollerRef: o } = i.useContext(lz);
    return (0, r.jsxs)(eW.X.Provider, {
        value: o,
        children: [
            n,
            (0, r.jsxs)(F.A, {
                onScroll: a,
                ref: o,
                children: [
                    l && t,
                    (0, r.jsxs)(y.A, { className: lC.Jo, innerClassName: lC.FG, children: [!l && t, s] }),
                ],
            }),
        ],
    });
}
function lK(e) {
    let { selectedTab: t, onSelectTab: s, tabs: n, endContent: l } = e;
    return (0, r.jsx)(U.S, {
        selectedTabId: t,
        handleTransition: s,
        tabs: n,
        endContent: l,
        icon: g.QuestsIcon,
        keepToastsBelow: !0,
    });
}
function lY(e) {
    let { onLoadComplete: t, className: s, isVirtualCurrencyEnabled: n } = e,
        l = (0, h.bG)([C.Ay], () => C.Ay.useReducedMotion),
        a = (0, h.bG)([q.A], () => q.A.isFocused()),
        { ref: o, inViewport: c } = (0, nx.p)(),
        u = i.useRef(null);
    if (
        (i.useEffect(() => {
            u?.current != null &&
                (u.current.paused || (a && c && !l)
                    ? u.current.paused && !l && c && a && u.current.play()
                    : u.current.pause());
        }, [l, c, a]),
        n)
    ) {
        let e = (0, B.TM)();
        return (0, r.jsx)(J._M, {
            id: "QuestHomeHeroBackground_bannerVideo",
            children: (n) =>
                (0, r.jsx)(H.A, {
                    ref: (e) => {
                        ((u.current = e), (o.current = e), (n.current = e));
                    },
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                    className: s,
                    onProgress: t,
                    "data-mtctest-ignore": "true",
                    controls: !1,
                    children: (0, r.jsx)("source", {
                        src: e
                            ? "https://cdn.discordapp.com/assets/content/529e0aea2b87be4a587568435eaac176bf71b8dd46035db9c88acdee11187eb8.mp4"
                            : "https://cdn.discordapp.com/assets/content/fbd6cf99b9be35ba1d953fd30b81a35c9bd8edf7808b576ef6fc7c65cbc1d9a6.webm",
                        type: e ? "video/mp4" : "video/webm",
                    }),
                }),
        });
    }
    return (0, r.jsx)(J._M, {
        id: "QuestHomeHeroBackground_bannerImage",
        children: (e) =>
            (0, r.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/fff9144c814ffc3126fdcaf5ec5bc68eff6d09e23ac8af5a3fbe61b05970cda0.png",
                className: s,
                alt: "",
                onLoad: t,
                ref: e,
            }),
    });
}
function lX(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: s } = e;
    return (0, r.jsxs)("div", {
        className: o()(lC.Tv, { [lC.lJ]: s }),
        children: [
            (0, r.jsx)(sO, {}),
            (0, r.jsx)("div", { className: o()(lC.nz, { [lC.ZZ]: s }) }),
            (0, r.jsx)(lY, {
                onLoadComplete: t,
                className: o()(lC.Fe, { [lC.H4]: s, [lC.Q8]: !s }),
                isVirtualCurrencyEnabled: s,
            }),
        ],
    });
}
function lJ(e) {
    let { onAssetLoad: t } = e,
        { enabled: s } = $.useConfig({ location: tv.rE.QUEST_HOME_DESKTOP }),
        n = !s,
        l = i.useCallback(() => {
            n ? window.open(ej.X7G.PAID_TERMS_ORBS) : window.open(W.A.getArticleURL(ej.MVz.QUESTS_LEARN_MORE));
        }, [n]);
    return (0, r.jsx)(ep, {
        adContentId: n ? tv.yr : tv.uz,
        title: n ? eG.intl.format(eG.t.BCBIlp, {}) : eG.intl.format(eG.t.lmMBfy, {}),
        subtitle: n ? eG.intl.format(eG.t.U9FY0J, {}) : eG.intl.string(eG.t.oWCrBq),
        buttons: n
            ? (0, r.jsxs)(x.e, {
                  children: [
                      (0, r.jsx)(f.$, {
                          variant: "overlay-primary",
                          text: eG.intl.string(eG.t["3bdWzt"]),
                          onClick: () =>
                              (0, b.Cz)({
                                  tab: lV.G2.ORBS,
                                  analyticsLocations: [],
                                  analyticsSource: p.A.INTRO_TO_ORBS_QUEST_BANNER,
                              }),
                      }),
                      (0, r.jsx)(f.$, {
                          variant: "overlay-secondary",
                          text: eG.intl.string(eG.t["7kTAgJ"]),
                          onClick: l,
                      }),
                  ],
              })
            : (0, r.jsx)(f.$, {
                  variant: "overlay-primary",
                  text: eG.intl.string(eG.t.hvVgAZ),
                  onClick: l,
                  icon: _.LinkExternalSmallIcon,
                  iconPosition: "end",
              }),
        background: (0, r.jsx)(lX, { onAssetLoad: t, isVirtualCurrencyEnabled: n }),
    });
}
let lZ = function (e) {
    let { topLevelRoute: t } = e,
        s = Y.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        n = (0, c.zy)(),
        l = (0, c.W6)(),
        a = i.useMemo(() => new URLSearchParams(n.search).getAll(X.L1.AD_CREATIVE_IDS), [n.search]),
        g = (d.Fr || d.v1) && a.length > 0,
        x = (0, h.bG)([T.A], () => T.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: _,
            tabs: C,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                s = lW.useField("tab"),
                n = (0, c.zy)(),
                l = (0, X.p5)(),
                r = lQ();
            i.useEffect(() => {
                lW.getState().initializeFromUrl(n.search, l);
            }, [n.search, l]);
            let a = i.useCallback((e) => {
                lW.getState().setTab(e);
            }, []);
            return {
                tabs: i.useMemo(
                    () =>
                        [
                            { id: X.NC.ALL, label: r ? eG.intl.string(eG.t.Jt6u7B) : eG.intl.string(eG.t["0SzXmi"]) },
                            t
                                ? {
                                      id: X.NC.CLAIMED,
                                      label: r ? eG.intl.string(eG.t["3TVY/R"]) : eG.intl.string(eG.t.zyNYNB),
                                  }
                                : null,
                            t && l ? { id: X.NC.PREVIEW_TOOL, label: eG.intl.string(eG.t.BDUDau) } : null,
                        ].filter(ey.Vq),
                    [t, l, r],
                ),
                selectedTab: s,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: H, setQuery: I, matchingQuestIds: L, onSearchClose: y } = lw(),
        { onScroll: U } = (0, M.G)(),
        F = G.A.getState().getUtmCurrentContext(),
        q = lj((e) => e.registerAssetLoad),
        B = i.useRef(F);
    (i.useEffect(() => {
        B.current = F;
    }),
        i.useEffect(() => {
            let { current: e } = B;
            (0, N.x)({
                name: u.ImpressionNames.QUEST_HOME,
                type: u.ImpressionTypes.VIEW,
                properties: {
                    utm_source_current: e.utmSourceCurrent,
                    utm_medium_current: e.utmMediumCurrent,
                    utm_campaign_current: e.utmCampaignCurrent,
                    utm_content_current: e.utmContentCurrent,
                    tab: f,
                },
            });
        }, [f]),
        (0, A.HU)({ location: eG.intl.string(eG.t.JALI2K) }),
        (0, k.Ay)());
    let W = i.useRef(null),
        z = lQ(),
        $ = i.useRef(null),
        Z = i.useCallback((e) => {
            $.current?.scrollToQuest(e);
        }, []),
        ee = i.useMemo(() => ((0, V.uJ)(n.hash) ? null : n.hash.substring(1)), [n.hash]),
        { questHomeHero: et, isLoading: es, confirmedEmpty: en } = (0, sQ.lg)(a[0] ?? null),
        { showHeroPlaceholder: el } = (0, K.x)(),
        er = i.useCallback(() => {
            ((0, w.Y)({
                pageType: ej.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: ej.JJy.ORBS_BALANCE_MENU,
                ctaObject: ej.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, b.Cz)({ tab: lV.G2.ORBS, analyticsLocations: [], analyticsSource: p.A.ORBS_BALANCE_MENU }));
        }, []);
    (i.useEffect(() => {
        ((0, S.I)(ej.BVt.QUEST_HOME), (0, D.d0)("quest_home"));
    }, []),
        i.useEffect(() => {
            Q.trigger();
        }, []),
        i.useEffect(() => {
            if (g || null != x) return;
            let e = new URLSearchParams(n.search),
                s = e.get(X.L1.TAB);
            if (s === X.NC.PREVIEW_TOOL) {
                let t = e.get(X.L1.QUEST_ID);
                O.A.openNativeAppModal("quests", ej.e$_.DEEP_LINK, {
                    type: lG.XK.QUEST_PREVIEW_TOOL,
                    params: { questId: t, tab: s },
                });
                return;
            }
            let r = performance.getEntriesByType("navigation")[0];
            if ("POP" === l.action && r?.type === "navigate" && t && s !== X.NC.PREVIEW_TOOL) {
                let t = (0, V.uJ)(n.hash) ? null : n.hash.substring(1),
                    l = e.get(X.L1.SORT),
                    r = e.get(X.L1.FILTER),
                    i = e.get(X.L1.AD_CREATIVE_IDS);
                O.A.openNativeAppModal("quests", ej.e$_.DEEP_LINK, {
                    type: lG.XK.QUEST_HOME,
                    params: { questId: (0, V.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: s, adCreativeIds: i },
                });
            }
        }, [n.search, x, l.action, n.hash, t, g]),
        i.useEffect(() => {
            t && (0, R.Dr)(E.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let ei = i.useCallback(
            (e) => {
                (l.replace({ ...l.location, hash: void 0 }), W.current?.scrollToTop({ animate: !1 }), _(e), y());
            },
            [l, _, y],
        ),
        ea = i.useMemo(() => null != L && z, [L, z]),
        eo = i.useMemo(() => ({ onAssetLoadComplete: q }), [q]),
        ec = i.useMemo(() => ({ onScroll: U, scrollerRef: W }), [U, W]),
        eu = es && !el;
    return g
        ? (0, r.jsx)(lA, { adCreativeIds: a })
        : (0, r.jsx)(lS.M.Provider, {
              value: eo,
              children: (0, r.jsx)(lz.Provider, {
                  value: ec,
                  children: (0, r.jsx)("div", {
                      className: o()(lC.kL, { [lC.KY]: !t }),
                      children: (0, r.jsxs)(l$, {
                          header: (0, r.jsx)(lK, {
                              selectedTab: f,
                              onSelectTab: ei,
                              tabs: C,
                              endContent: (0, r.jsxs)(v.B, {
                                  gap: 8,
                                  direction: "horizontal",
                                  align: "center",
                                  justify: "end",
                                  children: [
                                      z &&
                                          (0, r.jsx)(j.I, {
                                              query: H,
                                              onChange: I,
                                              placeholder: eG.intl.string(eG.t.y10TI2),
                                              onClear: y,
                                              size: "sm",
                                          }),
                                      (0, r.jsx)(P.SS, {
                                          analyticsPage: ej.liQ.GLOBAL_DISCOVERY_QUESTS,
                                          cardAlignment: P.cP.END,
                                          ctaText: eG.intl.string(eG.t["J+vlIR"]),
                                          ctaOnClick: er,
                                      }),
                                  ],
                              }),
                          }),
                          banner:
                              f === X.NC.ALL &&
                              !eu &&
                              (0, r.jsx)(
                                  J.y5,
                                  {
                                      source: tv.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: et?.id ?? null,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      children: en
                                          ? (0, r.jsx)(lp, {
                                                hasSearchResults: ea,
                                                children: (0, r.jsx)(lJ, { onAssetLoad: q }),
                                            })
                                          : (0, r.jsx)(lN, {
                                                onQuestCtaClick: Z,
                                                hasSearchResults: ea,
                                                questHomeHero: et,
                                                isLoadingQuestHomeHero: es,
                                                children: (0, r.jsx)(lJ, { onAssetLoad: q }),
                                            }),
                                  },
                                  et?.id,
                              ),
                          children: [
                              ea && null != L && (0, r.jsx)(lI, { matchingQuestIds: L }),
                              f === X.NC.CLAIMED
                                  ? (0, r.jsx)(n5, { onSelectTab: ei, className: ea ? lC.R : void 0 })
                                  : f === X.NC.PREVIEW_TOOL
                                    ? (0, r.jsx)(ng, { className: ea ? lC.R : void 0 })
                                    : z
                                      ? (0, r.jsx)(s ? lg : lh, {
                                            waitForInitialFetch: s,
                                            className: ea ? lC.R : void 0,
                                            ref: $,
                                            deepLinkedQuestId: ee,
                                            isLoadingQuestHomeHero: es,
                                        })
                                      : (0, r.jsx)(nq, { ref: $, GridComponent: s ? lx : nU }),
                          ],
                      }),
                  }),
              }),
          });
};
