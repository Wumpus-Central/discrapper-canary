l.d(t, { m: () => id });
var n,
    i = l(477900),
    s = l(582128),
    a = l(62617);
function r(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/b501ac4c5a78c462100d3870ce7ab50a78ea7d9b2af6b8ee7a08b11bab82fb01.svg",
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var d = l(593673),
    o = l(646514);
function c(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/58e54efe82f33e76cc9388d9907b1684625b43f15aa5bc7f85752f0f3d4e9be7.svg",
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var u = l(369606),
    m = l(866665),
    x = l(408278),
    f = l(26430),
    h = l(129230),
    g = l(562073),
    p = l(503698),
    j = l.n(p),
    v = l(289873),
    b = l(738188),
    _ = l(834730),
    N = l(331322),
    y = l(534514),
    A = l(49303),
    I = l(338532),
    C = l(792996),
    E = l(448492);
function S() {
    return (0, i.jsx)("div", {
        className: E.w,
        children: (0, i.jsx)(v.y, { type: v.y.Type.SPINNING_CIRCLE, "aria-label": C.intl.string(C.t.ZTNur7) }),
    });
}
function k() {
    return (0, i.jsxs)("div", {
        className: E.w,
        role: "alert",
        children: [
            (0, i.jsx)(b.WarningIcon, { size: "md", color: o.A.colors.ICON_MUTED, "aria-hidden": !0 }),
            (0, i.jsx)(_.E, { variant: "body-sm/normal", color: "text-muted", children: C.intl.string(C.t.F8FvUy) }),
        ],
    });
}
function T(e) {
    let { className: t, illustration: l, title: n, body: s, action: a } = e;
    return (
        (0, I.R)(A.$c),
        (0, i.jsxs)(N.B, {
            className: j()(E.p, t),
            align: "center",
            justify: "center",
            gap: 16,
            padding: { top: 24, right: 16, bottom: 24, left: 16 },
            children: [
                null != l && (0, i.jsx)(l, { alt: "", ariaHidden: !0, width: 160 }),
                (0, i.jsxs)(N.B, {
                    align: "center",
                    gap: 6,
                    children: [
                        (0, i.jsx)(y.D, { variant: "heading-sm/semibold", color: "text-default", children: n }),
                        (0, i.jsx)(_.E, { variant: "body-sm/medium", color: "text-subtle", children: s }),
                    ],
                }),
                a,
            ],
        })
    );
}
function w(e) {
    let { expanded: t, column: l } = e;
    return t ? "expanded" : 1 === l ? "mini" : "regular";
}
l(754674);
var R = l(441920);
function D(e) {
    let { graphic: t, title: l, subtitle: n, minHeight: a } = e,
        r = s.useMemo(() => (null != a ? { minHeight: `${a}px` } : void 0), [a]);
    return (0, i.jsxs)(N.B, {
        className: R.VH,
        style: r,
        align: "center",
        justify: "center",
        gap: 16,
        padding: { top: 24, right: 16, bottom: 24, left: 16 },
        children: [
            (0, i.jsx)("div", { className: R.fA, children: t }),
            (0, i.jsxs)(N.B, {
                className: R.C,
                align: "center",
                gap: 6,
                children: [
                    (0, i.jsx)(y.D, { variant: "heading-sm/semibold", color: "text-default", children: l }),
                    (0, i.jsx)(_.E, { variant: "body-sm/medium", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
var M = l(855986),
    L = l(95362),
    G = l(939249),
    U = l(663417),
    O = l(140735),
    P = l(97808),
    B = l(778712),
    F = l(463930),
    z = l(478016),
    H = l(43990),
    W = l(80682),
    $ = l(827827),
    K = l(894768),
    Y = l(287809),
    V = l(5377),
    q = l(848966);
function Z(e) {
    let { position: t } = e;
    return (0, i.jsx)("div", { className: "top" === t ? q.oT : q.yf });
}
function Q(e) {
    let { position: t, children: l } = e;
    return (0, i.jsx)("div", { className: "top" === t ? q.sU : q._u, children: l });
}
var X = l(606072),
    J = l(925440);
function ee(e, t) {
    switch (e) {
        case X.kG.ACTIVITY_SHARING:
            return {
                body: C.intl.string("popular_games" === t ? J.default.wyK5KO : J.default["8y885d"]),
                cta: C.intl.string(J.default.fMbgeZ),
            };
        case X.kG.PERSONALIZATION:
            return {
                body: C.intl.string("popular_games" === t ? J.default.uQOR1j : J.default.mTARYx),
                cta: C.intl.string(C.t["3/IlR0"]),
            };
        case X.kG.ALL:
            return { body: C.intl.string(J.default.hYjG3N), cta: C.intl.string(C.t["3/IlR0"]) };
    }
}
var et = l(775602);
function el() {
    let [e, t] = s.useState(null),
        [l, n] = s.useState(null),
        [i, a] = s.useState("unknown"),
        r = (0, M.bG)([et.Ay], () => et.Ay.useReducedMotion);
    s.useEffect(() => {
        if (null == e || null == l) return;
        let t = new IntersectionObserver(
            (e) => {
                var t, l;
                let n,
                    i,
                    [s] = e;
                if (s?.rootBounds == null) return;
                let { clippedPx: r, floatTo: d } =
                    ((t = s.boundingClientRect),
                    (n = Math.max(0, (l = s.rootBounds).top - t.top)),
                    { clippedPx: n + (i = Math.max(0, t.bottom - l.bottom)), floatTo: n > i ? "top" : "bottom" });
                a(() => (r <= 1 ? "visible" : d));
            },
            { root: e, threshold: [0, 0.1, 0.5, 0.9, 1] },
        );
        return (t.observe(l), () => t.disconnect());
    }, [e, l]);
    let d = s.useCallback(() => {
        if (null == e || null == l) return;
        let t = e.getBoundingClientRect(),
            n = l.getBoundingClientRect();
        e.scrollTo({ top: e.scrollTop + n.top - t.top - (t.height - n.height) / 2, behavior: r ? "auto" : "smooth" });
    }, [e, l, r]);
    return {
        scrollerRef: t,
        scrollerNode: e,
        userRowRef: n,
        floatingRowPosition: "top" === i || "bottom" === i ? i : null,
        scrollToUserRow: d,
    };
}
var en = l(73392),
    ei = l(967144),
    es = l(696451),
    ea = l(562153);
function er(e, t) {
    let { showYouSuffix: l = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        n = (0, M.bG)([Y.default], () => Y.default.getUser(t), [t]),
        i = (0, M.bG)([es.Ay], () => es.Ay.getMember(e, t), [e, t]),
        s = (0, ei.gn)(e, t, i?.colorStrings ?? null),
        a = ea.Ay.useName(e, void 0, n),
        r = (0, en.a)({ displayNameStyles: i?.displayNameStyles ?? n?.displayNameStyles });
    return {
        user: n,
        member: i,
        roleColorStrings: s,
        displayNameStylesFont: r,
        name: a,
        displayName: l ? C.intl.formatToPlainString(J.default.subXXA, { name: a }) : a,
    };
}
var ed = l(587895),
    eo = l(429913),
    ec = l(311043),
    eu = l(454908),
    em = l(403362);
function ex(e, t) {
    return {
        id: e,
        name: C.intl.string(C.t.GIWFlF),
        iconUrl: null,
        coverUrl: null,
        coverFallbackIconUrl: null,
        isLoading: t,
    };
}
function ef(e) {
    let t = (0, eo.A)(e),
        l = (0, M.yK)([ed.A], () => e.map((e) => ed.A.didFetchingApplicationFail(e))),
        n = s.useMemo(() => t.map((e) => e?.getCanonicalGameId() ?? void 0), [t]),
        i = s.useMemo(() => n.filter(em.Vq), [n]);
    (0, eu.x)(i);
    let a = (0, M.yK)([ec.A], () => n.map((e) => (null != e ? ec.A.getGame(e) : void 0))),
        r = (0, M.yK)([ec.A], () => n.map((e) => null != e && (ec.A.didFetchingFail(e) || ec.A.hasNoData(e))));
    return s.useMemo(() => {
        let i = new Map();
        return (
            e.forEach((e, s) => {
                let d = t[s],
                    o = a[s],
                    c = null == d && !l[s],
                    u = null == o && null != n[s] && !r[s];
                null == d || u
                    ? i.set(e, ex(e, c || u))
                    : i.set(e, {
                          id: e,
                          name: o?.name ?? d.name,
                          iconUrl: d.getIconURL(64) ?? null,
                          coverUrl: o?.getCoverURL(512) ?? null,
                          coverFallbackIconUrl: o?.getIconURL(256) ?? d.getIconURL(256) ?? null,
                          isLoading: !1,
                      });
            }),
            i
        );
    }, [e, t, l, n, a, r]);
}
function eh(e, t) {
    return e.get(t) ?? ex(t, !1);
}
function eg(e, t) {
    return t.map((t) => eh(e, t));
}
var ep = l(927813),
    ej = l(251812),
    ev = l(518782);
function eb(e) {
    return e.entries.length < 3;
}
function e_(e) {
    return (0, ej.K)(eb(e) ? void 0 : e.stat).name;
}
function eN(e) {
    return eb(e)
        ? "empty_state"
        : !(function (e) {
                if (null == e.day_pt) return !1;
                let t = new Date(e.day_pt).getTime();
                if (Number.isNaN(t)) return !1;
                let l = Math.floor((e.week_start_ts * ep.A.Millis.SECOND) / ep.A.Millis.DAY);
                return Math.floor(t / ep.A.Millis.DAY) === l + 6;
            })(e)
          ? "in_progress"
          : "podium";
}
function ey(e) {
    switch (e) {
        case ev.RE.GAMING_LEADERBOARD_STAT_HOURS_PLAYED:
            return "hours_played";
        case ev.RE.GAMING_LEADERBOARD_STAT_DAYS_PLAYED:
            return "days_played";
        case ev.RE.GAMING_LEADERBOARD_STAT_UNIQUE_GAMES_PLAYED:
            return "unique_games_played";
        default:
            return null;
    }
}
var eA = l(192308);
function eI(e, t, n) {
    (0, eA.mM)(
        async () => {
            let { default: s } = await Promise.all([
                l.e(277162),
                l.e(311913),
                l.e(400052),
                l.e(225084),
                l.e(991625),
                l.e(230029),
                l.e(488926),
                l.e(398384),
                l.e(203112),
                l.e(762831),
                l.e(665509),
                l.e(264236),
                l.e(110116),
                l.e(463095),
                l.e(348471),
                l.e(371482),
                l.e(390213),
                l.e(610943),
                l.e(16954),
                l.e(944602),
                l.e(421778),
                l.e(646191),
                l.e(784170),
                l.e(758219),
            ]).then(l.bind(l, 499334));
            return (l) => (0, i.jsx)(s, { ...l, guildId: e, requirement: t, description: n });
        },
        { modalKey: "guild-space-leaderboard-sharing" },
    );
}
var eC = l(823353);
function eE(e) {
    let { guildId: t, onActivitySharingClick: l } = e,
        { requirement: n } = (0, X.T4)(t),
        s = null != n ? J.default.wyIs4o : J.default["81PK67"];
    return (0, i.jsx)(T, {
        className: eC.w,
        illustration: c,
        title: C.intl.string(J.default.ULK65a),
        body: C.intl.format(s, { memberCount: 3 }),
        action:
            null != n
                ? (0, i.jsx)(H.$, {
                      variant: "secondary",
                      size: "sm",
                      text: C.intl.string(J.default.A4ZMJL),
                      onClick: () => {
                          (l(), eI(t, n, C.intl.string(J.default.PJn0ih)));
                      },
                  })
                : null,
    });
}
var eS = l(125858);
let ek =
        "https://cdn.discordapp.com/assets/content/f86a84ce3eb0d44fa03c308be330f508fbcdec9528cd7969c8f7530cdd058898.png",
    eT = `${ek} 1x, https://cdn.discordapp.com/assets/content/61de4c8a747fbce4c3772d27eeffbea00e3f3fbefd2a972d9d25b96d7116f042.png 2x, https://cdn.discordapp.com/assets/content/7e79963a2b009fabcc285dc56b301eb819e63b604739b0a48c8e0044a527a800.png 3x`;
function ew(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 24, intrinsicHeight: 24, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: ek,
        srcSet: eT,
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
let eR =
        "https://cdn.discordapp.com/assets/content/e87b249cc95509b720aae7d01a178fa3b37853797f9ad0b87c93c78934854c1f.png",
    eD = `${eR} 1x, https://cdn.discordapp.com/assets/content/4b18fe6b4c48532112a9ea66da62f20f7690a0de57378da9d92f091eba06f2f5.png 2x, https://cdn.discordapp.com/assets/content/b1f5d190ed2b05b6cefd2d44fc875f383134d87d928e3422de92e5e19378a3ae.png 3x`;
function eM(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 24, intrinsicHeight: 24, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: eR,
        srcSet: eD,
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var eL = l(428678),
    eG = l(952270),
    eU = l(607470),
    eO = l(100663),
    eP = l(676279);
function eB(e) {
    let t = Math.floor(Math.max(e, 0) / ep.A.Seconds.MINUTE);
    return { hours: Math.floor(t / ep.A.Minutes.HOUR), minutes: t % ep.A.Minutes.HOUR };
}
function eF(e) {
    let { hours: t, minutes: l } = eB(e);
    return 0 === t
        ? C.intl.formatToPlainString(J.default.DdzvGL, { minutes: l })
        : 0 === l
          ? C.intl.formatToPlainString(J.default["+QfOQs"], { hours: t })
          : C.intl.formatToPlainString(J.default["6Y8H0A"], { hours: t, minutes: l });
}
function ez(e) {
    let { hours: t, minutes: l } = eB(e);
    return 0 === t
        ? C.intl.formatToPlainString(J.default.bgQf2H, { minutes: l })
        : 0 === l
          ? C.intl.formatToPlainString(J.default["D/HToK"], { hours: t })
          : C.intl.formatToPlainString(J.default.fvtrHn, { hours: t, minutes: l });
}
function eH(e, t) {
    switch (t) {
        case ev.RE.GAMING_LEADERBOARD_STAT_DAYS_PLAYED:
            return {
                primary: C.intl.formatToPlainString(C.t["k2UNz+"], { days: e.value }),
                secondary: eF(e.time_played_seconds),
                secondaryShort: ez(e.time_played_seconds),
            };
        case ev.RE.GAMING_LEADERBOARD_STAT_UNIQUE_GAMES_PLAYED:
            return {
                primary: C.intl.formatToPlainString(J.default.rgpc8E, { count: e.value }),
                secondary: eF(e.time_played_seconds),
                secondaryShort: ez(e.time_played_seconds),
            };
        case ev.RE.GAMING_LEADERBOARD_STAT_HOURS_PLAYED:
            return { primary: ez(e.value / ep.A.Millis.SECOND) };
        default:
            return { primary: "\u2014" };
    }
}
var eW = l(189043);
function e$(e) {
    let { place: t, className: l } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            1 === t ? (0, i.jsx)("span", { className: eW.EU, "aria-hidden": !0 }) : null,
            (0, i.jsx)(eZ, { config: 1 === t ? eK : 2 === t ? eV : eq, className: l }),
        ],
    });
}
let eK = {
        viewBox: "0 0 156 223.524",
        width: 156,
        height: 223.524,
        path: "M18 22C18 19.7909 19.7909 18 22 18H134C136.209 18 138 19.7909 138 22V173.402C138 174.915 137.147 176.298 135.795 176.977L79.7951 205.099C78.6656 205.666 77.3344 205.666 76.2049 205.099L20.2049 176.977C18.8532 176.298 18 174.915 18 173.402V22Z",
        tintTransform: "translate(78 18) rotate(90) scale(188 120)",
        tintColor: "#FFB06F",
        border: { x1: 25.435, y1: 18, x2: 64.37, y2: 211.909 },
        borderColors: ["#E3C784", "#846416", "#D0B679"],
        borderEndOpacity: 0.916,
        hasGlow: !0,
    },
    eY =
        "M0 4C0 1.79086 1.79086 0 4 0H92C94.2091 0 96 1.79086 96 4V126.289C96 127.726 95.2299 129.052 93.9823 129.764L49.9823 154.869C48.7537 155.57 47.2463 155.57 46.0177 154.869L2.01767 129.764C0.770119 129.052 0 127.726 0 126.289V4Z",
    eV = {
        viewBox: "0 0 96 155.395",
        width: 96,
        height: 155.395,
        path: eY,
        tintTransform: "matrix(-2.656 156 -130.577 -2.879 48 0)",
        tintColor: "#8993FA",
        border: { x1: 5.948, y1: 0, x2: 38.463, y2: 160.535 },
        borderColors: ["#D7E7F1", "#5884A0", "#D7E7F1"],
    },
    eq = {
        viewBox: "0 0 96 155.395",
        width: 96,
        height: 155.395,
        path: eY,
        tintTransform: "matrix(0 156 -85.016 -17.4 48 0)",
        tintColor: "#FF6831",
        border: { x1: 6.204, y1: -9.81, x2: 32.417, y2: 135.978 },
        borderColors: ["#FFB97B", "#A96830", "#FFB97B"],
        borderEndOpacity: 0.916,
    };
function eZ(e) {
    let { config: t, className: l } = e,
        n = s.useId(),
        a = `#${n}-surface`;
    return (0, i.jsxs)("svg", {
        className: l,
        "aria-hidden": "true",
        focusable: "false",
        width: t.width,
        height: t.height,
        preserveAspectRatio: "none",
        viewBox: t.viewBox,
        fill: "none",
        children: [
            (0, i.jsxs)("g", {
                filter: !0 === t.hasGlow ? `url(#${n}-glow)` : void 0,
                children: [
                    (0, i.jsx)("use", { href: a, fill: o.A.colors.BACKGROUND_SURFACE_HIGH.css }),
                    (0, i.jsx)("use", { href: a, fill: `url(#${n}-tint)`, fillOpacity: "0.25" }),
                    (0, i.jsx)("mask", {
                        id: `${n}-stroke-mask`,
                        fill: "white",
                        children: (0, i.jsx)("use", { href: a }),
                    }),
                    (0, i.jsx)("use", {
                        href: a,
                        strokeWidth: "2",
                        stroke: `url(#${n}-border)`,
                        mask: `url(#${n}-stroke-mask)`,
                    }),
                ],
            }),
            (0, i.jsxs)("defs", {
                children: [
                    (0, i.jsx)("path", { id: `${n}-surface`, d: t.path }),
                    !0 === t.hasGlow
                        ? (0, i.jsxs)("filter", {
                              id: `${n}-glow`,
                              x: "0",
                              y: "0",
                              width: "156",
                              height: "223.524",
                              filterUnits: "userSpaceOnUse",
                              colorInterpolationFilters: "sRGB",
                              children: [
                                  (0, i.jsx)("feColorMatrix", {
                                      in: "SourceAlpha",
                                      type: "matrix",
                                      values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                                      result: "hardAlpha",
                                  }),
                                  (0, i.jsx)("feGaussianBlur", { in: "hardAlpha", stdDeviation: "9" }),
                                  (0, i.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
                                  (0, i.jsx)("feColorMatrix", {
                                      type: "matrix",
                                      values: "0 0 0 0 0.961 0 0 0 0 0.601 0 0 0 0 0.098 0 0 0 0.41 0",
                                      result: "outerGlow",
                                  }),
                                  (0, i.jsx)("feGaussianBlur", { in: "hardAlpha", stdDeviation: "2.5" }),
                                  (0, i.jsx)("feComposite", { in2: "hardAlpha", operator: "out" }),
                                  (0, i.jsx)("feColorMatrix", {
                                      type: "matrix",
                                      values: "0 0 0 0 1 0 0 0 0 0.881 0 0 0 0 0.713 0 0 0 0.35 0",
                                      result: "highlightGlow",
                                  }),
                                  (0, i.jsx)("feGaussianBlur", { in: "hardAlpha", stdDeviation: "7.5" }),
                                  (0, i.jsx)("feComposite", {
                                      in2: "hardAlpha",
                                      operator: "arithmetic",
                                      k2: "-1",
                                      k3: "1",
                                  }),
                                  (0, i.jsx)("feColorMatrix", {
                                      type: "matrix",
                                      values: "0 0 0 0 0.961 0 0 0 0 0.299 0 0 0 0 0.098 0 0 0 0.21 0",
                                      result: "innerGlow",
                                  }),
                                  (0, i.jsxs)("feMerge", {
                                      children: [
                                          (0, i.jsx)("feMergeNode", { in: "outerGlow" }),
                                          (0, i.jsx)("feMergeNode", { in: "highlightGlow" }),
                                          (0, i.jsx)("feMergeNode", { in: "SourceGraphic" }),
                                          (0, i.jsx)("feMergeNode", { in: "innerGlow" }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                    (0, i.jsxs)("radialGradient", {
                        id: `${n}-tint`,
                        cx: "0",
                        cy: "0",
                        r: "1",
                        gradientUnits: "userSpaceOnUse",
                        gradientTransform: t.tintTransform,
                        children: [
                            (0, i.jsx)("stop", { stopColor: t.tintColor }),
                            (0, i.jsx)("stop", { offset: "1", stopColor: t.tintColor, stopOpacity: "0" }),
                        ],
                    }),
                    (0, i.jsxs)("linearGradient", {
                        id: `${n}-border`,
                        x1: t.border.x1,
                        y1: t.border.y1,
                        x2: t.border.x2,
                        y2: t.border.y2,
                        gradientUnits: "userSpaceOnUse",
                        children: [
                            (0, i.jsx)("stop", { stopColor: t.borderColors[0] }),
                            (0, i.jsx)("stop", { offset: "0.514", stopColor: t.borderColors[1] }),
                            (0, i.jsx)("stop", {
                                offset: "1",
                                stopColor: t.borderColors[2],
                                stopOpacity: t.borderEndOpacity,
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var eQ = l(83827),
    eX = l(81466),
    eJ = l(406810),
    e0 = l(687966),
    e1 = l(683063),
    e2 = l(573435),
    e3 = l(409626),
    e6 = l(692969),
    e9 = l(396583),
    e4 = l(46653),
    e8 = l(994500);
function e5(e, t) {
    let l = t.user_id,
        n = (0, M.bG)([e4.default], () => e4.default.getId() === l, [l]);
    return er(e, l, { showYouSuffix: n });
}
function e7(e) {
    return (0, M.bG)([e8.A], () => (e8.A.isBlocked(e) ? "blocked" : e8.A.isIgnored(e) ? "ignored" : null), [e]);
}
function te(e) {
    switch (e) {
        case "blocked":
            return C.intl.string(J.default.I3YOjC);
        case "ignored":
            return C.intl.string(J.default.CfMzwe);
    }
}
function tt(e, t) {
    let l = (0, M.bG)([Y.default], () => Y.default.getCurrentUser()?.id),
        {
            isSharingActivity: n,
            isSharingActivityInGuild: i,
            hasPersonalizationConsent: a,
            hasFetchedConsents: r,
        } = (0, X.T4)(e),
        d = !n || !i || !a;
    return s.useMemo(() => {
        if (!r) return;
        if (null == t || !d || null == l) return t;
        let e = t.entries.filter((e) => e.user_id !== l);
        return e.length === t.entries.length ? t : { ...t, entries: e.map((e, t) => ({ ...e, rank: t + 1 })) };
    }, [t, d, l, r]);
}
var tl = l(518477),
    tn = l(870087);
function ti(e) {
    let {
            guildId: t,
            entry: l,
            stat: n,
            games: a,
            isCurrentUser: r,
            shouldDimForCurrentUser: d,
            isFloating: o = !1,
            rowRef: c,
            onClick: u,
            metricWidth: m,
        } = e,
        x = e5(t, l),
        f = l.application_ids[0],
        h = null != f ? eh(a, f) : void 0,
        g = l.user_id,
        p = s.useCallback(() => {
            (u?.("row"),
                (0, eO.openUserProfileModal)({
                    userId: g,
                    guildId: t,
                    tabSection: tl.RP.ACTIVITY,
                    scrollTarget: tl.bk.RECENT_ACTIVITY,
                }));
        }, [u, g, t]);
    return (0, i.jsxs)("div", {
        ref: c,
        "aria-hidden": o,
        inert: o,
        className: j()(tn.nM, { [tn.Bh]: r && !o, [tn.lR]: d }),
        children: [
            (0, i.jsx)(ts, {
                guildId: t,
                entry: l,
                identity: x,
                lastPlayedGame: h,
                onClick: o ? void 0 : () => u?.("row"),
            }),
            (0, i.jsx)(td, { entry: l, stat: n, width: m, onClick: o ? void 0 : p }),
            (0, i.jsx)(tg, {
                applicationIds: l.application_ids,
                applicationCount: l.application_count,
                games: a,
                onOpenActivity: o ? void 0 : p,
                onTrackClick: () => u?.("row_game"),
            }),
        ],
    });
}
function ts(e) {
    let { guildId: t, entry: l, identity: n, lastPlayedGame: s, onClick: a } = e,
        r = e7(l.user_id),
        d = null != r,
        c = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(ta, { rank: l.rank }),
                d
                    ? (0, i.jsx)("span", {
                          className: tn.gt,
                          children:
                              "blocked" === r
                                  ? (0, i.jsx)(eL.DenyIcon, {
                                        size: "xs",
                                        color: o.A.colors.ICON_SUBTLE,
                                        "aria-hidden": !0,
                                    })
                                  : (0, i.jsx)(eG.EyeSlashIcon, {
                                        size: "xs",
                                        color: o.A.colors.ICON_SUBTLE,
                                        "aria-hidden": !0,
                                    }),
                      })
                    : (0, i.jsx)(P.eu, {
                          size: B._3.SIZE_32,
                          src: n.user?.getAvatarURL(t, (0, B.FT)(B._3.SIZE_32)) ?? void 0,
                          className: tn.my,
                          "aria-hidden": !0,
                      }),
                (0, i.jsxs)("div", {
                    className: tn.Dc,
                    children: [
                        (0, i.jsx)(y.D, {
                            variant: "heading-xs/semibold",
                            color: d ? "text-subtle" : "text-default",
                            lineClamp: 1,
                            children:
                                null != r
                                    ? te(r)
                                    : (0, i.jsx)(F.g, {
                                          name: n.displayName,
                                          colorString: n.member?.colorString ?? null,
                                          colorStrings: n.roleColorStrings,
                                          displayNameStylesFont: n.displayNameStylesFont,
                                      }),
                        }),
                        !d &&
                            null != s &&
                            (0, i.jsx)(_.E, {
                                variant: "body-xs/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: C.intl.formatToPlainString(J.default.YuNVPY, { gameName: s.name }),
                            }),
                    ],
                }),
            ],
        }),
        { user: u } = n;
    return null == u || null == a
        ? (0, i.jsx)("div", { className: tn.D_, children: c })
        : (0, i.jsx)(G.D, {
              className: j()(tn.D_, tn.FB),
              onClick: () => {
                  (a(),
                      (0, eO.openUserProfileModal)({
                          userId: u.id,
                          guildId: t,
                          tabSection: tl.RP.ACTIVITY,
                          scrollTarget: tl.bk.RECENT_ACTIVITY,
                      }));
              },
              children: c,
          });
}
function ta(e) {
    let { rank: t } = e,
        l = C.intl.formatToPlainString(J.default.I4JiAQ, { rank: t });
    switch (t) {
        case 1:
            return (0, i.jsx)("div", { className: tn.Tm, children: (0, i.jsx)(eQ.t, { alt: l }) });
        case 2:
            return (0, i.jsx)("div", { className: tn.Tm, children: (0, i.jsx)(ew, { alt: l }) });
        case 3:
            return (0, i.jsx)("div", { className: tn.Tm, children: (0, i.jsx)(eM, { alt: l }) });
        default:
            return (0, i.jsxs)("div", {
                className: tn.mH,
                children: [
                    (0, i.jsx)(O.A, { children: l }),
                    (0, i.jsx)(_.E, {
                        variant: "body-sm/semibold",
                        color: "text-muted",
                        "aria-hidden": !0,
                        children: t,
                    }),
                ],
            });
    }
}
function tr(e) {
    let { stat: t } = e;
    switch (t) {
        case ev.RE.GAMING_LEADERBOARD_STAT_DAYS_PLAYED:
            return (0, i.jsx)(eX.CalendarIcon, { size: "xxs", color: o.A.colors.ICON_SUBTLE, "aria-hidden": !0 });
        case ev.RE.GAMING_LEADERBOARD_STAT_HOURS_PLAYED:
            return (0, i.jsx)(eJ.ClockIcon, { size: "xxs", color: o.A.colors.ICON_SUBTLE, "aria-hidden": !0 });
        case ev.RE.GAMING_LEADERBOARD_STAT_UNIQUE_GAMES_PLAYED:
            return (0, i.jsx)(e0.GameControllerIcon, { size: "xxs", color: o.A.colors.ICON_SUBTLE, "aria-hidden": !0 });
        default:
            return null;
    }
}
function td(e) {
    let { entry: t, stat: l, width: n, onClick: s } = e,
        { primary: a, secondary: r } = eH(t, l),
        d = tn.TH,
        o = null != n ? { width: n } : void 0,
        c = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: tn.bf,
                    children: [
                        (0, i.jsx)(tr, { stat: l }),
                        (0, i.jsx)(_.E, { variant: "body-sm/medium", color: "text-subtle", children: a }),
                    ],
                }),
                null != r && (0, i.jsx)(_.E, { variant: "body-xs/medium", color: "text-muted", children: r }),
            ],
        });
    return null == s
        ? (0, i.jsx)("div", { className: d, style: o, children: c })
        : (0, i.jsx)(G.D, {
              className: d,
              style: o,
              "aria-label": C.intl.string(J.default.o6mBdl),
              onClick: s,
              children: c,
          });
}
function to(e) {
    let { game: t, notched: l } = e;
    return (0, i.jsx)(e2.Ay, {
        mask: l ? e2.l8[24] : e2.Ay.Masks.SQUIRCLE,
        width: 24,
        height: 24,
        children:
            null != t.iconUrl
                ? (0, i.jsx)("img", { className: tn.Gt, src: t.iconUrl, alt: "", "aria-hidden": !0 })
                : (0, i.jsx)("span", { className: tn.ct, "aria-hidden": !0 }),
    });
}
function tc(e) {
    let { game: t, notched: l, onOpenActivity: n, onTrackClick: s } = e,
        a = (0, e6.A)({
            location: "GameIconButton",
            applicationId: t.id,
            source: e3.GameProfileSources.GuildSpaceLeaderboard,
        });
    return (0, i.jsx)(G.D, {
        className: tn.rO,
        "aria-label":
            null != a
                ? C.intl.formatToPlainString(C.t["8QLQB+"], { gameName: t.name })
                : C.intl.string(J.default.o6mBdl),
        onClick: () => {
            null == a ? n() : (s?.(), a());
        },
        children: (0, i.jsx)(to, { game: t, notched: l }),
    });
}
function tu(e, t) {
    let l = e.filter((e) => null != e.iconUrl || e.isLoading).slice(0, t > 3 ? 2 : 3),
        n = Math.max(0, t - l.length);
    return { visibleGames: l, overflowCount: n };
}
function tm(e) {
    let { count: t, onClick: l } = e,
        n = (0, i.jsx)(e2.Ay, {
            mask: e2.Ay.Masks.SQUIRCLE,
            width: 24,
            height: 24,
            children: (0, i.jsx)("div", {
                className: tn.p0,
                children: (0, i.jsx)(_.E, {
                    variant: "body-xs/semibold",
                    color: "text-subtle",
                    children: C.intl.formatToPlainString(J.default.JiMMEd, { count: t }),
                }),
            }),
        });
    return null != l
        ? (0, i.jsx)(G.D, { className: tn.rO, "aria-label": C.intl.string(J.default.o6mBdl), onClick: l, children: n })
        : (0, i.jsx)("span", { className: tn.rO, children: n });
}
function tx(e) {
    let { played: t, totalCount: l, interaction: n } = e,
        { visibleGames: s, overflowCount: a } = tu(t, l);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s.map((e, t) => {
                let l = a > 0 || t !== s.length - 1;
                return null != n
                    ? (0, i.jsx)(tc, { game: e, notched: l, ...n }, `${e.id}-${t}`)
                    : (0, i.jsx)(
                          "span",
                          { className: tn.rO, "aria-hidden": !0, children: (0, i.jsx)(to, { game: e, notched: l }) },
                          `${e.id}-${t}`,
                      );
            }),
            a > 0 ? (0, i.jsx)(tm, { count: a, onClick: n?.onOpenActivity }) : null,
        ],
    });
}
function tf(e) {
    let { played: t, totalCount: l } = e;
    return (0, i.jsx)("div", { className: tn.Nw, children: (0, i.jsx)(tx, { played: t, totalCount: l }) });
}
function th(e) {
    let { played: t, totalCount: l, children: n } = e,
        { visibleGames: s, overflowCount: a } = tu(t, l),
        r = Math.max(1, s.length + Number(a > 0));
    return (0, i.jsx)(e1.u, {
        body:
            0 === t.length
                ? C.intl.string(J.default["7CrlYb"])
                : 1 === t.length
                  ? C.intl.formatToPlainString(J.default.dbNpK0, { firstGame: t[0].name })
                  : 2 === t.length && 2 === l
                    ? C.intl.formatToPlainString(J.default.tqVg4M, { firstGame: t[0].name, secondGame: t[1].name })
                    : 3 === t.length && 3 === l
                      ? C.intl.formatToPlainString(J.default["7h8GUv"], {
                            firstGame: t[0].name,
                            secondGame: t[1].name,
                            thirdGame: t[2].name,
                        })
                      : C.intl.formatToPlainString(J.default.bxcrSz, {
                            firstGame: t[0].name,
                            secondGame: t[1].name,
                            otherCount: l - 2,
                        }),
        asset: s.length > 0 ? (0, i.jsx)(tf, { played: t, totalCount: l }) : void 0,
        assetSize: 24 * r - 5 * (r - 1),
        children: n,
    });
}
function tg(e) {
    let { applicationIds: t, applicationCount: l, games: n, onOpenActivity: s, onTrackClick: a } = e,
        r = eg(n, t);
    return null == s
        ? (0, i.jsx)("div", { className: tn.ag, children: (0, i.jsx)(tf, { played: r, totalCount: l }) })
        : (0, i.jsx)("div", {
              className: tn.ag,
              children: (0, i.jsx)(th, {
                  played: r,
                  totalCount: l,
                  children: (0, i.jsx)("div", {
                      className: j()(tn.Nw, tn.Dz),
                      children: (0, i.jsx)(tx, {
                          played: r,
                          totalCount: l,
                          interaction: { onOpenActivity: s, onTrackClick: a },
                      }),
                  }),
              }),
          });
}
let tp = "/assets/df4c2af7174fe116.png",
    tj = l.p + "ed4a4098f461e855.webm",
    tv = l.p + "ba010552067644bd.mp4";
function tb(e) {
    let { guildId: t, entries: l, stat: n, games: s, currentUserEntry: a, currentUserPillarRef: r, onClick: d } = e,
        o = [eW.HC, eW.th, eW.Ou];
    return (0, i.jsxs)("div", {
        className: eW.pI,
        role: "list",
        "aria-label": C.intl.string(J.default.wKXLfQ),
        children: [
            (0, i.jsx)(t_, {}),
            l.map((e, l) =>
                (0, i.jsx)(
                    tN,
                    {
                        guildId: t,
                        entry: e,
                        place: l + 1,
                        columnClassName: o[l],
                        stat: n,
                        games: s,
                        isCurrentUser: e === a,
                        currentUserPillarRef: e === a ? r : void 0,
                        onClick: d,
                    },
                    e.rank,
                ),
            ),
        ],
    });
}
function t_() {
    let e = (0, M.bG)([et.Ay], () => et.Ay.useReducedMotion),
        t = (0, eP.TM)();
    return (0, i.jsx)("div", {
        className: eW.Tp,
        "aria-hidden": !0,
        children: e
            ? (0, i.jsx)("img", { className: eW.je, src: tp, alt: "" })
            : (0, i.jsx)(eU.A, {
                  className: eW.je,
                  poster: tp,
                  autoPlay: !0,
                  loop: !0,
                  muted: !0,
                  playsInline: !0,
                  controls: !1,
                  disablePictureInPicture: !0,
                  children: (0, i.jsx)("source", { src: t ? tv : tj, type: t ? "video/mp4" : "video/webm" }),
              }),
    });
}
function tN(e) {
    let {
            guildId: t,
            entry: l,
            place: n,
            columnClassName: s,
            stat: a,
            games: r,
            isCurrentUser: d,
            currentUserPillarRef: c,
            onClick: u,
        } = e,
        m = eg(r, l.application_ids),
        x = e5(t, l),
        f = e7(l.user_id),
        h = null != f,
        { primary: g, secondaryShort: p } = eH(l, a),
        v = 1 === n ? B._3.SIZE_72 : B._3.SIZE_40,
        b =
            1 === n
                ? "/assets/607118ac1eb0343b.svg"
                : 2 === n
                  ? "/assets/cec3154aa136b491.svg"
                  : "/assets/2e0f6ee6b4671439.svg",
        N = 1 === n ? eS.b : 2 === n ? ew : eM,
        y = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(e$, { place: n, className: eW.Nr }),
                (0, i.jsxs)("div", {
                    className: j()(eW.Ux, { [eW.Oe]: null == p }),
                    children: [
                        (0, i.jsxs)("div", {
                            className: eW.R3,
                            children: [
                                h
                                    ? (0, i.jsx)("span", {
                                          className: eW.gt,
                                          children:
                                              "blocked" === f
                                                  ? (0, i.jsx)(eL.DenyIcon, {
                                                        size: 1 === n ? "md" : "sm",
                                                        color: o.A.colors.ICON_SUBTLE,
                                                        "aria-hidden": !0,
                                                    })
                                                  : (0, i.jsx)(eG.EyeSlashIcon, {
                                                        size: 1 === n ? "md" : "sm",
                                                        color: o.A.colors.ICON_SUBTLE,
                                                        "aria-hidden": !0,
                                                    }),
                                      })
                                    : (0, i.jsx)(P.eu, {
                                          size: v,
                                          className: eW.my,
                                          src: x.user?.getAvatarURL(t, (0, B.FT)(v)) ?? void 0,
                                          "aria-hidden": !0,
                                      }),
                                (0, i.jsx)("img", { className: eW.vj, src: b, alt: "", "aria-hidden": !0 }),
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: eW.WD,
                            children: [
                                (0, i.jsx)(_.E, {
                                    variant: "body-sm/semibold",
                                    color: h ? "text-subtle" : "text-default",
                                    lineClamp: 1,
                                    className: eW.IY,
                                    children:
                                        null != f
                                            ? te(f)
                                            : (0, i.jsx)(F.g, {
                                                  name: x.displayName,
                                                  colorString: x.member?.colorString ?? null,
                                                  colorStrings: x.roleColorStrings,
                                                  displayNameStylesFont: x.displayNameStylesFont,
                                              }),
                                }),
                                (0, i.jsx)(th, {
                                    played: m,
                                    totalCount: l.application_count,
                                    children: (0, i.jsxs)("div", {
                                        className: eW.c_,
                                        children: [
                                            (0, i.jsx)(_.E, {
                                                variant: "body-xs/medium",
                                                color: "text-default",
                                                lineClamp: 1,
                                                className: eW.p,
                                                children: g,
                                            }),
                                            null != p &&
                                                (0, i.jsx)(_.E, {
                                                    variant: "body-xs/medium",
                                                    color: "text-muted",
                                                    lineClamp: 1,
                                                    className: eW.p,
                                                    children: p,
                                                }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, i.jsx)(N, {
                    className: eW.dR,
                    width: 24,
                    height: 24,
                    alt: C.intl.formatToPlainString(J.default.I4JiAQ, { rank: n }),
                }),
            ],
        }),
        { user: A } = x;
    return (0, i.jsx)("div", {
        className: s,
        role: "listitem",
        ref: d ? c : void 0,
        children: (0, i.jsx)(G.D, {
            className: eW.fs,
            tabIndex: null != A ? 0 : -1,
            "aria-disabled": null == A,
            onClick:
                null != A
                    ? () => {
                          (u?.(),
                              (0, eO.openUserProfileModal)({
                                  userId: A.id,
                                  guildId: t,
                                  tabSection: tl.RP.ACTIVITY,
                                  scrollTarget: tl.bk.RECENT_ACTIVITY,
                              }));
                      }
                    : void 0,
            children: y,
        }),
    });
}
var ty = l(652215),
    tA = l(219047);
function tI(e) {
    let { guildId: t, data: l, inModal: n = !1, column: a, disabled: r = !1 } = e,
        { stat: d, entries: o } = l,
        c = (0, M.bG)([Y.default], () => Y.default.getCurrentUser()?.id),
        u = s.useMemo(() => o.find((e) => e.user_id === c) ?? null, [o, c]),
        m = s.useMemo(() => {
            let e = o.slice(0, 20);
            return null == u || e.includes(u) ? e : [...e, u];
        }, [o, u]),
        x = s.useMemo(() => Array.from(new Set(m.map((e) => e.user_id))), [m]);
    (0, W.k6)(t, x);
    let f = ey(d),
        g = ef(s.useMemo(() => Array.from(new Set(m.flatMap((e) => e.application_ids))), [m])),
        p = eb(l),
        v = eN(l),
        b = "podium" === v,
        _ = w({ expanded: n, column: a }),
        N = [m[0], m[1], m[2]],
        y = s.useMemo(() => (b ? m.slice(N.length) : m), [b, m, N.length]),
        A = b && null != u && N.includes(u),
        { scrollerRef: I, scrollerNode: E, userRowRef: k, floatingRowPosition: T, scrollToUserRow: R } = el(),
        D = (function (e) {
            let [t, l] = s.useState(!1);
            return (
                s.useEffect(() => {
                    if (null == e) return;
                    function t() {
                        l(0 !== e.clientHeight && e.scrollHeight - e.scrollTop - e.clientHeight <= 1);
                    }
                    (t(), e.addEventListener("scroll", t, { passive: !0 }));
                    let n = new ResizeObserver(t);
                    return (
                        n.observe(e),
                        () => {
                            (e.removeEventListener("scroll", t), n.disconnect());
                        }
                    );
                }, [e]),
                t
            );
        })(E),
        U = null == u && null != c,
        O = !A && null != u && null != T,
        P = y.length > 0 ? y : m,
        { metricMeasureRef: B, metricWidth: F } = (function () {
            let [e, t] = s.useState(null),
                [l, n] = s.useState(null);
            return (
                s.useEffect(() => {
                    if (null == e) return;
                    let t = new ResizeObserver((e) => {
                        let [t] = e;
                        null != t && n(Math.ceil(t.borderBoxSize[0]?.inlineSize ?? t.contentRect.width));
                    });
                    return (t.observe(e), () => t.disconnect());
                }, [e]),
                { metricMeasureRef: t, metricWidth: l }
            );
        })(),
        z = (0, i.jsx)("div", {
            ref: B,
            className: tA.V$,
            "aria-hidden": !0,
            children: P.map((e) => (0, i.jsx)(td, { entry: e, stat: d }, e.user_id)),
        });
    !(function (e) {
        let {
                guildId: t,
                leaderboardLength: l,
                leaderboardState: n,
                leaderboardView: i,
                metric: a,
                isAtEnd: r,
                isEmpty: d,
                disabled: o = !1,
            } = e,
            c = s.useRef(null),
            u = `${t}:${l}:${n}:${i}:${a}`,
            m = s.useCallback(() => {
                c.current !== u &&
                    ((c.current = u),
                    h.default.track(ty.HAw.LEADERBOARD_END_IMPRESSION, {
                        guild_id: t,
                        leaderboard_length: l,
                        leaderboard_state: n,
                        leaderboard_view: i,
                        metric: a,
                    }));
            }, [t, u, l, n, i, a]);
        s.useEffect(() => {
            !o && (d || r) && m();
        }, [o, d, r, m]);
    })({
        guildId: t,
        leaderboardLength: p ? 0 : m.length,
        leaderboardState: v,
        leaderboardView: _,
        metric: f,
        isAtEnd: D,
        isEmpty: p,
        disabled: r,
    });
    let H = s.useCallback(
            (e) => {
                r ||
                    h.default.track(ty.HAw.LEADERBOARD_CLICK, {
                        location: e,
                        guild_id: t,
                        leaderboard_state: v,
                        leaderboard_view: _,
                        metric: f,
                    });
            },
            [t, v, _, f, r],
        ),
        $ = s.useCallback(
            (e) => {
                let l = e === u;
                return (0, i.jsx)(
                    ti,
                    {
                        guildId: t,
                        entry: e,
                        stat: d,
                        games: g,
                        isCurrentUser: l,
                        shouldDimForCurrentUser: l && O,
                        rowRef: l ? k : void 0,
                        onClick: H,
                        metricWidth: F ?? void 0,
                    },
                    `${e.rank}-${e.user_id}`,
                );
            },
            [O, u, g, t, d, k, H, F],
        );
    return p
        ? (0, i.jsx)("div", {
              className: tA.Cm,
              children: (0, i.jsx)(eE, { guildId: t, onActivitySharingClick: () => H("activity_sharing") }),
          })
        : null == F
          ? (0, i.jsxs)("div", { className: tA.rf, children: [z, (0, i.jsx)(S, {})] })
          : (0, i.jsxs)("div", {
                className: tA.rf,
                children: [
                    z,
                    (0, i.jsxs)("div", {
                        className: tA.SY,
                        children: [
                            (0, i.jsxs)(L.Ip, {
                                fade: !0,
                                className: j()(tA.p_, { [tA.zE]: n, [tA.Ng]: U }),
                                ref: I,
                                children: [
                                    b &&
                                        (0, i.jsxs)("div", {
                                            className: tA.ZH,
                                            children: [
                                                (0, i.jsx)(tb, {
                                                    guildId: t,
                                                    entries: N,
                                                    stat: d,
                                                    games: g,
                                                    currentUserEntry: u,
                                                    currentUserPillarRef: k,
                                                    onClick: () => H("podium"),
                                                }),
                                                (0, i.jsx)("div", {
                                                    className: tA.vG,
                                                    "aria-hidden": !0,
                                                    inert: !0,
                                                    children: N.map((e) =>
                                                        (0, i.jsx)(
                                                            "div",
                                                            {
                                                                className: tA.iS,
                                                                children: (0, i.jsx)(ti, {
                                                                    guildId: t,
                                                                    entry: e,
                                                                    stat: d,
                                                                    games: g,
                                                                    isCurrentUser: e === u,
                                                                    shouldDimForCurrentUser: !1,
                                                                }),
                                                            },
                                                            e.user_id,
                                                        ),
                                                    ),
                                                }),
                                            ],
                                        }),
                                    y.map($),
                                ],
                            }),
                            O || (U && !D) ? (0, i.jsx)(Z, { position: "top" !== T || U ? "bottom" : "top" }) : null,
                            O &&
                                (0, i.jsx)(Q, {
                                    position: T,
                                    children: (0, i.jsx)(G.D, {
                                        className: tA.Po,
                                        "aria-label": C.intl.string(J.default.d0Z8kd),
                                        onClick: R,
                                        children: (0, i.jsx)(ti, {
                                            guildId: t,
                                            entry: u,
                                            stat: d,
                                            games: g,
                                            isCurrentUser: !0,
                                            shouldDimForCurrentUser: !1,
                                            isFloating: !0,
                                            onClick: H,
                                            metricWidth: F ?? void 0,
                                        }),
                                    }),
                                }),
                            U && (0, i.jsx)(tE, { guildId: t, onActivitySharingClick: () => H("activity_sharing") }),
                        ],
                    }),
                    (0, i.jsx)(tC, { computedAt: l.computed_at, inModal: n }),
                ],
            });
}
function tC(e) {
    let { computedAt: t, inModal: l } = e,
        n = (0, i.jsxs)("div", {
            className: tA.z8,
            children: [
                (0, i.jsx)(U.RefreshIcon, { size: "xxs", color: o.A.colors.ICON_SUBTLE, "aria-hidden": !0 }),
                (0, i.jsx)(_.E, {
                    variant: "body-xs/medium",
                    color: "text-subtle",
                    children: C.intl.string(J.default["/nma+a"]),
                }),
            ],
        });
    return null == t
        ? (0, i.jsx)("div", { className: tA.qr, children: n })
        : (0, i.jsx)("div", {
              className: j()(tA.qr, { [tA.zE]: l }),
              tabIndex: 0,
              children: (0, i.jsx)(m.m, {
                  text: C.intl.formatToPlainString(J.default["1bt50t"], {
                      timestamp: (0, V.mk)(new Date(t)).toLowerCase(),
                  }),
                  position: "bottom",
                  children: n,
              }),
          });
}
function tE(e) {
    let { guildId: t, onActivitySharingClick: l } = e,
        { requirement: n } = (0, X.T4)(t),
        a = null == n ? null : { requirement: n, ...ee(n, "leaderboard") },
        r = (0, M.bG)([K.A], () => K.A.getStatus() === ty.clD.INVISIBLE),
        d = C.intl.string(J.default.toxuHd),
        c = !1;
    null != a ? (d = a.body) : r && ((d = C.intl.string(J.default.PTDDhW)), (c = !0));
    let [u] = s.useState(null != a),
        [m] = s.useState(c),
        x = null == a && !c && u,
        f = null == a && !c && m;
    f ? (d = C.intl.string(J.default.cgRADC)) : x && (d = C.intl.string(J.default.dqYuni));
    let {
        user: h,
        member: g,
        name: p,
        roleColorStrings: j,
        displayNameStylesFont: v,
    } = er(
        t,
        (0, M.bG)([Y.default], () => Y.default.getCurrentUser()?.id ?? ""),
    );
    return null == h
        ? null
        : (0, i.jsxs)("div", {
              className: tA.Xx,
              children: [
                  (0, i.jsxs)("div", {
                      className: tA.kd,
                      children: [
                          (0, i.jsxs)("div", {
                              className: tA.nk,
                              children: [
                                  (0, i.jsx)(O.A, { children: C.intl.string(J.default["oHdW+u"]) }),
                                  (0, i.jsx)(_.E, {
                                      variant: "body-sm/semibold",
                                      color: "text-muted",
                                      "aria-hidden": !0,
                                      children: "?",
                                  }),
                              ],
                          }),
                          (0, i.jsx)(P.eu, {
                              size: B._3.SIZE_32,
                              src: h.getAvatarURL(t, (0, B.FT)(B._3.SIZE_32)) ?? void 0,
                              className: tA.SA,
                              "aria-hidden": !0,
                              status: r ? ty.clD.INVISIBLE : void 0,
                          }),
                          (0, i.jsxs)("div", {
                              className: tA.ko,
                              children: [
                                  (0, i.jsx)(y.D, {
                                      variant: "heading-xs/semibold",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: (0, i.jsx)(F.g, {
                                          name: p,
                                          colorString: g?.colorString ?? null,
                                          colorStrings: j,
                                          displayNameStylesFont: v,
                                      }),
                                  }),
                                  (0, i.jsxs)("div", {
                                      className: tA.LF,
                                      children: [
                                          x || f
                                              ? (0, i.jsx)(z.CheckmarkSmallIcon, {
                                                    size: "xs",
                                                    color: o.A.colors.ICON_FEEDBACK_POSITIVE,
                                                    "aria-hidden": !0,
                                                })
                                              : null,
                                          (0, i.jsx)(_.E, {
                                              variant: "body-xs/medium",
                                              color: "text-subtle",
                                              children: d,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  }),
                  null != a &&
                      (0, i.jsx)("div", {
                          className: tA.rl,
                          children: (0, i.jsx)(H.$, {
                              variant: "secondary",
                              size: "sm",
                              text: a.cta,
                              onClick: () => {
                                  (l(), eI(t, a.requirement, C.intl.string(J.default.PJn0ih)));
                              },
                          }),
                      }),
                  c &&
                      (0, i.jsx)(H.$, {
                          variant: "secondary",
                          size: "sm",
                          text: C.intl.string(C.t.fwPurU),
                          onClick: () => {
                              (0, $.A)({ nextStatus: ty.clD.ONLINE, prevStatus: ty.clD.INVISIBLE });
                          },
                      }),
              ],
          });
}
var tS = l(665260),
    tk = l(620632),
    tT = l(143129),
    tw = l(683071),
    tR = l(825484),
    tD = l(71393),
    tM = l(967198),
    tL = l(313627);
let tG = ty.ogj.SUPPRESS_GAMING_LEADERBOARD_NOTIFICATIONS;
var tU = l(234103),
    tO = l(20742),
    tP = l(253932),
    tB = l(515746);
function tF(e) {
    let { data: t } = e,
        l = (0, ej.K)(t.stat),
        {
            ended: n,
            endDate: a,
            badgeLabel: r,
        } = (function (e) {
            let t = (e + ep.A.Seconds.WEEK) * ep.A.Millis.SECOND,
                [l, n] = s.useState(() => Date.now()),
                i = t - l,
                a = i <= 0,
                r = i - (Math.ceil(i / ep.A.Millis.DAY) - 1) * ep.A.Millis.DAY;
            return (
                (0, e9.A)(() => n(Date.now()), a ? null : r),
                s.useMemo(
                    () => ({
                        ended: a,
                        endDate: new Date(t),
                        badgeLabel: a
                            ? C.intl.string(J.default["J8r/7L"])
                            : C.intl.formatToPlainString(J.default["PuaR+2"], { days: Math.ceil(i / ep.A.Millis.DAY) }),
                    }),
                    [a, t, i],
                )
            );
        })(t.week_start_ts),
        d = tP.PZ.useSetting(),
        o = 2 > (0, V.m_)(a, new Date()) ? (0, V.mk)(a, !1, d).toLowerCase() : (0, V.i$)(a, "L LT", d).toLowerCase(),
        c = n
            ? C.intl.format(J.default.kG9XmM, { endedAt: o, nextStatName: (0, ej.K)(t.next_stat).name })
            : C.intl.format(J.default["X+VLqi"], { statQuestion: l.question, endsAt: o });
    return (0, i.jsx)(e1.u, {
        title: l.name,
        body: c,
        position: "top",
        children: (0, i.jsx)("div", {
            className: j()(tB.qS, n ? tB.yM : tB.Qk),
            tabIndex: 0,
            children: (0, i.jsx)(_.E, {
                variant: "body-xs/semibold",
                color: n ? "text-muted" : "text-brand",
                children: r,
            }),
        }),
    });
}
function tz(e) {
    let { onHoverEnd: t, segmentKey: l, enabled: n = !0 } = e,
        [i, a] = s.useState(null),
        r = s.useRef(null),
        d = s.useRef(t),
        o = s.useRef(l),
        c = s.useCallback((e) => {
            let t = r.current;
            if (null == t) return;
            r.current = null;
            let l = Date.now() - t;
            l < 250 || d.current({ duration: Math.round(l) / 1e3, flush: e });
        }, []);
    return (
        s.useEffect(() => {
            (o.current !== l && null != r.current && (c(!1), (r.current = Date.now())),
                (o.current = l),
                (d.current = t));
        }, [l, t, c]),
        s.useEffect(() => {
            if (null != i && n)
                return (
                    i.addEventListener("mouseenter", e),
                    i.addEventListener("mouseleave", t),
                    window.addEventListener("blur", l),
                    document.addEventListener("visibilitychange", s),
                    window.addEventListener("pagehide", a),
                    () => {
                        (i.removeEventListener("mouseenter", e),
                            i.removeEventListener("mouseleave", t),
                            window.removeEventListener("blur", l),
                            document.removeEventListener("visibilitychange", s),
                            window.removeEventListener("pagehide", a),
                            c(!0));
                    }
                );
            function e() {
                r.current = Date.now();
            }
            function t() {
                c(!1);
            }
            function l() {
                c(!1);
            }
            function s() {
                "hidden" === document.visibilityState && c(!0);
            }
            function a() {
                c(!0);
            }
        }, [i, n, c]),
        s.useCallback((e) => {
            a(e);
        }, [])
    );
}
function tH(e) {
    let { guildId: t, data: l, expanded: n, column: i, enabled: a } = e;
    return tz({
        onHoverEnd: s.useCallback(
            (e) => {
                let { duration: s, flush: a } = e;
                null != l &&
                    h.default.track(
                        ty.HAw.LEADERBOARD_HOVER,
                        {
                            guild_id: t,
                            duration: s,
                            leaderboard_state: eN(l),
                            leaderboard_view: w({ expanded: n, column: i }),
                            metric: ey(l.stat),
                        },
                        { flush: a },
                    );
            },
            [t, l, n, i],
        ),
        enabled: a,
    });
}
var tW = l(460614);
function t$(e) {
    let { guildId: t, data: l, modalProps: n } = e,
        s = tt(t, l),
        a = tH({ guildId: t, data: s, expanded: !0 });
    return null == s
        ? null
        : (0, i.jsx)(tU.d, {
              size: "lg",
              "aria-label": e_(s),
              ...n,
              children: (0, i.jsxs)("div", {
                  ref: a,
                  children: [
                      (0, i.jsxs)("div", {
                          className: tW.wx,
                          children: [
                              (0, i.jsxs)("div", {
                                  className: tW.LD,
                                  children: [
                                      (0, i.jsx)(u.TrophyIcon, {
                                          size: "xs",
                                          color: o.A.colors.ICON_SUBTLE,
                                          "aria-hidden": !0,
                                      }),
                                      (0, i.jsx)(y.D, {
                                          variant: "heading-xs/medium",
                                          className: tW.DD,
                                          children: e_(s),
                                      }),
                                      (0, i.jsx)(tF, { data: s }),
                                  ],
                              }),
                              (0, i.jsx)(tO.s_, {}),
                          ],
                      }),
                      (0, i.jsx)("div", {
                          className: tW.rf,
                          children: (0, i.jsx)(tI, { guildId: t, data: s, inModal: !0 }),
                      }),
                  ],
              }),
          });
}
var tK = l(452027),
    tY = l(103557),
    tV = l(95477),
    tq = l(241326),
    tZ = l(2553),
    tQ = l(405810),
    tX = l(488428),
    tJ = l(776231);
let t0 = (0, eP.cy)();
function t1(e, t, l) {
    let n = l.startsWith("a_"),
        i = n ? (t0 ? "webp" : "gif") : t0 ? "webp" : "jpg",
        { CDN_HOST: s, API_ENDPOINT: a } = window.GLOBAL_ENV,
        r = ty.Rsh.GUILD_SPACE_IMAGE_TEXT_WIDGET_IMAGE(e, t, l, i),
        d = null != s ? `https://${s}${r}` : location.protocol + a + r,
        o = { size: (0, tJ.kr)(500 * (0, tJ.mZ)()) };
    return ("jpg" === i && (o.quality = "lossless"), "webp" === i && n && (o.animated = !0), (d += `?${tX.As(o)}`));
}
var t2 = l(868602);
function t3(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/1c5d5dd760fa15de3c2ad23c6b191aa9fd5eefde3c29367503b5d90af485a3e3.svg",
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var t6 = l(22231),
    t9 = l(445187);
function t4(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/d561fd91d87017743133e6f7c82388345a8938aa2434a28cc42077d126076514.svg",
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var t8 = l(770178),
    t5 = l(104171),
    t7 = l(619019),
    le = l(165862),
    lt = l(477782),
    ll = l(950305),
    ln = l(265872),
    li = l(966327),
    ls = l(10974),
    la = l(427262);
l(347661);
var lr = l(948852),
    ld = l(365611);
function lo(e) {
    let { guildId: t, applicationId: l, userIds: n, totalUsers: a, gameName: r } = e,
        d = s.useRef(null),
        c = (0, M.yK)([e8.A], () => n.filter((e) => !e8.A.isBlockedOrIgnored(e)).slice(0, 5), [n]),
        u = (0, M.yK)([Y.default], () => c.map((e) => Y.default.getUser(e)).filter(em.Vq), [c]),
        m = (0, M.cf)(
            [es.Ay],
            () => {
                let e = {};
                for (let l of u) e[l.id] = es.Ay.getNick(t, l.id) ?? la.Ay.getName(l);
                return e;
            },
            [t, u],
        ),
        x = Math.max(0, a - u.length),
        f = C.intl.formatToPlainString(J.default["XaT+x0"], { count: a, gameName: r }),
        h = C.intl.formatToPlainString(C.t.F6iMs4, { count: x }),
        g = s.useCallback(
            (e) => {
                let { closePopout: n } = e;
                return (0, i.jsxs)(le.W, {
                    navId: `popular-games-players-${l}`,
                    "aria-label": f,
                    onClose: n,
                    onSelect: void 0,
                    children: [
                        u.map((e) =>
                            (0, i.jsx)(
                                lt.Dr,
                                {
                                    id: e.id,
                                    label: m[e.id],
                                    leadingAccessory: {
                                        type: "avatar",
                                        src: e.getAvatarURL(t, (0, B.FT)(B._3.SIZE_24)),
                                    },
                                    iconLeft: () =>
                                        (0, i.jsx)(li.A, {
                                            user: e,
                                            size: B._3.SIZE_20,
                                            guildId: t,
                                            "aria-hidden": !0,
                                        }),
                                    action: () => (0, eO.openUserProfileModal)({ userId: e.id, guildId: t }),
                                },
                                e.id,
                            ),
                        ),
                        x > 0 ? (0, i.jsx)(lt.Dr, { id: `${l}-overflow`, label: h, disabled: !0 }) : null,
                    ],
                });
            },
            [l, t, f, m, x, h, u],
        ),
        p = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(ll.UserIcon, {
                    size: "custom",
                    width: 14,
                    height: 14,
                    color: o.A.colors.ICON_SUBTLE,
                    "aria-hidden": !0,
                }),
                (0, i.jsx)(_.E, {
                    tag: "span",
                    className: lr.Rd,
                    variant: "body-sm/medium",
                    color: "text-subtle",
                    children: a,
                }),
            ],
        });
    return 0 === u.length
        ? (0, i.jsx)("div", { className: lr.Fk, role: "img", "aria-label": f, children: p })
        : (0, i.jsx)(ln.Y, {
              targetElementRef: d,
              position: "bottom",
              align: "left",
              renderPopout: g,
              children: (e) =>
                  (0, i.jsx)(G.D, { innerRef: d, className: j()(lr.Fk, lr.r6), ...e, "aria-label": f, children: p }),
          });
}
function lc(e) {
    let { guildId: t, entry: l, games: n, onClick: s } = e,
        { name: a, coverUrl: r, coverFallbackIconUrl: d, isLoading: o } = eh(n, l.application_id),
        c = (0, e6.A)({
            location: "PopularGamesGameCard",
            applicationId: l.application_id,
            source: e3.GameProfileSources.GuildSpacePopularGames,
            trackEntryPointImpression: !0,
        }),
        u = null != c;
    if (o)
        return (0, i.jsx)("div", {
            className: lr.Nr,
            role: "listitem",
            children: (0, i.jsx)("div", { className: ld.mD }),
        });
    let x = (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(m.m, {
                text: a,
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    className: j()(ld.PY, { [ld.vk]: u, [ld.iL]: u && (null != r || null != d) }),
                    children: (0, i.jsx)(ls.R, { imageSrc: r, iconSrc: d, gameName: a }),
                }),
            }),
            (0, i.jsx)(_.E, { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, children: a }),
        ],
    });
    return (0, i.jsxs)("div", {
        className: lr.Nr,
        role: "listitem",
        children: [
            u
                ? (0, i.jsx)(G.D, {
                      className: j()(lr.LO, lr.vk),
                      onClick: () => {
                          (c(), s());
                      },
                      "aria-label": C.intl.formatToPlainString(C.t["8QLQB+"], { gameName: a }),
                      children: x,
                  })
                : (0, i.jsx)("div", { className: lr.LO, children: x }),
            (0, i.jsx)(lo, {
                guildId: t,
                applicationId: l.application_id,
                userIds: l.user_ids,
                totalUsers: l.total_users,
                gameName: a,
            }),
        ],
    });
}
function lu(e) {
    return 0 === e.games.length || e.total_users < 3;
}
function lm(e) {
    return lu(e) ? "empty_state" : "regular";
}
var lx = l(478566),
    lf = l(560328);
function lh(e) {
    let { guildId: t, requirement: l, onClick: n } = e;
    return (0, i.jsx)(T, {
        className: lf.p$,
        illustration: t4,
        title: C.intl.string(J.default.ULK65a),
        body: C.intl.format(null != l ? J.default.JDAHQV : J.default.LeSGal, { memberCount: 3 }),
        action:
            null != l
                ? (0, i.jsx)(H.$, {
                      variant: "secondary",
                      size: "sm",
                      text: C.intl.string(J.default.A4ZMJL),
                      onClick: () => {
                          (n(), eI(t, l, C.intl.string(J.default.e7pD5m)));
                      },
                  })
                : null,
    });
}
function lg(e) {
    let { guildId: t, requirement: l, onClick: n } = e,
        s = ee(l, "popular_games");
    return (0, i.jsxs)("div", {
        className: lf.UX,
        children: [
            (0, i.jsxs)("div", {
                className: lf.tD,
                children: [
                    (0, i.jsx)(y.D, {
                        variant: "heading-xs/semibold",
                        color: "text-default",
                        lineClamp: 1,
                        children: C.intl.string(lx.default.WhdCGP),
                    }),
                    (0, i.jsx)(_.E, {
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        lineClamp: 2,
                        children: s.body,
                    }),
                ],
            }),
            (0, i.jsx)(H.$, {
                variant: "secondary",
                size: "sm",
                text: s.cta,
                onClick: () => {
                    (n(), eI(t, l, C.intl.string(J.default.e7pD5m)));
                },
            }),
        ],
    });
}
function lp(e) {
    let { guildId: t, user: l } = e,
        n = ea.Ay.useName(t, void 0, l);
    return (0, i.jsx)(m.m, {
        text: n,
        ariaHidden: !0,
        children: (0, i.jsx)("span", {
            role: "img",
            "aria-label": n,
            children: (0, i.jsx)(P.eu, {
                src: l.getAvatarURL(t, (0, B.FT)(B._3.SIZE_24)),
                size: B._3.SIZE_24,
                "aria-hidden": !0,
            }),
        }),
    });
}
function lj(e) {
    let { guildId: t, memberIds: l, totalUsers: n, totalGames: s, isCompact: a } = e,
        r = a ? 2 : 4,
        d = (0, M.yK)(
            [e8.A, Y.default],
            () =>
                l
                    .filter((e) => !e8.A.isBlockedOrIgnored(e))
                    .map((e) => Y.default.getUser(e))
                    .filter(em.Vq)
                    .slice(0, r),
            [l, r],
        ),
        o = n - d.length;
    return (0, i.jsxs)("div", {
        className: lf.qr,
        children: [
            (0, i.jsx)(_.E, {
                className: lf.z,
                variant: "body-xs/normal",
                color: "text-muted",
                lineClamp: 1,
                children: C.intl.format(J.default.ED2GDQ, { memberCount: n, gameCount: s }),
            }),
            d.length > 0 &&
                (0, i.jsx)("div", {
                    className: lf.WM,
                    children: (0, i.jsx)(t5.Ay, {
                        users: d,
                        guildId: t,
                        size: t5.DN.SIZE_24,
                        max: d.length,
                        renderUser: function (e) {
                            return e instanceof t7.A ? (0, i.jsx)(lp, { guildId: t, user: e }) : null;
                        },
                        count: n,
                        hideMoreUsers: o <= 0,
                        renderMoreUsers: () =>
                            (0, i.jsx)("span", {
                                className: lf.ju,
                                children: (0, i.jsx)(_.E, {
                                    tag: "span",
                                    variant: "body-xs/semibold",
                                    color: "text-subtle",
                                    children: C.intl.formatToPlainString(J.default.G5PLYW, { count: o }),
                                }),
                            }),
                    }),
                }),
        ],
    });
}
function lv(e) {
    let { guildId: t, data: l, title: n, column: a, disabled: r } = e,
        {
            ref: d,
            visibleCount: o,
            isCompact: c,
        } = (function () {
            let e = s.useRef(null),
                [t, l] = s.useState({ visibleCount: 5, isCompact: !1 }),
                n = s.useCallback((e) => {
                    let { width: t } = e.contentRect,
                        n = Math.max(1, Math.min(5, Math.floor((t - 32 + 12) / 108))),
                        i = t < 480;
                    l((e) => (e.visibleCount === n && e.isCompact === i ? e : { visibleCount: n, isCompact: i }));
                }, []);
            return ((0, t8.g)(e, n, [], { fireOnMount: !0 }), { ref: e, ...t });
        })(),
        { requirement: u } = (0, X.T4)(t),
        m = lu(l),
        x = s.useMemo(() => (m ? [] : l.user_ids), [m, l.user_ids]);
    (0, W.k6)(t, x);
    let f = s.useMemo(() => l.games.map((e) => e.application_id), [l.games]),
        g = ef(f),
        p = s.useMemo(() => f.map((e) => g.get(e)?.coverUrl).find(em.Vq) ?? null, [g, f]),
        j = s.useMemo(() => ({ "--custom-popular-games-columns": o }), [o]),
        v = s.useCallback(
            (e) => {
                r ||
                    h.default.track(ty.HAw.POPULAR_GAMES_CLICK, {
                        location: e,
                        guild_id: t,
                        popular_games_state: lm(l),
                        popular_games_view: w({ expanded: !1, column: a }),
                    });
            },
            [r, t, l, a],
        ),
        b = null;
    return (
        (b = m
            ? (0, i.jsx)(lh, { guildId: t, requirement: u, onClick: () => v("activity_sharing") })
            : (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsxs)("div", {
                          className: lf.Qs,
                          children: [
                              null != p
                                  ? (0, i.jsx)("div", {
                                        className: lf.G,
                                        children: (0, i.jsx)("img", { className: lf.LZ, src: p, alt: "" }),
                                    })
                                  : null,
                              (0, i.jsx)("div", {
                                  className: lf.ag,
                                  role: "list",
                                  "aria-label": n,
                                  style: j,
                                  children: l.games
                                      .slice(0, o)
                                      .map((e) =>
                                          (0, i.jsx)(
                                              lc,
                                              { guildId: t, entry: e, games: g, onClick: () => v("game") },
                                              e.application_id,
                                          ),
                                      ),
                              }),
                          ],
                      }),
                      (0, i.jsxs)("div", {
                          className: lf.sQ,
                          children: [
                              null != u &&
                                  (0, i.jsx)(lg, { guildId: t, requirement: u, onClick: () => v("activity_sharing") }),
                              (0, i.jsx)(lj, {
                                  guildId: t,
                                  memberIds: x,
                                  totalUsers: l.total_users,
                                  totalGames: l.total_games,
                                  isCompact: c,
                              }),
                          ],
                      }),
                  ],
              })),
        (0, i.jsx)("div", { className: lf.rf, ref: d, children: b })
    );
}
function lb(e) {
    return e.default_title ?? C.intl.string(J.default.GZsvDx);
}
var l_ = l(612324),
    lN = l(109487),
    ly = l(650583),
    lA = l(684343);
function lI(e) {
    let { label: t, tabs: l, selectedId: n, panelId: a, getTabId: r, onSelect: d } = e,
        o = s.useCallback((e) => {
            let t,
                l = e.currentTarget,
                n = l.closest('[role="tablist"]');
            if (null == n) return;
            let i = Array.from(n.querySelectorAll('[role="tab"]')),
                s = i.indexOf(l);
            if (-1 !== s && 0 !== i.length) {
                switch (e.key) {
                    case ly.dh.ARROW_RIGHT:
                    case ly.dh.ARROW_DOWN:
                        t = (s + 1) % i.length;
                        break;
                    case ly.dh.ARROW_LEFT:
                    case ly.dh.ARROW_UP:
                        t = (s - 1 + i.length) % i.length;
                        break;
                    case ly.dh.HOME:
                        t = 0;
                        break;
                    case ly.dh.END:
                        t = i.length - 1;
                        break;
                    default:
                        return;
                }
                (e.preventDefault(), i[t]?.focus());
            }
        }, []);
    return (0, i.jsx)("div", {
        className: lA.vR,
        role: "tablist",
        "aria-label": t,
        children: l.map((e) => {
            let t = e.id === n;
            return (0, i.jsx)(
                "button",
                {
                    type: "button",
                    role: "tab",
                    id: r(e.id),
                    className: lA.Mf,
                    "aria-selected": t,
                    "aria-controls": a,
                    tabIndex: t ? 0 : -1,
                    onClick: () => d(e.id),
                    onKeyDown: o,
                    children: (0, i.jsx)(_.E, {
                        className: lA.Pf,
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "none",
                        children: e.label,
                    }),
                },
                e.id,
            );
        }),
    });
}
var lC = (((n = {}).TOP_SONGS = "top_songs"), (n.TOP_ARTISTS = "top_artists"), (n.TOP_LISTENERS = "top_listeners"), n);
let lE = ["top_songs", "top_artists", "top_listeners"];
function lS(e) {
    return 1 > e.ranked_songs.reduce((e, t) => e + t.plays, 0);
}
function lk(e) {
    return e.top_listeners.length < 2;
}
function lT(e, t) {
    return lS(e) || ("top_listeners" === t && lk(e)) ? "empty_state" : "populated";
}
function lw(e) {
    return e ? "compact" : "regular";
}
function lR(e) {
    switch (e) {
        case "top_songs":
            return C.intl.string(J.default.KgeEtx);
        case "top_artists":
            return C.intl.string(J.default.RYxWTS);
        case "top_listeners":
            return C.intl.string(J.default.KO73KB);
    }
}
function lD(e, t) {
    return `popular-music-tab-${e}-${t}`;
}
function lM(e) {
    return `popular-music-panel-${e}`;
}
var lL = l(196765);
let lG = { view: "top_songs", isCompact: !1, selectedTrackId: null },
    lU = (0, lL.v)(() => ({ byWidgetId: {} }));
function lO(e, t) {
    lU.setState((l) => {
        let n = l.byWidgetId[e] ?? lG;
        return { byWidgetId: { ...l.byWidgetId, [e]: { ...n, ...t } } };
    });
}
function lP(e) {
    return lU((t) => t.byWidgetId[e]?.view ?? lG.view);
}
function lB(e) {
    return lU((t) => t.byWidgetId[e]?.isCompact ?? lG.isCompact);
}
function lF(e) {
    return lU((t) => t.byWidgetId[e]?.selectedTrackId ?? lG.selectedTrackId);
}
function lz(e) {
    let { guildId: t, data: l, view: n, isCompact: i, location: s } = e;
    h.default.track(ty.HAw.POPULAR_MUSIC_CLICK, {
        location: s,
        guild_id: t,
        popular_music_state: null != l ? lT(l, n) : null,
        popular_music_view: n,
        popular_music_layout: lw(i),
    });
}
function lH(e) {
    let { guildId: t, widgetId: l, data: n } = e,
        i = lP(l),
        a = lB(l);
    return s.useCallback((e) => lz({ guildId: t, data: n, view: i, isCompact: a, location: e }), [t, n, i, a]);
}
function lW(e) {
    let { guildId: t, widgetId: l, data: n, length: i, isAtEnd: a, disabled: r = !1 } = e,
        d = lP(l),
        o = lB(l),
        c = null != n ? lT(n, d) : null,
        u = lw(o),
        m = "empty_state" === c,
        x = s.useRef(null),
        f = `${t}:${i}:${c}:${d}:${u}`,
        g = s.useCallback(() => {
            x.current !== f &&
                ((x.current = f),
                h.default.track(ty.HAw.POPULAR_MUSIC_END_IMPRESSION, {
                    guild_id: t,
                    popular_music_length: m ? 0 : i,
                    popular_music_state: c,
                    popular_music_view: d,
                    popular_music_layout: u,
                }));
        }, [t, f, m, i, c, d, u]);
    s.useEffect(() => {
        !r && null != c && (m || a) && g();
    }, [r, c, m, a, g]);
}
function l$(e) {
    let [t, l] = s.useState(null),
        n = s.useCallback(
            (t) => {
                l((l) => (l?.contentKey === e && l.isAtEnd === t ? l : { contentKey: e, isAtEnd: t }));
            },
            [e],
        );
    return [t?.contentKey === e && t.isAtEnd, n];
}
var lK = l(59652),
    lY = l(991308),
    lV = l(28863),
    lq = l(148166),
    lZ = l(427209),
    lQ = l(294454),
    lX = l(605810);
function lJ(e) {
    let { target: t, tabIndex: n, onClick: s } = e;
    return (0, i.jsx)("div", {
        className: lX.ql,
        children: (0, i.jsx)(m.m, {
            text: C.intl.string(C.t.RDE0Sc),
            ariaHidden: !0,
            children: (0, i.jsx)(x.K, {
                icon: lZ.A,
                size: "sm",
                variant: "overlay-secondary",
                tabIndex: n,
                "aria-label": C.intl.string(C.t.Ej3B3Y),
                onClick: () => {
                    (s(),
                        (0, eA.mM)(
                            async () => {
                                let { default: e } = await Promise.all([
                                    l.e(325522),
                                    l.e(401317),
                                    l.e(790340),
                                    l.e(147119),
                                    l.e(107316),
                                    l.e(425292),
                                    l.e(209994),
                                    l.e(44141),
                                    l.e(552653),
                                    l.e(311580),
                                    l.e(174554),
                                    l.e(116815),
                                    l.e(813057),
                                    l.e(991625),
                                    l.e(230029),
                                    l.e(891089),
                                    l.e(728925),
                                    l.e(569603),
                                    l.e(196063),
                                    l.e(392028),
                                    l.e(124054),
                                    l.e(441674),
                                    l.e(152862),
                                    l.e(357900),
                                    l.e(148729),
                                    l.e(650195),
                                    l.e(589302),
                                    l.e(778082),
                                    l.e(67702),
                                    l.e(218544),
                                    l.e(31544),
                                    l.e(547859),
                                    l.e(303350),
                                    l.e(917587),
                                    l.e(166336),
                                    l.e(901992),
                                    l.e(505187),
                                    l.e(162182),
                                    l.e(860640),
                                    l.e(681801),
                                    l.e(85427),
                                    l.e(66149),
                                    l.e(996969),
                                    l.e(281342),
                                    l.e(967850),
                                    l.e(570385),
                                    l.e(67909),
                                    l.e(916885),
                                    l.e(272804),
                                    l.e(291329),
                                    l.e(594147),
                                    l.e(929316),
                                    l.e(405714),
                                    l.e(360732),
                                    l.e(398384),
                                    l.e(254929),
                                    l.e(953032),
                                    l.e(192985),
                                    l.e(523753),
                                    l.e(325619),
                                    l.e(669287),
                                    l.e(541292),
                                    l.e(799357),
                                    l.e(491899),
                                    l.e(889880),
                                    l.e(375724),
                                    l.e(999272),
                                    l.e(677625),
                                    l.e(289151),
                                    l.e(490514),
                                    l.e(962953),
                                    l.e(550929),
                                    l.e(358931),
                                    l.e(880150),
                                    l.e(302268),
                                    l.e(64769),
                                    l.e(86729),
                                    l.e(971156),
                                    l.e(60002),
                                    l.e(260009),
                                    l.e(249938),
                                    l.e(213922),
                                    l.e(501095),
                                    l.e(977306),
                                    l.e(847980),
                                    l.e(957251),
                                    l.e(306637),
                                    l.e(678749),
                                    l.e(163466),
                                    l.e(234017),
                                    l.e(933373),
                                    l.e(201074),
                                    l.e(879641),
                                    l.e(390430),
                                    l.e(110425),
                                    l.e(990185),
                                    l.e(266201),
                                    l.e(752704),
                                    l.e(56606),
                                    l.e(629972),
                                    l.e(40791),
                                    l.e(358404),
                                    l.e(315249),
                                    l.e(428197),
                                    l.e(168248),
                                    l.e(490743),
                                    l.e(533240),
                                    l.e(985768),
                                    l.e(734818),
                                    l.e(936090),
                                    l.e(841136),
                                    l.e(560338),
                                    l.e(853564),
                                    l.e(459086),
                                    l.e(720210),
                                    l.e(601152),
                                    l.e(319714),
                                    l.e(83342),
                                    l.e(796662),
                                    l.e(25343),
                                    l.e(275363),
                                    l.e(560570),
                                    l.e(225307),
                                    l.e(683426),
                                    l.e(524434),
                                    l.e(992956),
                                    l.e(896691),
                                    l.e(99965),
                                    l.e(779367),
                                    l.e(428643),
                                    l.e(630290),
                                    l.e(189423),
                                    l.e(706073),
                                    l.e(227512),
                                    l.e(933947),
                                    l.e(769281),
                                    l.e(303932),
                                    l.e(759699),
                                    l.e(424199),
                                    l.e(645499),
                                    l.e(282300),
                                    l.e(342551),
                                    l.e(50136),
                                    l.e(125729),
                                    l.e(927719),
                                    l.e(888326),
                                    l.e(695765),
                                    l.e(361079),
                                    l.e(188941),
                                    l.e(543039),
                                    l.e(264236),
                                    l.e(481647),
                                    l.e(253729),
                                    l.e(110116),
                                    l.e(234236),
                                    l.e(620506),
                                    l.e(266900),
                                    l.e(879315),
                                    l.e(776195),
                                    l.e(749248),
                                    l.e(221825),
                                    l.e(948804),
                                    l.e(314243),
                                    l.e(37085),
                                    l.e(930758),
                                    l.e(890027),
                                    l.e(638221),
                                    l.e(593600),
                                    l.e(463095),
                                    l.e(900361),
                                    l.e(588940),
                                    l.e(707826),
                                    l.e(809915),
                                    l.e(511527),
                                    l.e(190889),
                                    l.e(599141),
                                    l.e(763070),
                                    l.e(927211),
                                    l.e(82367),
                                    l.e(87306),
                                    l.e(757598),
                                    l.e(361626),
                                    l.e(646506),
                                    l.e(445124),
                                    l.e(76428),
                                    l.e(445421),
                                    l.e(783988),
                                    l.e(133179),
                                    l.e(832823),
                                    l.e(776750),
                                    l.e(302008),
                                    l.e(761935),
                                    l.e(509177),
                                    l.e(276863),
                                    l.e(502018),
                                    l.e(441432),
                                    l.e(728633),
                                    l.e(628439),
                                    l.e(721690),
                                    l.e(964320),
                                    l.e(226475),
                                    l.e(913376),
                                    l.e(539620),
                                    l.e(225990),
                                    l.e(951811),
                                    l.e(151016),
                                    l.e(351588),
                                    l.e(661852),
                                    l.e(123353),
                                    l.e(401590),
                                    l.e(466354),
                                    l.e(76705),
                                    l.e(349460),
                                    l.e(991991),
                                    l.e(832817),
                                    l.e(893928),
                                    l.e(480156),
                                    l.e(416143),
                                    l.e(593176),
                                    l.e(844695),
                                    l.e(123216),
                                    l.e(594692),
                                    l.e(844780),
                                    l.e(988077),
                                    l.e(592028),
                                    l.e(232551),
                                    l.e(425906),
                                    l.e(494768),
                                    l.e(561216),
                                    l.e(45072),
                                    l.e(692835),
                                    l.e(858514),
                                    l.e(829177),
                                    l.e(106943),
                                    l.e(348674),
                                    l.e(182408),
                                    l.e(526595),
                                    l.e(486309),
                                    l.e(344265),
                                    l.e(332470),
                                    l.e(422891),
                                    l.e(949954),
                                    l.e(177104),
                                    l.e(482861),
                                    l.e(413875),
                                    l.e(121435),
                                    l.e(170653),
                                    l.e(285593),
                                    l.e(946165),
                                    l.e(894747),
                                    l.e(790244),
                                    l.e(317225),
                                    l.e(146733),
                                    l.e(398793),
                                    l.e(592731),
                                    l.e(348471),
                                    l.e(124060),
                                    l.e(146566),
                                    l.e(32661),
                                    l.e(53374),
                                    l.e(696123),
                                    l.e(834386),
                                    l.e(56021),
                                    l.e(810034),
                                    l.e(718573),
                                    l.e(784103),
                                    l.e(693832),
                                    l.e(346102),
                                    l.e(545587),
                                    l.e(376883),
                                    l.e(310612),
                                    l.e(791154),
                                    l.e(647211),
                                    l.e(887884),
                                    l.e(817852),
                                    l.e(996218),
                                    l.e(614784),
                                    l.e(360781),
                                    l.e(8563),
                                    l.e(444376),
                                    l.e(499941),
                                    l.e(509793),
                                    l.e(831145),
                                    l.e(187856),
                                    l.e(384498),
                                    l.e(468076),
                                    l.e(220507),
                                    l.e(271244),
                                    l.e(73500),
                                    l.e(472627),
                                    l.e(837811),
                                    l.e(488990),
                                    l.e(136015),
                                    l.e(826240),
                                    l.e(130674),
                                    l.e(371482),
                                    l.e(912773),
                                    l.e(237834),
                                    l.e(68904),
                                    l.e(138048),
                                    l.e(86721),
                                    l.e(919307),
                                    l.e(924862),
                                    l.e(565617),
                                    l.e(662355),
                                    l.e(875842),
                                    l.e(488934),
                                    l.e(280371),
                                    l.e(455924),
                                    l.e(41991),
                                    l.e(872648),
                                    l.e(409843),
                                    l.e(565065),
                                    l.e(888050),
                                    l.e(464242),
                                    l.e(959669),
                                    l.e(225622),
                                    l.e(126780),
                                    l.e(88160),
                                    l.e(209518),
                                    l.e(851243),
                                    l.e(446693),
                                    l.e(952577),
                                    l.e(18832),
                                    l.e(807771),
                                    l.e(995950),
                                    l.e(257197),
                                    l.e(115754),
                                    l.e(129721),
                                    l.e(357462),
                                    l.e(443946),
                                    l.e(744385),
                                    l.e(59413),
                                    l.e(29664),
                                    l.e(845318),
                                    l.e(312610),
                                    l.e(250478),
                                    l.e(421658),
                                    l.e(450048),
                                    l.e(708692),
                                    l.e(587244),
                                    l.e(680986),
                                    l.e(90373),
                                    l.e(957506),
                                    l.e(539319),
                                    l.e(329004),
                                    l.e(797618),
                                    l.e(472786),
                                    l.e(387933),
                                    l.e(948184),
                                    l.e(303730),
                                    l.e(260218),
                                    l.e(362422),
                                    l.e(789573),
                                    l.e(732272),
                                    l.e(935948),
                                    l.e(401518),
                                    l.e(236946),
                                    l.e(593020),
                                    l.e(692639),
                                    l.e(334119),
                                    l.e(890480),
                                    l.e(440963),
                                    l.e(766031),
                                    l.e(394317),
                                    l.e(12762),
                                    l.e(304329),
                                    l.e(256831),
                                ]).then(l.bind(l, 99266));
                                return function (l) {
                                    return (0, i.jsx)(e, { ...l, target: t });
                                };
                            },
                            { stackingBehavior: "stack", modalKey: lQ.aU },
                        ));
                },
            }),
        }),
    });
}
var l0 = l(272984);
function l1(e) {
    let { artist: t, itemProps: l, cardRef: n, onClick: a, onForwardClick: r } = e,
        d = null != t.artist_image_hash ? l0.RQ.IMAGE(t.artist_image_hash) : null,
        o = s.useMemo(
            () => ({
                kind: "artist",
                shareUrl: l0.RQ.WEB_OPEN(l0.M0.ARTIST, t.artist_external_id),
                title: t.artist_name ?? t.artist_external_id,
                subtitle: null,
                imageUrl: d,
            }),
            [t.artist_external_id, t.artist_name, d],
        ),
        c = s.useMemo(() => lK.V.getDefaultLinkInterceptor(o.shareUrl), [o.shareUrl]),
        u = s.useCallback(
            (e) => {
                (a(), c?.(e));
            },
            [c, a],
        ),
        m = (0, i.jsx)(lq.R, { src: d, isCircular: !0, FallbackIcon: lY.MusicArtistIcon });
    return null == t.artist_name
        ? (0, i.jsx)("div", {
              className: lX.Nr,
              ref: n,
              children: (0, i.jsx)("div", { ...l, className: lX.MT, children: m }),
          })
        : (0, i.jsxs)("div", {
              className: lX.Nr,
              ref: n,
              children: [
                  (0, i.jsxs)(lV.Anchor, {
                      ...l,
                      className: lX.MT,
                      href: o.shareUrl,
                      useDefaultUnderlineStyles: !1,
                      onClick: u,
                      children: [
                          m,
                          (0, i.jsx)("span", {
                              className: j()(lX.Qq, lX.jf),
                              children: (0, i.jsx)(_.E, {
                                  className: lX.DD,
                                  tag: "span",
                                  variant: "body-sm/semibold",
                                  color: "text-default",
                                  lineClamp: 2,
                                  children: t.artist_name,
                              }),
                          }),
                      ],
                  }),
                  (0, i.jsx)(lJ, { target: o, tabIndex: l.tabIndex, onClick: r }),
              ],
          });
}
var l2 = l(151869),
    l3 = l(915734);
function l6(e) {
    let { label: t, items: l, isCompact: n, getItemKey: a, renderItem: r, onScrollEndChange: d } = e,
        [o, c] = s.useState(null),
        u = l.length - 1;
    s.useEffect(() => {
        if (null == o) return;
        let e = new IntersectionObserver(
            (e) => {
                let [t] = e;
                null != t && d(t.intersectionRatio >= 0.99);
            },
            { threshold: [0, 0.99] },
        );
        return (e.observe(o), () => e.disconnect());
    }, [o, d]);
    let m = s.useCallback((e, t, l) => r(e, t, l === u ? c : void 0), [r, u]);
    return (0, i.jsx)("div", {
        className: j()(l3.Dk, { [l3.yI]: n }),
        children: (0, i.jsx)(l2.A, {
            items: l,
            getItemKey: a,
            renderItem: m,
            gap: 8,
            edgeFade: 40,
            actionsClassName: l3.o1,
            "aria-label": t,
        }),
    });
}
var l9 = l(742452);
function l4(e) {
    return e.artist_external_id;
}
function l8(e) {
    let { guildId: t, widgetId: l, isCompact: n, data: a } = e,
        [r, d] = l$(a.ranked_artists.length),
        o = lH({ guildId: t, widgetId: l, data: a });
    lW({ guildId: t, widgetId: l, data: a, length: a.ranked_artists.length, isAtEnd: r });
    let c = s.useCallback(() => o("artist"), [o]),
        u = s.useCallback(() => o("forward"), [o]),
        m = s.useCallback(
            (e, t, l) => (0, i.jsx)(l1, { artist: e, itemProps: t, cardRef: l, onClick: c, onForwardClick: u }),
            [c, u],
        );
    return 0 === a.ranked_artists.length
        ? null
        : (0, i.jsx)("div", {
              className: l9.U,
              children: (0, i.jsx)(l6, {
                  label: lR(lC.TOP_ARTISTS),
                  items: a.ranked_artists,
                  isCompact: n,
                  getItemKey: l4,
                  renderItem: m,
                  onScrollEndChange: d,
              }),
          });
}
var l5 = l(803613),
    l7 = l(682348),
    ne = l(73152),
    nt = l(280911);
function nl(e) {
    let { guildId: t, isCompact: l } = e,
        n = (0, M.bG)([Y.default], () => Y.default.getCurrentUser()),
        s = (0, M.bG)([es.Ay], () => (null != n ? es.Ay.getMember(t, n.id) : null)),
        a = (0, ei.gn)(t, n?.id, s?.colorStrings ?? null),
        r = ea.Ay.useName(t, void 0, n);
    return (0, i.jsxs)("div", {
        className: nt.D_,
        children: [
            (0, i.jsxs)("div", {
                className: nt.FI,
                "aria-hidden": !0,
                children: [
                    !l &&
                        (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)("span", {
                                    className: nt.eu,
                                    children: (0, i.jsx)(l5.SpotifyBrandIcon, { size: "sm" }),
                                }),
                                (0, i.jsxs)("span", {
                                    className: nt.r$,
                                    children: [
                                        (0, i.jsx)("span", { className: nt.Om }),
                                        (0, i.jsx)("span", { className: nt.Om }),
                                        (0, i.jsx)("span", { className: nt.Om }),
                                    ],
                                }),
                            ],
                        }),
                    (0, i.jsx)(P.eu, {
                        size: B._3.SIZE_32,
                        src: n?.getAvatarURL(t, (0, B.FT)(B._3.SIZE_32)) ?? void 0,
                        "aria-hidden": !0,
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: nt.Qq,
                children: [
                    (0, i.jsx)(y.D, {
                        variant: "heading-xs/semibold",
                        color: "text-default",
                        lineClamp: 1,
                        children: (0, i.jsx)(F.g, {
                            name: C.intl.formatToPlainString(J.default.subXXA, { name: r }),
                            colorString: s?.colorString ?? null,
                            colorStrings: a,
                        }),
                    }),
                    (0, i.jsx)(_.E, {
                        variant: "body-xs/medium",
                        color: "text-strong",
                        lineClamp: l ? 2 : 1,
                        children: C.intl.string(J.default.y1neEe),
                    }),
                ],
            }),
        ],
    });
}
function nn(e) {
    let { widgetName: t, isCompact: l } = e;
    return (0, i.jsxs)("div", {
        className: nt.D_,
        children: [
            !l &&
                (0, i.jsx)("span", {
                    className: nt.eu,
                    "aria-hidden": !0,
                    children: (0, i.jsx)(l7.UserPlatformIcon, {
                        size: "sm",
                        color: o.A.colors.ICON_DEFAULT,
                        "aria-hidden": !0,
                    }),
                }),
            (0, i.jsxs)("div", {
                className: nt.Qq,
                children: [
                    (0, i.jsx)(y.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: C.intl.string(lx.default.WhdCGP),
                    }),
                    (0, i.jsx)(_.E, {
                        variant: "body-xs/medium",
                        color: "text-strong",
                        lineClamp: l ? 2 : 1,
                        children: C.intl.formatToPlainString(J.default["49Jv0I"], { widgetName: t }),
                    }),
                ],
            }),
        ],
    });
}
function ni(e) {
    let { guildId: t, widgetName: n, isCompact: s, isSpotifyConnected: a, onClick: r } = e;
    return (0, i.jsxs)("div", {
        className: nt.UX,
        children: [
            a ? (0, i.jsx)(nn, { widgetName: n, isCompact: s }) : (0, i.jsx)(nl, { guildId: t, isCompact: s }),
            (0, i.jsx)(H.$, {
                variant: "secondary",
                size: "sm",
                icon: a ? void 0 : ne.LinkPlusIcon,
                text: a ? C.intl.string(C.t.KY0ilj) : C.intl.string(J.default.jB1fWC),
                onClick: () => {
                    (r(),
                        (0, eA.mM)(
                            async () => {
                                let { default: e } = await Promise.all([
                                    l.e(277162),
                                    l.e(311913),
                                    l.e(400052),
                                    l.e(225084),
                                    l.e(991625),
                                    l.e(230029),
                                    l.e(488926),
                                    l.e(398384),
                                    l.e(203112),
                                    l.e(13566),
                                    l.e(665509),
                                    l.e(264236),
                                    l.e(110116),
                                    l.e(463095),
                                    l.e(348471),
                                    l.e(371482),
                                    l.e(390213),
                                    l.e(610943),
                                    l.e(16954),
                                    l.e(944602),
                                    l.e(421778),
                                    l.e(646191),
                                    l.e(784170),
                                    l.e(32820),
                                ]).then(l.bind(l, 70111));
                                return (l) => (0, i.jsx)(e, { ...l, guildId: t, widgetName: n });
                            },
                            { modalKey: "guild-space-popular-music-contribution" },
                        ));
                },
            }),
        ],
    });
}
function ns(e) {
    let { alt: t, ariaLabel: l, ariaHidden: n, role: r, width: d, height: o, className: c, style: u } = e,
        m = s.useMemo(
            () => (0, a.H)({ width: d, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [d, o, u],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/e5cd35ca79f49d81161fc468618bf0291bd91c44fbb5190819cd6dffcf71fef0.svg",
        className: (0, a.Z)(c),
        alt: t,
        "aria-label": l,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
var na = l(625903),
    nr = l(780964),
    nd = l(766075),
    no = l(417869),
    nc = l(123894);
function nu(e) {
    let { onSettingsClick: t } = e,
        l = (0, M.bG)([no.A], () => no.A.getAccounts().some((e) => e.type === ty.fg2.SPOTIFY && e.showActivity));
    return (0, i.jsx)(T, {
        className: nc.w,
        illustration: ns,
        title: C.intl.string(J.default.ULK65a),
        body: C.intl.format(l ? J.default.BLuvck : J.default["Ko3a0+"], { memberCount: 2 }),
        action: l
            ? null
            : (0, i.jsx)(H.$, {
                  variant: "secondary",
                  size: "sm",
                  icon: na.SettingsIcon,
                  text: C.intl.string(C.t["3D5yo/"]),
                  onClick: () => {
                      (t(), (0, nd.openUserSettings)(nr.X.CONNECTIONS_CONNECTED_ACCOUNTS_SETTING));
                  },
              }),
    });
}
function nm() {
    return (0, i.jsx)(T, {
        className: nc.w,
        illustration: ns,
        title: C.intl.string(J.default.ULK65a),
        body: C.intl.format(J.default.ZQxU8v, { memberCount: 2 }),
    });
}
var nx = l(949744),
    nf = l(329177),
    nh = l(432017),
    ng = l(509434),
    np = l(172710),
    nj = l(242226);
function nv(e) {
    let {
            guildId: t,
            userId: l,
            listener: n,
            rank: s,
            isCurrentUser: a,
            shouldDimForCurrentUser: r,
            isFloating: d = !1,
            rowRef: o,
            onClick: c,
        } = e,
        u = er(t, l, { showYouSuffix: a }),
        { user: m } = u;
    return null == m
        ? null
        : (0, i.jsxs)("div", {
              ref: o,
              "aria-hidden": d,
              inert: d,
              className: j()(nj.nM, { [nj.Bh]: a && !d, [nj.lR]: r }),
              children: [
                  (0, i.jsx)(nb, {
                      guildId: t,
                      user: m,
                      identity: u,
                      rank: s,
                      listener: n,
                      onClick: () => c("listener_row"),
                  }),
                  null != n && (0, i.jsx)(nA, { listener: n, onTrackClick: () => c("listener_track") }),
              ],
          });
}
function nb(e) {
    let { guildId: t, user: l, identity: n, rank: s, listener: a, onClick: r } = e,
        d = (0, M.bG)([e8.A], () => (e8.A.isBlocked(l.id) ? "blocked" : e8.A.isIgnored(l.id) ? "ignored" : null), [
            l.id,
        ]),
        c = null != d;
    return (0, i.jsxs)(G.D, {
        className: nj.D_,
        onClick: () => {
            (r(), (0, eO.openUserProfileModal)({ userId: l.id, guildId: t }));
        },
        children: [
            null != s && (0, i.jsx)(O.A, { children: C.intl.formatToPlainString(J.default.I4JiAQ, { rank: s }) }),
            (0, i.jsxs)("span", {
                className: nj.R3,
                children: [
                    c
                        ? (0, i.jsx)("span", {
                              className: nj.gt,
                              children:
                                  "blocked" === d
                                      ? (0, i.jsx)(eL.DenyIcon, {
                                            size: "xs",
                                            color: o.A.colors.ICON_SUBTLE,
                                            "aria-hidden": !0,
                                        })
                                      : (0, i.jsx)(eG.EyeSlashIcon, {
                                            size: "xs",
                                            color: o.A.colors.ICON_SUBTLE,
                                            "aria-hidden": !0,
                                        }),
                          })
                        : (0, i.jsx)(P.eu, {
                              size: B._3.SIZE_32,
                              src: l.getAvatarURL(t, (0, B.FT)(B._3.SIZE_32)) ?? void 0,
                              "aria-hidden": !0,
                          }),
                    1 === s &&
                        (0, i.jsx)("span", {
                            className: nj.ie,
                            "aria-hidden": !0,
                            children: (0, i.jsx)(nf.CrownIcon, { size: "xxs", color: "currentColor" }),
                        }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: nj.Dc,
                children: [
                    (0, i.jsx)(y.D, {
                        variant: "heading-xs/semibold",
                        color: c ? "text-subtle" : "text-default",
                        lineClamp: 1,
                        children:
                            null != d
                                ? (function (e) {
                                      switch (e) {
                                          case "blocked":
                                              return C.intl.string(J.default.I3YOjC);
                                          case "ignored":
                                              return C.intl.string(J.default.CfMzwe);
                                      }
                                  })(d)
                                : (0, i.jsx)(F.g, {
                                      name: n.displayName,
                                      colorString: n.member?.colorString ?? null,
                                      colorStrings: n.roleColorStrings,
                                  }),
                    }),
                    !c && (0, i.jsx)(nN, { listener: a }),
                ],
            }),
        ],
    });
}
function n_(e, t) {
    return (0, i.jsx)(_.E, { tag: "span", variant: "body-xs/medium", color: "text-strong", children: e }, t);
}
function nN(e) {
    let { listener: t } = e,
        l = t?.latest_track_title;
    if (null == l) return null;
    let n = t?.latest_artist_name;
    return (0, i.jsx)(_.E, {
        variant: "body-xs/medium",
        color: "text-subtle",
        lineClamp: 1,
        children:
            null != n
                ? C.intl.format(J.default.QqaqBg, { trackTitle: l, artistName: n, highlightHook: n_ })
                : C.intl.format(J.default.ZMJ8Mt, { trackTitle: l, highlightHook: n_ }),
    });
}
function ny(e) {
    let { track: t } = e,
        l = null != t.cover_art_hash ? l0.RQ.IMAGE(t.cover_art_hash) : null,
        [n, a] = s.useState(l),
        [r, d] = s.useState(!1);
    return (
        n !== l && (a(l), d(!1)),
        null == l || r
            ? (0, i.jsx)("span", {
                  className: nj.Ao,
                  children: (0, i.jsx)(nh.MusicIcon, { size: "xxs", color: o.A.colors.ICON_SUBTLE, "aria-hidden": !0 }),
              })
            : (0, i.jsx)("img", { className: nj.hM, src: l, alt: "", loading: "lazy", onError: () => d(!0) })
    );
}
function nA(e) {
    let { listener: t, onTrackClick: l } = e,
        n =
            null != t.tracks && t.tracks.length > 0
                ? t.tracks
                : null == t.latest_track_external_id
                  ? []
                  : [
                        {
                            track_external_id: t.latest_track_external_id,
                            track_title: t.latest_track_title,
                            artist_name: t.latest_artist_name,
                            cover_art_hash: t.latest_cover_art_hash,
                        },
                    ];
    return (0, i.jsx)("div", {
        className: nj.Pv,
        children: (0, i.jsx)("div", {
            className: nj.YF,
            children: n.slice(0, 3).map((e) => {
                let t = e.track_title ?? e.track_external_id,
                    n =
                        null != e.artist_name
                            ? C.intl.formatToPlainString(J.default["Dfr/du"], {
                                  trackTitle: t,
                                  artistName: e.artist_name,
                              })
                            : C.intl.formatToPlainString(J.default["3OxSVW"], { trackTitle: t });
                return (0, i.jsx)(
                    "div",
                    {
                        className: nj._c,
                        children: (0, i.jsx)(e1.u, {
                            asContainer: !0,
                            element: "div",
                            title: t,
                            body: C.intl.format(J.default.RgWfAj, {
                                artistName: e.artist_name ?? "",
                                artistHook: (e, t) => (0, i.jsx)("span", { className: nj.kb, children: e }, t),
                                spotifyHook: (e, t) =>
                                    (0, i.jsxs)(
                                        "span",
                                        {
                                            className: nj.GZ,
                                            children: [
                                                (0, i.jsx)(lN.SpotifyNeutralIcon, {
                                                    size: "xs",
                                                    color: o.A.colors.ICON_STRONG,
                                                    "aria-hidden": !0,
                                                }),
                                                e,
                                                (0, i.jsx)(ng.LinkExternalSmallIcon, {
                                                    size: "xxs",
                                                    color: o.A.colors.ICON_SUBTLE,
                                                    "aria-hidden": !0,
                                                }),
                                            ],
                                        },
                                        t,
                                    ),
                            }),
                            asset: (0, i.jsx)("div", { className: nj.y4, children: (0, i.jsx)(ny, { track: e }) }),
                            assetSize: 80,
                            padding: "lg",
                            ariaHidden: !0,
                            children: (0, i.jsx)(G.D, {
                                className: nj.cX,
                                "aria-label": n,
                                onClick: () => {
                                    (l(), (0, np.VA)(l0.M0.TRACK, e.track_external_id));
                                },
                                children: (0, i.jsx)(ny, { track: e }),
                            }),
                        }),
                    },
                    e.track_external_id,
                );
            }),
        }),
    });
}
var nI = l(897130);
function nC(e) {
    let { guildId: t, widgetId: l, data: n, shouldHideCurrentUser: a, upsell: r } = e,
        d = n.top_listeners,
        o = (0, M.bG)([Y.default], () => Y.default.getCurrentUser()?.id),
        c = a ? null : o,
        u = d.findIndex((e) => e.user_id === c),
        m = -1 === u ? null : d[u],
        x = s.useMemo(() => d.map((e) => e.user_id), [d]);
    (0, W.k6)(t, x);
    let f = (0, M.bG)([Y.default], () => x.reduce((e, t) => (null != Y.default.getUser(t) ? e + 1 : e), 0), [x]),
        h = (0, M.bG)(
            [Y.default, nx.A],
            () => x.every((e) => null != Y.default.getUser(e) || nx.A.isMemberRequestSettled(t, e)),
            [t, x],
        ),
        { scrollerRef: g, scrollerNode: p, userRowRef: j, floatingRowPosition: v } = el(),
        b = (function (e, t) {
            let [l, n] = s.useState(null);
            return (
                s.useEffect(() => {
                    if (null == e) return;
                    function l() {
                        let l = 0 !== e.clientHeight && e.scrollHeight - e.scrollTop - e.clientHeight <= 1;
                        n((e) => (e?.contentKey === t && e.isAtEnd === l ? e : { contentKey: t, isAtEnd: l }));
                    }
                    (l(), e.addEventListener("scroll", l, { passive: !0 }));
                    let i = new ResizeObserver(l);
                    return (
                        i.observe(e),
                        () => {
                            (e.removeEventListener("scroll", l), i.disconnect());
                        }
                    );
                }, [e, t]),
                l?.contentKey === t && l.isAtEnd
            );
        })(p, f),
        _ = lH({ guildId: t, widgetId: l, data: n });
    lW({ guildId: t, widgetId: l, data: n, length: d.length, isAtEnd: b, disabled: !h && !lk(n) });
    let N = null != r,
        y = N ? null : v,
        A = null != y;
    return lk(n)
        ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(nm, {}), r] })
        : (0, i.jsxs)("div", {
              className: nI.S,
              children: [
                  (0, i.jsxs)(L.d_, {
                      className: nI.p,
                      ref: g,
                      children: [
                          d.map((e, l) => {
                              let n = e.user_id === c;
                              return (0, i.jsx)(
                                  nv,
                                  {
                                      guildId: t,
                                      userId: e.user_id,
                                      listener: e,
                                      rank: l + 1,
                                      isCurrentUser: n,
                                      shouldDimForCurrentUser: n && A,
                                      rowRef: n ? j : void 0,
                                      onClick: _,
                                  },
                                  e.user_id,
                              );
                          }),
                          !N &&
                              null != c &&
                              null == m &&
                              (0, i.jsx)(nv, {
                                  guildId: t,
                                  userId: c,
                                  listener: null,
                                  rank: null,
                                  isCurrentUser: !0,
                                  shouldDimForCurrentUser: A,
                                  rowRef: j,
                                  onClick: _,
                              }),
                      ],
                  }),
                  r,
                  null != c &&
                      null != y &&
                      (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(Z, { position: y }),
                              (0, i.jsx)(Q, {
                                  position: y,
                                  children: (0, i.jsx)(nv, {
                                      guildId: t,
                                      userId: c,
                                      listener: m,
                                      rank: -1 === u ? null : u + 1,
                                      isCurrentUser: !0,
                                      shouldDimForCurrentUser: !1,
                                      isFloating: !0,
                                      onClick: _,
                                  }),
                              }),
                          ],
                      }),
              ],
          });
}
var nE = l(717683);
function nS(e) {
    let { isCompact: t } = e;
    return (0, i.jsx)("div", {
        className: nE.qV,
        "aria-hidden": !0,
        children: (0, i.jsx)("div", {
            className: j()(nE.Dk, { [nE.yI]: t }),
            children: Array.from({ length: 10 }, (e, t) =>
                (0, i.jsxs)(
                    "div",
                    {
                        className: nE.Nr,
                        children: [
                            (0, i.jsx)("div", { className: j()(nE.om, nE.xX) }),
                            (0, i.jsxs)("div", {
                                className: nE.Qq,
                                children: [
                                    (0, i.jsx)("div", { className: j()(nE.om, nE.DD) }),
                                    (0, i.jsx)("div", { className: j()(nE.om, nE.VA) }),
                                ],
                            }),
                        ],
                    },
                    t,
                ),
            ),
        }),
    });
}
var nk = l(333007),
    nT = l(156150),
    nw = l(721613),
    nR = l(866323),
    nD = l(628137),
    nM = l(633099);
function nL(e) {
    let { trackExternalId: t } = e,
        [l, n] = s.useState({ trackExternalId: t, isLoaded: !1 });
    l.trackExternalId !== t && n({ trackExternalId: t, isLoaded: !1 });
    let a = l.trackExternalId === t && l.isLoaded;
    return (0, i.jsxs)("div", {
        className: j()(nM.aF, { [nM.Dq]: a }),
        "aria-busy": !a,
        children: [
            (0, i.jsx)(nD.A, {
                className: nM.o2,
                fullWidth: !0,
                resourceType: l0.M0.TRACK,
                resourceId: t,
                onLoad: () => n({ trackExternalId: t, isLoaded: !0 }),
                allowEncryptedMedia: !0,
            }),
            (0, i.jsxs)("div", {
                className: nM.Ls,
                "aria-hidden": !0,
                children: [
                    (0, i.jsx)("div", { className: nM.I2 }),
                    (0, i.jsxs)("div", {
                        className: nM.RC,
                        children: [(0, i.jsx)("div", { className: nM.Il }), (0, i.jsx)("div", { className: nM.z9 })],
                    }),
                ],
            }),
        ],
    });
}
function nG(e) {
    let { song: t } = e;
    return (0, nR.p)(
        null == t ? [] : [t],
        {
            keys: () => "selected-song",
            from: { rows: 0 },
            enter: { rows: 1 },
            leave: { rows: 0 },
            config: { mass: nw.k.mass, tension: nw.k.stiffness, friction: nw.k.damping, clamp: !0 },
        },
        "respect-motion-settings",
    )((e, l) => {
        let { rows: n } = e;
        return (0, i.jsx)(nT.animated.div, {
            className: nM._c,
            style: { gridTemplateRows: n.to((e) => `${e}fr`) },
            inert: null == t,
            children: (0, i.jsx)("div", {
                className: nM.ol,
                children: (0, i.jsx)("div", {
                    className: nM.yp,
                    children: (0, i.jsx)(nL, { trackExternalId: l.track_external_id }),
                }),
            }),
        });
    });
}
var nU = l(450078);
function nO(e) {
    let { song: t, isSelected: l, onSelect: n, itemProps: a, cardRef: r, onForwardClick: d } = e,
        o = null != t.cover_art_hash ? l0.RQ.IMAGE(t.cover_art_hash) : null,
        c = s.useMemo(
            () => ({
                kind: "song",
                shareUrl: l0.RQ.WEB_OPEN(l0.M0.TRACK, t.track_external_id),
                title: t.track_title ?? t.track_external_id,
                subtitle: t.artist_name,
                imageUrl: o,
            }),
            [t.track_external_id, t.track_title, t.artist_name, o],
        );
    return (0, i.jsxs)("div", {
        className: lX.Nr,
        ref: r,
        children: [
            (0, i.jsxs)("button", {
                ...a,
                type: "button",
                className: j()(lX.MT, { [lX.tY]: l }),
                "aria-pressed": l,
                onClick: () => n(t.track_external_id),
                children: [
                    (0, i.jsx)(lq.R, { src: o, isCircular: !1, FallbackIcon: nU.MusicAlbumIcon }),
                    null != t.track_title &&
                        (0, i.jsxs)("span", {
                            className: lX.Qq,
                            children: [
                                (0, i.jsx)(_.E, {
                                    className: lX.DD,
                                    tag: "span",
                                    variant: "body-sm/semibold",
                                    color: "text-default",
                                    lineClamp: 1,
                                    children: t.track_title,
                                }),
                                null != t.artist_name &&
                                    (0, i.jsx)(_.E, {
                                        className: lX.VA,
                                        tag: "span",
                                        variant: "body-xs/normal",
                                        color: "text-muted",
                                        lineClamp: 1,
                                        children: t.artist_name,
                                    }),
                            ],
                        }),
                ],
            }),
            (0, i.jsx)(lJ, { target: c, tabIndex: a.tabIndex, onClick: d }),
        ],
    });
}
function nP(e) {
    return e.track_external_id;
}
function nB(e) {
    let { guildId: t, widgetId: l, isCompact: n, data: a } = e,
        r = s.useRef(null);
    s.useEffect(() => {
        let e = r.current;
        if (null == e) return;
        let t = new IntersectionObserver((e) => {
            let [l] = e;
            l.isIntersecting &&
                ((0, nk.prefetchDNS)("https://open.spotify.com"),
                (0, nk.preconnect)("https://open.spotify.com"),
                t.disconnect());
        });
        return (t.observe(e), () => t.disconnect());
    }, []);
    let d = lF(l),
        [o, c] = l$(a.ranked_songs.length),
        u = lH({ guildId: t, widgetId: l, data: a });
    lW({ guildId: t, widgetId: l, data: a, length: a.ranked_songs.length, isAtEnd: o });
    let m = s.useCallback(
            (e) => {
                let t;
                (u("song"),
                    (t = lU.getState().byWidgetId[l]?.selectedTrackId ?? null),
                    lO(l, { selectedTrackId: t === e ? null : e }));
            },
            [l, u],
        ),
        x = s.useCallback(() => u("forward"), [u]),
        f = s.useCallback(
            (e, t, l) =>
                (0, i.jsx)(nO, {
                    song: e,
                    isSelected: e.track_external_id === d,
                    onSelect: m,
                    itemProps: t,
                    cardRef: l,
                    onForwardClick: x,
                }),
            [d, m, x],
        );
    if (0 === a.ranked_songs.length) return null;
    let h = a.ranked_songs.find((e) => e.track_external_id === d) ?? null;
    return (0, i.jsxs)("div", {
        className: l9.U,
        ref: r,
        children: [
            (0, i.jsx)(l6, {
                label: lR(lC.TOP_SONGS),
                items: a.ranked_songs,
                isCompact: n,
                getItemKey: nP,
                renderItem: f,
                onScrollEndChange: c,
            }),
            (0, i.jsx)(nG, { song: h }),
        ],
    });
}
var nF = l(691885),
    nz = l(109765);
function nH(e) {
    let { widgetId: t, onSelect: l } = e,
        n = lP(t),
        a = s.useMemo(() => lE.map((e) => ({ id: e, label: lR(e), value: e })), []);
    return (0, i.jsx)("div", {
        className: nz.L,
        children: (0, i.jsx)(nF.l, {
            selectionMode: "single",
            label: C.intl.string(J.default.FxyDby),
            hideLabel: !0,
            fitContent: !0,
            options: a,
            value: n,
            onSelectionChange: l,
        }),
    });
}
var nW = l(77915),
    n$ = l(756936);
function nK(e) {
    return e.default_title ?? C.intl.string(J.default.ZdPp2q);
}
var nY = l(890497),
    nV = l(734057),
    nq = l(317525),
    nZ = l(576705),
    nQ = l(661191),
    nX = l(44167);
l(321073);
var nJ = l(485845),
    n0 = l(136722),
    n1 = l(435183),
    n2 = l(155718),
    n3 = l(991898),
    n6 = l(933958),
    n9 = l(627363),
    n4 = l(712440),
    n8 = l(733110),
    n5 = l(488926),
    n7 = l(487887);
async function ie(e) {
    null == ed.A.getApplication(n7.NW) && (await (0, n9.TA)(n7.NW));
    let t = n6.Ay.getEmbeddedActivitiesForChannel(e).every((e) => e.applicationId !== n7.NW);
    return await (0, n3.su)({ channelId: e, applicationId: n7.NW, isStart: t, renderInFramePool: !0 });
}
let it = [];
var il = l(344351),
    ii = l(256693),
    is = l(343030),
    ia = l(11411),
    ir = l(953538);
let id = {
    [d.a.IMAGE_TEXT]: {
        View: function (e) {
            let { widget: t, guildSpaceMode: l, guildId: n, onEdit: s, disabled: a } = e,
                { text: r, image_hash: d } = t.config,
                o = "edit" === l ? t.config.image : void 0,
                c = void 0 !== o ? o : null != d ? t1(n, t.id, d) : null;
            return (null == r || 0 === r.length) && null == c
                ? (0, i.jsx)(T, {
                      illustration: t3,
                      title: C.intl.string(J.default.rl3fNQ),
                      body: C.intl.string(J.default["a/oDbC"]),
                      action:
                          null != s
                              ? (0, i.jsx)(H.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    icon: t6.PencilIcon,
                                    text: C.intl.string(C.t.bt75uw),
                                    disabled: a,
                                    onClick: s,
                                })
                              : null,
                  })
                : (0, i.jsxs)("div", {
                      className: t9.kL,
                      children: [
                          null != c && (0, i.jsx)("img", { className: t9.Sl, src: c, alt: "" }),
                          null != r &&
                              (0, i.jsx)(_.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: t9.Qq,
                                  children: r,
                              }),
                      ],
                  });
        },
        Edit: function (e) {
            let { widget: t, commit: l, cancel: n } = e,
                a = t.config,
                [r, o] = s.useState(a.title ?? ""),
                [c, u] = s.useState(a.text ?? ""),
                [f, h] = s.useState(a.image),
                [g, p] = s.useState(null),
                j = (0, M.bG)([tM.A], () => tM.A.getGuildId()),
                v = void 0 !== f ? f : null != a.image_hash && null != j ? t1(j, t.id, a.image_hash) : null;
            return (0, i.jsxs)(N.B, {
                gap: 16,
                children: [
                    (0, i.jsx)(tV.k, {
                        label: C.intl.string(C.t.gnwWrx),
                        value: r,
                        onChange: function (e) {
                            (p(null), o(e));
                        },
                        maxLength: 100,
                        showCharacterCount: !0,
                    }),
                    (0, i.jsx)(tK.D, {
                        label: C.intl.string(C.t.X4IxWL),
                        children: (0, i.jsxs)(N.B, {
                            gap: 16,
                            direction: "horizontal",
                            align: "center",
                            justify: "space-between",
                            className: t2.B,
                            children: [
                                (0, i.jsxs)(N.B, {
                                    gap: 8,
                                    direction: "horizontal",
                                    children: [
                                        (0, i.jsx)(tQ.A, {
                                            variant: "secondary",
                                            text: C.intl.string(C.t["MsUY/S"]),
                                            onChange: function (e) {
                                                (p(null), h(e));
                                            },
                                            maxFileSizeBytes: 0xa00000,
                                            onFileSizeError: () => (0, tZ.A)(0xa00000),
                                        }),
                                        null != v &&
                                            (0, i.jsx)(m.m, {
                                                text: C.intl.string(C.t.N86XcP),
                                                ariaHidden: !0,
                                                children: (0, i.jsx)(x.K, {
                                                    variant: "critical-secondary",
                                                    icon: tq.TrashIcon,
                                                    onClick: function () {
                                                        (p(null), h(null));
                                                    },
                                                    "aria-label": C.intl.string(C.t.N86XcP),
                                                }),
                                            }),
                                    ],
                                }),
                                null != v && (0, i.jsx)("img", { className: t2.V, src: v, alt: "" }),
                            ],
                        }),
                    }),
                    (0, i.jsx)(tY.f, {
                        label: C.intl.string(C.t.COGMNC),
                        value: c,
                        onChange: function (e) {
                            (p(null), u(e));
                        },
                        rows: 3,
                        autosize: !0,
                        maxLength: 500,
                        showCharacterCount: !0,
                    }),
                    null != g && (0, i.jsx)(tw.w, { type: "critical", message: g, role: "alert" }),
                    (0, i.jsxs)(tR.e, {
                        fullWidth: !0,
                        children: [
                            (0, i.jsx)(H.$, { variant: "secondary", text: C.intl.string(C.t["ETE/oC"]), onClick: n }),
                            (0, i.jsx)(H.$, {
                                variant: "primary",
                                text: C.intl.string(C.t["R3BPH+"]),
                                onClick: function () {
                                    let e;
                                    if (
                                        ((e = void 0 !== f ? null !== f : null != a.image_hash),
                                        0 === c.length && !e && (p(C.intl.string(J.default.zleX9q)), 1))
                                    )
                                        return;
                                    let t = {
                                        type: d.a.IMAGE_TEXT,
                                        image_hash: a.image_hash,
                                        text: c.length > 0 ? c : null,
                                        title: r.length > 0 ? r : null,
                                    };
                                    (void 0 !== f && (t.image = f), l(t));
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
        Title: function (e) {
            let { widget: t } = e;
            return (0, i.jsx)(g.q, { children: t.config.title ?? t.default_title ?? "" });
        },
    },
    [d.a.LEADERBOARD]: {
        View: function (e) {
            let t,
                { widget: l, hydration: n, guildId: a, guildSpaceMode: r } = e,
                d = tt(a, n?.status === "success" ? n.data : void 0),
                o = tH({ guildId: a, data: d, expanded: !1, column: l.position.column, enabled: "view" === r }),
                u = s.useCallback(
                    (e) => {
                        o(e?.closest("[data-guild-space-widget]") ?? null);
                    },
                    [o],
                );
            return (
                (t =
                    "edit" === r && null == n
                        ? (0, i.jsx)(D, {
                              minHeight: 390,
                              graphic: (0, i.jsx)(c, { alt: "", ariaHidden: !0, width: 200 }),
                              title: C.intl.string(J.default.wqHke4),
                              subtitle: C.intl.string(J.default.n1sscC),
                          })
                        : n?.status === "error"
                          ? (0, i.jsx)(k, {})
                          : null != d
                            ? (0, i.jsx)(tI, { guildId: a, data: d, column: l.position.column, disabled: "view" !== r })
                            : (0, i.jsx)(S, {})),
                (0, i.jsx)("div", { ref: u, children: t })
            );
        },
        Edit: function (e) {
            let { cancel: t } = e,
                l = (0, M.bG)([tM.A], () => tM.A.getGuildId()),
                n = (0, M.bG)([tD.A], () => tD.A.getGuild(l), [l]),
                a = (0, tL.mN)(n),
                r = null != n && null != n.systemChannelId,
                d = null != n ? n.systemChannelFlags : null,
                [o, c] = s.useState(!1),
                [u, m] = s.useState(null),
                [x, f] = s.useState(!1),
                h = s.useCallback(async () => {
                    if (null == n || null == l || null == u || null == d) return void t();
                    (f(!1), c(!0));
                    try {
                        (await tk.Bo.patch({
                            url: ty.Rsh.GUILD(l),
                            body: { system_channel_flags: (0, tS.lA)(d, tG, !u) },
                            rejectWithError: !0,
                        }),
                            (0, A.q9)(l, A.PY.LEADERBOARD_SYSTEM_MESSAGES, u),
                            t());
                    } catch (e) {
                        f(!0);
                    } finally {
                        c(!1);
                    }
                }, [n, l, u, d, t]),
                g = null == n || !r || null == d || o || !a;
            return (0, i.jsxs)(N.B, {
                gap: 16,
                children: [
                    (0, i.jsx)(tT.d, {
                        label: C.intl.string(J.default.v0iLIA),
                        description: C.intl.string(J.default["88c7ds"]),
                        checked: u ?? !(0, tS.Lt)(d ?? 0, tG),
                        onChange: m,
                        disabled: g,
                    }),
                    !r &&
                        (0, i.jsx)(tw.w, {
                            type: "warning",
                            message: C.intl.string(J.default["1hsDpi"]),
                            role: "none",
                        }),
                    x &&
                        (0, i.jsx)(tw.w, {
                            type: "critical",
                            message: C.intl.string(J.default["4FcF2j"]),
                            role: "alert",
                        }),
                    (0, i.jsxs)(tR.e, {
                        fullWidth: !0,
                        children: [
                            (0, i.jsx)(H.$, {
                                variant: "secondary",
                                text: C.intl.string(C.t["ETE/oC"]),
                                onClick: t,
                                disabled: o,
                            }),
                            (0, i.jsx)(H.$, {
                                variant: "primary",
                                text: C.intl.string(C.t["R3BPH+"]),
                                onClick: h,
                                disabled: g,
                                loading: o,
                            }),
                        ],
                    }),
                ],
            });
        },
        Title: function (e) {
            let { widget: t, hydration: l, guildId: n } = e,
                s = tt(n, l?.status === "success" ? l.data : void 0);
            return null == s
                ? (0, i.jsx)(g.q, { children: t.default_title ?? "" })
                : (0, i.jsx)(g.q, { children: e_(s) });
        },
        TitleIcon: function () {
            return (0, i.jsx)(u.TrophyIcon, { size: "xs", color: o.A.colors.ICON_STRONG, "aria-hidden": !0 });
        },
        HeaderAccessory: function (e) {
            let { hydration: t, guildId: l } = e,
                n = tt(l, t?.status === "success" ? t.data : void 0);
            return null == n || eb(n) ? null : (0, i.jsx)(tF, { data: n });
        },
        HeaderActions: function (e) {
            let { hydration: t, guildId: l, column: n } = e,
                s = t?.status === "success" ? t.data : void 0,
                a = tt(l, s);
            return "mini" !== w({ expanded: !1, column: n }) || (null != a && eb(a))
                ? null
                : (0, i.jsx)(m.m, {
                      text: C.intl.string(C.t.dcl9MQ),
                      children: (0, i.jsx)(x.K, {
                          variant: "icon-only",
                          size: "sm",
                          icon: f.MaximizeIcon,
                          "aria-label": C.intl.string(C.t.dcl9MQ),
                          disabled: null == a,
                          onClick: function () {
                              null != a &&
                                  null != s &&
                                  (h.default.track(ty.HAw.LEADERBOARD_CLICK, {
                                      location: "expand",
                                      guild_id: l,
                                      leaderboard_state: eN(a),
                                      leaderboard_view: w({ expanded: !1, column: n }),
                                      metric: ey(a.stat),
                                  }),
                                  (function (e) {
                                      let { guildId: t, data: l } = e,
                                          n = (e) => (0, i.jsx)(t$, { guildId: t, data: l, modalProps: e });
                                      (0, eA.mM)(() => Promise.resolve(n), {
                                          modalKey: "guild-space-leaderboard-expand",
                                      });
                                  })({ guildId: l, data: s }));
                          },
                      }),
                  });
        },
    },
    [d.a.POPULAR_GAMES]: {
        View: function (e) {
            let t,
                { widget: l, hydration: n, guildId: a, guildSpaceMode: r } = e,
                d = (function (e, t) {
                    let { requirement: l, hasFetchedConsents: n } = (0, X.T4)(e),
                        i = (0, M.bG)([Y.default], () => Y.default.getCurrentUser()?.id);
                    return s.useMemo(() => {
                        if (n)
                            return null == t || null == l || null == i
                                ? t
                                : {
                                      ...t,
                                      user_ids: t.user_ids.filter((e) => e !== i),
                                      games: t.games.map((e) => ({
                                          ...e,
                                          user_ids: e.user_ids.filter((e) => e !== i),
                                      })),
                                  };
                    }, [t, n, l, i]);
                })(a, n?.status === "success" ? n.data : void 0),
                o = tz({
                    onHoverEnd: s.useCallback(
                        (e) => {
                            let { duration: t, flush: n } = e;
                            null != d &&
                                h.default.track(
                                    ty.HAw.POPULAR_GAMES_HOVER,
                                    {
                                        guild_id: a,
                                        duration: t,
                                        popular_games_state: lm(d),
                                        popular_games_view: w({ expanded: !1, column: l.position.column }),
                                    },
                                    { flush: n },
                                );
                        },
                        [a, d, l.position.column],
                    ),
                    enabled: "view" === r,
                }),
                c = s.useCallback(
                    (e) => {
                        o(e?.closest("[data-guild-space-widget]") ?? null);
                    },
                    [o],
                );
            return (
                (t =
                    "edit" === r && null == n
                        ? (0, i.jsx)(D, {
                              minHeight: 273,
                              graphic: (0, i.jsx)(t4, { alt: "", ariaHidden: !0, width: 200 }),
                              title: C.intl.string(J.default.v59XPT),
                              subtitle: C.intl.string(J.default.Bayri1),
                          })
                        : n?.status === "error"
                          ? (0, i.jsx)(k, {})
                          : null == n || null == d || "idle" === n.status || "loading" === n.status
                            ? (0, i.jsx)(S, {})
                            : (0, i.jsx)(lv, {
                                  guildId: a,
                                  data: d,
                                  title: lb(l),
                                  column: l.position.column,
                                  disabled: "view" !== r,
                              })),
                (0, i.jsx)("div", { ref: c, children: t })
            );
        },
        Title: function (e) {
            let { widget: t } = e;
            return (0, i.jsx)(g.q, { children: lb(t) });
        },
        TitleIcon: function () {
            return (0, i.jsx)(e0.GameControllerIcon, { size: "xs", color: o.A.colors.ICON_STRONG, "aria-hidden": !0 });
        },
    },
    [d.a.POPULAR_MUSIC]: {
        View: function (e) {
            var t, l;
            let n,
                a,
                r,
                { guildId: d, widget: o, hydration: c, guildSpaceMode: u } = e,
                m =
                    ((t = o.id),
                    (n = s.useRef(null)),
                    (a = s.useCallback(
                        (e) => {
                            let { width: l } = e.contentRect;
                            lO(t, { isCompact: l < 480 });
                        },
                        [t],
                    )),
                    (0, t8.g)(n, a, [t], { fireOnMount: !0 }),
                    s.useEffect(
                        () => () => {
                            lU.setState((e) => {
                                if (null == e.byWidgetId[t]) return e;
                                let l = { ...e.byWidgetId };
                                return (delete l[t], { byWidgetId: l });
                            });
                        },
                        [t],
                    ),
                    n),
                x = lB(o.id),
                f = lP(o.id),
                g = lF(o.id),
                { isContributing: p, isSpotifyConnected: j, hasFetchedConsents: v } = (0, nW.MX)(d),
                b = c?.status === "success" ? c.data : void 0,
                { data: _, shouldHideCurrentUser: N } = (0, nW.qL)(d, b),
                y = "edit" === u,
                A = null != b && lS(b),
                I = !x && !y && !A,
                C = lH({ guildId: d, widgetId: o.id, data: _ }),
                E = (function (e) {
                    let { guildId: t, widgetId: l, data: n, enabled: i } = e,
                        a = lP(l),
                        r = lB(l);
                    return tz({
                        onHoverEnd: s.useCallback(
                            (e) => {
                                let { duration: l, flush: i } = e;
                                null != n &&
                                    h.default.track(
                                        ty.HAw.POPULAR_MUSIC_HOVER,
                                        {
                                            guild_id: t,
                                            duration: l,
                                            popular_music_state: lT(n, a),
                                            popular_music_view: a,
                                            popular_music_layout: lw(r),
                                        },
                                        { flush: i },
                                    );
                            },
                            [t, n, a, r],
                        ),
                        segmentKey: `${a}:${lw(r)}`,
                        enabled: i,
                    });
                })({ guildId: d, widgetId: o.id, data: _, enabled: "view" === u }),
                T = s.useCallback(
                    (e) => {
                        E(e?.closest("[data-guild-space-widget]") ?? null);
                    },
                    [E],
                ),
                w = (0, l_.A)(m, T);
            lW({ guildId: d, widgetId: o.id, data: _, length: 0, isAtEnd: !1, disabled: y || !A });
            let R =
                    "view" === u && v && !p
                        ? (0, i.jsx)(ni, {
                              guildId: d,
                              widgetName: nK(o),
                              isCompact: x,
                              isSpotifyConnected: j,
                              onClick: () => C("contribution_upsell"),
                          })
                        : null,
                D =
                    y || A || c?.status !== "success" || f === lC.TOP_LISTENERS
                        ? null
                        : ((l = c.data),
                          null ==
                          (r =
                              l.ranked_songs.find((e) => e.track_external_id === g && null != e.cover_art_hash)
                                  ?.cover_art_hash ??
                              l.ranked_songs.find((e) => null != e.cover_art_hash)?.cover_art_hash)
                              ? null
                              : l0.RQ.IMAGE(r));
            return (0, i.jsxs)("div", {
                className: n$.rf,
                ref: w,
                children: [
                    null != D &&
                        (0, i.jsx)("div", {
                            className: n$.G,
                            "aria-hidden": !0,
                            children: (0, i.jsx)("img", { className: n$.LZ, src: D, alt: "" }),
                        }),
                    (0, i.jsx)("div", {
                        className: n$.Qs,
                        children: (0, i.jsx)("div", {
                            id: lM(o.id),
                            className: n$.nd,
                            role: I ? "tabpanel" : "group",
                            tabIndex: 0,
                            "aria-label": I ? void 0 : lR(f),
                            "aria-labelledby": I ? lD(o.id, f) : void 0,
                            children: (function () {
                                if (y && c?.status !== "success") return (0, i.jsx)(nS, { isCompact: x });
                                if (null == c || "idle" === c.status || "loading" === c.status)
                                    return (0, i.jsx)(S, {});
                                if ("error" === c.status) return (0, i.jsx)(k, {});
                                if (A) return (0, i.jsx)(nu, { onSettingsClick: () => C("empty_state_settings") });
                                if (null == _) return (0, i.jsx)(S, {});
                                switch (f) {
                                    case lC.TOP_SONGS:
                                        return (0, i.jsx)(nB, { guildId: d, widgetId: o.id, isCompact: x, data: _ });
                                    case lC.TOP_ARTISTS:
                                        return (0, i.jsx)(l8, { guildId: d, widgetId: o.id, isCompact: x, data: _ });
                                    case lC.TOP_LISTENERS:
                                        return (0, i.jsx)(nC, {
                                            guildId: d,
                                            widgetId: o.id,
                                            data: _,
                                            shouldHideCurrentUser: N,
                                            upsell: R,
                                        });
                                }
                            })(),
                        }),
                    }),
                    f !== lC.TOP_LISTENERS && R,
                ],
            });
        },
        Title: function (e) {
            let { widget: t } = e;
            return (0, i.jsx)(g.q, { children: nK(t) });
        },
        TitleIcon: function () {
            return (0, i.jsx)(lN.SpotifyNeutralIcon, { size: "xs", color: o.A.colors.ICON_STRONG, "aria-hidden": !0 });
        },
        ViewHeaderTrailing: function (e) {
            let { widget: t, hydration: l, guildId: n, title: s } = e,
                a = lB(t.id),
                r = lP(t.id),
                { data: d } = (0, nW.qL)(n, l?.status === "success" ? l.data : void 0);
            function o(e, l) {
                if (e !== r) {
                    var i;
                    (lz({ guildId: n, data: d, view: e, isCompact: a, location: l }),
                        (i = t.id),
                        (lU.getState().byWidgetId[i] ?? lG).view !== e && lO(i, { view: e, selectedTrackId: null }));
                }
            }
            return l?.status === "success" && lS(l.data)
                ? null
                : a
                  ? (0, i.jsx)(nH, { widgetId: t.id, onSelect: (e) => o(e, "view_select") })
                  : (0, i.jsx)(lI, {
                        label: s,
                        tabs: lE.map((e) => ({ id: e, label: lR(e) })),
                        selectedId: r,
                        panelId: lM(t.id),
                        getTabId: (e) => lD(t.id, e),
                        onSelect: (e) => o(e, "view_tab"),
                    });
        },
    },
    [d.a.WHITEBOARD]: {
        View: function (e) {
            let t,
                l,
                n = (0, nX.n)(),
                a = (0, M.bG)(
                    [nV.A, nZ.A],
                    () => {
                        let e = null != n ? nV.A.getChannel(n) : void 0;
                        return null != e && nZ.A.can(ty.xBc.USE_EMBEDDED_ACTIVITIES, e);
                    },
                    [n],
                ),
                d = (0, M.bG)(
                    [n6.Ay],
                    () => {
                        let e = n6.Ay.getCurrentEmbeddedActivity();
                        return null == e ||
                            e.applicationId !== n7.NW ||
                            e.location.kind !== il.T.GUILD_CHANNEL ||
                            e.location.channel_id !== n
                            ? null
                            : e;
                    },
                    [n],
                ),
                o = (0, M.bG)([n6.Ay], () => n6.Ay.isLaunchingActivity(), []),
                { authResolved: c, isAuthorized: u } =
                    ((t = (0, M.bG)(
                        [n8.A],
                        () => n8.A.getFetchStateForApplication(n7.NW) === n8.FetchState.FETCHED,
                        [],
                    )),
                    (l = (0, M.bG)(
                        [n8.A, ed.A],
                        () => {
                            let e = n8.A.getNewestTokenForApplication(n7.NW);
                            if (null == e) return !1;
                            let t = ed.A.getApplication(n7.NW),
                                l = t?.integrationTypesConfig?.[nJ.b.USER_INSTALL]?.oauth2InstallParams?.scopes;
                            if (null == l) return !0;
                            let n = new Set(e.scopes);
                            return l.every((e) => n.has(e));
                        },
                        [],
                    )),
                    s.useEffect(() => {
                        (n8.A.getFetchStateForApplication(n7.NW) === n8.FetchState.NOT_FETCHED && n4.A.fetch([n7.NW]),
                            null == ed.A.getApplication(n7.NW) && (0, n9.TA)(n7.NW));
                    }, []),
                    { authResolved: t, isAuthorized: l }),
                m = s.useRef(!1);
            s.useEffect(() => {
                null == d && null != n && a && c && u && !m.current && ((m.current = !0), ie(n));
            }, [a, n, d, c, u]);
            let x = s.useCallback(() => {
                    null != n && ((m.current = !0), ie(n));
                }, [n]),
                f = null != n && c && !u;
            return null == n
                ? (0, i.jsx)(N.B, {
                      className: ir.kL,
                      align: "center",
                      justify: "center",
                      children: (0, i.jsx)(r, { alt: "", width: 200, height: 192 }),
                  })
                : a
                  ? (0, i.jsxs)("div", {
                        className: ir.kL,
                        children: [
                            null != d &&
                                (0, i.jsx)(ia.A, {
                                    frameId: (0, ii.Ri)(d),
                                    level: is.A.WithinAppContent,
                                    className: ir.t$,
                                }),
                            null == d &&
                                f &&
                                (0, i.jsx)("div", {
                                    className: ir.P5,
                                    children: (0, i.jsx)(H.$, {
                                        variant: "secondary",
                                        text: C.intl.string(J.default.PSuly6),
                                        loading: o,
                                        onClick: x,
                                    }),
                                }),
                        ],
                    })
                  : (0, i.jsx)("div", {
                        className: ir.kL,
                        children: (0, i.jsx)("div", {
                            className: ir.m0,
                            children: (0, i.jsx)(_.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: C.intl.string(J.default["nXc/MQ"]),
                            }),
                        }),
                    });
        },
        Edit: function (e) {
            let { cancel: t } = e,
                l = (0, M.bG)([tM.A], () => tM.A.getGuildId()),
                n = nQ.default.castGuildIdAsEveryoneGuildRoleId(l),
                a = (0, nX.n)(),
                r = (0, M.bG)([nV.A], () => (null != a ? nV.A.getChannel(a) : void 0), [a]),
                d = (0, M.bG)([nZ.A], () => null != r && nZ.A.can(ty.xBc.MANAGE_ROLES, r), [r]),
                o = (0, M.bG)([nq.A], () => (null == l ? it : nq.A.getSortedRoles(l).filter((e) => e.id !== n)), [
                    l,
                    n,
                ]),
                c = s.useMemo(() => {
                    let e;
                    return null != r
                        ? null != (e = r.permissionOverwrites[r.guild_id]) &&
                          n0.zy(e.deny, ty.xBc.USE_EMBEDDED_ACTIVITIES)
                            ? o
                                  .filter((e) => {
                                      let t = r.permissionOverwrites[e.id];
                                      return null != t && n0.zy(t.allow, ty.xBc.USE_EMBEDDED_ACTIVITIES);
                                  })
                                  .map((e) => e.id)
                            : []
                        : [];
                }, [r, o]),
                [u, m] = s.useState(null),
                [x, f] = s.useState(!1),
                [h, g] = s.useState(!1),
                p = u ?? c,
                j = s.useMemo(() => o.map((e) => ({ id: e.id, label: e.name, value: e.id })), [o]);
            return null == r
                ? null
                : (0, i.jsxs)(N.B, {
                      gap: 16,
                      children: [
                          (0, i.jsx)(nY.Z, {
                              selectionMode: "multiple",
                              label: C.intl.string(J.default.XXLbfv),
                              description: C.intl.string(J.default.XrpYIG),
                              placeholder: C.intl.string(J.default.pp6WeD),
                              options: j,
                              value: p,
                              onSelectionChange: function (e) {
                                  (g(!1), m(e));
                              },
                              disabled: !d || x,
                              fullWidth: !0,
                              wrapTags: !0,
                          }),
                          !d &&
                              (0, i.jsx)(tw.w, {
                                  type: "warning",
                                  message: C.intl.string(J.default.UPLtlA),
                                  role: "none",
                              }),
                          h &&
                              (0, i.jsx)(tw.w, {
                                  type: "critical",
                                  message: C.intl.string(J.default.xyCJYs),
                                  role: "alert",
                              }),
                          (0, i.jsxs)(tR.e, {
                              fullWidth: !0,
                              children: [
                                  (0, i.jsx)(H.$, {
                                      variant: "secondary",
                                      text: C.intl.string(C.t["ETE/oC"]),
                                      onClick: t,
                                      disabled: x,
                                  }),
                                  (0, i.jsx)(H.$, {
                                      variant: "primary",
                                      text: C.intl.string(C.t["R3BPH+"]),
                                      onClick: async function () {
                                          if (null != r) {
                                              (g(!1), f(!0));
                                              try {
                                                  (await (async function (e) {
                                                      let { channel: t, selectedRoleIds: l } = e,
                                                          n = [];
                                                      if (l.length > 0)
                                                          for (let e of (n.push({
                                                              id: t.guild_id,
                                                              type: n2.r2.ROLE,
                                                              allow: n5.x3,
                                                              deny: ty.xBc.USE_EMBEDDED_ACTIVITIES,
                                                          }),
                                                          l))
                                                              n.push({
                                                                  id: e,
                                                                  type: n2.r2.ROLE,
                                                                  allow: ty.xBc.USE_EMBEDDED_ACTIVITIES,
                                                                  deny: n5.x3,
                                                              });
                                                      let i = await (0, n1.RT)(t.id, { permissionOverwrites: n });
                                                      if (!i.ok) throw i;
                                                  })({ channel: r, selectedRoleIds: p }),
                                                      t());
                                              } catch {
                                                  (f(!1), g(!0));
                                              }
                                          }
                                      },
                                      disabled: !d,
                                      loading: x,
                                  }),
                              ],
                          }),
                      ],
                  });
        },
        LockedPreview: r,
    },
};
