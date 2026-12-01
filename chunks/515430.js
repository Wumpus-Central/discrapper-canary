let s;
(n.r(t), n.d(t, { default: () => ri }), n(323874), n(14289), n(35956));
var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    o = n(806163),
    c = n(613412),
    u = n(607399),
    d = n(323889),
    m = n(855986),
    h = n(554146),
    E = n(577473),
    g = n(825484),
    x = n(821609),
    f = n(509434),
    v = n(331322),
    j = n(683438),
    _ = n(944791),
    C = n(775602),
    S = n(793574),
    p = n(139286),
    N = n(197111),
    O = n(10088),
    T = n(969935),
    b = n(726249),
    A = n(607470),
    I = n(826673),
    R = n(840251),
    H = n(688151);
let Q = new R.E([], H.$G.QUEST_HOME_OPEN, { location: "open quest home" });
var M = n(899647),
    y = n(979590),
    L = n(651266),
    U = n(783531),
    F = n(201805),
    D = n(855531),
    k = n(76229);
function P() {
    let e = (0, F.T2)();
    return (0, D.kV)(e)
        ? (0, l.jsx)("div", {
              className: k.q,
              children: (0, l.jsx)("img", { className: k.w, src: "/assets/c52c36cb76d57790.png", alt: "" }),
          })
        : null;
}
var q = n(967535),
    w = n(47671),
    B = n(644235),
    W = n(253932);
function V() {
    let e = (0, m.bG)([w.A], () => null != w.A.gradientPreset),
        t = (0, B.lo)(W.eh.useSetting().customUserThemeSettings);
    return e || t;
}
var G = n(594906);
function z(e) {
    let { hero: t } = e,
        n = V();
    return !(0, q.Tn)(t) || n ? null : (0, l.jsx)("div", { className: G.D, "aria-hidden": !0 });
}
var K = n(156150),
    $ = n(62617);
function Y(e) {
    let { alt: t, ariaLabel: n, ariaHidden: s, role: i, width: a, height: o, className: c, style: u } = e,
        d = r.useMemo(
            () => (0, $.H)({ width: a, height: o, intrinsicWidth: 182, intrinsicHeight: 78, style: u }),
            [a, o, u],
        );
    return (0, l.jsx)("img", {
        style: d,
        src: "https://cdn.discordapp.com/assets/content/3517a070223ca50267cf58285f0efed6b78c7047b963d66faf823d10de79c46c.svg",
        className: (0, $.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": s,
        role: i ?? "img",
    });
}
var J = n(834730),
    X = n(866323),
    Z = n(506988),
    ee = n(590202),
    et = n(332560),
    en = n(196765);
let es = (0, en.v)((e) => ({
    isIntroCardScrolledPast: !1,
    setIsIntroCardScrolledPast: (t) => e({ isIntroCardScrolledPast: t }),
}));
var el = n(484063),
    er = n(464066),
    ei = n(792996),
    ea = n(90308);
let eo = { transform: "translateY(-100%)" },
    ec = { transform: "translateY(0%)" };
function eu(e) {
    let { style: t } = e,
        n = r.useCallback(() => {
            ((0, et.iM)({ content: Z.uF.QUEST_HOME_HERO_STICKY_HEADER, questContentCTA: ee.Cy.OPEN_AD_PERK_MODAL }),
                (0, el.A)({ sourceQuestContent: Z.uF.QUEST_HOME_HERO_STICKY_HEADER }));
        }, []);
    return (0, l.jsxs)(K.animated.div, {
        className: ea.M0,
        style: t,
        children: [
            (0, l.jsxs)("div", {
                className: ea.i8,
                children: [
                    (0, l.jsx)(Y, { alt: "", ariaHidden: !0, height: 39, className: ea.$e }),
                    (0, l.jsx)(J.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        lineClamp: 1,
                        className: ea.DD,
                        children: ei.intl.string(er.default["fShp/D"]),
                    }),
                ],
            }),
            (0, l.jsx)(x.$, {
                variant: "overlay-primary",
                size: "sm",
                text: ei.intl.string(er.default["KX1/jp"]),
                onClick: n,
            }),
        ],
    });
}
function ed() {
    let e = es((e) => e.isIntroCardScrolledPast);
    r.useEffect(() => {
        e && (0, et.TW)({ content: Z.uF.QUEST_HOME_HERO_STICKY_HEADER });
    }, [e]);
    let t = (0, X.p)(e, { from: eo, enter: ec, leave: eo, config: K.config.stiff });
    return (0, l.jsx)("div", {
        className: ea.kL,
        children: (0, l.jsx)("div", { className: ea.$Q, children: t((e, t) => t && (0, l.jsx)(eu, { style: e })) }),
    });
}
var em = n(62234),
    eh = n(210714),
    eE = n(318346),
    eg = n(435775),
    ex = n(531685),
    ef = n(676279),
    ev = n(975571),
    ej = n(240248),
    e_ = n(87549),
    eC = n(945810);
let eS = (0, eC.mj)({
    name: "2026-06-orbs-holdout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var ep = n(860996),
    eN = n(194280),
    eO = n(61387),
    eT = n(557637),
    eb = n(939249),
    eA = n(289873),
    eI = n(438457),
    eR = n(144779),
    eH = n(122760),
    eQ = n(914313),
    eM = n(760914),
    ey = n(18437),
    eL = n(574112),
    eU = n(415441),
    eF = n(280905),
    eD = n(139384),
    ek = n(43990),
    eP = n(534514),
    eq = n(770178),
    ew = n(561844),
    eB = n(652215),
    eW = n(691388);
function eV(e, t) {
    let { row_index: n, ...s } = (0, ee.fF)(Z.uF.QUEST_HOME_HERO);
    (0, ew.Qg)({
        adContentId: e,
        adCreativeType: d.p.QUEST_HOME_HERO,
        event: t,
        properties: s,
        sourceQuestContent: Z.uF.QUEST_HOME_HERO,
    });
}
let eG = function (e) {
    let {
            adContentId: t,
            topContent: n,
            title: s,
            subtitle: i,
            buttons: o,
            background: c,
            className: u,
            overlay: d,
            ref: m,
        } = e,
        [h, E] = r.useState("display-lg"),
        g = r.useCallback((e) => {
            E(e.contentRect.width < 500 ? "display-md" : "display-lg");
        }, []),
        x = (0, eq.w)(g, [], { fireOnMount: !0 }),
        f = r.useCallback(() => eV(t, eB.HAw.QUEST_HOVER), [t]),
        j = r.useCallback(() => eV(t, eB.HAw.QUEST_HOVER_OFF), [t]);
    return (0, l.jsx)(ek.N, {
        theme: eB.NJ8.ONYX,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, l.jsx)("div", {
                "data-testid": "quest-home-hero-banner",
                className: a()(eW.iE, e, u),
                onMouseEnter: f,
                onMouseLeave: j,
                ref: (e) => {
                    ((x.current = e), "function" == typeof m ? m(e) : null != m && (m.current = e));
                },
                children: (0, l.jsxs)("div", {
                    className: eW.FG,
                    children: [
                        d,
                        (0, l.jsxs)(v.B, {
                            className: a()(eW.Qs, { [eW.X]: null != d && !1 !== d }),
                            direction: "vertical",
                            justify: null != n ? "space-between" : "end",
                            children: [
                                n,
                                (0, l.jsxs)(v.B, {
                                    className: eW.yp,
                                    gap: 16,
                                    children: [
                                        (0, l.jsxs)(v.B, {
                                            gap: 8,
                                            children: [
                                                (0, l.jsx)(eP.D, {
                                                    color: "text-strong",
                                                    variant: h,
                                                    className: eW.DD,
                                                    children: s,
                                                }),
                                                (0, l.jsx)(J.E, {
                                                    color: "text-strong",
                                                    variant: "body-md/normal",
                                                    className: eW.VA,
                                                    children: i,
                                                }),
                                            ],
                                        }),
                                        o,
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
var eK = n(749401),
    e$ = n(635377),
    eY = n.n(e$),
    eJ = n(998304),
    eX = n(515718);
let eZ = new (eY())({ max: 50 });
var e0 = n(49491),
    e1 = n(454908),
    e4 = n(646514),
    e5 = n(169099),
    e2 = n(650809),
    e8 = n(48507),
    e6 = n(111159),
    e7 = n(717421),
    e3 = n(559106),
    e9 = n(516521);
n(321073);
var te = n(535185),
    tt = n(408278),
    tn = n(548411),
    ts = n(554830),
    tl = n(321503),
    tr = n(709245),
    ti = n(915850);
let ta = "data-scroll-target",
    to = `[${ta}]`,
    tc = { anchors: [], windowSizes: [] },
    tu = '[role="button"]:not([tabindex="-1"]):not([aria-disabled="true"])',
    td = { overflowX: "hidden" };
function tm(e, t, n) {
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
let th = r.memo(function (e) {
    let {
            children: t,
            className: n,
            itemSelector: s = to,
            maskWidth: i = 24,
            overflowAmount: o = 0,
            maskMarginMultiplier: c = 1,
            disableUserScroll: u = !1,
            groupedArrows: d = !1,
            scrollerRef: h,
            controlRef: E,
            onScrollStart: g,
            onScrollEnd: x,
            singleStep: f = !1,
            autoCycle: v = !1,
        } = e,
        j = r.useRef(null),
        _ = r.useCallback(
            (e) => {
                ((j.current = e), null != h && (h.current = e));
            },
            [h],
        ),
        S = r.useRef(null),
        p = r.useRef(0),
        N = r.useRef(null),
        [O, T] = r.useState(!1),
        [b, A] = r.useState(!1),
        [I, R] = r.useState(!0),
        [H, Q] = r.useState([]),
        [M, y] = r.useState([]),
        L = (0, m.bG)([C.Ay], () => C.Ay.useReducedMotion) ? "auto" : "smooth",
        U = r.useCallback(() => {
            let e = j.current?.getScrollerNode();
            null == e ||
                (0 !== e.clientWidth && (T(e.scrollLeft > 0), A(e.scrollLeft + e.clientWidth < e.scrollWidth - 1)));
        }, []),
        F = r.useCallback(() => {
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
                if (null == a || null == o || a.scrollWidth <= a.clientWidth) return tc;
                let c = Array.from(a.querySelectorAll(s));
                if (0 === c.length) return tc;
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
                        m.push((0, tr.Rg)(a, c[e], o));
                        continue;
                    }
                    if (E === c.length - 1) break;
                    e > 0 && m.push((t + d(c[E])) / 2);
                }
                return h.length < 2 ? tc : (i || m.push(a.scrollWidth), { anchors: m, windowSizes: h });
            })({
                scrollerRef: j,
                containerRef: N,
                itemSelector: s,
                maskWidth: i,
                maskMarginMultiplier: c,
                singleStep: f,
            });
            (y(t), Q((t) => (t.length === e.length && t.every((t, n) => t === e[n]) ? t : e)));
        }, [i, s, c, f, Q]),
        D = r.useCallback(() => {
            if (null == N.current || N.current?.clientWidth === 0) return R(!0);
            R(N.current?.clientWidth >= 1260);
        }, [N]),
        k = r.useCallback(
            function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    s = j.current?.getScrollerNode();
                if (null == s || H.length < 2 || (null != g && !g(e * n))) return !1;
                let { currentIndex: l, scrollLefts: r } = tm(s, H, f),
                    i = f ? n : (M[l] ?? 1),
                    a = Math.max(0, Math.min(H.length - 1, l + e * i));
                return ((S.current = t), s.scrollTo({ left: r[a], behavior: L }), !0);
            },
            [L, H, M, f, g],
        ),
        P = (function (e) {
            let { isEnabled: t, advance: n } = e,
                s = r.useRef(null),
                l = r.useCallback(() => {
                    t && n(1, ee.pk.AUTO);
                }, [t, n]),
                i = r.useCallback(() => {
                    t &&
                        null != s.current &&
                        (window.clearInterval(s.current), (s.current = window.setInterval(l, 3500)));
                }, [t, l]);
            return (
                r.useEffect(
                    () => (
                        t && (s.current = window.setInterval(l, 3500)),
                        () => {
                            null != s.current && window.clearInterval(s.current);
                        }
                    ),
                    [t, l],
                ),
                i
            );
        })({ isEnabled: v, advance: k }),
        q = r.useCallback(
            function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                k(e, t, n) && P();
            },
            [k, P],
        ),
        w = r.useCallback(
            (e) => {
                0 !== e && q(e > 0 ? 1 : -1, ee.pk.AUTO, Math.abs(e));
            },
            [q],
        );
    r.useImperativeHandle(E, () => ({ scrollBySteps: w }), [w]);
    let B = r.useCallback(
            (e, t) => {
                let n = j.current?.getScrollerNode();
                if (null == n || null == e || !n.contains(e)) return;
                let s = n.getBoundingClientRect(),
                    l = e.getBoundingClientRect(),
                    r = s.left + i - l.left,
                    a = l.right - (s.right - i);
                (r <= 0 && a <= 0) ||
                    ((S.current = ee.pk.MANUAL),
                    r > 0
                        ? n.scrollTo({ left: n.scrollLeft - r, behavior: t })
                        : a > 0 && n.scrollTo({ left: n.scrollLeft + a, behavior: t }));
            },
            [i],
        ),
        W = r.useCallback(
            (e) => {
                let t = e.target;
                if (!t.matches(":focus-visible")) return;
                let n = t.closest(s);
                null != n && B(n, L);
            },
            [s, B, L],
        ),
        V = r.useCallback(() => {
            let e = j.current?.getScrollerNode();
            if (null == e) return;
            let { currentIndex: t } = tm(e, H, f),
                n = S.current ?? ee.pk.MANUAL;
            S.current = null;
            let s = p.current;
            p.current = e.scrollLeft;
            let l = e.scrollLeft > s ? ee.VU.RIGHT : ee.VU.LEFT,
                r = M[t] ?? 1;
            x?.({
                scrollingType: n,
                scrollWindowStartIndex: t,
                scrollWindowEndIndex: t + r - 1,
                scrollWindowSize: r,
                scrollingDirection: l,
            });
        }, [x, H, M, f]),
        G = r.useCallback(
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
                    o = null == a ? null : a.matches(tu) ? a : a.querySelector(tu);
                null != o && (o.focus({ preventScroll: !0 }), e.repeat && B(a, "instant"));
            },
            [s, B],
        ),
        z = r.useCallback(() => {
            (U(), F(), D());
        }, [U, F, D]);
    (0, te.g)(N, z, [], { fireOnMount: !0 });
    let K = o > 0,
        $ = r.useMemo(
            () => ({
                "--custom-scroller-mask-width": `${i}px`,
                "--custom-scroller-overflow-amount": `${o}px`,
                "--custom-scroller-scroll-behavior": L,
            }),
            [i, o, L],
        );
    return (0, l.jsxs)("div", {
        className: a()(n, ti.m7),
        ref: N,
        style: $,
        children: [
            d &&
                (0, l.jsxs)("div", {
                    className: ti.rU,
                    children: [
                        (0, l.jsx)(tt.K, {
                            icon: tn.ArrowLargeLeftIcon,
                            variant: "overlay-secondary",
                            onClick: () => q(-1, ee.pk.ARROW),
                            disabled: !O,
                            "aria-label": ei.intl.string(ei.t.vgfxaA),
                            tabIndex: -1,
                        }),
                        (0, l.jsx)(tt.K, {
                            icon: ts.ArrowLargeRightIcon,
                            variant: "overlay-secondary",
                            onClick: () => q(1, ee.pk.ARROW),
                            disabled: !b,
                            "aria-label": ei.intl.string(ei.t.XiOHRX),
                            tabIndex: -1,
                        }),
                    ],
                }),
            !d &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("div", {
                            className: a()(ti.k9, ti.RW, { [ti.Q2]: O }),
                            "aria-hidden": !0,
                            children: (0, l.jsx)(tt.K, {
                                icon: tn.ArrowLargeLeftIcon,
                                variant: "overlay-secondary",
                                onClick: () => q(-1, ee.pk.ARROW),
                                disabled: !O,
                                "aria-label": ei.intl.string(ei.t.vgfxaA),
                                tabIndex: -1,
                            }),
                        }),
                        (0, l.jsx)("div", {
                            className: a()(ti.k9, ti.K3, { [ti.Q2]: b }),
                            "aria-hidden": !0,
                            children: (0, l.jsx)(tt.K, {
                                icon: ts.ArrowLargeRightIcon,
                                variant: "overlay-secondary",
                                onClick: () => q(1, ee.pk.ARROW),
                                disabled: !b,
                                tabIndex: -1,
                                "aria-label": ei.intl.string(ei.t.XiOHRX),
                            }),
                        }),
                    ],
                }),
            (0, l.jsx)("div", {
                className: a()({ [ti.sF]: O && I, [ti.RC]: b && I, [ti.Ni]: K && !O, [ti.GA]: K && !b }),
                children: (0, l.jsx)(e9.zC, {
                    ref: _,
                    orientation: "horizontal",
                    onScroll: U,
                    onScrollEnd: V,
                    onFocusCapture: W,
                    onKeyDown: G,
                    style: u ? td : void 0,
                    className: a()({ [ti.x2]: K, [ti.$o]: f }, ti.XG),
                    children: (0, l.jsxs)(tl.X.Provider, {
                        value: j,
                        children: [
                            t,
                            !f &&
                                H.map((e, t) =>
                                    (0, l.jsx)(
                                        "div",
                                        { "aria-hidden": !0, className: ti.fw, style: { insetInlineStart: `${e}px` } },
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
var tE = n(440703),
    tg = n(731355),
    tx = n(621466),
    tf = n(805251),
    tv = n(406810),
    tj = n(628284),
    t_ = n(65154),
    tC = n(687966),
    tS = n(155718),
    tp = n(496431),
    tN = n(640708),
    tO = n(287809),
    tT = n(5377),
    tb = n(927813),
    tA = n(541830),
    tI = n(971649),
    tR = n(651892),
    tH = n(417404),
    tQ = n(814793),
    tM = n(453384),
    ty = n(639701),
    tL = n(398025),
    tU = n(221596),
    tF = n(818348),
    tD = n(499621);
function tk(e) {
    let [t, n] = r.useState(!1),
        s = r.useCallback(() => {
            t || (n(!0), e?.(!0));
        }, [t, e]),
        l = r.useCallback(() => {
            t && (n(!1), e?.(!1));
        }, [t, e]);
    return { isHovering: t, hoverProps: { onMouseEnter: s, onMouseLeave: l, onFocus: s, onBlur: l } };
}
function tP(e) {
    let { hero: t, contentPosition: n, impressionRef: s } = e,
        i = r.useRef(null),
        { isHovering: o, hoverProps: c } = tk(
            r.useCallback(
                (e) => {
                    (0, ew.Qg)({
                        adContentId: t.id,
                        adCreativeType: d.p.QUEST_HOME_HERO,
                        event: e ? eB.HAw.QUEST_HOVER : eB.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: Z.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ee.jO)(Z.uF.QUEST_HOME_HERO_SHELF),
                            content_position: n,
                        },
                        sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        );
    r.useEffect(() => {
        let e = i.current;
        (0, tx.vq)(e, HTMLVideoElement) && (o ? ((e.currentTime = 0), e.play().catch(tF.tE)) : e.pause());
    }, [o]);
    let { hoverSpring: u } = (0, e7.z)({ hoverSpring: +!!o, config: K.config.gentle }),
        m = r.useCallback(() => {
            (0, eL._Q)(
                { adContentId: t.id, adCreativeType: d.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: Z.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: ee.Cy.OPEN_GAME_LINK,
                    position: n,
                    impressionId: s.current?.getId(),
                    sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, n, s]);
    return (0, l.jsxs)(eb.D, {
        tag: "div",
        className: a()(tD.FW, tD.Bm),
        onClick: m,
        "aria-label": t.cta.buttonLabel,
        [ta]: !0,
        ...c,
        children: [
            (0, l.jsx)("div", {
                className: tD.Ve,
                children: (0, l.jsx)(eU.N, {
                    showVideo: !0,
                    assetRef: i,
                    imageAsset:
                        null != t.shelfImage
                            ? {
                                  asset: { url: t.shelfImage, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: a()(tD.pv, tD.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: a()(tD.pv, tD.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, l.jsx)(K.animated.div, {
                className: tD.hn,
                style: { transform: u.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
                children: (0, l.jsx)(x.$, {
                    fullWidth: !0,
                    onClick: (e) => {
                        (e.stopPropagation(), m());
                    },
                    text: t.cta.buttonLabel,
                }),
            }),
        ],
    });
}
function tq(e) {
    let { hero: t, game: n, contentPosition: s, shelfImage: i, impressionRef: o } = e,
        c = r.useRef(null),
        { isHovering: u, hoverProps: m } = tk(
            r.useCallback(
                (e) => {
                    (0, ew.Qg)({
                        adContentId: t.id,
                        adCreativeType: d.p.QUEST_HOME_HERO,
                        event: e ? eB.HAw.QUEST_HOVER : eB.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: Z.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ee.jO)(Z.uF.QUEST_HOME_HERO_SHELF),
                            content_position: s,
                        },
                        sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, s],
            ),
        );
    r.useEffect(() => {
        let e = c.current;
        (0, tx.vq)(e, HTMLVideoElement) && (u ? ((e.currentTime = 0), e.play().catch(tF.tE)) : e.pause());
    }, [u]);
    let h = r.useCallback(() => {
            (0, eL._Q)(
                { adContentId: t.id, adCreativeType: d.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: Z.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: ee.Cy.OPEN_GAME_LINK,
                    position: s,
                    impressionId: o.current?.getId(),
                    sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.cta, t.id, s, o]),
        E = r.useRef(null),
        [g, f] = r.useState({ top: !1, bottom: !1 }),
        v = r.useCallback(() => {
            let e = E.current;
            if (null == e) return;
            let t = e.getDistanceFromTop() > 4,
                n = e.getDistanceFromBottom() > 4;
            f((e) => (e.top === t && e.bottom === n ? e : { top: t, bottom: n }));
        }, []);
    r.useLayoutEffect(() => {
        v();
    }, [v]);
    let { topFade: j, bottomFade: _ } = (0, e7.z)({
            topFade: +!!g.top,
            bottomFade: +!!g.bottom,
            config: { ...K.config.gentle, duration: 100 },
        }),
        C = r.useMemo(() => {
            let e = null != n.firstReleaseDate ? new Date(n.firstReleaseDate).getFullYear() : 0 / 0,
                t = isNaN(e) ? null : e,
                s = n.genres.at(0);
            return [
                t,
                null != s ? (0, tA.du)(s) : null,
                n.getCompanyByRole(tS.wk.DEVELOPER).at(0)?.name ?? null,
            ].filter((e) => null != e);
        }, [n]),
        S = r.useMemo(() => C.length > 0, [C]);
    return (0, l.jsxs)(eb.D, {
        tag: "div",
        className: a()(tD.FW, tD.n7),
        onClick: h,
        [ta]: !0,
        ...m,
        children: [
            (0, l.jsx)("div", { className: tD.hu }),
            (0, l.jsx)("div", {
                className: tD.fQ,
                children: (0, l.jsx)(eU.N, {
                    showVideo: !0,
                    assetRef: c,
                    imageAsset:
                        null != i
                            ? {
                                  asset: { url: i, mimetype: null, isAnimated: !1 },
                                  assetId: "intro-image",
                                  className: a()(tD.pv, tD.gI),
                              }
                            : void 0,
                    videoAsset:
                        null != t.shelfVideo
                            ? {
                                  asset: { url: t.shelfVideo, mimetype: null, isAnimated: !0 },
                                  assetId: "intro-video",
                                  className: a()(tD.pv, tD.Wq),
                              }
                            : void 0,
                }),
            }),
            (0, l.jsxs)("div", {
                className: tD.iq,
                children: [
                    (0, l.jsxs)("div", {
                        className: tD.o7,
                        children: [
                            (0, l.jsx)(eP.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: n.name,
                            }),
                            S &&
                                (0, l.jsx)("p", {
                                    className: tD.c9,
                                    children: C.map((e, t) =>
                                        (0, l.jsxs)(
                                            r.Fragment,
                                            {
                                                children: [
                                                    (0, l.jsx)(J.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-muted",
                                                        tag: "span",
                                                        children: e,
                                                    }),
                                                    t < C.length - 1 && (0, l.jsx)(tN.A, { width: 3, height: 3 }),
                                                ],
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    (0, l.jsx)(K.animated.div, {
                        className: tD.hX,
                        style: {
                            maskImage: (0, K.to)(
                                [j, _],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, l.jsx)(e3.vN, {
                            children: (0, l.jsx)(e9.Ch, {
                                ref: E,
                                className: tD.hw,
                                onScroll: v,
                                fade: !u,
                                children: (0, l.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-muted",
                                    className: tD.W1,
                                    children: n.description,
                                }),
                            }),
                        }),
                    }),
                    (0, l.jsx)(x.$, {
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
function tw(e) {
    let { heroId: t, quest: n, onQuestCtaClick: s, contentPosition: i, className: o } = e,
        c = r.useMemo(() => new Date(n.config.expiresAt), [n.config.expiresAt]),
        { days: u, hours: h, minutes: E, seconds: g } = (0, tp.A)(c, tb.A.Millis.MINUTE),
        f = r.useMemo(
            () =>
                (0, tT.uN)(
                    { days: u, hours: h, minutes: E, seconds: g },
                    { days: ei.t["Ux/De1"], hours: ei.t.Lzd5Ie, minutes: ei.t.odmpbP },
                ),
            [u, h, E, g],
        ),
        j = (0, m.bG)([tO.default], () => tO.default.getCurrentUser()),
        _ = r.useMemo(() => (0, tH.mq)(n.config, j), [n.config, j]),
        C = r.useMemo(
            () =>
                (function (e, t) {
                    switch ((0, tR.xv)(e).type) {
                        case tE.l.IN_GAME:
                            return ei.intl.string(ei.t["O/J2kr"]);
                        case tE.l.COLLECTIBLE:
                            return ei.intl.string(ei.t.Jg17Ut);
                        case tE.l.VIRTUAL_CURRENCY:
                            return ei.intl.string(ei.t.ElYQFS);
                        default:
                            return (0, tH.mq)(e, t);
                    }
                })(n.config, j),
            [n.config, j],
        ),
        { completedRatio: S, completedRatioDisplay: p } = (0, eO.O9)(n),
        N = r.useMemo(() => (0, tH.wo)(n.config, j), [n.config, j]),
        O = (0, ey.WS)(),
        T = (0, tI.wW)(),
        { isHovering: b, hoverProps: A } = tk(
            r.useCallback(
                (e) => {
                    O({
                        adContentId: t,
                        relatedQuestId: n.id,
                        adCreativeType: d.p.QUEST_HOME_HERO,
                        event: e ? eB.HAw.QUEST_HOVER : eB.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: Z.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ee.jO)(Z.uF.QUEST_HOME_HERO_SHELF),
                            content_position: i,
                        },
                        sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t, O, i, n.id],
            ),
        ),
        { hoverSpring: I } = (0, e7.z)({ hoverSpring: +!!b, config: K.config.gentle }),
        R = r.useCallback(() => {
            (s(n.id),
                (0, eI.r)({
                    type: eR.F.CLICK_INTERNAL,
                    adCreativeType: d.p.QUEST_HOME_HERO,
                    adCreativeId: t,
                    relatedQuestId: n.id,
                    questContentCTA: ee.Cy.VIEW_QUESTS,
                    surfaceId: Z.uF.QUEST_HOME_HERO_SHELF,
                    sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                    questContentPosition: i,
                    impressionId: T(),
                }));
        }, [s, t, n.id, i, T]);
    return (0, l.jsxs)(eb.D, {
        tag: "div",
        className: a()(tD.FW, tD.$R, o),
        onClick: R,
        "aria-label": ei.intl.string(ei.t["th2+0j"]),
        [ta]: !0,
        ...A,
        children: [
            (0, l.jsx)("div", { className: tD.hu }),
            (0, l.jsxs)(v.B, {
                direction: "horizontal",
                gap: 4,
                children: [
                    (0, l.jsx)(tf.E, { type: { text: C } }),
                    (0, l.jsx)(K.animated.div, {
                        style: { opacity: (0, tL.a)(I.to([0, 1], [1, 0])) },
                        children: (0, l.jsx)(tf.E, { type: { text: f }, icon: tv.ClockIcon }),
                    }),
                ],
            }),
            (0, l.jsx)(K.animated.div, {
                className: tD.Tr,
                style: { transform: I.to([0, 1], [1, 1.1]).to((e) => `scale(${e})`) },
                children: (0, l.jsx)(tM.A, {
                    percentComplete: S,
                    overlayText: b && null != N ? `${N}` : void 0,
                    size: 120,
                    children: (0, l.jsx)(ty.A, {
                        quest: n,
                        location: tU.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                        questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                        sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                        autoplay: b,
                        fullWidth: !0,
                    }),
                }),
            }),
            (0, l.jsx)(K.animated.div, {
                className: tD.tw,
                style: {
                    opacity: (0, tL.a)(I.to([0, 1], [1, 0])),
                    transform: I.to([0, 1], [1, 0.9]).to((e) => `scale(${e})`),
                    transformOrigin: "bottom left",
                },
                children: (0, l.jsxs)(v.B, {
                    gap: 4,
                    children: [
                        (0, l.jsx)(J.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: tD.Ht,
                            children: _,
                        }),
                        (0, l.jsxs)(v.B, {
                            align: "start",
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, l.jsxs)(v.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tD.tv,
                                    children: [
                                        (0, l.jsx)(tj.CircleCheckIcon, {
                                            size: "xs",
                                            color: e4.A.colors.ICON_MUTED.css,
                                            className: tD.K3,
                                        }),
                                        (0, l.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            className: tD.eA,
                                            children: n.config.messages.gamePublisher,
                                        }),
                                    ],
                                }),
                                (0, l.jsxs)(v.B, {
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: tD.qB,
                                    children: [
                                        (0, tQ.pv)(n.config) === tg.Z.VIDEO
                                            ? (0, l.jsx)(t_.CirclePlayIcon, {
                                                  size: "xs",
                                                  color: e4.A.colors.ICON_MUTED.css,
                                              })
                                            : (0, l.jsx)(tC.GameControllerIcon, {
                                                  size: "xs",
                                                  color: e4.A.colors.ICON_MUTED.css,
                                              }),
                                        (0, l.jsx)(J.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: p,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            }),
            (0, l.jsx)(K.animated.div, {
                className: tD.um,
                style: { transform: I.to([0, 1], [100, 0]).to((e) => `translateY(${e}%)`) },
                children: (0, l.jsx)(x.$, {
                    fullWidth: !0,
                    onClick: (e) => {
                        (e.stopPropagation(), R());
                    },
                    text: ei.intl.string(ei.t["th2+0j"]),
                }),
            }),
        ],
    });
}
var tB = n(211824),
    tW = n(164900),
    tV = n(161005);
let tG = [
    { key: "client-theme", icon: e2.PaintPaletteIcon, label: er.default.TTUKuI },
    { key: "display-name-style", icon: e8.LettersIcon, label: ei.t.NEzEws },
    { key: "app-icon", icon: e6.ClydeIcon, label: ei.t.RPh2ou },
];
function tz(e) {
    let { hero: t, contentPosition: n, impressionRef: s } = e,
        i = V(),
        { hoverProps: o } = tk(
            r.useCallback(
                (e) => {
                    (0, ew.Qg)({
                        adContentId: t.id,
                        adCreativeType: d.p.QUEST_HOME_HERO,
                        event: e ? eB.HAw.QUEST_HOVER : eB.HAw.QUEST_HOVER_OFF,
                        properties: {
                            content_id: Z.uF.QUEST_HOME_HERO_SHELF,
                            content_name: (0, ee.jO)(Z.uF.QUEST_HOME_HERO_SHELF),
                            content_position: n,
                        },
                        sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                    });
                },
                [t.id, n],
            ),
        ),
        c = r.useRef(null),
        [u, m] = r.useState({ top: !1, bottom: !1 }),
        h = r.useCallback(() => {
            let e = c.current;
            if (null == e) return;
            let t = e.getDistanceFromTop() > 4,
                n = e.getDistanceFromBottom() > 4;
            m((e) => (e.top === t && e.bottom === n ? e : { top: t, bottom: n }));
        }, []);
    r.useLayoutEffect(() => {
        h();
    }, [h]);
    let { topFade: E, bottomFade: g } = (0, e7.z)({
            topFade: +!!u.top,
            bottomFade: +!!u.bottom,
            config: { ...K.config.gentle, duration: 100 },
        }),
        f = r.useCallback(() => {
            ((0, eI.r)({
                type: eR.F.CLICK_INTERNAL,
                adCreativeType: d.p.QUEST_HOME_HERO,
                adCreativeId: t.id,
                questContentCTA: ee.Cy.OPEN_AD_PERK_MODAL,
                surfaceId: Z.uF.QUEST_HOME_HERO_SHELF,
                sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                questContentPosition: n,
                impressionId: s.current?.getId(),
            }),
                (0, el.A)({ sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF }));
        }, [t.id, n, s]);
    return (0, l.jsxs)("div", {
        className: a()(tW.Nr, tV.Tp, { [tV.D7]: !i }),
        [ta]: !0,
        ...o,
        children: [
            (0, l.jsxs)("div", {
                className: tW.$_,
                children: [
                    (0, l.jsx)("div", { className: tW.qx }),
                    (0, l.jsx)(e5.r, { alt: "", ariaHidden: !0, width: 244, className: tW.yr }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: tW.Qs,
                children: [
                    (0, l.jsx)(K.animated.div, {
                        className: tW.ns,
                        style: {
                            maskImage: (0, K.to)(
                                [E, g],
                                (e, t) =>
                                    `linear-gradient(to bottom, rgba(0,0,0,${1 - e}), #000 48px, #000 calc(100% - 48px), rgba(0,0,0,${1 - t}))`,
                            ),
                        },
                        children: (0, l.jsx)(e3.vN, {
                            children: (0, l.jsx)(e9.zC, {
                                ref: c,
                                className: tW.zH,
                                onScroll: h,
                                children: (0, l.jsxs)(v.B, {
                                    gap: 20,
                                    children: [
                                        (0, l.jsxs)(v.B, {
                                            gap: 12,
                                            children: [
                                                (0, l.jsx)(eP.D, {
                                                    variant: "heading-xl/semibold",
                                                    color: "text-strong",
                                                    children: ei.intl.string(er.default["fShp/D"]),
                                                }),
                                                (0, l.jsx)(J.E, {
                                                    variant: "body-sm/medium",
                                                    color: "text-default",
                                                    children: ei.intl.format(er.default.lCtBoO, {
                                                        nonPremiumEndDate: tB.Fg,
                                                        premiumEndDate: tB.zv,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, l.jsx)(v.B, {
                                            gap: 8,
                                            children: tG.map((e) => {
                                                let { key: t, icon: n, label: s } = e;
                                                return (0, l.jsxs)(
                                                    v.B,
                                                    {
                                                        direction: "horizontal",
                                                        align: "center",
                                                        gap: 8,
                                                        children: [
                                                            (0, l.jsx)(n, {
                                                                size: "refresh_sm",
                                                                color: e4.A.colors.ICON_DEFAULT.css,
                                                            }),
                                                            (0, l.jsx)(J.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-default",
                                                                children: ei.intl.string(s),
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
                    (0, l.jsx)("div", {
                        children: (0, l.jsx)(x.$, {
                            variant: "primary",
                            fullWidth: !0,
                            text: ei.intl.string(er.default["KX1/jp"]),
                            onClick: f,
                        }),
                    }),
                ],
            }),
        ],
    });
}
let tK = [0, 0.01];
var t$ = n(418842),
    tY = n(129230),
    tJ = n(403362),
    tX = n(856383);
let tZ = (0, eC.mj)({
    name: "2026-06-hero-shelf-ad-tile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var t0 = n(792620);
function t1(e, t, n) {
    if (null != n) {
        if (e) {
            let e = n.to({ range: [0, 0.25, 0.75, 1], output: [0, 1, 1, 0] });
            return {
                "--custom-quest-highlight-blur": (0, K.to)([e], (e) => `${25 * e}px`),
                "--custom-quest-highlight-alpha": (0, K.to)([e], (e) => `${e}`),
            };
        }
        if (t) return { opacity: (0, K.to)([n.to({ range: [0, 0.25, 0.75, 1], output: [1, 0.4, 0.4, 1] })], (e) => e) };
    }
}
var t4 = n(531525),
    t5 = n(726356);
function t2(e) {
    let { hero: t, shelfQuests: n, isBannerLoading: s, onQuestCtaClick: i } = e,
        o = (0, t$.C)(),
        { enabled: c } = tZ.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        u = (0, D.kV)(t),
        m = V(),
        h = c && !u,
        E = (function (e) {
            let [t, n] = r.useState(null),
                s = r.useContext(tl.X),
                l = es((e) => e.setIsIntroCardScrolledPast);
            return (
                r.useEffect(() => {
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
                        { root: s?.current?.getScrollerNode() ?? null, rootMargin: "-30px 0px 0px 0px", threshold: tK },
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
        g = r.useMemo(
            () =>
                h
                    ? (n
                          .map((e) => (0, t0.xc)(e) ?? (0, t0._3)(e)?.at(0) ?? null)
                          .filter(tJ.Vq)
                          .at(0) ?? null)
                    : null,
            [n, h],
        ),
        { isLoading: x, data: f, error: j } = (0, e1.I)(g),
        _ = (0, e0.A)(f),
        C = h && null != f && !_;
    r.useEffect(() => {
        h &&
            null != g &&
            null != j &&
            (tY.default.track(eB.HAw.AD_ASSET_LOADING_FAILURE, {
                source: tU.rE.QUEST_HOME_HERO_SHELF_DESKTOP,
                ad_creative_id: t.id,
                ad_creative_type: d.p.QUEST_HOME_HERO,
                application_ids: [g],
            }),
            tX.A.captureException(j, { tags: { source: tU.rE.QUEST_HOME_HERO_SHELF_DESKTOP } }));
    }, [h, j, t.id, g]);
    let S = r.useMemo(
            () => (C ? (null != t.shelfImage ? t.shelfImage : (f?.getCoverURL(512) ?? null)) : null),
            [C, t, f],
        ),
        p = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                [n, s] = r.useState(void 0);
            return (
                r.useEffect(() => {
                    let n = !1;
                    return (
                        (null != e
                            ? (async function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                                      n = eZ.get(`${e}-${t}`);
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
                                                      ? (n((0, eX.Sf)(l, t, 10)),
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
                                  return (eZ.set(`${e}-${t}`, s), s);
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
            r.useMemo(() => (null != S ? (0, eM.UX)(S, { format: "webp", width: 400, height: 600 }) : null), [S]),
            8,
        ),
        N = r.useMemo(() => (null == p ? null : (0, eK.Z)(p)), [p]),
        O = r.useMemo(() => {
            if (null != N)
                return {
                    "--custom-hero-shelf-scrim-gradient-start": N[0],
                    "--custom-hero-shelf-scrim-gradient-end": N[1],
                };
        }, [N]);
    return s || x
        ? (0, l.jsx)(t8, { numShelfCards: n.length + 1, hasWideLeadingTile: c || u })
        : (0, l.jsx)("div", {
              ref: E,
              children: (0, l.jsx)(th, {
                  className: a()(t5.vo, { [tV.vo]: u }),
                  overflowAmount: 25,
                  maskWidth: (0, tr.Qm)(o),
                  maskMarginMultiplier: 0.75,
                  children: (0, l.jsxs)(v.B, {
                      className: t5.I2,
                      direction: "horizontal",
                      fullWidth: !1,
                      gap: 20,
                      style: O,
                      children: [
                          u &&
                              (0, l.jsx)(eF.Z, {
                                  adContentId: t.id,
                                  adCreativeType: d.p.QUEST_HOME_HERO,
                                  questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, n) =>
                                      (0, l.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, l.jsx)(tz, { hero: t, contentPosition: 0, impressionRef: n }),
                                      }),
                              }),
                          !c &&
                              !u &&
                              (0, l.jsx)(eF.Z, {
                                  adContentId: t.id,
                                  adCreativeType: d.p.QUEST_HOME_HERO,
                                  questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, n) =>
                                      (0, l.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, l.jsx)(tP, { hero: t, contentPosition: 0, impressionRef: n }),
                                      }),
                              }),
                          C &&
                              (0, l.jsx)(eF.Z, {
                                  adContentId: t.id,
                                  adCreativeType: d.p.QUEST_HOME_HERO,
                                  questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, n) =>
                                      (0, l.jsx)("div", {
                                          ref: (t) => {
                                              e.current = t;
                                          },
                                          children: (0, l.jsx)(tq, {
                                              hero: t,
                                              game: f,
                                              shelfImage: S,
                                              contentPosition: 0,
                                              impressionRef: n,
                                          }),
                                      }),
                              }),
                          n.map((e, n) =>
                              (0, l.jsx)(
                                  eF.Z,
                                  {
                                      adContentId: t.id,
                                      adCreativeType: d.p.QUEST_HOME_HERO,
                                      relatedQuestId: e.id,
                                      questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                      questContentPosition: n + 1,
                                      sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                      children: (s) =>
                                          (0, l.jsx)("div", {
                                              ref: (e) => {
                                                  s.current = e;
                                              },
                                              children: (0, l.jsx)(tw, {
                                                  heroId: t.id,
                                                  quest: e,
                                                  onQuestCtaClick: i,
                                                  contentPosition: n + 1,
                                                  className: u ? a()(tV.Tp, { [tV.D7]: !m }) : void 0,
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
function t8(e) {
    let { numShelfCards: t, hasWideLeadingTile: n } = e,
        s = (0, t$.C)(),
        r = n ? Math.max(t, 3) : Math.max(t, 4);
    return (0, l.jsx)(th, {
        className: t5.vo,
        overflowAmount: 25,
        maskWidth: (0, tr.Qm)(s),
        maskMarginMultiplier: 0.75,
        children: (0, l.jsx)(v.B, {
            className: t5.I2,
            direction: "horizontal",
            fullWidth: !1,
            gap: 20,
            "aria-hidden": !0,
            children: Array.from({ length: r }).map((e, t) =>
                (0, l.jsx)("div", { className: a()(t4.m, t5.W_, { [t5.E8]: n && 0 === t }) }, t),
            ),
        }),
    });
}
var t6 = n(366010),
    t7 = n(736653),
    t3 = n(51551);
function t9(e) {
    let { endsAt: t } = e,
        n = r.useMemo(() => new Date(t), [t]),
        { days: s, hours: i } = (0, tp.A)(n, tb.A.Millis.MINUTE),
        a =
            s > 0
                ? ei.intl.formatToPlainString(ei.t["TuX+HW"], { days: s })
                : ei.intl.formatToPlainString(ei.t.jvorWm, { hours: Math.max(i, 1) });
    return (0, l.jsx)(tf.E, { type: { text: a }, icon: tv.ClockIcon, variant: "expressive" });
}
function ne(e) {
    let { hero: t, series: n, isBannerLoading: s, onQuestCtaClick: i } = e,
        o = (0, t$.C)(),
        c = (0, t7.Ay)(),
        u = c === eB.NJ8.DARK || c === eB.NJ8.ASH,
        m = (function (e) {
            switch (e) {
                case tE.l.REWARD_CODE:
                    return ei.intl.string(ei.t.UvvTv6);
                case tE.l.COLLECTIBLE:
                    return ei.intl.string(ei.t.nWBLJi);
                case tE.l.VIRTUAL_CURRENCY:
                    return ei.intl.string(ei.t["br9VB+"]);
                default:
                    return null;
            }
        })(n.rewardsConfig.rewards.at(0)?.type),
        h = n.rewardQuest.config,
        E = h.cosponsorMetadata?.name ?? h.messages.gamePublisher,
        g = r.useRef(null),
        x = r.useCallback(() => {
            (0, eL._Q)(
                { adContentId: t.id, adCreativeType: d.p.QUEST_HOME_HERO, cta: t.cta },
                {
                    content: Z.uF.QUEST_HOME_HERO_SHELF,
                    ctaContent: ee.Cy.OPEN_GAME_LINK,
                    impressionId: g.current?.current?.getId(),
                    sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                },
            );
        }, [t.id, t.cta]);
    return s
        ? (0, l.jsx)(t8, { numShelfCards: n.quests.length + 1, hasWideLeadingTile: !1 })
        : (0, l.jsxs)("div", {
              className: a()(t3.kL, { [t3.iY]: (0, t6.q)(c), [t3.gi]: u }),
              children: [
                  (0, l.jsxs)("div", {
                      className: t3.wx,
                      children: [
                          null != t.sponsorImage &&
                              (0, l.jsx)(eb.D, {
                                  className: t3.V8,
                                  "aria-label": t.cta.buttonLabel,
                                  onClick: x,
                                  children: (0, l.jsx)(eT._M, {
                                      id: "QuestHomeSeriesShelf_sponsorImage",
                                      children: (e) =>
                                          (0, l.jsx)("img", { ref: e, src: t.sponsorImage, alt: "", className: t3.os }),
                                  }),
                              }),
                          (0, l.jsxs)("div", {
                              className: t3.qd,
                              children: [
                                  (0, l.jsx)(J.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: E,
                                  }),
                                  null != m &&
                                      (0, l.jsx)(J.E, {
                                          variant: "display-xs",
                                          color: "text-strong",
                                          lineClamp: 1,
                                          className: t3.XD,
                                          children: m,
                                      }),
                              ],
                          }),
                          (0, l.jsx)("div", { className: t3.b4, children: (0, l.jsx)(t9, { endsAt: t.endsAt }) }),
                      ],
                  }),
                  (0, l.jsx)(th, {
                      overflowAmount: 25,
                      maskWidth: (0, tr.Qm)(o),
                      maskMarginMultiplier: 0.75,
                      children: (0, l.jsxs)(v.B, {
                          className: t5.I2,
                          direction: "horizontal",
                          fullWidth: !1,
                          gap: 20,
                          padding: { left: 16, right: 16 },
                          children: [
                              (0, l.jsx)(eF.Z, {
                                  adContentId: t.id,
                                  adCreativeType: d.p.QUEST_HOME_HERO,
                                  questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  questContentPosition: 0,
                                  sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                  children: (e, n) =>
                                      (0, l.jsx)("div", {
                                          className: t3.Nr,
                                          ref: (t) => {
                                              ((e.current = t), (g.current = n));
                                          },
                                          children: (0, l.jsx)(tP, { hero: t, contentPosition: 0, impressionRef: n }),
                                      }),
                              }),
                              n.quests.map((e, n) =>
                                  (0, l.jsx)(
                                      eF.Z,
                                      {
                                          adContentId: t.id,
                                          adCreativeType: d.p.QUEST_HOME_HERO,
                                          relatedQuestId: e.id,
                                          questContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                          questContentPosition: n + 1,
                                          sourceQuestContent: Z.uF.QUEST_HOME_HERO_SHELF,
                                          children: (s) =>
                                              (0, l.jsx)("div", {
                                                  className: t3.Nr,
                                                  ref: (e) => {
                                                      s.current = e;
                                                  },
                                                  children: (0, l.jsx)(tw, {
                                                      heroId: t.id,
                                                      quest: e,
                                                      onQuestCtaClick: i,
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
var nt = n(74498);
function nn(e) {
    let { showHexagonCampaignOverlay: t = !1 } = e;
    return (0, l.jsx)("div", {
        className: a()(nt.Np, { [nt.Zv]: t }),
        children: t && (0, l.jsx)("div", { className: nt.hl }),
    });
}
function ns(e) {
    let { heroImage: t, heroVideo: n } = e,
        s = r.useRef(null);
    (0, eD.A)(s);
    let i = r.useMemo(() => (null != n ? (0, eM.WV)(n) : null) ?? t, [n, t]);
    return (0, l.jsx)(eT._M, {
        id: "QuestHomeHeroBackground_heroVideoWithImageFallback",
        children: (e) =>
            (0, l.jsx)(eU.N, {
                showVideo: !0,
                imageRef: e,
                assetRef: s,
                imageAsset: {
                    alt: "",
                    className: nt.LY,
                    asset: { url: i, mimetype: (0, eM.vm)(i), isAnimated: !1 },
                    assetId: i,
                },
                videoAsset: {
                    alt: "",
                    className: nt.LY,
                    asset: { url: n, mimetype: (0, eM.vm)(n), isAnimated: !0 },
                    assetId: n,
                },
            }),
    });
}
function nl(e) {
    let { heroImage: t, heroVideo: n, showHexagonCampaignOverlay: s } = e;
    return null == n
        ? (0, l.jsxs)("div", {
              className: nt.Tv,
              children: [
                  (0, l.jsx)(nn, { showHexagonCampaignOverlay: s }),
                  (0, l.jsx)("div", {
                      className: nt.LO,
                      children: (0, l.jsx)(eT._M, {
                          id: "QuestHomeHeroBackground_heroImage",
                          children: (e) => (0, l.jsx)("img", { ref: e, className: nt.LY, src: t, alt: "" }),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: a()(nt.LO, nt.jx, nt.hw),
                      children: (0, l.jsx)("img", { className: nt.LY, src: t, alt: "" }),
                  }),
                  (0, l.jsx)("div", {
                      className: a()(nt.LO, nt.jx, nt.Co),
                      children: (0, l.jsx)("img", { className: nt.LY, src: t, alt: "" }),
                  }),
              ],
          })
        : (0, l.jsxs)("div", {
              className: nt.Tv,
              children: [
                  (0, l.jsx)(nn, { showHexagonCampaignOverlay: s }),
                  (0, l.jsx)("div", { className: nt.LO, children: (0, l.jsx)(ns, { heroImage: t, heroVideo: n }) }),
              ],
          });
}
function nr(e) {
    let { hero: t, hasFetchedQuests: n, hasNoAccessibleQuests: s } = e,
        l = (0, ey.WS)(),
        i = r.useRef(!1);
    return (
        r.useEffect(() => {
            let e = t.questIds;
            n &&
                null != e &&
                e.length > 0 &&
                s &&
                !i.current &&
                ((i.current = !0),
                l({
                    adContentId: t.id,
                    adCreativeType: d.p.QUEST_HOME_HERO,
                    event: eB.HAw.QUEST_HOME_HERO_MISSING_QUESTS,
                    properties: { missing_quest_ids: e },
                    sourceQuestContent: Z.uF.QUEST_HOME_HERO,
                }));
        }, [n, s, t.id, t.questIds, l]),
        null
    );
}
function ni(e) {
    let { hero: t, onQuestCtaClick: n, isBannerLoading: s } = e,
        i = (0, m.bG)([eH.A], () => eH.A.quests),
        o = (0, m.bG)([eH.A], () => eH.A.lastFetchedCurrentQuests > 0),
        { shelfQuests: c, isShelfEnabled: u } = (0, eO.t9)(t),
        h = (0, eO.L0)(t),
        { dismissQuestHomeHeroContent: E } = (0, ez.I)();
    r.useEffect(() => {
        E();
    }, [E]);
    let f = r.useMemo(() => t.questIds?.filter((e) => i.has(e)) ?? [], [i, t.questIds]),
        j = f[0],
        { enabled: _ } = eQ.Ay.useConfig({ location: tU.rE.QUEST_HOME_HERO });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(eF.Z, {
                adContentId: t.id,
                adCreativeType: d.p.QUEST_HOME_HERO,
                questContent: Z.uF.QUEST_HOME_HERO,
                sourceQuestContent: Z.uF.QUEST_HOME_HERO,
                children: (e, r) =>
                    (0, l.jsxs)("div", {
                        className: nt.vN,
                        children: [
                            (0, l.jsx)(nr, { hero: t, hasFetchedQuests: o, hasNoAccessibleQuests: 0 === f.length }),
                            (0, l.jsx)(eG, {
                                ref: (t) => {
                                    e.current = s ? null : t;
                                },
                                adContentId: t.id,
                                className: a()({ [nt.lX]: s, [nt.UI]: null != h }),
                                topContent: (0, l.jsxs)(v.B, {
                                    direction: "horizontal",
                                    justify: "space-between",
                                    align: "start",
                                    children: [
                                        null != t.sponsorImage &&
                                            (0, l.jsx)(eT._M, {
                                                id: "QuestHomeHeroBackground_sponsorImage",
                                                children: (e) =>
                                                    (0, l.jsx)("img", {
                                                        ref: e,
                                                        src: t.sponsorImage,
                                                        alt: "",
                                                        className: nt.wm,
                                                    }),
                                            }),
                                        (0, l.jsx)(J.E, {
                                            color: "text-strong",
                                            variant: "body-sm/normal",
                                            className: nt.yu,
                                            children: ei.intl.string(ei.t.OJjFi5),
                                        }),
                                    ],
                                }),
                                title: t.labelTitle,
                                subtitle: t.labelSubtitle,
                                overlay:
                                    _ &&
                                    (0, l.jsx)(eb.D, {
                                        tag: "div",
                                        className: nt.fj,
                                        "aria-label": t.cta.buttonLabel,
                                        onClick: () => {
                                            (0, eL._Q)(
                                                { adContentId: t.id, adCreativeType: d.p.QUEST_HOME_HERO, cta: t.cta },
                                                {
                                                    content: Z.uF.QUEST_HOME_HERO_BANNER,
                                                    ctaContent: ee.Cy.OPEN_GAME_LINK,
                                                    impressionId: r.current?.getId(),
                                                    sourceQuestContent: Z.uF.QUEST_HOME_HERO,
                                                },
                                            );
                                        },
                                    }),
                                buttons: (0, l.jsxs)(g.e, {
                                    children: [
                                        (0, l.jsx)(x.$, {
                                            onClick: () => {
                                                (0, eL._Q)(
                                                    {
                                                        adContentId: t.id,
                                                        adCreativeType: d.p.QUEST_HOME_HERO,
                                                        cta: t.cta,
                                                    },
                                                    {
                                                        content: Z.uF.QUEST_HOME_HERO,
                                                        ctaContent: ee.Cy.OPEN_GAME_LINK,
                                                        impressionId: r.current?.getId(),
                                                        sourceQuestContent: Z.uF.QUEST_HOME_HERO,
                                                    },
                                                );
                                            },
                                            size: "md",
                                            text: t.cta.buttonLabel,
                                            variant: "overlay-primary",
                                        }),
                                        !u &&
                                            null == h &&
                                            null != j &&
                                            (0, l.jsx)(x.$, {
                                                onClick: () => {
                                                    (n(j),
                                                        (0, eI.r)({
                                                            type: eR.F.CLICK_INTERNAL,
                                                            adCreativeType: d.p.QUEST_HOME_HERO,
                                                            adCreativeId: t.id,
                                                            questContentCTA: ee.Cy.VIEW_QUESTS,
                                                            surfaceId: Z.uF.QUEST_HOME_HERO,
                                                            sourceQuestContent: Z.uF.QUEST_HOME_HERO,
                                                        }));
                                                },
                                                size: "md",
                                                text: ei.intl.string(ei.t["th2+0j"]),
                                                variant: "color-mix",
                                            }),
                                    ],
                                }),
                                background: (0, l.jsx)(nl, {
                                    heroImage: t.heroImage,
                                    heroVideo: t.heroVideo,
                                    showHexagonCampaignOverlay: (0, q.Tn)(t),
                                }),
                            }),
                        ],
                    }),
            }),
            null != h
                ? (0, l.jsx)(ne, { hero: t, series: h, isBannerLoading: s, onQuestCtaClick: n })
                : u && (0, l.jsx)(t2, { hero: t, isBannerLoading: s, shelfQuests: c, onQuestCtaClick: n }),
        ],
    });
}
function na() {
    return (0, l.jsx)("div", { className: a()(eW.iE, eW.FG, eW.B3), children: (0, l.jsx)(eA.y, {}) });
}
var no = n(73153),
    nc = n(797553);
n(667532);
var nu = n(890497),
    nd = n(663417),
    nm = n(265872),
    nh = n(624479),
    nE = n(416052),
    ng = n(417098);
function nx(e) {
    let { error: t } = e,
        n = t.getAnyErrorMessage();
    return (0, l.jsx)(ng.$T, {
        color: ng.Hv.DANGER,
        children: (0, l.jsx)("div", { children: null != n ? n : ei.intl.string(ei.t.ZErSg5) }),
    });
}
var nf = n(602853),
    nv = n(817281),
    nj = n(688810),
    n_ = n(270746),
    nC = n(413599),
    nS = n(912875);
let np = function () {
    let { analyticsLocations: e } = (0, nj.Ay)(),
        t = (0, m.bG)([nC.A], () => nC.A.theme),
        n = r.useRef(null);
    r.useEffect(() => {
        null == n.current && (n.current = t);
    }, [t]);
    let s = (0, nf.r)(e4.A.colors.BACKGROUND_BASE_LOW, eB.NJ8.LIGHT),
        i = (0, nf.r)(e4.A.colors.BACKGROUND_BASE_LOW, eB.NJ8.DARK),
        a = (0, nf.r)(e4.A.colors.BACKGROUND_BASE_LOW, eB.NJ8.ONYX),
        o = r.useMemo(
            () => [
                { theme: eB.NJ8.LIGHT, label: ei.t.K2sFfo, color: s.hex() },
                { theme: eB.NJ8.DARK, label: ei.t.b8Cei3, color: i.hex() },
                { theme: eB.NJ8.ONYX, label: ei.t.Do4ZJx, color: a.hex() },
            ],
            [s, i, a],
        ),
        c = r.useCallback(
            (t) => {
                ((0, n_.X8)({ isPersisted: !0, analyticsLocations: e, themeName: `default ${t}` }),
                    (0, nv.u_)({ theme: t }));
            },
            [e],
        ),
        u = r.useCallback(() => {
            null != n.current && c(n.current);
        }, [c]);
    return (0, l.jsx)("div", {
        className: nS.N,
        children: (0, l.jsxs)("div", {
            className: nS.t7,
            children: [
                o.map((e) =>
                    (0, l.jsxs)(
                        eb.D,
                        {
                            tag: "div",
                            className: nS.Du,
                            onClick: () => c(e.theme),
                            "aria-label": ei.intl.string(e.label),
                            "aria-pressed": t === e.theme,
                            children: [
                                (0, l.jsx)("div", {
                                    className: `${nS.WT} ${t === e.theme ? nS.TA : ""}`,
                                    style: { backgroundColor: e.color },
                                }),
                                (0, l.jsx)("span", { className: nS.i, children: ei.intl.string(e.label) }),
                            ],
                        },
                        e.theme,
                    ),
                ),
                (0, l.jsx)(tt.K, {
                    onClick: u,
                    "aria-label": ei.intl.string(ei.t.yBZMsQ),
                    icon: nd.RefreshIcon,
                    variant: "secondary",
                }),
            ],
        }),
    });
};
var nN = n(219354);
let nO = function (e) {
    let { questId: t, setQuestId: n, quest: s, refreshQuest: i } = e,
        [a, o] = r.useState(!1),
        [c, u] = r.useState(!1),
        d = r.useRef(null),
        h = (0, eO.pT)(),
        E = (0, m.bG)([eH.A], () => (null != t ? eH.A.getFetchQuestPreviewError(t) : null), [t]),
        f = (0, m.bG)([eH.A], () => null != t && eH.A.isFetchingQuestPreview(t), [t]),
        v = r.useMemo(() => {
            let e = h.map((e) => ({
                id: e.id,
                label: `${e.config?.messages?.questName ?? e.id} (${e.id})`,
                value: e.id,
            }));
            return (null == t || e.some((e) => e.value === t) || e.unshift({ id: t, label: t, value: t }), e);
        }, [h, t]),
        j = r.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, nc.Yb)(t, 1);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        _ = r.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    await (0, nc.UZ)(t);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        C = r.useCallback(async () => {
            if (null != t) {
                o(!0);
                try {
                    let e = Math.random();
                    await (0, nc.Yb)(t, e);
                } finally {
                    o(!1);
                }
            }
        }, [t, o]),
        S = r.useCallback(
            (e) => {
                (0, ej.uJ)(e) || null == n || n(e);
            },
            [n],
        );
    return (0, l.jsxs)("div", {
        className: nN.Fr,
        children: [
            (0, l.jsx)("div", {
                children: (0, l.jsx)("div", {
                    className: nN.Br,
                    children: (0, l.jsxs)("div", {
                        className: nN.bo,
                        children: [
                            (0, l.jsx)(np, {}),
                            (0, l.jsxs)("div", {
                                className: nN.b8,
                                children: [
                                    (0, l.jsx)(
                                        nu.Z,
                                        {
                                            selectionMode: "single",
                                            label: "Quest ID",
                                            hideLabel: !0,
                                            options: v,
                                            value: t,
                                            onSelectionChange: S,
                                            placeholder: ei.intl.string(ei.t.Zw8jxn),
                                            clearable: !0,
                                            customMatchSorter: (e, t) => {
                                                if ((0, ej.uJ)(t?.trim())) return e;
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
                                    (0, l.jsx)(tt.K, {
                                        onClick: i,
                                        "aria-label": ei.intl.string(ei.t.wzzjk9),
                                        icon: nd.RefreshIcon,
                                        loading: f,
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            }),
            null != t &&
                null != s &&
                (0, l.jsx)("div", {
                    className: nN.in,
                    children: (0, l.jsxs)(g.e, {
                        className: nN.xv,
                        children: [
                            (0, l.jsx)(x.$, {
                                onClick: j,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ei.intl.string(ei.t.jQEfRT),
                            }),
                            (0, l.jsx)(x.$, {
                                onClick: _,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ei.intl.string(ei.t.taqkwK),
                            }),
                            (0, l.jsx)(x.$, {
                                onClick: C,
                                disabled: a,
                                loading: a,
                                variant: "secondary",
                                text: ei.intl.string(ei.t.cKSLr4),
                            }),
                            (0, l.jsx)(nm.Y, {
                                targetElementRef: d,
                                shouldShow: c,
                                onRequestClose: () => u(!1),
                                position: "bottom",
                                align: "center",
                                renderPopout: () =>
                                    (0, l.jsx)("div", {
                                        className: nN.PP,
                                        children: (0, l.jsx)("div", {
                                            className: nN.sH,
                                            children: (0, l.jsx)(nE.A, {
                                                value: tF.Sb.QUEST_PREVIEW_TOOL_2(t),
                                                text: ei.intl.string(ei.t.WqhZss),
                                                autoFocus: !0,
                                            }),
                                        }),
                                    }),
                                children: (e) =>
                                    (0, l.jsx)(tt.K, {
                                        ...e,
                                        buttonRef: d,
                                        onClick: () => u(!c),
                                        "aria-label": ei.intl.string(ei.t.rNGQfD),
                                        icon: nh.CopyIcon,
                                        variant: "secondary",
                                    }),
                            }),
                        ],
                    }),
                }),
            null != E ? (0, l.jsx)(nx, { error: E }) : null,
            f ? (0, l.jsx)(eA.y, {}) : null,
        ],
    });
};
var nT = n(95362),
    nb = n(761508),
    nA = n(425069);
function nI() {
    return (0, l.jsx)("div", { className: nA.y });
}
var nR = n(834615),
    nH = n(34665);
let nQ = function (e) {
    let { quest: t } = e;
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nH.B0,
            children: [
                (0, l.jsx)(eP.D, {
                    className: nH.R_,
                    variant: "heading-sm/semibold",
                    children: ei.intl.string(ei.t.L2mlUb),
                }),
                (0, l.jsx)(eF.R, {
                    questOrQuests: t,
                    questContent: Z.uF.ACTIVITY_PANEL,
                    sourceQuestContent: Z.uF.ACTIVITY_PANEL,
                    children: (e) =>
                        (0, l.jsx)("div", {
                            ref: (t) => {
                                e.current = t;
                            },
                            children: (0, l.jsx)(nR.default, { quest: t }),
                        }),
                }),
            ],
        }),
    });
};
var nM = n(66246),
    ny = n(717695),
    nL = n(466209),
    nU = n(83978);
let nF = function (e) {
    let { quest: t } = e;
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nL.wp,
            children: [
                (0, l.jsx)(eP.D, {
                    className: nL.Oo,
                    variant: "heading-sm/semibold",
                    children: ei.intl.string(ei.t.rjVPdM),
                }),
                (0, l.jsx)("div", {
                    className: nL.RE,
                    children: (0, l.jsx)("div", {
                        className: nL.Z,
                        children: (0, l.jsx)("div", {
                            className: nU.C3,
                            children: (0, l.jsx)(ny.A, {
                                children: (0, l.jsx)(eT.y5, {
                                    source: "preview",
                                    adCreativeId: t.id,
                                    adCreativeType: d.p.QUEST,
                                    children: (0, l.jsx)(nM.QuestBarQuestContent, { quest: t }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nD = n(10394);
function nk(e) {
    let { quest: t } = e;
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nH.B0,
            children: [
                (0, l.jsx)(eP.D, {
                    className: nH.R_,
                    variant: "heading-sm/semibold",
                    children: ei.intl.string(ei.t.gWinpQ),
                }),
                (0, l.jsx)("div", {
                    className: nH.YT,
                    children: (0, l.jsx)(nD.A, {
                        channelId: "preview-channel-id",
                        previewQuest: t,
                        isParticipatingOverride: !1,
                    }),
                }),
            ],
        }),
    });
}
var nP = n(632623),
    nq = n(622409);
let nw = function (e) {
    let { questId: t } = e;
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nH.B0,
            children: [
                (0, l.jsx)(eP.D, { variant: "heading-sm/semibold", children: ei.intl.string(ei.t.IcljUu) }),
                (0, l.jsx)("div", {
                    className: nq.wu,
                    children: (0, l.jsx)("span", { className: nq.cy, children: ei.intl.string(ei.t.q97mEu) }),
                }),
                (0, l.jsx)("div", {
                    className: nq.oU,
                    children: (0, l.jsx)("div", {
                        className: nq.zx,
                        children: (0, l.jsx)("div", {
                            className: nq.Lj,
                            children: (0, l.jsx)("div", {
                                className: nq.n0,
                                children: (0, l.jsx)(nP.A, { questId: t }),
                            }),
                        }),
                    }),
                }),
            ],
        }),
    });
};
var nB = n(793217),
    nW = n(484810);
function nV(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: nW.y, children: t });
}
var nG = n(612324),
    nz = n(365199),
    nK = n(270045),
    n$ = n(79545),
    nY = n(173936),
    nJ = n(914410),
    nX = n(426110),
    nZ = n(742070),
    n0 = n(409626),
    n1 = n(870273),
    n4 = n(646917),
    n5 = n(866665),
    n2 = n(743368),
    n8 = n(452411),
    n6 = n(321538),
    n7 = n(964051);
function n3(e) {
    let { quest: t, questContent: n, sourceQuestContent: s, isHovering: r, contentPosition: i, rowIndex: o } = e,
        c = (0, n$.Pd)(t),
        { ctaOnHover: u } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        d = (0, m.bG)([eH.A], () => c === n$.UA.UNENROLLED && null != eH.A.questEnrollmentBlockedUntil, [c]),
        h = !(0, t0.no)(t) || ![n$.UA.ENROLLED, n$.UA.UNENROLLED, n$.UA.INCOMPLETE].includes(c),
        E = c === n$.UA.EXPIRED || c === n$.UA.EXPIRED_CLAIMED || (c === n$.UA.CLAIMED && (0, t0.GL)(t)),
        f = (0, eO.do)({ quest: t, content: n, ctaContent: ee.Cy.OPEN_GAME_LINK, sourceQuestContent: s });
    return (0, l.jsxs)("div", {
        className: a()(n7.lO, { [n7.Fq]: r || !u }),
        onClick: (e) => e.stopPropagation(),
        children: [
            (0, l.jsx)("div", { className: n7.Cj }),
            (0, l.jsx)(ek.N, {
                theme: eB.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: a()(e, n7.tn),
                        children: (0, l.jsxs)(g.e, {
                            direction: "horizontal",
                            fullWidth: !0,
                            wrap: !1,
                            size: "md",
                            children: [
                                h &&
                                    (E
                                        ? (0, l.jsx)(x.$, {
                                              variant: "secondary",
                                              text: t.config.ctaConfig.buttonLabel,
                                              onClick: f,
                                          })
                                        : (0, l.jsx)(n5.m, {
                                              text: ei.intl.string(ei.t.LLLLPD),
                                              position: "top",
                                              align: "center",
                                              ariaHidden: !0,
                                              children: (0, l.jsx)(tt.K, {
                                                  variant: "secondary",
                                                  icon: n2.LinkExternalMediumIcon,
                                                  "aria-label": ei.intl.string(ei.t.LLLLPD),
                                                  onClick: f,
                                              }),
                                          })),
                                !E &&
                                    !d &&
                                    (0, l.jsx)(n8.A, {
                                        quest: t,
                                        surface: n$.V3.QUEST_HOME_TILE_V2_FOOTER,
                                        analyticsCtxQuestContent: n,
                                        analyticsCtxSourceQuestContent: s,
                                        analyticsCtxQuestContentPosition: i,
                                        analyticsCtxQuestContentRowIndex: o,
                                    }),
                                d &&
                                    (0, l.jsx)(x.$, {
                                        variant: "overlay-primary",
                                        text: ei.intl.string(ei.t.vY9GgG),
                                        onClick: () => (0, n6.m6)(t, n, s),
                                    }),
                            ],
                        }),
                    }),
            }),
        ],
    });
}
var n9 = n(443541),
    se = n(947641),
    st = n(194261),
    sn = n(106799),
    ss = n(476334);
function sl(e) {
    let { quest: t, questContent: n, sourceQuestContent: s, isHovering: i } = e,
        o = (0, m.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = (0, tH.mq)(t.config, o),
        u = (0, tH.ks)(t.config),
        d = (0, tH.wo)(t.config, o),
        { completedRatio: h } = (0, eO.O9)(t),
        E = (0, n$.Pd)(t),
        g = (0, eO.Hv)(),
        x = E === n$.UA.CLAIMED || E === n$.UA.EXPIRED_CLAIMED,
        f = x || E === n$.UA.COMPLETED || E === n$.UA.EXPIRED_CLAIMABLE,
        v = (0, F.ix)({ quest: t, questContent: n, sourceQuestContent: s }),
        j = r.useCallback(
            (e) => {
                if ((e.stopPropagation(), g && !x)) {
                    ((0, ew.Y5)({
                        questId: t.id,
                        questContent: n,
                        questContentCTA: ee.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: s,
                    }),
                        (0, n6.FS)());
                    return;
                }
                v();
            },
            [v, g, x, t.id, n, s],
        ),
        _ = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(ty.A, {
                    quest: t,
                    location: tU.rE.QUEST_HOME_DESKTOP,
                    questContent: n,
                    autoplay: i,
                    lazyLoad: !0,
                    className: ss.al,
                    fullWidth: !0,
                    sourceQuestContent: s,
                }),
                x &&
                    (0, l.jsx)("div", {
                        className: ss.EY,
                        children: (0, l.jsx)(se.CheckmarkLargeBoldIcon, {
                            className: ss.AM,
                            size: "sm",
                            color: "currentColor",
                        }),
                    }),
                E === n$.UA.EXPIRED &&
                    (0, l.jsx)("div", {
                        className: ss.EY,
                        children: (0, l.jsx)(st.LockIcon, { size: "sm", className: ss.Sz, color: "currentColor" }),
                    }),
            ],
        }),
        C = (0, l.jsx)("div", { className: E === n$.UA.UNENROLLED ? ss.fm : ss.n5, children: _ }),
        S = (0, l.jsx)(tM.A, { size: 66, percentComplete: h, useAltStyle: !0, children: C }),
        p = f
            ? (0, l.jsx)(eb.D, {
                  className: ss.q9,
                  onClick: j,
                  "aria-label": x
                      ? (0, tH.r7)(t.config)
                          ? ei.intl.string(ei.t.bAGFz3)
                          : ei.intl.string(ei.t.vTgCWx)
                      : ei.intl.string(ei.t.cfY4PE),
                  children: S,
              })
            : S;
    return (0, l.jsxs)("div", {
        className: a()(ss.CZ, { [ss.Pv]: i }),
        children: [
            (0, l.jsx)(ek.N, {
                theme: eB.NJ8.DARK,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: a()(e, ss.tE, { [ss.cB]: i }),
                        children: E === n$.UA.UNENROLLED ? C : p,
                    }),
            }),
            (0, l.jsxs)("div", {
                className: a()(ss.FS, { [ss.IR]: i }),
                children: [
                    (0, l.jsx)(J.E, {
                        variant: "body-sm/medium",
                        className: ss.$K,
                        children: t.config.cosponsorMetadata?.name ?? t.config.messages.gamePublisher,
                    }),
                    (0, l.jsxs)("div", {
                        className: a()(ss.oV, { [ss.FJ]: i }),
                        children: [
                            u && (0, l.jsx)(sn.A, { className: ss.Kq, customSize: 14 }),
                            (0, l.jsx)(
                                J.E,
                                {
                                    variant: "body-md/medium",
                                    className: ss.zN,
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
var sr = n(604970);
function si(e) {
    let { quest: t, questContent: n, isHovering: s, sourceQuestContent: i, contentPosition: o, rowIndex: c } = e,
        u = r.useRef(null),
        d = (0, n1.A9)(t, i, tU.rE.QUEST_HOME_DESKTOP, n0.GameProfileSources.QuestHome, u),
        m = (0, n4.z)(),
        h = (0, eO.SD)(t, m);
    return (0, l.jsxs)("div", {
        ref: u,
        className: sr.qr,
        children: [
            (0, l.jsx)(sl, { quest: t, questContent: n, sourceQuestContent: i, isHovering: s }),
            (0, l.jsxs)("div", {
                className: sr.yM,
                children: [
                    (0, l.jsxs)("div", {
                        className: sr.Wi,
                        children: [
                            (0, l.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: a()(sr.Wj, sr.h_, { [sr.C4]: s }),
                                children: d,
                            }),
                            (0, l.jsx)(J.E, {
                                "aria-hidden": !0,
                                variant: "body-sm/normal",
                                lineClamp: 1,
                                className: a()(sr.Wj, sr.XV, { [sr.Hz]: s }),
                                children: d,
                            }),
                        ],
                    }),
                    (0, l.jsxs)("div", {
                        className: sr.Gv,
                        children: [
                            (0, l.jsx)(J.E, {
                                variant: "body-sm/normal",
                                className: sr.I4,
                                children: ei.intl.string(ei.t.o6FLcF),
                            }),
                            h &&
                                (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        (0, l.jsx)(J.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: "\u2022",
                                        }),
                                        (0, l.jsx)(n9.f, { questId: t.id, orbMultiplierEligibility: m }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, l.jsx)(n3, {
                quest: t,
                questContent: n,
                sourceQuestContent: i,
                isHovering: s,
                contentPosition: o,
                rowIndex: c,
            }),
        ],
    });
}
var sa = n(434295);
let so = { [eM.i2.TIER_2]: sa.qt, [eM.i2.TIER_3]: sa.jR, [eM.i2.TIER_4]: sa.cd };
function sc(e) {
    let {
            quest: t,
            questContent: n,
            sourceQuestContent: s,
            isHovering: r,
            isShareable: i,
            onCopyShareLink: o,
            onMenuOpen: c,
            onMenuClose: u,
            contentPosition: d,
            rowIndex: h,
        } = e,
        { completedRatio: E, completedRatioDisplay: g } = (0, eO.O9)(t, !0),
        x = (0, eM.tW)(t, eM.fY.LOGO_TYPE, eB.NJ8.DARK).url,
        f = (0, m.bG)([nC.A], () => nC.A.theme) === eB.NJ8.LIGHT,
        v = (0, nX.Qn)(t.config),
        j = null != v ? so[v] : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            f
                ? (0, l.jsx)(ek.N, {
                      theme: eB.NJ8.DARK,
                      disableAdaptiveTheme: !0,
                      children: (e) => (0, l.jsx)("div", { className: a()(e, sa.f5, j), "aria-hidden": !0 }),
                  })
                : (0, l.jsx)("div", { className: a()(sa.f5, j), "aria-hidden": !0 }),
            (0, l.jsx)("div", { className: a()(sa.ZF, j, { [sa.SP]: r }), "aria-hidden": !0 }),
            (0, l.jsx)("div", { className: sa.ZH, children: (0, l.jsx)(nZ.Q, { quest: t, isHovering: r }) }),
            (0, l.jsxs)("div", {
                className: a()(sa.o1, { [sa.SP]: r }),
                children: [
                    i &&
                        (0, l.jsx)(eb.D, {
                            tag: "div",
                            className: sa.hP,
                            onClick: o,
                            "aria-label": ei.intl.string(ei.t.WqhZss),
                            children: (0, l.jsx)(nY.LinkIcon, { size: "sm", color: "currentColor" }),
                        }),
                    (0, l.jsx)(nK.C, {
                        questContent: n,
                        quest: t,
                        hideLearnMore: !0,
                        shouldShowDisclosure: !0,
                        showShareLink: !0,
                        sourceQuestContent: s,
                        onOpen: c,
                        onClose: u,
                        children: (e) =>
                            (0, l.jsx)(eb.D, {
                                ...e,
                                tag: "div",
                                className: sa.hP,
                                "aria-label": ei.intl.string(ei.t.DEoVWZ),
                                children: (0, l.jsx)(nz.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
                            }),
                    }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: a()(sa.KJ, { [sa.R]: r }),
                children: [
                    (0, l.jsx)("div", {
                        className: sa.Ez,
                        children: (0, l.jsx)("img", { className: sa.dK, src: x, alt: t.config.messages.gameTitle }),
                    }),
                    (0, l.jsxs)("div", {
                        className: sa.Cd,
                        children: [
                            (0, l.jsx)(J.E, {
                                variant: "body-sm/semibold",
                                color: "text-overlay-light",
                                className: sa.ZV,
                                children: g,
                            }),
                            (0, l.jsx)("div", {
                                className: sa.oU,
                                children: (0, l.jsx)(nJ.Ay, {
                                    variant: nJ.qP.UNSET,
                                    override: { default: { gradientStart: "#189E4E", gradientEnd: "#44FC7E" } },
                                    weight: nJ.fh.LIGHT,
                                    progress: Math.round(100 * E),
                                    glowing: !0,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: a()(sa.SJ, { [sa.SP]: r }),
                children: (0, l.jsx)(si, {
                    quest: t,
                    questContent: n,
                    isHovering: r,
                    sourceQuestContent: s,
                    contentPosition: d,
                    rowIndex: h,
                }),
            }),
        ],
    });
}
var su = n(720875),
    sd = n(614972),
    sm = n(688755),
    sh = n(831368),
    sE = n(704289);
function sg(e) {
    let {
            sectionIdentifier: t,
            quest: n,
            questContent: s,
            isInFeaturedSection: i,
            isActive: o,
            className: c,
            contentPosition: u,
            rowIndex: d,
            eagerLoadAssets: h,
            impressionRef: E,
            onMenuOpenChange: g,
            sourceQuestContent: x,
        } = e,
        f = r.useMemo(() => (0, eM.tW)(n, eM.fY.QUEST_BAR_HERO_IMAGE), [n]),
        v = r.useMemo(() => (0, eM.tW)(n, eM.fY.QUEST_BAR_HERO_VIDEO), [n]),
        {
            isActive: j,
            shouldRender: _,
            hoverHandlers: C,
            handleMenuOpen: S,
            handleMenuClose: p,
        } = (function () {
            let { fadeDurationMs: e = 400, onMenuOpenChange: t } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                [n, s] = r.useState(!1),
                [l, i] = r.useState(!1),
                a = r.useRef(!1),
                o = r.useRef(!1),
                c = r.useRef(!1),
                u = r.useRef(t);
            r.useEffect(() => {
                u.current = t;
            }, [t]);
            let d = r.useRef(null),
                m = r.useRef(null);
            function h() {
                null != d.current && (cancelAnimationFrame(d.current), (d.current = null));
            }
            function E() {
                null != m.current && (clearTimeout(m.current), (m.current = null));
            }
            let g = r.useCallback(() => {
                    (E(),
                        i(!0),
                        h(),
                        (d.current = requestAnimationFrame(() => {
                            d.current = requestAnimationFrame(() => {
                                ((d.current = null), s(!0));
                            });
                        })));
                }, []),
                x = r.useCallback(() => {
                    (h(),
                        s(!1),
                        E(),
                        (m.current = setTimeout(() => {
                            ((m.current = null), i(!1));
                        }, e)));
                }, [e]),
                f = r.useCallback(() => {
                    a.current || o.current || c.current || x();
                }, [x]),
                v = r.useCallback(() => {
                    c.current || ((c.current = !0), u.current?.(!0));
                }, []),
                j = r.useCallback(() => {
                    (c.current && ((c.current = !1), u.current?.(!1)), f());
                }, [f]),
                _ = r.useMemo(
                    () => ({
                        onMouseEnter: () => {
                            ((a.current = !0), g());
                        },
                        onMouseLeave: () => {
                            ((a.current = !1), f());
                        },
                        onFocus: () => {
                            ((o.current = !0), g());
                        },
                        onBlur: () => {
                            ((o.current = !1), f());
                        },
                    }),
                    [g, f],
                );
            return (
                r.useEffect(
                    () => () => {
                        (h(), E(), c.current && ((c.current = !1), u.current?.(!1)));
                    },
                    [],
                ),
                { isActive: n, shouldRender: l, deactivate: x, hoverHandlers: _, handleMenuOpen: v, handleMenuClose: j }
            );
        })({ onMenuOpenChange: g }),
        N = j || !0 === o,
        O = !0 === i,
        T = (0, sd.c)({ onMenuOpen: S, onMenuClose: p }),
        b = (0, n$.Pd)(n),
        A = b === n$.UA.EXPIRED || b === n$.UA.EXPIRED_CLAIMED,
        I = (0, tQ.E0)(n.config),
        R = (0, m.bG)([nC.A], () => nC.A.theme),
        H = R === eB.NJ8.ASH || R === eB.NJ8.DARK,
        Q = R === eB.NJ8.LIGHT,
        M = r.useContext(tl.X),
        { visibilityElementRef: y, almostVisibleInViewport: L } = (0, sh.I)(
            M?.current?.getScrollerNode() ?? null,
            h ?? !1,
        ),
        {
            handleHoverStart: U,
            handleHoverEnd: D,
            isEventWithinParent: k,
        } = (0, sm.B)({ quest: n, questContent: s, contentPosition: u, rowIndex: d, sourceQuestContent: x }),
        P = (0, F.Lk)({
            isShareable: I,
            questId: n.id,
            trackingCtx: r.useMemo(
                () => ({ content: s, ctaContent: ee.Cy.CONTEXT_MENU_COPY_LINK, sourceQuestContent: x }),
                [s, x],
            ),
        }),
        q = (0, nG.A)(E, y),
        w = ei.intl.formatToPlainString(ei.t.EAYZAr, { questName: n.config.messages.questName }),
        B = a()(sE.kL, { [sE.Cn]: O, [sE.DM]: N }, c),
        W = (0, l.jsx)(su.A, {
            showPlaceholder: !L,
            width: 800,
            height: 450,
            className: sE.Tv,
            children: (0, l.jsx)(eU.N, {
                imageAsset:
                    null != f
                        ? { asset: f, assetId: "QuestTileV2", alt: ei.intl.string(ei.t.jnijWz), className: sE.Tv }
                        : void 0,
                videoAsset:
                    null != v
                        ? {
                              asset: v,
                              assetId: "QuestTileV2_heroAnimated",
                              className: a()(sE.Tv, sE.gJ, { [sE.C7]: N }),
                          }
                        : void 0,
                imageSize: { width: 800, height: 450 },
                showVideo: _ || !0 === o,
            }),
        }),
        V = O
            ? (0, l.jsxs)(l.Fragment, {
                  children: [
                      W,
                      (0, l.jsx)(sd.q.Provider, {
                          value: T,
                          children: (0, l.jsx)(sc, {
                              quest: n,
                              questContent: s,
                              sourceQuestContent: x,
                              isHovering: N,
                              isShareable: I,
                              onCopyShareLink: P,
                              onMenuOpen: S,
                              onMenuClose: p,
                              contentPosition: u,
                              rowIndex: d,
                          }),
                      }),
                  ],
              })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      W,
                      (0, l.jsx)("div", { className: a()(sE.sL, { [sE.Mq]: A }) }),
                      Q
                          ? (0, l.jsx)(ek.N, {
                                theme: eB.NJ8.ONYX,
                                disableAdaptiveTheme: !0,
                                children: (e) => (0, l.jsx)("div", { className: a()(e, sE.f5) }),
                            })
                          : (0, l.jsx)("div", { className: a()(sE.f5, { [sE.kg]: H }) }),
                      (0, l.jsxs)("div", {
                          className: sE.qy,
                          children: [
                              (0, l.jsxs)("div", {
                                  className: sE.wx,
                                  children: [
                                      (0, l.jsx)(nZ.Q, { quest: n, isHovering: N }),
                                      (0, l.jsx)("div", {
                                          className: a()(sE.$s, { [sE.rk]: N }),
                                          onClick: (e) => e.stopPropagation(),
                                          children: (0, l.jsx)(nK.C, {
                                              questContent: s,
                                              quest: n,
                                              hideLearnMore: !0,
                                              shouldShowDisclosure: !0,
                                              showShareLink: !0,
                                              sourceQuestContent: x,
                                              onOpen: S,
                                              onClose: p,
                                              children: (e) =>
                                                  (0, l.jsx)(eb.D, {
                                                      ...e,
                                                      tag: "div",
                                                      className: sE.E9,
                                                      "aria-label": ei.intl.string(ei.t.DEoVWZ),
                                                      children: (0, l.jsx)(nz.MoreHorizontalIcon, {
                                                          size: "sm",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                          }),
                                      }),
                                  ],
                              }),
                              (0, l.jsx)(sd.q.Provider, {
                                  value: T,
                                  children: (0, l.jsx)(si, {
                                      quest: n,
                                      questContent: s,
                                      isHovering: N,
                                      sourceQuestContent: x,
                                      contentPosition: u,
                                      rowIndex: d,
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
    return (0, l.jsx)("div", {
        id: (0, nB.sT)(n.id, t),
        className: sE.uW,
        "data-quest-tile": O ? "featured-v2" : "standard",
        [tr.YF]: N ? "" : void 0,
        onMouseEnter: () => {
            (C.onMouseEnter(), U());
        },
        onMouseLeave: () => {
            (C.onMouseLeave(), D());
        },
        onFocus: (e) => {
            k(e) || (C.onFocus(), U());
        },
        onBlur: (e) => {
            k(e) || (C.onBlur(), D());
        },
        children: (0, l.jsx)("article", {
            ref: q,
            "aria-label": w,
            style: { "--custom-featured-tile-width": "291px" },
            className: B,
            children: V,
        }),
    });
}
let sx = r.memo(function (e) {
    let t = (0, m.bG)([eH.A], () => (null != e.questId ? eH.A.getQuest(e.questId) : void 0), [e.questId]),
        n = r.useMemo(() => (null != e.quest ? e.quest : t), [t, e.quest]);
    return null == n
        ? null
        : (0, l.jsx)(eF.R, {
              questOrQuests: n,
              questContent: e.questContent,
              questContentPosition: e.contentPosition,
              questContentRowIndex: e.rowIndex,
              trackGuildAndChannelMetadata: e.questContent === Z.uF.QUESTS_EMBED,
              overrideVisibility: e.overrideVisibility,
              onImpression: e.onImpression,
              sourceQuestContent: e.sourceQuestContent,
              children: (t) => (0, l.jsx)(sg, { ...e, quest: n, impressionRef: t }),
          });
});
function sf(e) {
    let { quest: t, isFeatured: n } = e,
        { useNewTile: s } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP });
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nH.B0,
            children: [
                (0, l.jsx)(eP.D, {
                    className: nH.R_,
                    variant: "heading-sm/semibold",
                    children: n ? ei.intl.string(ei.t.AzkvWe) : ei.intl.string(ei.t["5wnpF3"]),
                }),
                s
                    ? (0, l.jsx)(nV, {
                          children: (0, l.jsx)(sx, {
                              className: nH.d,
                              quest: t,
                              questContent: Z.uF.QUEST_HOME_DESKTOP,
                              contentPosition: 0,
                              rowIndex: 0,
                              isInFeaturedSection: n,
                              sourceQuestContent: Z.uF.INTERNAL_PREVIEW_TOOL,
                          }),
                      })
                    : (0, l.jsx)(nB.Ay, {
                          className: nH.d,
                          quest: t,
                          questContent: Z.uF.QUEST_HOME_DESKTOP,
                          contentPosition: 0,
                          rowIndex: 0,
                          sourceQuestContent: Z.uF.INTERNAL_PREVIEW_TOOL,
                      }),
            ],
        }),
    });
}
var sv = n(97808),
    sj = n(778712),
    s_ = n(87664),
    sC = n(427262),
    sS = n(198525),
    sp = n(381351);
let sN = function (e) {
    let { quest: t } = e,
        [n, s] = r.useState(!1),
        i = r.useRef(null),
        o = (0, m.bG)([tO.default], () => tO.default.getCurrentUser()),
        c = sC.Ay.useName(o),
        u = (0, s_.A)(o?.id),
        d = r.useCallback(
            (e) =>
                (0, l.jsx)(sS.default, {
                    name: c,
                    quest: t,
                    memberListItemRef: i,
                    applicationStream: u,
                    ...e,
                    closePopout: () => {
                        s(!1);
                    },
                }),
            [t, u, c],
        );
    return (0, l.jsx)("div", {
        className: nH.x3,
        children: (0, l.jsxs)("div", {
            className: nH.B0,
            children: [
                (0, l.jsx)(eP.D, {
                    className: sp.R_,
                    variant: "heading-sm/semibold",
                    children: ei.intl.string(ei.t.jY7Zxg),
                }),
                (0, l.jsx)("div", { className: sp.$Q, children: ei.intl.string(ei.t.q3hbne) }),
                (0, l.jsx)("div", {
                    className: sp.k0,
                    children: (0, l.jsx)(nm.Y, {
                        targetElementRef: i,
                        renderPopout: d,
                        position: "bottom",
                        shouldShow: n,
                        onRequestClose: () => s(!1),
                        nudgeAlignIntoViewport: !1,
                        useRawTargetDimensions: !0,
                        animation: nm.Y.Animation.NONE,
                        spacing: -3,
                        fixed: !0,
                        scrollBehavior: "close",
                        children: () =>
                            (0, l.jsx)("div", {
                                ref: i,
                                className: a()(sp.Tn, { [sp.wH]: n }),
                                children: (0, l.jsx)(eb.D, {
                                    onClick: () => s(!n),
                                    tabIndex: 0,
                                    children: (0, l.jsxs)("div", {
                                        className: sp.lm,
                                        children: [
                                            (0, l.jsx)(sv.eu, {
                                                size: sj._3.SIZE_32,
                                                src: o?.getAvatarURL(void 0, 32),
                                                status: eB.clD.ONLINE,
                                                "aria-label": o?.username,
                                            }),
                                            (0, l.jsxs)("div", {
                                                className: sp.Fj,
                                                children: [
                                                    (0, l.jsx)(J.E, {
                                                        variant: "body-md/semibold",
                                                        color: "text-strong",
                                                        children: c,
                                                    }),
                                                    (0, l.jsx)(J.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        children: ei.intl.string(ei.t.b9w3bO),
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
function sO(e) {
    let { questId: t, selectedSections: n } = e,
        s = (0, m.bG)([eH.A], () => eH.A.getQuest(t)),
        r = (0, m.bG)([eH.A], () => eH.A.getFetchQuestPreviewError(t)),
        { useNewTile: i } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP });
    if (null != r || null == s) return null;
    function a(e) {
        return null == n || 0 === n.length || n.includes(e);
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            a("quest_bar") && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(nF, { quest: s }), (0, l.jsx)(nI, {})] }),
            a("home_card") && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(sf, { quest: s }), (0, l.jsx)(nI, {})] }),
            a("featured_tile") &&
                i &&
                (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(sf, { quest: s, isFeatured: !0 }), (0, l.jsx)(nI, {})],
                }),
            a("share_embed") &&
                (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(nw, { questId: s.id }), (0, l.jsx)(nI, {})] }),
            a("channel_call_header") &&
                (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(nk, { quest: s }), (0, l.jsx)(nI, {})] }),
            a("members_list") &&
                (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(sN, { quest: s }), (0, l.jsx)(nI, {})] }),
            a("activity_panel") &&
                (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(nQ, { quest: s }), (0, l.jsx)(nI, {})] }),
        ],
    });
}
var sT = n(875696);
function sb(e) {
    let { children: t, selectedSections: n = [], onSectionSelect: s, controls: i, className: o } = e,
        c = (function () {
            let { useNewTile: e } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP });
            return [
                { value: "quest_bar", label: ei.intl.string(ei.t.rjVPdM) },
                { value: "home_card", label: ei.intl.string(ei.t["5wnpF3"]) },
                ...(e ? [{ value: "featured_tile", label: ei.intl.string(ei.t.AzkvWe) }] : []),
                { value: "share_embed", label: ei.intl.string(ei.t["D/gSWS"]) },
                { value: "channel_call_header", label: ei.intl.string(ei.t.gWinpQ) },
                { value: "members_list", label: ei.intl.string(ei.t.wpYima) },
                { value: "activity_panel", label: ei.intl.string(ei.t.L2mlUb) },
            ];
        })(),
        u = 0 === n.length || n.length === c.length,
        d = r.useMemo(() => (u ? "all" : 1 === n.length ? n[0] : "all"), [n, u]);
    return (0, l.jsx)(nT.Ip, {
        className: a()(sT.kL, o),
        orientation: "auto",
        children: (0, l.jsxs)("div", {
            className: sT.qE,
            children: [
                (0, l.jsx)(eP.D, {
                    variant: "heading-xl/semibold",
                    color: "text-strong",
                    children: ei.intl.string(ei.t.BDUDau),
                }),
                (0, l.jsx)("div", { className: sT.pf, children: i }),
                (0, l.jsxs)(nb.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: d,
                    onItemSelect: function (e) {
                        s?.(e);
                    },
                    children: [
                        (0, l.jsx)(nb.V.Item, { id: "all", children: ei.intl.string(ei.t.Y9DnPa) }),
                        c.map((e) => (0, l.jsx)(nb.V.Item, { id: e.value, children: e.label }, e.value)),
                    ],
                }),
                (0, l.jsx)("div", { className: sT.tZ, children: (0, l.jsx)("div", { className: sT.Qs, children: t }) }),
            ],
        }),
    });
}
let sA = function (e) {
    let { questId: t, className: n } = e,
        { questId: s, setQuestId: i } = (function (e) {
            let t = (0, o.W6)(),
                { search: n } = (0, o.zy)(),
                s = r.useMemo(() => new URLSearchParams(n).get(eO.L1.QUEST_ID) ?? e, [n, e]),
                l = r.useCallback(
                    (e) => {
                        if (e === s) return;
                        let n = new URLSearchParams();
                        (n.set(eO.L1.TAB, eO.NC.PREVIEW_TOOL),
                            n.set(eO.L1.QUEST_ID, e),
                            t.push(`${eB.BVt.QUEST_HOME}?${n.toString()}`));
                    },
                    [t, s],
                );
            return { questId: s, setQuestId: l };
        })(t),
        a = (0, m.bG)([eH.A], () => (null != s ? eH.A.getQuest(s) : void 0), [s]),
        c = (0, m.bG)([eH.A], () => (null != s ? eH.A.getQuestLoadedViaPreview(s) : null), [s]);
    (r.useEffect(() => {
        null != s &&
            (0, nc.dQ)(s).then(() => {
                (0, nc.Gt)(s);
            });
    }, [s]),
        r.useEffect(() => {
            function e(e) {
                let { quest_id: t } = e;
                t === s && (0, nc.dQ)(s);
            }
            return (
                no.h.subscribe("QUEST_PREVIEW_UPDATE", e),
                () => {
                    no.h.unsubscribe("QUEST_PREVIEW_UPDATE", e);
                }
            );
        }, [s]));
    let [u, d] = r.useState([]);
    return (0, l.jsx)(sb, {
        className: n,
        controls: (0, l.jsx)(nO, {
            questId: s,
            setQuestId: i,
            quest: a,
            refreshQuest: function () {
                null != s && (0, nc.dQ)(s);
            },
        }),
        selectedSections: u,
        onSectionSelect: (e) => {
            "all" === e ? d([]) : d([e]);
        },
        children: c?.id != null ? (0, l.jsx)(sO, { questId: c?.id, selectedSections: u }) : null,
    });
};
var sI = n(203879),
    sR = n(167417),
    sH = n(783977),
    sQ = n(305866),
    sM = n(915089),
    sy = n(255604);
function sL(e) {
    let { children: t, id: n } = e;
    return (0, l.jsx)(J.E, { className: sy.g, color: "text-subtle", id: n, variant: "body-sm/semibold", children: t });
}
let sU = function (e) {
    let { children: t, renderPopout: n } = e,
        s = (0, sM.GV)(),
        i = r.useRef(null);
    return (0, l.jsx)(nm.Y, {
        align: "right",
        position: "bottom",
        renderPopout: (e) => (0, l.jsx)(sQ.l, { className: sy.S, "aria-labelledby": s, children: n(e, s) }),
        scrollBehavior: "close",
        targetElementRef: i,
        children: (e) => t(e, i),
    });
};
var sF = n(368884);
let sD = function (e) {
    let { onChange: t, selectedFilters: n } = e,
        s = (0, eO.Nb)(),
        i = r.useCallback(
            (e) => (s) => {
                let l = e.filter((e) => s.includes(e.filter));
                t([...n.filter((t) => !e.some((e) => e.filter === t.filter)), ...l]);
            },
            [n, t],
        );
    return (0, l.jsx)(sU, {
        renderPopout: (e, a) => {
            let { closePopout: o } = e;
            return (0, l.jsxs)("div", {
                children: [
                    s.map((e, t) => {
                        let s = e.options.map((e) => ({ label: (0, tR.up)(e.filter), value: e.filter })),
                            o = n.filter((t) => e.options.some((e) => e.filter === t.filter)).map((e) => e.filter),
                            c = 0 === t ? a : `${a}-${t}`;
                        return (0, l.jsxs)(
                            r.Fragment,
                            {
                                children: [
                                    t > 0 && (0, l.jsx)("hr", { className: sF.B }),
                                    (0, l.jsx)(sL, { id: c, children: e.heading }),
                                    (0, l.jsx)(sR.$, {
                                        "aria-labelledby": c,
                                        options: s,
                                        selectedValues: o,
                                        onChange: i(e.options),
                                    }),
                                ],
                            },
                            t,
                        );
                    }),
                    (0, l.jsx)("hr", { className: sF.B }),
                    (0, l.jsx)("div", {
                        className: sF.W,
                        children: (0, l.jsx)(x.$, {
                            fullWidth: !0,
                            onClick: () => {
                                (t([]), o());
                            },
                            size: "sm",
                            text: ei.intl.string(ei.t.VkKicb),
                            variant: "secondary",
                        }),
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, l.jsx)(x.$, {
                ...e,
                buttonRef: t,
                size: "sm",
                text: ei.intl.formatToPlainString(ei.t.CEfkXl, { numSelectedFilters: n.length }),
                icon: sH.FiltersHorizontalIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var sk = n(771871),
    sP = n(715482);
let sq = function (e) {
    let { onChange: t, optionClassName: n, selectedSortMethod: s } = e,
        i = r.useCallback(
            (e) => {
                t(e);
            },
            [t],
        ),
        a = (0, m.bG)([C.Ay], () => C.Ay.keyboardModeEnabled),
        o = (0, eO.XD)(),
        c = r.useMemo(() => o.map((e) => ({ name: e.label, value: e.value, radioBarClassName: n })), [o, n]);
    return (0, l.jsx)(sU, {
        renderPopout: (e, t) => {
            let { closePopout: n } = e;
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(sL, { id: t, children: ei.intl.string(ei.t.tZXJIS) }),
                    (0, l.jsx)(sk.z, {
                        "aria-labelledby": t,
                        options: c,
                        onChange: (e) => {
                            (i(e), a || n());
                        },
                        value: s,
                    }),
                ],
            });
        },
        children: (e, t) =>
            (0, l.jsx)(x.$, {
                ...e,
                "aria-label": ei.intl.formatToPlainString(ei.t.lPlIMo, { selected: (0, tR.Js)(s) }),
                buttonRef: t,
                size: "sm",
                text: (0, tR.Js)(s),
                icon: sP.ChevronLargeDownIcon,
                iconPosition: "end",
                variant: "secondary",
            }),
    });
};
var sw = n(710969),
    sB = n(858899);
function sW() {
    let e = r.useRef(null);
    return {
        showToast: r.useCallback((t) => {
            e.current !== t &&
                ((0, sB.P0)({ text: ei.intl.string(ei.t["5ABf1w"]), variant: "critical" }),
                tY.default.track(eB.HAw.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, { quest_id: t }),
                (e.current = t));
        }, []),
    };
}
function sV(e, t, n) {
    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        [l, i] = r.useState(null),
        a = r.useCallback(() => {
            var l;
            i(((l = e.current?.clientWidth), null == l ? 1 : Math.max(1, Math.min(s, Math.floor((l + n) / (t + n))))));
        }, [i, t, n, s, e]);
    return ((0, te.g)(e, a, [t, n], { fireOnMount: !0 }), l);
}
var sG = n(768497),
    sz = n(288613);
let sK = 4 * tb.A.Millis.SECOND;
function s$(e) {
    let { children: t, tileMinWidth: n, gridGap: s } = e,
        i = r.useRef(null),
        a = sV(i, n, s);
    return (0, l.jsx)("div", {
        className: sG.kL,
        ref: i,
        style: { "--custom-min-quest-tile-width": `${n}px`, "--custom-quest-grid-gap": `${s}px` },
        children: null !== a && t(a),
    });
}
function sY(e) {
    let {
            quests: t,
            excludedQuests: n,
            isFetching: s,
            hasFetched: i,
            hasFiltersApplied: c = !1,
            onClearFilters: u,
            ref: d,
        } = e,
        m = (0, o.zy)(),
        { showToast: h } = sW(),
        E = r.useRef(null),
        [g, x] = r.useState(null),
        [f, v] = r.useState(0),
        { useNewTile: j } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        [{ highlightAnimationProgress: _ }, C] = (0, e7.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: sK },
        })),
        S = r.useCallback(
            (e) => {
                if ((s && 0 === t.length) || !i) return !1;
                let l = (0, sw.vc)(e, t, n);
                return null == l ? (h(e), !1) : (x(l.id), v((e) => e + 1), !0);
            },
            [t, n, s, h, i],
        );
    return (r.useImperativeHandle(d, () => ({ scrollToQuest: S }), [S]),
    r.useLayoutEffect(() => {
        if (0 === m.hash.length) {
            E.current = null;
            return;
        }
        !s && i && m !== E.current && S(m.hash.slice(1)) && (E.current = m);
    }, [m, s, i, S]),
    r.useLayoutEffect(() => {
        if (null == g) return;
        let e = document.getElementById(`quest-tile-${g}`);
        null != e &&
            (e.scrollIntoView({ behavior: "smooth", block: "center" }),
            C({
                from: { highlightAnimationProgress: 0 },
                to: { highlightAnimationProgress: 1 },
                reset: !0,
                onRest: (e) => {
                    e.cancelled || x(null);
                },
            }));
    }, [g, f, C]),
    s && 0 === t.length)
        ? (0, l.jsx)(eA.y, { className: sG.u1 })
        : 0 === t.length
          ? (0, l.jsxs)("div", {
                className: sG.y7,
                children: [
                    (0, l.jsx)(eP.D, {
                        variant: "heading-xl/semibold",
                        children: ei.intl.string(c ? ei.t.PBfFnx : ei.t.NqFP6z),
                    }),
                    (0, l.jsx)(J.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        children: c ? ei.intl.format(ei.t.LdYS1H, { onClick: u }) : ei.intl.string(ei.t.LhD4yH),
                    }),
                ],
            })
          : (0, l.jsx)(s$, {
                tileMinWidth: 336,
                gridGap: 24,
                children: (e) =>
                    t.map((t, n) => {
                        let s = Math.floor(n / e),
                            r = g === t.id,
                            i = null != g && !r;
                        return (0, l.jsxs)(
                            K.animated.div,
                            {
                                className: a()({ [sz.XB]: r, [nW.y]: j }),
                                style: t1(r, i, _),
                                children: [
                                    r &&
                                        (0, l.jsx)("div", {
                                            className: sz.OA,
                                            "aria-hidden": !0,
                                            children: (0, l.jsx)("div", { className: sz.E4 }, f),
                                        }),
                                    j
                                        ? (0, l.jsx)(sx, {
                                              quest: t,
                                              questContent: Z.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: n,
                                              rowIndex: s,
                                              className: sG.d,
                                              sourceQuestContent: Z.uF.QUEST_HOME_DESKTOP,
                                          })
                                        : (0, l.jsx)(nB.Ay, {
                                              quest: t,
                                              questContent: Z.uF.QUEST_HOME_DESKTOP,
                                              contentPosition: n,
                                              rowIndex: s,
                                              className: sG.d,
                                              sourceQuestContent: Z.uF.QUEST_HOME_DESKTOP,
                                          }),
                                ],
                            },
                            t.id,
                        );
                    }),
            });
}
var sJ = n(458518),
    sX = n(349095);
let sZ = [],
    s0 = eO.L1.SORT,
    s1 = eO.L1.FILTER;
function s4(e) {
    let t,
        n,
        s,
        i,
        { GridComponent: a = sY, ref: c, ...u } = e,
        d = r.useRef(null),
        [m, h] =
            ((t = (0, sJ.o)()),
            (n = (0, o.W6)()),
            (s = r.useRef(null)),
            (i = r.useCallback(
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
            [t, i]),
        E = r.useMemo(() => {
            var e;
            return (
                (e = m.get(s0)),
                ((0, ej.uJ)(e) ? null : (Object.values(tU.kL).find((t) => t === e) ?? null)) ?? tU.kL.SUGGESTED
            );
        }, [m]),
        g = r.useMemo(
            () =>
                (function (e) {
                    if ((0, ej.uJ)(e)) return null;
                    let t = e
                        .split(",")
                        .map((e) => (0, tU.WQ)(e))
                        .filter(tJ.Vq);
                    return t.length > 0 ? t : null;
                })(m.get(s1)) ?? sZ,
            [m],
        ),
        x = r.useCallback(
            (e) => {
                h({ [s0]: e });
            },
            [h],
        ),
        f = r.useCallback(
            (e) => {
                h({
                    [s1]:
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
            isFetchingCurrentQuests: _,
            hasFetched: C,
        } = (0, eO.Qh)(
            eO.NC.ALL,
            r.useMemo(() => ({ sortMethod: E, filters: g, removeExpiredQuests: !0 }), [E, g]),
        ),
        S = r.useCallback(() => {
            f(sZ);
        }, [f]),
        p = r.useRef(null),
        N = r.useRef(null),
        O = (0, o.zy)(),
        T = (0, o.W6)();
    return (
        r.useEffect(() => {
            "" !== O.hash &&
                null != p.current &&
                null != N.current &&
                (E !== p.current || g !== N.current) &&
                T.replace({ ...O, hash: void 0 });
        }, [E, g, O, T]),
        r.useEffect(() => {
            p.current = E;
        }, [E]),
        r.useEffect(() => {
            N.current = g;
        }, [g]),
        (0, eO.$P)({ selectedSortMethod: E, selectedFilters: g, numQuestsVisible: v.length }),
        r.useImperativeHandle(
            c,
            () => ({
                scrollToQuest: (e) => {
                    (S(),
                        x(tU.kL.SUGGESTED),
                        requestAnimationFrame(() => {
                            d.current?.scrollToQuest(e);
                        }));
                },
            }),
            [S, x],
        ),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsxs)("div", {
                    className: sX.Mj,
                    children: [
                        (0, l.jsx)(eP.D, { variant: "heading-lg/medium", children: ei.intl.string(ei.t.giYD00) }),
                        (0, l.jsxs)("div", {
                            className: sX.Nf,
                            children: [
                                (0, l.jsx)(sq, { onChange: x, optionClassName: sX.Uq, selectedSortMethod: E }),
                                (0, l.jsx)(sD, { onChange: f, selectedFilters: g }),
                            ],
                        }),
                    ],
                }),
                (0, l.jsx)(a, {
                    ref: d,
                    quests: v,
                    excludedQuests: j,
                    isFetching: _,
                    hasFetched: C,
                    hasFiltersApplied: g.length > 0,
                    onClearFilters: S,
                }),
            ],
        })
    );
}
var s5 = n(575593),
    s2 = n(462887),
    s8 = n(765671),
    s6 = n(162232),
    s7 = n(734736),
    s3 = n(303136),
    s9 = n(842245);
let le = function (e) {
    let { assetUrl: t, className: n, isAnimated: s = !1, questName: r } = e,
        i = t + "?format=webp";
    return (0, l.jsx)("div", {
        className: a()(s9.k, n),
        children: s
            ? (0, l.jsx)(s3.A, {
                  preload: "auto",
                  className: s9.L,
                  fallbackImage: i,
                  children: (0, l.jsx)("source", { src: t, type: "video/webm" }),
              })
            : (0, l.jsx)("img", { className: s9.L, src: i, alt: r }),
    });
};
var lt = n(57718),
    ln = n(966354);
let ls = (0, r.memo)(function (e) {
    let { quest: t } = e,
        [n, s] = (0, r.useState)(!1),
        [i, o] = (0, r.useState)(24),
        [c, u] = (0, r.useState)(!1),
        d = (0, r.useRef)(null),
        h = (0, r.useRef)(null),
        E = (0, r.useRef)(null),
        g = (0, m.bG)([tO.default], () => tO.default.getCurrentUser()),
        { ref: x, height: f = 0 } = (0, s8.Ay)(),
        v = (0, t7.Ay)(),
        j = (0, eO.S5)(t.userStatus?.claimedAt, { month: "numeric", day: "numeric" }),
        _ = t.userStatus?.claimedTier ?? 0,
        C = t.config.rewards[_],
        S = C?.type === tE.l.FRACTIONAL_PREMIUM,
        p = C?.type === tE.l.COLLECTIBLE,
        N = C?.type === tE.l.VIRTUAL_CURRENCY,
        O = (0, nX.Pk)(t),
        T = C?.collectibleProduct?.items?.[0],
        b = T?.type === s5.R.AVATAR_DECORATION ? T : null,
        I = r.useMemo(
            () =>
                null == C
                    ? null
                    : !0 === N && t.userStatus?.orbQuantityClaimed != null
                      ? ei.intl.format(ei.t["nLXlh+"], { orbAmount: t.userStatus.orbQuantityClaimed })
                      : C.name,
            [C, N, t],
        );
    (0, s8.i4)(d, (e) => {
        let { height: t } = e;
        if (!p || null == t || null == h.current || null == d.current || null == E.current) return;
        let n = d.current.getBoundingClientRect(),
            s = h.current.getBoundingClientRect(),
            l = E.current.getBoundingClientRect();
        o((s.top - n.top - l.height) / 2);
    });
    let R = (0, s2.M)(v),
        H = r.useMemo(() => null != t.config.cosponsorMetadata, [t]),
        Q = r.useMemo(() => (0, eM.tW)(t, eM.fY.REWARD, void 0, void 0, O), [t, O]),
        M = n ? f + 8 : 0,
        { content_position: y, row_index: L, ...U } = (0, ee.fF)(Z.uF.TROPHY_CASE_CARD);
    function F() {
        (s(!0), tY.default.track(eB.HAw.QUEST_HOVER, { quest_id: t.id, ...U }));
    }
    function D() {
        s(!1);
    }
    function k(e) {
        (u(!0), tY.default.track(eB.HAw.QUEST_ASSET_LOADING_FAILURE, { source: e, asset_id: e, quest_id: t.id }));
    }
    return null == C || c
        ? null
        : (0, l.jsx)(e3.vN, {
              children: (0, l.jsxs)("div", {
                  ref: d,
                  tabIndex: 0,
                  onFocus: F,
                  onBlur: D,
                  onMouseEnter: F,
                  onMouseLeave: D,
                  className: a()(ln.kL, { [ln.yo]: n }),
                  children: [
                      null != g &&
                          p &&
                          null != b &&
                          (0, l.jsx)("div", {
                              ref: E,
                              className: ln.FX,
                              style: { top: i },
                              children: (0, l.jsx)(s6.A, {
                                  avatarDecorationOverride: b,
                                  user: g,
                                  guildId: null,
                                  animateOnHover: !n,
                              }),
                          }),
                      S
                          ? (0, l.jsx)(s7.A, { className: ln.Sl })
                          : N
                            ? (0, l.jsx)(le, {
                                  className: ln.Sl,
                                  isAnimated: n,
                                  questName: t.config.messages.questName,
                                  assetUrl: Q.url,
                              })
                            : Q.isAnimated
                              ? (0, l.jsx)(A.A, {
                                    className: ln.JU,
                                    autoPlay: !1,
                                    children: (0, l.jsx)("source", {
                                        src: Q.url,
                                        type: Q.mimetype ?? void 0,
                                        onError: () => k(Q.url),
                                    }),
                                })
                              : (0, l.jsx)("img", {
                                    className: ln.Sl,
                                    src: Q.url,
                                    alt: t.config.messages.questName,
                                    onError: () => k(Q.url),
                                }),
                      (0, l.jsx)("div", { className: a()(ln.Lw, { [ln.en]: R, [ln.So]: !R }) }),
                      (0, l.jsx)("div", {
                          ref: h,
                          className: ln.r$,
                          style: { transform: `translateY(-${M}px)` },
                          children: (0, l.jsx)(lt.Ay, {
                              logotypeClassName: a()(ln.wm, { [ln.A0]: H }),
                              quest: t,
                              withGameTile: !1,
                          }),
                      }),
                      (0, l.jsxs)("div", {
                          ref: x,
                          className: ln.zH,
                          children: [
                              (0, l.jsx)(eP.D, {
                                  className: ln.DD,
                                  variant: "heading-sm/semibold",
                                  color: "text-overlay-light",
                                  children: ei.intl.format(ei.t.EAYZAr, { questName: t.config.messages.questName }),
                              }),
                              (0, l.jsx)(J.E, {
                                  variant: "body-sm/medium",
                                  color: R ? "text-muted" : "text-overlay-light",
                                  style: { opacity: R ? 1 : 0.75 },
                                  children: ei.intl.format(ei.t["kXVcV+"], { reward: I, claimedDate: j }),
                              }),
                          ],
                      }),
                  ],
              }),
          });
});
var ll = n(396478);
function lr(e) {
    let { onClick: t } = e,
        s = (0, t7.Ay)();
    return (0, l.jsxs)(ll.pp, {
        theme: s,
        children: [
            (0, l.jsx)(ll.G8, { lightSrc: n(826223), darkSrc: n(317017), width: 415, height: 200 }),
            (0, l.jsx)(ll.SG, { note: ei.intl.format(ei.t.Pv8u2u, { onClick: t }) }),
        ],
    });
}
var li = n(178093);
function la(e) {
    let { onSelectTab: t, className: n } = e,
        { claimedQuests: s, isFetchingClaimedQuests: r } = (0, eO.Iq)();
    return r && 0 === s.length
        ? (0, l.jsx)(eA.y, { className: li.u })
        : 0 === s.length
          ? (0, l.jsx)(lr, { onClick: () => t(eO.NC.ALL) })
          : (0, l.jsx)("div", {
                className: a()(li.U, n),
                children: [...s]
                    .sort((e, t) => (t.userStatus?.claimedAt ?? "").localeCompare(e.userStatus?.claimedAt ?? ""))
                    .map((e) => (0, l.jsx)(ls, { quest: e }, e.id)),
            });
}
var lo = n(192308);
let lc = r.createContext({
    targetQuestId: null,
    targetSectionIdentifier: null,
    highlightCount: null,
    highlightAnimationProgress: null,
});
function lu(e) {
    let { children: t, sectionIdentifier: n, questId: s, duplicate: i } = e,
        {
            targetQuestId: o,
            targetSectionIdentifier: c,
            highlightCount: u,
            highlightAnimationProgress: d,
        } = r.useContext(lc),
        m = o === s && c === n && !i,
        h = i || (null != o && (o !== s || c !== n)),
        { useNewTile: E } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        g = r.useMemo(() => t1(m, h, d), [m, h, d]);
    return (0, l.jsxs)(K.animated.div, {
        [ta]: "",
        className: a()({ [sz.XB]: m, [sz.FR]: E, [nW.y]: E }),
        style: g,
        children: [
            m &&
                (0, l.jsx)("div", {
                    className: sz.OA,
                    "aria-hidden": !0,
                    children: (0, l.jsx)("div", { className: sz.E4 }, u),
                }),
            t,
        ],
    });
}
var ld = n(333007),
    lm = n(765548),
    lh = n(897833);
function lE(e) {
    let { containerWidth: t, questIds: n, sectionIdentifier: s, ref: i } = e,
        a = (0, t$.C)(),
        { variant: o } = eQ.Mk.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        c = o === eQ.d.LARGE_MASK_MARGIN,
        u = n.length >= 2,
        d = r.useRef(null),
        m = r.useRef(null),
        h = r.useRef(null),
        E = (0, lo.Rv)(),
        { targetQuestId: g, targetSectionIdentifier: x } = r.useContext(lc),
        f = null != g && x === s,
        [v, j] = r.useState(!1),
        [_, C] = r.useState(!1),
        S = r.useCallback((e) => {
            C(e);
        }, []),
        {
            rotation: p,
            activeSlotIndex: N,
            scrollStart: O,
            isRepositionScroll: T,
            hasFocusWithin: b,
        } = (function (e) {
            let { numQuests: t, ready: n, rootRef: s, scrollerRef: l } = e,
                [i, a] = r.useState(-2),
                [o, c] = r.useState(0),
                [u, d] = r.useState(!1),
                m = r.useRef(!1),
                h = r.useRef(0),
                E = r.useRef(null),
                g = (0, lm.A)(() => {
                    let e = l.current?.getScrollerNode(),
                        t = s.current;
                    if (null == e || null == t) return null;
                    let n = Array.from(e.querySelectorAll(to));
                    if (n.length < 4) return null;
                    let r = n[1].offsetLeft - n[0].offsetLeft;
                    return r <= 0 ? null : { node: e, stride: r, rest: (0, tr.Rg)(e, n[2], t) };
                }),
                x = (0, lm.A)(() => {
                    let e = E.current;
                    E.current = null;
                    let t = l.current?.getScrollerNode()?.scrollLeft;
                    return null != e && null != t && 1 > Math.abs(t - e);
                }),
                f = (0, lm.A)(() => {
                    ((m.current = !1), 0 !== h.current && window.clearTimeout(h.current), (h.current = 0));
                }),
                v = (0, lm.A)(() => {
                    if (m.current) return;
                    let e = g();
                    if (null == e) return;
                    let t = e.node.scrollLeft - e.rest;
                    if (!(1 > Math.abs(t))) {
                        var n, s, l;
                        ((n = e.node),
                            (s = Math.round(t / e.stride)),
                            (l = e.rest),
                            (0, ld.flushSync)(() => {
                                (0 !== s && a((e) => e + s), 0 !== o && c(0));
                            }),
                            (E.current = l),
                            n.scrollTo({ left: l, behavior: "instant" }));
                    }
                }),
                j = (0, lm.A)(() => {
                    m.current && (f(), v());
                }),
                _ = (0, lm.A)(
                    (e) =>
                        !!n &&
                        !m.current &&
                        ((0, ld.flushSync)(() => {
                            c(e);
                        }),
                        (m.current = !0),
                        (h.current = window.setTimeout(j, 1500)),
                        !0),
                );
            return (
                r.useLayoutEffect(() => {
                    if (!n) return;
                    let e = g();
                    null != e && ((E.current = e.rest), e.node.scrollTo({ left: e.rest, behavior: "instant" }));
                }, [g, t, n]),
                r.useEffect(() => {
                    let e = l.current?.getScrollerNode();
                    if (null == e || !n) return;
                    function t() {
                        d(!0);
                    }
                    function s(t) {
                        ((0, tx.vq)(t.relatedTarget, Node) && e.contains(t.relatedTarget)) || (d(!1), v());
                    }
                    function r() {
                        if (m.current) return void j();
                        let t = e.ownerDocument.activeElement;
                        ((0, tx.vq)(t) && e.contains(t) && t.matches(":focus-visible")) || v();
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
                    rotation: i,
                    activeSlotIndex: t > 1 ? 2 + o : 0,
                    scrollStart: _,
                    isRepositionScroll: x,
                    hasFocusWithin: u,
                }
            );
        })({ numQuests: n.length, ready: null != t && u, rootRef: d, scrollerRef: m }),
        A = v || b || _,
        I = null == t ? 0 : (0, tr.mU)(t + 50, n.length),
        R = r.useMemo(() => {
            let e = [],
                t = new Set();
            for (let s = 0; s < I; s++) {
                let l = p + s,
                    r = ((l % n.length) + n.length) % n.length;
                (e.push({ questId: n[r], questIndex: r, key: `${n[r]}-${l}`, isDuplicate: t.has(n[r]) }), t.add(n[r]));
            }
            return e;
        }, [n, p, I]),
        H = r.useCallback(
            (e) => {
                let t = R.findIndex((t) => t.questId === e);
                -1 !== t &&
                    (d.current?.scrollIntoView({ block: "center", behavior: "smooth" }),
                    h.current?.scrollBySteps(t - 2));
            },
            [R],
        ),
        Q = r.useCallback(
            (e) => {
                let {
                    scrollingType: t,
                    scrollWindowStartIndex: s,
                    scrollWindowEndIndex: l,
                    scrollWindowSize: r,
                    scrollingDirection: i,
                } = e;
                T() ||
                    (0, ew.kO)({
                        scrollingType: t,
                        scrollingDirection: i,
                        scrollWindowStartIndex: s,
                        scrollWindowEndIndex: l,
                        scrollWindowSize: r,
                        questContent: Z.uF.QUEST_HOME_FEATURED_SECTION,
                        carouselSize: n.length,
                    });
            },
            [T, n.length],
        );
    return (
        r.useImperativeHandle(i, () => ({ scrollToQuest: H }), [H]),
        (0, l.jsxs)("div", {
            ref: d,
            className: lh.I6,
            children: [
                (0, l.jsx)("div", { className: lh.Cz, "aria-hidden": !0 }),
                (0, l.jsx)(th, {
                    maskWidth: (0, tr.Qm)(a),
                    overflowAmount: 25,
                    disableUserScroll: u,
                    groupedArrows: u,
                    onScrollStart: O,
                    onScrollEnd: Q,
                    autoCycle: u && !(v || _ || b || E || f),
                    singleStep: !0,
                    scrollerRef: m,
                    controlRef: h,
                    maskMarginMultiplier: c ? 2 : 0.75,
                    children: (0, l.jsx)("div", {
                        className: lh.FO,
                        style: { "--custom-featured-tile-gap": "4px" },
                        onPointerEnter: () => j(!0),
                        onPointerLeave: () => j(!1),
                        children: R.map((e, t) =>
                            (0, l.jsx)(
                                lu,
                                {
                                    questId: e.questId,
                                    duplicate: e.isDuplicate,
                                    sectionIdentifier: s,
                                    children: (0, l.jsx)(sx, {
                                        isInFeaturedSection: !0,
                                        isActive: t === N && !A,
                                        onMenuOpenChange: S,
                                        questId: e.questId,
                                        questContent: Z.uF.QUEST_HOME_FEATURED_SECTION,
                                        contentPosition: e.questIndex,
                                        rowIndex: 0,
                                        sourceQuestContent: Z.uF.QUEST_HOME_FEATURED_SECTION,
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
var lg = n(915655);
function lx(e) {
    return (0, l.jsxs)("div", {
        className: lg.kL,
        ...e,
        children: [
            (0, l.jsx)("div", { className: a()(t4.m, lg.Gf), "aria-hidden": !0 }),
            (0, l.jsx)("div", {
                className: lg.Jm,
                "aria-hidden": !0,
                children: Array.from({ length: 6 }).map((e, t) =>
                    (0, l.jsx)("div", { className: a()(t4.m, lg.Vr) }, t),
                ),
            }),
        ],
    });
}
var lf = n(384343);
function lv(e) {
    let { questContent: t, questIds: n, rowIndex: s, sectionIdentifier: i } = e,
        { targetSectionIdentifier: a } = r.useContext(lc),
        { useNewTile: o } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        { variant: c } = eQ.Mk.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        u = (0, t$.C)(),
        d = a === i,
        m = r.useCallback(
            (e) => {
                let {
                    scrollingType: s,
                    scrollWindowStartIndex: l,
                    scrollWindowEndIndex: r,
                    scrollWindowSize: i,
                    scrollingDirection: a,
                } = e;
                (0, ew.kO)({
                    scrollingType: d ? ee.pk.AUTO : s,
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
        h = c === eQ.d.LARGE_MASK_MARGIN;
    return (0, l.jsx)(th, {
        maskWidth: (0, tr.Qm)(u),
        overflowAmount: 25,
        maskMarginMultiplier: h ? 2 : 0.75,
        onScrollEnd: m,
        children: (0, l.jsxs)("div", {
            style: {
                "--custom-min-quest-tile-width": `${(0, tr.Hf)(u, h)}px`,
                "--custom-extra-spacing-placeholder-size": "5px",
                "--custom-quest-tile-border-radius": `${o ? "var(--radius-xl)" : "10px"}`,
            },
            className: lf.FO,
            children: [
                n.map((e, n) =>
                    (0, l.jsx)(
                        lu,
                        {
                            questId: e,
                            sectionIdentifier: i,
                            children: o
                                ? (0, l.jsx)(sx, {
                                      questId: e,
                                      questContent: t,
                                      contentPosition: n,
                                      rowIndex: s,
                                      className: lf.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: i,
                                  })
                                : (0, l.jsx)(nB.Ay, {
                                      questId: e,
                                      isInFeaturedSection: i === tr.gi.FEATURED,
                                      questContent: t,
                                      contentPosition: n,
                                      rowIndex: s,
                                      className: lf.d,
                                      sourceQuestContent: t,
                                      sectionIdentifier: i,
                                  }),
                        },
                        `animated-wrapper-${e}-${i}`,
                    ),
                ),
                (0, l.jsx)("div", { className: lf.fu }),
            ],
        }),
    });
}
var lj = n(125822),
    l_ = n(977416);
let lC = tb.A.Millis.WEEK;
function lS() {
    let e = eH.A.quests;
    if (0 === eH.A.lastFetchedCurrentQuests || 0 === e.size) return !1;
    let t = null;
    for (let n of s.keys()) {
        let l = e.get(n);
        (null == l || (0, l_.Ic)(l)) && (null == t && (t = new Map(s)), t.delete(n));
    }
    return null != t && ((s = t), !0);
}
class lp extends m.Ay.PersistedStore {
    static displayName = "DiscoveredQuestStore";
    static persistKey = "DiscoveredQuestStore";
    initialize(e) {
        (this.waitFor(eH.A), (s = new Map()));
        let t = !1;
        if (null != e) {
            let n = Date.now() - lC;
            for (let [l, r] of Object.entries(e.discoveredAtByQuestId)) {
                if (null == r || null == l || new Date(r).getTime() < n) {
                    t = !0;
                    continue;
                }
                s.set(l, r);
            }
        }
        return (this.syncWith([eH.A], lS), t);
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
let lN = new lp(no.h, {
    QUESTS_MARK_DISCOVERED: function (e) {
        if (null == eH.A.getQuest(e.questId)) return !1;
        let t = new Map(s);
        (t.set(e.questId, new Date().toISOString()), (s = t));
    },
});
var lO = n(948417);
function lT(e, t) {
    if (e === t) return !0;
    let n = new Set(e),
        s = new Set(t);
    return n.size === s.size && [...n].every((e) => s.has(e));
}
let lb = function () {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, sC.Gn)(),
        n = (0, eO.Cv)(),
        s = (0, m.bG)([eH.A], () => (e ? eH.A.hasSucceededFetchingCurrentQuests : eH.A.lastFetchedCurrentQuests > 0), [
            e,
        ]),
        {
            quests: l,
            isFetchingCurrentQuests: i,
            hasFetched: a,
        } = (0, eO.Qh)(eO.NC.ALL, { sortMethod: tU.kL.SUGGESTED, filters: [], removeExpiredQuests: !t }),
        o = (0, lj.A)(
            () =>
                l.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            l.map((e) => {
                let { id: t } = e;
                return t;
            }),
            lT,
        ),
        c = (0, F.T2)(),
        u = (0, m.bG)([lN], () => lN.getDiscoveredAtByQuestId(), []),
        d = r.useMemo(() => (e ? !(s || (a && !i)) : (i || !s) && 0 === o.length), [e, i, s, a, o.length]),
        { useNewTile: h } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        E = e && !s,
        g = r.useMemo(
            () =>
                d || E
                    ? []
                    : (0, lO.P_)({
                          allQuestIds: o,
                          hero: c,
                          discoveredAtByQuestId: u,
                          isStaff: t,
                          isPreviewerOnAnyQuest: n,
                          useNewTile: h,
                      }),
            [o, E, c, u, d, t, n, h],
        ),
        x = r.useCallback((e) => g.find((t) => t.questIds.includes(e))?.identifier ?? null, [g]);
    return { sections: g, isFetchingCurrentQuests: d, getSectionIdentifierForTargetedQuest: x };
};
var lA = n(113775);
let lI = {
        [tr.gi.FEATURED]: Z.uF.QUEST_HOME_FEATURED_SECTION,
        [tr.gi.IN_PROGRESS]: Z.uF.QUEST_HOME_IN_PROGRESS_SECTION,
        [tr.gi.ENDING_SOON]: Z.uF.QUEST_HOME_ENDING_SOON_SECTION,
        [tr.gi.ORB]: Z.uF.QUEST_HOME_ORB_SECTION,
        [tr.gi.DISCOVERED]: Z.uF.QUEST_HOME_DISCOVERED_SECTION,
        [tr.gi.EXPIRED]: Z.uF.QUEST_HOME_EXPIRED_SECTION,
        [tr.gi.PREVIEW]: Z.uF.QUEST_HOME_PREVIEW_SECTION,
        [tr.gi.SPECIAL_QUESTS]: Z.uF.QUEST_HOME_SPECIAL_QUESTS_SECTION,
    },
    lR = 4 * tb.A.Millis.SECOND;
function lH(e) {
    let {
            waitForInitialFetch: t = !1,
            ScrollQueueComponent: n,
            scrollQueueRef: s,
            deepLinkedQuestId: i,
            isLoadingQuestHomeHero: c,
            className: u,
            ref: d,
        } = e,
        m = (0, o.zy)(),
        { useNewTile: h, useNewFeaturedTiles: E } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        { sections: g, isFetchingCurrentQuests: x, getSectionIdentifierForTargetedQuest: f } = lb(t),
        v = r.useRef(null),
        j = r.useRef(null),
        { showToast: _ } = sW(),
        [C, S] = r.useState(null),
        [p, N] = r.useState(null),
        [O, T] = r.useState(0),
        [b, A] = r.useState(null),
        I = r.useRef(null),
        R = r.useCallback(
            (e) => {
                A(e.contentRect.width);
            },
            [A],
        );
    (0, te.g)(v, R, [R], { fireOnMount: !0 });
    let [{ highlightAnimationProgress: H }, Q] = (0, e7.z)(() => ({
            highlightAnimationProgress: 1,
            config: { duration: lR },
        })),
        M = r.useCallback(
            (e, t) => {
                if (null == e || null == b || x || c) return !1;
                t && (0, nc.sB)(e);
                let n = f(e),
                    s = !0 === t && n !== tr.gi.FEATURED ? tr.gi.DISCOVERED : n;
                if (null == n) return (_(e), !1);
                let l = document.getElementById((0, nB.sT)(e, s ?? void 0));
                return (
                    null != l &&
                    (S(e),
                    N(s),
                    T((e) => e + 1),
                    s === tr.gi.FEATURED && h && E
                        ? j.current?.scrollToQuest(e)
                        : l.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }),
                    Q({
                        from: { highlightAnimationProgress: 0 },
                        to: { highlightAnimationProgress: 1 },
                        reset: !0,
                        onRest: (e) => {
                            e.cancelled || (S(null), N(null));
                        },
                    }),
                    !0)
                );
            },
            [h, E, S, T, Q, x, c, _, b, f],
        );
    (r.useImperativeHandle(d, () => ({ scrollToQuest: M }), [M]),
        r.useLayoutEffect(() => {
            if (null == i) {
                I.current = null;
                return;
            }
            I.current !== m && M(i, !0) && (I.current = m);
        }, [m, i, M]));
    let y = r.useMemo(
        () => ({ targetQuestId: C, targetSectionIdentifier: p, highlightCount: O, highlightAnimationProgress: H }),
        [C, p, O, H],
    );
    return (0, l.jsxs)(lc.Provider, {
        value: y,
        children: [
            null != n && (0, l.jsx)(n, { ref: s, scrollToQuest: M, isReady: null != b && !x && !c }),
            (0, l.jsx)("div", {
                className: a()(lA.kL, u),
                ref: v,
                children: x
                    ? (0, l.jsx)(lx, { role: "status", "aria-label": ei.intl.string(ei.t.ZTNur7) })
                    : g.length > 0
                      ? g.map((e, t) => {
                            let { identifier: n, questIds: s, title: r } = e;
                            return (0, l.jsxs)(
                                "div",
                                {
                                    className: lA.p9,
                                    children: [
                                        (0, l.jsx)(eP.D, {
                                            variant: "heading-lg/semibold",
                                            style: { "--custom-section-title-inset": "2px" },
                                            className: lA.Gf,
                                            children: ei.intl.string(r),
                                        }),
                                        n === tr.gi.FEATURED && h && E
                                            ? (0, l.jsx)(lE, {
                                                  ref: j,
                                                  questIds: s,
                                                  containerWidth: b,
                                                  sectionIdentifier: n,
                                              })
                                            : (0, l.jsx)(lv, {
                                                  questIds: s,
                                                  rowIndex: t,
                                                  sectionIdentifier: n,
                                                  questContent: lI[n],
                                              }),
                                    ],
                                },
                                n,
                            );
                        })
                      : (0, l.jsxs)("div", {
                            className: lA.y7,
                            children: [
                                (0, l.jsx)(eP.D, {
                                    variant: "heading-xl/semibold",
                                    children: ei.intl.string(ei.t.NqFP6z),
                                }),
                                (0, l.jsx)(J.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: ei.intl.string(ei.t.LhD4yH),
                                }),
                            ],
                        }),
            }),
        ],
    });
}
function lQ(e) {
    let { ref: t, scrollToQuest: n, isReady: s } = e,
        l = r.useRef(null);
    return (
        r.useImperativeHandle(
            t,
            () => ({
                scrollToQuest: (e, t) => {
                    s
                        ? eH.A.hasSucceededFetchingCurrentQuests && n(e, t)
                        : (l.current = { questId: e, isDiscovered: t });
                },
            }),
            [s, n],
        ),
        r.useEffect(() => {
            if (!s || null == l.current) return;
            let e = requestAnimationFrame(() => {
                if (null == l.current) return;
                let { questId: e, isDiscovered: t } = l.current;
                ((l.current = null), eH.A.hasSucceededFetchingCurrentQuests && n(e, t));
            });
            return () => cancelAnimationFrame(e);
        }, [s, n]),
        null
    );
}
function lM(e) {
    let { ref: t, ...n } = e;
    return (0, l.jsx)(lH, { ...n, waitForInitialFetch: !0, ScrollQueueComponent: lQ, scrollQueueRef: t });
}
function ly(e) {
    let { ref: t, ...n } = e,
        s = (0, m.bG)([eH.A], () => eH.A.hasSucceededFetchingCurrentQuests),
        i = s || (n.hasFetched && !n.isFetching),
        a = r.useRef(null),
        o = r.useRef(null);
    return (r.useImperativeHandle(
        t,
        () => ({
            scrollToQuest: (e) => {
                i ? s && a.current?.scrollToQuest(e) : (o.current = e);
            },
        }),
        [i, s],
    ),
    r.useLayoutEffect(() => {
        if (!i || null == o.current) return;
        let e = o.current;
        ((o.current = null), s && a.current?.scrollToQuest(e));
    }, [i, s]),
    i)
        ? (0, l.jsx)(sY, {
              ...n,
              quests: s ? n.quests : [],
              excludedQuests: s ? n.excludedQuests : [],
              ref: a,
              isFetching: n.isFetching,
              hasFetched: !0,
          })
        : (0, l.jsx)(eA.y, { className: sG.u1 });
}
var lL = n(121894),
    lU = n(851936);
let lF = (0, en.v)((e, t) => ({
    startTime: performance.now(),
    elapsed: 0,
    lastOutputLogTime: -5e3,
    logger: null,
    registerAssetLoad: () => {
        let n = t().logger ?? (0, lU.L)({ location: tU.rE.QUEST_HOME_DESKTOP });
        if (n.info === tF.tE || t().elapsed >= 6e4) return;
        let s = performance.now() - t().startTime;
        s > 6e4 && (s = 6e4);
        let l = { elapsed: s };
        (s - t().lastOutputLogTime > 1e3 &&
            (n.info(`QuestHome asset loading duration so far: ${s}ms`), (l.lastOutputLogTime = s)),
            null == t().logger && (l.logger = n),
            (0, lL.r)(() => e(l)));
    },
}));
var lD = n(516226),
    lk = n(620241);
function lP(e) {
    let { children: t, hasSearchResults: n } = e,
        { showDefaultBanner: s } = ep.C.useConfig({ location: tU.rE.QUEST_HOME_DEFAULT_BANNER });
    return s ? (0, l.jsx)("div", { className: a()(lk.iS, { [lk.R]: n }), children: t }) : null;
}
function lq(e) {
    let { children: t, onQuestCtaClick: n, questHomeHero: s, isLoadingQuestHomeHero: r, hasSearchResults: i } = e,
        { hasError: o, isLoading: c } = (0, eT.zT)(),
        u = null != s && !o,
        d = r || (u && c);
    return (0, l.jsxs)("div", {
        className: a()(lk.iS, { [lk.R]: i }),
        children: [
            d && (0, l.jsx)(na, {}),
            !r && (u ? (0, l.jsx)(ni, { hero: s, isBannerLoading: c, onQuestCtaClick: n }) : t),
        ],
    });
}
var lw = n(613956),
    lB = n(604880),
    lW = n(318808);
function lV(e) {
    let { adCreativeIds: t } = e,
        n = r.useCallback(() => (0, n6.zg)(t), [t]);
    return (0, l.jsxs)("div", {
        className: lw.MY,
        children: [
            (0, l.jsx)("img", { className: lw.Bg, src: lW.Ay, alt: "" }),
            (0, l.jsx)("div", { className: lw.r$, children: (0, l.jsx)("img", { src: lB, alt: "" }) }),
            (0, l.jsxs)("div", {
                className: lw.Nr,
                children: [
                    (0, l.jsx)(eP.D, {
                        variant: "heading-lg/semibold",
                        color: "text-default",
                        className: lw.ky,
                        children: ei.intl.string(ei.t.GXmn57),
                    }),
                    (0, l.jsx)(J.E, {
                        variant: "body-md/normal",
                        className: lw.G3,
                        children: ei.intl.string(ei.t.bWuKqh),
                    }),
                    (0, l.jsx)(x.$, {
                        variant: "primary",
                        text: ei.intl.string(ei.t.UQvCf7),
                        fullWidth: !0,
                        onClick: n,
                    }),
                ],
            }),
        ],
    });
}
var lG = n(143592),
    lz = n(215130);
let lK = function (e) {
    let { matchingQuestIds: t } = e,
        n = (0, t$.C)(),
        { useNewTile: s } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        { variant: i } = eQ.Mk.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        o = r.useRef(null),
        c = i === eQ.d.LARGE_MASK_MARGIN,
        u = s ? 12 : 20,
        d = sV(o, (0, tr.Hf)(n, c), u, 3);
    return (0, l.jsxs)(v.B, {
        gap: 16,
        direction: "vertical",
        align: "start",
        className: lz.kL,
        ref: o,
        children: [
            (0, l.jsxs)(eP.D, {
                variant: "heading-lg/medium",
                children: [ei.intl.string(ei.t.giYD00), " (", t.length, ")"],
            }),
            0 === t.length
                ? (0, l.jsxs)(v.B, {
                      gap: 16,
                      direction: "vertical",
                      align: "center",
                      className: lz.y7,
                      children: [
                          (0, l.jsx)(lG.e, { alt: ei.intl.string(ei.t["Xe+fJM"]) }),
                          (0, l.jsxs)(v.B, {
                              direction: "vertical",
                              align: "center",
                              children: [
                                  (0, l.jsx)(eP.D, {
                                      variant: "heading-lg/medium",
                                      children: ei.intl.string(ei.t["Xe+fJM"]),
                                  }),
                                  (0, l.jsx)(eP.D, {
                                      variant: "heading-xs/medium",
                                      children: ei.intl.string(ei.t["Tc/Ndl"]),
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, l.jsx)("div", {
                      className: lz.Vg,
                      style: {
                          "--custom-quest-search-tile-min-width": `${(0, tr.Hf)(n, c)}px`,
                          "--custom-quest-grid-gap": `${u}px`,
                      },
                      children:
                          null !== d &&
                          t.map((e, t) =>
                              s
                                  ? (0, l.jsx)(
                                        nV,
                                        {
                                            children: (0, l.jsx)(sx, {
                                                eagerLoadAssets: !0,
                                                questId: e,
                                                questContent: Z.uF.QUEST_HOME_SEARCH_RESULT,
                                                contentPosition: t,
                                                rowIndex: Math.floor(t / d),
                                                className: a()(lz.d, lz.hS),
                                                sourceQuestContent: Z.uF.QUEST_HOME_SEARCH_RESULT,
                                            }),
                                        },
                                        e,
                                    )
                                  : (0, l.jsx)(
                                        nB.Ay,
                                        {
                                            eagerLoadAssets: !0,
                                            questId: e,
                                            questContent: Z.uF.QUEST_HOME_SEARCH_RESULT,
                                            contentPosition: t,
                                            rowIndex: Math.floor(t / d),
                                            className: lz.d,
                                            sourceQuestContent: Z.uF.QUEST_HOME_SEARCH_RESULT,
                                        },
                                        e,
                                    ),
                          ),
                  }),
        ],
    });
};
var l$ = n(947079);
function lY() {
    let { enabled: e } = eQ.Mk.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        { useNewLayoutWithSearch: t } = eQ.aD.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        { newLayoutWithSearch: n } = (0, l$.V)();
    return e || t || n;
}
var lJ = n(649852),
    lX = n.n(lJ),
    lZ = n(379078),
    l0 = n(704554),
    l1 = n(823784);
let l4 = {
        searchType: lZ.n.FUZZY,
        searchStringGenerator: function (e) {
            return [
                e.messages.questName.toLowerCase(),
                e.messages.gameTitle.toLowerCase(),
                e.messages.gamePublisher.toLowerCase(),
            ].filter(tJ.Vq);
        },
        sortType: lZ.r.JARO_WINKLER,
        throttleMs: 200,
    },
    l5 = function () {
        let [e, t] = r.useState(""),
            [n, s] = r.useState(null),
            l = (0, m.yK)([eH.A], () =>
                (0, eO.mn)(Array.from(eH.A.quests.values()), { sortMethod: tU.kL.SUGGESTED }).map((e) => e.config),
            ),
            i = e.trim().toLowerCase(),
            a = "" !== i,
            o = r.useMemo(() => lX()(ew.gr, 1e3), []),
            c = r.useCallback(() => {
                o.cancel();
                let e = (0, l1.tv)();
                (null != e &&
                    (0, ew.XH)({ searchSessionId: e.uuid, searchSessionDurationMs: Date.now() - e.createdAtTimestamp }),
                    (0, l1.l6)());
            }, [o]),
            u = r.useCallback(() => {
                (c(), t(""));
            }, [c]);
        r.useEffect(
            () => () => {
                c();
            },
            [c],
        );
        let d = r.useCallback(
            (e) => {
                if (
                    (s(
                        a
                            ? e
                                  .map((e) => {
                                      let { id: t } = e;
                                      return t;
                                  })
                                  .filter(tJ.Vq)
                            : null,
                    ),
                    a)
                ) {
                    let { searchSession: t, isNew: n } = (0, l1.$N)();
                    (n && (0, ew.OQ)({ searchSessionId: t.uuid }),
                        o({
                            searchSessionId: t.uuid,
                            searchQuery: i,
                            searchQueryLength: i.length,
                            resultsCount: e.length,
                            hasResults: e.length > 0,
                        }));
                } else u();
            },
            [a, i, o, u],
        );
        return ((0, l0.RT)(i, l, d, l4), { matchingQuestIds: n, query: e, setQuery: t, onSearchClose: u });
    };
var l2 = n(877227),
    l8 = n(839214);
let l6 = Object.freeze({ tab: eO.NC.ALL }),
    l7 = (0, l8.D)((e) => ({
        ...l6,
        initializeFromUrl: (t, n) => {
            let s = new URLSearchParams(t).get(eO.L1.TAB);
            (s !== eO.NC.PREVIEW_TOOL || n) && null != s && Object.values(eO.NC).includes(s)
                ? e({ tab: s })
                : e({ tab: eO.NC.ALL });
        },
        setTab: (t) => {
            e({ tab: t });
            let n = new URLSearchParams();
            n.set(eO.L1.TAB, t);
            let s = `${eB.BVt.QUEST_HOME}?${n.toString()}`;
            (0, l2.pX)(s.toString());
        },
    }));
var l3 = n(758836),
    l9 = n(613057);
let re = r.createContext({});
function rt(e) {
    let { backdrop: t, banner: n, children: s, header: i, withFullBleedBanner: a = !1 } = e,
        { onScroll: o, scrollerRef: c } = r.useContext(re);
    return (0, l.jsxs)(tl.X.Provider, {
        value: c,
        children: [
            i,
            (0, l.jsx)(ed, {}),
            (0, l.jsxs)(U.A, {
                onScroll: o,
                ref: c,
                children: [
                    t,
                    a && n,
                    (0, l.jsxs)(y.A, { className: lk.Jo, innerClassName: lk.FG, children: [!a && n, s] }),
                ],
            }),
        ],
    });
}
function rn(e) {
    let { selectedTab: t, onSelectTab: n, tabs: s, endContent: r } = e;
    return (0, l.jsx)(L.S, {
        selectedTabId: t,
        handleTransition: n,
        tabs: s,
        endContent: r,
        icon: E.QuestsIcon,
        keepToastsBelow: !0,
    });
}
function rs(e) {
    let { onLoadComplete: t, className: n, isVirtualCurrencyEnabled: s } = e,
        i = (0, m.bG)([C.Ay], () => C.Ay.useReducedMotion),
        a = (0, m.bG)([ex.A], () => ex.A.isFocused()),
        { ref: o, inViewport: c } = (0, sI.p)(),
        u = r.useRef(null);
    if (
        (r.useEffect(() => {
            u?.current != null &&
                (u.current.paused || (a && c && !i)
                    ? u.current.paused && !i && c && a && u.current.play()
                    : u.current.pause());
        }, [i, c, a]),
        s)
    ) {
        let e = (0, ef.TM)();
        return (0, l.jsx)(eT._M, {
            id: "QuestHomeHeroBackground_bannerVideo",
            children: (s) =>
                (0, l.jsx)(A.A, {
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
                    children: (0, l.jsx)("source", {
                        src: e
                            ? "https://cdn.discordapp.com/assets/content/529e0aea2b87be4a587568435eaac176bf71b8dd46035db9c88acdee11187eb8.mp4"
                            : "https://cdn.discordapp.com/assets/content/fbd6cf99b9be35ba1d953fd30b81a35c9bd8edf7808b576ef6fc7c65cbc1d9a6.webm",
                        type: e ? "video/mp4" : "video/webm",
                    }),
                }),
        });
    }
    return (0, l.jsx)(eT._M, {
        id: "QuestHomeHeroBackground_bannerImage",
        children: (e) =>
            (0, l.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/fff9144c814ffc3126fdcaf5ec5bc68eff6d09e23ac8af5a3fbe61b05970cda0.png",
                className: n,
                alt: "",
                onLoad: t,
                ref: e,
            }),
    });
}
function rl(e) {
    let { onAssetLoad: t, isVirtualCurrencyEnabled: n } = e;
    return (0, l.jsxs)("div", {
        className: a()(lk.Tv, { [lk.lJ]: n }),
        children: [
            (0, l.jsx)(nn, {}),
            (0, l.jsx)("div", { className: a()(lk.nz, { [lk.ZZ]: n }) }),
            (0, l.jsx)(rs, {
                onLoadComplete: t,
                className: a()(lk.Fe, { [lk.H4]: n, [lk.Q8]: !n }),
                isVirtualCurrencyEnabled: n,
            }),
        ],
    });
}
function rr(e) {
    let { onAssetLoad: t } = e,
        { enabled: n } = eS.useConfig({ location: tU.rE.QUEST_HOME_DESKTOP }),
        s = !n,
        i = r.useCallback(() => {
            s ? window.open(eB.X7G.PAID_TERMS_ORBS) : window.open(ev.A.getArticleURL(eB.MVz.QUESTS_LEARN_MORE));
        }, [s]);
    return (0, l.jsx)(eG, {
        adContentId: s ? tU.yr : tU.uz,
        title: s ? ei.intl.format(ei.t.BCBIlp, {}) : ei.intl.format(ei.t.lmMBfy, {}),
        subtitle: s ? ei.intl.format(ei.t.U9FY0J, {}) : ei.intl.string(ei.t.oWCrBq),
        buttons: s
            ? (0, l.jsxs)(g.e, {
                  children: [
                      (0, l.jsx)(x.$, {
                          variant: "overlay-primary",
                          text: ei.intl.string(ei.t["3bdWzt"]),
                          onClick: () =>
                              (0, T.Cz)({
                                  tab: l3.G2.ORBS,
                                  analyticsLocations: [],
                                  analyticsSource: S.A.INTRO_TO_ORBS_QUEST_BANNER,
                              }),
                      }),
                      (0, l.jsx)(x.$, {
                          variant: "overlay-secondary",
                          text: ei.intl.string(ei.t["7kTAgJ"]),
                          onClick: i,
                      }),
                  ],
              })
            : (0, l.jsx)(x.$, {
                  variant: "overlay-primary",
                  text: ei.intl.string(ei.t.hvVgAZ),
                  onClick: i,
                  icon: f.LinkExternalSmallIcon,
                  iconPosition: "end",
              }),
        background: (0, l.jsx)(rl, { onAssetLoad: t, isVirtualCurrencyEnabled: s }),
    });
}
let ri = function (e) {
    let { topLevelRoute: t } = e,
        n = eN.U.getConfig({ location: "quest-placement-refresh" }, { autoTrackExposure: !1 }).enabled,
        s = (0, o.zy)(),
        i = (0, o.W6)(),
        E = r.useMemo(() => new URLSearchParams(s.search).getAll(eO.L1.AD_CREATIVE_IDS), [s.search]),
        g = (u.Fr || u.v1) && E.length > 0,
        x = (0, m.bG)([O.A], () => O.A.getState("quests")),
        {
            selectedTab: f,
            onSelectTab: C,
            tabs: A,
        } = (function (e) {
            let { withClaimedQuestsTab: t = !0 } = e,
                n = l7.useField("tab"),
                s = (0, o.zy)(),
                l = (0, eO.p5)(),
                i = lY();
            r.useEffect(() => {
                l7.getState().initializeFromUrl(s.search, l);
            }, [s.search, l]);
            let a = r.useCallback((e) => {
                l7.getState().setTab(e);
            }, []);
            return {
                tabs: r.useMemo(
                    () =>
                        [
                            { id: eO.NC.ALL, label: i ? ei.intl.string(ei.t.Jt6u7B) : ei.intl.string(ei.t["0SzXmi"]) },
                            t
                                ? {
                                      id: eO.NC.CLAIMED,
                                      label: i ? ei.intl.string(ei.t["3TVY/R"]) : ei.intl.string(ei.t.zyNYNB),
                                  }
                                : null,
                            t && l ? { id: eO.NC.PREVIEW_TOOL, label: ei.intl.string(ei.t.BDUDau) } : null,
                        ].filter(tJ.Vq),
                    [t, l, i],
                ),
                selectedTab: n,
                onSelectTab: a,
            };
        })({ withClaimedQuestsTab: !0 }),
        { query: R, setQuery: H, matchingQuestIds: y, onSearchClose: L } = l5(),
        { onScroll: U } = (0, M.G)(),
        D = e_.A.getState().getUtmCurrentContext(),
        k = lF((e) => e.registerAssetLoad),
        q = r.useRef(D);
    (r.useEffect(() => {
        q.current = D;
    }),
        r.useEffect(() => {
            let { current: e } = q;
            (0, p.x)({
                name: c.ImpressionNames.QUEST_HOME,
                type: c.ImpressionTypes.VIEW,
                properties: {
                    utm_source_current: e.utmSourceCurrent,
                    utm_medium_current: e.utmMediumCurrent,
                    utm_campaign_current: e.utmCampaignCurrent,
                    utm_content_current: e.utmContentCurrent,
                    tab: f,
                },
            });
        }, [f]),
        (0, b.HU)({ location: ei.intl.string(ei.t.JALI2K) }),
        (0, em.Ay)());
    let w = r.useRef(null),
        B = lY(),
        W = r.useRef(null),
        V = r.useCallback((e) => {
            W.current?.scrollToQuest(e);
        }, []),
        G = r.useMemo(() => ((0, ej.uJ)(s.hash) ? null : s.hash.substring(1)), [s.hash]),
        { questHomeHero: K, isLoading: $, confirmedEmpty: Y } = (0, F.lg)(E[0] ?? null),
        { showHeroPlaceholder: J } = (0, ep.x)(),
        X = r.useCallback(() => {
            ((0, eE.Y)({
                pageType: eB.liQ.GLOBAL_DISCOVERY_QUESTS,
                sectionType: eB.JJy.ORBS_BALANCE_MENU,
                ctaObject: eB.ZSU.CTA_TO_ORBS_SHOP,
            }),
                (0, T.Cz)({ tab: l3.G2.ORBS, analyticsLocations: [], analyticsSource: S.A.ORBS_BALANCE_MENU }));
        }, []);
    (r.useEffect(() => {
        ((0, _.I)(eB.BVt.QUEST_HOME), (0, eh.d0)("quest_home"));
    }, []),
        r.useEffect(() => {
            Q.trigger();
        }, []),
        r.useEffect(() => {
            if (g || null != x) return;
            let e = new URLSearchParams(s.search),
                n = e.get(eO.L1.TAB);
            if (n === eO.NC.PREVIEW_TOOL) {
                let t = e.get(eO.L1.QUEST_ID);
                N.A.openNativeAppModal("quests", eB.e$_.DEEP_LINK, {
                    type: l9.XK.QUEST_PREVIEW_TOOL,
                    params: { questId: t, tab: n },
                });
                return;
            }
            let l = performance.getEntriesByType("navigation")[0];
            if ("POP" === i.action && l?.type === "navigate" && t && n !== eO.NC.PREVIEW_TOOL) {
                let t = (0, ej.uJ)(s.hash) ? null : s.hash.substring(1),
                    l = e.get(eO.L1.SORT),
                    r = e.get(eO.L1.FILTER),
                    i = e.get(eO.L1.AD_CREATIVE_IDS);
                N.A.openNativeAppModal("quests", eB.e$_.DEEP_LINK, {
                    type: l9.XK.QUEST_HOME,
                    params: { questId: (0, ej.uJ)(t) ? void 0 : t, sort: l, filter: r, tab: n, adCreativeIds: i },
                });
            }
        }, [s.search, x, i.action, s.hash, t, g]),
        r.useEffect(() => {
            t && (0, I.Dr)(h.M.QUEST_HOME_ENTRYPOINT_ONBOARDING);
        }, [t]));
    let Z = r.useCallback(
            (e) => {
                (i.replace({ ...i.location, hash: void 0 }), w.current?.scrollToTop({ animate: !1 }), C(e), L());
            },
            [i, C, L],
        ),
        ee = r.useMemo(() => null != y && B, [y, B]),
        et = r.useMemo(() => ({ onAssetLoadComplete: k }), [k]),
        en = r.useMemo(() => ({ onScroll: U, scrollerRef: w }), [U, w]),
        es = $ && !J;
    return g
        ? (0, l.jsx)(lV, { adCreativeIds: E })
        : (0, l.jsx)(lD.M.Provider, {
              value: et,
              children: (0, l.jsx)(re.Provider, {
                  value: en,
                  children: (0, l.jsx)("div", {
                      className: a()(lk.kL, { [lk.KY]: !t }),
                      children: (0, l.jsxs)(rt, {
                          backdrop: f === eO.NC.ALL && !ee && (0, l.jsx)(z, { hero: K }),
                          header: (0, l.jsx)(rn, {
                              selectedTab: f,
                              onSelectTab: Z,
                              tabs: A,
                              endContent: (0, l.jsxs)(v.B, {
                                  gap: 8,
                                  direction: "horizontal",
                                  align: "center",
                                  justify: "end",
                                  children: [
                                      B &&
                                          (0, l.jsx)(j.I, {
                                              query: R,
                                              onChange: H,
                                              placeholder: ei.intl.string(ei.t.y10TI2),
                                              onClear: L,
                                              size: "sm",
                                          }),
                                      (0, l.jsx)(eg.SS, {
                                          analyticsPage: eB.liQ.GLOBAL_DISCOVERY_QUESTS,
                                          cardAlignment: eg.cP.END,
                                          ctaText: ei.intl.string(ei.t["J+vlIR"]),
                                          ctaOnClick: X,
                                      }),
                                  ],
                              }),
                          }),
                          banner:
                              f === eO.NC.ALL &&
                              !es &&
                              (0, l.jsx)(
                                  eT.y5,
                                  {
                                      source: tU.rE.QUEST_HOME_DESKTOP,
                                      adCreativeId: K?.id ?? null,
                                      adCreativeType: d.p.QUEST_HOME_HERO,
                                      children: Y
                                          ? (0, l.jsx)(lP, {
                                                hasSearchResults: ee,
                                                children: (0, l.jsx)(rr, { onAssetLoad: k }),
                                            })
                                          : (0, l.jsx)(lq, {
                                                onQuestCtaClick: V,
                                                hasSearchResults: ee,
                                                questHomeHero: K,
                                                isLoadingQuestHomeHero: $,
                                                children: (0, l.jsx)(rr, { onAssetLoad: k }),
                                            }),
                                  },
                                  K?.id,
                              ),
                          children: [
                              ee && null != y && (0, l.jsx)(lK, { matchingQuestIds: y }),
                              f === eO.NC.CLAIMED
                                  ? (0, l.jsx)(la, { onSelectTab: Z, className: ee ? lk.R : void 0 })
                                  : f === eO.NC.PREVIEW_TOOL
                                    ? (0, l.jsx)(sA, { className: ee ? lk.R : void 0 })
                                    : B
                                      ? (0, l.jsx)(n ? lM : lH, {
                                            waitForInitialFetch: n,
                                            className: ee ? lk.R : void 0,
                                            ref: W,
                                            deepLinkedQuestId: G,
                                            isLoadingQuestHomeHero: $,
                                        })
                                      : (0, l.jsxs)(l.Fragment, {
                                            children: [
                                                (0, l.jsx)(s4, { ref: W, GridComponent: n ? ly : sY }),
                                                !ee && (0, l.jsx)(P, {}),
                                            ],
                                        }),
                          ],
                      }),
                  }),
              }),
          });
};
