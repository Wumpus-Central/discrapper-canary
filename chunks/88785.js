let s;
(n.r(t), n.d(t, { default: () => rN }), n(323874), n(14289), n(35956));
var l,
    r = n(477900),
    i = n(582128),
    a = n(503698),
    o = n.n(a),
    c = n(806163),
    u = n(613412),
    d = n(607399),
    m = n(323889),
    h = n(855986),
    E = n(554146),
    x = n(577473),
    g = n(825484),
    f = n(821609),
    v = n(509434),
    j = n(331322),
    C = n(683438),
    _ = n(944791),
    S = n(775602),
    N = n(793574),
    p = n(139286),
    O = n(197111),
    T = n(10088),
    b = n(969935),
    A = n(726249),
    I = n(607470),
    R = n(826673),
    H = n(840251),
    L = n(688151);
let M = new H.E([], L.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var y = n(899647),
    Q = n(979590),
    U = n(651266),
    F = n(783531),
    k = n(201805),
    D = n(855531),
    P = n(76229);
function q() {
    let e = (0, k.T2)();
    return (0, D.kV)(e)
        ? (0, r.jsx)("div", {
              className: P.q,
              children: (0, r.jsx)("img", { className: P.w, src: "/assets/c52c36cb76d57790.png", alt: "" }),
          })
        : null;
}
var w = n(967535),
    B = n(47671),
    W = n(644235),
    V = n(253932);
function G() {
    let e = (0, h.bG)([B.A], () => null != B.A.gradientPreset),
        t = (0, W.lo)(V.eh.useSetting().customUserThemeSettings);
    return e || t;
}
var K = n(594906);
function z(e) {
    let { hero: t } = e,
        n = G();
    return !(0, w.Tn)(t) || n ? null : (0, r.jsx)("div", { className: K.D, "aria-hidden": !0 });
}
var $ = n(156150),
    Y = n(62617);
function X(e) {
    let { alt: t, ariaLabel: n, ariaHidden: s, role: l, width: a, height: o, className: c, style: u } = e,
        d = i.useMemo(
            () => (0, Y.H)({ width: a, height: o, intrinsicWidth: 182, intrinsicHeight: 78, style: u }),
            [a, o, u],
        );
    return (0, r.jsx)("img", {
        style: d,
        src: "https://cdn.discordapp.com/assets/content/3517a070223ca50267cf58285f0efed6b78c7047b963d66faf823d10de79c46c.svg",
        className: (0, Y.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": s,
        role: l ?? "img",
    });
}
var J = n(834730),
    Z = n(866323),
    ee = n(506988),
    et = n(590202),
    en = n(332560),
    es = n(196765);
let el = (0, es.v)((e) => ({
    isIntroCardScrolledPast: !1,
    setIsIntroCardScrolledPast: (t) => e({ isIntroCardScrolledPast: t }),
}));
var er = n(484063),
    ei = n(464066),
    ea = n(792996),
    eo = n(90308);
let ec = { transform: "translateY(-100%)" },
    eu = { transform: "translateY(0%)" };
function ed(e) {
    let { style: t } = e,
        n = i.useCallback(() => {
            ((0, en.iM)({ content: ee.uF.QUEST_HOME_HERO_STICKY_HEADER, questContentCTA: et.Cy.OPEN_AD_PERK_MODAL }),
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
                onClick: n,
            }),
        ],
    });
}
function em() {
    let e = el((e) => e.isIntroCardScrolledPast);
    i.useEffect(() => {
        e && (0, en.TW)({ content: ee.uF.QUEST_HOME_HERO_STICKY_HEADER });
    }, [e]);
    let t = (0, Z.p)(e, { from: ec, enter: eu, leave: ec, config: $.config.stiff });
    return (0, r.jsx)("div", {
        className: eo.kL,
        children: (0, r.jsx)("div", { className: eo.$Q, children: t((e, t) => t && (0, r.jsx)(ed, { style: e })) }),
    });
}
var eh = n(62234),
    eE = n(210714),
    ex = n(318346),
    eg = n(435775),
    ef = n(531685),
    ev = n(676279),
    ej = n(975571),
    eC = n(240248),
    e_ = n(87549),
    eS = n(945810);
let eN = (0, eS.mj)({
    name: "2026-06-orbs-holdout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var ep = n(860996),
    eO = n(194280),
    eT = n(61387),
    eb = n(557637),
    eA = n(939249),
    eI = n(289873),
    eR = n(438457),
    eH = n(144779),
    eL = n(122760),
    eM = n(914313),
    ey = n(760914),
    eQ = n(18437),
    eU = n(574112),
    eF = n(415441),
    ek = n(280905),
    eD = n(139384),
    eP = n(43990),
    eq = n(534514),
    ew = n(770178),
    eB = n(561844),
    eW = n(652215),
    eV = n(691388);
function eG(e, t) {
    let { row_index: n, ...s } = (0, et.fF)(ee.uF.QUEST_HOME_HERO);
    (0, eB.Qg)({
        adContentId: e,
        adCreativeType: m.p.QUEST_HOME_HERO,
        event: t,
        properties: s,
        sourceQuestContent: ee.uF.QUEST_HOME_HERO,
    });
}
let eK = function (e) {
    let {
            adContentId: t,
            topContent: n,
            title: s,
            subtitle: l,
            buttons: a,
            background: c,
            className: u,
            overlay: d,
            ref: m,
        } = e,
        [h, E] = i.useState("display-lg"),
        x = i.useCallback((e) => {
            E(e.contentRect.width < 500 ? "display-md" : "display-lg");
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
                        (0, r.jsxs)(j.B, {
                            className: o()(eV.Qs, { [eV.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != n ? "space-between" : "end",
                            children: [
                                n,
                                (0, r.jsxs)(j.B, {
                                    className: eV.yp,
                                    gap: 16,
                                    children: [
                                        (0, r.jsxs)(j.B, {
                                            gap: 8,
                                            children: [
                                                (0, r.jsx)(eq.D, {
                                                    color: "text-strong",
                                                    variant: h,
                                                    className: eV.DD,
                                                    children: s,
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
var ez = n(113597);
(n(134528), n(947204));
var e$ = n(749401),
    eY = n(635377),
    eX = n.n(eY),
    eJ = n(998304),
    eZ = n(515718);
let e0 = new (eX())({ max: 50 });
var e1 = n(49491),
    e2 = n(454908),
    e4 = n(646514),
    e8 = n(169099),
    e5 = n(650809),
    e6 = n(48507),
    e7 = n(111159),
    e3 = n(717421),
    e9 = n(559106),
    te = n(516521);
n(321073);
var tt = n(535185),
    tn = n(408278),
    ts = n(548411),
    tl = n(554830),
    tr = n(321503),
    ti = n(709245),
    ta = n(915850);
let to = "data-scroll-target",
    tc = `[${to}]`,
    tu = { anchors: [], windowSizes: [] },
    td = '[role="button"]:not([tabindex="-1"]):not([aria-disabled="true"])',
    tm = { overflowX: "hidden" };
function th(e, t, n) {
    let s = t.length - 1,
        l = Math.max(0, e.scrollWidth - e.clientWidth),
        r = n
            ? t.map((e) => Math.min(l, Math.max(0, e)))
            : t.map((t, n) => (0 === n ? 0 : n === s ? l : t - e.clientWidth / 2));
    function i(t) {
        return Math.abs(t - e.scrollLeft);
    }
    return { currentIndex: r.reduce((e, t, n) => (i(t) < i(r[e]) ? n : e), 0), scrollLefts: r };
}
let tE = i.memo(function (e) {
    let {
            children: t,
            className: n,
            itemSelector: s = tc,
            maskWidth: l = 24,
            overflowAmount: a = 0,
            maskMarginMultiplier: c = 1,
            disableUserScroll: u = !1,
            groupedArrows: d = !1,
            scrollerRef: m,
            controlRef: E,
            onScrollStart: x,
            onScrollEnd: g,
            singleStep: f = !1,
            autoCycle: v = !1,
        } = e,
        j = i.useRef(null),
        C = i.useCallback(
            (e) => {
                ((j.current = e), null != m && (m.current = e));
            },
            [m],
        ),
        _ = i.useRef(null),
        N = i.useRef(0),
        p = i.useRef(null),
        [O, T] = i.useState(!1),
        [b, A] = i.useState(!1),
        [I, R] = i.useState(!0),
        [H, L] = i.useState([]),
        [M, y] = i.useState([]),
        Q = (0, h.bG)([S.Ay], () => S.Ay.useReducedMotion) ? "auto" : "smooth",
        U = i.useCallback(() => {
            let e = j.current?.getScrollerNode();
            null == e ||
                (0 !== e.clientWidth && (T(e.scrollLeft > 0), A(e.scrollLeft + e.clientWidth < e.scrollWidth - 1)));
        }, []),
        F = i.useCallback(() => {
            let { anchors: e, windowSizes: t } = (function (e) {
                let {
                        scrollerRef: t,
                        containerRef: n,
                        itemSelector: s,
                        maskMarginMultiplier: l,
                        maskWidth: r,
                        singleStep: i,
                    } = e,
                    a = t.current?.getScrollerNode(),
                    o = n.current;
                if (null == a || null == o || a.scrollWidth <= a.clientWidth) return tu;
                let c = Array.from(a.querySelectorAll(s));
                if (0 === c.length) return tu;
                let u = a.clientWidth - 2 * r * l;
                function d(e) {
                    return e.offsetLeft + e.offsetWidth;
                }
                let m = i ? [] : [0],
                    h = [],
                    E = 0;
                for (let e = 0; e < c.length; e++) {
                    E < e && (E = e);
                    let t = c[e].offsetLeft;
                    for (; E + 1 < c.length && d(c[E + 1]) - t <= u;) E++;
                    let n = E - e + 1;
                    if ((h.push(n), i)) {
                        m.push((0, ti.Rg)(a, c[e], o));
                        continue;
                    }
                    if (E === c.length - 1) break;
                    e > 0 && m.push((t + d(c[E])) / 2);
                }
                return h.length < 2 ? tu : (i || m.push(a.scrollWidth), { anchors: m, windowSizes: h });
            })({
                scrollerRef: j,
                containerRef: p,
                itemSelector: s,
                maskWidth: l,
                maskMarginMultiplier: c,
                singleStep: f,
            });
            (y(t), L((t) => (t.length === e.length && t.every((t, n) => t === e[n]) ? t : e)));
        }, [l, s, c, f, L]),
        k = i.useCallback(() => {
            if (null == p.current || p.current?.clientWidth === 0) return R(!0);
            R(p.current?.clientWidth >= 1260);
        }, [p]),
        D = i.useCallback(
            function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    s = j.current?.getScrollerNode();
                if (null == s || H.length < 2 || (null != x && !x(e * n))) return !1;
                let { currentIndex: l, scrollLefts: r } = th(s, H, f),
                    i = f ? n : (M[l] ?? 1),
                    a = Math.max(0, Math.min(H.length - 1, l + e * i));
                return ((_.current = t), s.scrollTo({ left: r[a], behavior: Q }), !0);
            },
            [Q, H, M, f, x],
        ),
        P = (function (e) {
            let { isEnabled: t, advance: n } = e,
                s = i.useRef(null),
                l = i.useCallback(() => {
                    t && n(1, et.pk.AUTO);
                }, [t, n]),
                r = i.useCallback(() => {
                    t &&
                        null != s.current &&
                        (window.clearInterval(s.current), (s.current = window.setInterval(l, 3500)));
                }, [t, l]);
            return (
                i.useEffect(
                    () => (
                        t && (s.current = window.setInterval(l, 3500)),
                        () => {
                            null != s.current && window.clearInterval(s.current);
                        }
                    ),
                    [t, l],
                ),
                r
            );
        })({ isEnabled: v, advance: D }),
        q = i.useCallback(
            function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                D(e, t, n) && P();
            },
            [D, P],
        ),
        w = i.useCallback(
            (e) => {
                0 !== e && q(e > 0 ? 1 : -1, et.pk.AUTO, Math.abs(e));
            },
            [q],
        ),
        B = i.useCallback(
            (e, t) => {
                let n = j.current?.getScrollerNode();
                if (null == n || null == e || !n.contains(e)) return;
                let s = n.getBoundingClientRect(),
                    r = e.getBoundingClientRect(),
                    i = s.left + l - r.left,
                    a = r.right - (s.right - l);
                (i <= 0 && a <= 0) ||
                    ((_.current = et.pk.MANUAL),
                    i > 0
                        ? n.scrollTo({ left: n.scrollLeft - i, behavior: t })
                        : a > 0 && n.scrollTo({ left: n.scrollLeft + a, behavior: t }));
            },
            [l],
        );
    i.useImperativeHandle(E, () => ({ scrollBySteps: w, scrollCardIntoView: (e) => B(e, Q) }), [w, B, Q]);
    let W = i.useCallback(
            (e) => {
                let t = e.target;
                if (!t.matches(":focus-visible")) return;
                let n = t.closest(s);
                null != n && B(n, Q);
            },
            [s, B, Q],
        ),
        V = i.useCallback(() => {
            let e = j.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = th(e, H, f),
                n = _.current ?? et.pk.MANUAL;
            _.current = null;
            let s = N.current;
            N.current = e.scrollLeft;
            let l = e.scrollLeft > s ? et.VU.RIGHT : et.VU.LEFT,
                r = M[t] ?? 1;
            g?.({
                scrollingType: n,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [g, H, M, f]),
        G = i.useCallback(
            (e) => {
                let t = "ArrowLeft" === e.key ? -1 : +("ArrowRight" === e.key);
                if (0 === t) return;
                e.preventDefault();
                let n = j.current?.getScrollerNode();
                if (null == n) return;
                let l = Array.from(n.querySelectorAll(s)),
                    r = e.target.closest(s),
                    i = null == r ? -1 : l.indexOf(r),
                    a = l[i + t],
                    o = null == a ? null : a.matches(td) ? a : a.querySelector(td);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && B(a, "instant"));
            },
            [s, B],
        ),
        K = i.useCallback(() => {
            (U(), F(), k());
        }, [U, F, k]);
    (0, tt.g)(p, K, [], { fireOnMount: !0 });
    let z = a > 0,
        $ = i.useMemo(
            () => ({
                "--custom-scroller-mask-width": `${l}px`,
                "--custom-scroller-overflow-amount": `${a}px`,
                "--custom-scroller-scroll-behavior": Q,
            }),
            [l, a, Q],
        );
    return (0, r.jsxs)("div", {
        className: o()(n, ta.m7),
        ref: p,
        style: $,
        children: [
            d &&
                (0, r.jsxs)("div", {
                    className: ta.rU,
                    children: [
                        (0, r.jsx)(tn.K, {
                            icon: ts.ArrowLargeLeftIcon,
                            variant: "overlay-secondary",
                            onClick: () => q(-1, et.pk.ARROW),
                            disabled: !O,
                            "aria-label": ea.intl.string(ea.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, r.jsx)(tn.K, {
                            icon: tl.ArrowLargeRightIcon,
                            variant: "overlay-secondary",
                            onClick: () => q(1, et.pk.ARROW),
                            disabled: !b,
                            "aria-label": ea.intl.string(ea.t.XiOHRX),
                            tabIndex: -1,
                        }),
                    ],
                }),
            !d &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.RW, { [ta.Q2]: O }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(tn.K, {
                                icon: ts.ArrowLargeLeftIcon,
                                variant: "overlay-secondary",
                                onClick: () => q(-1, et.pk.ARROW),
                                disabled: !O,
                                "aria-label": ea.intl.string(ea.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: o()(ta.k9, ta.K3, { [ta.Q2]: b }),
                            "aria-hidden": !0,
                            children: (0, r.jsx)(tn.K, {
                                icon: tl.ArrowLargeRightIcon,
                                variant: "overlay-secondary",
                                onClick: () => q(1, et.pk.ARROW),
                                disabled: !b,
                                tabIndex: -1,
                                "aria-label": ea.intl.string(ea.t.XiOHRX),
                            }),
                        }),
                    ],
                }),
            (0, r.jsx)("div", {
                className: o()({ [ta.sF]: O && I, [ta.RC]: b && I, [ta.Ni]: z && !O, [ta.GA]: z && !b }),
                children: (0, r.jsx)(te.zC, {
                    ref: C,
                    orientation: "horizontal",
                    onScroll: U,
                    onScrollEnd: V,
                    onFocusCapture: W,
                    onKeyDown: G,
                    style: u ? tm : void 0,
                    className: o()({ [ta.x2]: z, [ta.$o]: f }, ta.XG),
                    children: (0, r.jsxs)(tr.X.Provider, {
                        value: j,
                        children: [
                            t,
                            !f &&
                                H.map((e, t) =>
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
var tx = n(731355),
    tg = n(621466),
    tf = n(805251),
    tv = n(406810),
    tj = n(628284),
    tC = n(65154),
    t_ = n(687966),
    tS = n(155718),
    tN = n(496431),
    tp = n(640708),
    tO = n(287809),
    tT = n(5377),
    tb = n(927813),
    tA = n(541830),
    tI = n(971649),
    tR = n(651892),
    tH = n(417404),
    tL = n(814793),
    tM = n(453384),
    ty = n(639701),
    tQ = n(398025),
    tU = n(440703);
function tF(e) {
    let t = i.useRef(null),
        [n, s] = i.useState({ top: !1, bottom: !1 }),
        l = i.useCallback(() => {
            let e = t.current;
            if (null == e) return;
            let n = e.getDistanceFromTop() > 4,
                l = e.getDistanceFromBottom() > 4;
            s((e) => (e.top === n && e.bottom === l ? e : { top: n, bottom: l }));
        }, []);
    i.useLayoutEffect(() => {
        l();
    }, [l, e]);
    let { topFade: r, bottomFade: a } = (0, e3.z)({
        topFade: +!!n.top,
        bottomFade: +!!n.bottom,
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
var tk = n(221596),
    tD = n(818348),
    tP = n(499621);
function tq(e) {
    let [t, n] = i.useState(!1),
        s = i.useCallback(() => {
            t || (n(!0), e?.(!0));
        }, [t, e]),
        l = i.useCallback(() => {
            t && (n(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: s, onMouseLeave: l, onFocus: s, onBlur: l } };
}
function tw(e) {
    let { hero: t, contentPosition: n, impressionRef: s } = e,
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
                            content_position: n,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        );
    i.useEffect(() => {
        let e = l.current;
        (0, tg.vq)(e, HTMLVideoElement) && (a ? ((e.currentTime = 0), e.play().catch(tD.tE)) : e.pause());
    }, [a]);
    let { hoverSpring: u } = (0, e3.z)({ hoverSpring: +!!a, config: $.config.gentle }),
        d = i.useCallback(() => {
            (0, eU._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ee.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: et.Cy.OPEN_GAME_LINK,
                    position: n,
                    impressionId: s.current?.getId(),
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, n, s]);
    return (0, r.jsxs)(eA.D, {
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
    let { hero: t, game: n, contentPosition: s, shelfImage: l, impressionRef: a } = e,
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
                            content_position: s,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, s],
            ),
        );
    i.useEffect(() => {
        let e = c.current;
        (0, tg.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tD.tE)) : e.pause());
    }, [u]);
    let h = i.useCallback(() => {
            (0, eU._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ee.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: et.Cy.OPEN_GAME_LINK,
                    position: s,
                    impressionId: a.current?.getId(),
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, s, a]),
        { scrollerRef: E, updateFadeEdges: x, maskImage: g } = tF(),
        v = i.useMemo(() => {
            let e = null != n.firstReleaseDate ? new Date(n.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                s = n.genres.at(0);
            return [
                t,
                null != s ? (0, tA.du)(s) : null,
                n.getCompanyByRole(tS.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [n]),
        j = i.useMemo(() => v.length > 0, [v]);
    return (0, r.jsxs)(eA.D, {
        tag: "div",
        className: o()(tP.FW, tP.n7),
        onClick: h,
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
                                children: n.name,
                            }),
                            j &&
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
                                ref: E,
                                className: o()(tP.hw, tP.d1),
                                onScroll: x,
                                fade: !u,
                                children: (0, r.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tP.W1,
                                    children: n.description,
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
    let { heroId: t, quest: n, onQuestCtaClick: s, contentPosition: l, className: a } = e,
        c = i.useMemo(() => new Date(n.config.expiresAt), [n.config.expiresAt]),
        { days: u, hours: d, minutes: E, seconds: x } = (0, tN.A)(c, tb.A.Millis.MINUTE),
        g = i.useMemo(
            () =>
                (0, tT.uN)(
                    { days: u, hours: d, minutes: E, seconds: x },
                    { days: ea.t["Ux/De1"], hours: ea.t.Lzd5Ie, minutes: ea.t.odmpbP },
                ),
            [u, d, E, x],
        ),
        v = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        C = i.useMemo(() => (0, tH.mq)(n.config, v), [n.config, v]),
        _ = i.useMemo(() => {
            var e;
            return (
                (e = n.config),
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
                })((0, tR.xv)(e)) ?? (0, tH.mq)(e, v)
            );
        }, [n.config, v]),
        { completedRatio: S, completedRatioDisplay: N } = (0, eT.O9)(n),
        p = i.useMemo(() => (0, tH.wo)(n.config, v), [n.config, v]),
        {
            isHovering: O,
            hoverProps: T,
            handleClick: b,
        } = (function (e) {
            let { heroId: t, questId: n, contentPosition: s, onQuestCtaClick: l } = e,
                r = (0, eQ.WS)(),
                a = (0, tI.wW)(),
                o = i.useCallback(
                    (e) => {
                        r({
                            adContentId: t,
                            relatedQuestId: n,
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
                    [t, r, s, n],
                ),
                [c, u] = i.useState(!1),
                [d, h] = i.useState(!1),
                E = c || d,
                x = i.useRef(!1);
            return (
                i.useEffect(() => {
                    x.current !== E && ((x.current = E), o(E));
                }, [E, o]),
                {
                    isHovering: E,
                    hoverProps: i.useMemo(
                        () => ({
                            onMouseEnter: () => u(!0),
                            onMouseLeave: () => u(!1),
                            onPointerDown: () => h(!1),
                            onFocus: (e) => {
                                e.target.matches(":focus-visible") && h(!0);
                            },
                            onBlur: (e) => {
                                e.currentTarget.contains(e.relatedTarget) || h(!1);
                            },
                        }),
                        [],
                    ),
                    handleClick: i.useCallback(() => {
                        (l(n),
                            (0, eR.r)({
                                type: eH.F.CLICK_INTERNAL,
                                adCreativeType: m.p.QUEST_HOME_HERO,
                                adCreativeId: t,
                                relatedQuestId: n,
                                questContentCTA: et.Cy.VIEW_QUESTS,
                                surfaceId: ee.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                questContentPosition: s,
                                impressionId: a(),
                            }));
                    }, [l, t, n, s, a]),
                }
            );
        })({ heroId: t, questId: n.id, contentPosition: l, onQuestCtaClick: s }),
        { hoverSpring: A } = (0, e3.z)({ hoverSpring: +!!O, config: $.config.gentle });
    return (0, r.jsxs)(eA.D, {
        tag: "div",
        className: o()(tP.FW, tP.$R, a),
        onClick: b,
        "aria-label": ea.intl.string(ea.t["th2+0j"]),
        [to]: !0,
        ...T,
        children: [
            (0, r.jsx)("div", { className: tP.hu }),
            (0, r.jsxs)(j.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, r.jsx)(tf.E, { type: { text: _ } }),
                    (0, r.jsx)($.animated.div, {
                        style: { opacity: (0, tQ.a)(A.to([0, 1], [1, 0])) },
                        children: (0, r.jsx)(tf.E, { type: { text: g }, icon: tv.ClockIcon }),
                    }),
                ],
            }),
            (0, r.jsx)($.animated.div, {
                className: tP.Tr,
                style: { transform: A.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, r.jsx)(tM.A, {
                    percentComplete: S,
                    overlayText: O && null != p ? `${p}` : void 0,
                    size: 120,
                    children: (0, r.jsx)(ty.A, {
                        quest: n,
                        location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: O,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, r.jsx)($.animated.div, {
                className: tP.tw,
                style: {
                    opacity: (0, tQ.a)(A.to([0, 1], [1, 0])),
                    transform: A.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, r.jsxs)(j.B, {
                    gap: 4,
                    children: [
                        (0, r.jsx)(J.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tP.Ht,
                            children: C,
                        }),
                        (0, r.jsxs)(j.B, {
                            align: "start",
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, r.jsxs)(j.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tP.tv,
                                    children: [
                                        (0, r.jsx)(tj.CircleCheckIcon, {
                                            size: "xs",
                                            color: e4.A.colors.ICON_MUTED.css,
                                            className: tP.K3,
                                        }),
                                        (0, r.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tP.eA,
                                            children: n.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)(j.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tP.qB,
                                    children: [
                                        (0, tL.pv)(n.config) === tx.Z.VIDEO
                                            ? (0, r.jsx)(tC.CirclePlayIcon, {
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
                                            children: N,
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
                        (e.stopPropagation(), b());
                    },
                    text: ea.intl.string(ea.t["th2+0j"]),
                }),
            }),
        ],
    });
}
var tV = n(211824),
    tG = n(164900),
    tK = n(161005);
let tz = [
    { key: "client-theme", icon: e5.PaintPaletteIcon, label: ei.default.TTUKuI },
    { key: "display-name-style", icon: e6.LettersIcon, label: ea.t.NEzEws },
    { key: "app-icon", icon: e7.ClydeIcon, label: ea.t.RPh2ou },
];
function t$(e) {
    let { hero: t, contentPosition: n, impressionRef: s } = e,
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
                            content_position: n,
                        },
                        sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        ),
        c = i.useRef(null),
        [u, d] = i.useState({ top: !1, bottom: !1 }),
        h = i.useCallback(() => {
            let e = c.current;
            if (null == e) return;
            let t = e.getDistanceFromTop() > 4,
                n = e.getDistanceFromBottom() > 4;
            d((e) => (e.top === t && e.bottom === n ? e : { top: t, bottom: n }));
        }, []);
    i.useLayoutEffect(() => {
        h();
    }, [h]);
    let { topFade: E, bottomFade: x } = (0, e3.z)({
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
                questContentPosition: n,
                impressionId: s.current?.getId(),
            }),
                (0, er.A)({ sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF }));
        }, [t.id, n, s]);
    return (0, r.jsxs)("div", {
        className: o()(tG.Nr, tK.Tp, { [tK.D7]: !l }),
        [to]: !0,
        ...a,
        children: [
            (0, r.jsxs)("div", {
                className: tG.$_,
                children: [
                    (0, r.jsx)("div", { className: tG.qx }),
                    (0, r.jsx)(e8.r, { alt: "", ariaHidden: !0, width: 244, className: tG.yr }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: tG.Qs,
                children: [
                    (0, r.jsx)($.animated.div, {
                        className: tG.ns,
                        style: {
                            maskImage: (0, $.to)(
                                [E, x],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, r.jsx)(e9.vN, {
                            children: (0, r.jsx)(te.zC, {
                                ref: c,
                                className: tG.zH,
                                onScroll: h,
                                children: (0, r.jsxs)(j.B, {
                                    gap: 20,
                                    children: [
                                        (0, r.jsxs)(j.B, {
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
                                                        nonPremiumEndDate: tV.Fg,
                                                        premiumEndDate: tV.zv,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, r.jsx)(j.B, {
                                            gap: 8,
                                            children: tz.map((e) => {
                                                let { key: t, icon: n, label: s } = e;
                                                return (0, r.jsxs)(
                                                    j.B,
                                                    {
                                                        direction: "horizontal",
                                                        align: "center",
                                                        gap: 8,
                                                        children: [
                                                            (0, r.jsx)(n, {
                                                                size: "refresh_sm",
                                                                color: e4.A.colors.ICON_DEFAULT.css,
                                                            }),
                                                            (0, r.jsx)(J.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-default",
                                                                children: ea.intl.string(s),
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
let tY = [0, 0.01];
var tX = n(418842),
    tJ = n(129230),
    tZ = n(403362),
    t0 = n(856383);
let t1 = (0, eS.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var t2 = n(792620);
function t4(e, t, n) {
    if (null != n) {
        if (e) {
            let e = n.to({ range: [0, 0.25, 0.75, 1], output: [0, 1, 1, 0] });
            return {
                "--custom-quest-highlight-blur": (0, $.to)([e], (e) => `${25 * e}px`),
                "--custom-quest-highlight-alpha": (0, $.to)([e], (e) => `${e}`),
            };
        }
        if (t) return { opacity: (0, $.to)([n.to({ range: [0, 0.25, 0.75, 1], output: [1, 0.4, 0.4, 1] })], (e) => e) };
    }
}
var t8 = n(531525),
    t5 = n(726356);
function t6(e) {
    let { hero: t, shelfQuests: n, isBannerLoading: s, onQuestCtaClick: l } = e,
        a = (0, tX.C)(),
        { enabled: c } = t1.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        u = (0, D.kV)(t),
        d = G(),
        h = c && !u,
        E = (function (e) {
            let [t, n] = i.useState(null),
                s = i.useContext(tr.X),
                l = el((e) => e.setIsIntroCardScrolledPast);
            return (
                i.useEffect(() => {
                    if (!e || null == t) return;
                    let n = new IntersectionObserver(
                        (e) => {
                            let t = e.at(-1);
                            if (null == t) return;
                            let n = t.rootBounds?.top ?? 0;
                            l(
                                t.boundingClientRect.height > 0 &&
                                    t.intersectionRatio <= 0.01 &&
                                    t.boundingClientRect.top < n,
                            );
                        },
                        { root: s?.current?.getScrollerNode() ?? null, rootMargin: "-30px 0px 0px 0px", threshold: tY },
                    );
                    return (
                        n.observe(t),
                        () => {
                            (n.disconnect(), l(!1));
                        }
                    );
                }, [e, t, s, l]),
                n
            );
        })(u),
        x = i.useMemo(
            () =>
                h
                    ? (n
                          .map((e) => (0, t2.xc)(e) ?? (0, t2._3)(e)?.at(0) ?? null)
                          .filter(tZ.Vq)
                          .at(0) ?? null)
                    : null,
            [n, h],
        ),
        { isLoading: g, data: f, error: v } = (0, e2.I)(x),
        C = (0, e1.A)(f),
        _ = h && null != f && !C;
    i.useEffect(() => {
        h &&
            null != x &&
            null != v &&
            (tJ.default.track(eW.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: m.p.QUEST_HOME_HERO,
                application_ids: [x],
            }),
            t0.A.captureException(v, { tags: { source: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [h, v, t.id, x]);
    let S = i.useMemo(
            () => (_ ? (null != t.shelfImage ? t.shelfImage : (f?.getCoverURL(512) ?? null)) : null),
            [_, t, f],
        ),
        N = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                [n, s] = i.useState(void 0);
            return (
                i.useEffect(() => {
                    let n = !1;
                    return (
                        (null != e
                            ? (async function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                                      n = e0.get(`${e}-${t}`);
                                  if (null != n) return n;
                                  let s = (
                                      await new Promise((n, s) => {
                                          let l = new Image();
                                          ((l.crossOrigin = "Anonymous"),
                                              (l.onerror = (e) => {
                                                  (s(e),
                                                      null != l && ((l.onerror = null), (l.onload = null)),
                                                      (l = null));
                                              }),
                                              (l.onload = () => {
                                                  null != l
                                                      ? (n((0, eZ.Sf)(l, t, 10)),
                                                        (l.onerror = null),
                                                        (l.onload = null),
                                                        (l = null))
                                                      : s("image is null");
                                              }),
                                              (l.src = e));
                                      })
                                  ).map((e) => {
                                      let [t, n, s] = e;
                                      return (0, eJ.Ob)(t, n, s);
                                  });
                                  return (e0.set(`${e}-${t}`, s), s);
                              })(e, t)
                            : Promise.resolve(void 0)
                        )
                            .then((e) => {
                                n || s(e);
                            })
                            .catch(() => {}),
                        () => {
                            n = !0;
                        }
                    );
                }, [e, t]),
                n
            );
        })(
            i.useMemo(() => (null != S ? (0, ey.UX)(S, { format: "webp", width: 400, height: 600 }) : null), [S]),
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
    return s || g
        ? (0, r.jsx)(t7, { numShelfCards: n.length + 1, hasWideLeadingTile: c || u })
        : (0, r.jsx)("div", {
              ref: E,
              children: (0, r.jsx)(tE, {
                  className: o()(t5.vo, { [tK.vo]: u }),
                  overflowAmount: 25,
                  maskWidth: (0, ti.Qm)(a),
                  maskMarginMultiplier: 0.75,
                  children: (0, r.jsxs)(j.B, {
                      className: t5.I2,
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
                                  children: (e, n) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(t$, { hero: t, contentPosition: 0, impressionRef: n }),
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
                                  children: (e, n) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(tw, { hero: t, contentPosition: 0, impressionRef: n }),
                                      }),
                              }),
                          _ &&
                              (0, r.jsx)(ek.Z, {
                                  adContentId: t.id,
                                  adCreativeType: m.p.QUEST_HOME_HERO,
                                  questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, n) =>
                                      (0, r.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, r.jsx)(tB, {
                                              hero: t,
                                              game: f,
                                              shelfImage: S,
                                              contentPosition: 0,
                                              impressionRef: n,
                                          }),
                                      }),
                              }),
                          n.map((e, n) =>
                              (0, r.jsx)(
                                  ek.Z,
                                  {
                                      adContentId: t.id,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      relatedQuestId: e.id,
                                      questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                      questContentPosition: n + 1,
                                      sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                      children: (s) =>
                                          (0, r.jsx)("div", {
                                              ref: (e) => {
                                                  s.current = e;
                                              },
                                              children: (0, r.jsx)(tW, {
                                                  heroId: t.id,
                                                  quest: e,
                                                  onQuestCtaClick: l,
                                                  contentPosition: n + 1,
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
function t7(e) {
    let { numShelfCards: t, hasWideLeadingTile: n, leadingTileClassName: s = t5.E8 } = e,
        l = (0, tX.C)(),
        i = n ? Math.max(t, 3) : Math.max(t, 4);
    return (0, r.jsx)(tE, {
        className: t5.vo,
        overflowAmount: 25,
        maskWidth: (0, ti.Qm)(l),
        maskMarginMultiplier: 0.75,
        children: (0, r.jsx)(j.B, {
            className: t5.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: i }).map((e, t) =>
                (0, r.jsx)("div", { className: o()(t8.m, t5.W_, { [s]: n && 0 === t }) }, t),
            ),
        }),
    });
}
var t3 = n(366010),
    t9 = n(736653),
    ne = n(379261),
    nt = n(328162),
    nn = n(866665),
    ns = n(194261),
    nl = n(318254),
    nr = n(947641),
    ni = n(262056),
    na = n(870273),
    no = (((l = {}).LOCKED = "locked"), (l.CLAIMABLE = "claimable"), (l.CLAIMED = "claimed"), l);
function nc(e) {
    let { reward: t, className: n } = e,
        s = (function (e) {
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
    return null == s
        ? null
        : (0, r.jsx)("div", { className: n, children: (0, r.jsx)(tf.E, { type: { text: s }, variant: "primary" }) });
}
var nu = n(265872),
    nd = n(165862),
    nm = n(477782),
    nh = n(365199),
    nE = n(797553);
function nx(e) {
    return (0, h.bG)([tO.default], () => tO.default.getCurrentUser()?.isStaff() === !0)
        ? (0, r.jsx)(ng, { ...e })
        : null;
}
function ng(e) {
    let { heroId: t, className: n, onOpen: s, onClose: l } = e,
        a = (0, ez.c)(t),
        o = i.useRef(null);
    return a
        ? (0, r.jsx)(nu.Y, {
              targetElementRef: o,
              position: "bottom",
              align: "right",
              onRequestOpen: s,
              onRequestClose: l,
              animation: nu.Y.Animation.NONE,
              renderPopout: (e) => {
                  let { closePopout: n } = e;
                  return (0, r.jsx)(nd.W, {
                      "data-menu-migrated": !0,
                      navId: "quest-series-reward-preview",
                      onClose: n,
                      onSelect: n,
                      "aria-label": ea.intl.string(ea.t.ogxXGq),
                      children: (0, r.jsx)(nm.rX, {
                          label: ea.intl.string(ea.t["Ape+mm"]),
                          children: (0, r.jsx)(nm.Dr, {
                              id: "reset-reward",
                              label: ea.intl.string(ea.t.btEz0m),
                              action: () => (0, nE.s6)(t),
                          }),
                      }),
                  });
              },
              children: (e) =>
                  (0, r.jsx)("div", {
                      ref: o,
                      className: n,
                      children: (0, r.jsx)(tn.K, {
                          ...e,
                          icon: nh.MoreHorizontalIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": ea.intl.string(ea.t["Ape+mm"]),
                      }),
                  }),
          })
        : null;
}
var nf = n(926304),
    nv = n(869431);
function nj(e) {
    let { claimState: t, totalCount: n, isClaiming: s, onClick: l } = e;
    switch (t) {
        case no.CLAIMED:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "secondary",
                onClick: l,
                text: ea.intl.string(ea.t.vTgCWx),
            });
        case no.CLAIMABLE:
            return (0, r.jsx)(f.$, {
                fullWidth: !0,
                variant: "expressive",
                icon: nt.LockUnlockedIcon,
                loading: s,
                onClick: l,
                text: ea.intl.string(ea.t.cfY4PE),
            });
        case no.LOCKED:
            return (0, r.jsx)(nn.m, {
                text: ea.intl.formatToPlainString(ea.t.DHHjEO, { count: n }),
                position: "top",
                tag: "div",
                asContainer: !0,
                children: (0, r.jsx)(f.$, {
                    fullWidth: !0,
                    disabled: !0,
                    variant: "expressive",
                    icon: ns.LockIcon,
                    text: ea.intl.string(ea.t.cfY4PE),
                }),
            });
    }
}
let nC = i.memo(function (e) {
    let { quest: t, isCompleted: n, onClick: s } = e,
        l = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        a = (0, tH.wo)(t.config, l),
        { completedRatio: c, completedRatioDisplay: u } = (0, eT.O9)(t),
        d = (0, eT.fc)(t),
        m = (0, na.mU)({
            quest: t,
            taskDetails: d,
            location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
            sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
            withoutMarkdown: !0,
        }),
        [E, x] = i.useState(!1),
        [g, f] = i.useState(!1),
        v = E || g,
        j =
            null != a
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(nl.OrbsIcon, { size: "xxs", color: "currentColor" }),
                          (0, r.jsx)(J.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: ea.intl.formatToPlainString(ea.t.YMor7k, { count: a }),
                          }),
                      ],
                  })
                : (0, r.jsx)(J.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      lineClamp: 1,
                      className: nf.eI,
                      children: (0, tH.mq)(t.config, l),
                  });
    return (0, r.jsxs)(eA.D, {
        className: o()(nf.W0, nv.nM),
        "data-marquee-active": g,
        onClick: () => s(t.id),
        onMouseEnter: () => x(!0),
        onMouseLeave: () => x(!1),
        onFocus: () => f(!0),
        onBlur: () => f(!1),
        children: [
            (0, r.jsx)("div", {
                className: o()(nf.Sb, { [nf.Gt]: n && !v }),
                children: (0, r.jsx)(tM.A, {
                    size: 41,
                    style: "small",
                    percentComplete: c,
                    overlayText: v ? u : void 0,
                    overlayTextVariant: "body-xs/medium",
                    children: (0, r.jsxs)("div", {
                        className: nf.LL,
                        children: [
                            (0, r.jsx)(ty.A, {
                                quest: t,
                                location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                autoplay: !1,
                                fullWidth: !0,
                            }),
                            n &&
                                (0, r.jsx)("div", {
                                    className: nf.Nd,
                                    children: (0, r.jsx)(nr.CheckmarkLargeBoldIcon, {
                                        size: "xs",
                                        color: e4.A.colors.STATUS_POSITIVE,
                                    }),
                                }),
                        ],
                    }),
                }),
            }),
            (0, r.jsxs)("div", {
                className: nf.HG,
                children: [
                    (0, r.jsx)("div", {
                        className: nf.Oj,
                        children: (0, r.jsx)(ne.r, { variant: "body-sm/medium", children: m }),
                    }),
                    n
                        ? (0, r.jsxs)("div", {
                              className: nf.Ki,
                              "data-interacting": v,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: o()(nf.d1, nf.c3),
                                      "aria-hidden": v,
                                      children: (0, r.jsx)(J.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: ea.intl.string(ea.t.vlGTLf),
                                      }),
                                  }),
                                  (0, r.jsx)("div", { className: o()(nf.d1, nf.tN), "aria-hidden": !v, children: j }),
                              ],
                          })
                        : (0, r.jsx)("div", { className: nf.d1, children: j }),
                ],
            }),
        ],
    });
});
function n_(e) {
    let { heroId: t, series: n, onTaskClick: s, onClaimClick: l } = e,
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        { rewardQuest: c } = n,
        u = c.config.rewardsConfig.rewards.at(0),
        d = null != u ? (0, tH.mq)(c.config, a) : null,
        m = (function (e) {
            let { isAllCompleted: t, isClaimed: n } = e;
            return n ? "claimed" : t ? "claimable" : "locked";
        })(n),
        [E, x] = i.useState(!1),
        [g, f] = i.useState(!1),
        { scrollerRef: v, updateFadeEdges: C, maskImage: _ } = tF(n.quests.length);
    return (0, r.jsxs)("div", {
        className: nf.Nr,
        [to]: !0,
        onMouseEnter: () => x(!0),
        onMouseLeave: () => x(!1),
        children: [
            (0, r.jsxs)("div", {
                className: nf.Kg,
                children: [
                    null != u && (0, r.jsx)(nc, { reward: u, className: nf.b7 }),
                    (0, r.jsxs)(j.B, {
                        align: "center",
                        justify: "center",
                        gap: 16,
                        className: nf.IP,
                        children: [
                            (0, r.jsx)(nn.m, {
                                text: ea.intl.string(ea.t.mNK32X),
                                position: "top",
                                children: (0, r.jsx)("div", {
                                    className: nf.Aj,
                                    children: (0, r.jsx)(ni.A, {
                                        current: n.completedCount,
                                        target: n.totalCount,
                                        strokeWidth: 4,
                                        children: (0, r.jsxs)("div", {
                                            className: nf.Du,
                                            children: [
                                                (0, r.jsx)(ty.A, {
                                                    quest: c,
                                                    location: tk.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                                                    questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                                    className: nf.x6,
                                                    fullWidth: !0,
                                                }),
                                                (0, r.jsx)("div", {
                                                    className: nf.B1,
                                                    children: (0, r.jsx)(J.E, {
                                                        variant: "body-lg/medium",
                                                        color: "text-strong",
                                                        className: nf.sh,
                                                        children: `${n.completedCount}/${n.totalCount}`,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                            (0, r.jsxs)(j.B, {
                                align: "center",
                                gap: 4,
                                className: nf.zN,
                                children: [
                                    (0, r.jsx)(J.E, {
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 2,
                                        className: nf.Ht,
                                        children: d,
                                    }),
                                    (0, r.jsx)(J.E, {
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children:
                                            m === no.CLAIMED
                                                ? ea.intl.string(ea.t.B2FrZ9)
                                                : ea.intl.format(ea.t.Okjub1, {
                                                      completed: n.completedCount,
                                                      total: n.totalCount,
                                                  }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        children: (0, r.jsx)(nj, {
                            claimState: m,
                            totalCount: n.totalCount,
                            isClaiming: n.isClaiming,
                            onClick: l,
                        }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: nf.Qw,
                children: [
                    (0, r.jsxs)("div", {
                        className: nf.J8,
                        children: [
                            (0, r.jsx)(j.B, {
                                gap: 8,
                                fullWidth: !1,
                                padding: { left: 24, right: 24 },
                                className: nf.Uy,
                                children: (0, r.jsx)(eq.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: ea.intl.format(ea.t.YUUS6I, { count: n.totalCount }),
                                }),
                            }),
                            (0, r.jsx)(nx, {
                                heroId: t,
                                className: o()(nf.sr, { [nf.e$]: E || g }),
                                onOpen: () => f(!0),
                                onClose: () => f(!1),
                            }),
                        ],
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        className: nf.C7,
                        children: ea.intl.string(ea.t.tXrSEX),
                    }),
                    (0, r.jsx)($.animated.div, {
                        className: nf.Ue,
                        style: { maskImage: _ },
                        children: (0, r.jsx)(te.Ch, {
                            ref: v,
                            className: o()(nf.ig, tP.d1),
                            onScroll: C,
                            fade: !E,
                            children: (0, r.jsx)(j.B, {
                                gap: 16,
                                fullWidth: !1,
                                padding: { top: 4, left: 24, right: 24, bottom: 16 },
                                children: n.quests.map((e) =>
                                    (0, r.jsx)(
                                        nC,
                                        { quest: e, isCompleted: n.completedQuestIds.has(e.id), onClick: s },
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
var nS = n(51551);
function nN(e) {
    let { endsAt: t } = e,
        n = i.useMemo(() => new Date(t), [t]),
        { days: s, hours: l } = (0, tN.A)(n, tb.A.Millis.MINUTE),
        a =
            s > 0
                ? ea.intl.formatToPlainString(ea.t["TuX+HW"], { days: s })
                : ea.intl.formatToPlainString(ea.t.jvorWm, { hours: Math.max(l, 1) });
    return (0, r.jsx)(tf.E, { type: { text: a }, icon: tv.ClockIcon, variant: "expressive" });
}
function np(e) {
    let { hero: t, series: n, isBannerLoading: s, onQuestCtaClick: l } = e,
        a = (0, tX.C)(),
        c = (0, t9.Ay)(),
        u = c === eW.NJ8.DARK || c === eW.NJ8.ASH,
        d = (0, ti.Qm)(a),
        h = i.useRef(null),
        E = i.useRef(new Map()),
        x = i.useCallback((e) => {
            let t = E.current.get(e);
            null != t && h.current?.scrollCardIntoView(t);
        }, []),
        g = (function (e) {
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
        })(n.rewardsConfig.rewards.at(0)?.type),
        f = n.rewardQuest.config,
        v = f.cosponsorMetadata?.name ?? f.messages.gamePublisher,
        C = i.useRef(null),
        _ = i.useCallback(() => {
            (0, eU._Q)(
                { adContentId: t.id, adCreativeType: m.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: ee.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: et.Cy.OPEN_GAME_LINK,
                    impressionId: C.current?.current?.getId(),
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.id, t.cta]);
    return s
        ? (0, r.jsx)(t7, { numShelfCards: n.quests.length + 1, hasWideLeadingTile: !0, leadingTileClassName: nS.Ye })
        : (0, r.jsxs)("div", {
              className: o()(nS.kL, { [nS.iY]: (0, t3.q)(c), [nS.gi]: u }),
              children: [
                  (0, r.jsxs)("div", {
                      className: nS.wx,
                      children: [
                          null != t.sponsorImage &&
                              (0, r.jsx)(eA.D, {
                                  className: nS.V8,
                                  "aria-label": t.cta.buttonLabel,
                                  onClick: _,
                                  children: (0, r.jsx)(eb._M, {
                                      id: "QuestHomeSeriesShelf_sponsorImage",
                                      children: (e) =>
                                          (0, r.jsx)("img", { ref: e, src: t.sponsorImage, alt: "", className: nS.os }),
                                  }),
                              }),
                          (0, r.jsxs)("div", {
                              className: nS.qd,
                              children: [
                                  (0, r.jsx)(J.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: v,
                                  }),
                                  null != g &&
                                      (0, r.jsx)(J.E, {
                                          variant: "display-xs",
                                          color: "text-strong",
                                          lineClamp: 1,
                                          className: nS.XD,
                                          children: g,
                                      }),
                              ],
                          }),
                          (0, r.jsx)("div", { className: nS.b4, children: (0, r.jsx)(nN, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, r.jsx)(tE, {
                      controlRef: h,
                      overflowAmount: 25,
                      maskWidth: d,
                      maskMarginMultiplier: 0.75,
                      children: (0, r.jsxs)(j.B, {
                          className: t5.I2,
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
                                  children: (e, s) =>
                                      (0, r.jsx)("div", {
                                          className: nS.Nr,
                                          ref: (t) => {
                                              ((e.current = t), (C.current = s));
                                          },
                                          children: (0, r.jsx)(n_, {
                                              heroId: t.id,
                                              series: n,
                                              onTaskClick: x,
                                              onClaimClick: tD.tE,
                                          }),
                                      }),
                              }),
                              n.quests.map((e, n) =>
                                  (0, r.jsx)(
                                      ek.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: m.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: n + 1,
                                          sourceQuestContent: ee.uF.QUEST_HOME_HERO_SHELF,
                                          children: (s) =>
                                              (0, r.jsx)("div", {
                                                  className: nS.Nr,
                                                  ref: (t) => {
                                                      ((s.current = t),
                                                          null != t ? E.current.set(e.id, t) : E.current.delete(e.id));
                                                  },
                                                  children: (0, r.jsx)(tW, {
                                                      heroId: t.id,
                                                      quest: e,
                                                      onQuestCtaClick: l,
                                                      contentPosition: n + 1,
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
var nO = n(74498);
function nT(e) {
    let { showHexagonCampaignOverlay: t = !1 } = e;
    return (0, r.jsx)("div", {
        className: o()(nO.Np, { [nO.Zv]: t }),
        children: t && (0, r.jsx)("div", { className: nO.hl }),
    });
}
function nb(e) {
    let { heroImage: t, heroVideo: n } = e,
        s = i.useRef(null);
    (0, eD.A)(s);
    let l = i.useMemo(() => (null != n ? (0, ey.WV)(n) : null) ?? t, [n, t]);
    return (0, r.jsx)(eb._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, r.jsx)(eF.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: s,
                imageAsset: {
                    alt: "",
                    className: nO.LY,
                    asset: { url: l, mimetype: (0, ey.vm)(l), isAnimated: !1 },
                    assetId: l,
                },
                videoAsset: {
                    alt: "",
                    className: nO.LY,
                    asset: { url: n, mimetype: (0, ey.vm)(n), isAnimated: !0 },
                    assetId: n,
                },
            }),
    });
}
function nA(e) {
    let { heroImage: t, heroVideo: n, showHexagonCampaignOverlay: s } = e;
    return null == n
        ? (0, r.jsxs)("div", {
              className: nO.Tv,
              children: [
                  (0, r.jsx)(nT, { showHexagonCampaignOverlay: s }),
                  (0, r.jsx)("div", {
                      className: nO.LO,
                      children: (0, r.jsx)(eb._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, r.jsx)("img", { ref: e, className: nO.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(nO.LO, nO.jx, nO.hw),
                      children: (0, r.jsx)("img", { className: nO.LY, src: t, alt: "" }),
                  }),
                  (0, r.jsx)("div", {
                      className: o()(nO.LO, nO.jx, nO.Co),
                      children: (0, r.jsx)("img", { className: nO.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, r.jsxs)("div", {
              className: nO.Tv,
              children: [
                  (0, r.jsx)(nT, { showHexagonCampaignOverlay: s }),
                  (0, r.jsx)("div", { className: nO.LO, children: (0, r.jsx)(nb, { heroImage: t, heroVideo: n }) }),
              ],
          });
}
function nI(e) {
    let { hero: t, hasFetchedQuests: n, hasNoAccessibleQuests: s } = e,
        l = (0, eQ.WS)(),
        r = i.useRef(!1);
    return (
        i.useEffect(() => {
            let e = t.questIds;
            n &&
                null != e &&
                e.length > 0 &&
                s &&
                !r.current &&
                ((r.current = !0),
                l({
                    adContentId: t.id,
                    adCreativeType: m.p.QUEST_HOME_HERO,
                    event: eW.HAw.QUEST_HOME_HERO_MISSING_QUESTS,
                    properties: { missing_quest_ids: e },
                    sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                }));
        }, [n, s, t.id, t.questIds, l]),
        null
    );
}
function nR(e) {
    let { hero: t, onQuestCtaClick: n, isBannerLoading: s } = e,
        l = (0, h.bG)([eL.A], () => eL.A.quests),
        a = (0, h.bG)([eL.A], () => eL.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, eT.t9)(t),
        d = (0, eT.L0)(t),
        { dismissQuestHomeHeroContent: E } = (0, ez.I)();
    i.useEffect(() => {
        E();
    }, [E]);
    let x = i.useMemo(() => t.questIds?.filter((e) => l.has(e)) ?? [], [l, t.questIds]),
        v = x[0],
        { enabled: C } = eM.Ay.useConfig({ location: tk.rE.QUEST_HOME_HERO });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ek.Z, {
                adContentId: t.id,
                adCreativeType: m.p.QUEST_HOME_HERO,
                questContent: ee.uF.QUEST_HOME_HERO,
                sourceQuestContent: ee.uF.QUEST_HOME_HERO,
                children: (e, l) =>
                    (0, r.jsxs)("div", {
                        className: nO.vN,
                        children: [
                            (0, r.jsx)(nI, { hero: t, hasFetchedQuests: a, hasNoAccessibleQuests: 0 === x.length }),
                            (0, r.jsx)(eK, {
                                ref: (t) => {
                                    e.current = s ? null : t;
                                },
                                adContentId: t.id,
                                className: o()({ [nO.lX]: s, [nO.UI]: null != d }),
                                topContent: (0, r.jsxs)(j.B, {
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
                                                        className: nO.wm,
                                                    }),
                                            }),
                                        (0, r.jsx)(J.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: nO.yu,
                                            children: ea.intl.string(ea.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    C &&
                                    (0, r.jsx)(eA.D, {
                                        tag: "div",
                                        className: nO.fj,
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
                                                    (n(v),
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
                                background: (0, r.jsx)(nA, {
                                    heroImage: t.heroImage,
                                    heroVideo: t.heroVideo,
                                    showHexagonCampaignOverlay: (0, w.Tn)(t),
                                }),
                            }),
                        ],
                    }),
            }),
            null != d
                ? (0, r.jsx)(np, { hero: t, series: d, isBannerLoading: s, onQuestCtaClick: n })
                : u && (0, r.jsx)(t6, { hero: t, isBannerLoading: s, shelfQuests: c, onQuestCtaClick: n }),
        ],
    });
}
function nH() {
    return (0, r.jsx)("div", { className: o()(eV.iE, eV.FG, eV.B3), children: (0, r.jsx)(eI.y, {}) });
}
var nL = n(73153);
n(667532);
var nM = n(890497),
    ny = n(663417),
    nQ = n(624479),
    nU = n(416052),
    nF = n(417098);
function nk(e) {
    let { error: t } = e,
        n = t.getAnyErrorMessage();
    return (0, r.jsx)(nF.$T, {
        color: nF.Hv.DANGER,
        children: (0, r.jsx)("div", { children: null != n ? n : ea.intl.string(ea.t.ZErSg5) }),
    });
}
var nD = n(602853),
    nP = n(817281),
    nq = n(688810),
    nw = n(270746),
    nB = n(413599),
    nW = n(912875);
let nV = function () {
    let { analyticsLocations: e } = (0, nq.Ay)(),
        t = (0, h.bG)([nB.A], () => nB.A.theme),
        n = i.useRef(null);
    i.useEffect(() => {
        null == n.current && (n.current = t);
    }, [t]);
    let s = (0, nD.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.LIGHT),
        l = (0, nD.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.DARK),
        a = (0, nD.r)(e4.A.colors.BACKGROUND_BASE_LOW, eW.NJ8.ONYX),
        o = i.useMemo(
            () => [
                { theme: eW.NJ8.LIGHT, label: ea.t.K2sFfo, color: s.hex() },
                { theme: eW.NJ8.DARK, label: ea.t.b8Cei3, color: l.hex() },
                { theme: eW.NJ8.ONYX, label: ea.t.Do4ZJx, color: a.hex() },
            ],
            [s, l, a],
        ),
        c = i.useCallback(
            (t) => {
                ((0, nw.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, nP.u_)({ theme: t }));
            },
            [e],
        ),
        u = i.useCallback(() => {
            null != n.current && c(n.current);
        }, [c]);
    return (0, r.jsx)("div", {
        className: nW.N,
        children: (0, r.jsxs)("div", {
            className: nW.t7,
            children: [
                o.map((e) =>
                    (0, r.jsxs)(
                        eA.D,
                        {
                            tag: "div",
                            className: nW.Du,
                            onClick: () => c(e.theme),
                            "aria-label": ea.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, r.jsx)("div", {
                                    className: `${nW.WT} ${t === e.theme ? nW.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, r.jsx)("span", { className: nW.i, children: ea.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, r.jsx)(tn.K, {
                    onClick: u,
                    "aria-label": ea.intl.string(ea.t.yBZMsQ),
                    icon: ny.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var nG = n(219354);
let nK = function (e) {
    let { questId: t, setQuestId: n, quest: s, refreshQuest: l } = e,
        [a, o] = i.useState(!1),
        [c, u] = i.useState(!1),
        d = i.useRef(null),
        m = (0, eT.pT)(),
        E = (0, h.bG)([eL.A], () => (null != t ? eL.A.getFetchQuestPreviewError(t) : null), [t]),
        x = (0, h.bG)([eL.A], () => null != t && eL.A.isFetchingQuestPreview(t), [t]),
        v = i.useMemo(() => {
            let e = m.map((e) => ({
                id: e.id,
                label: `${e.config?.messages?.questName ?? e.id} (${e.id})`,
                value: e.id,
            }));
            return (null == t || e.some((e) => e.value === t) || e.unshift({ id: t, label: t, value: t }), e);
        }, [m, t]),
        j = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, nE.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        C = i.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, nE.UZ)(t);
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
                    await (0, nE.Yb)(t, e);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        S = i.useCallback(
            (e) => {
                (0, eC.uJ)(e) || null == n || n(e);
            },
            [n],
        );
    return (0, r.jsxs)("div", {
        className: nG.Fr,
        children: [
            (0, r.jsx)("div", {
                children: (0, r.jsx)("div", {
                    className: nG.Br,
                    children: (0, r.jsxs)("div", {
                        className: nG.bo,
                        children: [
                            (0, r.jsx)(nV, {}),
                            (0, r.jsxs)("div", {
                                className: nG.b8,
                                children: [
                                    (0, r.jsx)(
                                        nM.Z,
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
                                                if ((0, eC.uJ)(t?.trim())) return e;
                                                let n = e.filter(
                                                    (e) =>
                                                        e.label.toLowerCase().includes(t.toLowerCase()) ||
                                                        e.value.toLowerCase().includes(t.toLowerCase()),
                                                );
                                                return 0 === n.length && "" !== t.trim()
                                                    ? [{ label: t.trim(), value: t.trim() }]
                                                    : n;
                                            },
                                        },
                                        `${t}-${s?.config?.messages?.questName ?? ""}`,
                                    ),
                                    (0, r.jsx)(tn.K, {
                                        onClick: l,
                                        "aria-label": ea.intl.string(ea.t.wzzjk9),
                                        icon: ny.RefreshIcon,
                                        loading: x,
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            }),
            null != t &&
                null != s &&
                (0, r.jsx)("div", {
                    className: nG.in,
                    children: (0, r.jsxs)(g.e, {
                        className: nG.xv,
                        children: [
                            (0, r.jsx)(f.$, {
                                onClick: j,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ea.intl.string(ea.t.jQEfRT),
                            }),
                            (0, r.jsx)(f.$, {
                                onClick: C,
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
                            (0, r.jsx)(nu.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        className: nG.PP,
                                        children: (0, r.jsx)("div", {
                                            className: nG.sH,
                                            children: (0, r.jsx)(nU.A, {
                                                value: tD.Sb.QUEST_PREVIEW_TOOL_2(t),
                                                text: ea.intl.string(ea.t.WqhZss),
                                                autoFocus: !0,
                                            }),
                                        }),
                                    }),
                                children: (e) =>
                                    (0, r.jsx)(tn.K, {
                                        ...e,
                                        buttonRef: d,
                                        onClick: () => u(!c),
                                        "aria-label": ea.intl.string(ea.t.rNGQfD),
                                        icon: nQ.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != E ? (0, r.jsx)(nk, { error: E }) : null,
            x ? (0, r.jsx)(eI.y, {}) : null,
        ],
    });
};
var nz = n(95362),
    n$ = n(761508),
    nY = n(425069);
function nX() {
    return (0, r.jsx)("div", { className: nY.y });
}
var nJ = n(834615),
    nZ = n(34665);
let n0 = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: nZ.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nZ.R_,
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
                            children: (0, r.jsx)(nJ.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var n1 = n(66246),
    n2 = n(717695),
    n4 = n(466209),
    n8 = n(83978);
let n5 = function (e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: n4.wp,
            children: [
                (0, r.jsx)(eq.D, {
                    className: n4.Oo,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.rjVPdM),
                }),
                (0, r.jsx)("div", {
                    className: n4.RE,
                    children: (0, r.jsx)("div", {
                        className: n4.Z,
                        children: (0, r.jsx)("div", {
                            className: n8.C3,
                            children: (0, r.jsx)(n2.A, {
                                children: (0, r.jsx)(eb.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: m.p.QUEST,
                                    children: (0, r.jsx)(n1.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var n6 = n(10394);
function n7(e) {
    let { quest: t } = e;
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: nZ.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nZ.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.gWinpQ),
                }),
                (0, r.jsx)("div", {
                    className: nZ.YT,
                    children: (0, r.jsx)(n6.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var n3 = n(632623),
    n9 = n(622409);
let se = function (e) {
    let { questId: t } = e;
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: nZ.B0,
            children: [
                (0, r.jsx)(eq.D, { variant: "heading-sm/semibold", children: ea.intl.string(ea.t.IcljUu) }),
                (0, r.jsx)("div", {
                    className: n9.wu,
                    children: (0, r.jsx)("span", { className: n9.cy, children: ea.intl.string(ea.t.q97mEu) }),
                }),
                (0, r.jsx)("div", {
                    className: n9.oU,
                    children: (0, r.jsx)("div", {
                        className: n9.zx,
                        children: (0, r.jsx)("div", {
                            className: n9.Lj,
                            children: (0, r.jsx)("div", {
                                className: n9.n0,
                                children: (0, r.jsx)(n3.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var st = n(793217),
    sn = n(484810);
function ss(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: sn.y, children: t });
}
var sl = n(612324),
    sr = n(270045),
    si = n(79545),
    sa = n(173936),
    so = n(914410),
    sc = n(426110),
    su = n(742070),
    sd = n(409626),
    sm = n(646917),
    sh = n(743368),
    sE = n(452411),
    sx = n(321538),
    sg = n(964051);
function sf(e) {
    let { quest: t, questContent: n, sourceQuestContent: s, isHovering: l, contentPosition: i, rowIndex: a } = e,
        c = (0, si.Pd)(t),
        { ctaOnHover: u } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        d = (0, h.bG)([eL.A], () => c === si.UA.UNENROLLED && null != eL.A.questEnrollmentBlockedUntil, [c]),
        m = !(0, t2.no)(t) || ![si.UA.ENROLLED, si.UA.UNENROLLED, si.UA.INCOMPLETE].includes(c),
        E = c === si.UA.EXPIRED || c === si.UA.EXPIRED_CLAIMED || (c === si.UA.CLAIMED && (0, t2.GL)(t)),
        x = (0, eT.do)({ quest: t, content: n, ctaContent: et.Cy.OPEN_GAME_LINK, sourceQuestContent: s });
    return (0, r.jsxs)("div", {
        className: o()(sg.lO, { [sg.Fq]: l || !u }),
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, r.jsx)("div", { className: sg.Cj }),
            (0, r.jsx)(eP.N, {
                theme: eW.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, r.jsx)("div", {
                        className: o()(e, sg.tn),
                        children: (0, r.jsxs)(g.e, {
                            direction: "horizontal",
                            fullWidth: !0,
                            wrap: !1,
                            size: "md",
                            children: [
                                m &&
                                    (E
                                        ? (0, r.jsx)(f.$, {
                                              variant: "secondary",
                                              text: t.config.ctaConfig.buttonLabel,
                                              onClick: x,
                                          })
                                        : (0, r.jsx)(nn.m, {
                                              text: ea.intl.string(ea.t.LLLLPD),
                                              position: "top",
                                              align: "center",
                                              ariaHidden: !0,
                                              children: (0, r.jsx)(tn.K, {
                                                  variant: "secondary",
                                                  icon: sh.LinkExternalMediumIcon,
                                                  "aria-label": ea.intl.string(ea.t.LLLLPD),
                                                  onClick: x,
                                              }),
                                          })),
                                !E &&
                                    !d &&
                                    (0, r.jsx)(sE.A, {
                                        quest: t,
                                        surface: si.V3.QUEST_HOME_TILE_V2_FOOTER,
                                        analyticsCtxQuestContent: n,
                                        analyticsCtxSourceQuestContent: s,
                                        analyticsCtxQuestContentPosition: i,
                                        analyticsCtxQuestContentRowIndex: a,
                                    }),
                                d &&
                                    (0, r.jsx)(f.$, {
                                        variant: "overlay-primary",
                                        text: ea.intl.string(ea.t.vY9GgG),
                                        onClick: () => (0, sx.m6)(t, n, s),
                                    }),
                            ],
                        }),
                    }),
            }),
        ],
    });
}
var sv = n(443541),
    sj = n(106799),
    sC = n(476334);
function s_(e) {
    let { quest: t, questContent: n, sourceQuestContent: s, isHovering: l } = e,
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = (0, tH.mq)(t.config, a),
        u = (0, tH.ks)(t.config),
        d = (0, tH.wo)(t.config, a),
        { completedRatio: m } = (0, eT.O9)(t),
        E = (0, si.Pd)(t),
        x = (0, eT.Hv)(),
        g = E === si.UA.CLAIMED || E === si.UA.EXPIRED_CLAIMED,
        f = g || E === si.UA.COMPLETED || E === si.UA.EXPIRED_CLAIMABLE,
        v = (0, k.ix)({ quest: t, questContent: n, sourceQuestContent: s }),
        j = i.useCallback(
            (e) => {
                if ((e.stopPropagation(), x && !g)) {
                    ((0, eB.Y5)({
                        questId: t.id,
                        questContent: n,
                        questContentCTA: et.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: s,
                    }),
                        (0, sx.FS)());
                    return;
                }
                v();
            },
            [v, x, g, t.id, n, s],
        ),
        C = (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(ty.A, {
                    quest: t,
                    location: tk.rE.QUEST_HOME_DESKTOP,
                    questContent: n,
                    autoplay: l,
                    lazyLoad: !0,
                    className: sC.al,
                    fullWidth: !0,
                    sourceQuestContent: s,
                }),
                g &&
                    (0, r.jsx)("div", {
                        className: sC.EY,
                        children: (0, r.jsx)(nr.CheckmarkLargeBoldIcon, {
                            className: sC.AM,
                            size: "sm",
                            color: "currentColor",
                        }),
                    }),
                E === si.UA.EXPIRED &&
                    (0, r.jsx)("div", {
                        className: sC.EY,
                        children: (0, r.jsx)(ns.LockIcon, { size: "sm", className: sC.Sz, color: "currentColor" }),
                    }),
            ],
        }),
        _ = (0, r.jsx)("div", { className: E === si.UA.UNENROLLED ? sC.fm : sC.n5, children: C }),
        S = (0, r.jsx)(tM.A, { size: 66, percentComplete: m, useAltStyle: !0, children: _ }),
        N = f
            ? (0, r.jsx)(eA.D, {
                  className: sC.q9,
                  onClick: j,
                  "aria-label": g
                      ? (0, tH.r7)(t.config)
                          ? ea.intl.string(ea.t.bAGFz3)
                          : ea.intl.string(ea.t.vTgCWx)
                      : ea.intl.string(ea.t.cfY4PE),
                  children: S,
              })
            : S;
    return (0, r.jsxs)("div", {
        className: o()(sC.CZ, { [sC.Pv]: l }),
        children: [
            (0, r.jsx)(eP.N, {
                theme: eW.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, r.jsx)("div", {
                        className: o()(e, sC.tE, { [sC.cB]: l }),
                        children: E === si.UA.UNENROLLED ? _ : N,
                    }),
            }),
            (0, r.jsxs)("div", {
                className: o()(sC.FS, { [sC.IR]: l }),
                children: [
                    (0, r.jsx)(J.E, {
                        variant: "body-sm/medium",
                        className: sC.$K,
                        children: t.config.cosponsorMetadata?.name ?? t.config.messages.gamePublisher,
                    }),
                    (0, r.jsxs)("div", {
                        className: o()(sC.oV, { [sC.FJ]: l }),
                        children: [
                            u && (0, r.jsx)(sj.A, { className: sC.Kq, customSize: 14 }),
                            (0, r.jsx)(
                                J.E,
                                {
                                    variant: "body-md/medium",
                                    className: sC.zN,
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
var sS = n(604970);
function sN(e) {
    let { quest: t, questContent: n, isHovering: s, sourceQuestContent: l, contentPosition: a, rowIndex: c } = e,
        u = i.useRef(null),
        d = (0, na.A9)(t, l, tk.rE.QUEST_HOME_DESKTOP, sd.GameProfileSources.QuestHome, u),
        m = (0, sm.z)(),
        h = (0, eT.SD)(t, m);
    return (0, r.jsxs)("div", {
        ref: u,
        className: sS.qr,
        children: [
            (0, r.jsx)(s_, { quest: t, questContent: n, sourceQuestContent: l, isHovering: s }),
            (0, r.jsxs)("div", {
                className: sS.yM,
                children: [
                    (0, r.jsxs)("div", {
                        className: sS.Wi,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: o()(sS.Wj, sS.h_, { [sS.C4]: s }),
                                children: d,
                            }),
                            (0, r.jsx)(J.E, {
                                "aria-hidden": !0,
                                variant: "body-sm/normal",
                                lineClamp: 1,
                                className: o()(sS.Wj, sS.XV, { [sS.Hz]: s }),
                                children: d,
                            }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: sS.Gv,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: sS.I4,
                                children: ea.intl.string(ea.t.o6FLcF),
                            }),
                            h &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(J.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: "\u2022",
                                        }),
                                        (0, r.jsx)(sv.f, { questId: t.id, orbMultiplierEligibility: m }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)(sf, {
                quest: t,
                questContent: n,
                sourceQuestContent: l,
                isHovering: s,
                contentPosition: a,
                rowIndex: c,
            }),
        ],
    });
}
var sp = n(434295);
let sO = { [ey.i2.TIER_2]: sp.qt, [ey.i2.TIER_3]: sp.jR, [ey.i2.TIER_4]: sp.cd };
function sT(e) {
    let {
            quest: t,
            questContent: n,
            sourceQuestContent: s,
            isHovering: l,
            isShareable: i,
            onCopyShareLink: a,
            onMenuOpen: c,
            onMenuClose: u,
            contentPosition: d,
            rowIndex: m,
        } = e,
        { completedRatio: E, completedRatioDisplay: x } = (0, eT.O9)(t, !0),
        g = (0, ey.tW)(t, ey.fY.LOGO_TYPE, eW.NJ8.DARK).url,
        f = (0, h.bG)([nB.A], () => nB.A.theme) === eW.NJ8.LIGHT,
        v = (0, sc.Qn)(t.config),
        j = null != v ? sO[v] : void 0;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            f
                ? (0, r.jsx)(eP.N, {
                      theme: eW.NJ8.DARK,
                      disableAdaptiveTheme: !0,
                      children: (e) => (0, r.jsx)("div", { className: o()(e, sp.f5, j), "aria-hidden": !0 }),
                  })
                : (0, r.jsx)("div", { className: o()(sp.f5, j), "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: o()(sp.ZF, j, { [sp.SP]: l }), "aria-hidden": !0 }),
            (0, r.jsx)("div", { className: sp.ZH, children: (0, r.jsx)(su.Q, { quest: t, isHovering: l }) }),
            (0, r.jsxs)("div", {
                className: o()(sp.o1, { [sp.SP]: l }),
                children: [
                    i &&
                        (0, r.jsx)(eA.D, {
                            tag: "div",
                            className: sp.hP,
                            onClick: a,
                            "aria-label": ea.intl.string(ea.t.WqhZss),
                            children: (0, r.jsx)(sa.LinkIcon, { size: "sm", color: "currentColor" }),
                        }),
                    (0, r.jsx)(sr.C, {
                        questContent: n,
                        quest: t,
                        hideLearnMore: !0,
                        shouldShowDisclosure: !0,
                        showShareLink: !0,
                        sourceQuestContent: s,
                        onOpen: c,
                        onClose: u,
                        children: (e) =>
                            (0, r.jsx)(eA.D, {
                                ...e,
                                tag: "div",
                                className: sp.hP,
                                "aria-label": ea.intl.string(ea.t.DEoVWZ),
                                children: (0, r.jsx)(nh.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
                            }),
                    }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: o()(sp.KJ, { [sp.R]: l }),
                children: [
                    (0, r.jsx)("div", {
                        className: sp.Ez,
                        children: (0, r.jsx)("img", { className: sp.dK, src: g, alt: t.config.messages.gameTitle }),
                    }),
                    (0, r.jsxs)("div", {
                        className: sp.Cd,
                        children: [
                            (0, r.jsx)(J.E, {
                                variant: "body-sm/semibold",
                                color: "text-overlay-light",
                                className: sp.ZV,
                                children: x,
                            }),
                            (0, r.jsx)("div", {
                                className: sp.oU,
                                children: (0, r.jsx)(so.Ay, {
                                    variant: so.qP.UNSET,
                                    override: { default: { gradientStart: "#189E4E", gradientEnd: "#44FC7E" } },
                                    weight: so.fh.LIGHT,
                                    progress: Math.round(100 * E),
                                    glowing: !0,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)("div", {
                className: o()(sp.SJ, { [sp.SP]: l }),
                children: (0, r.jsx)(sN, {
                    quest: t,
                    questContent: n,
                    isHovering: l,
                    sourceQuestContent: s,
                    contentPosition: d,
                    rowIndex: m,
                }),
            }),
        ],
    });
}
var sb = n(720875),
    sA = n(614972),
    sI = n(688755),
    sR = n(831368),
    sH = n(704289);
function sL(e) {
    let {
            sectionIdentifier: t,
            quest: n,
            questContent: s,
            isInFeaturedSection: l,
            isActive: a,
            className: c,
            contentPosition: u,
            rowIndex: d,
            eagerLoadAssets: m,
            impressionRef: E,
            onMenuOpenChange: x,
            sourceQuestContent: g,
        } = e,
        f = i.useMemo(() => (0, ey.tW)(n, ey.fY.QUEST_BAR_HERO_IMAGE), [n]),
        v = i.useMemo(() => (0, ey.tW)(n, ey.fY.QUEST_BAR_HERO_VIDEO), [n]),
        {
            isActive: j,
            shouldRender: C,
            hoverHandlers: _,
            handleMenuOpen: S,
            handleMenuClose: N,
        } = (function () {
            let { fadeDurationMs: e = 400, onMenuOpenChange: t } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                [n, s] = i.useState(!1),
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
            function h() {
                null != d.current && (cancelAnimationFrame(d.current), (d.current = null));
            }
            function E() {
                null != m.current && (clearTimeout(m.current), (m.current = null));
            }
            let x = i.useCallback(() => {
                    (E(),
                        r(!0),
                        h(),
                        (d.current = requestAnimationFrame(() => {
                            d.current = requestAnimationFrame(() => {
                                ((d.current = null), s(!0));
                            });
                        })));
                }, []),
                g = i.useCallback(() => {
                    (h(),
                        s(!1),
                        E(),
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
                j = i.useCallback(() => {
                    (c.current && ((c.current = !1), u.current?.(!1)), f());
                }, [f]),
                C = i.useMemo(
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
                        (h(), E(), c.current && ((c.current = !1), u.current?.(!1)));
                    },
                    [],
                ),
                { isActive: n, shouldRender: l, deactivate: g, hoverHandlers: C, handleMenuOpen: v, handleMenuClose: j }
            );
        })({ onMenuOpenChange: x }),
        p = j || !0 === a,
        O = !0 === l,
        T = (0, sA.c)({ onMenuOpen: S, onMenuClose: N }),
        b = (0, si.Pd)(n),
        A = b === si.UA.EXPIRED || b === si.UA.EXPIRED_CLAIMED,
        I = (0, tL.E0)(n.config),
        R = (0, h.bG)([nB.A], () => nB.A.theme),
        H = R === eW.NJ8.ASH || R === eW.NJ8.DARK,
        L = R === eW.NJ8.LIGHT,
        M = i.useContext(tr.X),
        { visibilityElementRef: y, almostVisibleInViewport: Q } = (0, sR.I)(
            M?.current?.getScrollerNode() ?? null,
            m ?? !1,
        ),
        {
            handleHoverStart: U,
            handleHoverEnd: F,
            isEventWithinParent: D,
        } = (0, sI.B)({ quest: n, questContent: s, contentPosition: u, rowIndex: d, sourceQuestContent: g }),
        P = (0, k.Lk)({
            isShareable: I,
            questId: n.id,
            trackingCtx: i.useMemo(
                () => ({ content: s, ctaContent: et.Cy.CONTEXT_MENU_COPY_LINK, sourceQuestContent: g }),
                [s, g],
            ),
        }),
        q = (0, sl.A)(E, y),
        w = ea.intl.formatToPlainString(ea.t.EAYZAr, { questName: n.config.messages.questName }),
        B = o()(sH.kL, { [sH.Cn]: O, [sH.DM]: p }, c),
        W = (0, r.jsx)(sb.A, {
            showPlaceholder: !Q,
            width: 800,
            height: 450,
            className: sH.Tv,
            children: (0, r.jsx)(eF.N, {
                imageAsset:
                    null != f
                        ? { asset: f, assetId: "QuestTileV2", alt: ea.intl.string(ea.t.jnijWz), className: sH.Tv }
                        : void 0,
                videoAsset:
                    null != v
                        ? {
                              asset: v,
                              assetId: "QuestTileV2_heroAnimated",
                              className: o()(sH.Tv, sH.gJ, { [sH.C7]: p }),
                          }
                        : void 0,
                imageSize: { width: 800, height: 450 },
                showVideo: C || !0 === a,
            }),
        }),
        V = O
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      W,
                      (0, r.jsx)(sA.q.Provider, {
                          value: T,
                          children: (0, r.jsx)(sT, {
                              quest: n,
                              questContent: s,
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
                      (0, r.jsx)("div", { className: o()(sH.sL, { [sH.Mq]: A }) }),
                      L
                          ? (0, r.jsx)(eP.N, {
                                theme: eW.NJ8.ONYX,
                                disableAdaptiveTheme: !0,
                                children: (e) => (0, r.jsx)("div", { className: o()(e, sH.f5) }),
                            })
                          : (0, r.jsx)("div", { className: o()(sH.f5, { [sH.kg]: H }) }),
                      (0, r.jsxs)("div", {
                          className: sH.qy,
                          children: [
                              (0, r.jsxs)("div", {
                                  className: sH.wx,
                                  children: [
                                      (0, r.jsx)(su.Q, { quest: n, isHovering: p }),
                                      (0, r.jsx)("div", {
                                          className: o()(sH.$s, { [sH.rk]: p }),
                                          onClick: (e) => e.stopPropagation(),
                                          children: (0, r.jsx)(sr.C, {
                                              questContent: s,
                                              quest: n,
                                              hideLearnMore: !0,
                                              shouldShowDisclosure: !0,
                                              showShareLink: !0,
                                              sourceQuestContent: g,
                                              onOpen: S,
                                              onClose: N,
                                              children: (e) =>
                                                  (0, r.jsx)(eA.D, {
                                                      ...e,
                                                      tag: "div",
                                                      className: sH.E9,
                                                      "aria-label": ea.intl.string(ea.t.DEoVWZ),
                                                      children: (0, r.jsx)(nh.MoreHorizontalIcon, {
                                                          size: "sm",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                          }),
                                      }),
                                  ],
                              }),
                              (0, r.jsx)(sA.q.Provider, {
                                  value: T,
                                  children: (0, r.jsx)(sN, {
                                      quest: n,
                                      questContent: s,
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
        id: (0, st.sT)(n.id, t),
        className: sH.uW,
        "data-quest-tile": O ? "featured-v2" : "standard",
        [ti.YF]: p ? "" : void 0,
        onMouseEnter: () => {
            (_.onMouseEnter(), U());
        },
        onMouseLeave: () => {
            (_.onMouseLeave(), F());
        },
        onFocus: (e) => {
            D(e) || (_.onFocus(), U());
        },
        onBlur: (e) => {
            D(e) || (_.onBlur(), F());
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
let sM = i.memo(function (e) {
    let t = (0, h.bG)([eL.A], () => (null != e.questId ? eL.A.getQuest(e.questId) : void 0), [e.questId]),
        n = i.useMemo(() => (null != e.quest ? e.quest : t), [t, e.quest]);
    return null == n
        ? null
        : (0, r.jsx)(ek.R, {
              questOrQuests: n,
              questContent: e.questContent,
              questContentPosition: e.contentPosition,
              questContentRowIndex: e.rowIndex,
              trackGuildAndChannelMetadata: e.questContent === ee.uF.QUESTS_EMBED,
              overrideVisibility: e.overrideVisibility,
              onImpression: e.onImpression,
              sourceQuestContent: e.sourceQuestContent,
              children: (t) => (0, r.jsx)(sL, { ...e, quest: n, impressionRef: t }),
          });
});
function sy(e) {
    let { quest: t, isFeatured: n } = e,
        { useNewTile: s } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP });
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: nZ.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: nZ.R_,
                    variant: "heading-sm/semibold",
                    children: n ? ea.intl.string(ea.t.AzkvWe) : ea.intl.string(ea.t["5wnpF3"]),
                }),
                s
                    ? (0, r.jsx)(ss, {
                          children: (0, r.jsx)(sM, {
                              className: nZ.d,
                              quest: t,
                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                              contentPosition: 0,
                              rowIndex: 0,
                              isInFeaturedSection: n,
                              sourceQuestContent: ee.uF.INTERNAL_PREVIEW_TOOL,
                          }),
                      })
                    : (0, r.jsx)(st.Ay, {
                          className: nZ.d,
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
var sQ = n(97808),
    sU = n(778712),
    sF = n(87664),
    sk = n(427262),
    sD = n(198525),
    sP = n(381351);
let sq = function (e) {
    let { quest: t } = e,
        [n, s] = i.useState(!1),
        l = i.useRef(null),
        a = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = sk.Ay.useName(a),
        u = (0, sF.A)(a?.id),
        d = i.useCallback(
            (e) =>
                (0, r.jsx)(sD.default, {
                    name: c,
                    quest: t,
                    memberListItemRef: l,
                    applicationStream: u,
                    ...e,
                    closePopout: () => {
                        s(!1);
                    },
                }),
            [t, u, c],
        );
    return (0, r.jsx)("div", {
        className: nZ.x3,
        children: (0, r.jsxs)("div", {
            className: nZ.B0,
            children: [
                (0, r.jsx)(eq.D, {
                    className: sP.R_,
                    variant: "heading-sm/semibold",
                    children: ea.intl.string(ea.t.jY7Zxg),
                }),
                (0, r.jsx)("div", { className: sP.$Q, children: ea.intl.string(ea.t.q3hbne) }),
                (0, r.jsx)("div", {
                    className: sP.k0,
                    children: (0, r.jsx)(nu.Y, {
                        targetElementRef: l,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: n,
                        onRequestClose: () => s(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: nu.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, r.jsx)("div", {
                                ref: l,
                                className: o()(sP.Tn, { [sP.wH]: n }),
                                children: (0, r.jsx)(eA.D, {
                                    onClick: () => s(!n),
                                    tabIndex: 0,
                                    children: (0, r.jsxs)("div", {
                                        className: sP.lm,
                                        children: [
                                            (0, r.jsx)(sQ.eu, {
                                                size: sU._3.SIZE_32,
                                                src: a?.getAvatarURL(void 0, 32),
                                                status: eW.clD.ONLINE,
                                                "aria-label": a?.username,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: sP.Fj,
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
function sw(e) {
    let { questId: t, selectedSections: n } = e,
        s = (0, h.bG)([eL.A], () => eL.A.getQuest(t)),
        l = (0, h.bG)([eL.A], () => eL.A.getFetchQuestPreviewError(t)),
        { useNewTile: i } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP });
    if (null != l || null == s) return null;
    function a(e) {
        return null == n || 0 === n.length || n.includes(e);
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            a("quest_bar") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(n5, { quest: s }), (0, r.jsx)(nX, {})] }),
            a("home_card") && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(sy, { quest: s }), (0, r.jsx)(nX, {})] }),
            a("featured_tile") &&
                i &&
                (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(sy, { quest: s, isFeatured: !0 }), (0, r.jsx)(nX, {})],
                }),
            a("share_embed") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(se, { questId: s.id }), (0, r.jsx)(nX, {})] }),
            a("channel_call_header") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(n7, { quest: s }), (0, r.jsx)(nX, {})] }),
            a("members_list") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(sq, { quest: s }), (0, r.jsx)(nX, {})] }),
            a("activity_panel") &&
                (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(n0, { quest: s }), (0, r.jsx)(nX, {})] }),
        ],
    });
}
var sB = n(875696);
function sW(e) {
    let { children: t, selectedSections: n = [], onSectionSelect: s, controls: l, className: a } = e,
        c = (function () {
            let { useNewTile: e } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP });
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
        u = 0 === n.length || n.length === c.length,
        d = i.useMemo(() => (u ? "all" : 1 === n.length ? n[0] : "all"), [n, u]);
    return (0, r.jsx)(nz.Ip, {
        className: o()(sB.kL, a),
        orientation: "auto",
        children: (0, r.jsxs)("div", {
            className: sB.qE,
            children: [
                (0, r.jsx)(eq.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: ea.intl.string(ea.t.BDUDau),
                }),
                (0, r.jsx)("div", { className: sB.pf, children: l }),
                (0, r.jsxs)(n$.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        s?.(e);
                    },
                    children: [
                        (0, r.jsx)(n$.V.Item, { id: "all", children: ea.intl.string(ea.t.Y9DnPa) }),
                        c.map((e) => (0, r.jsx)(n$.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, r.jsx)("div", { className: sB.tZ, children: (0, r.jsx)("div", { className: sB.Qs, children: t }) }),
            ],
        }),
    });
}
let sV = function (e) {
    let { questId: t, className: n } = e,
        { questId: s, setQuestId: l } = (function (e) {
            let t = (0, c.W6)(),
                { search: n } = (0, c.zy)(),
                s = i.useMemo(() => new URLSearchParams(n).get(eT.L1.QUEST_ID) ?? e, [n, e]),
                l = i.useCallback(
                    (e) => {
                        if (e === s) return;
                        let n = new URLSearchParams();
                        (n.set(eT.L1.TAB, eT.NC.PREVIEW_TOOL),
                            n.set(eT.L1.QUEST_ID, e),
                            t.push(`${eW.BVt.QUEST_HOME}?${n.toString()}`));
                    },
                    [t, s],
                );
            return { questId: s, setQuestId: l };
        })(t),
        a = (0, h.bG)([eL.A], () => (null != s ? eL.A.getQuest(s) : void 0), [s]),
        o = (0, h.bG)([eL.A], () => (null != s ? eL.A.getQuestLoadedViaPreview(s) : null), [s]);
    (i.useEffect(() => {
        null != s &&
            (0, nE.dQ)(s).then(() => {
                (0, nE.Gt)(s);
            });
    }, [s]),
        i.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === s && (0, nE.dQ)(s);
            }
            return (
                nL.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    nL.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [s]));
    let [u, d] = i.useState([]);
    return (0, r.jsx)(sW, {
        className: n,
        controls: (0, r.jsx)(nK, {
            questId: s,
            setQuestId: l,
            quest: a,
            refreshQuest: function () {
                null != s && (0, nE.dQ)(s);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: o?.id != null ? (0, r.jsx)(sw, { questId: o?.id, selectedSections: u }) : null,
    });
};
var sG = n(203879),
    sK = n(167417),
    sz = n(783977),
    s$ = n(305866),
    sY = n(915089),
    sX = n(255604);
function sJ(e) {
    let { children: t, id: n } = e;
    return (0, r.jsx)(J.E, { className: sX.g, color: "text-subtle", id: n, variant: "body-sm/semibold", children: t });
}
let sZ = function (e) {
    let { children: t, renderPopout: n } = e,
        s = (0, sY.GV)(),
        l = i.useRef(null);
    return (0, r.jsx)(nu.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, r.jsx)(s$.l, { className: sX.S, "aria-labelledby": s, children: n(e, s) }),
        scrollBehavior: "close",
        targetElementRef: l,
        children: (e) => t(e, l),
    });
};
var s0 = n(368884);
let s1 = function (e) {
    let { onChange: t, selectedFilters: n } = e,
        s = (0, eT.Nb)(),
        l = i.useCallback(
            (e) => (s) => {
                let l = e.filter((e) => s.includes(e.filter));
                t([...n.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [n, t],
        );
    return (0, r.jsx)(sZ, {
        renderPopout: (e, a) => {
            let { closePopout: o } = e;
            return (0, r.jsxs)("div", {
                children: [
                    s.map((e, t) => {
                        let s = e.options.map((e) => ({ label: (0, tR.up)(e.filter), value: e.filter })),
                            o = n.filter((t) => e.options.some((e) => e.filter === t.filter)).map((e) => e.filter),
                            c = 0 === t ? a : `${a}-${t}`;
                        return (0, r.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    t > 0 && (0, r.jsx)("hr", { className: s0.B }),
                                    (0, r.jsx)(sJ, { id: c, children: e.heading }),
                                    (0, r.jsx)(sK.$, {
                                        "aria-labelledby": c,
                                        options: s,
                                        selectedValues: o,
                                        onChange: l(e.options),
                                    }),
                                ],
                            },
                            t,
                        );
                    }),
                    (0, r.jsx)("hr", { className: s0.B }),
                    (0, r.jsx)("div", {
                        className: s0.W,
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
                text: ea.intl.formatToPlainString(ea.t.CEfkXl, { numSelectedFilters: n.length }),
                icon: sz.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var s2 = n(771871),
    s4 = n(715482);
let s8 = function (e) {
    let { onChange: t, optionClassName: n, selectedSortMethod: s } = e,
        l = i.useCallback(
            (e) => {
                t(e);
            },
            [t],
        ),
        a = (0, h.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        o = (0, eT.XD)(),
        c = i.useMemo(() => o.map((e) => ({ name: e.label, value: e.value, radioBarClassName: n })), [o, n]);
    return (0, r.jsx)(sZ, {
        renderPopout: (e, t) => {
            let { closePopout: n } = e;
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(sJ, { id: t, children: ea.intl.string(ea.t.tZXJIS) }),
                    (0, r.jsx)(s2.z, {
                        "aria-labelledby": t,
                        options: c,
                        onChange: (e) => {
                            (l(e), a || n());
                        },
                        value: s,
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, r.jsx)(f.$, {
                ...e,
                "aria-label": ea.intl.formatToPlainString(ea.t.lPlIMo, { selected: (0, tR.Js)(s) }),
                buttonRef: t,
                size: "sm",
                text: (0, tR.Js)(s),
                icon: s4.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var s5 = n(710969),
    s6 = n(858899);
function s7() {
    let e = i.useRef(null);
    return {
        showToast: i.useCallback((t) => {
            e.current !== t &&
                ((0, s6.P0)({ text: ea.intl.string(ea.t["5ABf1w"]), variant: "critical" }),
                tJ.default.track(eW.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function s3(e, t, n) {
    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, r] = i.useState(null),
        a = i.useCallback(() => {
            var l;
            r(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(s, Math.floor((l + n) / (t + n))))));
        }, [r, t, n, s, e]);
    return ((0, tt.g)(e, a, [t, n], { fireOnMount: !0 }), l);
}
var s9 = n(768497),
    le = n(288613);
let lt = 4 * tb.A.Millis.SECOND;
function ln(e) {
    let { children: t, tileMinWidth: n, gridGap: s } = e,
        l = i.useRef(null),
        a = s3(l, n, s);
    return (0, r.jsx)("div", {
        className: s9.kL,
        ref: l,
        style: { "--custom-min-quest-tile-width": `${n}px`, "--custom-quest-grid-gap": `${s}px` },
        children: null !== a && t(a),
    });
}
function ls(e) {
    let {
            quests: t,
            excludedQuests: n,
            isFetching: s,
            hasFetched: l,
            hasFiltersApplied: a = !1,
            onClearFilters: u,
            ref: d,
        } = e,
        m = (0, c.zy)(),
        { showToast: h } = s7(),
        E = i.useRef(null),
        [x, g] = i.useState(null),
        [f, v] = i.useState(0),
        { useNewTile: j } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        [{ highlightAnimationProgress: C }, _] = (0, e3.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lt },
        })),
        S = i.useCallback(
            (e) => {
                if ((s && 0 === t.length) || !l) return !1;
                let r = (0, s5.vc)(e, t, n);
                return null == r ? (h(e), !1) : (g(r.id), v((e) => e + 1), !0);
            },
            [t, n, s, h, l],
        );
    return (i.useImperativeHandle(d, () => ({ scrollToQuest: S }), [S]),
    i.useLayoutEffect(() => {
        if (0 === m.hash.length) {
            E.current = null;
            return;
        }
        !s && l && m !== E.current && S(m.hash.slice(1)) && (E.current = m);
    }, [m, s, l, S]),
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
    s && 0 === t.length)
        ? (0, r.jsx)(eI.y, { className: s9.u1 })
        : 0 === t.length
          ? (0, r.jsxs)("div", {
                className: s9.y7,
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
          : (0, r.jsx)(ln, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, n) => {
                        let s = Math.floor(n / e),
                            l = x === t.id,
                            i = null != x && !l;
                        return (0, r.jsxs)(
                            $.animated.div,
                            {
                                className: o()({ [le.XB]: l, [sn.y]: j }),
                                style: t4(l, i, C),
                                children: [
                                    l &&
                                        (0, r.jsx)("div", {
                                            className: le.OA,
                                            "aria-hidden": !0,
                                            children: (0, r.jsx)("div", { className: le.E4 }, f),
                                        }),
                                    j
                                        ? (0, r.jsx)(sM, {
                                              quest: t,
                                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: n,
                                              rowIndex: s,
                                              className: s9.d,
                                              sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                          })
                                        : (0, r.jsx)(st.Ay, {
                                              quest: t,
                                              questContent: ee.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: n,
                                              rowIndex: s,
                                              className: s9.d,
                                              sourceQuestContent: ee.uF.QUEST_HOME_DESKTOP,
                                          }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var ll = n(458518),
    lr = n(349095);
let li = [],
    la = eT.L1.SORT,
    lo = eT.L1.FILTER;
function lc(e) {
    let t,
        n,
        s,
        l,
        { GridComponent: a = ls, ref: o, ...u } = e,
        d = i.useRef(null),
        [m, h] =
            ((t = (0, ll.o)()),
            (n = (0, c.W6)()),
            (s = i.useRef(null)),
            (l = i.useCallback(
                (e) => {
                    let l = new URLSearchParams(s.current ?? t);
                    for (let [t, n] of Object.entries(e)) null == n ? l.delete(t) : l.set(t, n);
                    ((s.current = l),
                        n.replace({ search: l.toString() }),
                        Promise.resolve().then(() => {
                            s.current = null;
                        }));
                },
                [t, n],
            )),
            [t, l]),
        E = i.useMemo(() => {
            var e;
            return (
                (e = m.get(la)),
                ((0, eC.uJ)(e) ? null : (Object.values(tk.kL).find((t) => t === e) ?? null)) ?? tk.kL.SUGGESTED
            );
        }, [m]),
        x = i.useMemo(
            () =>
                (function (e) {
                    if ((0, eC.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tk.WQ)(e))
                        .filter(tZ.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(lo)) ?? li,
            [m],
        ),
        g = i.useCallback(
            (e) => {
                h({ [la]: e });
            },
            [h],
        ),
        f = i.useCallback(
            (e) => {
                h({
                    [lo]:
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
            excludedQuests: j,
            isFetchingCurrentQuests: C,
            hasFetched: _,
        } = (0, eT.Qh)(
            eT.NC.ALL,
            i.useMemo(() => ({ sortMethod: E, filters: x, removeExpiredQuests: !0 }), [E, x]),
        ),
        S = i.useCallback(() => {
            f(li);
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
                (E !== N.current || x !== p.current) &&
                T.replace({ ...O, hash: void 0 });
        }, [E, x, O, T]),
        i.useEffect(() => {
            N.current = E;
        }, [E]),
        i.useEffect(() => {
            p.current = x;
        }, [x]),
        (0, eT.$P)({ selectedSortMethod: E, selectedFilters: x, numQuestsVisible: v.length }),
        i.useImperativeHandle(
            o,
            () => ({
                scrollToQuest: (e) => {
                    (S(),
                        g(tk.kL.SUGGESTED),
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
                    className: lr.Mj,
                    children: [
                        (0, r.jsx)(eq.D, { variant: "heading-lg/medium", children: ea.intl.string(ea.t.giYD00) }),
                        (0, r.jsxs)("div", {
                            className: lr.Nf,
                            children: [
                                (0, r.jsx)(s8, { onChange: g, optionClassName: lr.Uq, selectedSortMethod: E }),
                                (0, r.jsx)(s1, { onChange: f, selectedFilters: x }),
                            ],
                        }),
                    ],
                }),
                (0, r.jsx)(a, {
                    ref: d,
                    quests: v,
                    excludedQuests: j,
                    isFetching: C,
                    hasFetched: _,
                    hasFiltersApplied: x.length > 0,
                    onClearFilters: S,
                }),
            ],
        })
    );
}
var lu = n(575593),
    ld = n(462887),
    lm = n(765671),
    lh = n(162232),
    lE = n(734736),
    lx = n(303136),
    lg = n(842245);
let lf = function (e) {
    let { assetUrl: t, className: n, isAnimated: s = !1, questName: l } = e,
        i = t + "?format=webp";
    return (0, r.jsx)("div", {
        className: o()(lg.k, n),
        children: s
            ? (0, r.jsx)(lx.A, {
                  preload: "auto",
                  className: lg.L,
                  fallbackImage: i,
                  children: (0, r.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, r.jsx)("img", { className: lg.L, src: i, alt: l }),
    });
};
var lv = n(57718),
    lj = n(966354);
let lC = (0, i.memo)(function (e) {
    let { quest: t } = e,
        [n, s] = (0, i.useState)(!1),
        [l, a] = (0, i.useState)(24),
        [c, u] = (0, i.useState)(!1),
        d = (0, i.useRef)(null),
        m = (0, i.useRef)(null),
        E = (0, i.useRef)(null),
        x = (0, h.bG)([tO.default], () => tO.default.getCurrentUser()),
        { ref: g, height: f = 0 } = (0, lm.Ay)(),
        v = (0, t9.Ay)(),
        j = (0, eT.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        C = t.userStatus?.claimedTier ?? 0,
        _ = t.config.rewards[C],
        S = _?.type === tU.l.FRACTIONAL_PREMIUM,
        N = _?.type === tU.l.COLLECTIBLE,
        p = _?.type === tU.l.VIRTUAL_CURRENCY,
        O = (0, sc.Pk)(t),
        T = _?.collectibleProduct?.items?.[0],
        b = T?.type === lu.R.AVATAR_DECORATION ? T : null,
        A = i.useMemo(
            () =>
                null == _
                    ? null
                    : !0 === p && t.userStatus?.orbQuantityClaimed != null
                      ? ea.intl.format(ea.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : _.name,
            [_, p, t],
        );
    (0, lm.i4)(d, (e) => {
        let { height: t } = e;
        if (!N || null == t || null == m.current || null == d.current || null == E.current) return;
        let n = d.current.getBoundingClientRect(),
            s = m.current.getBoundingClientRect(),
            l = E.current.getBoundingClientRect();
        a((s.top - n.top - l.height) / 2);
    });
    let R = (0, ld.M)(v),
        H = i.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        L = i.useMemo(() => (0, ey.tW)(t, ey.fY.REWARD, void 0, void 0, O), [t, O]),
        M = n ? f + 8 : 0,
        { content_position: y, row_index: Q, ...U } = (0, et.fF)(ee.uF.TROPHY_CASE_CARD);
    function F() {
        (s(!0), tJ.default.track(eW.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function k() {
        s(!1);
    }
    function D(e) {
        (u(!0), tJ.default.track(eW.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == _ || c
        ? null
        : (0, r.jsx)(e9.vN, {
              children: (0, r.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: k,
                  onMouseEnter: F,
                  onMouseLeave: k,
                  className: o()(lj.kL, { [lj.yo]: n }),
                  children: [
                      null != x &&
                          N &&
                          null != b &&
                          (0, r.jsx)("div", {
                              ref: E,
                              className: lj.FX,
                              style: { top: l },
                              children: (0, r.jsx)(lh.A, {
                                  avatarDecorationOverride: b,
                                  user: x,
                                  guildId: null,
                                  animateOnHover: !n,
                              }),
                          }),
                      S
                          ? (0, r.jsx)(lE.A, { className: lj.Sl })
                          : p
                            ? (0, r.jsx)(lf, {
                                  className: lj.Sl,
                                  isAnimated: n,
                                  questName: t.config.messages.questName,
                                  assetUrl: L.url,
                              })
                            : L.isAnimated
                              ? (0, r.jsx)(I.A, {
                                    className: lj.JU,
                                    autoPlay: !1,
                                    children: (0, r.jsx)("source", {
                                        src: L.url,
                                        type: L.mimetype ?? void 0,
                                        onError: () => D(L.url),
                                    }),
                                })
                              : (0, r.jsx)("img", {
                                    className: lj.Sl,
                                    src: L.url,
                                    alt: t.config.messages.questName,
                                    onError: () => D(L.url),
                                }),
                      (0, r.jsx)("div", { className: o()(lj.Lw, { [lj.en]: R, [lj.So]: !R }) }),
                      (0, r.jsx)("div", {
                          ref: m,
                          className: lj.r$,
                          style: { transform: `translateY(-${M}px)` },
                          children: (0, r.jsx)(lv.Ay, {
                              logotypeClassName: o()(lj.wm, { [lj.A0]: H }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, r.jsxs)("div", {
                          ref: g,
                          className: lj.zH,
                          children: [
                              (0, r.jsx)(eq.D, {
                                  className: lj.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: ea.intl.format(ea.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, r.jsx)(J.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: ea.intl.format(ea.t["kXVcV+"], { reward: A, claimedDate: j }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var l_ = n(396478);
function lS(e) {
    let { onClick: t } = e,
        s = (0, t9.Ay)();
    return (0, r.jsxs)(l_.pp, {
        theme: s,
        children: [
            (0, r.jsx)(l_.G8, { lightSrc: n(826223), darkSrc: n(317017), width: 415, height: 200 }),
            (0, r.jsx)(l_.SG, { note: ea.intl.format(ea.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var lN = n(178093);
function lp(e) {
    let { onSelectTab: t, className: n } = e,
        { claimedQuests: s, isFetchingClaimedQuests: l } = (0, eT.Iq)();
    return l && 0 === s.length
        ? (0, r.jsx)(eI.y, { className: lN.u })
        : 0 === s.length
          ? (0, r.jsx)(lS, { onClick: () => t(eT.NC.ALL) })
          : (0, r.jsx)("div", {
                className: o()(lN.U, n),
                children: [...s]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, r.jsx)(lC, { quest: e }, e.id)),
            });
}
var lO = n(192308);
let lT = i.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
function lb(e) {
    let { children: t, sectionIdentifier: n, questId: s, duplicate: l } = e,
        {
            targetQuestId: a,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = i.useContext(lT),
        m = a === s && c === n && !l,
        h = l || (null != a && (a !== s || c !== n)),
        { useNewTile: E } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        x = i.useMemo(() => t4(m, h, d), [m, h, d]);
    return (0, r.jsxs)($.animated.div, {
        [to]: "",
        className: o()({ [le.XB]: m, [le.FR]: E, [sn.y]: E }),
        style: x,
        children: [
            m &&
                (0, r.jsx)("div", {
                    className: le.OA,
                    "aria-hidden": !0,
                    children: (0, r.jsx)("div", { className: le.E4 }, u),
                }),
            t,
        ],
    });
}
var lA = n(333007),
    lI = n(765548),
    lR = n(897833);
function lH(e) {
    let { containerWidth: t, questIds: n, sectionIdentifier: s, ref: l } = e,
        a = (0, tX.C)(),
        { variant: o } = eM.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        c = o === eM.d.LARGE_MASK_MARGIN,
        u = n.length >= 2,
        d = i.useRef(null),
        m = i.useRef(null),
        h = i.useRef(null),
        E = (0, lO.Rv)(),
        { targetQuestId: x, targetSectionIdentifier: g } = i.useContext(lT),
        f = null != x && g === s,
        [v, j] = i.useState(!1),
        [C, _] = i.useState(!1),
        S = i.useCallback((e) => {
            _(e);
        }, []),
        {
            rotation: N,
            activeSlotIndex: p,
            scrollStart: O,
            isRepositionScroll: T,
            hasFocusWithin: b,
        } = (function (e) {
            let { numQuests: t, ready: n, rootRef: s, scrollerRef: l } = e,
                [r, a] = i.useState(-2),
                [o, c] = i.useState(0),
                [u, d] = i.useState(!1),
                m = i.useRef(!1),
                h = i.useRef(0),
                E = i.useRef(null),
                x = (0, lI.A)(() => {
                    let e = l.current?.getScrollerNode(),
                        t = s.current;
                    if (null == e || null == t) return null;
                    let n = Array.from(e.querySelectorAll(tc));
                    if (n.length < 4) return null;
                    let r = n[1].offsetLeft - n[0].offsetLeft;
                    return r <= 0 ? null : { node: e, stride: r, rest: (0, ti.Rg)(e, n[2], t) };
                }),
                g = (0, lI.A)(() => {
                    let e = E.current;
                    E.current = null;
                    let t = l.current?.getScrollerNode()?.scrollLeft;
                    return null != e && null != t && 1 > Math.abs(t - e);
                }),
                f = (0, lI.A)(() => {
                    ((m.current = !1), 0 !== h.current && window.clearTimeout(h.current), (h.current = 0));
                }),
                v = (0, lI.A)(() => {
                    if (m.current) return;
                    let e = x();
                    if (null == e) return;
                    let t = e.node.scrollLeft - e.rest;
                    if (!(1 > Math.abs(t))) {
                        var n, s, l;
                        ((n = e.node),
                            (s = Math.round(t / e.stride)),
                            (l = e.rest),
                            (0, lA.flushSync)(() => {
                                (0 !== s && a((e) => e + s), 0 !== o && c(0));
                            }),
                            (E.current = l),
                            n.scrollTo({ left: l, behavior: "instant" }));
                    }
                }),
                j = (0, lI.A)(() => {
                    m.current && (f(), v());
                }),
                C = (0, lI.A)(
                    (e) =>
                        !!n &&
                        !m.current &&
                        ((0, lA.flushSync)(() => {
                            c(e);
                        }),
                        (m.current = !0),
                        (h.current = window.setTimeout(j, 1500)),
                        !0),
                );
            return (
                i.useLayoutEffect(() => {
                    if (!n) return;
                    let e = x();
                    null != e && ((E.current = e.rest), e.node.scrollTo({ left: e.rest, behavior: "instant" }));
                }, [x, t, n]),
                i.useEffect(() => {
                    let e = l.current?.getScrollerNode();
                    if (null == e || !n) return;
                    function t() {
                        d(!0);
                    }
                    function s(t) {
                        ((0, tg.vq)(t.relatedTarget, Node) && e.contains(t.relatedTarget)) || (d(!1), v());
                    }
                    function r() {
                        if (m.current) return void j();
                        let t = e.ownerDocument.activeElement;
                        ((0, tg.vq)(t) && e.contains(t) && t.matches(":focus-visible")) || v();
                    }
                    let i = new ResizeObserver(() => {
                        f();
                    });
                    return (
                        e.addEventListener("focusin", t),
                        e.addEventListener("focusout", s),
                        e.addEventListener("scrollend", r),
                        i.observe(e),
                        () => {
                            (i.disconnect(),
                                e.removeEventListener("scrollend", r),
                                e.removeEventListener("focusin", t),
                                e.removeEventListener("focusout", s),
                                f());
                        }
                    );
                }, [f, j, t, n, l, v]),
                {
                    rotation: r,
                    activeSlotIndex: t > 1 ? 2 + o : 0,
                    scrollStart: C,
                    isRepositionScroll: g,
                    hasFocusWithin: u,
                }
            );
        })({ numQuests: n.length, ready: null != t && u, rootRef: d, scrollerRef: m }),
        A = v || b || C,
        I = null == t ? 0 : (0, ti.mU)(t + 50, n.length),
        R = i.useMemo(() => {
            let e = [],
                t = new Set();
            for (let s = 0; s < I; s++) {
                let l = N + s,
                    r = ((l % n.length) + n.length) % n.length;
                (e.push({ questId: n[r], questIndex: r, key: `${n[r]}-${l}`, isDuplicate: t.has(n[r]) }), t.add(n[r]));
            }
            return e;
        }, [n, N, I]),
        H = i.useCallback(
            (e) => {
                let t = R.findIndex((t) => t.questId === e);
                -1 !== t &&
                    (d.current?.scrollIntoView({ block: "center", behavior: "smooth" }),
                    h.current?.scrollBySteps(t - 2));
            },
            [R],
        ),
        L = i.useCallback(
            (e) => {
                let {
                    scrollingType: t,
                    scrollWindowStartIndex: s,
                    scrollWindowEndIndex: l,
                    scrollWindowSize: r,
                    scrollingDirection: i,
                } = e;
                T() ||
                    (0, eB.kO)({
                        scrollingType: t,
                        scrollingDirection: i,
                        scrollWindowStartIndex: s,
                        scrollWindowEndIndex: l,
                        scrollWindowSize: r,
                        questContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                        carouselSize: n.length,
                    });
            },
            [T, n.length],
        );
    return (
        i.useImperativeHandle(l, () => ({ scrollToQuest: H }), [H]),
        (0, r.jsxs)("div", {
            ref: d,
            className: lR.I6,
            children: [
                (0, r.jsx)("div", { className: lR.Cz, "aria-hidden": !0 }),
                (0, r.jsx)(tE, {
                    maskWidth: (0, ti.Qm)(a),
                    overflowAmount: 25,
                    disableUserScroll: u,
                    groupedArrows: u,
                    onScrollStart: O,
                    onScrollEnd: L,
                    autoCycle: u && !(v || C || b || E || f),
                    singleStep: !0,
                    scrollerRef: m,
                    controlRef: h,
                    maskMarginMultiplier: c ? 2 : 0.75,
                    children: (0, r.jsx)("div", {
                        className: lR.FO,
                        style: { "--custom-featured-tile-gap": "4px" },
                        onPointerEnter: () => j(!0),
                        onPointerLeave: () => j(!1),
                        children: R.map((e, t) =>
                            (0, r.jsx)(
                                lb,
                                {
                                    questId: e.questId,
                                    duplicate: e.isDuplicate,
                                    sectionIdentifier: s,
                                    children: (0, r.jsx)(sM, {
                                        isInFeaturedSection: !0,
                                        isActive: t === p && !A,
                                        onMenuOpenChange: S,
                                        questId: e.questId,
                                        questContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                                        contentPosition: e.questIndex,
                                        rowIndex: 0,
                                        sourceQuestContent: ee.uF.QUEST_HOME_FEATURED_SECTION,
                                        sectionIdentifier: s,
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
var lL = n(915655);
function lM(e) {
    return (0, r.jsxs)("div", {
        className: lL.kL,
        ...e,
        children: [
            (0, r.jsx)("div", { className: o()(t8.m, lL.Gf), "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: lL.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, r.jsx)("div", { className: o()(t8.m, lL.Vr) }, t),
                ),
            }),
        ],
    });
}
var ly = n(384343);
function lQ(e) {
    let { questContent: t, questIds: n, rowIndex: s, sectionIdentifier: l } = e,
        { targetSectionIdentifier: a } = i.useContext(lT),
        { useNewTile: o } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { variant: c } = eM.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        u = (0, tX.C)(),
        d = a === l,
        m = i.useCallback(
            (e) => {
                let {
                    scrollingType: s,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    scrollingDirection: a,
                } = e;
                (0, eB.kO)({
                    scrollingType: d ? et.pk.AUTO : s,
                    scrollingDirection: a,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    questContent: t,
                    carouselSize: n.length,
                });
            },
            [t, n.length, d],
        ),
        h = c === eM.d.LARGE_MASK_MARGIN;
    return (0, r.jsx)(tE, {
        maskWidth: (0, ti.Qm)(u),
        overflowAmount: 25,
        maskMarginMultiplier: h ? 2 : 0.75,
        onScrollEnd: m,
        children: (0, r.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, ti.Hf)(u, h)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": `${o ? "var(--radius-xl)" : "10px"}`,
            },
            className: ly.FO,
            children: [
                n.map((e, n) =>
                    (0, r.jsx)(
                        lb,
                        {
                            questId: e,
                            sectionIdentifier: l,
                            children: o
                                ? (0, r.jsx)(sM, {
                                      questId: e,
                                      questContent: t,
                                      contentPosition: n,
                                      rowIndex: s,
                                      className: ly.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: l,
                                  })
                                : (0, r.jsx)(st.Ay, {
                                      questId: e,
                                      isInFeaturedSection: l === ti.gi.FEATURED,
                                      questContent: t,
                                      contentPosition: n,
                                      rowIndex: s,
                                      className: ly.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: l,
                                  }),
                        },
                        `animated-wrapper-${e}-${l}`,
                    ),
                ),
                (0, r.jsx)("div", { className: ly.fu }),
            ],
        }),
    });
}
var lU = n(125822),
    lF = n(977416);
let lk = tb.A.Millis.WEEK;
function lD() {
    let e = eL.A.quests;
    if (0 === eL.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let n of s.keys()) {
        let l = e.get(n);
        (null == l || (0, lF.Ic)(l)) && (null == t && (t = new Map(s)), t.delete(n));
    }
    return null != t && ((s = t), !0);
}
class lP extends h.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(eL.A), (s = new Map()));
        let t = !1;
        if (null != e) {
            let n = Date.now() - lk;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < n) {
                    t = !0;
                    continue;
                }
                s.set(l, r);
            }
        }
        return (this.syncWith([eL.A], lD), t);
    }
    getState() {
        let e = {};
        for (let [t, n] of s) e[t] = n;
        return { discoveredAtByQuestId: e };
    }
    getDiscoveredAtByQuestId() {
        return s;
    }
}
let lq = new lP(nL.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == eL.A.getQuest(e.questId)) return !1;
        let t = new Map(s);
        (t.set(e.questId, new Date().toISOString()), (s = t));
    },
});
var lw = n(948417);
function lB(e, t) {
    if (e === t) return !0;
    let n = new Set(e),
        s = new Set(t);
    return n.size === s.size && [...n].every((e) => s.has(e));
}
let lW = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, sk.Gn)(),
        n = (0, eT.Cv)(),
        s = (0, h.bG)([eL.A], () => (e ? eL.A.hasSucceededFetchingCurrentQuests : eL.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: r,
            hasFetched: a,
        } = (0, eT.Qh)(eT.NC.ALL, { sortMethod: tk.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, lU.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            lB,
        ),
        c = (0, k.T2)(),
        u = (0, h.bG)([lq], () => lq.getDiscoveredAtByQuestId(), []),
        d = i.useMemo(() => (e ? !(s || (a && !r)) : (r || !s) && 0 === o.length), [e, r, s, a, o.length]),
        { useNewTile: m } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        E = e && !s,
        x = i.useMemo(
            () =>
                d || E
                    ? []
                    : (0, lw.P_)({
                          allQuestIds: o,
                          hero: c,
                          discoveredAtByQuestId: u,
                          isStaff: t,
                          isPreviewerOnAnyQuest: n,
                          useNewTile: m,
                      }),
            [o, E, c, u, d, t, n, m],
        ),
        g = i.useCallback((e) => x.find((t) => t.questIds.includes(e))?.identifier ?? null, [x]);
    return { sections: x, isFetchingCurrentQuests: d, getSectionIdentifierForTargetedQuest: g };
};
var lV = n(113775);
let lG = {
        [ti.gi.FEATURED]: ee.uF.QUEST_HOME_FEATURED_SECTION,
        [ti.gi.IN_PROGRESS]: ee.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [ti.gi.ENDING_SOON]: ee.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [ti.gi.ORB]: ee.uF.QUEST_HOME_ORB_SECTION,
        [ti.gi.DISCOVERED]: ee.uF.QUEST_HOME_DISCOVERED_SECTION,
        [ti.gi.EXPIRED]: ee.uF.QUEST_HOME_EXPIRED_SECTION,
        [ti.gi.PREVIEW]: ee.uF.QUEST_HOME_PREVIEW_SECTION,
        [ti.gi.SPECIAL_QUESTS]: ee.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    lK = 4 * tb.A.Millis.SECOND;
function lz(e) {
    let {
            waitForInitialFetch: t = !1,
            ScrollQueueComponent: n,
            scrollQueueRef: s,
            deepLinkedQuestId: l,
            isLoadingQuestHomeHero: a,
            className: u,
            ref: d,
        } = e,
        m = (0, c.zy)(),
        { useNewTile: h, useNewFeaturedTiles: E } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { sections: x, isFetchingCurrentQuests: g, getSectionIdentifierForTargetedQuest: f } = lW(t),
        v = i.useRef(null),
        j = i.useRef(null),
        { showToast: C } = s7(),
        [_, S] = i.useState(null),
        [N, p] = i.useState(null),
        [O, T] = i.useState(0),
        [b, A] = i.useState(null),
        I = i.useRef(null),
        R = i.useCallback(
            (e) => {
                A(e.contentRect.width);
            },
            [A],
        );
    (0, tt.g)(v, R, [R], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: H }, L] = (0, e3.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lK },
        })),
        M = i.useCallback(
            (e, t) => {
                if (null == e || null == b || g || a) return !1;
                t && (0, nE.sB)(e);
                let n = f(e),
                    s = !0 === t && n !== ti.gi.FEATURED ? ti.gi.DISCOVERED : n;
                if (null == n) return (C(e), !1);
                let l = document.getElementById((0, st.sT)(e, s ?? void 0));
                return (
                    null != l &&
                    (S(e),
                    p(s),
                    T((e) => e + 1),
                    s === ti.gi.FEATURED && h && E
                        ? j.current?.scrollToQuest(e)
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
            [h, E, S, T, L, g, a, C, b, f],
        );
    (i.useImperativeHandle(d, () => ({ scrollToQuest: M }), [M]),
        i.useLayoutEffect(() => {
            if (null == l) {
                I.current = null;
                return;
            }
            I.current !== m && M(l, !0) && (I.current = m);
        }, [m, l, M]));
    let y = i.useMemo(
        () => ({ targetQuestId: _, targetSectionIdentifier: N, highlightCount: O, highlightAnimationProgress: H }),
        [_, N, O, H],
    );
    return (0, r.jsxs)(lT.Provider, {
        value: y,
        children: [
            null != n && (0, r.jsx)(n, { ref: s, scrollToQuest: M, isReady: null != b && !g && !a }),
            (0, r.jsx)("div", {
                className: o()(lV.kL, u),
                ref: v,
                children: g
                    ? (0, r.jsx)(lM, { role: "status", "aria-label": ea.intl.string(ea.t.ZTNur7) })
                    : x.length > 0
                      ? x.map((e, t) => {
                            let { identifier: n, questIds: s, title: l } = e;
                            return (0, r.jsxs)(
                                "div",
                                {
                                    className: lV.p9,
                                    children: [
                                        (0, r.jsx)(eq.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: lV.Gf,
                                            children: ea.intl.string(l),
                                        }),
                                        n === ti.gi.FEATURED && h && E
                                            ? (0, r.jsx)(lH, {
                                                  ref: j,
                                                  questIds: s,
                                                  containerWidth: b,
                                                  sectionIdentifier: n,
                                              })
                                            : (0, r.jsx)(lQ, {
                                                  questIds: s,
                                                  rowIndex: t,
                                                  sectionIdentifier: n,
                                                  questContent: lG[n],
                                              }),
                                    ],
                                },
                                n,
                            );
                        })
                      : (0, r.jsxs)("div", {
                            className: lV.y7,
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
function l$(e) {
    let { ref: t, scrollToQuest: n, isReady: s } = e,
        l = i.useRef(null);
    return (
        i.useImperativeHandle(
            t,
            () => ({
                scrollToQuest: (e, t) => {
                    s
                        ? eL.A.hasSucceededFetchingCurrentQuests && n(e, t)
                        : (l.current = { questId: e, isDiscovered: t });
                },
            }),
            [s, n],
        ),
        i.useEffect(() => {
            if (!s || null == l.current) return;
            let e = requestAnimationFrame(() => {
                if (null == l.current) return;
                let { questId: e, isDiscovered: t } = l.current;
                ((l.current = null), eL.A.hasSucceededFetchingCurrentQuests && n(e, t));
            });
            return () => cancelAnimationFrame(e);
        }, [s, n]),
        null
    );
}
function lY(e) {
    let { ref: t, ...n } = e;
    return (0, r.jsx)(lz, { ...n, waitForInitialFetch: !0, ScrollQueueComponent: l$, scrollQueueRef: t });
}
function lX(e) {
    let { ref: t, ...n } = e,
        s = (0, h.bG)([eL.A], () => eL.A.hasSucceededFetchingCurrentQuests),
        l = s || (n.hasFetched && !n.isFetching),
        a = i.useRef(null),
        o = i.useRef(null);
    return (i.useImperativeHandle(
        t,
        () => ({
            scrollToQuest: (e) => {
                l ? s && a.current?.scrollToQuest(e) : (o.current = e);
            },
        }),
        [l, s],
    ),
    i.useLayoutEffect(() => {
        if (!l || null == o.current) return;
        let e = o.current;
        ((o.current = null), s && a.current?.scrollToQuest(e));
    }, [l, s]),
    l)
        ? (0, r.jsx)(ls, {
              ...n,
              quests: s ? n.quests : [],
              excludedQuests: s ? n.excludedQuests : [],
              ref: a,
              isFetching: n.isFetching,
              hasFetched: !0,
          })
        : (0, r.jsx)(eI.y, { className: s9.u1 });
}
var lJ = n(121894),
    lZ = n(851936);
let l0 = (0, es.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let n = t().logger ?? (0, lZ.L)({ location: tk.rE.QUEST_HOME_DESKTOP });
        if (n.info === tD.tE || t().elapsed >= 6e4) return;
        let s = performance.now() - t().startTime;
        s > 6e4 && (s = 6e4);
        let l = { elapsed: s };
        (s - t().lastOutputLogTime > 1e3 &&
            (n.info(`QuestHome asset loading duration so far: ${s}ms`), (l.lastOutputLogTime = s)),
            null == t().logger && (l.logger = n),
            (0, lJ.r)(() => e(l)));
    },
}));
var l1 = n(516226),
    l2 = n(620241);
function l4(e) {
    let { children: t, hasSearchResults: n } = e,
        { showDefaultBanner: s } = ep.C.useConfig({ location: tk.rE.QUEST_HOME_DEFAULT_BANNER });
    return s ? (0, r.jsx)("div", { className: o()(l2.iS, { [l2.R]: n }), children: t }) : null;
}
function l8(e) {
    let { children: t, onQuestCtaClick: n, questHomeHero: s, isLoadingQuestHomeHero: l, hasSearchResults: i } = e,
        { hasError: a, isLoading: c } = (0, eb.zT)(),
        u = null != s && !a,
        d = l || (u && c);
    return (0, r.jsxs)("div", {
        className: o()(l2.iS, { [l2.R]: i }),
        children: [
            d && (0, r.jsx)(nH, {}),
            !l && (u ? (0, r.jsx)(nR, { hero: s, isBannerLoading: c, onQuestCtaClick: n }) : t),
        ],
    });
}
var l5 = n(613956),
    l6 = n(604880),
    l7 = n(318808);
function l3(e) {
    let { adCreativeIds: t } = e,
        n = i.useCallback(() => (0, sx.zg)(t), [t]);
    return (0, r.jsxs)("div", {
        className: l5.MY,
        children: [
            (0, r.jsx)("img", { className: l5.Bg, src: l7.Ay, alt: "" }),
            (0, r.jsx)("div", { className: l5.r$, children: (0, r.jsx)("img", { src: l6, alt: "" }) }),
            (0, r.jsxs)("div", {
                className: l5.Nr,
                children: [
                    (0, r.jsx)(eq.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: l5.ky,
                        children: ea.intl.string(ea.t.GXmn57),
                    }),
                    (0, r.jsx)(J.E, {
                        variant: "body-md/normal",
                        className: l5.G3,
                        children: ea.intl.string(ea.t.bWuKqh),
                    }),
                    (0, r.jsx)(f.$, {
                        variant: "primary",
                        text: ea.intl.string(ea.t.UQvCf7),
                        fullWidth: !0,
                        onClick: n,
                    }),
                ],
            }),
        ],
    });
}
var l9 = n(143592),
    re = n(215130);
let rt = function (e) {
    let { matchingQuestIds: t } = e,
        n = (0, tX.C)(),
        { useNewTile: s } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { variant: l } = eM.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        a = i.useRef(null),
        c = l === eM.d.LARGE_MASK_MARGIN,
        u = s ? 12 : 20,
        d = s3(a, (0, ti.Hf)(n, c), u, 3);
    return (0, r.jsxs)(j.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: re.kL,
        ref: a,
        children: [
            (0, r.jsxs)(eq.D, {
                variant: "heading-lg/medium",
                children: [ea.intl.string(ea.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, r.jsxs)(j.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: re.y7,
                      children: [
                          (0, r.jsx)(l9.e, { alt: ea.intl.string(ea.t["Xe+fJM"]) }),
                          (0, r.jsxs)(j.B, {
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
                      className: re.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, ti.Hf)(n, c)}px`,
                          "--custom-quest-grid-gap": `${u}px`,
                      },
                      children:
                          null !== d &&
                          t.map((e, t) =>
                              s
                                  ? (0, r.jsx)(
                                        ss,
                                        {
                                            children: (0, r.jsx)(sM, {
                                                eagerLoadAssets: !0,
                                                questId: e,
                                                questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                                contentPosition: t,
                                                rowIndex: Math.floor(t / d),
                                                className: o()(re.d, re.hS),
                                                sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                            }),
                                        },
                                        e,
                                    )
                                  : (0, r.jsx)(
                                        st.Ay,
                                        {
                                            eagerLoadAssets: !0,
                                            questId: e,
                                            questContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                            contentPosition: t,
                                            rowIndex: Math.floor(t / d),
                                            className: re.d,
                                            sourceQuestContent: ee.uF.QUEST_HOME_SEARCH_RESULT,
                                        },
                                        e,
                                    ),
                          ),
                  }),
        ],
    });
};
var rn = n(947079);
function rs() {
    let { enabled: e } = eM.Mk.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { useNewLayoutWithSearch: t } = eM.aD.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: n } = (0, rn.V)();
    return e || t || n;
}
var rl = n(649852),
    rr = n.n(rl),
    ri = n(379078),
    ra = n(704554),
    ro = n(823784);
let rc = {
        searchType: ri.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(tZ.Vq);
        },
        sortType: ri.r.JARO_WINKLER,
        throttleMs: 200,
    },
    ru = function () {
        let [e, t] = i.useState(""),
            [n, s] = i.useState(null),
            l = (0, h.yK)([eL.A], () =>
                (0, eT.mn)(Array.from(eL.A.quests.values()), { sortMethod: tk.kL.SUGGESTED }).map((e) => e.config),
            ),
            r = e.trim().toLowerCase(),
            a = "" !== r,
            o = i.useMemo(() => rr()(eB.gr, 1e3), []),
            c = i.useCallback(() => {
                o.cancel();
                let e = (0, ro.tv)();
                (null != e &&
                    (0, eB.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, ro.l6)());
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
                    (s(
                        a
                            ? e
                                  .map((e) => {
                                      let { id: t } = e;
                                      return t;
                                  })
                                  .filter(tZ.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: n } = (0, ro.$N)();
                    (n && (0, eB.OQ)({ searchSessionId: t.uuid }),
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
        return ((0, ra.RT)(r, l, d, rc), { matchingQuestIds: n, query: e, setQuery: t, onSearchClose: u });
    };
var rd = n(877227),
    rm = n(839214);
let rh = Object.freeze({ tab: eT.NC.ALL }),
    rE = (0, rm.D)((e) => ({
        ...rh,
        initializeFromUrl: (t, n) => {
            let s = new URLSearchParams(t).get(eT.L1.TAB);
            (s !== eT.NC.PREVIEW_TOOL || n) && null != s && Object.values(eT.NC).includes(s)
                ? e({ tab: s })
                : e({ tab: eT.NC.ALL });
        },
        setTab: (t) => {
            e({ tab: t });
            let n = new URLSearchParams();
            n.set(eT.L1.TAB, t);
            let s = `${eW.BVt.QUEST_HOME}?${n.toString()}`;
            (0, rd.pX)(s.toString());
        },
    }));
var rx = n(758836),
    rg = n(613057);
let rf = i.createContext({});
function rv(e) {
    let { backdrop: t, banner: n, children: s, header: l, withFullBleedBanner: a = !1 } = e,
        { onScroll: o, scrollerRef: c } = i.useContext(rf);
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
                    a && n,
                    (0, r.jsxs)(Q.A, { className: l2.Jo, innerClassName: l2.FG, children: [!a && n, s] }),
                ],
            }),
        ],
    });
}
function rj(e) {
    let { selectedTab: t, onSelectTab: n, tabs: s, endContent: l } = e;
    return (0, r.jsx)(U.S, {
        selectedTabId: t,
        handleTransition: n,
        tabs: s,
        endContent: l,
        icon: x.QuestsIcon,
        keepToastsBelow: !0,
    });
}
function rC(e) {
    let { onLoadComplete: t, className: n, isVirtualCurrencyEnabled: s } = e,
        l = (0, h.bG)([S.Ay], () => S.Ay.useReducedMotion),
        a = (0, h.bG)([ef.A], () => ef.A.isFocused()),
        { ref: o, inViewport: c } = (0, sG.p)(),
        u = i.useRef(null);
    if (
        (i.useEffect(() => {
            u?.current != null &&
                (u.current.paused || (a && c && !l)
                    ? u.current.paused && !l && c && a && u.current.play()
                    : u.current.pause());
        }, [l, c, a]),
        s)
    ) {
        let e = (0, ev.TM)();
        return (0, r.jsx)(eb._M, {
            id: "QuestHomeHeroBackground_bannerVideo",
            children: (s) =>
                (0, r.jsx)(I.A, {
                    ref: (e) => {
                        ((u.current = e), (o.current = e), (s.current = e));
                    },
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                    className: n,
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
                className: n,
                alt: "",
                onLoad: t,
                ref: e,
            }),
    });
}
function r_(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: n } = e;
    return (0, r.jsxs)("div", {
        className: o()(l2.Tv, { [l2.lJ]: n }),
        children: [
            (0, r.jsx)(nT, {}),
            (0, r.jsx)("div", { className: o()(l2.nz, { [l2.ZZ]: n }) }),
            (0, r.jsx)(rC, {
                onLoadComplete: t,
                className: o()(l2.Fe, { [l2.H4]: n, [l2.Q8]: !n }),
                isVirtualCurrencyEnabled: n,
            }),
        ],
    });
}
function rS(e) {
    let { onAssetLoad: t } = e,
        { enabled: n } = eN.useConfig({ location: tk.rE.QUEST_HOME_DESKTOP }),
        s = !n,
        l = i.useCallback(() => {
            s ? window.open(eW.X7G.PAID_TERMS_ORBS) : window.open(ej.A.getArticleURL(eW.MVz.QUESTS_LEARN_MORE));
        }, [s]);
    return (0, r.jsx)(eK, {
        adContentId: s ? tk.yr : tk.uz,
        title: s ? ea.intl.format(ea.t.BCBIlp, {}) : ea.intl.format(ea.t.lmMBfy, {}),
        subtitle: s ? ea.intl.format(ea.t.U9FY0J, {}) : ea.intl.string(ea.t.oWCrBq),
        buttons: s
            ? (0, r.jsxs)(g.e, {
                  children: [
                      (0, r.jsx)(f.$, {
                          variant: "overlay-primary",
                          text: ea.intl.string(ea.t["3bdWzt"]),
                          onClick: () =>
                              (0, b.Cz)({
                                  tab: rx.G2.ORBS,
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
        background: (0, r.jsx)(r_, { onAssetLoad: t, isVirtualCurrencyEnabled: s }),
    });
}
let rN = function (e) {
    let { topLevelRoute: t } = e,
        n = eO.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        s = (0, c.zy)(),
        l = (0, c.W6)(),
        a = i.useMemo(() => new URLSearchParams(s.search).getAll(eT.L1.AD_CREATIVE_IDS), [s.search]),
        x = (d.Fr || d.v1) && a.length > 0,
        g = (0, h.bG)([T.A], () => T.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: v,
            tabs: S,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                n = rE.useField("tab"),
                s = (0, c.zy)(),
                l = (0, eT.p5)(),
                r = rs();
            i.useEffect(() => {
                rE.getState().initializeFromUrl(s.search, l);
            }, [s.search, l]);
            let a = i.useCallback((e) => {
                rE.getState().setTab(e);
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
                        ].filter(tZ.Vq),
                    [t, l, r],
                ),
                selectedTab: n,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: I, setQuery: H, matchingQuestIds: L, onSearchClose: Q } = ru(),
        { onScroll: U } = (0, y.G)(),
        F = e_.A.getState().getUtmCurrentContext(),
        D = l0((e) => e.registerAssetLoad),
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
        (0, A.HU)({ location: ea.intl.string(ea.t.JALI2K) }),
        (0, eh.Ay)());
    let w = i.useRef(null),
        B = rs(),
        W = i.useRef(null),
        V = i.useCallback((e) => {
            W.current?.scrollToQuest(e);
        }, []),
        G = i.useMemo(() => ((0, eC.uJ)(s.hash) ? null : s.hash.substring(1)), [s.hash]),
        { questHomeHero: K, isLoading: $, confirmedEmpty: Y } = (0, k.lg)(a[0] ?? null),
        { showHeroPlaceholder: X } = (0, ep.x)(),
        J = i.useCallback(() => {
            ((0, ex.Y)({
                pageType: eW.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: eW.JJy.ORBS_BALANCE_MENU,
                ctaObject: eW.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, b.Cz)({ tab: rx.G2.ORBS, analyticsLocations: [], analyticsSource: N.A.ORBS_BALANCE_MENU }));
        }, []);
    (i.useEffect(() => {
        ((0, _.I)(eW.BVt.QUEST_HOME), (0, eE.d0)("quest_home"));
    }, []),
        i.useEffect(() => {
            M.trigger();
        }, []),
        i.useEffect(() => {
            if (x || null != g) return;
            let e = new URLSearchParams(s.search),
                n = e.get(eT.L1.TAB);
            if (n === eT.NC.PREVIEW_TOOL) {
                let t = e.get(eT.L1.QUEST_ID);
                O.A.openNativeAppModal("quests", eW.e$_.DEEP_LINK, {
                    type: rg.XK.QUEST_PREVIEW_TOOL,
                    params: { questId: t, tab: n },
                });
                return;
            }
            let r = performance.getEntriesByType("navigation")[0];
            if ("POP" === l.action && r?.type === "navigate" && t && n !== eT.NC.PREVIEW_TOOL) {
                let t = (0, eC.uJ)(s.hash) ? null : s.hash.substring(1),
                    l = e.get(eT.L1.SORT),
                    r = e.get(eT.L1.FILTER),
                    i = e.get(eT.L1.AD_CREATIVE_IDS);
                O.A.openNativeAppModal("quests", eW.e$_.DEEP_LINK, {
                    type: rg.XK.QUEST_HOME,
                    params: { questId: (0, eC.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: n, adCreativeIds: i },
                });
            }
        }, [s.search, g, l.action, s.hash, t, x]),
        i.useEffect(() => {
            t && (0, R.Dr)(E.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let Z = i.useCallback(
            (e) => {
                (l.replace({ ...l.location, hash: void 0 }), w.current?.scrollToTop({ animate: !1 }), v(e), Q());
            },
            [l, v, Q],
        ),
        ee = i.useMemo(() => null != L && B, [L, B]),
        et = i.useMemo(() => ({ onAssetLoadComplete: D }), [D]),
        en = i.useMemo(() => ({ onScroll: U, scrollerRef: w }), [U, w]),
        es = $ && !X;
    return x
        ? (0, r.jsx)(l3, { adCreativeIds: a })
        : (0, r.jsx)(l1.M.Provider, {
              value: et,
              children: (0, r.jsx)(rf.Provider, {
                  value: en,
                  children: (0, r.jsx)("div", {
                      className: o()(l2.kL, { [l2.KY]: !t }),
                      children: (0, r.jsxs)(rv, {
                          backdrop: f === eT.NC.ALL && !ee && (0, r.jsx)(z, { hero: K }),
                          header: (0, r.jsx)(rj, {
                              selectedTab: f,
                              onSelectTab: Z,
                              tabs: S,
                              endContent: (0, r.jsxs)(j.B, {
                                  gap: 8,
                                  direction: "horizontal",
                                  align: "center",
                                  justify: "end",
                                  children: [
                                      B &&
                                          (0, r.jsx)(C.I, {
                                              query: I,
                                              onChange: H,
                                              placeholder: ea.intl.string(ea.t.y10TI2),
                                              onClear: Q,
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
                              !es &&
                              (0, r.jsx)(
                                  eb.y5,
                                  {
                                      source: tk.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: K?.id ?? null,
                                      adCreativeType: m.p.QUEST_HOME_HERO,
                                      children: Y
                                          ? (0, r.jsx)(l4, {
                                                hasSearchResults: ee,
                                                children: (0, r.jsx)(rS, { onAssetLoad: D }),
                                            })
                                          : (0, r.jsx)(l8, {
                                                onQuestCtaClick: V,
                                                hasSearchResults: ee,
                                                questHomeHero: K,
                                                isLoadingQuestHomeHero: $,
                                                children: (0, r.jsx)(rS, { onAssetLoad: D }),
                                            }),
                                  },
                                  K?.id,
                              ),
                          children: [
                              ee && null != L && (0, r.jsx)(rt, { matchingQuestIds: L }),
                              f === eT.NC.CLAIMED
                                  ? (0, r.jsx)(lp, { onSelectTab: Z, className: ee ? l2.R : void 0 })
                                  : f === eT.NC.PREVIEW_TOOL
                                    ? (0, r.jsx)(sV, { className: ee ? l2.R : void 0 })
                                    : B
                                      ? (0, r.jsx)(n ? lY : lz, {
                                            waitForInitialFetch: n,
                                            className: ee ? l2.R : void 0,
                                            ref: W,
                                            deepLinkedQuestId: G,
                                            isLoadingQuestHomeHero: $,
                                        })
                                      : (0, r.jsxs)(r.Fragment, {
                                            children: [
                                                (0, r.jsx)(lc, { ref: W, GridComponent: n ? lX : ls }),
                                                !ee && (0, r.jsx)(q, {}),
                                            ],
                                        }),
                          ],
                      }),
                  }),
              }),
          });
};
