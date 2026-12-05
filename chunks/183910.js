let n;
(s.r(t), s.d(t, { default: () => rv }), s(323874), s(14289), s(35956));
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
    v = s(509434),
    _ = s(331322),
    j = s(683438),
    C = s(944791),
    S = s(775602),
    p = s(793574),
    N = s(139286),
    O = s(197111),
    T = s(10088),
    b = s(969935),
    H = s(726249),
    A = s(607470),
    R = s(826673),
    I = s(840251),
    L = s(688151);
let y = new I.E([], L.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var Q = s(899647),
    M = s(979590),
    U = s(651266),
    F = s(783531),
    k = s(201805),
    D = s(855531),
    w = s(76229);
function P() {
    let e = (0, k.T2)();
    return (0, D.kV)(e)
        ? (0, r.jsx)("div", {
              className: w.q,
              children: (0, r.jsx)("img", { className: w.w, src: "/assets/c52c36cb76d57790.png", alt: "" }),
          })
        : null;
}
var q = s(967535),
    B = s(47671),
    W = s(644235),
    V = s(253932);
function G() {
    let e = (0, h.bG)([B.A], () => null != B.A.gradientPreset),
        t = (0, W.lo)(V.eh.useSetting().customUserThemeSettings);
    return e || t;
}
var z = s(594906);
function $(e) {
    let { hero: t } = e,
        s = G();
    return !(0, q.Tn)(t) || s ? null : (0, r.jsx)("div", { className: z.D, "aria-hidden": !0 });
}
var K = s(156150),
    Y = s(62617);
function X(e) {
    let { alt: t, ariaLabel: s, ariaHidden: n, role: l, width: a, height: o, className: c, style: u } = e,
        d = i.useMemo(
            () => (0, Y.H)({ width: a, height: o, intrinsicWidth: 182, intrinsicHeight: 78, style: u }),
            [a, o, u],
        );
    return (0, r.jsx)("img", {
        style: d,
        src: "https://cdn.discordapp.com/assets/content/3517a070223ca50267cf58285f0efed6b78c7047b963d66faf823d10de79c46c.svg",
        className: (0, Y.Z)(c),
        alt: t,
        "aria-label": s,
        "aria-hidden": n,
        role: l ?? "img",
    });
}
var J = s(834730),
    Z = s(866323),
    ee = s(506988),
    et = s(590202),
    es = s(332560),
    en = s(196765);
let el = (0, en.v)((e) => ({
    isIntroCardScrolledPast: !1,
    setIsIntroCardScrolledPast: (t) => e({ isIntroCardScrolledPast: t }),
}));
var er = s(484063),
    ei = s(464066),
    ea = s(792996),
    eo = s(90308);
let ec = { transform: "translateY(-100%)" },
    eu = { transform: "translateY(0%)" };
function ed(e) {
    let { style: t } = e,
        s = i.useCallback(() => {
            ((0, es.iM)({ content: ee.uF.QUEST_HOME_HERO_STICKY_HEADER, questContentCTA: et.Cy.OPEN_AD_PERK_MODAL }),
                (0, er.A)({ sourceQuestContent: ee.uF.QUEST_HOME_HERO_STICKY_HEADER }));
        }, []);
    return (0, r.jsxs)(K.animated.div, {
        className: eo.M0,
        style: t,
        children: [
            (0, r.jsxs)("div", {
                className: eo.i8,
                children: [
                    (0, r.jsx)(X, { alt: "", ariaHidden: !0, height: 39, className: eo.$e }),
                    (0, r.jsx)(J.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        lineClamp: 1,
                        className: eo.DD,
                        children: ea.intl.string(ei.default["fShp/D"]),
                    }),
                ],
            }),
            (0, r.jsx)(f.$, {
                variant: "overlay-primary",
                size: "sm",
                text: ea.intl.string(ei.default["KX1/jp"]),
                onClick: s,
            }),
        ],
    });
}
function em() {
    let e = el((e) => e.isIntroCardScrolledPast);
    i.useEffect(() => {
        e && (0, es.TW)({ content: ee.uF.QUEST_HOME_HERO_STICKY_HEADER });
    }, [e]);
    let t = (0, Z.p)(e, { from: ec, enter: eu, leave: ec, config: K.config.stiff });
    return (0, r.jsx)("div", {
        className: eo.kL,
        children: (0, r.jsx)("div", { className: eo.$Q, children: t((e, t) => t && (0, r.jsx)(ed, { style: e })) }),
    });
}
var eh = s(62234),
    eE = s(210714),
    eg = s(318346),
    ex = s(435775),
    ef = s(531685),
    ev = s(676279),
    e_ = s(975571),
    ej = s(240248),
    eC = s(87549),
    eS = s(945810);
let ep = (0, eS.mj)({
    name: "2026-06-orbs-holdout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var eN = s(860996),
    eO = s(194280),
    eT = s(859799),
    eb = s(557637),
    eH = s(939249),
    eA = s(289873),
    eR = s(438457),
    eI = s(144779),
    eL = s(122760),
    ey = s(914313),
    eQ = s(760914),
    eM = s(18437),
    eU = s(574112),
    eF = s(415441),
    ek = s(280905),
    eD = s(139384),
    ew = s(821609),
    eP = s(534514),
    eq = s(770178),
    eB = s(561844),
    eW = s(652215),
    eV = s(691388);
function eG(e, t) {
    let { row_index: s, ...n } = (0, et.fF)(ee.uF.QUEST_HOME_HERO);
    (0, eB.Qg)({
        adContentId: e,
        adCreativeType: m.p.QUEST_HOME_HERO,
        event: t,
        properties: n,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO,
    });
}
let ez = function (e) {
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
        x = (0, eq.w)(g, [], { fireOnMount: !0 }),
        f = i.useCallback(() => eG(t, eW.HAw.QUEST_HOVER), [t]),
        v = i.useCallback(() => eG(t, eW.HAw.QUEST_HOVER_OFF), [t]);
    return (0, r.jsx)(ew.N, {
        theme: eW.NJ8.ONYX,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, r.jsx)("div", {
                "data-testid": "quest-home-hero-banner",
                className: o()(eV.iE, e, u),
                onMouseEnter: f,
                onMouseLeave: v,
                ref: (e) => {
                    ((x.current = e), "function" == typeof m ? m(e) : null != m && (m.current = e));
                },
                children: (0, r.jsxs)("div", {
                    className: eV.FG,
                    children: [
                        d,
                        (0, r.jsxs)(_.B, {
                            className: o()(eV.Qs, { [eV.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != s ? "space-between" : "end",
                            children: [
                                s,
                                (0, r.jsxs)(_.B, {
                                    className: eV.yp,
                                    gap: 16,
                                    children: [
                                        (0, r.jsxs)(_.B, {
                                            gap: 8,
                                            children: [
                                                (0, r.jsx)(eP.D, {
                                                    color: "text-strong",
                                                    variant: h,
                                                    className: eV.DD,
                                                    children: n,
                                                }),
                                                (0, r.jsx)(J.E, {
                                                    color: "text-strong",
                                                    variant: "body-md/normal",
                                                    className: eV.VA,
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
var e$ = s(113597);
(s(134528), s(947204));
var eK = s(749401),
    eY = s(635377),
    eX = s.n(eY),
    eJ = s(998304),
    eZ = s(515718);
let e0 = new (eX())({ max: 50 });
var e1 = s(49491),
    e2 = s(454908),
    e4 = s(646514),
    e6 = s(169099),
    e5 = s(650809),
    e8 = s(48507),
    e7 = s(111159),
    e3 = s(717421),
    e9 = s(559106),
    te = s(516521);
(s(321073), s(775443));
var tt = s(535185),
    ts = s(408278),
    tn = s(548411),
    tl = s(554830),
    tr = s(321503),
    ti = s(709245),
    ta = s(915850);
let to = "data-scroll-target",
    tc = `[${to}]`,
    tu = { anchors: [], windowSizes: [] },
    td = '[role="button"]:not([tabindex="-1"]):not([aria-disabled="true"])',
    tm = { overflowX: "hidden" };
function th(e, t, s) {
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
let tE = i.memo(function (e) {
    let {
            children: t,
            className: s,
            itemSelector: n = tc,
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
            onScrollEnd: v,
            singleStep: _ = !1,
            autoCycle: j = !1,
        } = e,
        C = i.useRef(null),
        p = i.useCallback(
            (e) => {
                ((C.current = e), null != g && (g.current = e));
            },
            [g],
        ),
        N = i.useRef(null),
        O = i.useRef(0),
        T = i.useRef(null),
        [b, H] = i.useState(!1),
        [A, R] = i.useState(!1),
        [I, L] = i.useState(!0),
        [y, Q] = i.useState([]),
        [M, U] = i.useState([]),
        F = (0, h.bG)([S.Ay], () => S.Ay.useReducedMotion) ? "auto" : "smooth",
        k = i.useCallback(() => {
            let e = C.current?.getScrollerNode();
            null == e ||
                (0 !== e.clientWidth && (H(e.scrollLeft > 0), R(e.scrollLeft + e.clientWidth < e.scrollWidth - 1)));
        }, []),
        D = E ? 48 : l * c,
        w = i.useCallback(() => {
            let { anchors: e, windowSizes: t } = (function (e) {
                let { scrollerRef: t, containerRef: s, itemSelector: n, pagingInset: l, singleStep: r } = e,
                    i = t.current?.getScrollerNode(),
                    a = s.current;
                if (null == i || null == a || i.scrollWidth <= i.clientWidth) return tu;
                let o = Array.from(i.querySelectorAll(n));
                if (0 === o.length) return tu;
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
                        d.push((0, ti.Rg)(i, o[e], a));
                        continue;
                    }
                    if (h === o.length - 1) break;
                    e > 0 && d.push((t + u(o[h])) / 2);
                }
                return m.length < 2 ? tu : (r || d.push(i.scrollWidth), { anchors: d, windowSizes: m });
            })({ scrollerRef: C, containerRef: T, itemSelector: n, pagingInset: D, singleStep: _ });
            (U(t), Q((t) => (t.length === e.length && t.every((t, s) => t === e[s]) ? t : e)));
        }, [D, n, _, Q]),
        P = i.useCallback(() => {
            if (null == T.current || T.current?.clientWidth === 0) return L(!0);
            L(T.current?.clientWidth >= 1260);
        }, [T]),
        q = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    n = C.current?.getScrollerNode();
                if (null == n || y.length < 2 || (null != f && !f(e * s))) return !1;
                let { currentIndex: l, scrollLefts: r } = th(n, y, _),
                    i = _ ? s : (M[l] ?? 1),
                    a = Math.max(0, Math.min(y.length - 1, l + e * i));
                return ((N.current = t), n.scrollTo({ left: r[a], behavior: F }), !0);
            },
            [F, y, M, _, f],
        ),
        B = (function (e) {
            let { isEnabled: t, advance: s } = e,
                n = i.useRef(null),
                l = i.useCallback(() => {
                    t && s(1, et.pk.AUTO);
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
                0 !== e && W(e > 0 ? 1 : -1, et.pk.AUTO, Math.abs(e));
            },
            [W],
        ),
        G = E ? 48 : l,
        z = i.useCallback(
            (e, t) => {
                let s = C.current?.getScrollerNode();
                if (null == s || null == e || !s.contains(e)) return;
                let n = s.getBoundingClientRect(),
                    l = e.getBoundingClientRect(),
                    r = !_ && y.length >= 2,
                    i = r ? D : G,
                    a = n.left + i - l.left,
                    o = l.right - (n.right - i);
                if (a <= 1 && o <= 1) return;
                N.current = et.pk.MANUAL;
                let c = a > 1 ? s.scrollLeft - a : s.scrollLeft + o;
                if (!r) return void s.scrollTo({ left: c, behavior: t });
                let { scrollLefts: u } = th(s, y, _),
                    d = a > 1 ? u.findLast((e) => e <= c) : u.find((e) => e >= c);
                s.scrollTo({ left: d ?? c, behavior: t });
            },
            [G, D, y, _],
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
            let e = C.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = th(e, y, _),
                s = N.current ?? et.pk.MANUAL;
            N.current = null;
            let n = O.current;
            O.current = e.scrollLeft;
            let l = e.scrollLeft > n ? et.VU.RIGHT : et.VU.LEFT,
                r = M[t] ?? 1;
            v?.({
                scrollingType: s,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [v, y, M, _]),
        Y = i.useCallback(
            (e) => {
                let t = "ArrowLeft" === e.key ? -1 : +("ArrowRight" === e.key);
                if (0 === t) return;
                e.preventDefault();
                let s = C.current?.getScrollerNode();
                if (null == s) return;
                let l = Array.from(s.querySelectorAll(n)),
                    r = e.target.closest(n),
                    i = null == r ? -1 : l.indexOf(r),
                    a = l[i + t],
                    o = null == a ? null : a.matches(td) ? a : a.querySelector(td);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && z(a, "instant"));
            },
            [n, z],
        ),
        X = i.useCallback(() => {
            (k(), w(), P());
        }, [k, w, P]);
    (0, tt.g)(T, X, [], { fireOnMount: !0 });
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
        className: o()(s, ta.m7),
        ref: T,
        style: Z,
        children: [
            d &&
                (0, r.jsxs)("div", {
                    className: ta.rU,
                    children: [
                        (0, r.jsx)(ts.K, {
                            icon: tn.ArrowLargeLeftIcon,
                            variant: m,
                            onClick: () => W(-1, et.pk.ARROW),
                            disabled: !b,
                            "aria-label": ea.intl.string(ea.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, r.jsx)(ts.K, {
                            icon: tl.ArrowLargeRightIcon,
                            variant: m,
                            onClick: () => W(1, et.pk.ARROW),
                            disabled: !A,
                            "aria-label": ea.intl.string(ea.t.XiOHRX),
                            tabIndex: -1,
                        }),
                    ],
                }),
            !d &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.RW, { [ta.Q2]: b }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ts.K, {
                                icon: tn.ArrowLargeLeftIcon,
                                variant: m,
                                onClick: () => W(-1, et.pk.ARROW),
                                disabled: !b,
                                "aria-label": ea.intl.string(ea.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.K3, { [ta.Q2]: A }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ts.K, {
                                icon: tl.ArrowLargeRightIcon,
                                variant: m,
                                onClick: () => W(1, et.pk.ARROW),
                                disabled: !A,
                                tabIndex: -1,
                                "aria-label": ea.intl.string(ea.t.XiOHRX),
                            }),
                        }),
                    ],
                }),
            (0, r.jsx)("div", {
                className: o()({
                    [ta.sF]: b && I && !E,
                    [ta.RC]: A && I && !E,
                    [ta.dJ]: b && E,
                    [ta.a8]: A && E,
                    [ta.Ni]: J && !b,
                    [ta.GA]: J && !A,
                }),
                children: (0, r.jsx)(te.zC, {
                    ref: p,
                    orientation: "horizontal",
                    onScroll: k,
                    onScrollEnd: K,
                    onFocusCapture: $,
                    onKeyDown: Y,
                    style: u ? tm : void 0,
                    className: o()({ [ta.x2]: J, [ta.$o]: _ }, ta.XG),
                    children: (0, r.jsxs)(tr.X.Provider, {
                        value: C,
                        children: [
                            t,
                            !_ &&
                                y.map((e, t) =>
                                    (0, r.jsx)(
                                        "div",
                                        { "aria-hidden": !0, className: ta.fw, style: { insetInlineStart: `${e}px` } },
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
var tg = s(731355),
    tx = s(621466),
    tf = s(805251),
    tv = s(406810),
    t_ = s(628284),
    tj = s(65154),
    tC = s(687966),
    tS = s(155718),
    tp = s(496431),
    tN = s(640708),
    tO = s(287809),
    tT = s(5377),
    tb = s(927813),
    tH = s(541830),
    tA = s(971649),
    tR = s(651892),
    tI = s(417404),
    tL = s(814793),
    ty = s(453384),
    tQ = s(646764),
    tM = s(398025),
    tU = s(440703);
function tF(e) {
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
    let { topFade: r, bottomFade: a } = (0, e3.z)({
        topFade: +!!s.top,
        bottomFade: +!!s.bottom,
        config: { ...K.config.gentle, duration: 100 },
    });
    return {
        scrollerRef: t,
        updateFadeEdges: l,
        maskImage: (0, K.to)(
            [r, a],
            (e, t) =>
                `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
        ),
    };
}
var tk = s(221596),
    tD = s(818348),
    tw = s(499621);
function tP(e) {
    let [t, s] = i.useState(!1),
        n = i.useCallback(() => {
            t || (s(!0), e?.(!0));
        }, [t, e]),
        l = i.useCallback(() => {
            t && (s(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: n, onMouseLeave: l, onFocus: n, onBlur: l } };
}
function tq(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = i.useRef(null),
        { isHovering: a, hoverProps: c } = tP(
            i.useCallback(
                (e) => {
                    (0, eB.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eW.HAw.QUEST_HOVER : eW.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: ee.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, et.jO)(ee.uF.QUEST_HOME_HERO_SHELF),
                            content_position: s,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, s],
            ),
        );
    i.useEffect(() => {
        let e = l.current;
        (0, tx.vq)(e, HTMLVideoElement) && (a ? ((e.currentTime = 0), e.play().catch(tD.tE)) : e.pause());
    }, [a]);
    let { hoverSpring: u } = (0, e3.z)({ hoverSpring: +!!a, config: K.config.gentle }),
        d = i.useCallback(() => {
            (0, eU._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ee.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: et.Cy.OPEN_GAME_LINK,
                    position: s,
                    impressionId: n.current?.getId(),
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, s, n]);
    return (0, r.jsxs)(eH.D, {
        tag: "div",
        className: o()(tw.FW, tw.Bm),
        onClick: d,
        "aria-label": t.cta.buttonLabel,
        [to]: !0,
        ...c,
        children: [
            (0, r.jsx)("div", {
                className: tw.Ve,
                children: (0, r.jsx)(eF.N, {
                    showVideo: !0,
                    assetRef: l,
                    imageAsset:
                        null != t.shelfImage
                            ? {
                                  asset: { url: t.shelfImage, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tw.pv, tw.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tw.pv, tw.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsx)(K.animated.div, {
                className: tw.hn,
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
function tB(e) {
    let { hero: t, game: s, contentPosition: n, shelfImage: l, impressionRef: a } = e,
        c = i.useRef(null),
        { isHovering: u, hoverProps: d } = tP(
            i.useCallback(
                (e) => {
                    (0, eB.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eW.HAw.QUEST_HOVER : eW.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: ee.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, et.jO)(ee.uF.QUEST_HOME_HERO_SHELF),
                            content_position: n,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        );
    i.useEffect(() => {
        let e = c.current;
        (0, tx.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tD.tE)) : e.pause());
    }, [u]);
    let h = i.useCallback(() => {
            (0, eU._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ee.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: et.Cy.OPEN_GAME_LINK,
                    position: n,
                    impressionId: a.current?.getId(),
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, n, a]),
        { scrollerRef: E, updateFadeEdges: g, maskImage: x } = tF(),
        v = i.useMemo(() => {
            let e = null != s.firstReleaseDate ? new Date(s.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                n = s.genres.at(0);
            return [
                t,
                null != n ? (0, tH.du)(n) : null,
                s.getCompanyByRole(tS.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [s]),
        _ = i.useMemo(() => v.length > 0, [v]);
    return (0, r.jsxs)(eH.D, {
        tag: "div",
        className: o()(tw.FW, tw.n7),
        onClick: h,
        [to]: !0,
        ...d,
        children: [
            (0, r.jsx)("div", { className: tw.hu }),
            (0, r.jsx)("div", {
                className: tw.fQ,
                children: (0, r.jsx)(eF.N, {
                    showVideo: !0,
                    assetRef: c,
                    imageAsset:
                        null != l
                            ? {
                                  asset: { url: l, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tw.pv, tw.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tw.pv, tw.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsxs)("div", {
                className: tw.iq,
                children: [
                    (0, r.jsxs)("div", {
                        className: tw.o7,
                        children: [
                            (0, r.jsx)(eP.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: s.name,
                            }),
                            _ &&
                                (0, r.jsx)("p", {
                                    className: tw.c9,
                                    children: v.map((e, t) =>
                                        (0, r.jsxs)(
                                            i.Fragment,
                                            {
                                                children: [
                                                    (0, r.jsx)(J.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-muted",
                                                        tag: "span",
                                                        children: e,
                                                    }),
                                                    t < v.length - 1 && (0, r.jsx)(tN.A, { width: 3, height: 3 }),
                                                ],
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsx)(K.animated.div, {
                        className: tw.hX,
                        style: { maskImage: x },
                        children: (0, r.jsx)(e9.vN, {
                            children: (0, r.jsx)(te.Ch, {
                                ref: E,
                                className: o()(tw.hw, tw.d1),
                                onScroll: g,
                                fade: !u,
                                children: (0, r.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tw.W1,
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
function tW(e) {
    let { heroId: t, questId: s, contentPosition: n } = e,
        l = (0, eM.WS)(),
        r = i.useCallback(
            (e) => {
                l({
                    adContentId: t,
                    relatedQuestId: s,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    event: e ? eW.HAw.QUEST_HOVER : eW.HAw.QUEST_HOVER_OFF,
                    properties: {
                        content_id: ee.uF.QUEST_HOME_HERO_SHELF,
                        content_name: (0, et.jO)(ee.uF.QUEST_HOME_HERO_SHELF),
                        content_position: n,
                    },
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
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
function tV(e) {
    let { heroId: t, questId: s, contentPosition: n, onQuestCtaClick: l } = e,
        { isHovering: r, hoverProps: a } = tW({ heroId: t, questId: s, contentPosition: n }),
        o = (0, tA.wW)();
    return {
        isHovering: r,
        hoverProps: a,
        handleClick: i.useCallback(() => {
            (l(s),
                (0, eR.r)({
                    type: eI.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    adCreativeId: t,
                    relatedQuestId: s,
                    questContentCTA: et.Cy.VIEW_QUESTS,
                    surfaceId: ee.uF.QUEST_HOME_HERO_SHELF,
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: n,
                    impressionId: o(),
                }));
        }, [l, t, s, n, o]),
    };
}
function tG(e) {
    let { heroId: t, quest: s, onQuestCtaClick: n, contentPosition: l, className: a } = e,
        c = i.useMemo(() => new Date(s.config.expiresAt), [s.config.expiresAt]),
        { days: u, hours: d, minutes: m, seconds: E } = (0, tp.A)(c, tb.A.Millis.MINUTE),
        g = i.useMemo(
            () =>
                (0, tT.uN)(
                    { days: u, hours: d, minutes: m, seconds: E },
                    { days: ea.t["Ux/De1"], hours: ea.t.Lzd5Ie, minutes: ea.t.odmpbP },
                ),
            [u, d, m, E],
        ),
        x = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        v = i.useMemo(() => (0, tI.mq)(s.config, x), [s.config, x]),
        j = i.useMemo(() => {
            var e;
            return (
                (e = s.config),
                (function (e) {
                    switch (e.type) {
                        case tU.l.IN_GAME:
                            return ea.intl.string(ea.t["O/J2kr"]);
                        case tU.l.COLLECTIBLE:
                            return ea.intl.string(ea.t.Jg17Ut);
                        case tU.l.VIRTUAL_CURRENCY:
                            return ea.intl.string(ea.t.ElYQFS);
                        default:
                            return null;
                    }
                })((0, tR.xv)(e)) ?? (0, tI.mq)(e, x)
            );
        }, [s.config, x]),
        { completedRatio: C, completedRatioDisplay: S } = (0, eT.O9)(s),
        p = i.useMemo(() => (0, tI.wo)(s.config, x), [s.config, x]),
        {
            isHovering: N,
            hoverProps: O,
            handleClick: T,
        } = tV({ heroId: t, questId: s.id, contentPosition: l, onQuestCtaClick: n }),
        { hoverSpring: b } = (0, e3.z)({ hoverSpring: +!!N, config: K.config.gentle });
    return (0, r.jsxs)(eH.D, {
        tag: "div",
        className: o()(tw.FW, tw.$R, a),
        onClick: T,
        "aria-label": ea.intl.string(ea.t["th2+0j"]),
        [to]: !0,
        ...O,
        children: [
            (0, r.jsx)("div", { className: tw.hu }),
            (0, r.jsxs)(_.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, r.jsx)(tf.E, { type: { text: j } }),
                    (0, r.jsx)(K.animated.div, {
                        style: { opacity: (0, tM.a)(b.to([0, 1], [1, 0])) },
                        children: (0, r.jsx)(tf.E, { type: { text: g }, icon: tv.ClockIcon }),
                    }),
                ],
            }),
            (0, r.jsx)(K.animated.div, {
                className: tw.Tr,
                style: { transform: b.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, r.jsx)(ty.A, {
                    percentComplete: C,
                    overlayText: N && null != p ? `${p}` : void 0,
                    size: 120,
                    children: (0, r.jsx)(tQ.A, {
                        quest: s,
                        location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: N,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, r.jsx)(K.animated.div, {
                className: tw.tw,
                style: {
                    opacity: (0, tM.a)(b.to([0, 1], [1, 0])),
                    transform: b.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, r.jsxs)(_.B, {
                    gap: 4,
                    children: [
                        (0, r.jsx)(J.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tw.Ht,
                            children: v,
                        }),
                        (0, r.jsxs)(_.B, {
                            align: "start",
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, r.jsxs)(_.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tw.tv,
                                    children: [
                                        (0, r.jsx)(t_.CircleCheckIcon, {
                                            size: "xs",
                                            color: e4.A.colors.ICON_MUTED.css,
                                            className: tw.K3,
                                        }),
                                        (0, r.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tw.eA,
                                            children: s.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)(_.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tw.qB,
                                    children: [
                                        (0, tL.pv)(s.config) === tg.Z.VIDEO
                                            ? (0, r.jsx)(tj.CirclePlayIcon, {
                                                  size: "xs",
                                                  color: e4.A.colors.ICON_MUTED.css,
                                              })
                                            : (0, r.jsx)(tC.GameControllerIcon, {
                                                  size: "xs",
                                                  color: e4.A.colors.ICON_MUTED.css,
                                              }),
                                        (0, r.jsx)(J.E, {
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
            (0, r.jsx)(K.animated.div, {
                className: tw.um,
                style: { transform: b.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    onClick: (e) => {
                        (e.stopPropagation(), T());
                    },
                    text: ea.intl.string(ea.t["th2+0j"]),
                }),
            }),
        ],
    });
}
var tz = s(211824),
    t$ = s(164900),
    tK = s(161005);
let tY = [
    { key: "client-theme", icon: e5.PaintPaletteIcon, label: ei.default.TTUKuI },
    { key: "display-name-style", icon: e8.LettersIcon, label: ea.t.NEzEws },
    { key: "app-icon", icon: e7.ClydeIcon, label: ea.t.RPh2ou },
];
function tX(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = G(),
        { hoverProps: a } = tP(
            i.useCallback(
                (e) => {
                    (0, eB.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eW.HAw.QUEST_HOVER : eW.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: ee.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, et.jO)(ee.uF.QUEST_HOME_HERO_SHELF),
                            content_position: s,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, s],
            ),
        ),
        c = i.useRef(null),
        [u, d] = i.useState({ top: !1, bottom: !1 }),
        h = i.useCallback(() => {
            let e = c.current;
            if (null == e) return;
            let t = e.getDistanceFromTop() > 4,
                s = e.getDistanceFromBottom() > 4;
            d((e) => (e.top === t && e.bottom === s ? e : { top: t, bottom: s }));
        }, []);
    i.useLayoutEffect(() => {
        h();
    }, [h]);
    let { topFade: E, bottomFade: g } = (0, e3.z)({
            topFade: +!!u.top,
            bottomFade: +!!u.bottom,
            config: { ...K.config.gentle, duration: 100 },
        }),
        x = i.useCallback(() => {
            ((0, eR.r)({
                type: eI.F.CLICK_INTERNAL,
                adCreativeType: m.p.QUEST_HOME_HERO,
                adCreativeId: t.id,
                questContentCTA: et.Cy.OPEN_AD_PERK_MODAL,
                surfaceId: ee.uF.QUEST_HOME_HERO_SHELF,
                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                questContentPosition: s,
                impressionId: n.current?.getId(),
            }),
                (0, er.A)({ sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF }));
        }, [t.id, s, n]);
    return (0, r.jsxs)("div", {
        className: o()(t$.Nr, tK.Tp, { [tK.D7]: !l }),
        [to]: !0,
        ...a,
        children: [
            (0, r.jsxs)("div", {
                className: t$.$_,
                children: [
                    (0, r.jsx)("div", { className: t$.qx }),
                    (0, r.jsx)(e6.r, { alt: "", ariaHidden: !0, width: 244, className: t$.yr }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: t$.Qs,
                children: [
                    (0, r.jsx)(K.animated.div, {
                        className: t$.ns,
                        style: {
                            maskImage: (0, K.to)(
                                [E, g],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, r.jsx)(e9.vN, {
                            children: (0, r.jsx)(te.zC, {
                                ref: c,
                                className: t$.zH,
                                onScroll: h,
                                children: (0, r.jsxs)(_.B, {
                                    gap: 20,
                                    children: [
                                        (0, r.jsxs)(_.B, {
                                            gap: 12,
                                            children: [
                                                (0, r.jsx)(eP.D, {
                                                    variant: "heading-xl/semibold",
                                                    color: "text-strong",
                                                    children: ea.intl.string(ei.default["fShp/D"]),
                                                }),
                                                (0, r.jsx)(J.E, {
                                                    variant: "body-sm/medium",
                                                    color: "text-default",
                                                    children: ea.intl.format(ei.default.lCtBoO, {
                                                        nonPremiumEndDate: tz.Fg,
                                                        premiumEndDate: tz.zv,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, r.jsx)(_.B, {
                                            gap: 8,
                                            children: tY.map((e) => {
                                                let { key: t, icon: s, label: n } = e;
                                                return (0, r.jsxs)(
                                                    _.B,
                                                    {
                                                        direction: "horizontal",
                                                        align: "center",
                                                        gap: 8,
                                                        children: [
                                                            (0, r.jsx)(s, {
                                                                size: "refresh_sm",
                                                                color: e4.A.colors.ICON_DEFAULT.css,
                                                            }),
                                                            (0, r.jsx)(J.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-default",
                                                                children: ea.intl.string(n),
                                                            }),
                                                        ],
                                                    },
                                                    t,
                                                );
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        }),
                    }),
                    (0, r.jsx)("div", {
                        children: (0, r.jsx)(f.$, {
                            variant: "primary",
                            fullWidth: !0,
                            text: ea.intl.string(ei.default["KX1/jp"]),
                            onClick: x,
                        }),
                    }),
                ],
            }),
        ],
    });
}
let tJ = [0, 0.01];
var tZ = s(418842),
    t0 = s(129230),
    t1 = s(403362),
    t2 = s(856383);
let t4 = (0, eS.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var t6 = s(792620);
function t5(e, t, s) {
    if (null != s) {
        if (e) {
            let e = s.to({ range: [0, 0.25, 0.75, 1], output: [0, 1, 1, 0] });
            return {
                "--custom-quest-highlight-blur": (0, K.to)([e], (e) => `${25 * e}px`),
                "--custom-quest-highlight-alpha": (0, K.to)([e], (e) => `${e}`),
            };
        }
        if (t) return { opacity: (0, K.to)([s.to({ range: [0, 0.25, 0.75, 1], output: [1, 0.4, 0.4, 1] })], (e) => e) };
    }
}
var t8 = s(531525),
    t7 = s(726356);
function t3(e) {
    let { hero: t, shelfQuests: s, isBannerLoading: n, onQuestCtaClick: l } = e,
        a = (0, tZ.C)(),
        { enabled: c } = t4.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        u = (0, D.kV)(t),
        d = G(),
        h = c && !u,
        E = (function (e) {
            let [t, s] = i.useState(null),
                n = i.useContext(tr.X),
                l = el((e) => e.setIsIntroCardScrolledPast);
            return (
                i.useEffect(() => {
                    if (!e || null == t) return;
                    let s = new IntersectionObserver(
                        (e) => {
                            let t = e.at(-1);
                            if (null == t) return;
                            let s = t.rootBounds?.top ?? 0;
                            l(
                                t.boundingClientRect.height > 0 &&
                                    t.intersectionRatio <= 0.01 &&
                                    t.boundingClientRect.top < s,
                            );
                        },
                        { root: n?.current?.getScrollerNode() ?? null, rootMargin: "-30px 0px 0px 0px", threshold: tJ },
                    );
                    return (
                        s.observe(t),
                        () => {
                            (s.disconnect(), l(!1));
                        }
                    );
                }, [e, t, n, l]),
                s
            );
        })(u),
        g = i.useMemo(
            () =>
                h
                    ? (s
                          .map((e) => (0, t6.xc)(e) ?? (0, t6._3)(e)?.at(0) ?? null)
                          .filter(t1.Vq)
                          .at(0) ?? null)
                    : null,
            [s, h],
        ),
        { isLoading: x, data: f, error: v } = (0, e2.I)(g),
        j = (0, e1.A)(f),
        C = h && null != f && !j;
    i.useEffect(() => {
        h &&
            null != g &&
            null != v &&
            (t0.default.track(eW.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: m.p.QUEST_HOME_HERO,
                application_ids: [g],
            }),
            t2.A.captureException(v, { tags: { source: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [h, v, t.id, g]);
    let S = i.useMemo(
            () => (C ? (null != t.shelfImage ? t.shelfImage : (f?.getCoverURL(512) ?? null)) : null),
            [C, t, f],
        ),
        p = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                [s, n] = i.useState(void 0);
            return (
                i.useEffect(() => {
                    let s = !1;
                    return (
                        (null != e
                            ? (async function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                                      s = e0.get(`${e}-${t}`);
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
                                                      ? (s((0, eZ.Sf)(l, t, 10)),
                                                        (l.onerror = null),
                                                        (l.onload = null),
                                                        (l = null))
                                                      : n("image is null");
                                              }),
                                              (l.src = e));
                                      })
                                  ).map((e) => {
                                      let [t, s, n] = e;
                                      return (0, eJ.Ob)(t, s, n);
                                  });
                                  return (e0.set(`${e}-${t}`, n), n);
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
            i.useMemo(() => (null != S ? (0, eQ.UX)(S, { format: "webp", width: 400, height: 600 }) : null), [S]),
            8,
        ),
        N = i.useMemo(() => (null == p ? null : (0, eK.Z)(p)), [p]),
        O = i.useMemo(() => {
            if (null != N)
                return {
                    "--custom-hero-shelf-scrim-gradient-start": N[0],
                    "--custom-hero-shelf-scrim-gradient-end": N[1],
                };
        }, [N]);
    return n || x
        ? (0, r.jsx)(t9, { numShelfCards: s.length + 1, hasWideLeadingTile: c || u })
        : (0, r.jsx)("div", {
              ref: E,
              children: (0, r.jsx)(tE, {
                  className: o()(t7.vo, { [tK.vo]: u }),
                  overflowAmount: 25,
                  maskWidth: (0, ti.Qm)(a),
                  maskMarginMultiplier: 0.75,
                  children: (0, r.jsxs)(_.B, {
                      className: t7.I2,
                      direction: "horizontal",
                      fullWidth: !1,
                      gap: 20,
                      style: O,
                      children: [
                          u &&
                              (0, r.jsx)(ek.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, s) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(tX, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          !c &&
                              !u &&
                              (0, r.jsx)(ek.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, s) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(tq, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          C &&
                              (0, r.jsx)(ek.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, s) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(tB, {
                                              hero: t,
                                              game: f,
                                              shelfImage: S,
                                              contentPosition: 0,
                                              impressionRef: s,
                                          }),
                                      }),
                              }),
                          s.map((e, s) =>
                              (0, r.jsx)(
                                  ek.Z,
                                  {
                                      adContentId: t.id,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      relatedQuestId: e.id,
                                      questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                      questContentPosition: s + 1,
                                      sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                      children: (n) =>
                                          (0, r.jsx)("div", {
                                              ref: (e) => {
                                                  n.current = e;
                                              },
                                              children: (0, r.jsx)(tG, {
                                                  heroId: t.id,
                                                  quest: e,
                                                  onQuestCtaClick: l,
                                                  contentPosition: s + 1,
                                                  className: u ? o()(tK.Tp, { [tK.D7]: !d }) : void 0,
                                              }),
                                          }),
                                  },
                                  e.id,
                              ),
                          ),
                      ],
                  }),
              }),
          });
}
function t9(e) {
    let { numShelfCards: t, hasWideLeadingTile: s, leadingTileClassName: n = t7.E8 } = e,
        l = (0, tZ.C)(),
        i = s ? Math.max(t, 3) : Math.max(t, 4);
    return (0, r.jsx)(tE, {
        className: t7.vo,
        overflowAmount: 25,
        maskWidth: (0, ti.Qm)(l),
        maskMarginMultiplier: 0.75,
        children: (0, r.jsx)(_.B, {
            className: t7.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: i }).map((e, t) =>
                (0, r.jsx)("div", { className: o()(t8.m, t7.W_, { [n]: s && 0 === t }) }, t),
            ),
        }),
    });
}
var se = s(451988),
    st = s(366010),
    ss = s(736653),
    sn = s(157695),
    sl = s(262056),
    sr = s(779106),
    si = (((l = {}).LOCKED = "locked"), (l.CLAIMABLE = "claimable"), (l.CLAIMED = "claimed"), l);
function sa(e) {
    let { isAllCompleted: t, isClaimed: s } = e;
    return s ? "claimed" : t ? "claimable" : "locked";
}
var so = s(175248),
    sc = s(321538),
    su = s(334951),
    sd = s(379261),
    sm = s(328162),
    sh = s(866665),
    sE = s(194261),
    sg = s(318254),
    sx = s(947641),
    sf = s(140735),
    sv = s(870273),
    s_ = s(646917),
    sj = s(442734);
function sC(e) {
    let { reward: t, className: s } = e,
        n = (function (e) {
            switch (e.type) {
                case tU.l.REWARD_CODE:
                    return ea.intl.string(ea.t.Ciw3Z9);
                case tU.l.IN_GAME:
                    return ea.intl.string(ea.t["O/J2kr"]);
                case tU.l.COLLECTIBLE:
                    return ea.intl.string(ea.t.Jg17Ut);
                case tU.l.VIRTUAL_CURRENCY:
                    return ea.intl.string(ea.t.ElYQFS);
                default:
                    return null;
            }
        })(t);
    return null == n
        ? null
        : (0, r.jsx)("div", { className: s, children: (0, r.jsx)(tf.E, { type: { text: n }, variant: "primary" }) });
}
var sS = s(265872),
    sp = s(165862),
    sN = s(477782),
    sO = s(365199),
    sT = s(153229);
function sb(e) {
    return (0, h.bG)([tO.default], () => tO.default.getCurrentUser()?.isStaff() === !0)
        ? (0, r.jsx)(sH, { ...e })
        : null;
}
function sH(e) {
    let { heroId: t, className: s, onOpen: n, onClose: l } = e,
        a = (0, e$.c)(t),
        o = i.useRef(null);
    return a
        ? (0, r.jsx)(sS.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              onRequestOpen: n,
              onRequestClose: l,
              animation: sS.Y.Animation.NONE,
              renderPopout: (e) => {
                  let { closePopout: s } = e;
                  return (0, r.jsx)(sp.W, {
                      "data-menu-migrated": !0,
                      navId: "quest-series-reward-preview",
                      onClose: s,
                      onSelect: s,
                      "aria-label": ea.intl.string(ea.t.ogxXGq),
                      children: (0, r.jsx)(sN.rX, {
                          label: ea.intl.string(ea.t["Ape+mm"]),
                          children: (0, r.jsx)(sN.Dr, {
                              id: "reset-reward",
                              label: ea.intl.string(ea.t.btEz0m),
                              action: () => (0, sT.s6)(t),
                          }),
                      }),
                  });
              },
              children: (e) =>
                  (0, r.jsx)("div", {
                      ref: o,
                      className: s,
                      children: (0, r.jsx)(ts.K, {
                          ...e,
                          icon: sO.MoreHorizontalIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": ea.intl.string(ea.t["Ape+mm"]),
                      }),
                  }),
          })
        : null;
}
var sA = s(926304),
    sR = s(869431);
function sI(e) {
    let { claimState: t, totalCount: s, isClaiming: n, onClick: l } = e;
    switch (t) {
        case si.CLAIMED:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "secondary",
                onClick: l,
                text: ea.intl.string(ea.t.vTgCWx),
            });
        case si.CLAIMABLE:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "expressive",
                icon: sm.LockUnlockedIcon,
                loading: n,
                onClick: l,
                text: ea.intl.string(ea.t.cfY4PE),
            });
        case si.LOCKED:
            return (0, r.jsx)(sh.m, {
                text: ea.intl.formatToPlainString(ea.t.DHHjEO, { count: s }),
                position: "top",
                tag: "div",
                asContainer: !0,
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    disabled: !0,
                    variant: "expressive",
                    icon: sE.LockIcon,
                    text: ea.intl.string(ea.t.cfY4PE),
                }),
            });
    }
}
let sL = i.memo(function (e) {
    let { quest: t, useQuestName: s, isCompleted: n, onClick: l } = e,
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = (0, tI.wo)(t.config, a),
        { completedRatio: u, completedRatioDisplay: d } = (0, eT.O9)(t),
        m = (0, eT.fc)(t),
        E = (0, sv.mU)({
            quest: t,
            taskDetails: m,
            location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
            withoutMarkdown: !0,
        }),
        g = s ? t.config.messages.questName : E,
        [x, f] = i.useState(!1),
        [v, _] = i.useState(!1),
        j = x || v,
        C =
            null != c
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(sg.OrbsIcon, { size: "xxs", color: "currentColor" }),
                          (0, r.jsx)(J.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ea.intl.formatToPlainString(ea.t.YMor7k, { count: c }),
                          }),
                      ],
                  })
                : (0, r.jsx)(J.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      lineClamp: 1,
                      className: sA.eI,
                      children: (0, tI.mq)(t.config, a),
                  });
    return (0, r.jsxs)(eH.D, {
        className: o()(sA.W0, sR.nM),
        "data-marquee-active": v,
        onClick: () => l(t.id),
        onMouseEnter: () => f(!0),
        onMouseLeave: () => f(!1),
        onFocus: () => _(!0),
        onBlur: () => _(!1),
        children: [
            (0, r.jsx)("div", {
                className: o()(sA.Sb, { [sA.Gt]: n && !j }),
                children: (0, r.jsx)(ty.A, {
                    size: 41,
                    style: "small",
                    percentComplete: u,
                    overlayText: j ? d : void 0,
                    overlayTextVariant: "body-xs/medium",
                    children: (0, r.jsxs)("div", {
                        className: sA.LL,
                        children: [
                            (0, r.jsx)(tQ.A, {
                                quest: t,
                                location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                autoplay: !1,
                                fullWidth: !0,
                            }),
                            n &&
                                (0, r.jsx)("div", {
                                    className: sA.Nd,
                                    children: (0, r.jsx)(sx.CheckmarkLargeBoldIcon, {
                                        size: "xs",
                                        color: e4.A.colors.STATUS_POSITIVE,
                                    }),
                                }),
                        ],
                    }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: sA.HG,
                children: [
                    (0, r.jsx)("div", {
                        className: sA.Oj,
                        children: (0, r.jsx)(sd.r, { variant: "body-sm/medium", children: g }),
                    }),
                    n
                        ? (0, r.jsxs)("div", {
                              className: sA.Ki,
                              "data-interacting": j,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: o()(sA.d1, sA.c3),
                                      "aria-hidden": j,
                                      children: (0, r.jsx)(J.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: ea.intl.string(ea.t.vlGTLf),
                                      }),
                                  }),
                                  (0, r.jsx)("div", { className: o()(sA.d1, sA.tN), "aria-hidden": !j, children: C }),
                              ],
                          })
                        : (0, r.jsx)("div", { className: sA.d1, children: C }),
                ],
            }),
        ],
    });
});
function sy(e) {
    let { hero: t, series: s, onTaskClick: n, onClaimClick: l } = e,
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = t.features.includes(su.v.REWARDED_QUEST_SERIES_CHECKLIST_BRANDING),
        { rewardQuest: u } = s,
        d = (0, tI.wo)(u.config, a),
        m = (0, s_.z)(),
        E = (0, eT.SD)(u, m),
        g = u.config.rewardsConfig.rewards.at(0),
        x = null != g ? (0, tI.mq)(u.config, a) : null,
        f = sa(s),
        { isHovering: v, hoverProps: j } = tW({ heroId: t.id, contentPosition: 0 }),
        [C, S] = i.useState(!1),
        { scrollerRef: p, updateFadeEdges: N, maskImage: O } = tF(s.quests.length);
    return (0, r.jsxs)("div", {
        className: o()(sA.Nr, { [sA.$_]: 2 === s.quests.length }),
        ...j,
        children: [
            (0, r.jsxs)("div", {
                className: sA.Kg,
                children: [
                    null != g && (0, r.jsx)(sC, { reward: g, className: sA.b7 }),
                    (0, r.jsxs)(_.B, {
                        align: "center",
                        justify: "center",
                        gap: 16,
                        className: sA.IP,
                        children: [
                            (0, r.jsx)(sh.m, {
                                text: ea.intl.string(ea.t.mNK32X),
                                position: "top",
                                children: (0, r.jsx)("div", {
                                    className: sA.Aj,
                                    children: (0, r.jsx)(sl.A, {
                                        current: s.completedCount,
                                        target: s.totalCount,
                                        strokeWidth: 4,
                                        children: (0, r.jsxs)("div", {
                                            className: sA.Du,
                                            children: [
                                                (0, r.jsx)(tQ.A, {
                                                    quest: u,
                                                    location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                                    questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    className: sA.x6,
                                                    autoplay: v,
                                                    fullWidth: !0,
                                                }),
                                                (0, r.jsx)("div", {
                                                    className: sA.B1,
                                                    children: (0, r.jsx)(J.E, {
                                                        variant: "body-lg/medium",
                                                        color: "text-strong",
                                                        className: sA.sh,
                                                        children: `${s.completedCount}/${s.totalCount}`,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                            (0, r.jsxs)(_.B, {
                                align: "center",
                                gap: 4,
                                className: sA.zN,
                                children: [
                                    (0, r.jsxs)(_.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 4,
                                        wrap: !0,
                                        children: [
                                            null != d &&
                                                (0, r.jsx)(sg.OrbsIcon, {
                                                    size: "xs",
                                                    color: e4.A.colors.TEXT_STRONG,
                                                    "aria-hidden": !0,
                                                }),
                                            (0, r.jsx)(J.E, {
                                                variant: "body-md/semibold",
                                                color: "text-strong",
                                                lineClamp: 2,
                                                className: sA.Ht,
                                                children:
                                                    null != d
                                                        ? (0, r.jsxs)(r.Fragment, {
                                                              children: [
                                                                  (0, r.jsx)("span", {
                                                                      "aria-hidden": !0,
                                                                      children: ea.intl.formatToPlainString(
                                                                          ea.t.YMor7k,
                                                                          { count: d },
                                                                      ),
                                                                  }),
                                                                  (0, r.jsx)(sf.A, { children: x }),
                                                              ],
                                                          })
                                                        : x,
                                            }),
                                            E &&
                                                (0, r.jsx)(sj.e, {
                                                    questId: u.id,
                                                    questConfig: u.config,
                                                    orbMultiplierEligibility: m,
                                                }),
                                        ],
                                    }),
                                    (0, r.jsx)(J.E, {
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children:
                                            f === si.CLAIMED
                                                ? ea.intl.string(ea.t.B2FrZ9)
                                                : ea.intl.format(ea.t.Okjub1, {
                                                      completed: s.completedCount,
                                                      total: s.totalCount,
                                                  }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        children: (0, r.jsx)(sI, {
                            claimState: f,
                            totalCount: s.totalCount,
                            isClaiming: s.isClaiming,
                            onClick: l,
                        }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: sA.Qw,
                children: [
                    (0, r.jsxs)("div", {
                        className: sA.J8,
                        children: [
                            (0, r.jsx)(_.B, {
                                gap: 8,
                                fullWidth: !1,
                                padding: { left: 24, right: 24 },
                                className: sA.Uy,
                                children: (0, r.jsx)(eP.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: ea.intl.format(ea.t.YUUS6I, { count: s.totalCount }),
                                }),
                            }),
                            (0, r.jsx)(sb, {
                                heroId: t.id,
                                className: o()(sA.sr, { [sA.e$]: v || C }),
                                onOpen: () => S(!0),
                                onClose: () => S(!1),
                            }),
                        ],
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        className: sA.C7,
                        children: ea.intl.string(ea.t.tXrSEX),
                    }),
                    (0, r.jsx)(K.animated.div, {
                        className: sA.Ue,
                        style: { maskImage: O },
                        children: (0, r.jsx)(te.Ch, {
                            ref: p,
                            className: o()(sA.ig, tw.d1),
                            onScroll: N,
                            fade: !v,
                            children: (0, r.jsx)(_.B, {
                                gap: 16,
                                fullWidth: !1,
                                padding: { top: 4, left: 24, right: 24, bottom: 16 },
                                children: s.quests.map((e, t) =>
                                    (0, r.jsx)(
                                        sL,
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
var sQ = s(409626),
    sM = s(270045),
    sU = s(614972),
    sF = s(742070),
    sk = s(443541),
    sD = s(743368),
    sw = s(452411),
    sP = s(79545);
function sq(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, contentPosition: l } = e,
        i = (0, sP.Pd)(t),
        a = (0, h.bG)([eL.A], () => i === sP.UA.UNENROLLED && null != eL.A.questEnrollmentBlockedUntil, [i]),
        o = !(0, t6.no)(t) || ![sP.UA.ENROLLED, sP.UA.UNENROLLED, sP.UA.INCOMPLETE].includes(i),
        c = i === sP.UA.EXPIRED || i === sP.UA.EXPIRED_CLAIMED || (i === sP.UA.CLAIMED && (0, t6.GL)(t)),
        u = (0, eT.do)({ quest: t, content: s, ctaContent: et.Cy.OPEN_GAME_LINK, sourceQuestContent: n });
    return (0, r.jsxs)(x.e, {
        direction: "horizontal",
        fullWidth: !0,
        wrap: !1,
        size: "md",
        children: [
            o &&
                (c
                    ? (0, r.jsx)(f.$, { variant: "secondary", text: t.config.ctaConfig.buttonLabel, onClick: u })
                    : (0, r.jsx)(sh.m, {
                          text: ea.intl.string(ea.t.LLLLPD),
                          position: "top",
                          align: "center",
                          ariaHidden: !0,
                          children: (0, r.jsx)(ts.K, {
                              variant: "secondary",
                              icon: sD.LinkExternalMediumIcon,
                              "aria-label": ea.intl.string(ea.t.LLLLPD),
                              onClick: u,
                          }),
                      })),
            !c &&
                !a &&
                (0, r.jsx)(sw.A, {
                    quest: t,
                    surface: sP.V3.QUEST_HOME_SERIES_SHELF_TILE,
                    analyticsCtxQuestContent: s,
                    analyticsCtxSourceQuestContent: n,
                    analyticsCtxQuestContentPosition: l,
                }),
            a &&
                (0, r.jsx)(f.$, {
                    variant: "primary",
                    text: ea.intl.string(ea.t.vY9GgG),
                    onClick: () => (0, sc.m6)(t, s, n),
                }),
        ],
    });
}
var sB = s(875228);
let sW = { width: 300, height: 130 };
function sV(e) {
    let [t, s] = i.useState(0),
        n = i.useCallback((e) => {
            s(e.target.clientHeight);
        }, []);
    return ((0, tt.g)(e, n, [], { fireOnMount: !0 }), t);
}
function sG(e) {
    let { quest: t, contentPosition: s, isHovering: n, hoverProps: l, visibilityRef: a } = e,
        c = t.userStatus?.completedAt != null,
        u = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        d = i.useMemo(() => (0, tI.mq)(t.config, u), [t.config, u]),
        { completedRatio: m, completedRatioDisplay: E } = (0, eT.O9)(t),
        g = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.HERO_IMAGE), [t]),
        x = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.HERO_VIDEO), [t]),
        f = i.useRef(null),
        v = (0, sv.A9)(
            t,
            ee.uF.QUEST_HOME_HERO_SHELF,
            tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sQ.GameProfileSources.QuestHome,
            f,
        ),
        j = (0, s_.z)(),
        C = (0, eT.SD)(t, j),
        [S, p] = i.useState(!1),
        [N, O] = i.useState(!1),
        T = i.useCallback(() => O(!0), []),
        b = i.useCallback(() => O(!1), []),
        H = (0, sU.c)({ onMenuOpen: T, onMenuClose: b }),
        A = n || S || N,
        [R, I] = i.useState(!1),
        L = i.useRef(null),
        y = sV(L),
        Q = A ? 0.6 : 1,
        M = y > 0 ? Math.max(0.3, Math.min(Q, y / 120)) : Q,
        U = i.useRef(null),
        F = sV(U);
    return (0, r.jsxs)("div", {
        ref: (e) => {
            a.current = e;
        },
        className: o()(sB.Nr, { [sB.uH]: A }),
        ...l,
        children: [
            (0, r.jsx)("div", {
                className: sB.vK,
                "aria-hidden": !0,
                children: (0, r.jsx)(eF.N, {
                    imageAsset: { asset: g, assetId: "QuestSeriesShelfCard", alt: "", className: sB._e },
                    videoAsset:
                        null != x
                            ? { asset: x, assetId: "QuestSeriesShelfCard_heroAnimated", className: sB.AI }
                            : void 0,
                    showVideo: A,
                    imageSize: sW,
                }),
            }),
            (0, r.jsx)("div", { className: sB.Am, "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: sB.qS, children: (0, r.jsx)(sF.Q, { quest: t }) }),
            (0, r.jsx)("div", {
                className: o()(sB.MK, { [sB.q_]: A }),
                children: (0, r.jsx)(sM.C, {
                    quest: t,
                    questContent: ee.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                    questContentPosition: s,
                    onOpen: () => p(!0),
                    onClose: () => p(!1),
                    hideLearnMore: !0,
                    shouldShowDisclosure: !0,
                    showShareLink: !0,
                    children: (e) =>
                        (0, r.jsx)(ts.K, {
                            ...e,
                            icon: sO.MoreHorizontalIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            "aria-label": ea.intl.string(ea.t.DEoVWZ),
                        }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: sB.rf,
                children: [
                    (0, r.jsx)("div", {
                        ref: L,
                        className: sB.Q8,
                        children: (0, r.jsx)("div", {
                            className: sB.f2,
                            style: { transform: `scale(${M})` },
                            onMouseEnter: () => I(!0),
                            onMouseLeave: () => I(!1),
                            children: (0, r.jsx)(ty.A, {
                                percentComplete: m,
                                size: 120,
                                overlayText: R ? E : void 0,
                                overlayTextVariant: "heading-xxl/medium",
                                children: (0, r.jsxs)("div", {
                                    className: sB.CZ,
                                    children: [
                                        (0, r.jsx)(tQ.A, {
                                            quest: t,
                                            location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                            questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            autoplay: A,
                                            fullWidth: !0,
                                        }),
                                        c &&
                                            (0, r.jsx)("div", {
                                                className: sB.in,
                                                children: (0, r.jsx)(sx.CheckmarkLargeBoldIcon, {
                                                    size: "md",
                                                    color: e4.A.colors.STATUS_POSITIVE,
                                                }),
                                            }),
                                    ],
                                }),
                            }),
                        }),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-sm/normal",
                        color: "text-strong",
                        className: o()(sB.gO, sB.t$),
                        "aria-hidden": A,
                        children: t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)(_.B, {
                        className: sB.oV,
                        direction: "horizontal",
                        gap: 4,
                        align: "center",
                        fullWidth: !1,
                        children: [
                            (0, tI.ks)(t.config) &&
                                (0, r.jsx)(sg.OrbsIcon, { size: "xs", color: e4.A.colors.TEXT_STRONG.css }),
                            (0, r.jsx)(J.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                className: sB.gO,
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        ref: f,
                        className: sB._c,
                        style: { "--custom-series-tile-reveal-height": `${F + 8}px` },
                        children: (0, r.jsxs)("div", {
                            ref: U,
                            className: sB.rL,
                            children: [
                                (0, r.jsx)(J.E, {
                                    variant: "body-xs/medium",
                                    color: "text-muted",
                                    className: sB.h_,
                                    children: v,
                                }),
                                (0, r.jsxs)(_.B, {
                                    className: sB.J5,
                                    direction: "horizontal",
                                    gap: 4,
                                    align: "center",
                                    fullWidth: !1,
                                    children: [
                                        (0, r.jsx)(J.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: ea.intl.string(ea.t.o6FLcF),
                                        }),
                                        C &&
                                            (0, r.jsxs)(r.Fragment, {
                                                children: [
                                                    (0, r.jsx)(tN.A, {
                                                        width: 3,
                                                        height: 3,
                                                        color: e4.A.colors.TEXT_MUTED.css,
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: sB.HL,
                                                        children: (0, r.jsx)(sk.f, {
                                                            questId: t.id,
                                                            orbMultiplierEligibility: j,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    className: sB.R$,
                                    children: (0, r.jsx)(sU.q.Provider, {
                                        value: H,
                                        children: (0, r.jsx)(sq, {
                                            quest: t,
                                            questContent: ee.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                                            sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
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
function sz(e) {
    let { heroId: t, quest: s, contentPosition: n } = e,
        { isHovering: l, hoverProps: i } = tV({ heroId: t, questId: s.id, contentPosition: n, onQuestCtaClick: tD.tE });
    return (0, r.jsx)(ek.R, {
        questOrQuests: s,
        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
        questContentPosition: n,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
        children: (e) =>
            (0, r.jsx)(sG, { quest: s, contentPosition: n, isHovering: l, hoverProps: i, visibilityRef: e }),
    });
}
var s$ = s(288613),
    sK = s(51551);
let sY = 4 * tb.A.Millis.SECOND,
    sX = "checklist";
function sJ(e) {
    let { endsAt: t } = e,
        s = i.useMemo(() => new Date(t), [t]),
        { days: n, hours: l } = (0, tp.A)(s, tb.A.Millis.MINUTE),
        a =
            n > 0
                ? ea.intl.formatToPlainString(ea.t["TuX+HW"], { days: n })
                : ea.intl.formatToPlainString(ea.t.jvorWm, { hours: Math.max(l, 1) });
    return (0, r.jsx)(tf.E, { type: { text: a }, icon: tv.ClockIcon, variant: "expressive" });
}
function sZ(e) {
    let { series: t, onClick: s } = e,
        { rewardQuest: n } = t,
        l = (0, sr.l)(n.config, tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP),
        a = i.useMemo(() => {
            let e = (0, eQ.tW)(n, eQ.fY.REWARD, void 0, void 0, l);
            return e.isAnimated ? (0, eQ.WV)(e.url) : e.url;
        }, [n, l]);
    return (0, r.jsx)(eH.D, {
        className: sK.b2,
        "aria-label": ea.intl.string(ea.t.mNK32X),
        onClick: s,
        children: (0, r.jsx)("div", {
            className: sK.Z$,
            children: (0, r.jsx)(sl.A, {
                current: t.completedCount,
                target: t.totalCount,
                strokeWidth: 9,
                segmentGap: 8,
                children: (0, r.jsx)("div", {
                    className: sK.Q$,
                    children:
                        null != a &&
                        (0, r.jsx)(eb._M, {
                            id: "QuestHomeSeriesShelf_headerReward",
                            children: (e) => (0, r.jsx)("img", { ref: e, src: a, alt: "", className: sK.rl }),
                        }),
                }),
            }),
        }),
    });
}
function s0(e) {
    let { hero: t, series: s, onTaskClick: n } = e,
        l = (0, tA.wW)(),
        a = (0, eT.Hv)(),
        o = i.useCallback(
            (e, t) => {
                ((0, eR.r)({
                    type: eI.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST,
                    adCreativeId: e,
                    questContentCTA: et.Cy.QUEST_SERIES_LIST_ITEM,
                    surfaceId: ee.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                    questContentPosition: t,
                    impressionId: l(),
                }),
                    n(e, t));
            },
            [l, n],
        ),
        c = i.useCallback(() => {
            let e = sa(s) === si.CLAIMED,
                n = a && !e;
            if (
                ((0, eR.r)({
                    type: eI.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    adCreativeId: t.id,
                    relatedQuestId: s.rewardQuest.id,
                    questContentCTA: e ? et.Cy.SHOW_REWARD : n ? et.Cy.QUEST_ACCESS_SUSPENDED : et.Cy.CLAIM_REWARD,
                    surfaceId: ee.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: 0,
                    impressionId: l(),
                }),
                n)
            )
                return void (0, sc.FS)();
            let r = tO.default.getCurrentUser(),
                i = (0, tI.ks)(s.rewardQuest.config) ? r?.verified === !0 : r?.hasVerifiedEmailOrPhone() === !0;
            if (!e && !i) return void (0, so.E)();
            let o = sn.A.getQuestHomeHero();
            (0, sc.Ky)({ hero: o?.id === t.id ? o : t });
        }, [t, s, l, a]);
    return (0, r.jsx)(sy, { hero: t, series: s, onTaskClick: o, onClaimClick: c });
}
function s1(e) {
    let { isHighlighted: t, isDimmed: s, highlightAnimationProgress: n, highlightCount: l, ref: a, children: c } = e,
        u = i.useMemo(() => t5(t, s, n), [t, s, n]);
    return (0, r.jsxs)(K.animated.div, {
        ref: a,
        className: o()(sK.Nr, { [s$.XB]: t, [sK.Gh]: t }),
        style: u,
        [to]: !0,
        children: [
            t &&
                (0, r.jsx)("div", {
                    className: s$.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: s$.E4 }, l),
                }),
            c,
        ],
    });
}
function s2(e) {
    let { hero: t, series: s, isBannerLoading: n } = e,
        l = (0, tZ.C)(),
        a = (0, ss.Ay)(),
        c = a === eW.NJ8.DARK || a === eW.NJ8.ASH,
        u = (0, ti.Qm)(l),
        d = i.useRef(null),
        h = i.useRef(new Map()),
        [E, g] = i.useState(null),
        [x, f] = i.useState(0),
        [{ highlightAnimationProgress: v }, j] = (0, e3.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: sY },
        })),
        [C] = i.useState(() => new se.Ep());
    i.useEffect(() => () => C.stop(), [C]);
    let p = i.useCallback(
            (e) => {
                let t = h.current.get(e);
                null != t &&
                    (d.current?.scrollCardIntoView(t),
                    g(e),
                    f((e) => e + 1),
                    S.Ay.useReducedMotion ||
                        j({
                            from: { highlightAnimationProgress: 0 },
                            to: { highlightAnimationProgress: 1 },
                            reset: !0,
                        }),
                    C.start(sY, () => g(null)));
            },
            [j, C],
        ),
        N = i.useCallback(() => p(sX), [p]),
        O = (function (e) {
            switch (e) {
                case tU.l.REWARD_CODE:
                    return ea.intl.string(ea.t.UvvTv6);
                case tU.l.COLLECTIBLE:
                    return ea.intl.string(ea.t.nWBLJi);
                case tU.l.VIRTUAL_CURRENCY:
                    return ea.intl.string(ea.t["br9VB+"]);
                default:
                    return null;
            }
        })(s.rewardsConfig.rewards.at(0)?.type),
        T = s.rewardQuest.config,
        b = T.cosponsorMetadata?.name ?? T.messages.gamePublisher;
    return n
        ? (0, r.jsx)(t9, {
              numShelfCards: s.quests.length + 1,
              hasWideLeadingTile: !0,
              leadingTileClassName: o()(sK.Ye, { [sK.Fr]: 2 === s.quests.length }),
          })
        : (0, r.jsxs)("div", {
              className: o()(sK.kL, { [sK.iY]: (0, st.q)(a), [sK.gi]: c }),
              children: [
                  (0, r.jsxs)("div", {
                      className: sK.wx,
                      children: [
                          (0, r.jsx)(sZ, { series: s, onClick: N }),
                          (0, r.jsxs)("div", {
                              className: sK.qd,
                              children: [
                                  (0, r.jsx)(J.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: b,
                                  }),
                                  null != O &&
                                      (0, r.jsx)(J.E, {
                                          variant: "display-xs",
                                          color: "text-strong",
                                          lineClamp: 1,
                                          className: sK.XD,
                                          children: O,
                                      }),
                              ],
                          }),
                          (0, r.jsx)("div", { className: sK.b4, children: (0, r.jsx)(sJ, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, r.jsx)(tE, {
                      controlRef: d,
                      overflowAmount: 25,
                      maskWidth: u,
                      maskMarginMultiplier: 0.75,
                      arrowVariant: "secondary",
                      edgeFade: !0,
                      children: (0, r.jsxs)(_.B, {
                          className: t7.I2,
                          direction: "horizontal",
                          fullWidth: !1,
                          gap: 20,
                          padding: { left: 16, right: 16 },
                          children: [
                              (0, r.jsx)(ek.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e) =>
                                      (0, r.jsx)(s1, {
                                          isHighlighted: E === sX,
                                          isDimmed: null != E && E !== sX,
                                          highlightAnimationProgress: v,
                                          highlightCount: x,
                                          ref: (t) => {
                                              ((e.current = t),
                                                  null != t ? h.current.set(sX, t) : h.current.delete(sX));
                                          },
                                          children: (0, r.jsx)(s0, { hero: t, series: s, onTaskClick: p }),
                                      }),
                              }),
                              s.quests.map((e, s) =>
                                  (0, r.jsx)(
                                      ek.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: m.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: s + 1,
                                          sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          children: (n) =>
                                              (0, r.jsx)(s1, {
                                                  isHighlighted: E === e.id,
                                                  isDimmed: null != E && E !== e.id,
                                                  highlightAnimationProgress: v,
                                                  highlightCount: x,
                                                  ref: (t) => {
                                                      ((n.current = t),
                                                          null != t ? h.current.set(e.id, t) : h.current.delete(e.id));
                                                  },
                                                  children: (0, r.jsx)(sz, {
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
var s4 = s(74498);
function s6(e) {
    let { showHexagonCampaignOverlay: t = !1 } = e;
    return (0, r.jsx)("div", {
        className: o()(s4.Np, { [s4.Zv]: t }),
        children: t && (0, r.jsx)("div", { className: s4.hl }),
    });
}
function s5(e) {
    let { heroImage: t, heroVideo: s } = e,
        n = i.useRef(null);
    (0, eD.A)(n);
    let l = i.useMemo(() => (null != s ? (0, eQ.WV)(s) : null) ?? t, [s, t]);
    return (0, r.jsx)(eb._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, r.jsx)(eF.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: n,
                imageAsset: {
                    alt: "",
                    className: s4.LY,
                    asset: { url: l, mimetype: (0, eQ.vm)(l), isAnimated: !1 },
                    assetId: l,
                },
                videoAsset: {
                    alt: "",
                    className: s4.LY,
                    asset: { url: s, mimetype: (0, eQ.vm)(s), isAnimated: !0 },
                    assetId: s,
                },
            }),
    });
}
function s8(e) {
    let { heroImage: t, heroVideo: s, showHexagonCampaignOverlay: n } = e;
    return null == s
        ? (0, r.jsxs)("div", {
              className: s4.Tv,
              children: [
                  (0, r.jsx)(s6, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", {
                      className: s4.LO,
                      children: (0, r.jsx)(eb._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, r.jsx)("img", { ref: e, className: s4.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s4.LO, s4.jx, s4.hw),
                      children: (0, r.jsx)("img", { className: s4.LY, src: t, alt: "" }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s4.LO, s4.jx, s4.Co),
                      children: (0, r.jsx)("img", { className: s4.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: s4.Tv,
              children: [
                  (0, r.jsx)(s6, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", { className: s4.LO, children: (0, r.jsx)(s5, { heroImage: t, heroVideo: s }) }),
              ],
          });
}
function s7(e) {
    let { hero: t, hasFetchedQuests: s, hasNoAccessibleQuests: n } = e,
        l = (0, eM.WS)(),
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
                    event: eW.HAw.QUEST_HOME_HERO_MISSING_QUESTS,
                    properties: { missing_quest_ids: e },
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                }));
        }, [s, n, t.id, t.questIds, l]),
        null
    );
}
function s3(e) {
    let { hero: t, onQuestCtaClick: s, isBannerLoading: n } = e,
        l = (0, h.bG)([eL.A], () => eL.A.quests),
        a = (0, h.bG)([eL.A], () => eL.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, eT.t9)(t),
        d = (0, eT.L0)(t),
        { dismissQuestHomeHeroContent: E } = (0, e$.I)();
    i.useEffect(() => {
        E();
    }, [E]);
    let g = i.useMemo(() => t.questIds?.filter((e) => l.has(e)) ?? [], [l, t.questIds]),
        v = g[0],
        { enabled: j } = ey.Ay.useConfig({ location: tk.rE.QUEST_HOME_HERO });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ek.Z, {
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                questContent: ee.uF.QUEST_HOME_HERO,
                sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                children: (e, l) =>
                    (0, r.jsxs)("div", {
                        className: s4.vN,
                        children: [
                            (0, r.jsx)(s7, { hero: t, hasFetchedQuests: a, hasNoAccessibleQuests: 0 === g.length }),
                            (0, r.jsx)(ez, {
                                ref: (t) => {
                                    e.current = n ? null : t;
                                },
                                adContentId: t.id,
                                className: o()({ [s4.lX]: n, [s4.UI]: null != d }),
                                topContent: (0, r.jsxs)(_.B, {
                                    direction: "horizontal",
                                    justify: "space-between",
                                    align: "start",
                                    children: [
                                        null != t.sponsorImage &&
                                            (0, r.jsx)(eb._M, {
                                                id: "QuestHomeHeroBackground_sponsorImage",
                                                children: (e) =>
                                                    (0, r.jsx)("img", {
                                                        ref: e,
                                                        src: t.sponsorImage,
                                                        alt: "",
                                                        className: s4.wm,
                                                    }),
                                            }),
                                        (0, r.jsx)(J.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: s4.yu,
                                            children: ea.intl.string(ea.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    j &&
                                    (0, r.jsx)(eH.D, {
                                        tag: "div",
                                        className: s4.fj,
                                        "aria-label": t.cta.buttonLabel,
                                        onClick: () => {
                                            (0, eU._Q)(
                                                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                                                {
                                                    content: ee.uF.QUEST_HOME_HERO_BANNER,
                                                    ctaContent: et.Cy.OPEN_GAME_LINK,
                                                    impressionId: l.current?.getId(),
                                                    sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                                                },
                                            );
                                        },
                                    }),
                                buttons: (0, r.jsxs)(x.e, {
                                    children: [
                                        (0, r.jsx)(f.$, {
                                            onClick: () => {
                                                (0, eU._Q)(
                                                    {
                                                        adContentId: t.id,
                                                        adCreativeType: m.p.QUEST_HOME_HERO,
                                                        cta: t.cta,
                                                    },
                                                    {
                                                        content: ee.uF.QUEST_HOME_HERO,
                                                        ctaContent: et.Cy.OPEN_GAME_LINK,
                                                        impressionId: l.current?.getId(),
                                                        sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                                                    },
                                                );
                                            },
                                            size: "md",
                                            text: t.cta.buttonLabel,
                                            variant: "overlay-primary",
                                        }),
                                        !u &&
                                            null == d &&
                                            null != v &&
                                            (0, r.jsx)(f.$, {
                                                onClick: () => {
                                                    (s(v),
                                                        (0, eR.r)({
                                                            type: eI.F.CLICK_INTERNAL,
                                                            adCreativeType: m.p.QUEST_HOME_HERO,
                                                            adCreativeId: t.id,
                                                            questContentCTA: et.Cy.VIEW_QUESTS,
                                                            surfaceId: ee.uF.QUEST_HOME_HERO,
                                                            sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                                                        }));
                                                },
                                                size: "md",
                                                text: ea.intl.string(ea.t["th2+0j"]),
                                                variant: "color-mix",
                                            }),
                                    ],
                                }),
                                background: (0, r.jsx)(s8, {
                                    heroImage: t.heroImage,
                                    heroVideo: t.heroVideo,
                                    showHexagonCampaignOverlay: (0, q.Tn)(t),
                                }),
                            }),
                        ],
                    }),
            }),
            null != d
                ? (0, r.jsx)(s2, { hero: t, series: d, isBannerLoading: n })
                : u && (0, r.jsx)(t3, { hero: t, isBannerLoading: n, shelfQuests: c, onQuestCtaClick: s }),
        ],
    });
}
function s9() {
    return (0, r.jsx)("div", { className: o()(eV.iE, eV.FG, eV.B3), children: (0, r.jsx)(eA.y, {}) });
}
var ne = s(73153);
s(667532);
var nt = s(890497),
    ns = s(663417),
    nn = s(624479),
    nl = s(416052),
    nr = s(417098);
function ni(e) {
    let { error: t } = e,
        s = t.getAnyErrorMessage();
    return (0, r.jsx)(nr.$T, {
        color: nr.Hv.DANGER,
        children: (0, r.jsx)("div", { children: null != s ? s : ea.intl.string(ea.t.ZErSg5) }),
    });
}
var na = s(602853),
    no = s(817281),
    nc = s(688810),
    nu = s(270746),
    nd = s(413599),
    nm = s(912875);
let nh = function () {
    let { analyticsLocations: e } = (0, nc.Ay)(),
        t = (0, h.bG)([nd.A], () => nd.A.theme),
        s = i.useRef(null);
    i.useEffect(() => {
        null == s.current && (s.current = t);
    }, [t]);
    let n = (0, na.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.LIGHT),
        l = (0, na.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.DARK),
        a = (0, na.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.ONYX),
        o = i.useMemo(
            () => [
                { theme: eW.NJ8.LIGHT, label: ea.t.K2sFfo, color: n.hex() },
                { theme: eW.NJ8.DARK, label: ea.t.b8Cei3, color: l.hex() },
                { theme: eW.NJ8.ONYX, label: ea.t.Do4ZJx, color: a.hex() },
            ],
            [n, l, a],
        ),
        c = i.useCallback(
            (t) => {
                ((0, nu.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, no.u_)({ theme: t }));
            },
            [e],
        ),
        u = i.useCallback(() => {
            null != s.current && c(s.current);
        }, [c]);
    return (0, r.jsx)("div", {
        className: nm.N,
        children: (0, r.jsxs)("div", {
            className: nm.t7,
            children: [
                o.map((e) =>
                    (0, r.jsxs)(
                        eH.D,
                        {
                            tag: "div",
                            className: nm.Du,
                            onClick: () => c(e.theme),
                            "aria-label": ea.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, r.jsx)("div", {
                                    className: `${nm.WT} ${t === e.theme ? nm.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, r.jsx)("span", { className: nm.i, children: ea.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, r.jsx)(ts.K, {
                    onClick: u,
                    "aria-label": ea.intl.string(ea.t.yBZMsQ),
                    icon: ns.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var nE = s(219354);
let ng = function (e) {
    let { questId: t, setQuestId: s, quest: n, refreshQuest: l } = e,
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = i.useRef(null),
        m = (0, eT.pT)(),
        E = (0, h.bG)([eL.A], () => (null != t ? eL.A.getFetchQuestPreviewError(t) : null), [t]),
        g = (0, h.bG)([eL.A], () => null != t && eL.A.isFetchingQuestPreview(t), [t]),
        v = i.useMemo(() => {
            let e = m.map((e) => ({
                id: e.id,
                label: `${e.config?.messages?.questName ?? e.id} (${e.id})`,
                value: e.id,
            }));
            return (null == t || e.some((e) => e.value === t) || e.unshift({ id: t, label: t, value: t }), e);
        }, [m, t]),
        _ = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, sT.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        j = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, sT.UZ)(t);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        C = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    let e = Math.random();
                    await (0, sT.Yb)(t, e);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        S = i.useCallback(
            (e) => {
                (0, ej.uJ)(e) || null == s || s(e);
            },
            [s],
        );
    return (0, r.jsxs)("div", {
        className: nE.Fr,
        children: [
            (0, r.jsx)("div", {
                children: (0, r.jsx)("div", {
                    className: nE.Br,
                    children: (0, r.jsxs)("div", {
                        className: nE.bo,
                        children: [
                            (0, r.jsx)(nh, {}),
                            (0, r.jsxs)("div", {
                                className: nE.b8,
                                children: [
                                    (0, r.jsx)(
                                        nt.Z,
                                        {
                                            selectionMode: "single",
                                            label: "Quest ID",
                                            hideLabel: !0,
                                            options: v,
                                            value: t,
                                            onSelectionChange: S,
                                            placeholder: ea.intl.string(ea.t.Zw8jxn),
                                            clearable: !0,
                                            customMatchSorter: (e, t) => {
                                                if ((0, ej.uJ)(t?.trim())) return e;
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
                                    (0, r.jsx)(ts.K, {
                                        onClick: l,
                                        "aria-label": ea.intl.string(ea.t.wzzjk9),
                                        icon: ns.RefreshIcon,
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
                    className: nE.in,
                    children: (0, r.jsxs)(x.e, {
                        className: nE.xv,
                        children: [
                            (0, r.jsx)(f.$, {
                                onClick: _,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ea.intl.string(ea.t.jQEfRT),
                            }),
                            (0, r.jsx)(f.$, {
                                onClick: j,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ea.intl.string(ea.t.taqkwK),
                            }),
                            (0, r.jsx)(f.$, {
                                onClick: C,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ea.intl.string(ea.t.cKSLr4),
                            }),
                            (0, r.jsx)(sS.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        className: nE.PP,
                                        children: (0, r.jsx)("div", {
                                            className: nE.sH,
                                            children: (0, r.jsx)(nl.A, {
                                                value: tD.Sb.QUEST_PREVIEW_TOOL_2(t),
                                                text: ea.intl.string(ea.t.WqhZss),
                                                autoFocus: !0,
                                            }),
                                        }),
                                    }),
                                children: (e) =>
                                    (0, r.jsx)(ts.K, {
                                        ...e,
                                        buttonRef: d,
                                        onClick: () => u(!c),
                                        "aria-label": ea.intl.string(ea.t.rNGQfD),
                                        icon: nn.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != E ? (0, r.jsx)(ni, { error: E }) : null,
            g ? (0, r.jsx)(eA.y, {}) : null,
        ],
    });
};
var nx = s(95362),
    nf = s(761508),
    nv = s(425069);
function n_() {
    return (0, r.jsx)("div", { className: nv.y });
}
var nj = s(834615),
    nC = s(34665);
let nS = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nC.B0,
            children: [
                (0, r.jsx)(eP.D, {
                    className: nC.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.L2mlUb),
                }),
                (0, r.jsx)(ek.R, {
                    questOrQuests: t,
                    questContent: ee.uF.ACTIVITY_PANEL,
                    sourceQuestContent: ee.uF.ACTIVITY_PANEL,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            ref: (t) => {
                                e.current = t;
                            },
                            children: (0, r.jsx)(nj.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var np = s(66246),
    nN = s(717695),
    nO = s(466209),
    nT = s(83978);
let nb = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nO.wp,
            children: [
                (0, r.jsx)(eP.D, {
                    className: nO.Oo,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.rjVPdM),
                }),
                (0, r.jsx)("div", {
                    className: nO.RE,
                    children: (0, r.jsx)("div", {
                        className: nO.Z,
                        children: (0, r.jsx)("div", {
                            className: nT.C3,
                            children: (0, r.jsx)(nN.A, {
                                children: (0, r.jsx)(eb.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: m.p.QUEST,
                                    children: (0, r.jsx)(np.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nH = s(425887);
function nA(e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nC.B0,
            children: [
                (0, r.jsx)(eP.D, {
                    className: nC.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.gWinpQ),
                }),
                (0, r.jsx)("div", {
                    className: nC.YT,
                    children: (0, r.jsx)(nH.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var nR = s(632623),
    nI = s(622409);
let nL = function (e) {
    let { questId: t } = e;
    return (0, r.jsx)("div", {
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nC.B0,
            children: [
                (0, r.jsx)(eP.D, { variant: "heading-sm/semibold", children: ea.intl.string(ea.t.IcljUu) }),
                (0, r.jsx)("div", {
                    className: nI.wu,
                    children: (0, r.jsx)("span", { className: nI.cy, children: ea.intl.string(ea.t.q97mEu) }),
                }),
                (0, r.jsx)("div", {
                    className: nI.oU,
                    children: (0, r.jsx)("div", {
                        className: nI.zx,
                        children: (0, r.jsx)("div", {
                            className: nI.Lj,
                            children: (0, r.jsx)("div", {
                                className: nI.n0,
                                children: (0, r.jsx)(nR.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var ny = s(862253);
function nQ(e) {
    let { quest: t, isFeatured: s } = e;
    return (0, r.jsx)("div", {
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nC.B0,
            children: [
                (0, r.jsx)(eP.D, {
                    className: nC.R_,
                    variant: "heading-sm/semibold",
                    children: s ? ea.intl.string(ea.t.AzkvWe) : ea.intl.string(ea.t["5wnpF3"]),
                }),
                (0, r.jsx)(ny.Ay, {
                    className: nC.d,
                    quest: t,
                    questContent: ee.uF.QUEST_HOME_DESKTOP,
                    contentPosition: 0,
                    rowIndex: 0,
                    sourceQuestContent: ee.uF.INTERNAL_PREVIEW_TOOL,
                }),
            ],
        }),
    });
}
var nM = s(97808),
    nU = s(778712),
    nF = s(87664),
    nk = s(427262),
    nD = s(198525),
    nw = s(381351);
let nP = function (e) {
    let { quest: t } = e,
        [s, n] = i.useState(!1),
        l = i.useRef(null),
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = nk.Ay.useName(a),
        u = (0, nF.A)(a?.id),
        d = i.useCallback(
            (e) =>
                (0, r.jsx)(nD.default, {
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
        className: nC.x3,
        children: (0, r.jsxs)("div", {
            className: nC.B0,
            children: [
                (0, r.jsx)(eP.D, {
                    className: nw.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.jY7Zxg),
                }),
                (0, r.jsx)("div", { className: nw.$Q, children: ea.intl.string(ea.t.q3hbne) }),
                (0, r.jsx)("div", {
                    className: nw.k0,
                    children: (0, r.jsx)(sS.Y, {
                        targetElementRef: l,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: s,
                        onRequestClose: () => n(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: sS.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, r.jsx)("div", {
                                ref: l,
                                className: o()(nw.Tn, { [nw.wH]: s }),
                                children: (0, r.jsx)(eH.D, {
                                    onClick: () => n(!s),
                                    tabIndex: 0,
                                    children: (0, r.jsxs)("div", {
                                        className: nw.lm,
                                        children: [
                                            (0, r.jsx)(nM.eu, {
                                                size: nU._3.SIZE_32,
                                                src: a?.getAvatarURL(void 0, 32),
                                                status: eW.clD.ONLINE,
                                                "aria-label": a?.username,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: nw.Fj,
                                                children: [
                                                    (0, r.jsx)(J.E, {
                                                        variant: "body-md/semibold",
                                                        color: "text-strong",
                                                        children: c,
                                                    }),
                                                    (0, r.jsx)(J.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: ea.intl.string(ea.t.b9w3bO),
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
function nq(e) {
    let { questId: t, selectedSections: s } = e,
        n = (0, h.bG)([eL.A], () => eL.A.getQuest(t));
    if (null != (0, h.bG)([eL.A], () => eL.A.getFetchQuestPreviewError(t)) || null == n) return null;
    function l(e) {
        return null == s || 0 === s.length || s.includes(e);
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            l("quest_bar") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nb, { quest: n }), (0, r.jsx)(n_, {})] }),
            l("home_card") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nQ, { quest: n }), (0, r.jsx)(n_, {})] }),
            l("share_embed") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nL, { questId: n.id }), (0, r.jsx)(n_, {})] }),
            l("channel_call_header") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nA, { quest: n }), (0, r.jsx)(n_, {})] }),
            l("members_list") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nP, { quest: n }), (0, r.jsx)(n_, {})] }),
            l("activity_panel") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nS, { quest: n }), (0, r.jsx)(n_, {})] }),
        ],
    });
}
var nB = s(875696);
function nW(e) {
    let { children: t, selectedSections: s = [], onSectionSelect: n, controls: l, className: a } = e,
        c = [
            { value: "quest_bar", label: ea.intl.string(ea.t.rjVPdM) },
            { value: "home_card", label: ea.intl.string(ea.t["5wnpF3"]) },
            { value: "share_embed", label: ea.intl.string(ea.t["D/gSWS"]) },
            { value: "channel_call_header", label: ea.intl.string(ea.t.gWinpQ) },
            { value: "members_list", label: ea.intl.string(ea.t.wpYima) },
            { value: "activity_panel", label: ea.intl.string(ea.t.L2mlUb) },
        ],
        u = 0 === s.length || s.length === c.length,
        d = i.useMemo(() => (u ? "all" : 1 === s.length ? s[0] : "all"), [s, u]);
    return (0, r.jsx)(nx.Ip, {
        className: o()(nB.kL, a),
        orientation: "auto",
        children: (0, r.jsxs)("div", {
            className: nB.qE,
            children: [
                (0, r.jsx)(eP.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: ea.intl.string(ea.t.BDUDau),
                }),
                (0, r.jsx)("div", { className: nB.pf, children: l }),
                (0, r.jsxs)(nf.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        n?.(e);
                    },
                    children: [
                        (0, r.jsx)(nf.V.Item, { id: "all", children: ea.intl.string(ea.t.Y9DnPa) }),
                        c.map((e) => (0, r.jsx)(nf.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, r.jsx)("div", { className: nB.tZ, children: (0, r.jsx)("div", { className: nB.Qs, children: t }) }),
            ],
        }),
    });
}
let nV = function (e) {
    let { questId: t, className: s } = e,
        { questId: n, setQuestId: l } = (function (e) {
            let t = (0, c.W6)(),
                { search: s } = (0, c.zy)(),
                n = i.useMemo(() => new URLSearchParams(s).get(eT.L1.QUEST_ID) ?? e, [s, e]),
                l = i.useCallback(
                    (e) => {
                        if (e === n) return;
                        let s = new URLSearchParams();
                        (s.set(eT.L1.TAB, eT.NC.PREVIEW_TOOL),
                            s.set(eT.L1.QUEST_ID, e),
                            t.push(`${eW.BVt.QUEST_HOME}?${s.toString()}`));
                    },
                    [t, n],
                );
            return { questId: n, setQuestId: l };
        })(t),
        a = (0, h.bG)([eL.A], () => (null != n ? eL.A.getQuest(n) : void 0), [n]),
        o = (0, h.bG)([eL.A], () => (null != n ? eL.A.getQuestLoadedViaPreview(n) : null), [n]);
    (i.useEffect(() => {
        null != n &&
            (0, sT.dQ)(n).then(() => {
                (0, sT.Gt)(n);
            });
    }, [n]),
        i.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === n && (0, sT.dQ)(n);
            }
            return (
                ne.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    ne.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [n]));
    let [u, d] = i.useState([]);
    return (0, r.jsx)(nW, {
        className: s,
        controls: (0, r.jsx)(ng, {
            questId: n,
            setQuestId: l,
            quest: a,
            refreshQuest: function () {
                null != n && (0, sT.dQ)(n);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: o?.id != null ? (0, r.jsx)(nq, { questId: o?.id, selectedSections: u }) : null,
    });
};
var nG = s(203879),
    nz = s(167417),
    n$ = s(783977),
    nK = s(305866),
    nY = s(915089),
    nX = s(255604);
function nJ(e) {
    let { children: t, id: s } = e;
    return (0, r.jsx)(J.E, { className: nX.g, color: "text-subtle", id: s, variant: "body-sm/semibold", children: t });
}
let nZ = function (e) {
    let { children: t, renderPopout: s } = e,
        n = (0, nY.GV)(),
        l = i.useRef(null);
    return (0, r.jsx)(sS.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, r.jsx)(nK.l, { className: nX.S, "aria-labelledby": n, children: s(e, n) }),
        scrollBehavior: "close",
        targetElementRef: l,
        children: (e) => t(e, l),
    });
};
var n0 = s(368884);
let n1 = function (e) {
    let { onChange: t, selectedFilters: s } = e,
        n = (0, eT.Nb)(),
        l = i.useCallback(
            (e) => (n) => {
                let l = e.filter((e) => n.includes(e.filter));
                t([...s.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [s, t],
        );
    return (0, r.jsx)(nZ, {
        renderPopout: (e, a) => {
            let { closePopout: o } = e;
            return (0, r.jsxs)("div", {
                children: [
                    n.map((e, t) => {
                        let n = e.options.map((e) => ({ label: (0, tR.up)(e.filter), value: e.filter })),
                            o = s.filter((t) => e.options.some((e) => e.filter === t.filter)).map((e) => e.filter),
                            c = 0 === t ? a : `${a}-${t}`;
                        return (0, r.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    t > 0 && (0, r.jsx)("hr", { className: n0.B }),
                                    (0, r.jsx)(nJ, { id: c, children: e.heading }),
                                    (0, r.jsx)(nz.$, {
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
                    (0, r.jsx)("hr", { className: n0.B }),
                    (0, r.jsx)("div", {
                        className: n0.W,
                        children: (0, r.jsx)(f.$, {
                            fullWidth: !0,
                            onClick: () => {
                                (t([]), o());
                            },
                            size: "sm",
                            text: ea.intl.string(ea.t.VkKicb),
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
                text: ea.intl.formatToPlainString(ea.t.CEfkXl, { numSelectedFilters: s.length }),
                icon: n$.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var n2 = s(771871),
    n4 = s(715482);
let n6 = function (e) {
    let { onChange: t, optionClassName: s, selectedSortMethod: n } = e,
        l = i.useCallback(
            (e) => {
                t(e);
            },
            [t],
        ),
        a = (0, h.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        o = (0, eT.XD)(),
        c = i.useMemo(() => o.map((e) => ({ name: e.label, value: e.value, radioBarClassName: s })), [o, s]);
    return (0, r.jsx)(nZ, {
        renderPopout: (e, t) => {
            let { closePopout: s } = e;
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(nJ, { id: t, children: ea.intl.string(ea.t.tZXJIS) }),
                    (0, r.jsx)(n2.z, {
                        "aria-labelledby": t,
                        options: c,
                        onChange: (e) => {
                            (l(e), a || s());
                        },
                        value: n,
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, r.jsx)(f.$, {
                ...e,
                "aria-label": ea.intl.formatToPlainString(ea.t.lPlIMo, { selected: (0, tR.Js)(n) }),
                buttonRef: t,
                size: "sm",
                text: (0, tR.Js)(n),
                icon: n4.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var n5 = s(710969),
    n8 = s(858899);
function n7() {
    let e = i.useRef(null);
    return {
        showToast: i.useCallback((t) => {
            e.current !== t &&
                ((0, n8.P0)({ text: ea.intl.string(ea.t["5ABf1w"]), variant: "critical" }),
                t0.default.track(eW.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function n3(e, t, s) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, r] = i.useState(null),
        a = i.useCallback(() => {
            var l;
            r(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(n, Math.floor((l + s) / (t + s))))));
        }, [r, t, s, n, e]);
    return ((0, tt.g)(e, a, [t, s], { fireOnMount: !0 }), l);
}
var n9 = s(768497);
let le = 4 * tb.A.Millis.SECOND;
function lt(e) {
    let { children: t, tileMinWidth: s, gridGap: n } = e,
        l = i.useRef(null),
        a = n3(l, s, n);
    return (0, r.jsx)("div", {
        className: n9.kL,
        ref: l,
        style: { "--custom-min-quest-tile-width": `${s}px`, "--custom-quest-grid-gap": `${n}px` },
        children: null !== a && t(a),
    });
}
function ls(e) {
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
        { showToast: h } = n7(),
        E = i.useRef(null),
        [g, x] = i.useState(null),
        [f, v] = i.useState(0),
        [{ highlightAnimationProgress: _ }, j] = (0, e3.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: le },
        })),
        C = i.useCallback(
            (e) => {
                if ((n && 0 === t.length) || !l) return !1;
                let r = (0, n5.vc)(e, t, s);
                return null == r ? (h(e), !1) : (x(r.id), v((e) => e + 1), !0);
            },
            [t, s, n, h, l],
        );
    return (i.useImperativeHandle(d, () => ({ scrollToQuest: C }), [C]),
    i.useLayoutEffect(() => {
        if (0 === m.hash.length) {
            E.current = null;
            return;
        }
        !n && l && m !== E.current && C(m.hash.slice(1)) && (E.current = m);
    }, [m, n, l, C]),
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
        ? (0, r.jsx)(eA.y, { className: n9.u1 })
        : 0 === t.length
          ? (0, r.jsxs)("div", {
                className: n9.y7,
                children: [
                    (0, r.jsx)(eP.D, {
                        variant: "heading-xl/semibold",
                        children: ea.intl.string(a ? ea.t.PBfFnx : ea.t.NqFP6z),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: a ? ea.intl.format(ea.t.LdYS1H, { onClick: u }) : ea.intl.string(ea.t.LhD4yH),
                    }),
                ],
            })
          : (0, r.jsx)(lt, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, s) => {
                        let n = Math.floor(s / e),
                            l = g === t.id,
                            i = null != g && !l;
                        return (0, r.jsxs)(
                            K.animated.div,
                            {
                                className: o()({ [s$.XB]: l }),
                                style: t5(l, i, _),
                                children: [
                                    l &&
                                        (0, r.jsx)("div", {
                                            className: s$.OA,
                                            "aria-hidden": !0,
                                            children: (0, r.jsx)("div", { className: s$.E4 }, f),
                                        }),
                                    (0, r.jsx)(ny.Ay, {
                                        quest: t,
                                        questContent: ee.uF.QUEST_HOME_DESKTOP,
                                        contentPosition: s,
                                        rowIndex: n,
                                        className: n9.d,
                                        sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                    }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var ln = s(458518),
    ll = s(349095);
let lr = [],
    li = eT.L1.SORT,
    la = eT.L1.FILTER;
function lo(e) {
    let t,
        s,
        n,
        l,
        { GridComponent: a = ls, ref: o, ...u } = e,
        d = i.useRef(null),
        [m, h] =
            ((t = (0, ln.o)()),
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
                (e = m.get(li)),
                ((0, ej.uJ)(e) ? null : (Object.values(tk.kL).find((t) => t === e) ?? null)) ?? tk.kL.SUGGESTED
            );
        }, [m]),
        g = i.useMemo(
            () =>
                (function (e) {
                    if ((0, ej.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tk.WQ)(e))
                        .filter(t1.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(la)) ?? lr,
            [m],
        ),
        x = i.useCallback(
            (e) => {
                h({ [li]: e });
            },
            [h],
        ),
        f = i.useCallback(
            (e) => {
                h({
                    [la]:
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
            quests: v,
            excludedQuests: _,
            isFetchingCurrentQuests: j,
            hasFetched: C,
        } = (0, eT.Qh)(
            eT.NC.ALL,
            i.useMemo(() => ({ sortMethod: E, filters: g, removeExpiredQuests: !0 }), [E, g]),
        ),
        S = i.useCallback(() => {
            f(lr);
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
        (0, eT.$P)({ selectedSortMethod: E, selectedFilters: g, numQuestsVisible: v.length }),
        i.useImperativeHandle(
            o,
            () => ({
                scrollToQuest: (e) => {
                    (S(),
                        x(tk.kL.SUGGESTED),
                        requestAnimationFrame(() => {
                            d.current?.scrollToQuest(e);
                        }));
                },
            }),
            [S, x],
        ),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)("div", {
                    className: ll.Mj,
                    children: [
                        (0, r.jsx)(eP.D, { variant: "heading-lg/medium", children: ea.intl.string(ea.t.giYD00) }),
                        (0, r.jsxs)("div", {
                            className: ll.Nf,
                            children: [
                                (0, r.jsx)(n6, { onChange: x, optionClassName: ll.Uq, selectedSortMethod: E }),
                                (0, r.jsx)(n1, { onChange: f, selectedFilters: g }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsx)(a, {
                    ref: d,
                    quests: v,
                    excludedQuests: _,
                    isFetching: j,
                    hasFetched: C,
                    hasFiltersApplied: g.length > 0,
                    onClearFilters: S,
                }),
            ],
        })
    );
}
var lc = s(575593),
    lu = s(462887),
    ld = s(765671),
    lm = s(162232),
    lh = s(426110),
    lE = s(734736),
    lg = s(303136),
    lx = s(842245);
let lf = function (e) {
    let { assetUrl: t, className: s, isAnimated: n = !1, questName: l } = e,
        i = t + "?format=webp";
    return (0, r.jsx)("div", {
        className: o()(lx.k, s),
        children: n
            ? (0, r.jsx)(lg.A, {
                  preload: "auto",
                  className: lx.L,
                  fallbackImage: i,
                  children: (0, r.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, r.jsx)("img", { className: lx.L, src: i, alt: l }),
    });
};
var lv = s(57718),
    l_ = s(966354);
let lj = (0, i.memo)(function (e) {
    let { quest: t } = e,
        [s, n] = (0, i.useState)(!1),
        [l, a] = (0, i.useState)(24),
        [c, u] = (0, i.useState)(!1),
        d = (0, i.useRef)(null),
        m = (0, i.useRef)(null),
        E = (0, i.useRef)(null),
        g = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        { ref: x, height: f = 0 } = (0, ld.Ay)(),
        v = (0, ss.Ay)(),
        _ = (0, eT.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        j = t.userStatus?.claimedTier ?? 0,
        C = t.config.rewards[j],
        S = C?.type === tU.l.FRACTIONAL_PREMIUM,
        p = C?.type === tU.l.COLLECTIBLE,
        N = C?.type === tU.l.VIRTUAL_CURRENCY,
        O = (0, lh.Pk)(t),
        T = C?.collectibleProduct?.items?.[0],
        b = T?.type === lc.R.AVATAR_DECORATION ? T : null,
        H = i.useMemo(
            () =>
                null == C
                    ? null
                    : !0 === N && t.userStatus?.orbQuantityClaimed != null
                      ? ea.intl.format(ea.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : C.name,
            [C, N, t],
        );
    (0, ld.i4)(d, (e) => {
        let { height: t } = e;
        if (!p || null == t || null == m.current || null == d.current || null == E.current) return;
        let s = d.current.getBoundingClientRect(),
            n = m.current.getBoundingClientRect(),
            l = E.current.getBoundingClientRect();
        a((n.top - s.top - l.height) / 2);
    });
    let R = (0, lu.M)(v),
        I = i.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        L = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.REWARD, void 0, void 0, O), [t, O]),
        y = s ? f + 8 : 0,
        { content_position: Q, row_index: M, ...U } = (0, et.fF)(ee.uF.TROPHY_CASE_CARD);
    function F() {
        (n(!0), t0.default.track(eW.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function k() {
        n(!1);
    }
    function D(e) {
        (u(!0), t0.default.track(eW.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == C || c
        ? null
        : (0, r.jsx)(e9.vN, {
              children: (0, r.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: k,
                  onMouseEnter: F,
                  onMouseLeave: k,
                  className: o()(l_.kL, { [l_.yo]: s }),
                  children: [
                      null != g &&
                          p &&
                          null != b &&
                          (0, r.jsx)("div", {
                              ref: E,
                              className: l_.FX,
                              style: { top: l },
                              children: (0, r.jsx)(lm.A, {
                                  avatarDecorationOverride: b,
                                  user: g,
                                  guildId: null,
                                  animateOnHover: !s,
                              }),
                          }),
                      S
                          ? (0, r.jsx)(lE.A, { className: l_.Sl })
                          : N
                            ? (0, r.jsx)(lf, {
                                  className: l_.Sl,
                                  isAnimated: s,
                                  questName: t.config.messages.questName,
                                  assetUrl: L.url,
                              })
                            : L.isAnimated
                              ? (0, r.jsx)(A.A, {
                                    className: l_.JU,
                                    autoPlay: !1,
                                    children: (0, r.jsx)("source", {
                                        src: L.url,
                                        type: L.mimetype ?? void 0,
                                        onError: () => D(L.url),
                                    }),
                                })
                              : (0, r.jsx)("img", {
                                    className: l_.Sl,
                                    src: L.url,
                                    alt: t.config.messages.questName,
                                    onError: () => D(L.url),
                                }),
                      (0, r.jsx)("div", { className: o()(l_.Lw, { [l_.en]: R, [l_.So]: !R }) }),
                      (0, r.jsx)("div", {
                          ref: m,
                          className: l_.r$,
                          style: { transform: `translateY(-${y}px)` },
                          children: (0, r.jsx)(lv.Ay, {
                              logotypeClassName: o()(l_.wm, { [l_.A0]: I }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          ref: x,
                          className: l_.zH,
                          children: [
                              (0, r.jsx)(eP.D, {
                                  className: l_.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: ea.intl.format(ea.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, r.jsx)(J.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: ea.intl.format(ea.t["kXVcV+"], { reward: H, claimedDate: _ }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var lC = s(396478);
function lS(e) {
    let { onClick: t } = e,
        n = (0, ss.Ay)();
    return (0, r.jsxs)(lC.pp, {
        theme: n,
        children: [
            (0, r.jsx)(lC.G8, { lightSrc: s(826223), darkSrc: s(317017), width: 415, height: 200 }),
            (0, r.jsx)(lC.SG, { note: ea.intl.format(ea.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var lp = s(178093);
function lN(e) {
    let { onSelectTab: t, className: s } = e,
        { claimedQuests: n, isFetchingClaimedQuests: l } = (0, eT.Iq)();
    return l && 0 === n.length
        ? (0, r.jsx)(eA.y, { className: lp.u })
        : 0 === n.length
          ? (0, r.jsx)(lS, { onClick: () => t(eT.NC.ALL) })
          : (0, r.jsx)("div", {
                className: o()(lp.U, s),
                children: [...n]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, r.jsx)(lj, { quest: e }, e.id)),
            });
}
let lO = i.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
var lT = s(915655);
function lb(e) {
    return (0, r.jsxs)("div", {
        className: lT.kL,
        ...e,
        children: [
            (0, r.jsx)("div", { className: o()(t8.m, lT.Gf), "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: lT.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, r.jsx)("div", { className: o()(t8.m, lT.Vr) }, t),
                ),
            }),
        ],
    });
}
function lH(e) {
    let { children: t, sectionIdentifier: s, questId: n, duplicate: l } = e,
        {
            targetQuestId: a,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = i.useContext(lO),
        m = a === n && c === s && !l,
        h = l || (null != a && (a !== n || c !== s)),
        E = i.useMemo(() => t5(m, h, d), [m, h, d]);
    return (0, r.jsxs)(K.animated.div, {
        [to]: "",
        className: o()({ [s$.XB]: m }),
        style: E,
        children: [
            m &&
                (0, r.jsx)("div", {
                    className: s$.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: s$.E4 }, u),
                }),
            t,
        ],
    });
}
var lA = s(384343);
function lR(e) {
    let { questContent: t, questIds: s, rowIndex: n, sectionIdentifier: l } = e,
        { targetSectionIdentifier: a } = i.useContext(lO),
        { variant: o } = ey.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        c = (0, tZ.C)(),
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
                (0, eB.kO)({
                    scrollingType: u ? et.pk.AUTO : n,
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
        m = o === ey.d.LARGE_MASK_MARGIN;
    return (0, r.jsx)(tE, {
        maskWidth: (0, ti.Qm)(c),
        overflowAmount: 25,
        maskMarginMultiplier: m ? 2 : 0.75,
        onScrollEnd: d,
        children: (0, r.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, ti.Hf)(c, m)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": "10px",
            },
            className: lA.FO,
            children: [
                s.map((e, s) =>
                    (0, r.jsx)(
                        lH,
                        {
                            questId: e,
                            sectionIdentifier: l,
                            children: (0, r.jsx)(ny.Ay, {
                                questId: e,
                                isInFeaturedSection: l === ti.gi.FEATURED,
                                questContent: t,
                                contentPosition: s,
                                rowIndex: n,
                                className: lA.d,
                                sourceQuestContent: t,
                                sectionIdentifier: l,
                            }),
                        },
                        `animated-wrapper-${e}-${l}`,
                    ),
                ),
                (0, r.jsx)("div", { className: lA.fu }),
            ],
        }),
    });
}
var lI = s(125822),
    lL = s(977416);
let ly = tb.A.Millis.WEEK;
function lQ() {
    let e = eL.A.quests;
    if (0 === eL.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let s of n.keys()) {
        let l = e.get(s);
        (null == l || (0, lL.Ic)(l)) && (null == t && (t = new Map(n)), t.delete(s));
    }
    return null != t && ((n = t), !0);
}
class lM extends h.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(eL.A), (n = new Map()));
        let t = !1;
        if (null != e) {
            let s = Date.now() - ly;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < s) {
                    t = !0;
                    continue;
                }
                n.set(l, r);
            }
        }
        return (this.syncWith([eL.A], lQ), t);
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
let lU = new lM(ne.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == eL.A.getQuest(e.questId)) return !1;
        let t = new Map(n);
        (t.set(e.questId, new Date().toISOString()), (n = t));
    },
});
var lF = s(948417);
function lk(e, t) {
    if (e === t) return !0;
    let s = new Set(e),
        n = new Set(t);
    return s.size === n.size && [...s].every((e) => n.has(e));
}
let lD = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, nk.Gn)(),
        s = (0, eT.Cv)(),
        n = (0, h.bG)([eL.A], () => (e ? eL.A.hasSucceededFetchingCurrentQuests : eL.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: r,
            hasFetched: a,
        } = (0, eT.Qh)(eT.NC.ALL, { sortMethod: tk.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, lI.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            lk,
        ),
        c = (0, k.T2)(),
        u = (0, h.bG)([lU], () => lU.getDiscoveredAtByQuestId(), []),
        d = i.useMemo(() => (e ? !(n || (a && !r)) : (r || !n) && 0 === o.length), [e, r, n, a, o.length]),
        m = e && !n,
        E = i.useMemo(
            () =>
                d || m
                    ? []
                    : (0, lF.P_)({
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
var lw = s(113775);
let lP = {
        [ti.gi.FEATURED]: ee.uF.QUEST_HOME_FEATURED_SECTION,
        [ti.gi.IN_PROGRESS]: ee.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [ti.gi.ENDING_SOON]: ee.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [ti.gi.ORB]: ee.uF.QUEST_HOME_ORB_SECTION,
        [ti.gi.DISCOVERED]: ee.uF.QUEST_HOME_DISCOVERED_SECTION,
        [ti.gi.EXPIRED]: ee.uF.QUEST_HOME_EXPIRED_SECTION,
        [ti.gi.PREVIEW]: ee.uF.QUEST_HOME_PREVIEW_SECTION,
        [ti.gi.SPECIAL_QUESTS]: ee.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    lq = 4 * tb.A.Millis.SECOND;
function lB(e) {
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
        { sections: h, isFetchingCurrentQuests: E, getSectionIdentifierForTargetedQuest: g } = lD(t),
        x = i.useRef(null),
        { showToast: f } = n7(),
        [v, _] = i.useState(null),
        [j, C] = i.useState(null),
        [S, p] = i.useState(0),
        [N, O] = i.useState(null),
        T = i.useRef(null),
        b = i.useCallback(
            (e) => {
                O(e.contentRect.width);
            },
            [O],
        );
    (0, tt.g)(x, b, [b], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: H }, A] = (0, e3.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lq },
        })),
        R = i.useCallback(
            (e, t) => {
                if (null == e || null == N || E || a) return !1;
                t && (0, sT.sB)(e);
                let s = g(e),
                    n = !0 === t && s !== ti.gi.FEATURED ? ti.gi.DISCOVERED : s;
                if (null == s) return (f(e), !1);
                let l = document.getElementById((0, ny.sT)(e, n ?? void 0));
                return (
                    null != l &&
                    (_(e),
                    C(n),
                    p((e) => e + 1),
                    l.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }),
                    A({
                        from: { highlightAnimationProgress: 0 },
                        to: { highlightAnimationProgress: 1 },
                        reset: !0,
                        onRest: (e) => {
                            e.cancelled || (_(null), C(null));
                        },
                    }),
                    !0)
                );
            },
            [_, p, A, E, a, f, N, g],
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
        () => ({ targetQuestId: v, targetSectionIdentifier: j, highlightCount: S, highlightAnimationProgress: H }),
        [v, j, S, H],
    );
    return (0, r.jsxs)(lO.Provider, {
        value: I,
        children: [
            null != s && (0, r.jsx)(s, { ref: n, scrollToQuest: R, isReady: null != N && !E && !a }),
            (0, r.jsx)("div", {
                className: o()(lw.kL, u),
                ref: x,
                children: E
                    ? (0, r.jsx)(lb, { role: "status", "aria-label": ea.intl.string(ea.t.ZTNur7) })
                    : h.length > 0
                      ? h.map((e, t) => {
                            let { identifier: s, questIds: n, title: l } = e;
                            return (0, r.jsxs)(
                                "div",
                                {
                                    className: lw.p9,
                                    children: [
                                        (0, r.jsx)(eP.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: lw.Gf,
                                            children: ea.intl.string(l),
                                        }),
                                        (0, r.jsx)(lR, {
                                            questIds: n,
                                            rowIndex: t,
                                            sectionIdentifier: s,
                                            questContent: lP[s],
                                        }),
                                    ],
                                },
                                s,
                            );
                        })
                      : (0, r.jsxs)("div", {
                            className: lw.y7,
                            children: [
                                (0, r.jsx)(eP.D, {
                                    variant: "heading-xl/semibold",
                                    children: ea.intl.string(ea.t.NqFP6z),
                                }),
                                (0, r.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: ea.intl.string(ea.t.LhD4yH),
                                }),
                            ],
                        }),
            }),
        ],
    });
}
function lW(e) {
    let { ref: t, scrollToQuest: s, isReady: n } = e,
        l = i.useRef(null);
    return (
        i.useImperativeHandle(
            t,
            () => ({
                scrollToQuest: (e, t) => {
                    n
                        ? eL.A.hasSucceededFetchingCurrentQuests && s(e, t)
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
                ((l.current = null), eL.A.hasSucceededFetchingCurrentQuests && s(e, t));
            });
            return () => cancelAnimationFrame(e);
        }, [n, s]),
        null
    );
}
function lV(e) {
    let { ref: t, ...s } = e;
    return (0, r.jsx)(lB, { ...s, waitForInitialFetch: !0, ScrollQueueComponent: lW, scrollQueueRef: t });
}
function lG(e) {
    let { ref: t, ...s } = e,
        n = (0, h.bG)([eL.A], () => eL.A.hasSucceededFetchingCurrentQuests),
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
        ? (0, r.jsx)(ls, {
              ...s,
              quests: n ? s.quests : [],
              excludedQuests: n ? s.excludedQuests : [],
              ref: a,
              isFetching: s.isFetching,
              hasFetched: !0,
          })
        : (0, r.jsx)(eA.y, { className: n9.u1 });
}
var lz = s(121894),
    l$ = s(851936);
let lK = (0, en.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let s = t().logger ?? (0, l$.L)({ location: tk.rE.QUEST_HOME_DESKTOP });
        if (s.info === tD.tE || t().elapsed >= 6e4) return;
        let n = performance.now() - t().startTime;
        n > 6e4 && (n = 6e4);
        let l = { elapsed: n };
        (n - t().lastOutputLogTime > 1e3 &&
            (s.info(`QuestHome asset loading duration so far: ${n}ms`), (l.lastOutputLogTime = n)),
            null == t().logger && (l.logger = s),
            (0, lz.r)(() => e(l)));
    },
}));
var lY = s(516226),
    lX = s(620241);
function lJ(e) {
    let { children: t, hasSearchResults: s } = e,
        { showDefaultBanner: n } = eN.C.useConfig({ location: tk.rE.QUEST_HOME_DEFAULT_BANNER });
    return n ? (0, r.jsx)("div", { className: o()(lX.iS, { [lX.R]: s }), children: t }) : null;
}
function lZ(e) {
    let { children: t, onQuestCtaClick: s, questHomeHero: n, isLoadingQuestHomeHero: l, hasSearchResults: i } = e,
        { hasError: a, isLoading: c } = (0, eb.zT)(),
        u = null != n && !a,
        d = l || (u && c);
    return (0, r.jsxs)("div", {
        className: o()(lX.iS, { [lX.R]: i }),
        children: [
            d && (0, r.jsx)(s9, {}),
            !l && (u ? (0, r.jsx)(s3, { hero: n, isBannerLoading: c, onQuestCtaClick: s }) : t),
        ],
    });
}
var l0 = s(613956),
    l1 = s(604880),
    l2 = s(318808);
function l4(e) {
    let { adCreativeIds: t } = e,
        s = i.useCallback(() => (0, sc.zg)(t), [t]);
    return (0, r.jsxs)("div", {
        className: l0.MY,
        children: [
            (0, r.jsx)("img", { className: l0.Bg, src: l2.Ay, alt: "" }),
            (0, r.jsx)("div", { className: l0.r$, children: (0, r.jsx)("img", { src: l1, alt: "" }) }),
            (0, r.jsxs)("div", {
                className: l0.Nr,
                children: [
                    (0, r.jsx)(eP.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: l0.ky,
                        children: ea.intl.string(ea.t.GXmn57),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-md/normal",
                        className: l0.G3,
                        children: ea.intl.string(ea.t.bWuKqh),
                    }),
                    (0, r.jsx)(f.$, {
                        variant: "primary",
                        text: ea.intl.string(ea.t.UQvCf7),
                        fullWidth: !0,
                        onClick: s,
                    }),
                ],
            }),
        ],
    });
}
var l6 = s(143592),
    l5 = s(215130);
let l8 = function (e) {
    let { matchingQuestIds: t } = e,
        s = (0, tZ.C)(),
        { variant: n } = ey.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        l = i.useRef(null),
        a = n === ey.d.LARGE_MASK_MARGIN,
        o = n3(l, (0, ti.Hf)(s, a), 20, 3);
    return (0, r.jsxs)(_.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: l5.kL,
        ref: l,
        children: [
            (0, r.jsxs)(eP.D, {
                variant: "heading-lg/medium",
                children: [ea.intl.string(ea.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, r.jsxs)(_.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: l5.y7,
                      children: [
                          (0, r.jsx)(l6.e, { alt: ea.intl.string(ea.t["Xe+fJM"]) }),
                          (0, r.jsxs)(_.B, {
                              direction: "vertical",
                              align: "center",
                              children: [
                                  (0, r.jsx)(eP.D, {
                                      variant: "heading-lg/medium",
                                      children: ea.intl.string(ea.t["Xe+fJM"]),
                                  }),
                                  (0, r.jsx)(eP.D, {
                                      variant: "heading-xs/medium",
                                      children: ea.intl.string(ea.t["Tc/Ndl"]),
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, r.jsx)("div", {
                      className: l5.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, ti.Hf)(s, a)}px`,
                          "--custom-quest-grid-gap": "20px",
                      },
                      children:
                          null !== o &&
                          t.map((e, t) =>
                              (0, r.jsx)(
                                  ny.Ay,
                                  {
                                      eagerLoadAssets: !0,
                                      questId: e,
                                      questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                      contentPosition: t,
                                      rowIndex: Math.floor(t / o),
                                      className: l5.d,
                                      sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                  },
                                  e,
                              ),
                          ),
                  }),
        ],
    });
};
var l7 = s(947079);
function l3() {
    let { enabled: e } = ey.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: t } = (0, l7.V)();
    return e || t;
}
var l9 = s(649852),
    re = s.n(l9),
    rt = s(379078),
    rs = s(704554),
    rn = s(823784);
let rl = {
        searchType: rt.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(t1.Vq);
        },
        sortType: rt.r.JARO_WINKLER,
        throttleMs: 200,
    },
    rr = function () {
        let [e, t] = i.useState(""),
            [s, n] = i.useState(null),
            l = (0, h.yK)([eL.A], () =>
                (0, eT.mn)(Array.from(eL.A.quests.values()), { sortMethod: tk.kL.SUGGESTED }).map((e) => e.config),
            ),
            r = e.trim().toLowerCase(),
            a = "" !== r,
            o = i.useMemo(() => re()(eB.gr, 1e3), []),
            c = i.useCallback(() => {
                o.cancel();
                let e = (0, rn.tv)();
                (null != e &&
                    (0, eB.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, rn.l6)());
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
                                  .filter(t1.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: s } = (0, rn.$N)();
                    (s && (0, eB.OQ)({ searchSessionId: t.uuid }),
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
        return ((0, rs.RT)(r, l, d, rl), { matchingQuestIds: s, query: e, setQuery: t, onSearchClose: u });
    };
var ri = s(877227),
    ra = s(839214);
let ro = Object.freeze({ tab: eT.NC.ALL }),
    rc = (0, ra.D)((e) => ({
        ...ro,
        initializeFromUrl: (t, s) => {
            let n = new URLSearchParams(t).get(eT.L1.TAB);
            (n !== eT.NC.PREVIEW_TOOL || s) && null != n && Object.values(eT.NC).includes(n)
                ? e({ tab: n })
                : e({ tab: eT.NC.ALL });
        },
        setTab: (t) => {
            e({ tab: t });
            let s = new URLSearchParams();
            s.set(eT.L1.TAB, t);
            let n = `${eW.BVt.QUEST_HOME}?${s.toString()}`;
            (0, ri.pX)(n.toString());
        },
    }));
var ru = s(758836),
    rd = s(613057);
let rm = i.createContext({});
function rh(e) {
    let { backdrop: t, banner: s, children: n, header: l, withFullBleedBanner: a = !1 } = e,
        { onScroll: o, scrollerRef: c } = i.useContext(rm);
    return (0, r.jsxs)(tr.X.Provider, {
        value: c,
        children: [
            l,
            (0, r.jsx)(em, {}),
            (0, r.jsxs)(F.A, {
                onScroll: o,
                ref: c,
                children: [
                    t,
                    a && s,
                    (0, r.jsxs)(M.A, { className: lX.Jo, innerClassName: lX.FG, children: [!a && s, n] }),
                ],
            }),
        ],
    });
}
function rE(e) {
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
function rg(e) {
    let { onLoadComplete: t, className: s, isVirtualCurrencyEnabled: n } = e,
        l = (0, h.bG)([S.Ay], () => S.Ay.useReducedMotion),
        a = (0, h.bG)([ef.A], () => ef.A.isFocused()),
        { ref: o, inViewport: c } = (0, nG.p)(),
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
        let e = (0, ev.TM)();
        return (0, r.jsx)(eb._M, {
            id: "QuestHomeHeroBackground_bannerVideo",
            children: (n) =>
                (0, r.jsx)(A.A, {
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
    return (0, r.jsx)(eb._M, {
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
function rx(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: s } = e;
    return (0, r.jsxs)("div", {
        className: o()(lX.Tv, { [lX.lJ]: s }),
        children: [
            (0, r.jsx)(s6, {}),
            (0, r.jsx)("div", { className: o()(lX.nz, { [lX.ZZ]: s }) }),
            (0, r.jsx)(rg, {
                onLoadComplete: t,
                className: o()(lX.Fe, { [lX.H4]: s, [lX.Q8]: !s }),
                isVirtualCurrencyEnabled: s,
            }),
        ],
    });
}
function rf(e) {
    let { onAssetLoad: t } = e,
        { enabled: s } = ep.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        n = !s,
        l = i.useCallback(() => {
            n ? window.open(eW.X7G.PAID_TERMS_ORBS) : window.open(e_.A.getArticleURL(eW.MVz.QUESTS_LEARN_MORE));
        }, [n]);
    return (0, r.jsx)(ez, {
        adContentId: n ? tk.yr : tk.uz,
        title: n ? ea.intl.format(ea.t.BCBIlp, {}) : ea.intl.format(ea.t.lmMBfy, {}),
        subtitle: n ? ea.intl.format(ea.t.U9FY0J, {}) : ea.intl.string(ea.t.oWCrBq),
        buttons: n
            ? (0, r.jsxs)(x.e, {
                  children: [
                      (0, r.jsx)(f.$, {
                          variant: "overlay-primary",
                          text: ea.intl.string(ea.t["3bdWzt"]),
                          onClick: () =>
                              (0, b.Cz)({
                                  tab: ru.G2.ORBS,
                                  analyticsLocations: [],
                                  analyticsSource: p.A.INTRO_TO_ORBS_QUEST_BANNER,
                              }),
                      }),
                      (0, r.jsx)(f.$, {
                          variant: "overlay-secondary",
                          text: ea.intl.string(ea.t["7kTAgJ"]),
                          onClick: l,
                      }),
                  ],
              })
            : (0, r.jsx)(f.$, {
                  variant: "overlay-primary",
                  text: ea.intl.string(ea.t.hvVgAZ),
                  onClick: l,
                  icon: v.LinkExternalSmallIcon,
                  iconPosition: "end",
              }),
        background: (0, r.jsx)(rx, { onAssetLoad: t, isVirtualCurrencyEnabled: n }),
    });
}
let rv = function (e) {
    let { topLevelRoute: t } = e,
        s = eO.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        n = (0, c.zy)(),
        l = (0, c.W6)(),
        a = i.useMemo(() => new URLSearchParams(n.search).getAll(eT.L1.AD_CREATIVE_IDS), [n.search]),
        g = (d.Fr || d.v1) && a.length > 0,
        x = (0, h.bG)([T.A], () => T.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: v,
            tabs: S,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                s = rc.useField("tab"),
                n = (0, c.zy)(),
                l = (0, eT.p5)(),
                r = l3();
            i.useEffect(() => {
                rc.getState().initializeFromUrl(n.search, l);
            }, [n.search, l]);
            let a = i.useCallback((e) => {
                rc.getState().setTab(e);
            }, []);
            return {
                tabs: i.useMemo(
                    () =>
                        [
                            { id: eT.NC.ALL, label: r ? ea.intl.string(ea.t.Jt6u7B) : ea.intl.string(ea.t["0SzXmi"]) },
                            t
                                ? {
                                      id: eT.NC.CLAIMED,
                                      label: r ? ea.intl.string(ea.t["3TVY/R"]) : ea.intl.string(ea.t.zyNYNB),
                                  }
                                : null,
                            t && l ? { id: eT.NC.PREVIEW_TOOL, label: ea.intl.string(ea.t.BDUDau) } : null,
                        ].filter(t1.Vq),
                    [t, l, r],
                ),
                selectedTab: s,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: A, setQuery: I, matchingQuestIds: L, onSearchClose: M } = rr(),
        { onScroll: U } = (0, Q.G)(),
        F = eC.A.getState().getUtmCurrentContext(),
        D = lK((e) => e.registerAssetLoad),
        w = i.useRef(F);
    (i.useEffect(() => {
        w.current = F;
    }),
        i.useEffect(() => {
            let { current: e } = w;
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
        (0, H.HU)({ location: ea.intl.string(ea.t.JALI2K) }),
        (0, eh.Ay)());
    let q = i.useRef(null),
        B = l3(),
        W = i.useRef(null),
        V = i.useCallback((e) => {
            W.current?.scrollToQuest(e);
        }, []),
        G = i.useMemo(() => ((0, ej.uJ)(n.hash) ? null : n.hash.substring(1)), [n.hash]),
        { questHomeHero: z, isLoading: K, confirmedEmpty: Y } = (0, k.lg)(a[0] ?? null),
        { showHeroPlaceholder: X } = (0, eN.x)(),
        J = i.useCallback(() => {
            ((0, eg.Y)({
                pageType: eW.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: eW.JJy.ORBS_BALANCE_MENU,
                ctaObject: eW.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, b.Cz)({ tab: ru.G2.ORBS, analyticsLocations: [], analyticsSource: p.A.ORBS_BALANCE_MENU }));
        }, []);
    (i.useEffect(() => {
        ((0, C.I)(eW.BVt.QUEST_HOME), (0, eE.d0)("quest_home"));
    }, []),
        i.useEffect(() => {
            y.trigger();
        }, []),
        i.useEffect(() => {
            if (g || null != x) return;
            let e = new URLSearchParams(n.search),
                s = e.get(eT.L1.TAB);
            if (s === eT.NC.PREVIEW_TOOL) {
                let t = e.get(eT.L1.QUEST_ID);
                O.A.openNativeAppModal("quests", eW.e$_.DEEP_LINK, {
                    type: rd.XK.QUEST_PREVIEW_TOOL,
                    params: { questId: t, tab: s },
                });
                return;
            }
            let r = performance.getEntriesByType("navigation")[0];
            if ("POP" === l.action && r?.type === "navigate" && t && s !== eT.NC.PREVIEW_TOOL) {
                let t = (0, ej.uJ)(n.hash) ? null : n.hash.substring(1),
                    l = e.get(eT.L1.SORT),
                    r = e.get(eT.L1.FILTER),
                    i = e.get(eT.L1.AD_CREATIVE_IDS);
                O.A.openNativeAppModal("quests", eW.e$_.DEEP_LINK, {
                    type: rd.XK.QUEST_HOME,
                    params: { questId: (0, ej.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: s, adCreativeIds: i },
                });
            }
        }, [n.search, x, l.action, n.hash, t, g]),
        i.useEffect(() => {
            t && (0, R.Dr)(E.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let Z = i.useCallback(
            (e) => {
                (l.replace({ ...l.location, hash: void 0 }), q.current?.scrollToTop({ animate: !1 }), v(e), M());
            },
            [l, v, M],
        ),
        ee = i.useMemo(() => null != L && B, [L, B]),
        et = i.useMemo(() => ({ onAssetLoadComplete: D }), [D]),
        es = i.useMemo(() => ({ onScroll: U, scrollerRef: q }), [U, q]),
        en = K && !X;
    return g
        ? (0, r.jsx)(l4, { adCreativeIds: a })
        : (0, r.jsx)(lY.M.Provider, {
              value: et,
              children: (0, r.jsx)(rm.Provider, {
                  value: es,
                  children: (0, r.jsx)("div", {
                      className: o()(lX.kL, { [lX.KY]: !t }),
                      children: (0, r.jsxs)(rh, {
                          backdrop: f === eT.NC.ALL && !ee && (0, r.jsx)($, { hero: z }),
                          header: (0, r.jsx)(rE, {
                              selectedTab: f,
                              onSelectTab: Z,
                              tabs: S,
                              endContent: (0, r.jsxs)(_.B, {
                                  gap: 8,
                                  direction: "horizontal",
                                  align: "center",
                                  justify: "end",
                                  children: [
                                      B &&
                                          (0, r.jsx)(j.I, {
                                              query: A,
                                              onChange: I,
                                              placeholder: ea.intl.string(ea.t.y10TI2),
                                              onClear: M,
                                              size: "sm",
                                          }),
                                      (0, r.jsx)(ex.SS, {
                                          analyticsPage: eW.liQ.GLOBAL_DISCOVERY_QUESTS,
                                          cardAlignment: ex.cP.END,
                                          ctaText: ea.intl.string(ea.t["J+vlIR"]),
                                          ctaOnClick: J,
                                      }),
                                  ],
                              }),
                          }),
                          banner:
                              f === eT.NC.ALL &&
                              !en &&
                              (0, r.jsx)(
                                  eb.y5,
                                  {
                                      source: tk.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: z?.id ?? null,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      children: Y
                                          ? (0, r.jsx)(lJ, {
                                                hasSearchResults: ee,
                                                children: (0, r.jsx)(rf, { onAssetLoad: D }),
                                            })
                                          : (0, r.jsx)(lZ, {
                                                onQuestCtaClick: V,
                                                hasSearchResults: ee,
                                                questHomeHero: z,
                                                isLoadingQuestHomeHero: K,
                                                children: (0, r.jsx)(rf, { onAssetLoad: D }),
                                            }),
                                  },
                                  z?.id,
                              ),
                          children: [
                              ee && null != L && (0, r.jsx)(l8, { matchingQuestIds: L }),
                              f === eT.NC.CLAIMED
                                  ? (0, r.jsx)(lN, { onSelectTab: Z, className: ee ? lX.R : void 0 })
                                  : f === eT.NC.PREVIEW_TOOL
                                    ? (0, r.jsx)(nV, { className: ee ? lX.R : void 0 })
                                    : B
                                      ? (0, r.jsx)(s ? lV : lB, {
                                            waitForInitialFetch: s,
                                            className: ee ? lX.R : void 0,
                                            ref: W,
                                            deepLinkedQuestId: G,
                                            isLoadingQuestHomeHero: K,
                                        })
                                      : (0, r.jsxs)(r.Fragment, {
                                            children: [
                                                (0, r.jsx)(lo, { ref: W, GridComponent: s ? lG : ls }),
                                                !ee && (0, r.jsx)(P, {}),
                                            ],
                                        }),
                          ],
                      }),
                  }),
              }),
          });
};
