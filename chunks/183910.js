let n;
(s.r(t), s.d(t, { default: () => rC }), s(323874), s(14289), s(35956));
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
    Q = s(688151);
let y = new I.E([], Q.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var L = s(899647),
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
function K(e) {
    let { hero: t } = e,
        s = G();
    return !(0, q.Tn)(t) || s ? null : (0, r.jsx)("div", { className: z.D, "aria-hidden": !0 });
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
var eh = s(62234),
    eE = s(210714),
    eg = s(318346),
    ex = s(435775),
    ef = s(531685),
    e_ = s(676279),
    ev = s(975571),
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
    eb = s(557637);
s(321073);
var eH = s(252313),
    eA = s(939249),
    eR = s(289873),
    eI = s(157695),
    eQ = s(438457),
    ey = s(144779),
    eL = s(122760),
    eM = s(914313),
    eU = s(760914),
    eF = s(18437),
    ek = s(574112),
    eD = s(415441),
    ew = s(280905),
    eP = s(139384),
    eq = s(821609),
    eB = s(534514),
    eW = s(770178),
    eV = s(561844),
    eG = s(652215),
    ez = s(691388);
function eK(e, t) {
    let { row_index: s, ...n } = (0, et.fF)(ee.uF.QUEST_HOME_HERO);
    (0, eV.Qg)({
        adContentId: e,
        adCreativeType: m.p.QUEST_HOME_HERO,
        event: t,
        properties: n,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO,
    });
}
let e$ = function (e) {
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
        x = (0, eW.w)(g, [], { fireOnMount: !0 }),
        f = i.useCallback(() => eK(t, eG.HAw.QUEST_HOVER), [t]),
        _ = i.useCallback(() => eK(t, eG.HAw.QUEST_HOVER_OFF), [t]);
    return (0, r.jsx)(eq.N, {
        theme: eG.NJ8.ONYX,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, r.jsx)("div", {
                "data-testid": "quest-home-hero-banner",
                className: o()(ez.iE, e, u),
                onMouseEnter: f,
                onMouseLeave: _,
                ref: (e) => {
                    ((x.current = e), "function" == typeof m ? m(e) : null != m && (m.current = e));
                },
                children: (0, r.jsxs)("div", {
                    className: ez.FG,
                    children: [
                        d,
                        (0, r.jsxs)(v.B, {
                            className: o()(ez.Qs, { [ez.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != s ? "space-between" : "end",
                            children: [
                                s,
                                (0, r.jsxs)(v.B, {
                                    className: ez.yp,
                                    gap: 16,
                                    children: [
                                        (0, r.jsxs)(v.B, {
                                            gap: 8,
                                            children: [
                                                (0, r.jsx)(eB.D, {
                                                    color: "text-strong",
                                                    variant: h,
                                                    className: ez.DD,
                                                    children: n,
                                                }),
                                                (0, r.jsx)(J.E, {
                                                    color: "text-strong",
                                                    variant: "body-md/normal",
                                                    className: ez.VA,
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
var eY = s(113597);
(s(134528), s(947204));
var eX = s(749401),
    eJ = s(635377),
    eZ = s.n(eJ),
    e0 = s(998304),
    e1 = s(515718);
let e2 = new (eZ())({ max: 50 });
var e4 = s(49491),
    e5 = s(454908),
    e6 = s(646514),
    e8 = s(169099),
    e3 = s(650809),
    e7 = s(48507),
    e9 = s(111159),
    te = s(717421),
    tt = s(559106),
    ts = s(516521);
s(775443);
var tn = s(535185),
    tl = s(408278),
    tr = s(548411),
    ti = s(554830),
    ta = s(321503),
    to = s(709245),
    tc = s(915850);
let tu = "data-scroll-target",
    td = `[${tu}]`,
    tm = { anchors: [], windowSizes: [] },
    th = '[role="button"]:not([tabindex="-1"]):not([aria-disabled="true"])',
    tE = { overflowX: "hidden" };
function tg(e, t, s) {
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
let tx = i.memo(function (e) {
    let {
            children: t,
            className: s,
            itemSelector: n = td,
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
        [I, Q] = i.useState(!0),
        [y, L] = i.useState([]),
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
                if (null == i || null == a || i.scrollWidth <= i.clientWidth) return tm;
                let o = Array.from(i.querySelectorAll(n));
                if (0 === o.length) return tm;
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
                        d.push((0, to.Rg)(i, o[e], a));
                        continue;
                    }
                    if (h === o.length - 1) break;
                    e > 0 && d.push((t + u(o[h])) / 2);
                }
                return m.length < 2 ? tm : (r || d.push(i.scrollWidth), { anchors: d, windowSizes: m });
            })({ scrollerRef: C, containerRef: T, itemSelector: n, pagingInset: D, singleStep: v });
            (U(t), L((t) => (t.length === e.length && t.every((t, s) => t === e[s]) ? t : e)));
        }, [D, n, v, L]),
        P = i.useCallback(() => {
            if (null == T.current || T.current?.clientWidth === 0) return Q(!0);
            Q(T.current?.clientWidth >= 1260);
        }, [T]),
        q = i.useCallback(
            function (e, t) {
                let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    n = C.current?.getScrollerNode();
                if (null == n || y.length < 2 || (null != f && !f(e * s))) return !1;
                let { currentIndex: l, scrollLefts: r } = tg(n, y, v),
                    i = v ? s : (M[l] ?? 1),
                    a = Math.max(0, Math.min(y.length - 1, l + e * i));
                return ((N.current = t), n.scrollTo({ left: r[a], behavior: F }), !0);
            },
            [F, y, M, v, f],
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
                    r = !v && y.length >= 2,
                    i = r ? D : G,
                    a = n.left + i - l.left,
                    o = l.right - (n.right - i);
                if (a <= 1 && o <= 1) return;
                N.current = et.pk.MANUAL;
                let c = a > 1 ? s.scrollLeft - a : s.scrollLeft + o;
                if (!r) return void s.scrollTo({ left: c, behavior: t });
                let { scrollLefts: u } = tg(s, y, v),
                    d = a > 1 ? u.findLast((e) => e <= c) : u.find((e) => e >= c);
                s.scrollTo({ left: d ?? c, behavior: t });
            },
            [G, D, y, v],
        );
    i.useImperativeHandle(x, () => ({ scrollBySteps: V, scrollCardIntoView: (e) => z(e, F) }), [V, z, F]);
    let K = i.useCallback(
            (e) => {
                let t = e.target;
                if (!t.matches(":focus-visible")) return;
                let s = t.closest(n);
                null != s && z(s, F);
            },
            [n, z, F],
        ),
        $ = i.useCallback(() => {
            let e = C.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = tg(e, y, v),
                s = N.current ?? et.pk.MANUAL;
            N.current = null;
            let n = O.current;
            O.current = e.scrollLeft;
            let l = e.scrollLeft > n ? et.VU.RIGHT : et.VU.LEFT,
                r = M[t] ?? 1;
            _?.({
                scrollingType: s,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [_, y, M, v]),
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
                    o = null == a ? null : a.matches(th) ? a : a.querySelector(th);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && z(a, "instant"));
            },
            [n, z],
        ),
        X = i.useCallback(() => {
            (k(), w(), P());
        }, [k, w, P]);
    (0, tn.g)(T, X, [], { fireOnMount: !0 });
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
        className: o()(s, tc.m7),
        ref: T,
        style: Z,
        children: [
            d &&
                (0, r.jsxs)("div", {
                    className: tc.rU,
                    children: [
                        (0, r.jsx)(tl.K, {
                            icon: tr.ArrowLargeLeftIcon,
                            variant: m,
                            onClick: () => W(-1, et.pk.ARROW),
                            disabled: !b,
                            "aria-label": ea.intl.string(ea.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, r.jsx)(tl.K, {
                            icon: ti.ArrowLargeRightIcon,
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
                            className: o()(tc.k9, tc.RW, { [tc.Q2]: b }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(tl.K, {
                                icon: tr.ArrowLargeLeftIcon,
                                variant: m,
                                onClick: () => W(-1, et.pk.ARROW),
                                disabled: !b,
                                "aria-label": ea.intl.string(ea.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: o()(tc.k9, tc.K3, { [tc.Q2]: A }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(tl.K, {
                                icon: ti.ArrowLargeRightIcon,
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
                    [tc.sF]: b && I && !E,
                    [tc.RC]: A && I && !E,
                    [tc.dJ]: b && E,
                    [tc.a8]: A && E,
                    [tc.Ni]: J && !b,
                    [tc.GA]: J && !A,
                }),
                children: (0, r.jsx)(ts.zC, {
                    ref: p,
                    orientation: "horizontal",
                    onScroll: k,
                    onScrollEnd: $,
                    onFocusCapture: K,
                    onKeyDown: Y,
                    style: u ? tE : void 0,
                    className: o()({ [tc.x2]: J, [tc.$o]: v }, tc.XG),
                    children: (0, r.jsxs)(ta.X.Provider, {
                        value: C,
                        children: [
                            t,
                            !v &&
                                y.map((e, t) =>
                                    (0, r.jsx)(
                                        "div",
                                        { "aria-hidden": !0, className: tc.fw, style: { insetInlineStart: `${e}px` } },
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
var tf = s(731355),
    t_ = s(621466),
    tv = s(805251),
    tj = s(406810),
    tC = s(628284),
    tS = s(65154),
    tp = s(687966),
    tN = s(155718),
    tO = s(496431),
    tT = s(640708),
    tb = s(287809),
    tH = s(5377),
    tA = s(927813),
    tR = s(541830),
    tI = s(971649),
    tQ = s(651892),
    ty = s(417404),
    tL = s(814793),
    tM = s(453384),
    tU = s(646764),
    tF = s(398025),
    tk = s(440703);
function tD(e) {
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
    let { topFade: r, bottomFade: a } = (0, te.z)({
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
var tw = s(221596),
    tP = s(818348),
    tq = s(499621);
function tB(e) {
    let [t, s] = i.useState(!1),
        n = i.useCallback(() => {
            t || (s(!0), e?.(!0));
        }, [t, e]),
        l = i.useCallback(() => {
            t && (s(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: n, onMouseLeave: l, onFocus: n, onBlur: l } };
}
function tW(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = i.useRef(null),
        { isHovering: a, hoverProps: c } = tB(
            i.useCallback(
                (e) => {
                    (0, eV.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eG.HAw.QUEST_HOVER : eG.HAw.QUEST_HOVER_OFF,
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
        (0, t_.vq)(e, HTMLVideoElement) && (a ? ((e.currentTime = 0), e.play().catch(tP.tE)) : e.pause());
    }, [a]);
    let { hoverSpring: u } = (0, te.z)({ hoverSpring: +!!a, config: $.config.gentle }),
        d = i.useCallback(() => {
            (0, ek._Q)(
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
    return (0, r.jsxs)(eA.D, {
        tag: "div",
        className: o()(tq.FW, tq.Bm),
        onClick: d,
        "aria-label": t.cta.buttonLabel,
        [tu]: !0,
        ...c,
        children: [
            (0, r.jsx)("div", {
                className: tq.Ve,
                children: (0, r.jsx)(eD.N, {
                    showVideo: !0,
                    assetRef: l,
                    imageAsset:
                        null != t.shelfImage
                            ? {
                                  asset: { url: t.shelfImage, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tq.pv, tq.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tq.pv, tq.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsx)($.animated.div, {
                className: tq.hn,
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
function tV(e) {
    let { hero: t, game: s, contentPosition: n, shelfImage: l, impressionRef: a } = e,
        c = i.useRef(null),
        { isHovering: u, hoverProps: d } = tB(
            i.useCallback(
                (e) => {
                    (0, eV.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eG.HAw.QUEST_HOVER : eG.HAw.QUEST_HOVER_OFF,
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
        (0, t_.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tP.tE)) : e.pause());
    }, [u]);
    let h = i.useCallback(() => {
            (0, ek._Q)(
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
        { scrollerRef: E, updateFadeEdges: g, maskImage: x } = tD(),
        _ = i.useMemo(() => {
            let e = null != s.firstReleaseDate ? new Date(s.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                n = s.genres.at(0);
            return [
                t,
                null != n ? (0, tR.du)(n) : null,
                s.getCompanyByRole(tN.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [s]),
        v = i.useMemo(() => _.length > 0, [_]);
    return (0, r.jsxs)(eA.D, {
        tag: "div",
        className: o()(tq.FW, tq.n7),
        onClick: h,
        [tu]: !0,
        ...d,
        children: [
            (0, r.jsx)("div", { className: tq.hu }),
            (0, r.jsx)("div", {
                className: tq.fQ,
                children: (0, r.jsx)(eD.N, {
                    showVideo: !0,
                    assetRef: c,
                    imageAsset:
                        null != l
                            ? {
                                  asset: { url: l, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: o()(tq.pv, tq.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: o()(tq.pv, tq.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, r.jsxs)("div", {
                className: tq.iq,
                children: [
                    (0, r.jsxs)("div", {
                        className: tq.o7,
                        children: [
                            (0, r.jsx)(eB.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: s.name,
                            }),
                            v &&
                                (0, r.jsx)("p", {
                                    className: tq.c9,
                                    children: _.map((e, t) =>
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
                                                    t < _.length - 1 && (0, r.jsx)(tT.A, { width: 3, height: 3 }),
                                                ],
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsx)($.animated.div, {
                        className: tq.hX,
                        style: { maskImage: x },
                        children: (0, r.jsx)(tt.vN, {
                            children: (0, r.jsx)(ts.Ch, {
                                ref: E,
                                className: o()(tq.hw, tq.d1),
                                onScroll: g,
                                fade: !u,
                                children: (0, r.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tq.W1,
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
function tG(e) {
    let { heroId: t, questId: s, contentPosition: n } = e,
        l = (0, eF.WS)(),
        r = i.useCallback(
            (e) => {
                l({
                    adContentId: t,
                    relatedQuestId: s,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    event: e ? eG.HAw.QUEST_HOVER : eG.HAw.QUEST_HOVER_OFF,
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
function tz(e) {
    let { heroId: t, questId: s, contentPosition: n, onQuestCtaClick: l } = e,
        { isHovering: r, hoverProps: a } = tG({ heroId: t, questId: s, contentPosition: n }),
        o = (0, tI.wW)();
    return {
        isHovering: r,
        hoverProps: a,
        handleClick: i.useCallback(() => {
            (l(s),
                (0, eQ.r)({
                    type: ey.F.CLICK_INTERNAL,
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
function tK(e) {
    let { heroId: t, quest: s, onQuestCtaClick: n, contentPosition: l, className: a } = e,
        c = i.useMemo(() => new Date(s.config.expiresAt), [s.config.expiresAt]),
        { days: u, hours: d, minutes: m, seconds: E } = (0, tO.A)(c, tA.A.Millis.MINUTE),
        g = i.useMemo(
            () =>
                (0, tH.uN)(
                    { days: u, hours: d, minutes: m, seconds: E },
                    { days: ea.t["Ux/De1"], hours: ea.t.Lzd5Ie, minutes: ea.t.odmpbP },
                ),
            [u, d, m, E],
        ),
        x = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        _ = i.useMemo(() => (0, ty.mq)(s.config, x), [s.config, x]),
        j = i.useMemo(() => {
            var e;
            return (
                (e = s.config),
                (function (e) {
                    switch (e.type) {
                        case tk.l.IN_GAME:
                            return ea.intl.string(ea.t["O/J2kr"]);
                        case tk.l.COLLECTIBLE:
                            return ea.intl.string(ea.t.Jg17Ut);
                        case tk.l.VIRTUAL_CURRENCY:
                            return ea.intl.string(ea.t.ElYQFS);
                        default:
                            return null;
                    }
                })((0, tQ.xv)(e)) ?? (0, ty.mq)(e, x)
            );
        }, [s.config, x]),
        { completedRatio: C, completedRatioDisplay: S } = (0, eT.O9)(s),
        p = i.useMemo(() => (0, ty.wo)(s.config, x), [s.config, x]),
        {
            isHovering: N,
            hoverProps: O,
            handleClick: T,
        } = tz({ heroId: t, questId: s.id, contentPosition: l, onQuestCtaClick: n }),
        { hoverSpring: b } = (0, te.z)({ hoverSpring: +!!N, config: $.config.gentle });
    return (0, r.jsxs)(eA.D, {
        tag: "div",
        className: o()(tq.FW, tq.$R, a),
        onClick: T,
        "aria-label": ea.intl.string(ea.t["th2+0j"]),
        [tu]: !0,
        ...O,
        children: [
            (0, r.jsx)("div", { className: tq.hu }),
            (0, r.jsxs)(v.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, r.jsx)(tv.E, { type: { text: j } }),
                    (0, r.jsx)($.animated.div, {
                        style: { opacity: (0, tF.a)(b.to([0, 1], [1, 0])) },
                        children: (0, r.jsx)(tv.E, { type: { text: g }, icon: tj.ClockIcon }),
                    }),
                ],
            }),
            (0, r.jsx)($.animated.div, {
                className: tq.Tr,
                style: { transform: b.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, r.jsx)(tM.A, {
                    percentComplete: C,
                    overlayText: N && null != p ? `${p}` : void 0,
                    size: 120,
                    children: (0, r.jsx)(tU.A, {
                        quest: s,
                        location: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: N,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, r.jsx)($.animated.div, {
                className: tq.tw,
                style: {
                    opacity: (0, tF.a)(b.to([0, 1], [1, 0])),
                    transform: b.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, r.jsxs)(v.B, {
                    gap: 4,
                    children: [
                        (0, r.jsx)(J.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tq.Ht,
                            children: _,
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
                                    className: tq.tv,
                                    children: [
                                        (0, r.jsx)(tC.CircleCheckIcon, {
                                            size: "xs",
                                            color: e6.A.colors.ICON_MUTED.css,
                                            className: tq.K3,
                                        }),
                                        (0, r.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tq.eA,
                                            children: s.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)(v.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tq.qB,
                                    children: [
                                        (0, tL.pv)(s.config) === tf.Z.VIDEO
                                            ? (0, r.jsx)(tS.CirclePlayIcon, {
                                                  size: "xs",
                                                  color: e6.A.colors.ICON_MUTED.css,
                                              })
                                            : (0, r.jsx)(tp.GameControllerIcon, {
                                                  size: "xs",
                                                  color: e6.A.colors.ICON_MUTED.css,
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
                className: tq.um,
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
var t$ = s(211824),
    tY = s(164900),
    tX = s(161005);
let tJ = [
    { key: "client-theme", icon: e3.PaintPaletteIcon, label: ei.default.TTUKuI },
    { key: "display-name-style", icon: e7.LettersIcon, label: ea.t.NEzEws },
    { key: "app-icon", icon: e9.ClydeIcon, label: ea.t.RPh2ou },
];
function tZ(e) {
    let { hero: t, contentPosition: s, impressionRef: n } = e,
        l = G(),
        { hoverProps: a } = tB(
            i.useCallback(
                (e) => {
                    (0, eV.Qg)({
                        adContentId: t.id,
                        adCreativeType: m.p.QUEST_HOME_HERO,
                        event: e ? eG.HAw.QUEST_HOVER : eG.HAw.QUEST_HOVER_OFF,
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
    let { topFade: E, bottomFade: g } = (0, te.z)({
            topFade: +!!u.top,
            bottomFade: +!!u.bottom,
            config: { ...$.config.gentle, duration: 100 },
        }),
        x = i.useCallback(() => {
            ((0, eQ.r)({
                type: ey.F.CLICK_INTERNAL,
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
        className: o()(tY.Nr, tX.Tp, { [tX.D7]: !l }),
        [tu]: !0,
        ...a,
        children: [
            (0, r.jsxs)("div", {
                className: tY.$_,
                children: [
                    (0, r.jsx)("div", { className: tY.qx }),
                    (0, r.jsx)(e8.r, { alt: "", ariaHidden: !0, width: 244, className: tY.yr }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: tY.Qs,
                children: [
                    (0, r.jsx)($.animated.div, {
                        className: tY.ns,
                        style: {
                            maskImage: (0, $.to)(
                                [E, g],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, r.jsx)(tt.vN, {
                            children: (0, r.jsx)(ts.zC, {
                                ref: c,
                                className: tY.zH,
                                onScroll: h,
                                children: (0, r.jsxs)(v.B, {
                                    gap: 20,
                                    children: [
                                        (0, r.jsxs)(v.B, {
                                            gap: 12,
                                            children: [
                                                (0, r.jsx)(eB.D, {
                                                    variant: "heading-xl/semibold",
                                                    color: "text-strong",
                                                    children: ea.intl.string(ei.default["fShp/D"]),
                                                }),
                                                (0, r.jsx)(J.E, {
                                                    variant: "body-sm/medium",
                                                    color: "text-default",
                                                    children: ea.intl.format(ei.default.lCtBoO, {
                                                        nonPremiumEndDate: t$.Fg,
                                                        premiumEndDate: t$.zv,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, r.jsx)(v.B, {
                                            gap: 8,
                                            children: tJ.map((e) => {
                                                let { key: t, icon: s, label: n } = e;
                                                return (0, r.jsxs)(
                                                    v.B,
                                                    {
                                                        direction: "horizontal",
                                                        align: "center",
                                                        gap: 8,
                                                        children: [
                                                            (0, r.jsx)(s, {
                                                                size: "refresh_sm",
                                                                color: e6.A.colors.ICON_DEFAULT.css,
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
let t0 = [0, 0.01];
var t1 = s(418842),
    t2 = s(129230),
    t4 = s(403362),
    t5 = s(856383);
let t6 = (0, eS.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var t8 = s(792620);
function t3(e, t, s) {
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
var t7 = s(531525),
    t9 = s(726356);
function se(e) {
    let { hero: t, shelfQuests: s, isBannerLoading: n, onQuestCtaClick: l } = e,
        a = (0, t1.C)(),
        { enabled: c } = t6.useConfig({ location: tw.rE.QUEST_HOME_DESKTOP }),
        u = (0, D.kV)(t),
        d = G(),
        h = c && !u,
        E = (function (e) {
            let [t, s] = i.useState(null),
                n = i.useContext(ta.X),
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
                        { root: n?.current?.getScrollerNode() ?? null, rootMargin: "-30px 0px 0px 0px", threshold: t0 },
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
                          .map((e) => (0, t8.xc)(e) ?? (0, t8._3)(e)?.at(0) ?? null)
                          .filter(t4.Vq)
                          .at(0) ?? null)
                    : null,
            [s, h],
        ),
        { isLoading: x, data: f, error: _ } = (0, e5.I)(g),
        j = (0, e4.A)(f),
        C = h && null != f && !j;
    i.useEffect(() => {
        h &&
            null != g &&
            null != _ &&
            (t2.default.track(eG.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: m.p.QUEST_HOME_HERO,
                application_ids: [g],
            }),
            t5.A.captureException(_, { tags: { source: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [h, _, t.id, g]);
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
                                      s = e2.get(`${e}-${t}`);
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
                                                      ? (s((0, e1.Sf)(l, t, 10)),
                                                        (l.onerror = null),
                                                        (l.onload = null),
                                                        (l = null))
                                                      : n("image is null");
                                              }),
                                              (l.src = e));
                                      })
                                  ).map((e) => {
                                      let [t, s, n] = e;
                                      return (0, e0.Ob)(t, s, n);
                                  });
                                  return (e2.set(`${e}-${t}`, n), n);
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
            i.useMemo(() => (null != S ? (0, eU.UX)(S, { format: "webp", width: 400, height: 600 }) : null), [S]),
            8,
        ),
        N = i.useMemo(() => (null == p ? null : (0, eX.Z)(p)), [p]),
        O = i.useMemo(() => {
            if (null != N)
                return {
                    "--custom-hero-shelf-scrim-gradient-start": N[0],
                    "--custom-hero-shelf-scrim-gradient-end": N[1],
                };
        }, [N]);
    return n || x
        ? (0, r.jsx)(st, { numShelfCards: s.length + 1, hasWideLeadingTile: c || u })
        : (0, r.jsx)("div", {
              ref: E,
              children: (0, r.jsx)(tx, {
                  className: o()(t9.vo, { [tX.vo]: u }),
                  overflowAmount: 25,
                  maskWidth: (0, to.Qm)(a),
                  maskMarginMultiplier: 0.75,
                  children: (0, r.jsxs)(v.B, {
                      className: t9.I2,
                      direction: "horizontal",
                      fullWidth: !1,
                      gap: 20,
                      style: O,
                      children: [
                          u &&
                              (0, r.jsx)(ew.Z, {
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
                                          children: (0, r.jsx)(tZ, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          !c &&
                              !u &&
                              (0, r.jsx)(ew.Z, {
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
                                          children: (0, r.jsx)(tW, { hero: t, contentPosition: 0, impressionRef: s }),
                                      }),
                              }),
                          C &&
                              (0, r.jsx)(ew.Z, {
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
                                          children: (0, r.jsx)(tV, {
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
                                  ew.Z,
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
                                              children: (0, r.jsx)(tK, {
                                                  heroId: t.id,
                                                  quest: e,
                                                  onQuestCtaClick: l,
                                                  contentPosition: s + 1,
                                                  className: u ? o()(tX.Tp, { [tX.D7]: !d }) : void 0,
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
function st(e) {
    let { numShelfCards: t, hasWideLeadingTile: s, leadingTileClassName: n = t9.E8 } = e,
        l = (0, t1.C)(),
        i = s ? Math.max(t, 3) : Math.max(t, 4);
    return (0, r.jsx)(tx, {
        className: t9.vo,
        overflowAmount: 25,
        maskWidth: (0, to.Qm)(l),
        maskMarginMultiplier: 0.75,
        children: (0, r.jsx)(v.B, {
            className: t9.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: i }).map((e, t) =>
                (0, r.jsx)("div", { className: o()(t7.m, t9.W_, { [n]: s && 0 === t }) }, t),
            ),
        }),
    });
}
var ss = s(451988),
    sn = s(366010),
    sl = s(736653),
    sr = s(262056),
    si = s(779106),
    sa = (((l = {}).LOCKED = "locked"), (l.CLAIMABLE = "claimable"), (l.CLAIMED = "claimed"), l);
function so(e) {
    let { isAllCompleted: t, isClaimed: s } = e;
    return s ? "claimed" : t ? "claimable" : "locked";
}
var sc = s(175248),
    su = s(321538),
    sd = s(334951),
    sm = s(379261),
    sh = s(328162),
    sE = s(866665),
    sg = s(194261),
    sx = s(318254),
    sf = s(947641),
    s_ = s(140735),
    sv = s(870273),
    sj = s(646917),
    sC = s(442734);
function sS(e) {
    let { reward: t, className: s } = e,
        n = (function (e) {
            switch (e.type) {
                case tk.l.REWARD_CODE:
                    return ea.intl.string(ea.t.Ciw3Z9);
                case tk.l.IN_GAME:
                    return ea.intl.string(ea.t["O/J2kr"]);
                case tk.l.COLLECTIBLE:
                    return ea.intl.string(ea.t.Jg17Ut);
                case tk.l.VIRTUAL_CURRENCY:
                    return ea.intl.string(ea.t.ElYQFS);
                default:
                    return null;
            }
        })(t);
    return null == n
        ? null
        : (0, r.jsx)("div", { className: s, children: (0, r.jsx)(tv.E, { type: { text: n }, variant: "primary" }) });
}
var sp = s(265872),
    sN = s(165862),
    sO = s(477782),
    sT = s(365199),
    sb = s(153229);
function sH(e) {
    return (0, h.bG)([tb.default], () => tb.default.getCurrentUser()?.isStaff() === !0)
        ? (0, r.jsx)(sA, { ...e })
        : null;
}
function sA(e) {
    let { heroId: t, className: s, onOpen: n, onClose: l } = e,
        a = (0, eY.c)(t),
        o = i.useRef(null);
    return a
        ? (0, r.jsx)(sp.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              onRequestOpen: n,
              onRequestClose: l,
              animation: sp.Y.Animation.NONE,
              renderPopout: (e) => {
                  let { closePopout: s } = e;
                  return (0, r.jsx)(sN.W, {
                      "data-menu-migrated": !0,
                      navId: "quest-series-reward-preview",
                      onClose: s,
                      onSelect: s,
                      "aria-label": ea.intl.string(ea.t.ogxXGq),
                      children: (0, r.jsx)(sO.rX, {
                          label: ea.intl.string(ea.t["Ape+mm"]),
                          children: (0, r.jsx)(sO.Dr, {
                              id: "reset-reward",
                              label: ea.intl.string(ea.t.btEz0m),
                              action: () => (0, sb.s6)(t),
                          }),
                      }),
                  });
              },
              children: (e) =>
                  (0, r.jsx)("div", {
                      ref: o,
                      className: s,
                      children: (0, r.jsx)(tl.K, {
                          ...e,
                          icon: sT.MoreHorizontalIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": ea.intl.string(ea.t["Ape+mm"]),
                      }),
                  }),
          })
        : null;
}
var sR = s(926304),
    sI = s(869431);
function sQ(e) {
    let { claimState: t, totalCount: s, isClaiming: n, onClick: l } = e;
    switch (t) {
        case sa.CLAIMED:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "secondary",
                onClick: l,
                text: ea.intl.string(ea.t.vTgCWx),
            });
        case sa.CLAIMABLE:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "expressive",
                icon: sh.LockUnlockedIcon,
                loading: n,
                onClick: l,
                text: ea.intl.string(ea.t.cfY4PE),
            });
        case sa.LOCKED:
            return (0, r.jsx)(sE.m, {
                text: ea.intl.formatToPlainString(ea.t.DHHjEO, { count: s }),
                position: "top",
                tag: "div",
                asContainer: !0,
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    disabled: !0,
                    variant: "expressive",
                    icon: sg.LockIcon,
                    text: ea.intl.string(ea.t.cfY4PE),
                }),
            });
    }
}
let sy = i.memo(function (e) {
    let { quest: t, useQuestName: s, isCompleted: n, onClick: l } = e,
        a = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        c = (0, ty.wo)(t.config, a),
        { completedRatio: u, completedRatioDisplay: d } = (0, eT.O9)(t),
        m = (0, eT.fc)(t),
        E = (0, sv.mU)({
            quest: t,
            taskDetails: m,
            location: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
            withoutMarkdown: !0,
        }),
        g = s ? t.config.messages.questName : E,
        [x, f] = i.useState(!1),
        [_, v] = i.useState(!1),
        j = x || _,
        C =
            null != c
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(sx.OrbsIcon, { size: "xxs", color: "currentColor" }),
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
                      className: sR.eI,
                      children: (0, ty.mq)(t.config, a),
                  });
    return (0, r.jsxs)(eA.D, {
        className: o()(sR.W0, sI.nM),
        "data-marquee-active": _,
        onClick: () => l(t.id),
        onMouseEnter: () => f(!0),
        onMouseLeave: () => f(!1),
        onFocus: () => v(!0),
        onBlur: () => v(!1),
        children: [
            (0, r.jsx)("div", {
                className: o()(sR.Sb, { [sR.Gt]: n && !j }),
                children: (0, r.jsx)(tM.A, {
                    size: 41,
                    style: "small",
                    percentComplete: u,
                    overlayText: j ? d : void 0,
                    overlayTextVariant: "body-xs/medium",
                    children: (0, r.jsxs)("div", {
                        className: sR.LL,
                        children: [
                            (0, r.jsx)(tU.A, {
                                quest: t,
                                location: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                autoplay: !1,
                                fullWidth: !0,
                            }),
                            n &&
                                (0, r.jsx)("div", {
                                    className: sR.Nd,
                                    children: (0, r.jsx)(sf.CheckmarkLargeBoldIcon, {
                                        size: "xs",
                                        color: e6.A.colors.STATUS_POSITIVE,
                                    }),
                                }),
                        ],
                    }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: sR.HG,
                children: [
                    (0, r.jsx)("div", {
                        className: sR.Oj,
                        children: (0, r.jsx)(sm.r, { variant: "body-sm/medium", children: g }),
                    }),
                    n
                        ? (0, r.jsxs)("div", {
                              className: sR.Ki,
                              "data-interacting": j,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: o()(sR.d1, sR.c3),
                                      "aria-hidden": j,
                                      children: (0, r.jsx)(J.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: ea.intl.string(ea.t.vlGTLf),
                                      }),
                                  }),
                                  (0, r.jsx)("div", { className: o()(sR.d1, sR.tN), "aria-hidden": !j, children: C }),
                              ],
                          })
                        : (0, r.jsx)("div", { className: sR.d1, children: C }),
                ],
            }),
        ],
    });
});
function sL(e) {
    let { hero: t, series: s, onTaskClick: n, onClaimClick: l } = e,
        a = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        c = t.features.includes(sd.v.REWARDED_QUEST_SERIES_CHECKLIST_BRANDING),
        { rewardQuest: u } = s,
        d = (0, ty.wo)(u.config, a),
        m = (0, sj.z)(),
        E = (0, eT.SD)(u, m),
        g = u.config.rewardsConfig.rewards.at(0),
        x = null != g ? (0, ty.mq)(u.config, a) : null,
        f = so(s),
        { isHovering: _, hoverProps: j } = tG({ heroId: t.id, contentPosition: 0 }),
        [C, S] = i.useState(!1),
        { scrollerRef: p, updateFadeEdges: N, maskImage: O } = tD(s.quests.length);
    return (0, r.jsxs)("div", {
        className: o()(sR.Nr, { [sR.$_]: 2 === s.quests.length }),
        ...j,
        children: [
            (0, r.jsxs)("div", {
                className: sR.Kg,
                children: [
                    null != g && (0, r.jsx)(sS, { reward: g, className: sR.b7 }),
                    (0, r.jsxs)(v.B, {
                        align: "center",
                        justify: "center",
                        gap: 16,
                        className: sR.IP,
                        children: [
                            (0, r.jsx)(sE.m, {
                                text: ea.intl.string(ea.t.mNK32X),
                                position: "top",
                                children: (0, r.jsx)("div", {
                                    className: sR.Aj,
                                    children: (0, r.jsx)(sr.A, {
                                        current: s.completedCount,
                                        target: s.totalCount,
                                        strokeWidth: 4,
                                        children: (0, r.jsxs)("div", {
                                            className: sR.Du,
                                            children: [
                                                (0, r.jsx)(tU.A, {
                                                    quest: u,
                                                    location: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                                    questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    className: sR.x6,
                                                    autoplay: _,
                                                    fullWidth: !0,
                                                }),
                                                (0, r.jsx)("div", {
                                                    className: sR.B1,
                                                    children: (0, r.jsx)(J.E, {
                                                        variant: "body-lg/medium",
                                                        color: "text-strong",
                                                        className: sR.sh,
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
                                className: sR.zN,
                                children: [
                                    (0, r.jsxs)(v.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 4,
                                        wrap: !0,
                                        children: [
                                            null != d &&
                                                (0, r.jsx)(sx.OrbsIcon, {
                                                    size: "xs",
                                                    color: e6.A.colors.TEXT_STRONG,
                                                    "aria-hidden": !0,
                                                }),
                                            (0, r.jsx)(J.E, {
                                                variant: "body-md/semibold",
                                                color: "text-strong",
                                                lineClamp: 2,
                                                className: sR.Ht,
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
                                                                  (0, r.jsx)(s_.A, { children: x }),
                                                              ],
                                                          })
                                                        : x,
                                            }),
                                            E &&
                                                (0, r.jsx)(sC.e, {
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
                                            f === sa.CLAIMED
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
                        children: (0, r.jsx)(sQ, {
                            claimState: f,
                            totalCount: s.totalCount,
                            isClaiming: s.isClaiming,
                            onClick: l,
                        }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: sR.Qw,
                children: [
                    (0, r.jsxs)("div", {
                        className: sR.J8,
                        children: [
                            (0, r.jsx)(v.B, {
                                gap: 8,
                                fullWidth: !1,
                                padding: { left: 24, right: 24 },
                                className: sR.Uy,
                                children: (0, r.jsx)(eB.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: ea.intl.format(ea.t.YUUS6I, { count: s.totalCount }),
                                }),
                            }),
                            (0, r.jsx)(sH, {
                                heroId: t.id,
                                className: o()(sR.sr, { [sR.e$]: _ || C }),
                                onOpen: () => S(!0),
                                onClose: () => S(!1),
                            }),
                        ],
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        className: sR.C7,
                        children: ea.intl.string(ea.t.tXrSEX),
                    }),
                    (0, r.jsx)($.animated.div, {
                        className: sR.Ue,
                        style: { maskImage: O },
                        children: (0, r.jsx)(ts.Ch, {
                            ref: p,
                            className: o()(sR.ig, tq.d1),
                            onScroll: N,
                            fade: !_,
                            children: (0, r.jsx)(v.B, {
                                gap: 16,
                                fullWidth: !1,
                                padding: { top: 4, left: 24, right: 24, bottom: 16 },
                                children: s.quests.map((e, t) =>
                                    (0, r.jsx)(
                                        sy,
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
var sM = s(409626),
    sU = s(270045),
    sF = s(614972),
    sk = s(742070),
    sD = s(443541),
    sw = s(743368),
    sP = s(452411),
    sq = s(79545);
function sB(e) {
    let { quest: t, questContent: s, sourceQuestContent: n, contentPosition: l } = e,
        i = (0, sq.Pd)(t),
        a = (0, h.bG)([eL.A], () => i === sq.UA.UNENROLLED && null != eL.A.questEnrollmentBlockedUntil, [i]),
        o = !(0, t8.no)(t) || ![sq.UA.ENROLLED, sq.UA.UNENROLLED, sq.UA.INCOMPLETE].includes(i),
        c = i === sq.UA.EXPIRED || i === sq.UA.EXPIRED_CLAIMED || (i === sq.UA.CLAIMED && (0, t8.GL)(t)),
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
                    : (0, r.jsx)(sE.m, {
                          text: ea.intl.string(ea.t.LLLLPD),
                          position: "top",
                          align: "center",
                          ariaHidden: !0,
                          children: (0, r.jsx)(tl.K, {
                              variant: "secondary",
                              icon: sw.LinkExternalMediumIcon,
                              "aria-label": ea.intl.string(ea.t.LLLLPD),
                              onClick: u,
                          }),
                      })),
            !c &&
                !a &&
                (0, r.jsx)(sP.A, {
                    quest: t,
                    surface: sq.V3.QUEST_HOME_SERIES_SHELF_TILE,
                    analyticsCtxQuestContent: s,
                    analyticsCtxSourceQuestContent: n,
                    analyticsCtxQuestContentPosition: l,
                }),
            a &&
                (0, r.jsx)(f.$, {
                    variant: "primary",
                    text: ea.intl.string(ea.t.vY9GgG),
                    onClick: () => (0, su.m6)(t, s, n),
                }),
        ],
    });
}
var sW = s(875228);
let sV = { width: 300, height: 130 };
function sG(e) {
    let [t, s] = i.useState(0),
        n = i.useCallback((e) => {
            s(e.target.clientHeight);
        }, []);
    return ((0, tn.g)(e, n, [], { fireOnMount: !0 }), t);
}
function sz(e) {
    let { quest: t, contentPosition: s, isHovering: n, hoverProps: l, visibilityRef: a } = e,
        c = t.userStatus?.completedAt != null,
        u = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        d = i.useMemo(() => (0, ty.mq)(t.config, u), [t.config, u]),
        { completedRatio: m, completedRatioDisplay: E } = (0, eT.O9)(t),
        g = i.useMemo(() => (0, eU.tW)(t, eU.fY.HERO_IMAGE), [t]),
        x = i.useMemo(() => (0, eU.tW)(t, eU.fY.HERO_VIDEO), [t]),
        f = i.useRef(null),
        _ = (0, sv.A9)(
            t,
            ee.uF.QUEST_HOME_HERO_SHELF,
            tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sM.GameProfileSources.QuestHome,
            f,
        ),
        j = (0, sj.z)(),
        C = (0, eT.SD)(t, j),
        [S, p] = i.useState(!1),
        [N, O] = i.useState(!1),
        T = i.useCallback(() => O(!0), []),
        b = i.useCallback(() => O(!1), []),
        H = (0, sF.c)({ onMenuOpen: T, onMenuClose: b }),
        A = n || S || N,
        [R, I] = i.useState(!1),
        Q = i.useRef(null),
        y = sG(Q),
        L = A ? 0.6 : 1,
        M = y > 0 ? Math.max(0.3, Math.min(L, y / 120)) : L,
        U = i.useRef(null),
        F = sG(U);
    return (0, r.jsxs)("div", {
        ref: (e) => {
            a.current = e;
        },
        className: o()(sW.Nr, { [sW.uH]: A }),
        ...l,
        children: [
            (0, r.jsx)("div", {
                className: sW.vK,
                "aria-hidden": !0,
                children: (0, r.jsx)(eD.N, {
                    imageAsset: { asset: g, assetId: "QuestSeriesShelfCard", alt: "", className: sW._e },
                    videoAsset:
                        null != x
                            ? { asset: x, assetId: "QuestSeriesShelfCard_heroAnimated", className: sW.AI }
                            : void 0,
                    showVideo: A,
                    imageSize: sV,
                }),
            }),
            (0, r.jsx)("div", { className: sW.Am, "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: sW.qS, children: (0, r.jsx)(sk.Q, { quest: t }) }),
            (0, r.jsx)("div", {
                className: o()(sW.MK, { [sW.q_]: A }),
                children: (0, r.jsx)(sU.C, {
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
                        (0, r.jsx)(tl.K, {
                            ...e,
                            icon: sT.MoreHorizontalIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            "aria-label": ea.intl.string(ea.t.DEoVWZ),
                        }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: sW.rf,
                children: [
                    (0, r.jsx)("div", {
                        ref: Q,
                        className: sW.Q8,
                        children: (0, r.jsx)("div", {
                            className: sW.f2,
                            style: { transform: `scale(${M})` },
                            onMouseEnter: () => I(!0),
                            onMouseLeave: () => I(!1),
                            children: (0, r.jsx)(tM.A, {
                                percentComplete: m,
                                size: 120,
                                overlayText: R ? E : void 0,
                                overlayTextVariant: "heading-xxl/medium",
                                children: (0, r.jsxs)("div", {
                                    className: sW.CZ,
                                    children: [
                                        (0, r.jsx)(tU.A, {
                                            quest: t,
                                            location: tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                            questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                            autoplay: A,
                                            fullWidth: !0,
                                        }),
                                        c &&
                                            (0, r.jsx)("div", {
                                                className: sW.in,
                                                children: (0, r.jsx)(sf.CheckmarkLargeBoldIcon, {
                                                    size: "md",
                                                    color: e6.A.colors.STATUS_POSITIVE,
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
                        className: o()(sW.gO, sW.t$),
                        "aria-hidden": A,
                        children: t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)(v.B, {
                        className: sW.oV,
                        direction: "horizontal",
                        gap: 4,
                        align: "center",
                        fullWidth: !1,
                        children: [
                            (0, ty.ks)(t.config) &&
                                (0, r.jsx)(sx.OrbsIcon, { size: "xs", color: e6.A.colors.TEXT_STRONG.css }),
                            (0, r.jsx)(J.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                className: sW.gO,
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        ref: f,
                        className: sW._c,
                        style: { "--custom-series-tile-reveal-height": `${F + 8}px` },
                        children: (0, r.jsxs)("div", {
                            ref: U,
                            className: sW.rL,
                            children: [
                                (0, r.jsx)(J.E, {
                                    variant: "body-xs/medium",
                                    color: "text-muted",
                                    className: sW.h_,
                                    children: _,
                                }),
                                (0, r.jsxs)(v.B, {
                                    className: sW.J5,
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
                                                    (0, r.jsx)(tT.A, {
                                                        width: 3,
                                                        height: 3,
                                                        color: e6.A.colors.TEXT_MUTED.css,
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: sW.HL,
                                                        children: (0, r.jsx)(sD.f, {
                                                            questId: t.id,
                                                            orbMultiplierEligibility: j,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    className: sW.R$,
                                    children: (0, r.jsx)(sF.q.Provider, {
                                        value: H,
                                        children: (0, r.jsx)(sB, {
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
function sK(e) {
    let { heroId: t, quest: s, contentPosition: n } = e,
        { isHovering: l, hoverProps: i } = tz({ heroId: t, questId: s.id, contentPosition: n, onQuestCtaClick: tP.tE });
    return (0, r.jsx)(ew.R, {
        questOrQuests: s,
        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
        questContentPosition: n,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
        children: (e) =>
            (0, r.jsx)(sz, { quest: s, contentPosition: n, isHovering: l, hoverProps: i, visibilityRef: e }),
    });
}
var s$ = s(288613),
    sY = s(51551);
let sX = 4 * tA.A.Millis.SECOND,
    sJ = "checklist";
function sZ(e) {
    let { endsAt: t } = e,
        s = i.useMemo(() => new Date(t), [t]),
        { days: n, hours: l } = (0, tO.A)(s, tA.A.Millis.MINUTE),
        a =
            n > 0
                ? ea.intl.formatToPlainString(ea.t["TuX+HW"], { days: n })
                : ea.intl.formatToPlainString(ea.t.jvorWm, { hours: Math.max(l, 1) });
    return (0, r.jsx)(tv.E, { type: { text: a }, icon: tj.ClockIcon, variant: "expressive" });
}
function s0(e) {
    let { series: t, onClick: s } = e,
        { rewardQuest: n } = t,
        l = (0, si.l)(n.config, tw.rE.QUEST_HOME_HERO_SHELF_DESKTOP),
        a = i.useMemo(() => {
            let e = (0, eU.tW)(n, eU.fY.REWARD, void 0, void 0, l);
            return e.isAnimated ? (0, eU.WV)(e.url) : e.url;
        }, [n, l]);
    return (0, r.jsx)(eA.D, {
        className: sY.b2,
        "aria-label": ea.intl.string(ea.t.mNK32X),
        onClick: s,
        children: (0, r.jsx)("div", {
            className: sY.Z$,
            children: (0, r.jsx)(sr.A, {
                current: t.completedCount,
                target: t.totalCount,
                strokeWidth: 9,
                segmentGap: 8,
                children: (0, r.jsx)("div", {
                    className: sY.Q$,
                    children:
                        null != a &&
                        (0, r.jsx)(eb._M, {
                            id: "QuestHomeSeriesShelf_headerReward",
                            children: (e) => (0, r.jsx)("img", { ref: e, src: a, alt: "", className: sY.rl }),
                        }),
                }),
            }),
        }),
    });
}
function s1(e) {
    let { hero: t, series: s, onTaskClick: n } = e,
        l = (0, tI.wW)(),
        a = (0, eT.Hv)(),
        o = i.useCallback(
            (e, t) => {
                ((0, eQ.r)({
                    type: ey.F.CLICK_INTERNAL,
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
            let e = so(s) === sa.CLAIMED,
                n = a && !e;
            if (
                ((0, eQ.r)({
                    type: ey.F.CLICK_INTERNAL,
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
                return void (0, su.FS)();
            let r = tb.default.getCurrentUser(),
                i = (0, ty.ks)(s.rewardQuest.config) ? r?.verified === !0 : r?.hasVerifiedEmailOrPhone() === !0;
            if (!e && !i) return void (0, sc.E)();
            let o = eI.A.getQuestHomeHero();
            (0, su.Ky)({ hero: o?.id === t.id ? o : t });
        }, [t, s, l, a]);
    return (0, r.jsx)(sL, { hero: t, series: s, onTaskClick: o, onClaimClick: c });
}
function s2(e) {
    let { isHighlighted: t, isDimmed: s, highlightAnimationProgress: n, highlightCount: l, ref: a, children: c } = e,
        u = i.useMemo(() => t3(t, s, n), [t, s, n]);
    return (0, r.jsxs)($.animated.div, {
        ref: a,
        className: o()(sY.Nr, { [s$.XB]: t, [sY.Gh]: t }),
        style: u,
        [tu]: !0,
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
function s4(e) {
    let { hero: t, series: s, isBannerLoading: n } = e,
        l = (0, t1.C)(),
        a = (0, sl.Ay)(),
        c = a === eG.NJ8.DARK || a === eG.NJ8.ASH,
        u = (0, to.Qm)(l),
        d = i.useRef(null),
        h = i.useRef(new Map()),
        [E, g] = i.useState(null),
        [x, f] = i.useState(0),
        [{ highlightAnimationProgress: _ }, j] = (0, te.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: sX },
        })),
        [C] = i.useState(() => new ss.Ep());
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
                    C.start(sX, () => g(null)));
            },
            [j, C],
        ),
        N = i.useCallback(() => p(sJ), [p]),
        O = (function (e) {
            switch (e) {
                case tk.l.REWARD_CODE:
                    return ea.intl.string(ea.t.UvvTv6);
                case tk.l.COLLECTIBLE:
                    return ea.intl.string(ea.t.nWBLJi);
                case tk.l.VIRTUAL_CURRENCY:
                    return ea.intl.string(ea.t["br9VB+"]);
                default:
                    return null;
            }
        })(s.rewardsConfig.rewards.at(0)?.type),
        T = s.rewardQuest.config,
        b = T.cosponsorMetadata?.name ?? T.messages.gamePublisher;
    return n
        ? (0, r.jsx)(st, {
              numShelfCards: s.quests.length + 1,
              hasWideLeadingTile: !0,
              leadingTileClassName: o()(sY.Ye, { [sY.Fr]: 2 === s.quests.length }),
          })
        : (0, r.jsxs)("div", {
              className: o()(sY.kL, { [sY.iY]: (0, sn.q)(a), [sY.gi]: c }),
              children: [
                  (0, r.jsxs)("div", {
                      className: sY.wx,
                      children: [
                          (0, r.jsx)(s0, { series: s, onClick: N }),
                          (0, r.jsxs)("div", {
                              className: sY.qd,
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
                                          className: sY.XD,
                                          children: O,
                                      }),
                              ],
                          }),
                          (0, r.jsx)("div", { className: sY.b4, children: (0, r.jsx)(sZ, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, r.jsx)(tx, {
                      controlRef: d,
                      overflowAmount: 25,
                      maskWidth: u,
                      maskMarginMultiplier: 0.75,
                      arrowVariant: "secondary",
                      edgeFade: !0,
                      children: (0, r.jsxs)(v.B, {
                          className: t9.I2,
                          direction: "horizontal",
                          fullWidth: !1,
                          gap: 20,
                          padding: { left: 16, right: 16 },
                          children: [
                              (0, r.jsx)(ew.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e) =>
                                      (0, r.jsx)(s2, {
                                          isHighlighted: E === sJ,
                                          isDimmed: null != E && E !== sJ,
                                          highlightAnimationProgress: _,
                                          highlightCount: x,
                                          ref: (t) => {
                                              ((e.current = t),
                                                  null != t ? h.current.set(sJ, t) : h.current.delete(sJ));
                                          },
                                          children: (0, r.jsx)(s1, { hero: t, series: s, onTaskClick: p }),
                                      }),
                              }),
                              s.quests.map((e, s) =>
                                  (0, r.jsx)(
                                      ew.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: m.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: s + 1,
                                          sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          children: (n) =>
                                              (0, r.jsx)(s2, {
                                                  isHighlighted: E === e.id,
                                                  isDimmed: null != E && E !== e.id,
                                                  highlightAnimationProgress: _,
                                                  highlightCount: x,
                                                  ref: (t) => {
                                                      ((n.current = t),
                                                          null != t ? h.current.set(e.id, t) : h.current.delete(e.id));
                                                  },
                                                  children: (0, r.jsx)(sK, {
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
var s5 = s(74498);
function s6(e) {
    let { showHexagonCampaignOverlay: t = !1 } = e;
    return (0, r.jsx)("div", {
        className: o()(s5.Np, { [s5.Zv]: t }),
        children: t && (0, r.jsx)("div", { className: s5.hl }),
    });
}
function s8(e) {
    let { heroImage: t, heroVideo: s } = e,
        n = i.useRef(null);
    (0, eP.A)(n);
    let l = i.useMemo(() => (null != s ? (0, eU.WV)(s) : null) ?? t, [s, t]);
    return (0, r.jsx)(eb._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, r.jsx)(eD.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: n,
                imageAsset: {
                    alt: "",
                    className: s5.LY,
                    asset: { url: l, mimetype: (0, eU.vm)(l), isAnimated: !1 },
                    assetId: l,
                },
                videoAsset: {
                    alt: "",
                    className: s5.LY,
                    asset: { url: s, mimetype: (0, eU.vm)(s), isAnimated: !0 },
                    assetId: s,
                },
            }),
    });
}
function s3(e) {
    let { heroImage: t, heroVideo: s, showHexagonCampaignOverlay: n } = e;
    return null == s
        ? (0, r.jsxs)("div", {
              className: s5.Tv,
              children: [
                  (0, r.jsx)(s6, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", {
                      className: s5.LO,
                      children: (0, r.jsx)(eb._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, r.jsx)("img", { ref: e, className: s5.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s5.LO, s5.jx, s5.hw),
                      children: (0, r.jsx)("img", { className: s5.LY, src: t, alt: "" }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(s5.LO, s5.jx, s5.Co),
                      children: (0, r.jsx)("img", { className: s5.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: s5.Tv,
              children: [
                  (0, r.jsx)(s6, { showHexagonCampaignOverlay: n }),
                  (0, r.jsx)("div", { className: s5.LO, children: (0, r.jsx)(s8, { heroImage: t, heroVideo: s }) }),
              ],
          });
}
function s7(e) {
    let { hero: t, hasFetchedQuests: s, hasNoAccessibleQuests: n } = e,
        l = (0, eF.WS)(),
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
                    event: eG.HAw.QUEST_HOME_HERO_MISSING_QUESTS,
                    properties: { missing_quest_ids: e },
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                }));
        }, [s, n, t.id, t.questIds, l]),
        null
    );
}
let s9 = new Set();
function ne(e) {
    let { hero: t, hasFetchedQuests: s } = e,
        n = (0, h.bG)([eL.A], () => eL.A.quests),
        l = (0, h.bG)([eL.A], () => eL.A.isFetchingCurrentQuests),
        r = (0, h.bG)([eI.A], () => eI.A.getAdDecisionsForPlacement(eH.p.QUEST_HOME_BANNER_DESKTOP)[0]),
        a = (0, eF.WS)();
    return (
        i.useEffect(() => {
            if (!s || l || r?.creative?.type !== m.p.QUEST_HOME_HERO || r.creative.questHomeHero.id !== t.id) return;
            let e = r.adDecisionData?.decision_id;
            if (null == e || 0 === e.length || s9.has(e)) return;
            (s9.size >= 5 && s9.clear(), s9.add(e));
            let i = t.questIds ?? [],
                o = [],
                c = [];
            for (let e of i) n.has(e) ? o.push(e) : c.push(e);
            a({
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                event: eG.HAw.QUEST_HOME_HERO_QUESTS_COUNT,
                properties: {
                    expected_quest_ids: i,
                    present_quest_ids: o,
                    missing_quest_ids: c,
                    expected_quest_count: i.length,
                    present_quest_count: o.length,
                    missing_quest_count: c.length,
                },
                sourceQuestContent: ee.uF.QUEST_HOME_HERO,
            });
        }, [t, s, l, n, r, a]),
        null
    );
}
function nt(e) {
    let { hero: t, onQuestCtaClick: s, isBannerLoading: n } = e,
        l = (0, h.bG)([eL.A], () => eL.A.quests),
        a = (0, h.bG)([eL.A], () => eL.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, eT.t9)(t),
        d = (0, eT.L0)(t),
        { dismissQuestHomeHeroContent: E } = (0, eY.I)();
    i.useEffect(() => {
        E();
    }, [E]);
    let g = i.useMemo(() => t.questIds?.filter((e) => l.has(e)) ?? [], [l, t.questIds]),
        _ = g[0],
        { enabled: j } = eM.Ay.useConfig({ location: tw.rE.QUEST_HOME_HERO });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ew.Z, {
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                questContent: ee.uF.QUEST_HOME_HERO,
                sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                children: (e, l) =>
                    (0, r.jsxs)("div", {
                        className: s5.vN,
                        children: [
                            (0, r.jsx)(s7, { hero: t, hasFetchedQuests: a, hasNoAccessibleQuests: 0 === g.length }),
                            (0, r.jsx)(ne, { hero: t, hasFetchedQuests: a }),
                            (0, r.jsx)(e$, {
                                ref: (t) => {
                                    e.current = n ? null : t;
                                },
                                adContentId: t.id,
                                className: o()({ [s5.lX]: n, [s5.UI]: null != d }),
                                topContent: (0, r.jsxs)(v.B, {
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
                                                        className: s5.wm,
                                                    }),
                                            }),
                                        (0, r.jsx)(J.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: s5.yu,
                                            children: ea.intl.string(ea.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    j &&
                                    (0, r.jsx)(eA.D, {
                                        tag: "div",
                                        className: s5.fj,
                                        "aria-label": t.cta.buttonLabel,
                                        onClick: () => {
                                            (0, ek._Q)(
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
                                                (0, ek._Q)(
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
                                            null != _ &&
                                            (0, r.jsx)(f.$, {
                                                onClick: () => {
                                                    (s(_),
                                                        (0, eQ.r)({
                                                            type: ey.F.CLICK_INTERNAL,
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
                                background: (0, r.jsx)(s3, {
                                    heroImage: t.heroImage,
                                    heroVideo: t.heroVideo,
                                    showHexagonCampaignOverlay: (0, q.Tn)(t),
                                }),
                            }),
                        ],
                    }),
            }),
            null != d
                ? (0, r.jsx)(s4, { hero: t, series: d, isBannerLoading: n })
                : u && (0, r.jsx)(se, { hero: t, isBannerLoading: n, shelfQuests: c, onQuestCtaClick: s }),
        ],
    });
}
function ns() {
    return (0, r.jsx)("div", { className: o()(ez.iE, ez.FG, ez.B3), children: (0, r.jsx)(eR.y, {}) });
}
var nn = s(73153);
s(667532);
var nl = s(890497),
    nr = s(663417),
    ni = s(624479),
    na = s(416052),
    no = s(417098);
function nc(e) {
    let { error: t } = e,
        s = t.getAnyErrorMessage();
    return (0, r.jsx)(no.$T, {
        color: no.Hv.DANGER,
        children: (0, r.jsx)("div", { children: null != s ? s : ea.intl.string(ea.t.ZErSg5) }),
    });
}
var nu = s(602853),
    nd = s(817281),
    nm = s(688810),
    nh = s(270746),
    nE = s(413599),
    ng = s(912875);
let nx = function () {
    let { analyticsLocations: e } = (0, nm.Ay)(),
        t = (0, h.bG)([nE.A], () => nE.A.theme),
        s = i.useRef(null);
    i.useEffect(() => {
        null == s.current && (s.current = t);
    }, [t]);
    let n = (0, nu.r)(e6.A.colors.BACKGROUND_BASE_LOW, eG.NJ8.LIGHT),
        l = (0, nu.r)(e6.A.colors.BACKGROUND_BASE_LOW, eG.NJ8.DARK),
        a = (0, nu.r)(e6.A.colors.BACKGROUND_BASE_LOW, eG.NJ8.ONYX),
        o = i.useMemo(
            () => [
                { theme: eG.NJ8.LIGHT, label: ea.t.K2sFfo, color: n.hex() },
                { theme: eG.NJ8.DARK, label: ea.t.b8Cei3, color: l.hex() },
                { theme: eG.NJ8.ONYX, label: ea.t.Do4ZJx, color: a.hex() },
            ],
            [n, l, a],
        ),
        c = i.useCallback(
            (t) => {
                ((0, nh.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, nd.u_)({ theme: t }));
            },
            [e],
        ),
        u = i.useCallback(() => {
            null != s.current && c(s.current);
        }, [c]);
    return (0, r.jsx)("div", {
        className: ng.N,
        children: (0, r.jsxs)("div", {
            className: ng.t7,
            children: [
                o.map((e) =>
                    (0, r.jsxs)(
                        eA.D,
                        {
                            tag: "div",
                            className: ng.Du,
                            onClick: () => c(e.theme),
                            "aria-label": ea.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, r.jsx)("div", {
                                    className: `${ng.WT} ${t === e.theme ? ng.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, r.jsx)("span", { className: ng.i, children: ea.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, r.jsx)(tl.K, {
                    onClick: u,
                    "aria-label": ea.intl.string(ea.t.yBZMsQ),
                    icon: nr.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var nf = s(219354);
let n_ = function (e) {
    let { questId: t, setQuestId: s, quest: n, refreshQuest: l } = e,
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = i.useRef(null),
        m = (0, eT.pT)(),
        E = (0, h.bG)([eL.A], () => (null != t ? eL.A.getFetchQuestPreviewError(t) : null), [t]),
        g = (0, h.bG)([eL.A], () => null != t && eL.A.isFetchingQuestPreview(t), [t]),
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
                    await (0, sb.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        j = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, sb.UZ)(t);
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
                    await (0, sb.Yb)(t, e);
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
        className: nf.Fr,
        children: [
            (0, r.jsx)("div", {
                children: (0, r.jsx)("div", {
                    className: nf.Br,
                    children: (0, r.jsxs)("div", {
                        className: nf.bo,
                        children: [
                            (0, r.jsx)(nx, {}),
                            (0, r.jsxs)("div", {
                                className: nf.b8,
                                children: [
                                    (0, r.jsx)(
                                        nl.Z,
                                        {
                                            selectionMode: "single",
                                            label: "Quest ID",
                                            hideLabel: !0,
                                            options: _,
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
                                    (0, r.jsx)(tl.K, {
                                        onClick: l,
                                        "aria-label": ea.intl.string(ea.t.wzzjk9),
                                        icon: nr.RefreshIcon,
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
                    className: nf.in,
                    children: (0, r.jsxs)(x.e, {
                        className: nf.xv,
                        children: [
                            (0, r.jsx)(f.$, {
                                onClick: v,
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
                            (0, r.jsx)(sp.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        className: nf.PP,
                                        children: (0, r.jsx)("div", {
                                            className: nf.sH,
                                            children: (0, r.jsx)(na.A, {
                                                value: tP.Sb.QUEST_PREVIEW_TOOL_2(t),
                                                text: ea.intl.string(ea.t.WqhZss),
                                                autoFocus: !0,
                                            }),
                                        }),
                                    }),
                                children: (e) =>
                                    (0, r.jsx)(tl.K, {
                                        ...e,
                                        buttonRef: d,
                                        onClick: () => u(!c),
                                        "aria-label": ea.intl.string(ea.t.rNGQfD),
                                        icon: ni.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != E ? (0, r.jsx)(nc, { error: E }) : null,
            g ? (0, r.jsx)(eR.y, {}) : null,
        ],
    });
};
var nv = s(95362),
    nj = s(761508),
    nC = s(425069);
function nS() {
    return (0, r.jsx)("div", { className: nC.y });
}
var np = s(834615),
    nN = s(34665);
let nO = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nN.B0,
            children: [
                (0, r.jsx)(eB.D, {
                    className: nN.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.L2mlUb),
                }),
                (0, r.jsx)(ew.R, {
                    questOrQuests: t,
                    questContent: ee.uF.ACTIVITY_PANEL,
                    sourceQuestContent: ee.uF.ACTIVITY_PANEL,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            ref: (t) => {
                                e.current = t;
                            },
                            children: (0, r.jsx)(np.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var nT = s(66246),
    nb = s(717695),
    nH = s(466209),
    nA = s(83978);
let nR = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nH.wp,
            children: [
                (0, r.jsx)(eB.D, {
                    className: nH.Oo,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.rjVPdM),
                }),
                (0, r.jsx)("div", {
                    className: nH.RE,
                    children: (0, r.jsx)("div", {
                        className: nH.Z,
                        children: (0, r.jsx)("div", {
                            className: nA.C3,
                            children: (0, r.jsx)(nb.A, {
                                children: (0, r.jsx)(eb.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: m.p.QUEST,
                                    children: (0, r.jsx)(nT.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nI = s(425887);
function nQ(e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nN.B0,
            children: [
                (0, r.jsx)(eB.D, {
                    className: nN.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.gWinpQ),
                }),
                (0, r.jsx)("div", {
                    className: nN.YT,
                    children: (0, r.jsx)(nI.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var ny = s(632623),
    nL = s(622409);
let nM = function (e) {
    let { questId: t } = e;
    return (0, r.jsx)("div", {
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nN.B0,
            children: [
                (0, r.jsx)(eB.D, { variant: "heading-sm/semibold", children: ea.intl.string(ea.t.IcljUu) }),
                (0, r.jsx)("div", {
                    className: nL.wu,
                    children: (0, r.jsx)("span", { className: nL.cy, children: ea.intl.string(ea.t.q97mEu) }),
                }),
                (0, r.jsx)("div", {
                    className: nL.oU,
                    children: (0, r.jsx)("div", {
                        className: nL.zx,
                        children: (0, r.jsx)("div", {
                            className: nL.Lj,
                            children: (0, r.jsx)("div", {
                                className: nL.n0,
                                children: (0, r.jsx)(ny.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nU = s(862253);
function nF(e) {
    let { quest: t, isFeatured: s } = e;
    return (0, r.jsx)("div", {
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nN.B0,
            children: [
                (0, r.jsx)(eB.D, {
                    className: nN.R_,
                    variant: "heading-sm/semibold",
                    children: s ? ea.intl.string(ea.t.AzkvWe) : ea.intl.string(ea.t["5wnpF3"]),
                }),
                (0, r.jsx)(nU.Ay, {
                    className: nN.d,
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
var nk = s(97808),
    nD = s(778712),
    nw = s(87664),
    nP = s(427262),
    nq = s(198525),
    nB = s(381351);
let nW = function (e) {
    let { quest: t } = e,
        [s, n] = i.useState(!1),
        l = i.useRef(null),
        a = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        c = nP.Ay.useName(a),
        u = (0, nw.A)(a?.id),
        d = i.useCallback(
            (e) =>
                (0, r.jsx)(nq.default, {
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
        className: nN.x3,
        children: (0, r.jsxs)("div", {
            className: nN.B0,
            children: [
                (0, r.jsx)(eB.D, {
                    className: nB.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.jY7Zxg),
                }),
                (0, r.jsx)("div", { className: nB.$Q, children: ea.intl.string(ea.t.q3hbne) }),
                (0, r.jsx)("div", {
                    className: nB.k0,
                    children: (0, r.jsx)(sp.Y, {
                        targetElementRef: l,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: s,
                        onRequestClose: () => n(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: sp.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, r.jsx)("div", {
                                ref: l,
                                className: o()(nB.Tn, { [nB.wH]: s }),
                                children: (0, r.jsx)(eA.D, {
                                    onClick: () => n(!s),
                                    tabIndex: 0,
                                    children: (0, r.jsxs)("div", {
                                        className: nB.lm,
                                        children: [
                                            (0, r.jsx)(nk.eu, {
                                                size: nD._3.SIZE_32,
                                                src: a?.getAvatarURL(void 0, 32),
                                                status: eG.clD.ONLINE,
                                                "aria-label": a?.username,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: nB.Fj,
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
function nV(e) {
    let { questId: t, selectedSections: s } = e,
        n = (0, h.bG)([eL.A], () => eL.A.getQuest(t));
    if (null != (0, h.bG)([eL.A], () => eL.A.getFetchQuestPreviewError(t)) || null == n) return null;
    function l(e) {
        return null == s || 0 === s.length || s.includes(e);
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            l("quest_bar") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nR, { quest: n }), (0, r.jsx)(nS, {})] }),
            l("home_card") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nF, { quest: n }), (0, r.jsx)(nS, {})] }),
            l("share_embed") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nM, { questId: n.id }), (0, r.jsx)(nS, {})] }),
            l("channel_call_header") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nQ, { quest: n }), (0, r.jsx)(nS, {})] }),
            l("members_list") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nW, { quest: n }), (0, r.jsx)(nS, {})] }),
            l("activity_panel") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nO, { quest: n }), (0, r.jsx)(nS, {})] }),
        ],
    });
}
var nG = s(875696);
function nz(e) {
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
    return (0, r.jsx)(nv.Ip, {
        className: o()(nG.kL, a),
        orientation: "auto",
        children: (0, r.jsxs)("div", {
            className: nG.qE,
            children: [
                (0, r.jsx)(eB.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: ea.intl.string(ea.t.BDUDau),
                }),
                (0, r.jsx)("div", { className: nG.pf, children: l }),
                (0, r.jsxs)(nj.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        n?.(e);
                    },
                    children: [
                        (0, r.jsx)(nj.V.Item, { id: "all", children: ea.intl.string(ea.t.Y9DnPa) }),
                        c.map((e) => (0, r.jsx)(nj.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, r.jsx)("div", { className: nG.tZ, children: (0, r.jsx)("div", { className: nG.Qs, children: t }) }),
            ],
        }),
    });
}
let nK = function (e) {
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
                            t.push(`${eG.BVt.QUEST_HOME}?${s.toString()}`));
                    },
                    [t, n],
                );
            return { questId: n, setQuestId: l };
        })(t),
        a = (0, h.bG)([eL.A], () => (null != n ? eL.A.getQuest(n) : void 0), [n]),
        o = (0, h.bG)([eL.A], () => (null != n ? eL.A.getQuestLoadedViaPreview(n) : null), [n]);
    (i.useEffect(() => {
        null != n &&
            (0, sb.dQ)(n).then(() => {
                (0, sb.Gt)(n);
            });
    }, [n]),
        i.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === n && (0, sb.dQ)(n);
            }
            return (
                nn.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    nn.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [n]));
    let [u, d] = i.useState([]);
    return (0, r.jsx)(nz, {
        className: s,
        controls: (0, r.jsx)(n_, {
            questId: n,
            setQuestId: l,
            quest: a,
            refreshQuest: function () {
                null != n && (0, sb.dQ)(n);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: o?.id != null ? (0, r.jsx)(nV, { questId: o?.id, selectedSections: u }) : null,
    });
};
var n$ = s(203879),
    nY = s(167417),
    nX = s(783977),
    nJ = s(305866),
    nZ = s(915089),
    n0 = s(255604);
function n1(e) {
    let { children: t, id: s } = e;
    return (0, r.jsx)(J.E, { className: n0.g, color: "text-subtle", id: s, variant: "body-sm/semibold", children: t });
}
let n2 = function (e) {
    let { children: t, renderPopout: s } = e,
        n = (0, nZ.GV)(),
        l = i.useRef(null);
    return (0, r.jsx)(sp.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, r.jsx)(nJ.l, { className: n0.S, "aria-labelledby": n, children: s(e, n) }),
        scrollBehavior: "close",
        targetElementRef: l,
        children: (e) => t(e, l),
    });
};
var n4 = s(368884);
let n5 = function (e) {
    let { onChange: t, selectedFilters: s } = e,
        n = (0, eT.Nb)(),
        l = i.useCallback(
            (e) => (n) => {
                let l = e.filter((e) => n.includes(e.filter));
                t([...s.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [s, t],
        );
    return (0, r.jsx)(n2, {
        renderPopout: (e, a) => {
            let { closePopout: o } = e;
            return (0, r.jsxs)("div", {
                children: [
                    n.map((e, t) => {
                        let n = e.options.map((e) => ({ label: (0, tQ.up)(e.filter), value: e.filter })),
                            o = s.filter((t) => e.options.some((e) => e.filter === t.filter)).map((e) => e.filter),
                            c = 0 === t ? a : `${a}-${t}`;
                        return (0, r.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    t > 0 && (0, r.jsx)("hr", { className: n4.B }),
                                    (0, r.jsx)(n1, { id: c, children: e.heading }),
                                    (0, r.jsx)(nY.$, {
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
                    (0, r.jsx)("hr", { className: n4.B }),
                    (0, r.jsx)("div", {
                        className: n4.W,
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
                icon: nX.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var n6 = s(771871),
    n8 = s(715482);
let n3 = function (e) {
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
    return (0, r.jsx)(n2, {
        renderPopout: (e, t) => {
            let { closePopout: s } = e;
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(n1, { id: t, children: ea.intl.string(ea.t.tZXJIS) }),
                    (0, r.jsx)(n6.z, {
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
                "aria-label": ea.intl.formatToPlainString(ea.t.lPlIMo, { selected: (0, tQ.Js)(n) }),
                buttonRef: t,
                size: "sm",
                text: (0, tQ.Js)(n),
                icon: n8.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var n7 = s(710969),
    n9 = s(858899);
function le() {
    let e = i.useRef(null);
    return {
        showToast: i.useCallback((t) => {
            e.current !== t &&
                ((0, n9.P0)({ text: ea.intl.string(ea.t["5ABf1w"]), variant: "critical" }),
                t2.default.track(eG.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function lt(e, t, s) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, r] = i.useState(null),
        a = i.useCallback(() => {
            var l;
            r(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(n, Math.floor((l + s) / (t + s))))));
        }, [r, t, s, n, e]);
    return ((0, tn.g)(e, a, [t, s], { fireOnMount: !0 }), l);
}
var ls = s(768497);
let ln = 4 * tA.A.Millis.SECOND;
function ll(e) {
    let { children: t, tileMinWidth: s, gridGap: n } = e,
        l = i.useRef(null),
        a = lt(l, s, n);
    return (0, r.jsx)("div", {
        className: ls.kL,
        ref: l,
        style: { "--custom-min-quest-tile-width": `${s}px`, "--custom-quest-grid-gap": `${n}px` },
        children: null !== a && t(a),
    });
}
function lr(e) {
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
        { showToast: h } = le(),
        E = i.useRef(null),
        [g, x] = i.useState(null),
        [f, _] = i.useState(0),
        [{ highlightAnimationProgress: v }, j] = (0, te.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: ln },
        })),
        C = i.useCallback(
            (e) => {
                if ((n && 0 === t.length) || !l) return !1;
                let r = (0, n7.vc)(e, t, s);
                return null == r ? (h(e), !1) : (x(r.id), _((e) => e + 1), !0);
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
        ? (0, r.jsx)(eR.y, { className: ls.u1 })
        : 0 === t.length
          ? (0, r.jsxs)("div", {
                className: ls.y7,
                children: [
                    (0, r.jsx)(eB.D, {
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
          : (0, r.jsx)(ll, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, s) => {
                        let n = Math.floor(s / e),
                            l = g === t.id,
                            i = null != g && !l;
                        return (0, r.jsxs)(
                            $.animated.div,
                            {
                                className: o()({ [s$.XB]: l }),
                                style: t3(l, i, v),
                                children: [
                                    l &&
                                        (0, r.jsx)("div", {
                                            className: s$.OA,
                                            "aria-hidden": !0,
                                            children: (0, r.jsx)("div", { className: s$.E4 }, f),
                                        }),
                                    (0, r.jsx)(nU.Ay, {
                                        quest: t,
                                        questContent: ee.uF.QUEST_HOME_DESKTOP,
                                        contentPosition: s,
                                        rowIndex: n,
                                        className: ls.d,
                                        sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                    }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var li = s(458518),
    la = s(349095);
let lo = [],
    lc = eT.L1.SORT,
    lu = eT.L1.FILTER;
function ld(e) {
    let t,
        s,
        n,
        l,
        { GridComponent: a = lr, ref: o, ...u } = e,
        d = i.useRef(null),
        [m, h] =
            ((t = (0, li.o)()),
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
                (e = m.get(lc)),
                ((0, ej.uJ)(e) ? null : (Object.values(tw.kL).find((t) => t === e) ?? null)) ?? tw.kL.SUGGESTED
            );
        }, [m]),
        g = i.useMemo(
            () =>
                (function (e) {
                    if ((0, ej.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tw.WQ)(e))
                        .filter(t4.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(lu)) ?? lo,
            [m],
        ),
        x = i.useCallback(
            (e) => {
                h({ [lc]: e });
            },
            [h],
        ),
        f = i.useCallback(
            (e) => {
                h({
                    [lu]:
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
            hasFetched: C,
        } = (0, eT.Qh)(
            eT.NC.ALL,
            i.useMemo(() => ({ sortMethod: E, filters: g, removeExpiredQuests: !0 }), [E, g]),
        ),
        S = i.useCallback(() => {
            f(lo);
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
        (0, eT.$P)({ selectedSortMethod: E, selectedFilters: g, numQuestsVisible: _.length }),
        i.useImperativeHandle(
            o,
            () => ({
                scrollToQuest: (e) => {
                    (S(),
                        x(tw.kL.SUGGESTED),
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
                    className: la.Mj,
                    children: [
                        (0, r.jsx)(eB.D, { variant: "heading-lg/medium", children: ea.intl.string(ea.t.giYD00) }),
                        (0, r.jsxs)("div", {
                            className: la.Nf,
                            children: [
                                (0, r.jsx)(n3, { onChange: x, optionClassName: la.Uq, selectedSortMethod: E }),
                                (0, r.jsx)(n5, { onChange: f, selectedFilters: g }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsx)(a, {
                    ref: d,
                    quests: _,
                    excludedQuests: v,
                    isFetching: j,
                    hasFetched: C,
                    hasFiltersApplied: g.length > 0,
                    onClearFilters: S,
                }),
            ],
        })
    );
}
var lm = s(575593),
    lh = s(462887),
    lE = s(765671),
    lg = s(162232),
    lx = s(426110),
    lf = s(734736),
    l_ = s(303136),
    lv = s(842245);
let lj = function (e) {
    let { assetUrl: t, className: s, isAnimated: n = !1, questName: l } = e,
        i = t + "?format=webp";
    return (0, r.jsx)("div", {
        className: o()(lv.k, s),
        children: n
            ? (0, r.jsx)(l_.A, {
                  preload: "auto",
                  className: lv.L,
                  fallbackImage: i,
                  children: (0, r.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, r.jsx)("img", { className: lv.L, src: i, alt: l }),
    });
};
var lC = s(57718),
    lS = s(966354);
let lp = (0, i.memo)(function (e) {
    let { quest: t } = e,
        [s, n] = (0, i.useState)(!1),
        [l, a] = (0, i.useState)(24),
        [c, u] = (0, i.useState)(!1),
        d = (0, i.useRef)(null),
        m = (0, i.useRef)(null),
        E = (0, i.useRef)(null),
        g = (0, h.bG)([tb.default], () => tb.default.getCurrentUser()),
        { ref: x, height: f = 0 } = (0, lE.Ay)(),
        _ = (0, sl.Ay)(),
        v = (0, eT.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        j = t.userStatus?.claimedTier ?? 0,
        C = t.config.rewards[j],
        S = C?.type === tk.l.FRACTIONAL_PREMIUM,
        p = C?.type === tk.l.COLLECTIBLE,
        N = C?.type === tk.l.VIRTUAL_CURRENCY,
        O = (0, lx.Pk)(t),
        T = C?.collectibleProduct?.items?.[0],
        b = T?.type === lm.R.AVATAR_DECORATION ? T : null,
        H = i.useMemo(
            () =>
                null == C
                    ? null
                    : !0 === N && t.userStatus?.orbQuantityClaimed != null
                      ? ea.intl.format(ea.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : C.name,
            [C, N, t],
        );
    (0, lE.i4)(d, (e) => {
        let { height: t } = e;
        if (!p || null == t || null == m.current || null == d.current || null == E.current) return;
        let s = d.current.getBoundingClientRect(),
            n = m.current.getBoundingClientRect(),
            l = E.current.getBoundingClientRect();
        a((n.top - s.top - l.height) / 2);
    });
    let R = (0, lh.M)(_),
        I = i.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        Q = i.useMemo(() => (0, eU.tW)(t, eU.fY.REWARD, void 0, void 0, O), [t, O]),
        y = s ? f + 8 : 0,
        { content_position: L, row_index: M, ...U } = (0, et.fF)(ee.uF.TROPHY_CASE_CARD);
    function F() {
        (n(!0), t2.default.track(eG.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function k() {
        n(!1);
    }
    function D(e) {
        (u(!0), t2.default.track(eG.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == C || c
        ? null
        : (0, r.jsx)(tt.vN, {
              children: (0, r.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: k,
                  onMouseEnter: F,
                  onMouseLeave: k,
                  className: o()(lS.kL, { [lS.yo]: s }),
                  children: [
                      null != g &&
                          p &&
                          null != b &&
                          (0, r.jsx)("div", {
                              ref: E,
                              className: lS.FX,
                              style: { top: l },
                              children: (0, r.jsx)(lg.A, {
                                  avatarDecorationOverride: b,
                                  user: g,
                                  guildId: null,
                                  animateOnHover: !s,
                              }),
                          }),
                      S
                          ? (0, r.jsx)(lf.A, { className: lS.Sl })
                          : N
                            ? (0, r.jsx)(lj, {
                                  className: lS.Sl,
                                  isAnimated: s,
                                  questName: t.config.messages.questName,
                                  assetUrl: Q.url,
                              })
                            : Q.isAnimated
                              ? (0, r.jsx)(A.A, {
                                    className: lS.JU,
                                    autoPlay: !1,
                                    children: (0, r.jsx)("source", {
                                        src: Q.url,
                                        type: Q.mimetype ?? void 0,
                                        onError: () => D(Q.url),
                                    }),
                                })
                              : (0, r.jsx)("img", {
                                    className: lS.Sl,
                                    src: Q.url,
                                    alt: t.config.messages.questName,
                                    onError: () => D(Q.url),
                                }),
                      (0, r.jsx)("div", { className: o()(lS.Lw, { [lS.en]: R, [lS.So]: !R }) }),
                      (0, r.jsx)("div", {
                          ref: m,
                          className: lS.r$,
                          style: { transform: `translateY(-${y}px)` },
                          children: (0, r.jsx)(lC.Ay, {
                              logotypeClassName: o()(lS.wm, { [lS.A0]: I }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          ref: x,
                          className: lS.zH,
                          children: [
                              (0, r.jsx)(eB.D, {
                                  className: lS.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: ea.intl.format(ea.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, r.jsx)(J.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: ea.intl.format(ea.t["kXVcV+"], { reward: H, claimedDate: v }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var lN = s(396478);
function lO(e) {
    let { onClick: t } = e,
        n = (0, sl.Ay)();
    return (0, r.jsxs)(lN.pp, {
        theme: n,
        children: [
            (0, r.jsx)(lN.G8, { lightSrc: s(826223), darkSrc: s(317017), width: 415, height: 200 }),
            (0, r.jsx)(lN.SG, { note: ea.intl.format(ea.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var lT = s(178093);
function lb(e) {
    let { onSelectTab: t, className: s } = e,
        { claimedQuests: n, isFetchingClaimedQuests: l } = (0, eT.Iq)();
    return l && 0 === n.length
        ? (0, r.jsx)(eR.y, { className: lT.u })
        : 0 === n.length
          ? (0, r.jsx)(lO, { onClick: () => t(eT.NC.ALL) })
          : (0, r.jsx)("div", {
                className: o()(lT.U, s),
                children: [...n]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, r.jsx)(lp, { quest: e }, e.id)),
            });
}
let lH = i.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
var lA = s(915655);
function lR(e) {
    return (0, r.jsxs)("div", {
        className: lA.kL,
        ...e,
        children: [
            (0, r.jsx)("div", { className: o()(t7.m, lA.Gf), "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: lA.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, r.jsx)("div", { className: o()(t7.m, lA.Vr) }, t),
                ),
            }),
        ],
    });
}
function lI(e) {
    let { children: t, sectionIdentifier: s, questId: n, duplicate: l } = e,
        {
            targetQuestId: a,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = i.useContext(lH),
        m = a === n && c === s && !l,
        h = l || (null != a && (a !== n || c !== s)),
        E = i.useMemo(() => t3(m, h, d), [m, h, d]);
    return (0, r.jsxs)($.animated.div, {
        [tu]: "",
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
var lQ = s(384343);
function ly(e) {
    let { questContent: t, questIds: s, rowIndex: n, sectionIdentifier: l } = e,
        { targetSectionIdentifier: a } = i.useContext(lH),
        { variant: o } = eM.Mk.useConfig({ location: tw.rE.QUEST_HOME_DESKTOP }),
        c = (0, t1.C)(),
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
                (0, eV.kO)({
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
        m = o === eM.d.LARGE_MASK_MARGIN;
    return (0, r.jsx)(tx, {
        maskWidth: (0, to.Qm)(c),
        overflowAmount: 25,
        maskMarginMultiplier: m ? 2 : 0.75,
        onScrollEnd: d,
        children: (0, r.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, to.Hf)(c, m)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": "10px",
            },
            className: lQ.FO,
            children: [
                s.map((e, s) =>
                    (0, r.jsx)(
                        lI,
                        {
                            questId: e,
                            sectionIdentifier: l,
                            children: (0, r.jsx)(nU.Ay, {
                                questId: e,
                                isInFeaturedSection: l === to.gi.FEATURED,
                                questContent: t,
                                contentPosition: s,
                                rowIndex: n,
                                className: lQ.d,
                                sourceQuestContent: t,
                                sectionIdentifier: l,
                            }),
                        },
                        `animated-wrapper-${e}-${l}`,
                    ),
                ),
                (0, r.jsx)("div", { className: lQ.fu }),
            ],
        }),
    });
}
var lL = s(125822),
    lM = s(977416);
let lU = tA.A.Millis.WEEK;
function lF() {
    let e = eL.A.quests;
    if (0 === eL.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let s of n.keys()) {
        let l = e.get(s);
        (null == l || (0, lM.Ic)(l)) && (null == t && (t = new Map(n)), t.delete(s));
    }
    return null != t && ((n = t), !0);
}
class lk extends h.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(eL.A), (n = new Map()));
        let t = !1;
        if (null != e) {
            let s = Date.now() - lU;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < s) {
                    t = !0;
                    continue;
                }
                n.set(l, r);
            }
        }
        return (this.syncWith([eL.A], lF), t);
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
let lD = new lk(nn.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == eL.A.getQuest(e.questId)) return !1;
        let t = new Map(n);
        (t.set(e.questId, new Date().toISOString()), (n = t));
    },
});
var lw = s(948417);
function lP(e, t) {
    if (e === t) return !0;
    let s = new Set(e),
        n = new Set(t);
    return s.size === n.size && [...s].every((e) => n.has(e));
}
let lq = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, nP.Gn)(),
        s = (0, eT.Cv)(),
        n = (0, h.bG)([eL.A], () => (e ? eL.A.hasSucceededFetchingCurrentQuests : eL.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: r,
            hasFetched: a,
        } = (0, eT.Qh)(eT.NC.ALL, { sortMethod: tw.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, lL.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            lP,
        ),
        c = (0, k.T2)(),
        u = (0, h.bG)([lD], () => lD.getDiscoveredAtByQuestId(), []),
        d = i.useMemo(() => (e ? !(n || (a && !r)) : (r || !n) && 0 === o.length), [e, r, n, a, o.length]),
        m = e && !n,
        E = i.useMemo(
            () =>
                d || m
                    ? []
                    : (0, lw.P_)({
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
var lB = s(113775);
let lW = {
        [to.gi.FEATURED]: ee.uF.QUEST_HOME_FEATURED_SECTION,
        [to.gi.IN_PROGRESS]: ee.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [to.gi.ENDING_SOON]: ee.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [to.gi.ORB]: ee.uF.QUEST_HOME_ORB_SECTION,
        [to.gi.DISCOVERED]: ee.uF.QUEST_HOME_DISCOVERED_SECTION,
        [to.gi.EXPIRED]: ee.uF.QUEST_HOME_EXPIRED_SECTION,
        [to.gi.PREVIEW]: ee.uF.QUEST_HOME_PREVIEW_SECTION,
        [to.gi.SPECIAL_QUESTS]: ee.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    lV = 4 * tA.A.Millis.SECOND;
function lG(e) {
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
        { sections: h, isFetchingCurrentQuests: E, getSectionIdentifierForTargetedQuest: g } = lq(t),
        x = i.useRef(null),
        { showToast: f } = le(),
        [_, v] = i.useState(null),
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
    (0, tn.g)(x, b, [b], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: H }, A] = (0, te.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lV },
        })),
        R = i.useCallback(
            (e, t) => {
                if (null == e || null == N || E || a) return !1;
                t && (0, sb.sB)(e);
                let s = g(e),
                    n = !0 === t && s !== to.gi.FEATURED ? to.gi.DISCOVERED : s;
                if (null == s) return (f(e), !1);
                let l = document.getElementById((0, nU.sT)(e, n ?? void 0));
                return (
                    null != l &&
                    (v(e),
                    C(n),
                    p((e) => e + 1),
                    l.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }),
                    A({
                        from: { highlightAnimationProgress: 0 },
                        to: { highlightAnimationProgress: 1 },
                        reset: !0,
                        onRest: (e) => {
                            e.cancelled || (v(null), C(null));
                        },
                    }),
                    !0)
                );
            },
            [v, p, A, E, a, f, N, g],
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
        () => ({ targetQuestId: _, targetSectionIdentifier: j, highlightCount: S, highlightAnimationProgress: H }),
        [_, j, S, H],
    );
    return (0, r.jsxs)(lH.Provider, {
        value: I,
        children: [
            null != s && (0, r.jsx)(s, { ref: n, scrollToQuest: R, isReady: null != N && !E && !a }),
            (0, r.jsx)("div", {
                className: o()(lB.kL, u),
                ref: x,
                children: E
                    ? (0, r.jsx)(lR, { role: "status", "aria-label": ea.intl.string(ea.t.ZTNur7) })
                    : h.length > 0
                      ? h.map((e, t) => {
                            let { identifier: s, questIds: n, title: l } = e;
                            return (0, r.jsxs)(
                                "div",
                                {
                                    className: lB.p9,
                                    children: [
                                        (0, r.jsx)(eB.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: lB.Gf,
                                            children: ea.intl.string(l),
                                        }),
                                        (0, r.jsx)(ly, {
                                            questIds: n,
                                            rowIndex: t,
                                            sectionIdentifier: s,
                                            questContent: lW[s],
                                        }),
                                    ],
                                },
                                s,
                            );
                        })
                      : (0, r.jsxs)("div", {
                            className: lB.y7,
                            children: [
                                (0, r.jsx)(eB.D, {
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
function lz(e) {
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
function lK(e) {
    let { ref: t, ...s } = e;
    return (0, r.jsx)(lG, { ...s, waitForInitialFetch: !0, ScrollQueueComponent: lz, scrollQueueRef: t });
}
function l$(e) {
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
        ? (0, r.jsx)(lr, {
              ...s,
              quests: n ? s.quests : [],
              excludedQuests: n ? s.excludedQuests : [],
              ref: a,
              isFetching: s.isFetching,
              hasFetched: !0,
          })
        : (0, r.jsx)(eR.y, { className: ls.u1 });
}
var lY = s(121894),
    lX = s(851936);
let lJ = (0, en.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let s = t().logger ?? (0, lX.L)({ location: tw.rE.QUEST_HOME_DESKTOP });
        if (s.info === tP.tE || t().elapsed >= 6e4) return;
        let n = performance.now() - t().startTime;
        n > 6e4 && (n = 6e4);
        let l = { elapsed: n };
        (n - t().lastOutputLogTime > 1e3 &&
            (s.info(`QuestHome asset loading duration so far: ${n}ms`), (l.lastOutputLogTime = n)),
            null == t().logger && (l.logger = s),
            (0, lY.r)(() => e(l)));
    },
}));
var lZ = s(516226),
    l0 = s(620241);
function l1(e) {
    let { children: t, hasSearchResults: s } = e,
        { showDefaultBanner: n } = eN.C.useConfig({ location: tw.rE.QUEST_HOME_DEFAULT_BANNER });
    return n ? (0, r.jsx)("div", { className: o()(l0.iS, { [l0.R]: s }), children: t }) : null;
}
function l2(e) {
    let { children: t, onQuestCtaClick: s, questHomeHero: n, isLoadingQuestHomeHero: l, hasSearchResults: i } = e,
        { hasError: a, isLoading: c } = (0, eb.zT)(),
        u = null != n && !a,
        d = l || (u && c);
    return (0, r.jsxs)("div", {
        className: o()(l0.iS, { [l0.R]: i }),
        children: [
            d && (0, r.jsx)(ns, {}),
            !l && (u ? (0, r.jsx)(nt, { hero: n, isBannerLoading: c, onQuestCtaClick: s }) : t),
        ],
    });
}
var l4 = s(613956),
    l5 = s(604880),
    l6 = s(318808);
function l8(e) {
    let { adCreativeIds: t } = e,
        s = i.useCallback(() => (0, su.zg)(t), [t]);
    return (0, r.jsxs)("div", {
        className: l4.MY,
        children: [
            (0, r.jsx)("img", { className: l4.Bg, src: l6.Ay, alt: "" }),
            (0, r.jsx)("div", { className: l4.r$, children: (0, r.jsx)("img", { src: l5, alt: "" }) }),
            (0, r.jsxs)("div", {
                className: l4.Nr,
                children: [
                    (0, r.jsx)(eB.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: l4.ky,
                        children: ea.intl.string(ea.t.GXmn57),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-md/normal",
                        className: l4.G3,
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
var l3 = s(143592),
    l7 = s(215130);
let l9 = function (e) {
    let { matchingQuestIds: t } = e,
        s = (0, t1.C)(),
        { variant: n } = eM.Mk.useConfig({ location: tw.rE.QUEST_HOME_DESKTOP }),
        l = i.useRef(null),
        a = n === eM.d.LARGE_MASK_MARGIN,
        o = lt(l, (0, to.Hf)(s, a), 20, 3);
    return (0, r.jsxs)(v.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: l7.kL,
        ref: l,
        children: [
            (0, r.jsxs)(eB.D, {
                variant: "heading-lg/medium",
                children: [ea.intl.string(ea.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, r.jsxs)(v.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: l7.y7,
                      children: [
                          (0, r.jsx)(l3.e, { alt: ea.intl.string(ea.t["Xe+fJM"]) }),
                          (0, r.jsxs)(v.B, {
                              direction: "vertical",
                              align: "center",
                              children: [
                                  (0, r.jsx)(eB.D, {
                                      variant: "heading-lg/medium",
                                      children: ea.intl.string(ea.t["Xe+fJM"]),
                                  }),
                                  (0, r.jsx)(eB.D, {
                                      variant: "heading-xs/medium",
                                      children: ea.intl.string(ea.t["Tc/Ndl"]),
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, r.jsx)("div", {
                      className: l7.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, to.Hf)(s, a)}px`,
                          "--custom-quest-grid-gap": "20px",
                      },
                      children:
                          null !== o &&
                          t.map((e, t) =>
                              (0, r.jsx)(
                                  nU.Ay,
                                  {
                                      eagerLoadAssets: !0,
                                      questId: e,
                                      questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                      contentPosition: t,
                                      rowIndex: Math.floor(t / o),
                                      className: l7.d,
                                      sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                  },
                                  e,
                              ),
                          ),
                  }),
        ],
    });
};
var re = s(947079);
function rt() {
    let { enabled: e } = eM.Mk.useConfig({ location: tw.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: t } = (0, re.V)();
    return e || t;
}
var rs = s(649852),
    rn = s.n(rs),
    rl = s(379078),
    rr = s(704554),
    ri = s(823784);
let ra = {
        searchType: rl.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(t4.Vq);
        },
        sortType: rl.r.JARO_WINKLER,
        throttleMs: 200,
    },
    ro = function () {
        let [e, t] = i.useState(""),
            [s, n] = i.useState(null),
            l = (0, h.yK)([eL.A], () =>
                (0, eT.mn)(Array.from(eL.A.quests.values()), { sortMethod: tw.kL.SUGGESTED }).map((e) => e.config),
            ),
            r = e.trim().toLowerCase(),
            a = "" !== r,
            o = i.useMemo(() => rn()(eV.gr, 1e3), []),
            c = i.useCallback(() => {
                o.cancel();
                let e = (0, ri.tv)();
                (null != e &&
                    (0, eV.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, ri.l6)());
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
                                  .filter(t4.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: s } = (0, ri.$N)();
                    (s && (0, eV.OQ)({ searchSessionId: t.uuid }),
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
        return ((0, rr.RT)(r, l, d, ra), { matchingQuestIds: s, query: e, setQuery: t, onSearchClose: u });
    };
var rc = s(877227),
    ru = s(839214);
let rd = Object.freeze({ tab: eT.NC.ALL }),
    rm = (0, ru.D)((e) => ({
        ...rd,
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
            let n = `${eG.BVt.QUEST_HOME}?${s.toString()}`;
            (0, rc.pX)(n.toString());
        },
    }));
var rh = s(758836),
    rE = s(613057);
let rg = i.createContext({});
function rx(e) {
    let { backdrop: t, banner: s, children: n, header: l, withFullBleedBanner: a = !1 } = e,
        { onScroll: o, scrollerRef: c } = i.useContext(rg);
    return (0, r.jsxs)(ta.X.Provider, {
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
                    (0, r.jsxs)(M.A, { className: l0.Jo, innerClassName: l0.FG, children: [!a && s, n] }),
                ],
            }),
        ],
    });
}
function rf(e) {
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
function r_(e) {
    let { onLoadComplete: t, className: s, isVirtualCurrencyEnabled: n } = e,
        l = (0, h.bG)([S.Ay], () => S.Ay.useReducedMotion),
        a = (0, h.bG)([ef.A], () => ef.A.isFocused()),
        { ref: o, inViewport: c } = (0, n$.p)(),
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
        let e = (0, e_.TM)();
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
function rv(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: s } = e;
    return (0, r.jsxs)("div", {
        className: o()(l0.Tv, { [l0.lJ]: s }),
        children: [
            (0, r.jsx)(s6, {}),
            (0, r.jsx)("div", { className: o()(l0.nz, { [l0.ZZ]: s }) }),
            (0, r.jsx)(r_, {
                onLoadComplete: t,
                className: o()(l0.Fe, { [l0.H4]: s, [l0.Q8]: !s }),
                isVirtualCurrencyEnabled: s,
            }),
        ],
    });
}
function rj(e) {
    let { onAssetLoad: t } = e,
        { enabled: s } = ep.useConfig({ location: tw.rE.QUEST_HOME_DESKTOP }),
        n = !s,
        l = i.useCallback(() => {
            n ? window.open(eG.X7G.PAID_TERMS_ORBS) : window.open(ev.A.getArticleURL(eG.MVz.QUESTS_LEARN_MORE));
        }, [n]);
    return (0, r.jsx)(e$, {
        adContentId: n ? tw.yr : tw.uz,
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
                                  tab: rh.G2.ORBS,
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
                  icon: _.LinkExternalSmallIcon,
                  iconPosition: "end",
              }),
        background: (0, r.jsx)(rv, { onAssetLoad: t, isVirtualCurrencyEnabled: n }),
    });
}
let rC = function (e) {
    let { topLevelRoute: t } = e,
        s = eO.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        n = (0, c.zy)(),
        l = (0, c.W6)(),
        a = i.useMemo(() => new URLSearchParams(n.search).getAll(eT.L1.AD_CREATIVE_IDS), [n.search]),
        g = (d.Fr || d.v1) && a.length > 0,
        x = (0, h.bG)([T.A], () => T.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: _,
            tabs: S,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                s = rm.useField("tab"),
                n = (0, c.zy)(),
                l = (0, eT.p5)(),
                r = rt();
            i.useEffect(() => {
                rm.getState().initializeFromUrl(n.search, l);
            }, [n.search, l]);
            let a = i.useCallback((e) => {
                rm.getState().setTab(e);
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
                        ].filter(t4.Vq),
                    [t, l, r],
                ),
                selectedTab: s,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: A, setQuery: I, matchingQuestIds: Q, onSearchClose: M } = ro(),
        { onScroll: U } = (0, L.G)(),
        F = eC.A.getState().getUtmCurrentContext(),
        D = lJ((e) => e.registerAssetLoad),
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
        B = rt(),
        W = i.useRef(null),
        V = i.useCallback((e) => {
            W.current?.scrollToQuest(e);
        }, []),
        G = i.useMemo(() => ((0, ej.uJ)(n.hash) ? null : n.hash.substring(1)), [n.hash]),
        { questHomeHero: z, isLoading: $, confirmedEmpty: Y } = (0, k.lg)(a[0] ?? null),
        { showHeroPlaceholder: X } = (0, eN.x)(),
        J = i.useCallback(() => {
            ((0, eg.Y)({
                pageType: eG.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: eG.JJy.ORBS_BALANCE_MENU,
                ctaObject: eG.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, b.Cz)({ tab: rh.G2.ORBS, analyticsLocations: [], analyticsSource: p.A.ORBS_BALANCE_MENU }));
        }, []);
    (i.useEffect(() => {
        ((0, C.I)(eG.BVt.QUEST_HOME), (0, eE.d0)("quest_home"));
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
                O.A.openNativeAppModal("quests", eG.e$_.DEEP_LINK, {
                    type: rE.XK.QUEST_PREVIEW_TOOL,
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
                O.A.openNativeAppModal("quests", eG.e$_.DEEP_LINK, {
                    type: rE.XK.QUEST_HOME,
                    params: { questId: (0, ej.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: s, adCreativeIds: i },
                });
            }
        }, [n.search, x, l.action, n.hash, t, g]),
        i.useEffect(() => {
            t && (0, R.Dr)(E.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let Z = i.useCallback(
            (e) => {
                (l.replace({ ...l.location, hash: void 0 }), q.current?.scrollToTop({ animate: !1 }), _(e), M());
            },
            [l, _, M],
        ),
        ee = i.useMemo(() => null != Q && B, [Q, B]),
        et = i.useMemo(() => ({ onAssetLoadComplete: D }), [D]),
        es = i.useMemo(() => ({ onScroll: U, scrollerRef: q }), [U, q]),
        en = $ && !X;
    return g
        ? (0, r.jsx)(l8, { adCreativeIds: a })
        : (0, r.jsx)(lZ.M.Provider, {
              value: et,
              children: (0, r.jsx)(rg.Provider, {
                  value: es,
                  children: (0, r.jsx)("div", {
                      className: o()(l0.kL, { [l0.KY]: !t }),
                      children: (0, r.jsxs)(rx, {
                          backdrop: f === eT.NC.ALL && !ee && (0, r.jsx)(K, { hero: z }),
                          header: (0, r.jsx)(rf, {
                              selectedTab: f,
                              onSelectTab: Z,
                              tabs: S,
                              endContent: (0, r.jsxs)(v.B, {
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
                                          analyticsPage: eG.liQ.GLOBAL_DISCOVERY_QUESTS,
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
                                      source: tw.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: z?.id ?? null,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      children: Y
                                          ? (0, r.jsx)(l1, {
                                                hasSearchResults: ee,
                                                children: (0, r.jsx)(rj, { onAssetLoad: D }),
                                            })
                                          : (0, r.jsx)(l2, {
                                                onQuestCtaClick: V,
                                                hasSearchResults: ee,
                                                questHomeHero: z,
                                                isLoadingQuestHomeHero: $,
                                                children: (0, r.jsx)(rj, { onAssetLoad: D }),
                                            }),
                                  },
                                  z?.id,
                              ),
                          children: [
                              ee && null != Q && (0, r.jsx)(l9, { matchingQuestIds: Q }),
                              f === eT.NC.CLAIMED
                                  ? (0, r.jsx)(lb, { onSelectTab: Z, className: ee ? l0.R : void 0 })
                                  : f === eT.NC.PREVIEW_TOOL
                                    ? (0, r.jsx)(nK, { className: ee ? l0.R : void 0 })
                                    : B
                                      ? (0, r.jsx)(s ? lK : lG, {
                                            waitForInitialFetch: s,
                                            className: ee ? l0.R : void 0,
                                            ref: W,
                                            deepLinkedQuestId: G,
                                            isLoadingQuestHomeHero: $,
                                        })
                                      : (0, r.jsxs)(r.Fragment, {
                                            children: [
                                                (0, r.jsx)(ld, { ref: W, GridComponent: s ? l$ : lr }),
                                                !ee && (0, r.jsx)(P, {}),
                                            ],
                                        }),
                          ],
                      }),
                  }),
              }),
          });
};
