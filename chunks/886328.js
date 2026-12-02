let n;
(s.r(t), s.d(t, { default: () => rq }), s(323874), s(14289), s(35956));
var l,
    r = s(477900),
    i = s(582128),
    a = s(503698),
    o = s.n(a),
    c = s(806163),
    u = s(613412),
    d = s(607399),
    m = s(323889),
    E = s(855986),
    h = s(554146),
    x = s(577473),
    g = s(825484),
    f = s(821609),
    v = s(509434),
    C = s(331322),
    j = s(683438),
    _ = s(944791),
    S = s(775602),
    N = s(793574),
    p = s(139286),
    O = s(197111),
    T = s(10088),
    A = s(969935),
    b = s(726249),
    I = s(607470),
    R = s(826673),
    H = s(840251),
    L = s(688151);
let M = new H.E([], L.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var Q = s(899647),
    y = s(979590),
    U = s(651266),
    F = s(783531),
    D = s(201805),
    k = s(855531),
    P = s(76229);
function q() {
    let e = (0, D.T2)();
    return (0, k.kV)(e)
        ? (0, r.jsx)("div", {
              className: P.q,
              children: (0, r.jsx)("img", { className: P.w, src: "/assets/c52c36cb76d57790.png", alt: "" }),
          })
        : null;
}
var w = s(967535),
    B = s(47671),
    W = s(644235),
    V = s(253932);
function G() {
    let e = (0, E.bG)([B.A], () => null != B.A.gradientPreset),
        t = (0, W.lo)(V.eh.useSetting().customUserThemeSettings);
    return e || t;
}
var K = s(594906);
function z(e) {
    let { hero: t } = e,
        s = G();
    return !(0, w.Tn)(t) || s ? null : (0, r.jsx)("div", { className: K.D, "aria-hidden": !0 });
}
var $ = s(156150),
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
    return (0, r.jsxs)($.animated.div, {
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
    let t = (0, Z.p)(e, { from: ec, enter: eu, leave: ec, config: $.config.stiff });
    return (0, r.jsx)("div", {
        className: eo.kL,
        children: (0, r.jsx)("div", { className: eo.$Q, children: t((e, t) => t && (0, r.jsx)(ed, { style: e })) }),
    });
}
var eE = s(62234),
    eh = s(210714),
    ex = s(318346),
    eg = s(435775),
    ef = s(531685),
    ev = s(676279),
    eC = s(975571),
    ej = s(240248),
    e_ = s(87549),
    eS = s(945810);
let eN = (0, eS.mj)({
    name: "2026-06-orbs-holdout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var ep = s(860996),
    eO = s(194280),
    eT = s(61387),
    eA = s(557637),
    eb = s(939249),
    eI = s(289873),
    eR = s(438457),
    eH = s(144779),
    eL = s(122760),
    eM = s(914313),
    eQ = s(760914),
    ey = s(18437),
    eU = s(574112),
    eF = s(415441),
    eD = s(280905),
    ek = s(139384),
    eP = s(43990),
    eq = s(534514),
    ew = s(770178),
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
let eK = function (e) {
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
        [E, h] = i.useState("display-lg"),
        x = i.useCallback((e) => {
            h(e.contentRect.width < 500 ? "display-md" : "display-lg");
        }, []),
        g = (0, ew.w)(x, [], { fireOnMount: !0 }),
        f = i.useCallback(() => eG(t, eW.HAw.QUEST_HOVER), [t]),
        v = i.useCallback(() => eG(t, eW.HAw.QUEST_HOVER_OFF), [t]);
    return (0, r.jsx)(eP.N, {
        theme: eW.NJ8.ONYX,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, r.jsx)("div", {
                "data-testid": "quest-home-hero-banner",
                className: o()(eV.iE, e, u),
                onMouseEnter: f,
                onMouseLeave: v,
                ref: (e) => {
                    ((g.current = e), "function" == typeof m ? m(e) : null != m && (m.current = e));
                },
                children: (0, r.jsxs)("div", {
                    className: eV.FG,
                    children: [
                        d,
                        (0, r.jsxs)(C.B, {
                            className: o()(eV.Qs, { [eV.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != s ? "space-between" : "end",
                            children: [
                                s,
                                (0, r.jsxs)(C.B, {
                                    className: eV.yp,
                                    gap: 16,
                                    children: [
                                        (0, r.jsxs)(C.B, {
                                            gap: 8,
                                            children: [
                                                (0, r.jsx)(eq.D, {
                                                    color: "text-strong",
                                                    variant: E,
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
var ez = s(113597);
(s(134528), s(947204));
var e$ = s(749401),
    eY = s(635377),
    eX = s.n(eY),
    eJ = s(998304),
    eZ = s(515718);
let e0 = new (eX())({ max: 50 });
var e1 = s(49491),
    e2 = s(454908),
    e4 = s(646514),
    e8 = s(169099),
    e6 = s(650809),
    e5 = s(48507),
    e3 = s(111159),
    e7 = s(717421),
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
function tE(e, t, s) {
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
let th = i.memo(function (e) {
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
            edgeFade: h = !1,
            scrollerRef: x,
            controlRef: g,
            onScrollStart: f,
            onScrollEnd: v,
            singleStep: C = !1,
            autoCycle: j = !1,
        } = e,
        _ = i.useRef(null),
        N = i.useCallback(
            (e) => {
                ((_.current = e), null != x && (x.current = e));
            },
            [x],
        ),
        p = i.useRef(null),
        O = i.useRef(0),
        T = i.useRef(null),
        [A, b] = i.useState(!1),
        [I, R] = i.useState(!1),
        [H, L] = i.useState(!0),
        [M, Q] = i.useState([]),
        [y, U] = i.useState([]),
        F = (0, E.bG)([S.Ay], () => S.Ay.useReducedMotion) ? "auto" : "smooth",
        D = i.useCallback(() => {
            let e = _.current?.getScrollerNode();
            null == e ||
                (0 !== e.clientWidth && (b(e.scrollLeft > 0), R(e.scrollLeft + e.clientWidth < e.scrollWidth - 1)));
        }, []),
        k = h ? 48 : l * c,
        P = i.useCallback(() => {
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
                    E = 0;
                for (let e = 0; e < o.length; e++) {
                    E < e && (E = e);
                    let t = o[e].offsetLeft;
                    for (; E + 1 < o.length && u(o[E + 1]) - t <= c;) E++;
                    let s = E - e + 1;
                    if ((m.push(s), r)) {
                        d.push((0, ti.Rg)(i, o[e], a));
                        continue;
                    }
                    if (E === o.length - 1) break;
                    e > 0 && d.push((t + u(o[E])) / 2);
                }
                return m.length < 2 ? tu : (r || d.push(i.scrollWidth), { anchors: d, windowSizes: m });
            })({ scrollerRef: _, containerRef: T, itemSelector: n, pagingInset: k, singleStep: C });
            (U(t), Q((t) => (t.length === e.length && t.every((t, s) => t === e[s]) ? t : e)));
        }, [k, n, C, Q]),
        q = i.useCallback(() => {
            if (null == T.current || T.current?.clientWidth === 0) return L(!0);
            L(T.current?.clientWidth >= 1260);
        }, [T]),
        w = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    n = _.current?.getScrollerNode();
                if (null == n || M.length < 2 || (null != f && !f(e * s))) return !1;
                let { currentIndex: l, scrollLefts: r } = tE(n, M, C),
                    i = C ? s : (y[l] ?? 1),
                    a = Math.max(0, Math.min(M.length - 1, l + e * i));
                return ((p.current = t), n.scrollTo({ left: r[a], behavior: F }), !0);
            },
            [F, M, y, C, f],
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
        })({ isEnabled: j, advance: w }),
        W = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                w(e, t, s) && B();
            },
            [w, B],
        ),
        V = i.useCallback(
            (e) => {
                0 !== e && W(e > 0 ? 1 : -1, et.pk.AUTO, Math.abs(e));
            },
            [W],
        ),
        G = h ? 48 : l,
        K = i.useCallback(
            (e, t) => {
                let s = _.current?.getScrollerNode();
                if (null == s || null == e || !s.contains(e)) return;
                let n = s.getBoundingClientRect(),
                    l = e.getBoundingClientRect(),
                    r = !C && M.length >= 2,
                    i = r ? k : G,
                    a = n.left + i - l.left,
                    o = l.right - (n.right - i);
                if (a <= 1 && o <= 1) return;
                p.current = et.pk.MANUAL;
                let c = a > 1 ? s.scrollLeft - a : s.scrollLeft + o;
                if (!r) return void s.scrollTo({ left: c, behavior: t });
                let { scrollLefts: u } = tE(s, M, C),
                    d = a > 1 ? u.findLast((e) => e <= c) : u.find((e) => e >= c);
                s.scrollTo({ left: d ?? c, behavior: t });
            },
            [G, k, M, C],
        );
    i.useImperativeHandle(g, () => ({ scrollBySteps: V, scrollCardIntoView: (e) => K(e, F) }), [V, K, F]);
    let z = i.useCallback(
            (e) => {
                let t = e.target;
                if (!t.matches(":focus-visible")) return;
                let s = t.closest(n);
                null != s && K(s, F);
            },
            [n, K, F],
        ),
        $ = i.useCallback(() => {
            let e = _.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = tE(e, M, C),
                s = p.current ?? et.pk.MANUAL;
            p.current = null;
            let n = O.current;
            O.current = e.scrollLeft;
            let l = e.scrollLeft > n ? et.VU.RIGHT : et.VU.LEFT,
                r = y[t] ?? 1;
            v?.({
                scrollingType: s,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [v, M, y, C]),
        Y = i.useCallback(
            (e) => {
                let t = "ArrowLeft" === e.key ? -1 : +("ArrowRight" === e.key);
                if (0 === t) return;
                e.preventDefault();
                let s = _.current?.getScrollerNode();
                if (null == s) return;
                let l = Array.from(s.querySelectorAll(n)),
                    r = e.target.closest(n),
                    i = null == r ? -1 : l.indexOf(r),
                    a = l[i + t],
                    o = null == a ? null : a.matches(td) ? a : a.querySelector(td);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && K(a, "instant"));
            },
            [n, K],
        ),
        X = i.useCallback(() => {
            (D(), P(), q());
        }, [D, P, q]);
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
                            disabled: !A,
                            "aria-label": ea.intl.string(ea.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, r.jsx)(ts.K, {
                            icon: tl.ArrowLargeRightIcon,
                            variant: m,
                            onClick: () => W(1, et.pk.ARROW),
                            disabled: !I,
                            "aria-label": ea.intl.string(ea.t.XiOHRX),
                            tabIndex: -1,
                        }),
                    ],
                }),
            !d &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.RW, { [ta.Q2]: A }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ts.K, {
                                icon: tn.ArrowLargeLeftIcon,
                                variant: m,
                                onClick: () => W(-1, et.pk.ARROW),
                                disabled: !A,
                                "aria-label": ea.intl.string(ea.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.K3, { [ta.Q2]: I }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(ts.K, {
                                icon: tl.ArrowLargeRightIcon,
                                variant: m,
                                onClick: () => W(1, et.pk.ARROW),
                                disabled: !I,
                                tabIndex: -1,
                                "aria-label": ea.intl.string(ea.t.XiOHRX),
                            }),
                        }),
                    ],
                }),
            (0, r.jsx)("div", {
                className: o()({
                    [ta.sF]: A && H && !h,
                    [ta.RC]: I && H && !h,
                    [ta.dJ]: A && h,
                    [ta.a8]: I && h,
                    [ta.Ni]: J && !A,
                    [ta.GA]: J && !I,
                }),
                children: (0, r.jsx)(te.zC, {
                    ref: N,
                    orientation: "horizontal",
                    onScroll: D,
                    onScrollEnd: $,
                    onFocusCapture: z,
                    onKeyDown: Y,
                    style: u ? tm : void 0,
                    className: o()({ [ta.x2]: J, [ta.$o]: C }, ta.XG),
                    children: (0, r.jsxs)(tr.X.Provider, {
                        value: _,
                        children: [
                            t,
                            !C &&
                                M.map((e, t) =>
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
var tx = s(731355),
    tg = s(621466),
    tf = s(805251),
    tv = s(406810),
    tC = s(628284),
    tj = s(65154),
    t_ = s(687966),
    tS = s(155718),
    tN = s(496431),
    tp = s(640708),
    tO = s(287809),
    tT = s(5377),
    tA = s(927813),
    tb = s(541830),
    tI = s(971649),
    tR = s(651892),
    tH = s(417404),
    tL = s(814793),
    tM = s(453384),
    tQ = s(646764),
    ty = s(398025),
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
    let { topFade: r, bottomFade: a } = (0, e7.z)({
        topFade: +!!s.top,
        bottomFade: +!!s.bottom,
        config: { ...$.config.gentle, duration: 100 },
    });
    return {
        scrollerRef: t,
        updateFadeEdges: l,
        maskImage: (0, $.to)(
            [r, a],
            (e, t) =>
                `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
        ),
    };
}
var tD = s(221596),
    tk = s(818348),
    tP = s(499621);
function tq(e) {
    let [t, s] = i.useState(!1),
        n = i.useCallback(() => {
            t || (s(!0), e?.(!0));
        }, [t, e]),
        l = i.useCallback(() => {
            t && (s(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: n, onMouseLeave: l, onFocus: n, onBlur: l } };
}
function tw(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = i.useRef(null),
        { isHovering: a, hoverProps: c } = tq(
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
        (0, tg.vq)(e, HTMLVideoElement) && (a ? ((e.currentTime = 0), e.play().catch(tk.tE)) : e.pause());
    }, [a]);
    let { hoverSpring: u } = (0, e7.z)({ hoverSpring: +!!a, config: $.config.gentle }),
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
    return (0, r.jsxs)(eb.D, {
        tag: "div",
        className: o()(tP.FW, tP.Bm),
        onClick: d,
        "aria-label": t.cta.buttonLabel,
        [to]: !0,
        ...c,
        children: [
            (0, r.jsx)("div", {
                className: tP.Ve,
                children: (0, r.jsx)(eF.N, {
                    showVideo: !0,
                    assetRef: l,
                    imageAsset:
                        null != t.shelfImage
                            ? {
                                  asset: { url: t.shelfImage, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tP.pv, tP.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tP.pv, tP.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsx)($.animated.div, {
                className: tP.hn,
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
        { isHovering: u, hoverProps: d } = tq(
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
        (0, tg.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tk.tE)) : e.pause());
    }, [u]);
    let E = i.useCallback(() => {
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
        { scrollerRef: h, updateFadeEdges: x, maskImage: g } = tF(),
        v = i.useMemo(() => {
            let e = null != s.firstReleaseDate ? new Date(s.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                n = s.genres.at(0);
            return [
                t,
                null != n ? (0, tb.du)(n) : null,
                s.getCompanyByRole(tS.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [s]),
        C = i.useMemo(() => v.length > 0, [v]);
    return (0, r.jsxs)(eb.D, {
        tag: "div",
        className: o()(tP.FW, tP.n7),
        onClick: E,
        [to]: !0,
        ...d,
        children: [
            (0, r.jsx)("div", { className: tP.hu }),
            (0, r.jsx)("div", {
                className: tP.fQ,
                children: (0, r.jsx)(eF.N, {
                    showVideo: !0,
                    assetRef: c,
                    imageAsset:
                        null != l
                            ? {
                                  asset: { url: l, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tP.pv, tP.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tP.pv, tP.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsxs)("div", {
                className: tP.iq,
                children: [
                    (0, r.jsxs)("div", {
                        className: tP.o7,
                        children: [
                            (0, r.jsx)(eq.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: s.name,
                            }),
                            C &&
                                (0, r.jsx)("p", {
                                    className: tP.c9,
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
                                                    t < v.length - 1 && (0, r.jsx)(tp.A, { width: 3, height: 3 }),
                                                ],
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsx)($.animated.div, {
                        className: tP.hX,
                        style: { maskImage: g },
                        children: (0, r.jsx)(e9.vN, {
                            children: (0, r.jsx)(te.Ch, {
                                ref: h,
                                className: o()(tP.hw, tP.d1),
                                onScroll: x,
                                fade: !u,
                                children: (0, r.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tP.W1,
                                    children: s.description,
                                }),
                            }),
                        }),
                    }),
                    (0, r.jsx)(f.$, {
                        fullWidth: !0,
                        variant: "secondary",
                        onClick: (e) => {
                            (e.stopPropagation(), E());
                        },
                        text: t.cta.buttonLabel,
                    }),
                ],
            }),
        ],
    });
}
function tW(e) {
    let { heroId: t, questId: s, contentPosition: n, onQuestCtaClick: l } = e,
        r = (0, ey.WS)(),
        a = (0, tI.wW)(),
        o = i.useCallback(
            (e) => {
                r({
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
            [t, r, n, s],
        ),
        [c, u] = i.useState(!1),
        [d, E] = i.useState(!1),
        h = c || d,
        x = i.useRef(!1);
    return (
        i.useEffect(() => {
            x.current !== h && ((x.current = h), o(h));
        }, [h, o]),
        {
            isHovering: h,
            hoverProps: i.useMemo(
                () => ({
                    onMouseEnter: () => u(!0),
                    onMouseLeave: () => u(!1),
                    onPointerDown: () => E(!1),
                    onFocus: (e) => {
                        e.target.matches(":focus-visible") && E(!0);
                    },
                    onBlur: (e) => {
                        e.currentTarget.contains(e.relatedTarget) || E(!1);
                    },
                }),
                [],
            ),
            handleClick: i.useCallback(() => {
                (l(s),
                    (0, eR.r)({
                        type: eH.F.CLICK_INTERNAL,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        adCreativeId: t,
                        relatedQuestId: s,
                        questContentCTA: et.Cy.VIEW_QUESTS,
                        surfaceId: ee.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        questContentPosition: n,
                        impressionId: a(),
                    }));
            }, [l, t, s, n, a]),
        }
    );
}
function tV(e) {
    let { heroId: t, quest: s, onQuestCtaClick: n, contentPosition: l, className: a } = e,
        c = i.useMemo(() => new Date(s.config.expiresAt), [s.config.expiresAt]),
        { days: u, hours: d, minutes: m, seconds: h } = (0, tN.A)(c, tA.A.Millis.MINUTE),
        x = i.useMemo(
            () =>
                (0, tT.uN)(
                    { days: u, hours: d, minutes: m, seconds: h },
                    { days: ea.t["Ux/De1"], hours: ea.t.Lzd5Ie, minutes: ea.t.odmpbP },
                ),
            [u, d, m, h],
        ),
        g = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        v = i.useMemo(() => (0, tH.mq)(s.config, g), [s.config, g]),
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
                })((0, tR.xv)(e)) ?? (0, tH.mq)(e, g)
            );
        }, [s.config, g]),
        { completedRatio: _, completedRatioDisplay: S } = (0, eT.O9)(s),
        N = i.useMemo(() => (0, tH.wo)(s.config, g), [s.config, g]),
        {
            isHovering: p,
            hoverProps: O,
            handleClick: T,
        } = tW({ heroId: t, questId: s.id, contentPosition: l, onQuestCtaClick: n }),
        { hoverSpring: A } = (0, e7.z)({ hoverSpring: +!!p, config: $.config.gentle });
    return (0, r.jsxs)(eb.D, {
        tag: "div",
        className: o()(tP.FW, tP.$R, a),
        onClick: T,
        "aria-label": ea.intl.string(ea.t["th2+0j"]),
        [to]: !0,
        ...O,
        children: [
            (0, r.jsx)("div", { className: tP.hu }),
            (0, r.jsxs)(C.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, r.jsx)(tf.E, { type: { text: j } }),
                    (0, r.jsx)($.animated.div, {
                        style: { opacity: (0, ty.a)(A.to([0, 1], [1, 0])) },
                        children: (0, r.jsx)(tf.E, { type: { text: x }, icon: tv.ClockIcon }),
                    }),
                ],
            }),
            (0, r.jsx)($.animated.div, {
                className: tP.Tr,
                style: { transform: A.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, r.jsx)(tM.A, {
                    percentComplete: _,
                    overlayText: p && null != N ? `${N}` : void 0,
                    size: 120,
                    children: (0, r.jsx)(tQ.A, {
                        quest: s,
                        location: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: p,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, r.jsx)($.animated.div, {
                className: tP.tw,
                style: {
                    opacity: (0, ty.a)(A.to([0, 1], [1, 0])),
                    transform: A.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, r.jsxs)(C.B, {
                    gap: 4,
                    children: [
                        (0, r.jsx)(J.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tP.Ht,
                            children: v,
                        }),
                        (0, r.jsxs)(C.B, {
                            align: "start",
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, r.jsxs)(C.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tP.tv,
                                    children: [
                                        (0, r.jsx)(tC.CircleCheckIcon, {
                                            size: "xs",
                                            color: e4.A.colors.ICON_MUTED.css,
                                            className: tP.K3,
                                        }),
                                        (0, r.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tP.eA,
                                            children: s.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)(C.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tP.qB,
                                    children: [
                                        (0, tL.pv)(s.config) === tx.Z.VIDEO
                                            ? (0, r.jsx)(tj.CirclePlayIcon, {
                                                  size: "xs",
                                                  color: e4.A.colors.ICON_MUTED.css,
                                              })
                                            : (0, r.jsx)(t_.GameControllerIcon, {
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
            (0, r.jsx)($.animated.div, {
                className: tP.um,
                style: { transform: A.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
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
var tG = s(211824),
    tK = s(164900),
    tz = s(161005);
let t$ = [
    { key: "client-theme", icon: e6.PaintPaletteIcon, label: ei.default.TTUKuI },
    { key: "display-name-style", icon: e5.LettersIcon, label: ea.t.NEzEws },
    { key: "app-icon", icon: e3.ClydeIcon, label: ea.t.RPh2ou },
];
function tY(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = G(),
        { hoverProps: a } = tq(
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
        E = i.useCallback(() => {
            let e = c.current;
            if (null == e) return;
            let t = e.getDistanceFromTop() > 4,
                s = e.getDistanceFromBottom() > 4;
            d((e) => (e.top === t && e.bottom === s ? e : { top: t, bottom: s }));
        }, []);
    i.useLayoutEffect(() => {
        E();
    }, [E]);
    let { topFade: h, bottomFade: x } = (0, e7.z)({
            topFade: +!!u.top,
            bottomFade: +!!u.bottom,
            config: { ...$.config.gentle, duration: 100 },
        }),
        g = i.useCallback(() => {
            ((0, eR.r)({
                type: eH.F.CLICK_INTERNAL,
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
        className: o()(tK.Nr, tz.Tp, { [tz.D7]: !l }),
        [to]: !0,
        ...a,
        children: [
            (0, r.jsxs)("div", {
                className: tK.$_,
                children: [
                    (0, r.jsx)("div", { className: tK.qx }),
                    (0, r.jsx)(e8.r, { alt: "", ariaHidden: !0, width: 244, className: tK.yr }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: tK.Qs,
                children: [
                    (0, r.jsx)($.animated.div, {
                        className: tK.ns,
                        style: {
                            maskImage: (0, $.to)(
                                [h, x],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, r.jsx)(e9.vN, {
                            children: (0, r.jsx)(te.zC, {
                                ref: c,
                                className: tK.zH,
                                onScroll: E,
                                children: (0, r.jsxs)(C.B, {
                                    gap: 20,
                                    children: [
                                        (0, r.jsxs)(C.B, {
                                            gap: 12,
                                            children: [
                                                (0, r.jsx)(eq.D, {
                                                    variant: "heading-xl/semibold",
                                                    color: "text-strong",
                                                    children: ea.intl.string(ei.default["fShp/D"]),
                                                }),
                                                (0, r.jsx)(J.E, {
                                                    variant: "body-sm/medium",
                                                    color: "text-default",
                                                    children: ea.intl.format(ei.default.lCtBoO, {
                                                        nonPremiumEndDate: tG.Fg,
                                                        premiumEndDate: tG.zv,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, r.jsx)(C.B, {
                                            gap: 8,
                                            children: t$.map((e) => {
                                                let { key: t, icon: s, label: n } = e;
                                                return (0, r.jsxs)(
                                                    C.B,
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
                            onClick: g,
                        }),
                    }),
                ],
            }),
        ],
    });
}
let tX = [0, 0.01];
var tJ = s(418842),
    tZ = s(129230),
    t0 = s(403362),
    t1 = s(856383);
let t2 = (0, eS.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var t4 = s(792620);
function t8(e, t, s) {
    if (null != s) {
        if (e) {
            let e = s.to({ range: [0, 0.25, 0.75, 1], output: [0, 1, 1, 0] });
            return {
                "--custom-quest-highlight-blur": (0, $.to)([e], (e) => `${25 * e}px`),
                "--custom-quest-highlight-alpha": (0, $.to)([e], (e) => `${e}`),
            };
        }
        if (t) return { opacity: (0, $.to)([s.to({ range: [0, 0.25, 0.75, 1], output: [1, 0.4, 0.4, 1] })], (e) => e) };
    }
}
var t6 = s(531525),
    t5 = s(726356);
function t3(e) {
    let { hero: t, shelfQuests: s, isBannerLoading: n, onQuestCtaClick: l } = e,
        a = (0, tJ.C)(),
        { enabled: c } = t2.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        u = (0, k.kV)(t),
        d = G(),
        E = c && !u,
        h = (function (e) {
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
                        { root: n?.current?.getScrollerNode() ?? null, rootMargin: "-30px 0px 0px 0px", threshold: tX },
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
        x = i.useMemo(
            () =>
                E
                    ? (s
                          .map((e) => (0, t4.xc)(e) ?? (0, t4._3)(e)?.at(0) ?? null)
                          .filter(t0.Vq)
                          .at(0) ?? null)
                    : null,
            [s, E],
        ),
        { isLoading: g, data: f, error: v } = (0, e2.I)(x),
        j = (0, e1.A)(f),
        _ = E && null != f && !j;
    i.useEffect(() => {
        E &&
            null != x &&
            null != v &&
            (tZ.default.track(eW.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: m.p.QUEST_HOME_HERO,
                application_ids: [x],
            }),
            t1.A.captureException(v, { tags: { source: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [E, v, t.id, x]);
    let S = i.useMemo(
            () => (_ ? (null != t.shelfImage ? t.shelfImage : (f?.getCoverURL(512) ?? null)) : null),
            [_, t, f],
        ),
        N = (function (e) {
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
        p = i.useMemo(() => (null == N ? null : (0, e$.Z)(N)), [N]),
        O = i.useMemo(() => {
            if (null != p)
                return {
                    "--custom-hero-shelf-scrim-gradient-start": p[0],
                    "--custom-hero-shelf-scrim-gradient-end": p[1],
                };
        }, [p]);
    return n || g
        ? (0, r.jsx)(t7, { numShelfCards: s.length + 1, hasWideLeadingTile: c || u })
        : (0, r.jsx)("div", {
              ref: h,
              children: (0, r.jsx)(th, {
                  className: o()(t5.vo, { [tz.vo]: u }),
                  overflowAmount: 25,
                  maskWidth: (0, ti.Qm)(a),
                  maskMarginMultiplier: 0.75,
                  children: (0, r.jsxs)(C.B, {
                      className: t5.I2,
                      direction: "horizontal",
                      fullWidth: !1,
                      gap: 20,
                      style: O,
                      children: [
                          u &&
                              (0, r.jsx)(eD.Z, {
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
                                          children: (0, r.jsx)(tY, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          !c &&
                              !u &&
                              (0, r.jsx)(eD.Z, {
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
                                          children: (0, r.jsx)(tw, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          _ &&
                              (0, r.jsx)(eD.Z, {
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
                                  eD.Z,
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
                                              children: (0, r.jsx)(tV, {
                                                  heroId: t.id,
                                                  quest: e,
                                                  onQuestCtaClick: l,
                                                  contentPosition: s + 1,
                                                  className: u ? o()(tz.Tp, { [tz.D7]: !d }) : void 0,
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
function t7(e) {
    let { numShelfCards: t, hasWideLeadingTile: s, leadingTileClassName: n = t5.E8 } = e,
        l = (0, tJ.C)(),
        i = s ? Math.max(t, 3) : Math.max(t, 4);
    return (0, r.jsx)(th, {
        className: t5.vo,
        overflowAmount: 25,
        maskWidth: (0, ti.Qm)(l),
        maskMarginMultiplier: 0.75,
        children: (0, r.jsx)(C.B, {
            className: t5.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: i }).map((e, t) =>
                (0, r.jsx)("div", { className: o()(t6.m, t5.W_, { [n]: s && 0 === t }) }, t),
            ),
        }),
    });
}
var t9 = s(451988),
    se = s(366010),
    st = s(736653),
    ss = s(157695),
    sn = s(262056),
    sl = s(779106),
    sr = (((l = {}).LOCKED = "locked"), (l.CLAIMABLE = "claimable"), (l.CLAIMED = "claimed"), l);
function si(e) {
    let { isAllCompleted: t, isClaimed: s } = e;
    return s ? "claimed" : t ? "claimable" : "locked";
}
var sa = s(175248),
    so = s(321538),
    sc = s(334951),
    su = s(379261),
    sd = s(328162),
    sm = s(866665),
    sE = s(194261),
    sh = s(318254),
    sx = s(947641),
    sg = s(870273);
function sf(e) {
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
var sv = s(265872),
    sC = s(165862),
    sj = s(477782),
    s_ = s(365199),
    sS = s(153229);
function sN(e) {
    return (0, E.bG)([tO.default], () => tO.default.getCurrentUser()?.isStaff() === !0)
        ? (0, r.jsx)(sp, { ...e })
        : null;
}
function sp(e) {
    let { heroId: t, className: s, onOpen: n, onClose: l } = e,
        a = (0, ez.c)(t),
        o = i.useRef(null);
    return a
        ? (0, r.jsx)(sv.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              onRequestOpen: n,
              onRequestClose: l,
              animation: sv.Y.Animation.NONE,
              renderPopout: (e) => {
                  let { closePopout: s } = e;
                  return (0, r.jsx)(sC.W, {
                      "data-menu-migrated": !0,
                      navId: "quest-series-reward-preview",
                      onClose: s,
                      onSelect: s,
                      "aria-label": ea.intl.string(ea.t.ogxXGq),
                      children: (0, r.jsx)(sj.rX, {
                          label: ea.intl.string(ea.t["Ape+mm"]),
                          children: (0, r.jsx)(sj.Dr, {
                              id: "reset-reward",
                              label: ea.intl.string(ea.t.btEz0m),
                              action: () => (0, sS.s6)(t),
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
                          icon: s_.MoreHorizontalIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": ea.intl.string(ea.t["Ape+mm"]),
                      }),
                  }),
          })
        : null;
}
var sO = s(926304),
    sT = s(869431);
function sA(e) {
    let { claimState: t, totalCount: s, isClaiming: n, onClick: l } = e;
    switch (t) {
        case sr.CLAIMED:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "secondary",
                onClick: l,
                text: ea.intl.string(ea.t.vTgCWx),
            });
        case sr.CLAIMABLE:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "expressive",
                icon: sd.LockUnlockedIcon,
                loading: n,
                onClick: l,
                text: ea.intl.string(ea.t.cfY4PE),
            });
        case sr.LOCKED:
            return (0, r.jsx)(sm.m, {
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
let sb = i.memo(function (e) {
    let { quest: t, useQuestName: s, isCompleted: n, onClick: l } = e,
        a = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = (0, tH.wo)(t.config, a),
        { completedRatio: u, completedRatioDisplay: d } = (0, eT.O9)(t),
        m = (0, eT.fc)(t),
        h = (0, sg.mU)({
            quest: t,
            taskDetails: m,
            location: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
            withoutMarkdown: !0,
        }),
        x = s ? t.config.messages.questName : h,
        [g, f] = i.useState(!1),
        [v, C] = i.useState(!1),
        j = g || v,
        _ =
            null != c
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(sh.OrbsIcon, { size: "xxs", color: "currentColor" }),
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
                      className: sO.eI,
                      children: (0, tH.mq)(t.config, a),
                  });
    return (0, r.jsxs)(eb.D, {
        className: o()(sO.W0, sT.nM),
        "data-marquee-active": v,
        onClick: () => l(t.id),
        onMouseEnter: () => f(!0),
        onMouseLeave: () => f(!1),
        onFocus: () => C(!0),
        onBlur: () => C(!1),
        children: [
            (0, r.jsx)("div", {
                className: o()(sO.Sb, { [sO.Gt]: n && !j }),
                children: (0, r.jsx)(tM.A, {
                    size: 41,
                    style: "small",
                    percentComplete: u,
                    overlayText: j ? d : void 0,
                    overlayTextVariant: "body-xs/medium",
                    children: (0, r.jsxs)("div", {
                        className: sO.LL,
                        children: [
                            (0, r.jsx)(tQ.A, {
                                quest: t,
                                location: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                autoplay: !1,
                                fullWidth: !0,
                            }),
                            n &&
                                (0, r.jsx)("div", {
                                    className: sO.Nd,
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
                className: sO.HG,
                children: [
                    (0, r.jsx)("div", {
                        className: sO.Oj,
                        children: (0, r.jsx)(su.r, { variant: "body-sm/medium", children: x }),
                    }),
                    n
                        ? (0, r.jsxs)("div", {
                              className: sO.Ki,
                              "data-interacting": j,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: o()(sO.d1, sO.c3),
                                      "aria-hidden": j,
                                      children: (0, r.jsx)(J.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: ea.intl.string(ea.t.vlGTLf),
                                      }),
                                  }),
                                  (0, r.jsx)("div", { className: o()(sO.d1, sO.tN), "aria-hidden": !j, children: _ }),
                              ],
                          })
                        : (0, r.jsx)("div", { className: sO.d1, children: _ }),
                ],
            }),
        ],
    });
});
function sI(e) {
    let { hero: t, series: s, onTaskClick: n, onClaimClick: l } = e,
        a = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = t.features.includes(sc.v.REWARDED_QUEST_SERIES_CHECKLIST_BRANDING),
        { rewardQuest: u } = s,
        d = u.config.rewardsConfig.rewards.at(0),
        m = null != d ? (0, tH.mq)(u.config, a) : null,
        h = si(s),
        [x, g] = i.useState(!1),
        [f, v] = i.useState(!1),
        { scrollerRef: j, updateFadeEdges: _, maskImage: S } = tF(s.quests.length);
    return (0, r.jsxs)("div", {
        className: sO.Nr,
        onMouseEnter: () => g(!0),
        onMouseLeave: () => g(!1),
        children: [
            (0, r.jsxs)("div", {
                className: sO.Kg,
                children: [
                    null != d && (0, r.jsx)(sf, { reward: d, className: sO.b7 }),
                    (0, r.jsxs)(C.B, {
                        align: "center",
                        justify: "center",
                        gap: 16,
                        className: sO.IP,
                        children: [
                            (0, r.jsx)(sm.m, {
                                text: ea.intl.string(ea.t.mNK32X),
                                position: "top",
                                children: (0, r.jsx)("div", {
                                    className: sO.Aj,
                                    children: (0, r.jsx)(sn.A, {
                                        current: s.completedCount,
                                        target: s.totalCount,
                                        strokeWidth: 4,
                                        children: (0, r.jsxs)("div", {
                                            className: sO.Du,
                                            children: [
                                                (0, r.jsx)(tQ.A, {
                                                    quest: u,
                                                    location: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                                    questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    className: sO.x6,
                                                    autoplay: x,
                                                    fullWidth: !0,
                                                }),
                                                (0, r.jsx)("div", {
                                                    className: sO.B1,
                                                    children: (0, r.jsx)(J.E, {
                                                        variant: "body-lg/medium",
                                                        color: "text-strong",
                                                        className: sO.sh,
                                                        children: `${s.completedCount}/${s.totalCount}`,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                            (0, r.jsxs)(C.B, {
                                align: "center",
                                gap: 4,
                                className: sO.zN,
                                children: [
                                    (0, r.jsx)(J.E, {
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 2,
                                        className: sO.Ht,
                                        children: m,
                                    }),
                                    (0, r.jsx)(J.E, {
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children:
                                            h === sr.CLAIMED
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
                        children: (0, r.jsx)(sA, {
                            claimState: h,
                            totalCount: s.totalCount,
                            isClaiming: s.isClaiming,
                            onClick: l,
                        }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: sO.Qw,
                children: [
                    (0, r.jsxs)("div", {
                        className: sO.J8,
                        children: [
                            (0, r.jsx)(C.B, {
                                gap: 8,
                                fullWidth: !1,
                                padding: { left: 24, right: 24 },
                                className: sO.Uy,
                                children: (0, r.jsx)(eq.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: ea.intl.format(ea.t.YUUS6I, { count: s.totalCount }),
                                }),
                            }),
                            (0, r.jsx)(sN, {
                                heroId: t.id,
                                className: o()(sO.sr, { [sO.e$]: x || f }),
                                onOpen: () => v(!0),
                                onClose: () => v(!1),
                            }),
                        ],
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        className: sO.C7,
                        children: ea.intl.string(ea.t.tXrSEX),
                    }),
                    (0, r.jsx)($.animated.div, {
                        className: sO.Ue,
                        style: { maskImage: S },
                        children: (0, r.jsx)(te.Ch, {
                            ref: j,
                            className: o()(sO.ig, tP.d1),
                            onScroll: _,
                            fade: !x,
                            children: (0, r.jsx)(C.B, {
                                gap: 16,
                                fullWidth: !1,
                                padding: { top: 4, left: 24, right: 24, bottom: 16 },
                                children: s.quests.map((e, t) =>
                                    (0, r.jsx)(
                                        sb,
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
var sR = s(409626),
    sH = s(646917),
    sL = s(270045),
    sM = s(614972),
    sQ = s(742070),
    sy = s(443541),
    sU = s(743368),
    sF = s(452411),
    sD = s(79545);
function sk(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, contentPosition: l } = e,
        i = (0, sD.Pd)(t),
        a = (0, E.bG)([eL.A], () => i === sD.UA.UNENROLLED && null != eL.A.questEnrollmentBlockedUntil, [i]),
        o = !(0, t4.no)(t) || ![sD.UA.ENROLLED, sD.UA.UNENROLLED, sD.UA.INCOMPLETE].includes(i),
        c = i === sD.UA.EXPIRED || i === sD.UA.EXPIRED_CLAIMED || (i === sD.UA.CLAIMED && (0, t4.GL)(t)),
        u = (0, eT.do)({ quest: t, content: s, ctaContent: et.Cy.OPEN_GAME_LINK, sourceQuestContent: n });
    return (0, r.jsxs)(g.e, {
        direction: "horizontal",
        fullWidth: !0,
        wrap: !1,
        size: "md",
        children: [
            o &&
                (c
                    ? (0, r.jsx)(f.$, { variant: "secondary", text: t.config.ctaConfig.buttonLabel, onClick: u })
                    : (0, r.jsx)(sm.m, {
                          text: ea.intl.string(ea.t.LLLLPD),
                          position: "top",
                          align: "center",
                          ariaHidden: !0,
                          children: (0, r.jsx)(ts.K, {
                              variant: "secondary",
                              icon: sU.LinkExternalMediumIcon,
                              "aria-label": ea.intl.string(ea.t.LLLLPD),
                              onClick: u,
                          }),
                      })),
            !c &&
                !a &&
                (0, r.jsx)(sF.A, {
                    quest: t,
                    surface: sD.V3.QUEST_HOME_SERIES_SHELF_TILE,
                    analyticsCtxQuestContent: s,
                    analyticsCtxSourceQuestContent: n,
                    analyticsCtxQuestContentPosition: l,
                }),
            a &&
                (0, r.jsx)(f.$, {
                    variant: "primary",
                    text: ea.intl.string(ea.t.vY9GgG),
                    onClick: () => (0, so.m6)(t, s, n),
                }),
        ],
    });
}
var sP = s(875228);
let sq = { width: 300, height: 130 };
function sw(e) {
    let [t, s] = i.useState(0),
        n = i.useCallback((e) => {
            s(e.target.clientHeight);
        }, []);
    return ((0, tt.g)(e, n, [], { fireOnMount: !0 }), t);
}
function sB(e) {
    let { quest: t, contentPosition: s, isHovering: n, hoverProps: l, visibilityRef: a } = e,
        c = t.userStatus?.completedAt != null,
        u = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        d = i.useMemo(() => (0, tH.mq)(t.config, u), [t.config, u]),
        { completedRatio: m, completedRatioDisplay: h } = (0, eT.O9)(t),
        x = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.HERO_IMAGE), [t]),
        g = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.HERO_VIDEO), [t]),
        f = i.useRef(null),
        v = (0, sg.A9)(
            t,
            ee.uF.QUEST_HOME_HERO_SHELF,
            tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sR.GameProfileSources.QuestHome,
            f,
        ),
        j = (0, sH.z)(),
        _ = (0, eT.SD)(t, j),
        [S, N] = i.useState(!1),
        [p, O] = i.useState(!1),
        T = i.useCallback(() => O(!0), []),
        A = i.useCallback(() => O(!1), []),
        b = (0, sM.c)({ onMenuOpen: T, onMenuClose: A }),
        I = n || S || p,
        [R, H] = i.useState(!1),
        L = i.useRef(null),
        M = sw(L),
        Q = I ? 0.6 : 1,
        y = M > 0 ? Math.max(0.3, Math.min(Q, M / 120)) : Q,
        U = i.useRef(null),
        F = sw(U);
    return (0, r.jsxs)("div", {
        ref: (e) => {
            a.current = e;
        },
        className: o()(sP.Nr, { [sP.uH]: I }),
        ...l,
        children: [
            (0, r.jsx)("div", {
                className: sP.vK,
                "aria-hidden": !0,
                children: (0, r.jsx)(eF.N, {
                    imageAsset: { asset: x, assetId: "QuestSeriesShelfCard", alt: "", className: sP._e },
                    videoAsset:
                        null != g
                            ? { asset: g, assetId: "QuestSeriesShelfCard_heroAnimated", className: sP.AI }
                            : void 0,
                    showVideo: I,
                    imageSize: sq,
                }),
            }),
            (0, r.jsx)("div", { className: sP.Am, "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: sP.qS, children: (0, r.jsx)(sQ.Q, { quest: t }) }),
            (0, r.jsx)("div", {
                className: o()(sP.MK, { [sP.q_]: I }),
                children: (0, r.jsx)(sL.C, {
                    quest: t,
                    questContent: ee.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES,
                    sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                    questContentPosition: s,
                    onOpen: () => N(!0),
                    onClose: () => N(!1),
                    hideLearnMore: !0,
                    shouldShowDisclosure: !0,
                    showShareLink: !0,
                    children: (e) =>
                        (0, r.jsx)(ts.K, {
                            ...e,
                            icon: s_.MoreHorizontalIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            "aria-label": ea.intl.string(ea.t.DEoVWZ),
                        }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: sP.rf,
                children: [
                    (0, r.jsx)("div", {
                        ref: L,
                        className: sP.Q8,
                        children: (0, r.jsx)("div", {
                            className: sP.f2,
                            style: { transform: `scale(${y})` },
                            onMouseEnter: () => H(!0),
                            onMouseLeave: () => H(!1),
                            children: (0, r.jsx)(tM.A, {
                                percentComplete: m,
                                size: 120,
                                overlayText: R ? h : void 0,
                                overlayTextVariant: "heading-xxl/medium",
                                children: (0, r.jsxs)("div", {
                                    className: sP.CZ,
                                    children: [
                                        (0, r.jsx)(tQ.A, {
                                            quest: t,
                                            location: tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                            questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            autoplay: I,
                                            fullWidth: !0,
                                        }),
                                        c &&
                                            (0, r.jsx)("div", {
                                                className: sP.in,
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
                        className: o()(sP.gO, sP.t$),
                        "aria-hidden": I,
                        children: t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)(C.B, {
                        className: sP.oV,
                        direction: "horizontal",
                        gap: 4,
                        align: "center",
                        fullWidth: !1,
                        children: [
                            (0, tH.ks)(t.config) &&
                                (0, r.jsx)(sh.OrbsIcon, { size: "xs", color: e4.A.colors.TEXT_STRONG.css }),
                            (0, r.jsx)(J.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                className: sP.gO,
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        ref: f,
                        className: sP._c,
                        style: { "--custom-series-tile-reveal-height": `${F + 8}px` },
                        children: (0, r.jsxs)("div", {
                            ref: U,
                            className: sP.rL,
                            children: [
                                (0, r.jsx)(J.E, {
                                    variant: "body-xs/medium",
                                    color: "text-muted",
                                    className: sP.h_,
                                    children: v,
                                }),
                                (0, r.jsxs)(C.B, {
                                    className: sP.J5,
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
                                        _ &&
                                            (0, r.jsxs)(r.Fragment, {
                                                children: [
                                                    (0, r.jsx)(tp.A, {
                                                        width: 3,
                                                        height: 3,
                                                        color: e4.A.colors.TEXT_MUTED.css,
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: sP.HL,
                                                        children: (0, r.jsx)(sy.f, {
                                                            questId: t.id,
                                                            orbMultiplierEligibility: j,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    className: sP.R$,
                                    children: (0, r.jsx)(sM.q.Provider, {
                                        value: b,
                                        children: (0, r.jsx)(sk, {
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
function sW(e) {
    let { heroId: t, quest: s, contentPosition: n } = e,
        { isHovering: l, hoverProps: i } = tW({ heroId: t, questId: s.id, contentPosition: n, onQuestCtaClick: tk.tE });
    return (0, r.jsx)(eD.R, {
        questOrQuests: s,
        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
        questContentPosition: n,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
        children: (e) =>
            (0, r.jsx)(sB, { quest: s, contentPosition: n, isHovering: l, hoverProps: i, visibilityRef: e }),
    });
}
var sV = s(288613),
    sG = s(51551);
let sK = 4 * tA.A.Millis.SECOND,
    sz = "checklist";
function s$(e) {
    let { endsAt: t } = e,
        s = i.useMemo(() => new Date(t), [t]),
        { days: n, hours: l } = (0, tN.A)(s, tA.A.Millis.MINUTE),
        a =
            n > 0
                ? ea.intl.formatToPlainString(ea.t["TuX+HW"], { days: n })
                : ea.intl.formatToPlainString(ea.t.jvorWm, { hours: Math.max(l, 1) });
    return (0, r.jsx)(tf.E, { type: { text: a }, icon: tv.ClockIcon, variant: "expressive" });
}
function sY(e) {
    let { series: t, onClick: s } = e,
        { rewardQuest: n } = t,
        l = (0, sl.l)(n.config, tD.rE.QUEST_HOME_HERO_SHELF_DESKTOP),
        a = i.useMemo(() => {
            let e = (0, eQ.tW)(n, eQ.fY.REWARD, void 0, void 0, l);
            return e.isAnimated ? (0, eQ.WV)(e.url) : e.url;
        }, [n, l]);
    return (0, r.jsx)(eb.D, {
        className: sG.b2,
        "aria-label": ea.intl.string(ea.t.mNK32X),
        onClick: s,
        children: (0, r.jsx)("div", {
            className: sG.Z$,
            children: (0, r.jsx)(sn.A, {
                current: t.completedCount,
                target: t.totalCount,
                strokeWidth: 9,
                segmentGap: 8,
                children: (0, r.jsx)("div", {
                    className: sG.Q$,
                    children:
                        null != a &&
                        (0, r.jsx)(eA._M, {
                            id: "QuestHomeSeriesShelf_headerReward",
                            children: (e) => (0, r.jsx)("img", { ref: e, src: a, alt: "", className: sG.rl }),
                        }),
                }),
            }),
        }),
    });
}
function sX(e) {
    let { hero: t, series: s, onTaskClick: n } = e,
        l = (0, tI.wW)(),
        a = (0, eT.Hv)(),
        o = i.useCallback(
            (e, t) => {
                ((0, eR.r)({
                    type: eH.F.CLICK_INTERNAL,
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
            let e = si(s) === sr.CLAIMED,
                n = a && !e;
            if (
                ((0, eR.r)({
                    type: eH.F.CLICK_INTERNAL,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    adCreativeId: t.id,
                    questContentCTA: e ? et.Cy.SHOW_REWARD : n ? et.Cy.QUEST_ACCESS_SUSPENDED : et.Cy.CLAIM_REWARD,
                    surfaceId: ee.uF.QUEST_HOME_HERO_SHELF,
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: 0,
                    impressionId: l(),
                }),
                n)
            )
                return void (0, so.FS)();
            let r = tO.default.getCurrentUser(),
                i = (0, tH.ks)(s.rewardQuest.config) ? r?.verified === !0 : r?.hasVerifiedEmailOrPhone() === !0;
            if (!e && !i) return void (0, sa.E)();
            let o = ss.A.getQuestHomeHero();
            (0, so.Ky)({ hero: o?.id === t.id ? o : t });
        }, [t, s, l, a]);
    return (0, r.jsx)(sI, { hero: t, series: s, onTaskClick: o, onClaimClick: c });
}
function sJ(e) {
    let { isHighlighted: t, isDimmed: s, highlightAnimationProgress: n, highlightCount: l, ref: a, children: c } = e,
        u = i.useMemo(() => t8(t, s, n), [t, s, n]);
    return (0, r.jsxs)($.animated.div, {
        ref: a,
        className: o()(sG.Nr, { [sV.XB]: t, [sG.Gh]: t }),
        style: u,
        [to]: !0,
        children: [
            t &&
                (0, r.jsx)("div", {
                    className: sV.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: sV.E4 }, l),
                }),
            c,
        ],
    });
}
function sZ(e) {
    let { hero: t, series: s, isBannerLoading: n } = e,
        l = (0, tJ.C)(),
        a = (0, st.Ay)(),
        c = a === eW.NJ8.DARK || a === eW.NJ8.ASH,
        u = (0, ti.Qm)(l),
        d = i.useRef(null),
        E = i.useRef(new Map()),
        [h, x] = i.useState(null),
        [g, f] = i.useState(0),
        [{ highlightAnimationProgress: v }, j] = (0, e7.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: sK },
        })),
        [_] = i.useState(() => new t9.Ep());
    i.useEffect(() => () => _.stop(), [_]);
    let N = i.useCallback(
            (e) => {
                let t = E.current.get(e);
                null != t &&
                    (d.current?.scrollCardIntoView(t),
                    x(e),
                    f((e) => e + 1),
                    S.Ay.useReducedMotion ||
                        j({
                            from: { highlightAnimationProgress: 0 },
                            to: { highlightAnimationProgress: 1 },
                            reset: !0,
                        }),
                    _.start(sK, () => x(null)));
            },
            [j, _],
        ),
        p = i.useCallback(() => N(sz), [N]),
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
        A = T.cosponsorMetadata?.name ?? T.messages.gamePublisher;
    return n
        ? (0, r.jsx)(t7, { numShelfCards: s.quests.length + 1, hasWideLeadingTile: !0, leadingTileClassName: sG.Ye })
        : (0, r.jsxs)("div", {
              className: o()(sG.kL, { [sG.iY]: (0, se.q)(a), [sG.gi]: c }),
              children: [
                  (0, r.jsxs)("div", {
                      className: sG.wx,
                      children: [
                          (0, r.jsx)(sY, { series: s, onClick: p }),
                          (0, r.jsxs)("div", {
                              className: sG.qd,
                              children: [
                                  (0, r.jsx)(J.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: A,
                                  }),
                                  null != O &&
                                      (0, r.jsx)(J.E, {
                                          variant: "display-xs",
                                          color: "text-strong",
                                          lineClamp: 1,
                                          className: sG.XD,
                                          children: O,
                                      }),
                              ],
                          }),
                          (0, r.jsx)("div", { className: sG.b4, children: (0, r.jsx)(s$, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, r.jsx)(th, {
                      controlRef: d,
                      overflowAmount: 25,
                      maskWidth: u,
                      maskMarginMultiplier: 0.75,
                      arrowVariant: "secondary",
                      edgeFade: !0,
                      children: (0, r.jsxs)(C.B, {
                          className: t5.I2,
                          direction: "horizontal",
                          fullWidth: !1,
                          gap: 20,
                          padding: { left: 16, right: 16 },
                          children: [
                              (0, r.jsx)(eD.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e) =>
                                      (0, r.jsx)(sJ, {
                                          isHighlighted: h === sz,
                                          isDimmed: null != h && h !== sz,
                                          highlightAnimationProgress: v,
                                          highlightCount: g,
                                          ref: (t) => {
                                              ((e.current = t),
                                                  null != t ? E.current.set(sz, t) : E.current.delete(sz));
                                          },
                                          children: (0, r.jsx)(sX, { hero: t, series: s, onTaskClick: N }),
                                      }),
                              }),
                              s.quests.map((e, s) =>
                                  (0, r.jsx)(
                                      eD.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: m.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: s + 1,
                                          sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          children: (n) =>
                                              (0, r.jsx)(sJ, {
                                                  isHighlighted: h === e.id,
                                                  isDimmed: null != h && h !== e.id,
                                                  highlightAnimationProgress: v,
                                                  highlightCount: g,
                                                  ref: (t) => {
                                                      ((n.current = t),
                                                          null != t ? E.current.set(e.id, t) : E.current.delete(e.id));
                                                  },
                                                  children: (0, r.jsx)(sW, {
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
var s0 = s(74498);
function s1(e) {
    let { showHexagonCampaignOverlay: t = !1 } = e;
    return (0, r.jsx)("div", {
        className: o()(s0.Np, { [s0.Zv]: t }),
        children: t && (0, r.jsx)("div", { className: s0.hl }),
    });
}
function s2(e) {
    let { heroImage: t, heroVideo: s } = e,
        n = i.useRef(null);
    (0, ek.A)(n);
    let l = i.useMemo(() => (null != s ? (0, eQ.WV)(s) : null) ?? t, [s, t]);
    return (0, r.jsx)(eA._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, r.jsx)(eF.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: n,
                imageAsset: {
                    alt: "",
                    className: s0.LY,
                    asset: { url: l, mimetype: (0, eQ.vm)(l), isAnimated: !1 },
                    assetId: l,
                },
                videoAsset: {
                    alt: "",
                    className: s0.LY,
                    asset: { url: s, mimetype: (0, eQ.vm)(s), isAnimated: !0 },
                    assetId: s,
                },
            }),
    });
}
function s4(e) {
    let { heroImage: t, heroVideo: s, showHexagonCampaignOverlay: n } = e;
    return null == s
        ? (0, r.jsxs)("div", {
              className: s0.Tv,
              children: [
                  (0, r.jsx)(s1, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", {
                      className: s0.LO,
                      children: (0, r.jsx)(eA._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, r.jsx)("img", { ref: e, className: s0.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s0.LO, s0.jx, s0.hw),
                      children: (0, r.jsx)("img", { className: s0.LY, src: t, alt: "" }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s0.LO, s0.jx, s0.Co),
                      children: (0, r.jsx)("img", { className: s0.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: s0.Tv,
              children: [
                  (0, r.jsx)(s1, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", { className: s0.LO, children: (0, r.jsx)(s2, { heroImage: t, heroVideo: s }) }),
              ],
          });
}
function s8(e) {
    let { hero: t, hasFetchedQuests: s, hasNoAccessibleQuests: n } = e,
        l = (0, ey.WS)(),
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
function s6(e) {
    let { hero: t, onQuestCtaClick: s, isBannerLoading: n } = e,
        l = (0, E.bG)([eL.A], () => eL.A.quests),
        a = (0, E.bG)([eL.A], () => eL.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, eT.t9)(t),
        d = (0, eT.L0)(t),
        { dismissQuestHomeHeroContent: h } = (0, ez.I)();
    i.useEffect(() => {
        h();
    }, [h]);
    let x = i.useMemo(() => t.questIds?.filter((e) => l.has(e)) ?? [], [l, t.questIds]),
        v = x[0],
        { enabled: j } = eM.Ay.useConfig({ location: tD.rE.QUEST_HOME_HERO });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eD.Z, {
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                questContent: ee.uF.QUEST_HOME_HERO,
                sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                children: (e, l) =>
                    (0, r.jsxs)("div", {
                        className: s0.vN,
                        children: [
                            (0, r.jsx)(s8, { hero: t, hasFetchedQuests: a, hasNoAccessibleQuests: 0 === x.length }),
                            (0, r.jsx)(eK, {
                                ref: (t) => {
                                    e.current = n ? null : t;
                                },
                                adContentId: t.id,
                                className: o()({ [s0.lX]: n, [s0.UI]: null != d }),
                                topContent: (0, r.jsxs)(C.B, {
                                    direction: "horizontal",
                                    justify: "space-between",
                                    align: "start",
                                    children: [
                                        null != t.sponsorImage &&
                                            (0, r.jsx)(eA._M, {
                                                id: "QuestHomeHeroBackground_sponsorImage",
                                                children: (e) =>
                                                    (0, r.jsx)("img", {
                                                        ref: e,
                                                        src: t.sponsorImage,
                                                        alt: "",
                                                        className: s0.wm,
                                                    }),
                                            }),
                                        (0, r.jsx)(J.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: s0.yu,
                                            children: ea.intl.string(ea.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    j &&
                                    (0, r.jsx)(eb.D, {
                                        tag: "div",
                                        className: s0.fj,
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
                                buttons: (0, r.jsxs)(g.e, {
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
                                                            type: eH.F.CLICK_INTERNAL,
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
                                background: (0, r.jsx)(s4, {
                                    heroImage: t.heroImage,
                                    heroVideo: t.heroVideo,
                                    showHexagonCampaignOverlay: (0, w.Tn)(t),
                                }),
                            }),
                        ],
                    }),
            }),
            null != d
                ? (0, r.jsx)(sZ, { hero: t, series: d, isBannerLoading: n })
                : u && (0, r.jsx)(t3, { hero: t, isBannerLoading: n, shelfQuests: c, onQuestCtaClick: s }),
        ],
    });
}
function s5() {
    return (0, r.jsx)("div", { className: o()(eV.iE, eV.FG, eV.B3), children: (0, r.jsx)(eI.y, {}) });
}
var s3 = s(73153);
s(667532);
var s7 = s(890497),
    s9 = s(663417),
    ne = s(624479),
    nt = s(416052),
    ns = s(417098);
function nn(e) {
    let { error: t } = e,
        s = t.getAnyErrorMessage();
    return (0, r.jsx)(ns.$T, {
        color: ns.Hv.DANGER,
        children: (0, r.jsx)("div", { children: null != s ? s : ea.intl.string(ea.t.ZErSg5) }),
    });
}
var nl = s(602853),
    nr = s(817281),
    ni = s(688810),
    na = s(270746),
    no = s(413599),
    nc = s(912875);
let nu = function () {
    let { analyticsLocations: e } = (0, ni.Ay)(),
        t = (0, E.bG)([no.A], () => no.A.theme),
        s = i.useRef(null);
    i.useEffect(() => {
        null == s.current && (s.current = t);
    }, [t]);
    let n = (0, nl.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.LIGHT),
        l = (0, nl.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.DARK),
        a = (0, nl.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.ONYX),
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
                ((0, na.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, nr.u_)({ theme: t }));
            },
            [e],
        ),
        u = i.useCallback(() => {
            null != s.current && c(s.current);
        }, [c]);
    return (0, r.jsx)("div", {
        className: nc.N,
        children: (0, r.jsxs)("div", {
            className: nc.t7,
            children: [
                o.map((e) =>
                    (0, r.jsxs)(
                        eb.D,
                        {
                            tag: "div",
                            className: nc.Du,
                            onClick: () => c(e.theme),
                            "aria-label": ea.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, r.jsx)("div", {
                                    className: `${nc.WT} ${t === e.theme ? nc.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, r.jsx)("span", { className: nc.i, children: ea.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, r.jsx)(ts.K, {
                    onClick: u,
                    "aria-label": ea.intl.string(ea.t.yBZMsQ),
                    icon: s9.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var nd = s(219354);
let nm = function (e) {
    let { questId: t, setQuestId: s, quest: n, refreshQuest: l } = e,
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = i.useRef(null),
        m = (0, eT.pT)(),
        h = (0, E.bG)([eL.A], () => (null != t ? eL.A.getFetchQuestPreviewError(t) : null), [t]),
        x = (0, E.bG)([eL.A], () => null != t && eL.A.isFetchingQuestPreview(t), [t]),
        v = i.useMemo(() => {
            let e = m.map((e) => ({
                id: e.id,
                label: `${e.config?.messages?.questName ?? e.id} (${e.id})`,
                value: e.id,
            }));
            return (null == t || e.some((e) => e.value === t) || e.unshift({ id: t, label: t, value: t }), e);
        }, [m, t]),
        C = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, sS.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        j = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, sS.UZ)(t);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        _ = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    let e = Math.random();
                    await (0, sS.Yb)(t, e);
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
        className: nd.Fr,
        children: [
            (0, r.jsx)("div", {
                children: (0, r.jsx)("div", {
                    className: nd.Br,
                    children: (0, r.jsxs)("div", {
                        className: nd.bo,
                        children: [
                            (0, r.jsx)(nu, {}),
                            (0, r.jsxs)("div", {
                                className: nd.b8,
                                children: [
                                    (0, r.jsx)(
                                        s7.Z,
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
                                        icon: s9.RefreshIcon,
                                        loading: x,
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
                    className: nd.in,
                    children: (0, r.jsxs)(g.e, {
                        className: nd.xv,
                        children: [
                            (0, r.jsx)(f.$, {
                                onClick: C,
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
                                onClick: _,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ea.intl.string(ea.t.cKSLr4),
                            }),
                            (0, r.jsx)(sv.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        className: nd.PP,
                                        children: (0, r.jsx)("div", {
                                            className: nd.sH,
                                            children: (0, r.jsx)(nt.A, {
                                                value: tk.Sb.QUEST_PREVIEW_TOOL_2(t),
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
                                        icon: ne.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != h ? (0, r.jsx)(nn, { error: h }) : null,
            x ? (0, r.jsx)(eI.y, {}) : null,
        ],
    });
};
var nE = s(95362),
    nh = s(761508),
    nx = s(425069);
function ng() {
    return (0, r.jsx)("div", { className: nx.y });
}
var nf = s(834615),
    nv = s(34665);
let nC = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nv.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nv.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.L2mlUb),
                }),
                (0, r.jsx)(eD.R, {
                    questOrQuests: t,
                    questContent: ee.uF.ACTIVITY_PANEL,
                    sourceQuestContent: ee.uF.ACTIVITY_PANEL,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            ref: (t) => {
                                e.current = t;
                            },
                            children: (0, r.jsx)(nf.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var nj = s(66246),
    n_ = s(717695),
    nS = s(466209),
    nN = s(83978);
let np = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nS.wp,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nS.Oo,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.rjVPdM),
                }),
                (0, r.jsx)("div", {
                    className: nS.RE,
                    children: (0, r.jsx)("div", {
                        className: nS.Z,
                        children: (0, r.jsx)("div", {
                            className: nN.C3,
                            children: (0, r.jsx)(n_.A, {
                                children: (0, r.jsx)(eA.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: m.p.QUEST,
                                    children: (0, r.jsx)(nj.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nO = s(10394);
function nT(e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nv.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nv.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.gWinpQ),
                }),
                (0, r.jsx)("div", {
                    className: nv.YT,
                    children: (0, r.jsx)(nO.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var nA = s(632623),
    nb = s(622409);
let nI = function (e) {
    let { questId: t } = e;
    return (0, r.jsx)("div", {
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nv.B0,
            children: [
                (0, r.jsx)(eq.D, { variant: "heading-sm/semibold", children: ea.intl.string(ea.t.IcljUu) }),
                (0, r.jsx)("div", {
                    className: nb.wu,
                    children: (0, r.jsx)("span", { className: nb.cy, children: ea.intl.string(ea.t.q97mEu) }),
                }),
                (0, r.jsx)("div", {
                    className: nb.oU,
                    children: (0, r.jsx)("div", {
                        className: nb.zx,
                        children: (0, r.jsx)("div", {
                            className: nb.Lj,
                            children: (0, r.jsx)("div", {
                                className: nb.n0,
                                children: (0, r.jsx)(nA.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nR = s(793217),
    nH = s(484810);
function nL(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: nH.y, children: t });
}
var nM = s(612324),
    nQ = s(173936),
    ny = s(914410),
    nU = s(426110),
    nF = s(964051);
function nD(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, isHovering: l, contentPosition: i, rowIndex: a } = e,
        c = (0, sD.Pd)(t),
        { ctaOnHover: u } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        d = (0, E.bG)([eL.A], () => c === sD.UA.UNENROLLED && null != eL.A.questEnrollmentBlockedUntil, [c]),
        m = !(0, t4.no)(t) || ![sD.UA.ENROLLED, sD.UA.UNENROLLED, sD.UA.INCOMPLETE].includes(c),
        h = c === sD.UA.EXPIRED || c === sD.UA.EXPIRED_CLAIMED || (c === sD.UA.CLAIMED && (0, t4.GL)(t)),
        x = (0, eT.do)({ quest: t, content: s, ctaContent: et.Cy.OPEN_GAME_LINK, sourceQuestContent: n });
    return (0, r.jsxs)("div", {
        className: o()(nF.lO, { [nF.Fq]: l || !u }),
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, r.jsx)("div", { className: nF.Cj }),
            (0, r.jsx)(eP.N, {
                theme: eW.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, r.jsx)("div", {
                        className: o()(e, nF.tn),
                        children: (0, r.jsxs)(g.e, {
                            direction: "horizontal",
                            fullWidth: !0,
                            wrap: !1,
                            size: "md",
                            children: [
                                m &&
                                    (h
                                        ? (0, r.jsx)(f.$, {
                                              variant: "secondary",
                                              text: t.config.ctaConfig.buttonLabel,
                                              onClick: x,
                                          })
                                        : (0, r.jsx)(sm.m, {
                                              text: ea.intl.string(ea.t.LLLLPD),
                                              position: "top",
                                              align: "center",
                                              ariaHidden: !0,
                                              children: (0, r.jsx)(ts.K, {
                                                  variant: "secondary",
                                                  icon: sU.LinkExternalMediumIcon,
                                                  "aria-label": ea.intl.string(ea.t.LLLLPD),
                                                  onClick: x,
                                              }),
                                          })),
                                !h &&
                                    !d &&
                                    (0, r.jsx)(sF.A, {
                                        quest: t,
                                        surface: sD.V3.QUEST_HOME_TILE_V2_FOOTER,
                                        analyticsCtxQuestContent: s,
                                        analyticsCtxSourceQuestContent: n,
                                        analyticsCtxQuestContentPosition: i,
                                        analyticsCtxQuestContentRowIndex: a,
                                    }),
                                d &&
                                    (0, r.jsx)(f.$, {
                                        variant: "overlay-primary",
                                        text: ea.intl.string(ea.t.vY9GgG),
                                        onClick: () => (0, so.m6)(t, s, n),
                                    }),
                            ],
                        }),
                    }),
            }),
        ],
    });
}
var nk = s(106799),
    nP = s(476334);
function nq(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, isHovering: l } = e,
        a = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = (0, tH.mq)(t.config, a),
        u = (0, tH.ks)(t.config),
        d = (0, tH.wo)(t.config, a),
        { completedRatio: m } = (0, eT.O9)(t),
        h = (0, sD.Pd)(t),
        x = (0, eT.Hv)(),
        g = h === sD.UA.CLAIMED || h === sD.UA.EXPIRED_CLAIMED,
        f = g || h === sD.UA.COMPLETED || h === sD.UA.EXPIRED_CLAIMABLE,
        v = (0, D.ix)({ quest: t, questContent: s, sourceQuestContent: n }),
        C = i.useCallback(
            (e) => {
                if ((e.stopPropagation(), x && !g)) {
                    ((0, eB.Y5)({
                        questId: t.id,
                        questContent: s,
                        questContentCTA: et.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: n,
                    }),
                        (0, so.FS)());
                    return;
                }
                v();
            },
            [v, x, g, t.id, s, n],
        ),
        j = (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(tQ.A, {
                    quest: t,
                    location: tD.rE.QUEST_HOME_DESKTOP,
                    questContent: s,
                    autoplay: l,
                    lazyLoad: !0,
                    className: nP.al,
                    fullWidth: !0,
                    sourceQuestContent: n,
                }),
                g &&
                    (0, r.jsx)("div", {
                        className: nP.EY,
                        children: (0, r.jsx)(sx.CheckmarkLargeBoldIcon, {
                            className: nP.AM,
                            size: "sm",
                            color: "currentColor",
                        }),
                    }),
                h === sD.UA.EXPIRED &&
                    (0, r.jsx)("div", {
                        className: nP.EY,
                        children: (0, r.jsx)(sE.LockIcon, { size: "sm", className: nP.Sz, color: "currentColor" }),
                    }),
            ],
        }),
        _ = (0, r.jsx)("div", { className: h === sD.UA.UNENROLLED ? nP.fm : nP.n5, children: j }),
        S = (0, r.jsx)(tM.A, { size: 66, percentComplete: m, useAltStyle: !0, children: _ }),
        N = f
            ? (0, r.jsx)(eb.D, {
                  className: nP.q9,
                  onClick: C,
                  "aria-label": g
                      ? (0, tH.r7)(t.config)
                          ? ea.intl.string(ea.t.bAGFz3)
                          : ea.intl.string(ea.t.vTgCWx)
                      : ea.intl.string(ea.t.cfY4PE),
                  children: S,
              })
            : S;
    return (0, r.jsxs)("div", {
        className: o()(nP.CZ, { [nP.Pv]: l }),
        children: [
            (0, r.jsx)(eP.N, {
                theme: eW.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, r.jsx)("div", {
                        className: o()(e, nP.tE, { [nP.cB]: l }),
                        children: h === sD.UA.UNENROLLED ? _ : N,
                    }),
            }),
            (0, r.jsxs)("div", {
                className: o()(nP.FS, { [nP.IR]: l }),
                children: [
                    (0, r.jsx)(J.E, {
                        variant: "body-sm/medium",
                        className: nP.$K,
                        children: t.config.cosponsorMetadata?.name ?? t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)("div", {
                        className: o()(nP.oV, { [nP.FJ]: l }),
                        children: [
                            u && (0, r.jsx)(nk.A, { className: nP.Kq, customSize: 14 }),
                            (0, r.jsx)(
                                J.E,
                                {
                                    variant: "body-md/medium",
                                    className: nP.zN,
                                    color: "text-overlay-light",
                                    lineClamp: 1,
                                    tag: "span",
                                    children: u ? d : c,
                                },
                                `${t.id}_reward`,
                            ),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var nw = s(604970);
function nB(e) {
    let { quest: t, questContent: s, isHovering: n, sourceQuestContent: l, contentPosition: a, rowIndex: c } = e,
        u = i.useRef(null),
        d = (0, sg.A9)(t, l, tD.rE.QUEST_HOME_DESKTOP, sR.GameProfileSources.QuestHome, u),
        m = (0, sH.z)(),
        E = (0, eT.SD)(t, m);
    return (0, r.jsxs)("div", {
        ref: u,
        className: nw.qr,
        children: [
            (0, r.jsx)(nq, { quest: t, questContent: s, sourceQuestContent: l, isHovering: n }),
            (0, r.jsxs)("div", {
                className: nw.yM,
                children: [
                    (0, r.jsxs)("div", {
                        className: nw.Wi,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: o()(nw.Wj, nw.h_, { [nw.C4]: n }),
                                children: d,
                            }),
                            (0, r.jsx)(J.E, {
                                "aria-hidden": !0,
                                variant: "body-sm/normal",
                                lineClamp: 1,
                                className: o()(nw.Wj, nw.XV, { [nw.Hz]: n }),
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: nw.Gv,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: nw.I4,
                                children: ea.intl.string(ea.t.o6FLcF),
                            }),
                            E &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(J.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: "\u2022",
                                        }),
                                        (0, r.jsx)(sy.f, { questId: t.id, orbMultiplierEligibility: m }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)(nD, {
                quest: t,
                questContent: s,
                sourceQuestContent: l,
                isHovering: n,
                contentPosition: a,
                rowIndex: c,
            }),
        ],
    });
}
var nW = s(434295);
let nV = { [eQ.i2.TIER_2]: nW.qt, [eQ.i2.TIER_3]: nW.jR, [eQ.i2.TIER_4]: nW.cd };
function nG(e) {
    let {
            quest: t,
            questContent: s,
            sourceQuestContent: n,
            isHovering: l,
            isShareable: i,
            onCopyShareLink: a,
            onMenuOpen: c,
            onMenuClose: u,
            contentPosition: d,
            rowIndex: m,
        } = e,
        { completedRatio: h, completedRatioDisplay: x } = (0, eT.O9)(t, !0),
        g = (0, eQ.tW)(t, eQ.fY.LOGO_TYPE, eW.NJ8.DARK).url,
        f = (0, E.bG)([no.A], () => no.A.theme) === eW.NJ8.LIGHT,
        v = (0, nU.Qn)(t.config),
        C = null != v ? nV[v] : void 0;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            f
                ? (0, r.jsx)(eP.N, {
                      theme: eW.NJ8.DARK,
                      disableAdaptiveTheme: !0,
                      children: (e) => (0, r.jsx)("div", { className: o()(e, nW.f5, C), "aria-hidden": !0 }),
                  })
                : (0, r.jsx)("div", { className: o()(nW.f5, C), "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: o()(nW.ZF, C, { [nW.SP]: l }), "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: nW.ZH, children: (0, r.jsx)(sQ.Q, { quest: t, isHovering: l }) }),
            (0, r.jsxs)("div", {
                className: o()(nW.o1, { [nW.SP]: l }),
                children: [
                    i &&
                        (0, r.jsx)(eb.D, {
                            tag: "div",
                            className: nW.hP,
                            onClick: a,
                            "aria-label": ea.intl.string(ea.t.WqhZss),
                            children: (0, r.jsx)(nQ.LinkIcon, { size: "sm", color: "currentColor" }),
                        }),
                    (0, r.jsx)(sL.C, {
                        questContent: s,
                        quest: t,
                        hideLearnMore: !0,
                        shouldShowDisclosure: !0,
                        showShareLink: !0,
                        sourceQuestContent: n,
                        onOpen: c,
                        onClose: u,
                        children: (e) =>
                            (0, r.jsx)(eb.D, {
                                ...e,
                                tag: "div",
                                className: nW.hP,
                                "aria-label": ea.intl.string(ea.t.DEoVWZ),
                                children: (0, r.jsx)(s_.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
                            }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: o()(nW.KJ, { [nW.R]: l }),
                children: [
                    (0, r.jsx)("div", {
                        className: nW.Ez,
                        children: (0, r.jsx)("img", { className: nW.dK, src: g, alt: t.config.messages.gameTitle }),
                    }),
                    (0, r.jsxs)("div", {
                        className: nW.Cd,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/semibold",
                                color: "text-overlay-light",
                                className: nW.ZV,
                                children: x,
                            }),
                            (0, r.jsx)("div", {
                                className: nW.oU,
                                children: (0, r.jsx)(ny.Ay, {
                                    variant: ny.qP.UNSET,
                                    override: { default: { gradientStart: "#189E4E", gradientEnd: "#44FC7E" } },
                                    weight: ny.fh.LIGHT,
                                    progress: Math.round(100 * h),
                                    glowing: !0,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)("div", {
                className: o()(nW.SJ, { [nW.SP]: l }),
                children: (0, r.jsx)(nB, {
                    quest: t,
                    questContent: s,
                    isHovering: l,
                    sourceQuestContent: n,
                    contentPosition: d,
                    rowIndex: m,
                }),
            }),
        ],
    });
}
var nK = s(720875),
    nz = s(688755),
    n$ = s(831368),
    nY = s(704289);
function nX(e) {
    let {
            sectionIdentifier: t,
            quest: s,
            questContent: n,
            isInFeaturedSection: l,
            isActive: a,
            className: c,
            contentPosition: u,
            rowIndex: d,
            eagerLoadAssets: m,
            impressionRef: h,
            onMenuOpenChange: x,
            sourceQuestContent: g,
        } = e,
        f = i.useMemo(() => (0, eQ.tW)(s, eQ.fY.QUEST_BAR_HERO_IMAGE), [s]),
        v = i.useMemo(() => (0, eQ.tW)(s, eQ.fY.QUEST_BAR_HERO_VIDEO), [s]),
        {
            isActive: C,
            shouldRender: j,
            hoverHandlers: _,
            handleMenuOpen: S,
            handleMenuClose: N,
        } = (function () {
            let { fadeDurationMs: e = 400, onMenuOpenChange: t } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                [s, n] = i.useState(!1),
                [l, r] = i.useState(!1),
                a = i.useRef(!1),
                o = i.useRef(!1),
                c = i.useRef(!1),
                u = i.useRef(t);
            i.useEffect(() => {
                u.current = t;
            }, [t]);
            let d = i.useRef(null),
                m = i.useRef(null);
            function E() {
                null != d.current && (cancelAnimationFrame(d.current), (d.current = null));
            }
            function h() {
                null != m.current && (clearTimeout(m.current), (m.current = null));
            }
            let x = i.useCallback(() => {
                    (h(),
                        r(!0),
                        E(),
                        (d.current = requestAnimationFrame(() => {
                            d.current = requestAnimationFrame(() => {
                                ((d.current = null), n(!0));
                            });
                        })));
                }, []),
                g = i.useCallback(() => {
                    (E(),
                        n(!1),
                        h(),
                        (m.current = setTimeout(() => {
                            ((m.current = null), r(!1));
                        }, e)));
                }, [e]),
                f = i.useCallback(() => {
                    a.current || o.current || c.current || g();
                }, [g]),
                v = i.useCallback(() => {
                    c.current || ((c.current = !0), u.current?.(!0));
                }, []),
                C = i.useCallback(() => {
                    (c.current && ((c.current = !1), u.current?.(!1)), f());
                }, [f]),
                j = i.useMemo(
                    () => ({
                        onMouseEnter: () => {
                            ((a.current = !0), x());
                        },
                        onMouseLeave: () => {
                            ((a.current = !1), f());
                        },
                        onFocus: () => {
                            ((o.current = !0), x());
                        },
                        onBlur: () => {
                            ((o.current = !1), f());
                        },
                    }),
                    [x, f],
                );
            return (
                i.useEffect(
                    () => () => {
                        (E(), h(), c.current && ((c.current = !1), u.current?.(!1)));
                    },
                    [],
                ),
                { isActive: s, shouldRender: l, deactivate: g, hoverHandlers: j, handleMenuOpen: v, handleMenuClose: C }
            );
        })({ onMenuOpenChange: x }),
        p = C || !0 === a,
        O = !0 === l,
        T = (0, sM.c)({ onMenuOpen: S, onMenuClose: N }),
        A = (0, sD.Pd)(s),
        b = A === sD.UA.EXPIRED || A === sD.UA.EXPIRED_CLAIMED,
        I = (0, tL.E0)(s.config),
        R = (0, E.bG)([no.A], () => no.A.theme),
        H = R === eW.NJ8.ASH || R === eW.NJ8.DARK,
        L = R === eW.NJ8.LIGHT,
        M = i.useContext(tr.X),
        { visibilityElementRef: Q, almostVisibleInViewport: y } = (0, n$.I)(
            M?.current?.getScrollerNode() ?? null,
            m ?? !1,
        ),
        {
            handleHoverStart: U,
            handleHoverEnd: F,
            isEventWithinParent: k,
        } = (0, nz.B)({ quest: s, questContent: n, contentPosition: u, rowIndex: d, sourceQuestContent: g }),
        P = (0, D.Lk)({
            isShareable: I,
            questId: s.id,
            trackingCtx: i.useMemo(
                () => ({ content: n, ctaContent: et.Cy.CONTEXT_MENU_COPY_LINK, sourceQuestContent: g }),
                [n, g],
            ),
        }),
        q = (0, nM.A)(h, Q),
        w = ea.intl.formatToPlainString(ea.t.EAYZAr, { questName: s.config.messages.questName }),
        B = o()(nY.kL, { [nY.Cn]: O, [nY.DM]: p }, c),
        W = (0, r.jsx)(nK.A, {
            showPlaceholder: !y,
            width: 800,
            height: 450,
            className: nY.Tv,
            children: (0, r.jsx)(eF.N, {
                imageAsset:
                    null != f
                        ? { asset: f, assetId: "QuestTileV2", alt: ea.intl.string(ea.t.jnijWz), className: nY.Tv }
                        : void 0,
                videoAsset:
                    null != v
                        ? {
                              asset: v,
                              assetId: "QuestTileV2_heroAnimated",
                              className: o()(nY.Tv, nY.gJ, { [nY.C7]: p }),
                          }
                        : void 0,
                imageSize: { width: 800, height: 450 },
                showVideo: j || !0 === a,
            }),
        }),
        V = O
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      W,
                      (0, r.jsx)(sM.q.Provider, {
                          value: T,
                          children: (0, r.jsx)(nG, {
                              quest: s,
                              questContent: n,
                              sourceQuestContent: g,
                              isHovering: p,
                              isShareable: I,
                              onCopyShareLink: P,
                              onMenuOpen: S,
                              onMenuClose: N,
                              contentPosition: u,
                              rowIndex: d,
                          }),
                      }),
                  ],
              })
            : (0, r.jsxs)(r.Fragment, {
                  children: [
                      W,
                      (0, r.jsx)("div", { className: o()(nY.sL, { [nY.Mq]: b }) }),
                      L
                          ? (0, r.jsx)(eP.N, {
                                theme: eW.NJ8.ONYX,
                                disableAdaptiveTheme: !0,
                                children: (e) => (0, r.jsx)("div", { className: o()(e, nY.f5) }),
                            })
                          : (0, r.jsx)("div", { className: o()(nY.f5, { [nY.kg]: H }) }),
                      (0, r.jsxs)("div", {
                          className: nY.qy,
                          children: [
                              (0, r.jsxs)("div", {
                                  className: nY.wx,
                                  children: [
                                      (0, r.jsx)(sQ.Q, { quest: s, isHovering: p }),
                                      (0, r.jsx)("div", {
                                          className: o()(nY.$s, { [nY.rk]: p }),
                                          onClick: (e) => e.stopPropagation(),
                                          children: (0, r.jsx)(sL.C, {
                                              questContent: n,
                                              quest: s,
                                              hideLearnMore: !0,
                                              shouldShowDisclosure: !0,
                                              showShareLink: !0,
                                              sourceQuestContent: g,
                                              onOpen: S,
                                              onClose: N,
                                              children: (e) =>
                                                  (0, r.jsx)(eb.D, {
                                                      ...e,
                                                      tag: "div",
                                                      className: nY.E9,
                                                      "aria-label": ea.intl.string(ea.t.DEoVWZ),
                                                      children: (0, r.jsx)(s_.MoreHorizontalIcon, {
                                                          size: "sm",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                          }),
                                      }),
                                  ],
                              }),
                              (0, r.jsx)(sM.q.Provider, {
                                  value: T,
                                  children: (0, r.jsx)(nB, {
                                      quest: s,
                                      questContent: n,
                                      isHovering: p,
                                      sourceQuestContent: g,
                                      contentPosition: u,
                                      rowIndex: d,
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
    return (0, r.jsx)("div", {
        id: (0, nR.sT)(s.id, t),
        className: nY.uW,
        "data-quest-tile": O ? "featured-v2" : "standard",
        [ti.YF]: p ? "" : void 0,
        onMouseEnter: () => {
            (_.onMouseEnter(), U());
        },
        onMouseLeave: () => {
            (_.onMouseLeave(), F());
        },
        onFocus: (e) => {
            k(e) || (_.onFocus(), U());
        },
        onBlur: (e) => {
            k(e) || (_.onBlur(), F());
        },
        children: (0, r.jsx)("article", {
            ref: q,
            "aria-label": w,
            style: { "--custom-featured-tile-width": "291px" },
            className: B,
            children: V,
        }),
    });
}
let nJ = i.memo(function (e) {
    let t = (0, E.bG)([eL.A], () => (null != e.questId ? eL.A.getQuest(e.questId) : void 0), [e.questId]),
        s = i.useMemo(() => (null != e.quest ? e.quest : t), [t, e.quest]);
    return null == s
        ? null
        : (0, r.jsx)(eD.R, {
              questOrQuests: s,
              questContent: e.questContent,
              questContentPosition: e.contentPosition,
              questContentRowIndex: e.rowIndex,
              trackGuildAndChannelMetadata: e.questContent === ee.uF.QUESTS_EMBED,
              overrideVisibility: e.overrideVisibility,
              onImpression: e.onImpression,
              sourceQuestContent: e.sourceQuestContent,
              children: (t) => (0, r.jsx)(nX, { ...e, quest: s, impressionRef: t }),
          });
});
function nZ(e) {
    let { quest: t, isFeatured: s } = e,
        { useNewTile: n } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP });
    return (0, r.jsx)("div", {
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nv.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nv.R_,
                    variant: "heading-sm/semibold",
                    children: s ? ea.intl.string(ea.t.AzkvWe) : ea.intl.string(ea.t["5wnpF3"]),
                }),
                n
                    ? (0, r.jsx)(nL, {
                          children: (0, r.jsx)(nJ, {
                              className: nv.d,
                              quest: t,
                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                              contentPosition: 0,
                              rowIndex: 0,
                              isInFeaturedSection: s,
                              sourceQuestContent: ee.uF.INTERNAL_PREVIEW_TOOL,
                          }),
                      })
                    : (0, r.jsx)(nR.Ay, {
                          className: nv.d,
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
var n0 = s(97808),
    n1 = s(778712),
    n2 = s(87664),
    n4 = s(427262),
    n8 = s(198525),
    n6 = s(381351);
let n5 = function (e) {
    let { quest: t } = e,
        [s, n] = i.useState(!1),
        l = i.useRef(null),
        a = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = n4.Ay.useName(a),
        u = (0, n2.A)(a?.id),
        d = i.useCallback(
            (e) =>
                (0, r.jsx)(n8.default, {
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
        className: nv.x3,
        children: (0, r.jsxs)("div", {
            className: nv.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: n6.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.jY7Zxg),
                }),
                (0, r.jsx)("div", { className: n6.$Q, children: ea.intl.string(ea.t.q3hbne) }),
                (0, r.jsx)("div", {
                    className: n6.k0,
                    children: (0, r.jsx)(sv.Y, {
                        targetElementRef: l,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: s,
                        onRequestClose: () => n(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: sv.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, r.jsx)("div", {
                                ref: l,
                                className: o()(n6.Tn, { [n6.wH]: s }),
                                children: (0, r.jsx)(eb.D, {
                                    onClick: () => n(!s),
                                    tabIndex: 0,
                                    children: (0, r.jsxs)("div", {
                                        className: n6.lm,
                                        children: [
                                            (0, r.jsx)(n0.eu, {
                                                size: n1._3.SIZE_32,
                                                src: a?.getAvatarURL(void 0, 32),
                                                status: eW.clD.ONLINE,
                                                "aria-label": a?.username,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: n6.Fj,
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
function n3(e) {
    let { questId: t, selectedSections: s } = e,
        n = (0, E.bG)([eL.A], () => eL.A.getQuest(t)),
        l = (0, E.bG)([eL.A], () => eL.A.getFetchQuestPreviewError(t)),
        { useNewTile: i } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP });
    if (null != l || null == n) return null;
    function a(e) {
        return null == s || 0 === s.length || s.includes(e);
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            a("quest_bar") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(np, { quest: n }), (0, r.jsx)(ng, {})] }),
            a("home_card") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nZ, { quest: n }), (0, r.jsx)(ng, {})] }),
            a("featured_tile") &&
                i &&
                (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(nZ, { quest: n, isFeatured: !0 }), (0, r.jsx)(ng, {})],
                }),
            a("share_embed") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nI, { questId: n.id }), (0, r.jsx)(ng, {})] }),
            a("channel_call_header") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nT, { quest: n }), (0, r.jsx)(ng, {})] }),
            a("members_list") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(n5, { quest: n }), (0, r.jsx)(ng, {})] }),
            a("activity_panel") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nC, { quest: n }), (0, r.jsx)(ng, {})] }),
        ],
    });
}
var n7 = s(875696);
function n9(e) {
    let { children: t, selectedSections: s = [], onSectionSelect: n, controls: l, className: a } = e,
        c = (function () {
            let { useNewTile: e } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP });
            return [
                { value: "quest_bar", label: ea.intl.string(ea.t.rjVPdM) },
                { value: "home_card", label: ea.intl.string(ea.t["5wnpF3"]) },
                ...(e ? [{ value: "featured_tile", label: ea.intl.string(ea.t.AzkvWe) }] : []),
                { value: "share_embed", label: ea.intl.string(ea.t["D/gSWS"]) },
                { value: "channel_call_header", label: ea.intl.string(ea.t.gWinpQ) },
                { value: "members_list", label: ea.intl.string(ea.t.wpYima) },
                { value: "activity_panel", label: ea.intl.string(ea.t.L2mlUb) },
            ];
        })(),
        u = 0 === s.length || s.length === c.length,
        d = i.useMemo(() => (u ? "all" : 1 === s.length ? s[0] : "all"), [s, u]);
    return (0, r.jsx)(nE.Ip, {
        className: o()(n7.kL, a),
        orientation: "auto",
        children: (0, r.jsxs)("div", {
            className: n7.qE,
            children: [
                (0, r.jsx)(eq.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: ea.intl.string(ea.t.BDUDau),
                }),
                (0, r.jsx)("div", { className: n7.pf, children: l }),
                (0, r.jsxs)(nh.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        n?.(e);
                    },
                    children: [
                        (0, r.jsx)(nh.V.Item, { id: "all", children: ea.intl.string(ea.t.Y9DnPa) }),
                        c.map((e) => (0, r.jsx)(nh.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, r.jsx)("div", { className: n7.tZ, children: (0, r.jsx)("div", { className: n7.Qs, children: t }) }),
            ],
        }),
    });
}
let le = function (e) {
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
        a = (0, E.bG)([eL.A], () => (null != n ? eL.A.getQuest(n) : void 0), [n]),
        o = (0, E.bG)([eL.A], () => (null != n ? eL.A.getQuestLoadedViaPreview(n) : null), [n]);
    (i.useEffect(() => {
        null != n &&
            (0, sS.dQ)(n).then(() => {
                (0, sS.Gt)(n);
            });
    }, [n]),
        i.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === n && (0, sS.dQ)(n);
            }
            return (
                s3.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    s3.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [n]));
    let [u, d] = i.useState([]);
    return (0, r.jsx)(n9, {
        className: s,
        controls: (0, r.jsx)(nm, {
            questId: n,
            setQuestId: l,
            quest: a,
            refreshQuest: function () {
                null != n && (0, sS.dQ)(n);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: o?.id != null ? (0, r.jsx)(n3, { questId: o?.id, selectedSections: u }) : null,
    });
};
var lt = s(203879),
    ls = s(167417),
    ln = s(783977),
    ll = s(305866),
    lr = s(915089),
    li = s(255604);
function la(e) {
    let { children: t, id: s } = e;
    return (0, r.jsx)(J.E, { className: li.g, color: "text-subtle", id: s, variant: "body-sm/semibold", children: t });
}
let lo = function (e) {
    let { children: t, renderPopout: s } = e,
        n = (0, lr.GV)(),
        l = i.useRef(null);
    return (0, r.jsx)(sv.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, r.jsx)(ll.l, { className: li.S, "aria-labelledby": n, children: s(e, n) }),
        scrollBehavior: "close",
        targetElementRef: l,
        children: (e) => t(e, l),
    });
};
var lc = s(368884);
let lu = function (e) {
    let { onChange: t, selectedFilters: s } = e,
        n = (0, eT.Nb)(),
        l = i.useCallback(
            (e) => (n) => {
                let l = e.filter((e) => n.includes(e.filter));
                t([...s.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [s, t],
        );
    return (0, r.jsx)(lo, {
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
                                    t > 0 && (0, r.jsx)("hr", { className: lc.B }),
                                    (0, r.jsx)(la, { id: c, children: e.heading }),
                                    (0, r.jsx)(ls.$, {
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
                    (0, r.jsx)("hr", { className: lc.B }),
                    (0, r.jsx)("div", {
                        className: lc.W,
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
                icon: ln.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var ld = s(771871),
    lm = s(715482);
let lE = function (e) {
    let { onChange: t, optionClassName: s, selectedSortMethod: n } = e,
        l = i.useCallback(
            (e) => {
                t(e);
            },
            [t],
        ),
        a = (0, E.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        o = (0, eT.XD)(),
        c = i.useMemo(() => o.map((e) => ({ name: e.label, value: e.value, radioBarClassName: s })), [o, s]);
    return (0, r.jsx)(lo, {
        renderPopout: (e, t) => {
            let { closePopout: s } = e;
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(la, { id: t, children: ea.intl.string(ea.t.tZXJIS) }),
                    (0, r.jsx)(ld.z, {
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
                icon: lm.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var lh = s(710969),
    lx = s(858899);
function lg() {
    let e = i.useRef(null);
    return {
        showToast: i.useCallback((t) => {
            e.current !== t &&
                ((0, lx.P0)({ text: ea.intl.string(ea.t["5ABf1w"]), variant: "critical" }),
                tZ.default.track(eW.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function lf(e, t, s) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, r] = i.useState(null),
        a = i.useCallback(() => {
            var l;
            r(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(n, Math.floor((l + s) / (t + s))))));
        }, [r, t, s, n, e]);
    return ((0, tt.g)(e, a, [t, s], { fireOnMount: !0 }), l);
}
var lv = s(768497);
let lC = 4 * tA.A.Millis.SECOND;
function lj(e) {
    let { children: t, tileMinWidth: s, gridGap: n } = e,
        l = i.useRef(null),
        a = lf(l, s, n);
    return (0, r.jsx)("div", {
        className: lv.kL,
        ref: l,
        style: { "--custom-min-quest-tile-width": `${s}px`, "--custom-quest-grid-gap": `${n}px` },
        children: null !== a && t(a),
    });
}
function l_(e) {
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
        { showToast: E } = lg(),
        h = i.useRef(null),
        [x, g] = i.useState(null),
        [f, v] = i.useState(0),
        { useNewTile: C } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        [{ highlightAnimationProgress: j }, _] = (0, e7.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lC },
        })),
        S = i.useCallback(
            (e) => {
                if ((n && 0 === t.length) || !l) return !1;
                let r = (0, lh.vc)(e, t, s);
                return null == r ? (E(e), !1) : (g(r.id), v((e) => e + 1), !0);
            },
            [t, s, n, E, l],
        );
    return (i.useImperativeHandle(d, () => ({ scrollToQuest: S }), [S]),
    i.useLayoutEffect(() => {
        if (0 === m.hash.length) {
            h.current = null;
            return;
        }
        !n && l && m !== h.current && S(m.hash.slice(1)) && (h.current = m);
    }, [m, n, l, S]),
    i.useLayoutEffect(() => {
        if (null == x) return;
        let e = document.getElementById(`quest-tile-${x}`);
        null != e &&
            (e.scrollIntoView({ behavior: "smooth", block: "center" }),
            _({
                from: { highlightAnimationProgress: 0 },
                to: { highlightAnimationProgress: 1 },
                reset: !0,
                onRest: (e) => {
                    e.cancelled || g(null);
                },
            }));
    }, [x, f, _]),
    n && 0 === t.length)
        ? (0, r.jsx)(eI.y, { className: lv.u1 })
        : 0 === t.length
          ? (0, r.jsxs)("div", {
                className: lv.y7,
                children: [
                    (0, r.jsx)(eq.D, {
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
          : (0, r.jsx)(lj, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, s) => {
                        let n = Math.floor(s / e),
                            l = x === t.id,
                            i = null != x && !l;
                        return (0, r.jsxs)(
                            $.animated.div,
                            {
                                className: o()({ [sV.XB]: l, [nH.y]: C }),
                                style: t8(l, i, j),
                                children: [
                                    l &&
                                        (0, r.jsx)("div", {
                                            className: sV.OA,
                                            "aria-hidden": !0,
                                            children: (0, r.jsx)("div", { className: sV.E4 }, f),
                                        }),
                                    C
                                        ? (0, r.jsx)(nJ, {
                                              quest: t,
                                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: s,
                                              rowIndex: n,
                                              className: lv.d,
                                              sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                          })
                                        : (0, r.jsx)(nR.Ay, {
                                              quest: t,
                                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: s,
                                              rowIndex: n,
                                              className: lv.d,
                                              sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                          }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var lS = s(458518),
    lN = s(349095);
let lp = [],
    lO = eT.L1.SORT,
    lT = eT.L1.FILTER;
function lA(e) {
    let t,
        s,
        n,
        l,
        { GridComponent: a = l_, ref: o, ...u } = e,
        d = i.useRef(null),
        [m, E] =
            ((t = (0, lS.o)()),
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
        h = i.useMemo(() => {
            var e;
            return (
                (e = m.get(lO)),
                ((0, ej.uJ)(e) ? null : (Object.values(tD.kL).find((t) => t === e) ?? null)) ?? tD.kL.SUGGESTED
            );
        }, [m]),
        x = i.useMemo(
            () =>
                (function (e) {
                    if ((0, ej.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tD.WQ)(e))
                        .filter(t0.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(lT)) ?? lp,
            [m],
        ),
        g = i.useCallback(
            (e) => {
                E({ [lO]: e });
            },
            [E],
        ),
        f = i.useCallback(
            (e) => {
                E({
                    [lT]:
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
            [E],
        ),
        {
            quests: v,
            excludedQuests: C,
            isFetchingCurrentQuests: j,
            hasFetched: _,
        } = (0, eT.Qh)(
            eT.NC.ALL,
            i.useMemo(() => ({ sortMethod: h, filters: x, removeExpiredQuests: !0 }), [h, x]),
        ),
        S = i.useCallback(() => {
            f(lp);
        }, [f]),
        N = i.useRef(null),
        p = i.useRef(null),
        O = (0, c.zy)(),
        T = (0, c.W6)();
    return (
        i.useEffect(() => {
            "" !== O.hash &&
                null != N.current &&
                null != p.current &&
                (h !== N.current || x !== p.current) &&
                T.replace({ ...O, hash: void 0 });
        }, [h, x, O, T]),
        i.useEffect(() => {
            N.current = h;
        }, [h]),
        i.useEffect(() => {
            p.current = x;
        }, [x]),
        (0, eT.$P)({ selectedSortMethod: h, selectedFilters: x, numQuestsVisible: v.length }),
        i.useImperativeHandle(
            o,
            () => ({
                scrollToQuest: (e) => {
                    (S(),
                        g(tD.kL.SUGGESTED),
                        requestAnimationFrame(() => {
                            d.current?.scrollToQuest(e);
                        }));
                },
            }),
            [S, g],
        ),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)("div", {
                    className: lN.Mj,
                    children: [
                        (0, r.jsx)(eq.D, { variant: "heading-lg/medium", children: ea.intl.string(ea.t.giYD00) }),
                        (0, r.jsxs)("div", {
                            className: lN.Nf,
                            children: [
                                (0, r.jsx)(lE, { onChange: g, optionClassName: lN.Uq, selectedSortMethod: h }),
                                (0, r.jsx)(lu, { onChange: f, selectedFilters: x }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsx)(a, {
                    ref: d,
                    quests: v,
                    excludedQuests: C,
                    isFetching: j,
                    hasFetched: _,
                    hasFiltersApplied: x.length > 0,
                    onClearFilters: S,
                }),
            ],
        })
    );
}
var lb = s(575593),
    lI = s(462887),
    lR = s(765671),
    lH = s(162232),
    lL = s(734736),
    lM = s(303136),
    lQ = s(842245);
let ly = function (e) {
    let { assetUrl: t, className: s, isAnimated: n = !1, questName: l } = e,
        i = t + "?format=webp";
    return (0, r.jsx)("div", {
        className: o()(lQ.k, s),
        children: n
            ? (0, r.jsx)(lM.A, {
                  preload: "auto",
                  className: lQ.L,
                  fallbackImage: i,
                  children: (0, r.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, r.jsx)("img", { className: lQ.L, src: i, alt: l }),
    });
};
var lU = s(57718),
    lF = s(966354);
let lD = (0, i.memo)(function (e) {
    let { quest: t } = e,
        [s, n] = (0, i.useState)(!1),
        [l, a] = (0, i.useState)(24),
        [c, u] = (0, i.useState)(!1),
        d = (0, i.useRef)(null),
        m = (0, i.useRef)(null),
        h = (0, i.useRef)(null),
        x = (0, E.bG)([tO.default], () => tO.default.getCurrentUser()),
        { ref: g, height: f = 0 } = (0, lR.Ay)(),
        v = (0, st.Ay)(),
        C = (0, eT.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        j = t.userStatus?.claimedTier ?? 0,
        _ = t.config.rewards[j],
        S = _?.type === tU.l.FRACTIONAL_PREMIUM,
        N = _?.type === tU.l.COLLECTIBLE,
        p = _?.type === tU.l.VIRTUAL_CURRENCY,
        O = (0, nU.Pk)(t),
        T = _?.collectibleProduct?.items?.[0],
        A = T?.type === lb.R.AVATAR_DECORATION ? T : null,
        b = i.useMemo(
            () =>
                null == _
                    ? null
                    : !0 === p && t.userStatus?.orbQuantityClaimed != null
                      ? ea.intl.format(ea.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : _.name,
            [_, p, t],
        );
    (0, lR.i4)(d, (e) => {
        let { height: t } = e;
        if (!N || null == t || null == m.current || null == d.current || null == h.current) return;
        let s = d.current.getBoundingClientRect(),
            n = m.current.getBoundingClientRect(),
            l = h.current.getBoundingClientRect();
        a((n.top - s.top - l.height) / 2);
    });
    let R = (0, lI.M)(v),
        H = i.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        L = i.useMemo(() => (0, eQ.tW)(t, eQ.fY.REWARD, void 0, void 0, O), [t, O]),
        M = s ? f + 8 : 0,
        { content_position: Q, row_index: y, ...U } = (0, et.fF)(ee.uF.TROPHY_CASE_CARD);
    function F() {
        (n(!0), tZ.default.track(eW.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function D() {
        n(!1);
    }
    function k(e) {
        (u(!0), tZ.default.track(eW.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == _ || c
        ? null
        : (0, r.jsx)(e9.vN, {
              children: (0, r.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: D,
                  onMouseEnter: F,
                  onMouseLeave: D,
                  className: o()(lF.kL, { [lF.yo]: s }),
                  children: [
                      null != x &&
                          N &&
                          null != A &&
                          (0, r.jsx)("div", {
                              ref: h,
                              className: lF.FX,
                              style: { top: l },
                              children: (0, r.jsx)(lH.A, {
                                  avatarDecorationOverride: A,
                                  user: x,
                                  guildId: null,
                                  animateOnHover: !s,
                              }),
                          }),
                      S
                          ? (0, r.jsx)(lL.A, { className: lF.Sl })
                          : p
                            ? (0, r.jsx)(ly, {
                                  className: lF.Sl,
                                  isAnimated: s,
                                  questName: t.config.messages.questName,
                                  assetUrl: L.url,
                              })
                            : L.isAnimated
                              ? (0, r.jsx)(I.A, {
                                    className: lF.JU,
                                    autoPlay: !1,
                                    children: (0, r.jsx)("source", {
                                        src: L.url,
                                        type: L.mimetype ?? void 0,
                                        onError: () => k(L.url),
                                    }),
                                })
                              : (0, r.jsx)("img", {
                                    className: lF.Sl,
                                    src: L.url,
                                    alt: t.config.messages.questName,
                                    onError: () => k(L.url),
                                }),
                      (0, r.jsx)("div", { className: o()(lF.Lw, { [lF.en]: R, [lF.So]: !R }) }),
                      (0, r.jsx)("div", {
                          ref: m,
                          className: lF.r$,
                          style: { transform: `translateY(-${M}px)` },
                          children: (0, r.jsx)(lU.Ay, {
                              logotypeClassName: o()(lF.wm, { [lF.A0]: H }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          ref: g,
                          className: lF.zH,
                          children: [
                              (0, r.jsx)(eq.D, {
                                  className: lF.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: ea.intl.format(ea.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, r.jsx)(J.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: ea.intl.format(ea.t["kXVcV+"], { reward: b, claimedDate: C }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var lk = s(396478);
function lP(e) {
    let { onClick: t } = e,
        n = (0, st.Ay)();
    return (0, r.jsxs)(lk.pp, {
        theme: n,
        children: [
            (0, r.jsx)(lk.G8, { lightSrc: s(826223), darkSrc: s(317017), width: 415, height: 200 }),
            (0, r.jsx)(lk.SG, { note: ea.intl.format(ea.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var lq = s(178093);
function lw(e) {
    let { onSelectTab: t, className: s } = e,
        { claimedQuests: n, isFetchingClaimedQuests: l } = (0, eT.Iq)();
    return l && 0 === n.length
        ? (0, r.jsx)(eI.y, { className: lq.u })
        : 0 === n.length
          ? (0, r.jsx)(lP, { onClick: () => t(eT.NC.ALL) })
          : (0, r.jsx)("div", {
                className: o()(lq.U, s),
                children: [...n]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, r.jsx)(lD, { quest: e }, e.id)),
            });
}
var lB = s(192308);
let lW = i.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
function lV(e) {
    let { children: t, sectionIdentifier: s, questId: n, duplicate: l } = e,
        {
            targetQuestId: a,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = i.useContext(lW),
        m = a === n && c === s && !l,
        E = l || (null != a && (a !== n || c !== s)),
        { useNewTile: h } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        x = i.useMemo(() => t8(m, E, d), [m, E, d]);
    return (0, r.jsxs)($.animated.div, {
        [to]: "",
        className: o()({ [sV.XB]: m, [sV.FR]: h, [nH.y]: h }),
        style: x,
        children: [
            m &&
                (0, r.jsx)("div", {
                    className: sV.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: sV.E4 }, u),
                }),
            t,
        ],
    });
}
var lG = s(333007),
    lK = s(765548),
    lz = s(897833);
function l$(e) {
    let { containerWidth: t, questIds: s, sectionIdentifier: n, ref: l } = e,
        a = (0, tJ.C)(),
        { variant: o } = eM.Mk.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        c = o === eM.d.LARGE_MASK_MARGIN,
        u = s.length >= 2,
        d = i.useRef(null),
        m = i.useRef(null),
        E = i.useRef(null),
        h = (0, lB.Rv)(),
        { targetQuestId: x, targetSectionIdentifier: g } = i.useContext(lW),
        f = null != x && g === n,
        [v, C] = i.useState(!1),
        [j, _] = i.useState(!1),
        S = i.useCallback((e) => {
            _(e);
        }, []),
        {
            rotation: N,
            activeSlotIndex: p,
            scrollStart: O,
            isRepositionScroll: T,
            hasFocusWithin: A,
        } = (function (e) {
            let { numQuests: t, ready: s, rootRef: n, scrollerRef: l } = e,
                [r, a] = i.useState(-2),
                [o, c] = i.useState(0),
                [u, d] = i.useState(!1),
                m = i.useRef(!1),
                E = i.useRef(0),
                h = i.useRef(null),
                x = (0, lK.A)(() => {
                    let e = l.current?.getScrollerNode(),
                        t = n.current;
                    if (null == e || null == t) return null;
                    let s = Array.from(e.querySelectorAll(tc));
                    if (s.length < 4) return null;
                    let r = s[1].offsetLeft - s[0].offsetLeft;
                    return r <= 0 ? null : { node: e, stride: r, rest: (0, ti.Rg)(e, s[2], t) };
                }),
                g = (0, lK.A)(() => {
                    let e = h.current;
                    h.current = null;
                    let t = l.current?.getScrollerNode()?.scrollLeft;
                    return null != e && null != t && 1 > Math.abs(t - e);
                }),
                f = (0, lK.A)(() => {
                    ((m.current = !1), 0 !== E.current && window.clearTimeout(E.current), (E.current = 0));
                }),
                v = (0, lK.A)(() => {
                    if (m.current) return;
                    let e = x();
                    if (null == e) return;
                    let t = e.node.scrollLeft - e.rest;
                    if (!(1 > Math.abs(t))) {
                        var s, n, l;
                        ((s = e.node),
                            (n = Math.round(t / e.stride)),
                            (l = e.rest),
                            (0, lG.flushSync)(() => {
                                (0 !== n && a((e) => e + n), 0 !== o && c(0));
                            }),
                            (h.current = l),
                            s.scrollTo({ left: l, behavior: "instant" }));
                    }
                }),
                C = (0, lK.A)(() => {
                    m.current && (f(), v());
                }),
                j = (0, lK.A)(
                    (e) =>
                        !!s &&
                        !m.current &&
                        ((0, lG.flushSync)(() => {
                            c(e);
                        }),
                        (m.current = !0),
                        (E.current = window.setTimeout(C, 1500)),
                        !0),
                );
            return (
                i.useLayoutEffect(() => {
                    if (!s) return;
                    let e = x();
                    null != e && ((h.current = e.rest), e.node.scrollTo({ left: e.rest, behavior: "instant" }));
                }, [x, t, s]),
                i.useEffect(() => {
                    let e = l.current?.getScrollerNode();
                    if (null == e || !s) return;
                    function t() {
                        d(!0);
                    }
                    function n(t) {
                        ((0, tg.vq)(t.relatedTarget, Node) && e.contains(t.relatedTarget)) || (d(!1), v());
                    }
                    function r() {
                        if (m.current) return void C();
                        let t = e.ownerDocument.activeElement;
                        ((0, tg.vq)(t) && e.contains(t) && t.matches(":focus-visible")) || v();
                    }
                    let i = new ResizeObserver(() => {
                        f();
                    });
                    return (
                        e.addEventListener("focusin", t),
                        e.addEventListener("focusout", n),
                        e.addEventListener("scrollend", r),
                        i.observe(e),
                        () => {
                            (i.disconnect(),
                                e.removeEventListener("scrollend", r),
                                e.removeEventListener("focusin", t),
                                e.removeEventListener("focusout", n),
                                f());
                        }
                    );
                }, [f, C, t, s, l, v]),
                {
                    rotation: r,
                    activeSlotIndex: t > 1 ? 2 + o : 0,
                    scrollStart: j,
                    isRepositionScroll: g,
                    hasFocusWithin: u,
                }
            );
        })({ numQuests: s.length, ready: null != t && u, rootRef: d, scrollerRef: m }),
        b = v || A || j,
        I = null == t ? 0 : (0, ti.mU)(t + 50, s.length),
        R = i.useMemo(() => {
            let e = [],
                t = new Set();
            for (let n = 0; n < I; n++) {
                let l = N + n,
                    r = ((l % s.length) + s.length) % s.length;
                (e.push({ questId: s[r], questIndex: r, key: `${s[r]}-${l}`, isDuplicate: t.has(s[r]) }), t.add(s[r]));
            }
            return e;
        }, [s, N, I]),
        H = i.useCallback(
            (e) => {
                let t = R.findIndex((t) => t.questId === e);
                -1 !== t &&
                    (d.current?.scrollIntoView({ block: "center", behavior: "smooth" }),
                    E.current?.scrollBySteps(t - 2));
            },
            [R],
        ),
        L = i.useCallback(
            (e) => {
                let {
                    scrollingType: t,
                    scrollWindowStartIndex: n,
                    scrollWindowEndIndex: l,
                    scrollWindowSize: r,
                    scrollingDirection: i,
                } = e;
                T() ||
                    (0, eB.kO)({
                        scrollingType: t,
                        scrollingDirection: i,
                        scrollWindowStartIndex: n,
                        scrollWindowEndIndex: l,
                        scrollWindowSize: r,
                        questContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                        carouselSize: s.length,
                    });
            },
            [T, s.length],
        );
    return (
        i.useImperativeHandle(l, () => ({ scrollToQuest: H }), [H]),
        (0, r.jsxs)("div", {
            ref: d,
            className: lz.I6,
            children: [
                (0, r.jsx)("div", { className: lz.Cz, "aria-hidden": !0 }),
                (0, r.jsx)(th, {
                    maskWidth: (0, ti.Qm)(a),
                    overflowAmount: 25,
                    disableUserScroll: u,
                    groupedArrows: u,
                    onScrollStart: O,
                    onScrollEnd: L,
                    autoCycle: u && !(v || j || A || h || f),
                    singleStep: !0,
                    scrollerRef: m,
                    controlRef: E,
                    maskMarginMultiplier: c ? 2 : 0.75,
                    children: (0, r.jsx)("div", {
                        className: lz.FO,
                        style: { "--custom-featured-tile-gap": "4px" },
                        onPointerEnter: () => C(!0),
                        onPointerLeave: () => C(!1),
                        children: R.map((e, t) =>
                            (0, r.jsx)(
                                lV,
                                {
                                    questId: e.questId,
                                    duplicate: e.isDuplicate,
                                    sectionIdentifier: n,
                                    children: (0, r.jsx)(nJ, {
                                        isInFeaturedSection: !0,
                                        isActive: t === p && !b,
                                        onMenuOpenChange: S,
                                        questId: e.questId,
                                        questContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                                        contentPosition: e.questIndex,
                                        rowIndex: 0,
                                        sourceQuestContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                                        sectionIdentifier: n,
                                    }),
                                },
                                e.key,
                            ),
                        ),
                    }),
                }),
            ],
        })
    );
}
var lY = s(915655);
function lX(e) {
    return (0, r.jsxs)("div", {
        className: lY.kL,
        ...e,
        children: [
            (0, r.jsx)("div", { className: o()(t6.m, lY.Gf), "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: lY.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, r.jsx)("div", { className: o()(t6.m, lY.Vr) }, t),
                ),
            }),
        ],
    });
}
var lJ = s(384343);
function lZ(e) {
    let { questContent: t, questIds: s, rowIndex: n, sectionIdentifier: l } = e,
        { targetSectionIdentifier: a } = i.useContext(lW),
        { useNewTile: o } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        { variant: c } = eM.Mk.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        u = (0, tJ.C)(),
        d = a === l,
        m = i.useCallback(
            (e) => {
                let {
                    scrollingType: n,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    scrollingDirection: a,
                } = e;
                (0, eB.kO)({
                    scrollingType: d ? et.pk.AUTO : n,
                    scrollingDirection: a,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    questContent: t,
                    carouselSize: s.length,
                });
            },
            [t, s.length, d],
        ),
        E = c === eM.d.LARGE_MASK_MARGIN;
    return (0, r.jsx)(th, {
        maskWidth: (0, ti.Qm)(u),
        overflowAmount: 25,
        maskMarginMultiplier: E ? 2 : 0.75,
        onScrollEnd: m,
        children: (0, r.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, ti.Hf)(u, E)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": `${o ? "var(--radius-xl)" : "10px"}`,
            },
            className: lJ.FO,
            children: [
                s.map((e, s) =>
                    (0, r.jsx)(
                        lV,
                        {
                            questId: e,
                            sectionIdentifier: l,
                            children: o
                                ? (0, r.jsx)(nJ, {
                                      questId: e,
                                      questContent: t,
                                      contentPosition: s,
                                      rowIndex: n,
                                      className: lJ.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: l,
                                  })
                                : (0, r.jsx)(nR.Ay, {
                                      questId: e,
                                      isInFeaturedSection: l === ti.gi.FEATURED,
                                      questContent: t,
                                      contentPosition: s,
                                      rowIndex: n,
                                      className: lJ.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: l,
                                  }),
                        },
                        `animated-wrapper-${e}-${l}`,
                    ),
                ),
                (0, r.jsx)("div", { className: lJ.fu }),
            ],
        }),
    });
}
var l0 = s(125822),
    l1 = s(977416);
let l2 = tA.A.Millis.WEEK;
function l4() {
    let e = eL.A.quests;
    if (0 === eL.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let s of n.keys()) {
        let l = e.get(s);
        (null == l || (0, l1.Ic)(l)) && (null == t && (t = new Map(n)), t.delete(s));
    }
    return null != t && ((n = t), !0);
}
class l8 extends E.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(eL.A), (n = new Map()));
        let t = !1;
        if (null != e) {
            let s = Date.now() - l2;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < s) {
                    t = !0;
                    continue;
                }
                n.set(l, r);
            }
        }
        return (this.syncWith([eL.A], l4), t);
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
let l6 = new l8(s3.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == eL.A.getQuest(e.questId)) return !1;
        let t = new Map(n);
        (t.set(e.questId, new Date().toISOString()), (n = t));
    },
});
var l5 = s(948417);
function l3(e, t) {
    if (e === t) return !0;
    let s = new Set(e),
        n = new Set(t);
    return s.size === n.size && [...s].every((e) => n.has(e));
}
let l7 = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, n4.Gn)(),
        s = (0, eT.Cv)(),
        n = (0, E.bG)([eL.A], () => (e ? eL.A.hasSucceededFetchingCurrentQuests : eL.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: r,
            hasFetched: a,
        } = (0, eT.Qh)(eT.NC.ALL, { sortMethod: tD.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, l0.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            l3,
        ),
        c = (0, D.T2)(),
        u = (0, E.bG)([l6], () => l6.getDiscoveredAtByQuestId(), []),
        d = i.useMemo(() => (e ? !(n || (a && !r)) : (r || !n) && 0 === o.length), [e, r, n, a, o.length]),
        { useNewTile: m } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        h = e && !n,
        x = i.useMemo(
            () =>
                d || h
                    ? []
                    : (0, l5.P_)({
                          allQuestIds: o,
                          hero: c,
                          discoveredAtByQuestId: u,
                          isStaff: t,
                          isPreviewerOnAnyQuest: s,
                          useNewTile: m,
                      }),
            [o, h, c, u, d, t, s, m],
        ),
        g = i.useCallback((e) => x.find((t) => t.questIds.includes(e))?.identifier ?? null, [x]);
    return { sections: x, isFetchingCurrentQuests: d, getSectionIdentifierForTargetedQuest: g };
};
var l9 = s(113775);
let re = {
        [ti.gi.FEATURED]: ee.uF.QUEST_HOME_FEATURED_SECTION,
        [ti.gi.IN_PROGRESS]: ee.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [ti.gi.ENDING_SOON]: ee.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [ti.gi.ORB]: ee.uF.QUEST_HOME_ORB_SECTION,
        [ti.gi.DISCOVERED]: ee.uF.QUEST_HOME_DISCOVERED_SECTION,
        [ti.gi.EXPIRED]: ee.uF.QUEST_HOME_EXPIRED_SECTION,
        [ti.gi.PREVIEW]: ee.uF.QUEST_HOME_PREVIEW_SECTION,
        [ti.gi.SPECIAL_QUESTS]: ee.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    rt = 4 * tA.A.Millis.SECOND;
function rs(e) {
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
        { useNewTile: E, useNewFeaturedTiles: h } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        { sections: x, isFetchingCurrentQuests: g, getSectionIdentifierForTargetedQuest: f } = l7(t),
        v = i.useRef(null),
        C = i.useRef(null),
        { showToast: j } = lg(),
        [_, S] = i.useState(null),
        [N, p] = i.useState(null),
        [O, T] = i.useState(0),
        [A, b] = i.useState(null),
        I = i.useRef(null),
        R = i.useCallback(
            (e) => {
                b(e.contentRect.width);
            },
            [b],
        );
    (0, tt.g)(v, R, [R], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: H }, L] = (0, e7.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: rt },
        })),
        M = i.useCallback(
            (e, t) => {
                if (null == e || null == A || g || a) return !1;
                t && (0, sS.sB)(e);
                let s = f(e),
                    n = !0 === t && s !== ti.gi.FEATURED ? ti.gi.DISCOVERED : s;
                if (null == s) return (j(e), !1);
                let l = document.getElementById((0, nR.sT)(e, n ?? void 0));
                return (
                    null != l &&
                    (S(e),
                    p(n),
                    T((e) => e + 1),
                    n === ti.gi.FEATURED && E && h
                        ? C.current?.scrollToQuest(e)
                        : l.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }),
                    L({
                        from: { highlightAnimationProgress: 0 },
                        to: { highlightAnimationProgress: 1 },
                        reset: !0,
                        onRest: (e) => {
                            e.cancelled || (S(null), p(null));
                        },
                    }),
                    !0)
                );
            },
            [E, h, S, T, L, g, a, j, A, f],
        );
    (i.useImperativeHandle(d, () => ({ scrollToQuest: M }), [M]),
        i.useLayoutEffect(() => {
            if (null == l) {
                I.current = null;
                return;
            }
            I.current !== m && M(l, !0) && (I.current = m);
        }, [m, l, M]));
    let Q = i.useMemo(
        () => ({ targetQuestId: _, targetSectionIdentifier: N, highlightCount: O, highlightAnimationProgress: H }),
        [_, N, O, H],
    );
    return (0, r.jsxs)(lW.Provider, {
        value: Q,
        children: [
            null != s && (0, r.jsx)(s, { ref: n, scrollToQuest: M, isReady: null != A && !g && !a }),
            (0, r.jsx)("div", {
                className: o()(l9.kL, u),
                ref: v,
                children: g
                    ? (0, r.jsx)(lX, { role: "status", "aria-label": ea.intl.string(ea.t.ZTNur7) })
                    : x.length > 0
                      ? x.map((e, t) => {
                            let { identifier: s, questIds: n, title: l } = e;
                            return (0, r.jsxs)(
                                "div",
                                {
                                    className: l9.p9,
                                    children: [
                                        (0, r.jsx)(eq.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: l9.Gf,
                                            children: ea.intl.string(l),
                                        }),
                                        s === ti.gi.FEATURED && E && h
                                            ? (0, r.jsx)(l$, {
                                                  ref: C,
                                                  questIds: n,
                                                  containerWidth: A,
                                                  sectionIdentifier: s,
                                              })
                                            : (0, r.jsx)(lZ, {
                                                  questIds: n,
                                                  rowIndex: t,
                                                  sectionIdentifier: s,
                                                  questContent: re[s],
                                              }),
                                    ],
                                },
                                s,
                            );
                        })
                      : (0, r.jsxs)("div", {
                            className: l9.y7,
                            children: [
                                (0, r.jsx)(eq.D, {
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
function rn(e) {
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
function rl(e) {
    let { ref: t, ...s } = e;
    return (0, r.jsx)(rs, { ...s, waitForInitialFetch: !0, ScrollQueueComponent: rn, scrollQueueRef: t });
}
function rr(e) {
    let { ref: t, ...s } = e,
        n = (0, E.bG)([eL.A], () => eL.A.hasSucceededFetchingCurrentQuests),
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
        ? (0, r.jsx)(l_, {
              ...s,
              quests: n ? s.quests : [],
              excludedQuests: n ? s.excludedQuests : [],
              ref: a,
              isFetching: s.isFetching,
              hasFetched: !0,
          })
        : (0, r.jsx)(eI.y, { className: lv.u1 });
}
var ri = s(121894),
    ra = s(851936);
let ro = (0, en.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let s = t().logger ?? (0, ra.L)({ location: tD.rE.QUEST_HOME_DESKTOP });
        if (s.info === tk.tE || t().elapsed >= 6e4) return;
        let n = performance.now() - t().startTime;
        n > 6e4 && (n = 6e4);
        let l = { elapsed: n };
        (n - t().lastOutputLogTime > 1e3 &&
            (s.info(`QuestHome asset loading duration so far: ${n}ms`), (l.lastOutputLogTime = n)),
            null == t().logger && (l.logger = s),
            (0, ri.r)(() => e(l)));
    },
}));
var rc = s(516226),
    ru = s(620241);
function rd(e) {
    let { children: t, hasSearchResults: s } = e,
        { showDefaultBanner: n } = ep.C.useConfig({ location: tD.rE.QUEST_HOME_DEFAULT_BANNER });
    return n ? (0, r.jsx)("div", { className: o()(ru.iS, { [ru.R]: s }), children: t }) : null;
}
function rm(e) {
    let { children: t, onQuestCtaClick: s, questHomeHero: n, isLoadingQuestHomeHero: l, hasSearchResults: i } = e,
        { hasError: a, isLoading: c } = (0, eA.zT)(),
        u = null != n && !a,
        d = l || (u && c);
    return (0, r.jsxs)("div", {
        className: o()(ru.iS, { [ru.R]: i }),
        children: [
            d && (0, r.jsx)(s5, {}),
            !l && (u ? (0, r.jsx)(s6, { hero: n, isBannerLoading: c, onQuestCtaClick: s }) : t),
        ],
    });
}
var rE = s(613956),
    rh = s(604880),
    rx = s(318808);
function rg(e) {
    let { adCreativeIds: t } = e,
        s = i.useCallback(() => (0, so.zg)(t), [t]);
    return (0, r.jsxs)("div", {
        className: rE.MY,
        children: [
            (0, r.jsx)("img", { className: rE.Bg, src: rx.Ay, alt: "" }),
            (0, r.jsx)("div", { className: rE.r$, children: (0, r.jsx)("img", { src: rh, alt: "" }) }),
            (0, r.jsxs)("div", {
                className: rE.Nr,
                children: [
                    (0, r.jsx)(eq.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: rE.ky,
                        children: ea.intl.string(ea.t.GXmn57),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-md/normal",
                        className: rE.G3,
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
var rf = s(143592),
    rv = s(215130);
let rC = function (e) {
    let { matchingQuestIds: t } = e,
        s = (0, tJ.C)(),
        { useNewTile: n } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        { variant: l } = eM.Mk.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        a = i.useRef(null),
        c = l === eM.d.LARGE_MASK_MARGIN,
        u = n ? 12 : 20,
        d = lf(a, (0, ti.Hf)(s, c), u, 3);
    return (0, r.jsxs)(C.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: rv.kL,
        ref: a,
        children: [
            (0, r.jsxs)(eq.D, {
                variant: "heading-lg/medium",
                children: [ea.intl.string(ea.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, r.jsxs)(C.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: rv.y7,
                      children: [
                          (0, r.jsx)(rf.e, { alt: ea.intl.string(ea.t["Xe+fJM"]) }),
                          (0, r.jsxs)(C.B, {
                              direction: "vertical",
                              align: "center",
                              children: [
                                  (0, r.jsx)(eq.D, {
                                      variant: "heading-lg/medium",
                                      children: ea.intl.string(ea.t["Xe+fJM"]),
                                  }),
                                  (0, r.jsx)(eq.D, {
                                      variant: "heading-xs/medium",
                                      children: ea.intl.string(ea.t["Tc/Ndl"]),
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, r.jsx)("div", {
                      className: rv.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, ti.Hf)(s, c)}px`,
                          "--custom-quest-grid-gap": `${u}px`,
                      },
                      children:
                          null !== d &&
                          t.map((e, t) =>
                              n
                                  ? (0, r.jsx)(
                                        nL,
                                        {
                                            children: (0, r.jsx)(nJ, {
                                                eagerLoadAssets: !0,
                                                questId: e,
                                                questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                                contentPosition: t,
                                                rowIndex: Math.floor(t / d),
                                                className: o()(rv.d, rv.hS),
                                                sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                            }),
                                        },
                                        e,
                                    )
                                  : (0, r.jsx)(
                                        nR.Ay,
                                        {
                                            eagerLoadAssets: !0,
                                            questId: e,
                                            questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                            contentPosition: t,
                                            rowIndex: Math.floor(t / d),
                                            className: rv.d,
                                            sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                        },
                                        e,
                                    ),
                          ),
                  }),
        ],
    });
};
var rj = s(947079);
function r_() {
    let { enabled: e } = eM.Mk.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        { useNewLayoutWithSearch: t } = eM.aD.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: s } = (0, rj.V)();
    return e || t || s;
}
var rS = s(649852),
    rN = s.n(rS),
    rp = s(379078),
    rO = s(704554),
    rT = s(823784);
let rA = {
        searchType: rp.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(t0.Vq);
        },
        sortType: rp.r.JARO_WINKLER,
        throttleMs: 200,
    },
    rb = function () {
        let [e, t] = i.useState(""),
            [s, n] = i.useState(null),
            l = (0, E.yK)([eL.A], () =>
                (0, eT.mn)(Array.from(eL.A.quests.values()), { sortMethod: tD.kL.SUGGESTED }).map((e) => e.config),
            ),
            r = e.trim().toLowerCase(),
            a = "" !== r,
            o = i.useMemo(() => rN()(eB.gr, 1e3), []),
            c = i.useCallback(() => {
                o.cancel();
                let e = (0, rT.tv)();
                (null != e &&
                    (0, eB.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, rT.l6)());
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
                                  .filter(t0.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: s } = (0, rT.$N)();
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
        return ((0, rO.RT)(r, l, d, rA), { matchingQuestIds: s, query: e, setQuery: t, onSearchClose: u });
    };
var rI = s(877227),
    rR = s(839214);
let rH = Object.freeze({ tab: eT.NC.ALL }),
    rL = (0, rR.D)((e) => ({
        ...rH,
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
            (0, rI.pX)(n.toString());
        },
    }));
var rM = s(758836),
    rQ = s(613057);
let ry = i.createContext({});
function rU(e) {
    let { backdrop: t, banner: s, children: n, header: l, withFullBleedBanner: a = !1 } = e,
        { onScroll: o, scrollerRef: c } = i.useContext(ry);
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
                    (0, r.jsxs)(y.A, { className: ru.Jo, innerClassName: ru.FG, children: [!a && s, n] }),
                ],
            }),
        ],
    });
}
function rF(e) {
    let { selectedTab: t, onSelectTab: s, tabs: n, endContent: l } = e;
    return (0, r.jsx)(U.S, {
        selectedTabId: t,
        handleTransition: s,
        tabs: n,
        endContent: l,
        icon: x.QuestsIcon,
        keepToastsBelow: !0,
    });
}
function rD(e) {
    let { onLoadComplete: t, className: s, isVirtualCurrencyEnabled: n } = e,
        l = (0, E.bG)([S.Ay], () => S.Ay.useReducedMotion),
        a = (0, E.bG)([ef.A], () => ef.A.isFocused()),
        { ref: o, inViewport: c } = (0, lt.p)(),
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
        return (0, r.jsx)(eA._M, {
            id: "QuestHomeHeroBackground_bannerVideo",
            children: (n) =>
                (0, r.jsx)(I.A, {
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
    return (0, r.jsx)(eA._M, {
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
function rk(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: s } = e;
    return (0, r.jsxs)("div", {
        className: o()(ru.Tv, { [ru.lJ]: s }),
        children: [
            (0, r.jsx)(s1, {}),
            (0, r.jsx)("div", { className: o()(ru.nz, { [ru.ZZ]: s }) }),
            (0, r.jsx)(rD, {
                onLoadComplete: t,
                className: o()(ru.Fe, { [ru.H4]: s, [ru.Q8]: !s }),
                isVirtualCurrencyEnabled: s,
            }),
        ],
    });
}
function rP(e) {
    let { onAssetLoad: t } = e,
        { enabled: s } = eN.useConfig({ location: tD.rE.QUEST_HOME_DESKTOP }),
        n = !s,
        l = i.useCallback(() => {
            n ? window.open(eW.X7G.PAID_TERMS_ORBS) : window.open(eC.A.getArticleURL(eW.MVz.QUESTS_LEARN_MORE));
        }, [n]);
    return (0, r.jsx)(eK, {
        adContentId: n ? tD.yr : tD.uz,
        title: n ? ea.intl.format(ea.t.BCBIlp, {}) : ea.intl.format(ea.t.lmMBfy, {}),
        subtitle: n ? ea.intl.format(ea.t.U9FY0J, {}) : ea.intl.string(ea.t.oWCrBq),
        buttons: n
            ? (0, r.jsxs)(g.e, {
                  children: [
                      (0, r.jsx)(f.$, {
                          variant: "overlay-primary",
                          text: ea.intl.string(ea.t["3bdWzt"]),
                          onClick: () =>
                              (0, A.Cz)({
                                  tab: rM.G2.ORBS,
                                  analyticsLocations: [],
                                  analyticsSource: N.A.INTRO_TO_ORBS_QUEST_BANNER,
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
        background: (0, r.jsx)(rk, { onAssetLoad: t, isVirtualCurrencyEnabled: n }),
    });
}
let rq = function (e) {
    let { topLevelRoute: t } = e,
        s = eO.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        n = (0, c.zy)(),
        l = (0, c.W6)(),
        a = i.useMemo(() => new URLSearchParams(n.search).getAll(eT.L1.AD_CREATIVE_IDS), [n.search]),
        x = (d.Fr || d.v1) && a.length > 0,
        g = (0, E.bG)([T.A], () => T.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: v,
            tabs: S,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                s = rL.useField("tab"),
                n = (0, c.zy)(),
                l = (0, eT.p5)(),
                r = r_();
            i.useEffect(() => {
                rL.getState().initializeFromUrl(n.search, l);
            }, [n.search, l]);
            let a = i.useCallback((e) => {
                rL.getState().setTab(e);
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
                        ].filter(t0.Vq),
                    [t, l, r],
                ),
                selectedTab: s,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: I, setQuery: H, matchingQuestIds: L, onSearchClose: y } = rb(),
        { onScroll: U } = (0, Q.G)(),
        F = e_.A.getState().getUtmCurrentContext(),
        k = ro((e) => e.registerAssetLoad),
        P = i.useRef(F);
    (i.useEffect(() => {
        P.current = F;
    }),
        i.useEffect(() => {
            let { current: e } = P;
            (0, p.x)({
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
        (0, b.HU)({ location: ea.intl.string(ea.t.JALI2K) }),
        (0, eE.Ay)());
    let w = i.useRef(null),
        B = r_(),
        W = i.useRef(null),
        V = i.useCallback((e) => {
            W.current?.scrollToQuest(e);
        }, []),
        G = i.useMemo(() => ((0, ej.uJ)(n.hash) ? null : n.hash.substring(1)), [n.hash]),
        { questHomeHero: K, isLoading: $, confirmedEmpty: Y } = (0, D.lg)(a[0] ?? null),
        { showHeroPlaceholder: X } = (0, ep.x)(),
        J = i.useCallback(() => {
            ((0, ex.Y)({
                pageType: eW.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: eW.JJy.ORBS_BALANCE_MENU,
                ctaObject: eW.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, A.Cz)({ tab: rM.G2.ORBS, analyticsLocations: [], analyticsSource: N.A.ORBS_BALANCE_MENU }));
        }, []);
    (i.useEffect(() => {
        ((0, _.I)(eW.BVt.QUEST_HOME), (0, eh.d0)("quest_home"));
    }, []),
        i.useEffect(() => {
            M.trigger();
        }, []),
        i.useEffect(() => {
            if (x || null != g) return;
            let e = new URLSearchParams(n.search),
                s = e.get(eT.L1.TAB);
            if (s === eT.NC.PREVIEW_TOOL) {
                let t = e.get(eT.L1.QUEST_ID);
                O.A.openNativeAppModal("quests", eW.e$_.DEEP_LINK, {
                    type: rQ.XK.QUEST_PREVIEW_TOOL,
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
                    type: rQ.XK.QUEST_HOME,
                    params: { questId: (0, ej.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: s, adCreativeIds: i },
                });
            }
        }, [n.search, g, l.action, n.hash, t, x]),
        i.useEffect(() => {
            t && (0, R.Dr)(h.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let Z = i.useCallback(
            (e) => {
                (l.replace({ ...l.location, hash: void 0 }), w.current?.scrollToTop({ animate: !1 }), v(e), y());
            },
            [l, v, y],
        ),
        ee = i.useMemo(() => null != L && B, [L, B]),
        et = i.useMemo(() => ({ onAssetLoadComplete: k }), [k]),
        es = i.useMemo(() => ({ onScroll: U, scrollerRef: w }), [U, w]),
        en = $ && !X;
    return x
        ? (0, r.jsx)(rg, { adCreativeIds: a })
        : (0, r.jsx)(rc.M.Provider, {
              value: et,
              children: (0, r.jsx)(ry.Provider, {
                  value: es,
                  children: (0, r.jsx)("div", {
                      className: o()(ru.kL, { [ru.KY]: !t }),
                      children: (0, r.jsxs)(rU, {
                          backdrop: f === eT.NC.ALL && !ee && (0, r.jsx)(z, { hero: K }),
                          header: (0, r.jsx)(rF, {
                              selectedTab: f,
                              onSelectTab: Z,
                              tabs: S,
                              endContent: (0, r.jsxs)(C.B, {
                                  gap: 8,
                                  direction: "horizontal",
                                  align: "center",
                                  justify: "end",
                                  children: [
                                      B &&
                                          (0, r.jsx)(j.I, {
                                              query: I,
                                              onChange: H,
                                              placeholder: ea.intl.string(ea.t.y10TI2),
                                              onClear: y,
                                              size: "sm",
                                          }),
                                      (0, r.jsx)(eg.SS, {
                                          analyticsPage: eW.liQ.GLOBAL_DISCOVERY_QUESTS,
                                          cardAlignment: eg.cP.END,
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
                                  eA.y5,
                                  {
                                      source: tD.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: K?.id ?? null,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      children: Y
                                          ? (0, r.jsx)(rd, {
                                                hasSearchResults: ee,
                                                children: (0, r.jsx)(rP, { onAssetLoad: k }),
                                            })
                                          : (0, r.jsx)(rm, {
                                                onQuestCtaClick: V,
                                                hasSearchResults: ee,
                                                questHomeHero: K,
                                                isLoadingQuestHomeHero: $,
                                                children: (0, r.jsx)(rP, { onAssetLoad: k }),
                                            }),
                                  },
                                  K?.id,
                              ),
                          children: [
                              ee && null != L && (0, r.jsx)(rC, { matchingQuestIds: L }),
                              f === eT.NC.CLAIMED
                                  ? (0, r.jsx)(lw, { onSelectTab: Z, className: ee ? ru.R : void 0 })
                                  : f === eT.NC.PREVIEW_TOOL
                                    ? (0, r.jsx)(le, { className: ee ? ru.R : void 0 })
                                    : B
                                      ? (0, r.jsx)(s ? rl : rs, {
                                            waitForInitialFetch: s,
                                            className: ee ? ru.R : void 0,
                                            ref: W,
                                            deepLinkedQuestId: G,
                                            isLoadingQuestHomeHero: $,
                                        })
                                      : (0, r.jsxs)(r.Fragment, {
                                            children: [
                                                (0, r.jsx)(lA, { ref: W, GridComponent: s ? rr : l_ }),
                                                !ee && (0, r.jsx)(q, {}),
                                            ],
                                        }),
                          ],
                      }),
                  }),
              }),
          });
};
