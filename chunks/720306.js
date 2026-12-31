let l, r, i;
n.d(t, { A: () => x4 });
var a,
    s,
    u = n(477900),
    o = n(582128),
    c = n(503698),
    d = n.n(c),
    f = n(806163),
    m = n(855986),
    h = n(858899),
    p = n(663417),
    g = n(534890),
    x = n(323384),
    v = n(70688),
    b = n(625903),
    j = n(259730),
    y = n(604525),
    w = n(534514),
    k = n(834730),
    A = n(43990),
    I = n(64656),
    S = n(646973),
    C = n(742589),
    N = n(723702),
    E = n(839214);
let _ = Object.freeze({ active: !1 }),
    M = Object.freeze({ active: !0 }),
    P = new Map(),
    R = new Set();
function T() {
    for (let e of [...R])
        try {
            e();
        } catch (e) {
            console.error("[conjure] design feedback subscriber threw", e);
        }
}
function L(e) {
    P.has(e) || (P.set(e, M), T());
}
function D(e) {
    P.delete(e) && T();
}
function F(e) {
    return (
        R.add(e),
        () => {
            R.delete(e);
        }
    );
}
function O(e) {
    let t = o.useCallback(() => (null == e ? _ : (P.get(e) ?? _)), [e]);
    return o.useSyncExternalStore(F, t, t);
}
(n(134528), n(947204));
let q = { past: [], present: [], future: [] };
function G(e, t) {
    return { past: [...e.past, e.present], present: t, future: [] };
}
function U(e, t, n) {
    return { x: e.x + t, y: e.y + n };
}
function $(e, t, n) {
    switch (e.kind) {
        case "marker":
        case "erase":
            return { ...e, points: e.points.map((e) => U(e, t, n)) };
        case "circle":
        case "square":
            return { ...e, from: U(e.from, t, n), to: U(e.to, t, n) };
        case "text":
            return { ...e, at: U(e.at, t, n) };
    }
}
function B(e) {
    return e.some((e) => "erase" !== e.kind);
}
function z(e, t) {
    switch (e.kind) {
        case "marker":
            return e.points.length > 1;
        case "erase":
            return e.points.length > 0;
        case "circle":
        case "square": {
            let n = e.width * t.width;
            return Math.abs(e.to.x - e.from.x) * t.width >= n && Math.abs(e.to.y - e.from.y) * t.height >= n;
        }
        case "text":
            return "" !== e.text.trim();
    }
}
function W(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function K(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function H(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => K(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = K(e.from, t),
                l = K(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = K(e.at, t),
                l = e.size * t.width;
            return { x: n.x, y: n.y, width: e.text.length * l * 0.6, height: l };
        }
    }
}
function V(e) {
    return B(e.history.present) && e.sketchDismissedFor !== e.history.present;
}
let X = [3, 6, 12],
    Y = [10, 20, 40],
    Z = new Map(),
    Q = (0, E.D)(() => ({ byProject: {} })),
    J = {
        active: !0,
        tool: "pick",
        lastShape: "circle",
        markerSize: 1,
        eraserSize: 1,
        colorId: "red",
        history: q,
        sketchDismissedFor: null,
        chatFocusRequest: 0,
        keptStill: null,
    };
function ee(e) {
    return Q.getState().byProject[e] ?? null;
}
function et(e, t) {
    let n = ee(e);
    if (null == n) return;
    let l = t(n);
    if (l === n) return;
    let { byProject: r } = Q.getState();
    Q.setState({ byProject: { ...r, [e]: l } });
}
function en(e, t) {
    null == t ? Z.delete(e) : Z.set(e, t);
}
function el(e) {
    return Z.get(e)?.() ?? Promise.resolve(null);
}
function er(e) {
    let t = ee(e);
    if (null != t) {
        if (!V(t)) return void ei(e);
        (t.active && et(e, (t) => ({ ...t, active: !1, keptStill: el(e) })), D(e));
    }
}
function ei(e) {
    if (null == ee(e)) return;
    let { [e]: t, ...n } = Q.getState().byProject;
    (Q.setState({ byProject: n }), D(e));
}
function ea(e, t) {
    null != ee(e) &&
        (et(e, (e) =>
            e.tool === t ? e : { ...e, tool: t, lastShape: "circle" === t || "square" === t ? t : e.lastShape },
        ),
        "pick" === t ? L(e) : D(e));
}
function es(e, t) {
    et(e, (e) => {
        let n = (function (e, t) {
            switch (t.type) {
                case "commit":
                    return G(e, [...e.present, t.shape]);
                case "move":
                    if ((0 === t.dx && 0 === t.dy) || !e.present.some((e) => e.id === t.id)) return e;
                    return G(
                        e,
                        e.present.map((e) => (e.id === t.id ? $(e, t.dx, t.dy) : e)),
                    );
                case "remove": {
                    let n = e.present.filter((e) => e.id !== t.id);
                    return n.length === e.present.length ? e : G(e, n);
                }
                case "clear":
                    return 0 === e.present.length ? e : G(e, []);
                case "undo": {
                    let t = e.past.at(-1);
                    if (null == t) return e;
                    return { past: e.past.slice(0, -1), present: t, future: [e.present, ...e.future] };
                }
                case "redo": {
                    let [t, ...n] = e.future;
                    if (null == t) return e;
                    return { past: [...e.past, e.present], present: t, future: n };
                }
            }
        })(e.history, t);
        return n === e.history ? e : { ...e, history: n };
    });
}
function eu(e) {
    et(e, (e) => ({ ...e, chatFocusRequest: e.chatFocusRequest + 1 }));
}
function eo(e) {
    return Q.useState((t) => null != e && t.byProject[e]?.active === !0);
}
var ec = n(944349),
    ed = n(314116),
    ef = n(716594),
    em = n(949757),
    eh = n(800202),
    ep = n(215380),
    eg = n(146587),
    ex = n(263150),
    ev = n(536608),
    eb = n(596556),
    ej = n(2177);
let ey = new Set(),
    ew = null;
function ek(e, t) {
    let n = o.useRef(t);
    (o.useLayoutEffect(() => {
        n.current = t;
    }),
        o.useEffect(() => {
            if (null == e) return;
            let t = (t) => {
                t === e && n.current();
            };
            return (
                ey.add(t),
                () => {
                    ey.delete(t);
                }
            );
        }, [e]));
}
var eA = n(253932);
function eI() {
    return eA.Q_.useSetting() || !1;
}
var eS = n(573083),
    eC = n(899434);
let eN = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function eE(e) {
    return eN.useConfig({ location: e }).enabled;
}
var e_ = n(686507),
    eM = n(380682),
    eP = n(128761),
    eR = n(503922),
    eT = n(967008),
    eL = n(227007),
    eD = n(398773),
    eF = n(735769),
    eO = n(381991),
    eq = n(513845),
    eG = n(802905),
    eU = n(111256),
    e$ = n(951178);
let eB = { width: 320, height: 240 };
function ez(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eB;
}
function eW(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function eK(e) {
    return ez(e?.preview_overlay_widget ?? null);
}
var eH = n(463660),
    eV = n(855859),
    eX = n(238490),
    eY = n(355028),
    eZ = n(71393),
    eQ = n(576705),
    eJ = n(260498),
    e0 = n(814662),
    e1 = n(738604),
    e2 = n(378749),
    e5 = n(652215),
    e4 = n(991690),
    e3 = n(294323),
    e6 = n(627363),
    e7 = n(457827),
    e8 = n(25451),
    e9 = n(46653),
    te = n(373677),
    tt = n(754027);
let tn = [],
    tl = [];
var tr = n(289873),
    ti = n(782134),
    ta = n(722701),
    ts = n(894443),
    tu = n(73153),
    to = n(878014),
    tc = n(233470),
    td = n(624048),
    tf = n(357858),
    tm = n(429582),
    th = n(343030),
    tp = n(625180),
    tg = n(91242),
    tx = n(759829),
    tv = n(11411),
    tb = n(206600),
    tj = n(771293),
    ty = n(646514),
    tw = n(306788),
    tk = n(140735),
    tA = n(775602),
    tI = n(218394);
function tS(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var tC = n(179509),
    tN = n(886540);
function tE(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, tN.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var t_ = n(178630),
    tM = n(798556);
let tP = [
        [ep.default["3eDPxr"], ep.default["9roTln"]],
        [ep.default.swzUJ3, ep.default.h9rT1n],
        [ep.default["UNrBO+"], ep.default["S/2dV7"]],
        [ep.default["5BJABd"], ep.default.jJEtPS],
        [ep.default.UIr83d, ep.default["3MFXfs"]],
    ],
    tR =
        ((l = null),
        (r = 0),
        (i = -1 / 0),
        {
            take: () => (r > 0 || Date.now() - i < 2e3 ? l : null),
            save: (e) => {
                l = e;
            },
            hold: () => (
                (r += 1),
                () => {
                    0 == (r -= 1) && (i = Date.now());
                }
            ),
        });
function tT(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, tI.j)(),
        a = (0, m.bG)([tA.Ay], () => tA.Ay.useReducedMotion),
        s = (0, m.bG)(
            [tC.A, eb.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = tC.A.getMessages(r);
                return e.length > 0
                    ? null != tE(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        tS({
                            historyLoaded: tC.A.hasLoadedHistory(r),
                            historyUnavailable: tC.A.isHistoryUnavailable(r),
                            connState: eb.Ay.getConnState(r),
                        })
                      ? "waiting"
                      : "tips";
            },
            [r, l],
        ),
        c = "plan" === s,
        f = "tips" === s ? r : null,
        [h, p] = o.useState(f),
        g = c && h === r && !a;
    g || h === f || p(f);
    let [x, v] = o.useState(!1),
        [b, j] = o.useState(!1),
        y = x || b || !i || c,
        { rotation: w, continued: A } = (function (e) {
            let [t] = o.useState(tR.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * tP.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => tR.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), tR.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), tR.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % tP.length, previous: e.index })));
                        },
                        Math.max(0, t - Date.now()),
                    );
                    return () => clearTimeout(n);
                }, [e, i]),
                { rotation: n, continued: null != t }
            );
        })(y),
        [I, S] = o.useState(A);
    c && (I || x || b) && (S(!1), v(!1), j(!1));
    let C = o.useCallback((e) => {
        e.target.matches(":focus-visible") && j(!0);
    }, []);
    return (0, u.jsxs)("div", {
        className: d()(t, tM.zr, { [t_.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(tM.Qs, { [tM.Gc]: g }),
                      onAnimationEnd: () => p(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: tM.L0,
                              children: (0, u.jsx)(tw.TopicsIcon, {
                                  size: "md",
                                  color: ty.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eg.intl.string(ep.default.YkMlvW),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: eg.intl.string(ep.default["6JvkWE"]),
                          }),
                      ],
                  })
                : null,
            "tips" === s || g
                ? (0, u.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: d()(tM.Qs, tM.Xq, { [tM.Hu]: !I && !c, [tM.dv]: g }),
                      inert: c,
                      "aria-hidden": c,
                      "aria-label": eg.intl.string(ep.default.apJvcn),
                      "aria-live": y ? "polite" : "off",
                      tabIndex: c ? -1 : 0,
                      onMouseOver: () => v(!0),
                      onMouseLeave: () => v(!1),
                      onFocus: C,
                      onBlur: () => j(!1),
                      children: [
                          (0, u.jsx)(k.E, {
                              className: tM.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eg.intl.string(ep.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: tM.t$,
                              children: tP.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: tM.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: eg.intl.string(n),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: eg.intl.string(l),
                                              }),
                                          ],
                                      },
                                      t,
                                  );
                              }),
                          }),
                      ],
                  })
                : null,
            l ? (0, u.jsx)(tk.A, { tag: "div", role: "status", children: eg.intl.string(eg.t.ZTNur7) }) : null,
        ],
    });
}
function tL(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: t_.u1, role: "status", children: (0, u.jsx)(tr.y, {}) })
        : (0, u.jsx)(tk.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eg.intl.string(eg.t.ZTNur7),
          });
}
var tD = n(111534);
function tF(e) {
    return { width: e ? 844 : 390, height: e ? 390 : 844 };
}
var tO = n(685364),
    tq = n(944100);
function tG(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let tU = { opacity: "", visibility: "", clipPath: "" };
var t$ = n(924464);
function tB(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function tz(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1, scalable: a = !0 } = e,
        { mobile: s, landscape: c } = (0, m.cf)([tD.A], () => ({
            mobile: tD.A.isBuilderPreviewMobile(),
            landscape: tD.A.isBuilderPreviewLandscape(),
        })),
        f = o.useRef(null),
        h = o.useRef(null),
        p = o.useRef(null),
        g = o.useRef(null),
        x = o.useRef(null),
        [v, b] = o.useState(null),
        [j, y] = o.useState({ mobile: s, landscape: c });
    o.useLayoutEffect(() => {
        let e = h.current;
        if (null == e) return;
        let t = null,
            l = null,
            r = tU;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, tU), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = tq.A.getFrameEntry(n)?.container ?? null,
                        u = tq.A.getWinningTarget(n),
                        o = null != e && null != s && null != u && e.contains(u) && !e.contains(s);
                    ((o && s === l) || a(),
                        o &&
                            ((l = s),
                            i(
                                s,
                                (function (e, t) {
                                    let n = 1;
                                    for (
                                        let l = t;
                                        null != l && ((n *= tG(getComputedStyle(l).opacity, 1)), l !== e);
                                        l = l.parentElement
                                    );
                                    return {
                                        opacity: n >= 1 ? "" : String(n),
                                        visibility: "hidden" === getComputedStyle(t).visibility ? "hidden" : "",
                                        clipPath: (function (e, t) {
                                            let n = getComputedStyle(e);
                                            if ("hidden" !== n.overflowX && "clip" !== n.overflowX) return "";
                                            let l = e.getBoundingClientRect(),
                                                r = t.getBoundingClientRect(),
                                                i = e.offsetWidth > 0 && l.width > 0 ? l.width / e.offsetWidth : 1,
                                                a = t.offsetWidth > 0 && r.width > 0 ? r.width / t.offsetWidth : 1,
                                                s = l.left + e.clientLeft * i,
                                                u = l.top + e.clientTop * i,
                                                o = s + e.clientWidth * i,
                                                c = u + e.clientHeight * i,
                                                d = [u - r.top, r.right - o, r.bottom - c, s - r.left]
                                                    .map((e) => `${Math.max(0, Math.round((e / a) * 100) / 100)}px`)
                                                    .join(" "),
                                                f =
                                                    Math.round(
                                                        ((Math.max(0, tG(n.borderTopLeftRadius, 0) - e.clientLeft) *
                                                            i) /
                                                            a) *
                                                            100,
                                                    ) / 100;
                                            return `inset(${d} round ${f}px)`;
                                        })(e, t),
                                    };
                                })(e, u),
                            ),
                            (t = requestAnimationFrame(r))));
                })();
        }
        let u = tq.A.subscribe(s);
        return (
            s(),
            () => {
                (u(), null != t && cancelAnimationFrame(t), a());
            }
        );
    }, [n, h]);
    let w = j.mobile !== s || j.landscape !== c,
        k = w && !i && !r;
    w && !k && y({ mobile: s, landscape: c });
    let A = l && !j.mobile;
    (o.useLayoutEffect(() => {
        let e = f.current,
            t = h.current;
        if (null == e || null == t) return;
        function n() {
            if (null == e || null == t) return;
            let n = getComputedStyle(e),
                l = tB(n.paddingLeft) + tB(n.paddingRight),
                r = tB(n.paddingTop) + tB(n.paddingBottom),
                i = {
                    width: Math.max(0, e.clientWidth - l),
                    height: Math.max(0, e.clientHeight - r),
                    borderWidth: t.offsetWidth - t.clientWidth,
                    borderHeight: t.offsetHeight - t.clientHeight,
                },
                a = p.current;
            (null == a ||
                a.width !== i.width ||
                a.height !== i.height ||
                a.borderWidth !== i.borderWidth ||
                a.borderHeight !== i.borderHeight) &&
                ((p.current = i), b(i));
        }
        n();
        let l = new ResizeObserver(n);
        return (l.observe(e), () => l.disconnect());
    }, [l, A, j.mobile]),
        o.useLayoutEffect(() => {
            let e = h.current;
            if (null != e)
                return (
                    i || (x.current = (0, tO.Tr)(e)),
                    () => {
                        e.classList.contains(t_.I0) || (0, tO.jp)(e);
                    }
                );
        }, [i]),
        o.useLayoutEffect(() => {
            if (!k) return;
            let e = h.current,
                t = g.current,
                n =
                    null == t
                        ? 0
                        : Math.max(
                              0,
                              ...getComputedStyle(t)
                                  .transitionDuration.split(",")
                                  .map((e) => 1e3 * Number.parseFloat(e))
                                  .filter(Number.isFinite),
                          );
            function l(e) {
                ((x.current = e), y({ mobile: s, landscape: c }));
            }
            if (null == e || null == t || 0 === n) return void l(null);
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, tO.eh)(e) });
            if (0 === Number(getComputedStyle(t).opacity)) return void r();
            function i(e) {
                e.target === t && "opacity" === e.propertyName && r();
            }
            t.addEventListener("transitionend", i);
            let a = window.setTimeout(r, n + 100);
            return () => {
                (t.removeEventListener("transitionend", i), window.clearTimeout(a));
            };
        }, [k, s, c]),
        o.useLayoutEffect(() => {
            let e = h.current,
                t = x.current;
            null != e && null != t && null != v && ((x.current = null), (0, tO.JR)(e, t, !1));
        }, [j, v]));
    let I = null != v && v.width > 0 && v.height > 0 ? v : null,
        S = null == I ? void 0 : { width: I.width - I.borderWidth, height: I.height - I.borderHeight },
        C = j.mobile
            ? (function (e, t) {
                  let n = tF(e);
                  if (
                      null == t ||
                      !Number.isFinite(t.width) ||
                      !Number.isFinite(t.height) ||
                      t.width <= 0 ||
                      t.height <= 0
                  )
                      return { viewport: n, scale: 1, width: n.width, height: n.height };
                  let l = Math.min(t.width / n.width, t.height / n.height);
                  return { viewport: n, scale: l, width: n.width * l, height: n.height * l };
              })(j.landscape, a ? S : void 0)
            : null,
        N =
            null == C || a || null == S
                ? null
                : { width: Math.min(C.viewport.width, S.width), height: Math.min(C.viewport.height, S.height) },
        E =
            null == C
                ? void 0
                : {
                      "--custom-conjure-phone-lens-width": `${(N?.width ?? C.width) + (I?.borderWidth ?? 0)}px`,
                      "--custom-conjure-phone-lens-height": `${(N?.height ?? C.height) + (I?.borderHeight ?? 0)}px`,
                      ...(a
                          ? {
                                "--custom-conjure-phone-viewport-width": `${C.viewport.width}px`,
                                "--custom-conjure-phone-viewport-height": `${C.viewport.height}px`,
                                "--custom-conjure-phone-viewport-scale": String(C.scale),
                            }
                          : {}),
                  };
    return (0, u.jsx)("div", {
        ref: f,
        className: d()(t$.dw, { [t$.PQ]: j.mobile }),
        children: (0, u.jsx)("div", {
            ref: h,
            className: d()(t$.hq, { [t$.FP]: null != C, [t_.Gt]: l, [t_.kH]: !i, [t_.I0]: r, [t_.Zy]: k }),
            "data-conjure-preview-full-bleed": A ? "" : void 0,
            "data-conjure-preview-phone": l && j.mobile ? "" : void 0,
            style: E,
            children: (0, u.jsx)("div", {
                ref: g,
                className: d()(t$.R9, t_.hv, { [t$.Vg]: null != C && a }),
                children: t,
            }),
        }),
    });
}
var tW = n(347927);
function tK(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(tW.Bf, l && tW.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: tW.Ux,
                children: [
                    (0, u.jsx)(w.D, { variant: "heading-sm/semibold", color: "text-default", children: t }),
                    null != n
                        ? (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-subtle", children: n })
                        : null,
                ],
            }),
            r,
        ],
    });
}
var tH = n(9039),
    tV = n(332383),
    tX = n(165610),
    tY = n(957272);
let tZ = d()(tY.qs, t_.Gt);
function tQ(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(tJ, { ...e, onRetry: l }, i) : (0, u.jsx)(t0, { ...e, onRetry: l }, i);
}
function tJ(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tX.VA)(t, n),
        c = null != (0, tx.A)(s),
        { data: d, isLoading: f } = (0, e6.YY)(t),
        m = null != d && !(0, to.D)(d),
        h = m || (null == d && f),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tc.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != tg.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tp.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
                } catch {
                    e || g(!0);
                }
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, s, h]),
    c)
        ? (0, u.jsx)(t0, { ...e })
        : m
          ? (0, u.jsx)(t2, { state: tb.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(t2, { state: p ? tb.n.Error : tb.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function t0(e) {
    let {
            applicationId: t,
            surface: n,
            launch: l,
            frameOverlay: r,
            framed: i = !0,
            screenExpected: a = !1,
            isAutomod: s = !1,
            projectId: c,
            plainLoading: d = !1,
            onRetry: f,
        } = e,
        { frame: m, state: h } = (0, tb.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = o.useState(!1),
        x = o.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tc.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, tj.A)(t, n), h === tb.n.Launched)) {
        let e = (0, u.jsx)(tv.A, { frameId: m.id, level: th.A.WithinAppContent, className: tY.Z7, overlay: r });
        return (0, tt.Q5)(n) || (0, tt.UT)(m)
            ? (0, u.jsx)(t1, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === tb.n.DoesNotSupportSurface
        ? (0, u.jsx)(t2, { state: tb.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: p })
        : (0, u.jsx)(t2, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function t1(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, tV.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tH.Sl, {}) : null, r] });
    return (0, tt.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: tY.bX, children: (0, u.jsx)(tL, { plain: l || !n }) }),
                  (0, u.jsx)(tz, {
                      frameId: t.id,
                      framed: n,
                      hidden: !o,
                      instant: s,
                      scalable: !s || (0, tm.GS)(),
                      children: c,
                  }),
              ],
          });
}
function t2(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? tZ : tY.qs;
    switch (t) {
        case tb.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(tK, {
                    title: eg.intl.string(ep.default["9kpdo7"]),
                    body: eg.intl.string(ep.default.iIA8Nj),
                }),
            });
        case tb.n.NoApplication:
            return (0, u.jsx)(tT, { className: tY.qs, framed: n, projectId: l ? null : i });
        case tb.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tH.Sl, {}) : null,
                    (0, u.jsx)(tK, {
                        wide: r,
                        title: eg.intl.string(r ? ep.default.JZvIcM : ep.default["7k4GyN"]),
                        body: eg.intl.string(r ? ep.default.VXcQmF : ep.default.zdIy3R),
                    }),
                ],
            });
        case tb.n.Error:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    (0, u.jsx)(w.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eg.intl.string(ep.default.lTPbnG),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: tY.tj,
                        children: eg.intl.string(ep.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: tY.pb,
                        children: (0, u.jsx)(A.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eg.intl.string(ep.default["WFJ/vb"]),
                            onClick: a,
                            loading: s,
                        }),
                    }),
                ],
            });
        case tb.n.AwaitingLaunch:
        case tb.n.Loading:
            return (0, u.jsx)(tL, { plain: l || !n });
    }
}
var t5 = n(308528),
    t4 = n(334738),
    t3 = n(173346),
    t6 = n(355622),
    t7 = n(734057),
    t8 = n(531685),
    t9 = n(365971);
let ne = null,
    nt = new Map();
var nn = n(703462);
function nl(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(nn.fB, t_.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(x.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function nr(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, tO.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(nn.gK, t_.Gt, t_.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(nn.$w, t_.hv),
                children: [
                    (0, u.jsx)(tH.Sl, {}),
                    (0, u.jsx)(t3.A, { channel: t, guild: null, chatInputType: t6.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function ni(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eE("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, m.bG)(
            [t7.A, e9.default],
            () =>
                null != c
                    ? t7.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== ne) return null;
                            let l = nt.get(`${t}:${n}`),
                                r = null != l ? t7.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e9.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && t5.default.preload(e5.ME, t);
        }, [t]),
        (n = (0, m.bG)([t8.A], () => t8.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, t9.Xg)();
            return (
                (0, t4.yl)(t, e),
                () => {
                    (0, t4.dm)(t, e);
                }
            );
        }, [t, n]));
    let [h, p] = o.useState(null),
        g = h === r;
    return (o.useEffect(() => {
        if (null != f || g) return;
        let e = !1;
        return (
            (i
                ? (async function (e, t) {
                      let n = e9.default.getId(),
                          l = await (0, eq.CN)(e);
                      if (null == n || e9.default.getId() !== n) return l;
                      ne !== n && (nt.clear(), (ne = n));
                      let r = `${e}:${t}`;
                      (nt.delete(r), nt.set(r, l));
                      let i = nt.keys().next();
                      return (nt.size > 8 && !0 !== i.done && nt.delete(i.value), l);
                  })(l, r)
                : (0, eq.CN)(l)
            ).then(
                (t) => {
                    e || s({ previewApplicationId: r, channelId: t });
                },
                () => {
                    e || p(r);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [l, r, f, g, i]),
    g)
        ? (0, u.jsx)(nl, { message: eg.intl.string(ep.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(nn.fB, t_.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(tr.y, {}),
            })
          : (0, u.jsx)(nr, { channel: f });
}
var na = n(765671),
    ns = n(596977),
    nu = n(493490),
    no = n(17742);
let nc = [];
function nd(e) {
    let t = (0, m.bG)([nu.A], () => (null != e ? nu.A.getCaptures(e) : nc)),
        n = (0, m.bG)([nu.A], () => (null != e ? nu.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, no._F)(e, n);
                        t || r({ key: i, url: l });
                    } catch {}
                })(),
                () => {
                    t = !0;
                }
            );
        }, [e, n, i]),
        { captures: t, selected: n, src: null != l && l.key === i ? l.url : null }
    );
}
var nf = n(866665),
    nm = n(408278),
    nh = n(921853),
    np = n(320448),
    ng = n(582063);
function nx(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eq.vX)(t, n?.id ?? null);
    }
    let s = eg.intl.string(ep.default.Gl3XtE),
        o = eg.intl.string(ep.default["3FvcrY"]);
    return (0, u.jsxs)("div", {
        className: ng.aF,
        children: [
            (0, u.jsx)(nf.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(nm.K, {
                    icon: nh.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: ng.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eg.intl.formatToPlainString(ep.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eg.intl.string(ep.default.wVJL0P),
                          }),
            }),
            (0, u.jsx)(nf.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(nm.K, {
                    icon: np.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
var nv = n(714917),
    nb = n(970211),
    nj = n(937964);
function ny(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, m.bG)([nv.A], () => (null != e ? nv.A.getBackground(e) : null)),
                l = n?.imageEtag ?? null,
                [r, i] = o.useState(null),
                [a, s] = o.useState(null),
                [u, c] = o.useState(!1);
            (o.useEffect(() => {
                if (null != n) return;
                let e = setTimeout(() => c(!0), 2e3);
                return () => clearTimeout(e);
            }, [n]),
                o.useEffect(() => {
                    if (null == e || null == l) return;
                    let n = !1;
                    return (
                        !(async function (e, l) {
                            let r;
                            try {
                                r = await (0, eH.Mg)(e, l);
                            } catch {
                                r = t;
                            }
                            n || i(r);
                        })(e, l),
                        () => {
                            n = !0;
                        }
                    );
                }, [e, l, t]));
            let d = null != l ? r : null,
                f = null == l || (null != d && d === a) ? t : d,
                h = o.useCallback(() => {
                    f === d && s(d);
                }, [f, d]);
            return { src: null == e || null != n || u ? f : null, blurred: n?.blur !== !1, handleError: h };
        })(t, nj),
        a = nd(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: nb.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(nb.LO, { [nb.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
var nw = n(954040),
    nk = n(165862),
    nA = n(477782),
    nI = n(750943),
    nS = n(417270),
    nC = n(666476);
let nN = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function nE() {
    (0, h.P0)({ text: eg.intl.string(ep.default.jj3abP), variant: "critical" });
}
function n_(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eg.intl.string(ep.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(nw.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(nM, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: ng.m2,
                        children: (0, u.jsx)(nf.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(nm.K, {
                                "aria-label": r,
                                icon: b.SettingsIcon,
                                variant: "overlay-secondary",
                                size: "sm",
                                onClick: t,
                            }),
                        }),
                    });
                },
            }),
            (0, u.jsx)("input", {
                ref: l,
                type: "file",
                accept: nN.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (nN.includes(n.type)
                                ? n.size > nC.aI
                                    ? (0, h.P0)({ text: eg.intl.string(ep.default.T8Spiu), variant: "critical" })
                                    : (0, eH.M$)(t, n).catch(nE)
                                : (0, h.P0)({ text: eg.intl.string(ep.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function nM(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, m.bG)([nv.A], () => nv.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(nk.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eg.intl.string(ep.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(nA.rX, {
                children: [
                    (0, u.jsx)(nA.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eg.intl.string(ep.default.uQpDky),
                        icon: nI.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(nA.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eg.intl.string(ep.default.AiAz8J),
                        icon: nS.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, eH.Og)(t).catch(nE));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(nA.rX, {
                children: (0, u.jsx)(nA.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eg.intl.string(ep.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, eH.Y1)(t, !i) || nE();
                    },
                }),
            }),
        ],
    });
}
function nP(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, na.Ay)(),
        { captures: c, selected: f } = nd(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eW({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eW({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, tO.Tf)(h),
        o.useEffect(() => (0, ns.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(ng.JH, t_.Gt),
            children: [
                (0, u.jsx)(ny, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: ng.dw,
                    children: (0, u.jsx)("div", {
                        className: ng.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(tQ, {
                            applicationId: t,
                            surface: tt.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(n_, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(nx, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var nR = n(333007),
    nT = n(869146),
    nL = n(187645);
let nD = [],
    nF = d()(nL.t, nL.L);
function nO(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = nD } = e;
    !(function (e, t, n) {
        let l = (0, m.yK)([tg.A], () => (0, tt.Mm)(e, tg.A.getAllFrames()), [e]),
            r = (0, tV.Fh)(l, t),
            i = (0, m.bG)([nT.A], () => nT.A.getWindowOpen(e5.MLl.ACTIVITY_POPOUT)),
            [a] = o.useState(() => new Set()),
            s =
                l.some((e) => {
                    let { id: n } = e;
                    return n === t;
                }) &&
                r &&
                !i &&
                l.length <= 3
                    ? n.find((t) => {
                          let n = (0, tX.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            u = null == s ? null : (0, tX.VA)(e, s),
            c = o.useRef(s);
        (o.useLayoutEffect(() => {
            c.current = s;
        }),
            o.useEffect(() => {
                if (null == u) return;
                let t = setTimeout(async function () {
                    let t = c.current;
                    if (null == t || null == u) return;
                    a.add(u);
                    let n = "instanceKey" in t ? t.instanceKey : void 0;
                    try {
                        await tp.A.launchFrame({
                            applicationId: e,
                            surface: t,
                            launch: null == n ? void 0 : { customId: n },
                            showErrorModal: !1,
                        });
                    } catch {}
                }, 750);
                return () => clearTimeout(t);
            }, [e, a, u]));
    })(t, n, l);
    let r = (0, m.yK)(
        [tg.A],
        () =>
            (0, tt.Mm)(t, tg.A.getAllFrames())
                .filter((e) => (0, tX.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, nR.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(tv.A, { frameId: e, level: th.A.Backstage, className: nF }, e)),
        }),
        document.body,
    );
}
function nq(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(tK, {
        title: eg.intl.string(ep.default.xlEjZ8),
        body: eg.intl.string(ep.default["4ByPbd"]),
        children: (0, u.jsx)(A.$, {
            size: "sm",
            variant: "primary",
            text: eg.intl.string(ep.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var nG = n(187097),
    nU = n(388664),
    n$ = n(384739);
function nB(e) {
    let { projectId: t, applicationId: n } = e,
        {
            pending: l,
            failed: r,
            authorize: i,
        } = (function (e, t) {
            let [n, l] = o.useState(!1),
                [r, i] = o.useState(!1),
                a = o.useRef(!0);
            o.useEffect(
                () => (
                    (a.current = !0),
                    () => {
                        a.current = !1;
                    }
                ),
                [],
            );
            let s = o.useCallback(async () => {
                if (!n) {
                    (l(!0), i(!1));
                    try {
                        await (0, tc.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, nU.A)(await (0, n$.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(tK, {
        wide: !0,
        title: eg.intl.string(ep.default.HSmn1d),
        body: eg.intl.string(ep.default["5ptUPz"]),
        children: [
            (0, u.jsx)(A.$, {
                size: "sm",
                variant: "primary",
                text: eg.intl.string(ep.default.vYIlne),
                loading: l,
                onClick: i,
            }),
            r
                ? (0, u.jsx)("div", {
                      role: "alert",
                      children: (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eg.intl.string(ep.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var nz = n(652227);
let nW = d()(nz.qs, t_.Gt);
function nK(e) {
    let {
            applicationId: t,
            previewApplicationId: n,
            surface: l,
            frameLaunchParams: r,
            backgroundPreviewSurfaces: i,
            previewReady: a,
            previewGate: s,
            availability: c,
            activeMode: f,
            widgetApplicationId: h,
            overlayWidgetSize: p = eB,
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, m.bG)([ts.A], () => null != g && null != ts.A.getSetupStartedAt(g), [g]),
        w = (0, m.bG)([ts.A], () => null != g && ts.A.isStarting(g), [g]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, e6.YY)(n ? t : null),
                i = null != l && (0, to.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && tu.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            tu.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => tu.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tc.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(g, t, (y || w) && "frame" === f && A),
        S = (0, m.bG)(
            [eJ.Ay, ta.A],
            () => {
                if (null == g) return !1;
                let e = ta.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : eJ.Ay.getProject(g)?.preview_supported_surfaces?.includes(e$.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        C = (0, td.ss)(g),
        N = "settling" === C;
    if (s?.type === "checking") return (0, u.jsx)(tL, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: nW,
            children: (0, u.jsx)(nq, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tL, { plain: !0 })
            : (0, u.jsx)(tT, { className: nz.qs, framed: !0, loading: y, projectId: g });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(nW, nz.Lk),
            role: "status",
            children: [
                (0, u.jsx)(tr.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eg.intl.string(ep.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tL, { plain: j });
    let E = (0, eX.yf)(c, f);
    return (0, u.jsxs)(nH, {
        children: [
            (0, tt.Q5)(l) && !v
                ? (0, u.jsx)(nO, {
                      applicationId: t,
                      shownFrameId: E ? (0, tX.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(nV, { projectId: g, onResume: b })
                    : (0, u.jsx)(tQ, {
                          applicationId: t,
                          surface: l,
                          launch: r,
                          frameOverlay: x?.(l),
                          screenExpected: A,
                          moved: "settled" === C && A,
                          isAutomod: S,
                          projectId: g,
                          plainLoading: j,
                      })
                : null,
            "widget" === f && null != h
                ? "unavailable-authorization-revoked" === c.profileState
                    ? (0, u.jsx)("div", {
                          className: nW,
                          children: (0, u.jsx)(tK, {
                              wide: !0,
                              title: eg.intl.string(ep.default["08U+YO"]),
                              body: eg.intl.string(ep.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != g
                      ? (0, u.jsx)("div", {
                            className: nz.qs,
                            children: (0, u.jsx)(nB, { projectId: g, applicationId: h }),
                        })
                      : (0, u.jsx)(nG.A, { applicationId: h })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? v
                    ? (0, u.jsx)(nV, { projectId: g, onResume: b })
                    : (0, u.jsx)(nP, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(tt.p$) })
                : null,
            "bot" === f && null != n && null != g ? (0, u.jsx)(ni, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function nH(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == tR.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(nz.RG, { [nz.Lj]: n }), children: t });
}
function nV(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, tf.Pu)(t),
        (0, u.jsx)("div", {
            className: nW,
            children: (0, u.jsx)(tK, {
                wide: !0,
                title: eg.intl.string(ep.default["20HwTT"]),
                body: eg.intl.string(ep.default.IDmoeG),
                children:
                    null != n
                        ? (0, u.jsx)(A.$, {
                              size: "sm",
                              variant: "primary",
                              icon: ti.PlayIcon,
                              text: eg.intl.string(ep.default.ShwYoc),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
n(321073);
var nX = n(52724),
    nY = n(765178),
    nZ = n(939249),
    nQ = n(442433),
    nJ = n(499373),
    n0 = n(983851),
    n1 = n(794083),
    n2 = n(861004),
    n5 = n(687966),
    n4 = n(430392);
let n3 = { [e4.U.APP_CHANNEL]: x.AppsIcon, [e4.U.VOICE_CHANNEL]: n0.VoiceNormalIcon, [e4.U.MAIN]: n1.ActivitiesIcon };
function n6(e) {
    switch (e.mode) {
        case "frame":
            return n3[e.surface];
        case "widget":
            return n2.UserSquareIcon;
        case "overlay":
            return n5.GameControllerIcon;
        case "bot":
            return n4.RobotIcon;
    }
}
var n7 = n(989171);
let n8 = [
    {
        id: "app-channel",
        singletonMode: null,
        icon: n6({ mode: "frame", surface: e4.U.APP_CHANNEL }),
        label: ep.default.giV2I7,
        description: ep.default.f94cAm,
        prompt: ep.default.cmSEup,
    },
    {
        id: "bot",
        singletonMode: "bot",
        icon: n6({ mode: "bot" }),
        label: ep.default.hPEQqZ,
        description: ep.default["e5+sW+"],
        prompt: ep.default.we48he,
    },
    {
        id: "profile-widget",
        singletonMode: "widget",
        icon: n6({ mode: "widget" }),
        label: ep.default.UZRBAV,
        description: ep.default.Dc59fu,
        prompt: ep.default.fQjSfg,
    },
    {
        id: "overlay-widget",
        singletonMode: "overlay",
        icon: n6({ mode: "overlay" }),
        label: ep.default.SvQFfA,
        description: ep.default["6IYt8I"],
        prompt: ep.default["2mTz98"],
    },
];
function n9(e) {
    let { onAdd: t, panelId: n, targets: l = [], onCloseMenu: r } = e,
        i = eg.intl.string(ep.default.h2z6Lc),
        a = new Set(l.map((e) => e.mode)),
        s = n8.filter((e) => null == e.singletonMode || !a.has(e.singletonMode));
    return (0, u.jsx)(nk.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": i,
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(nA.rX, {
            label: i,
            children: s.map((e) => {
                let { id: n, icon: l, label: r, description: i, prompt: a } = e;
                return (0, u.jsx)(
                    nA.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eg.intl.string(r),
                        subtext: eg.intl.string(i),
                        action: () => t(`${eg.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function le(e) {
    let t = o.useRef(null),
        n = eg.intl.string(ep.default.h2z6Lc);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: nw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(n9, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: n7.W,
                children: (0, u.jsx)(nf.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(nm.K, {
                        icon: nJ.PlusMediumIcon,
                        size: "sm",
                        variant: "icon-only",
                        "aria-label": n,
                        "aria-haspopup": "menu",
                        "aria-expanded": i,
                        onClick: r,
                    }),
                }),
            });
        },
    });
}
var lt = n(388155);
let ln = "--custom-conjure-tab-x";
function ll(e, t) {
    return `${e}-tab-${(0, eY.F_)(t).replace(/\s+/g, "-")}`;
}
function lr(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function li(e) {
    let {
            targets: t,
            activeTarget: n,
            projectName: l,
            onSelect: r,
            onReorder: i,
            onAdd: a,
            panelId: s,
            solid: c = !1,
        } = e,
        f = null != i && t.length > 1,
        m = null == n ? null : (0, eY.F_)(n),
        h = t.some((e) => (0, eY.F_)(e) === m) ? m : t.length > 0 ? (0, eY.F_)(t[0]) : null,
        p = o.useRef(null),
        g = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(new Map()),
        b = o.useRef(null),
        j = o.useRef(null),
        y = o.useRef(!1),
        w = o.useRef(null),
        A = o.useRef(null),
        [I, S] = o.useState(null);
    o.useEffect(() => {
        let e = p.current;
        if (null != e)
            return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
        function t(t) {
            if (null == e || Math.abs(t.deltaY) <= Math.abs(t.deltaX)) return;
            let n = Math.abs(e.scrollLeft);
            (t.deltaY > 0 ? n < e.scrollWidth - e.clientWidth - 1 : n > 1) &&
                (t.preventDefault(), (e.scrollLeft += "rtl" === getComputedStyle(e).direction ? -t.deltaY : t.deltaY));
        }
    }, [p]);
    let C = (function (e, t) {
        let [n, l] = o.useState(!1),
            [r, i] = o.useState(!1);
        return (
            o.useLayoutEffect(() => {
                let t = e.current;
                if (null == t) return;
                let n = "rtl" === getComputedStyle(t).direction;
                function r() {
                    if (null == t) return;
                    let e = Math.abs(t.scrollLeft),
                        r = e > 1,
                        a = e < t.scrollWidth - t.clientWidth - 1;
                    (l(n ? a : r), i(n ? r : a));
                }
                r();
                let a = new ResizeObserver(r);
                for (let e of (a.observe(t), t.querySelectorAll(`.${lt.Mf}`))) a.observe(e);
                return (
                    t.addEventListener("scroll", r, { passive: !0 }),
                    () => {
                        (a.disconnect(), t.removeEventListener("scroll", r));
                    }
                );
            }, [e, t]),
            { left: n, right: r }
        );
    })(p, t);
    function N(e, n) {
        if (null == i || e === n) return !1;
        let r = t[e];
        if (null == r) return !1;
        let a = (0, eY.R)(t, e, n);
        return (
            i(a),
            nY.O.announce(
                eg.intl.formatToPlainString(ep.default.ycJyGw, {
                    label: (0, eY.MA)(r, l),
                    position: n + 1,
                    total: a.length,
                }),
                "polite",
            ),
            !0
        );
    }
    function E(e) {
        (j.current?.(), (j.current = null));
        let t = b.current;
        for (let e of ((b.current = null), v.current.values())) e.style.removeProperty(ln);
        null != t &&
            t.started &&
            (t.element.hasPointerCapture?.(t.pointerId) && t.element.releasePointerCapture(t.pointerId),
            S(null),
            e && t.targetIndex !== t.fromIndex && N(t.fromIndex, t.targetIndex),
            null != w.current && clearTimeout(w.current),
            (w.current = setTimeout(() => {
                ((y.current = !1), (w.current = null));
            }, 0)));
    }
    function _(e) {
        let t = p.current,
            n = e.currentTarget.closest(`.${lt.Mf}`);
        null != t && null != n && lr(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = p.current,
                t = x.current;
            null != e && null != t && lr(e, t);
        }, [m]),
        o.useLayoutEffect(() => {
            let e = A.current;
            if (null == e) return;
            A.current = null;
            let t = g.current;
            if (null == t) return;
            let n = t.ownerDocument.getElementById(e);
            null != n && t.contains(n) && n.focus();
        }, [t]),
        o.useEffect(
            () => () => {
                (j.current?.(), (j.current = null), null != w.current && clearTimeout(w.current));
            },
            [],
        ),
        (0, u.jsxs)("div", {
            className: d()(lt.Os, { [lt.F$]: c }),
            children: [
                (0, u.jsx)("div", {
                    ref: p,
                    className: d()(lt.vR, { [lt.e$]: C.left, [lt.Rh]: C.right, [lt.uM]: null != I }),
                    children: (0, u.jsx)("div", {
                        ref: g,
                        className: lt.gj,
                        role: "tablist",
                        "aria-label": eg.intl.string(ep.default.I2ucou),
                        children: t.map((e, n) => {
                            let i = (0, eY.F_)(e),
                                a = i === m,
                                o = (0, eY.MA)(e, l),
                                p = n6(e);
                            return (0, u.jsx)(
                                "div",
                                {
                                    ref: (e) => {
                                        (null != e ? v.current.set(i, e) : v.current.delete(i), a && (x.current = e));
                                    },
                                    draggable: !1,
                                    onPointerDown: (e) =>
                                        (function (e, n, l) {
                                            if (!f || 0 !== e.button) return;
                                            (E(!1),
                                                null != w.current && (clearTimeout(w.current), (w.current = null)),
                                                (y.current = !1));
                                            let r = e.currentTarget,
                                                i = r.ownerDocument.defaultView;
                                            if (null == i) return;
                                            let a = [];
                                            for (let e of t) {
                                                let t = (0, eY.F_)(e),
                                                    n = v.current.get(t);
                                                if (null == n) return;
                                                let l = n.getBoundingClientRect();
                                                a.push({
                                                    key: t,
                                                    left: l.left,
                                                    right: l.right,
                                                    width: l.width,
                                                    center: l.left + l.width / 2,
                                                });
                                            }
                                            let s = "rtl" === getComputedStyle(r).direction,
                                                u = Math.max(0, s ? a[0].left - a[1].right : a[1].left - a[0].right),
                                                o = Math.min(...a.map((e) => e.left)),
                                                c = Math.max(...a.map((e) => e.right)),
                                                d = a[l];
                                            function m(e) {
                                                let t = b.current;
                                                if (null == t || e.pointerId !== t.pointerId) return;
                                                let n = e.clientX - t.startX;
                                                if (!t.started) {
                                                    if (5 > Math.abs(n)) return;
                                                    ((t.started = !0), (y.current = !0));
                                                    try {
                                                        t.element.setPointerCapture?.(t.pointerId);
                                                    } catch {}
                                                    S(t.key);
                                                }
                                                let l = Math.max(t.minDeltaX, Math.min(t.maxDeltaX, n));
                                                t.element.style.setProperty(ln, `${l}px`);
                                                let r = t.metrics[t.fromIndex].left + l,
                                                    i = t.metrics[t.fromIndex].right + l,
                                                    a = t.fromIndex;
                                                for (let e = 0; e < t.fromIndex; e++)
                                                    (t.rtl ? i > t.metrics[e].center : r < t.metrics[e].center) && a--;
                                                for (let e = t.fromIndex + 1; e < t.metrics.length; e++)
                                                    (t.rtl ? r < t.metrics[e].center : i > t.metrics[e].center) && a++;
                                                a !== t.targetIndex &&
                                                    ((t.targetIndex = a),
                                                    (function (e, t) {
                                                        let n = e.metrics[e.fromIndex].width + e.gap,
                                                            l = e.rtl ? -1 : 1;
                                                        for (let r = 0; r < e.metrics.length; r++) {
                                                            if (r === e.fromIndex) continue;
                                                            let i = v.current.get(e.metrics[r].key);
                                                            if (null == i) continue;
                                                            let a = 0;
                                                            (e.fromIndex < t && r > e.fromIndex && r <= t
                                                                ? (a = -n * l)
                                                                : e.fromIndex > t &&
                                                                  r >= t &&
                                                                  r < e.fromIndex &&
                                                                  (a = n * l),
                                                                0 === a
                                                                    ? i.style.removeProperty(ln)
                                                                    : i.style.setProperty(ln, `${a}px`));
                                                        }
                                                    })(t, a));
                                            }
                                            function h(e) {
                                                let t = b.current;
                                                null != t && e.pointerId === t.pointerId && E(!0);
                                            }
                                            function p(e) {
                                                let t = b.current;
                                                null != t && e.pointerId === t.pointerId && E(!1);
                                            }
                                            function g(e) {
                                                "Escape" === e.key && (e.preventDefault(), E(!1));
                                            }
                                            ((b.current = {
                                                key: n,
                                                fromIndex: l,
                                                targetIndex: l,
                                                pointerId: e.pointerId,
                                                startX: e.clientX,
                                                rtl: s,
                                                gap: u,
                                                minDeltaX: o - d.left,
                                                maxDeltaX: c - d.right,
                                                metrics: a,
                                                element: r,
                                                started: !1,
                                            }),
                                                i.addEventListener("pointermove", m),
                                                i.addEventListener("pointerup", h),
                                                i.addEventListener("pointercancel", p),
                                                i.addEventListener("keydown", g),
                                                (j.current = () => {
                                                    (i.removeEventListener("pointermove", m),
                                                        i.removeEventListener("pointerup", h),
                                                        i.removeEventListener("pointercancel", p),
                                                        i.removeEventListener("keydown", g));
                                                }));
                                        })(e, i, n),
                                    onContextMenu: (l) =>
                                        (function (e, n, l) {
                                            if (!f) return;
                                            let r = "rtl" === getComputedStyle(e.currentTarget).direction,
                                                i = r ? l + 1 : l - 1,
                                                a = r ? l - 1 : l + 1,
                                                o = i >= 0 && i < t.length,
                                                c = a >= 0 && a < t.length,
                                                d = ll(s, n);
                                            (0, nQ.jA)(e, () =>
                                                (0, u.jsxs)(nk.W, {
                                                    "data-menu-migrated": !0,
                                                    navId: `conjure-preview-tab-order-${d}`,
                                                    "aria-label": eg.intl.string(eg.t.ogxXGq),
                                                    onClose: nQ.Z_,
                                                    onSelect: nQ.Z_,
                                                    children: [
                                                        l > 0
                                                            ? (0, u.jsx)(nA.Dr, {
                                                                  id: "set-first",
                                                                  label: eg.intl.string(ep.default["G/TRv6"]),
                                                                  action: () => N(l, 0),
                                                              })
                                                            : null,
                                                        o
                                                            ? (0, u.jsx)(nA.Dr, {
                                                                  id: "move-left",
                                                                  label: eg.intl.string(ep.default["2FUwwJ"]),
                                                                  action: () => N(l, i),
                                                              })
                                                            : null,
                                                        c
                                                            ? (0, u.jsx)(nA.Dr, {
                                                                  id: "move-right",
                                                                  label: eg.intl.string(ep.default["974G+P"]),
                                                                  action: () => N(l, a),
                                                              })
                                                            : null,
                                                    ],
                                                }),
                                            );
                                        })(l, e, n),
                                    className: d()(lt.Mf, { [lt.yR]: a, [lt.Vh]: c, [lt.VS]: I === i }),
                                    children: (0, u.jsxs)(nZ.D, {
                                        id: ll(s, e),
                                        className: lt.eg,
                                        role: "tab",
                                        "aria-selected": a,
                                        "aria-controls": a ? s : void 0,
                                        tabIndex: i === h ? 0 : -1,
                                        onClick: () => {
                                            y.current || r(e);
                                        },
                                        onKeyDown: (l) =>
                                            (async function (e, n, l) {
                                                let r,
                                                    i = g.current;
                                                if (null == i) return;
                                                let a = "rtl" === getComputedStyle(i).direction;
                                                if (
                                                    f &&
                                                    e.altKey &&
                                                    ("ArrowLeft" === e.key || "ArrowRight" === e.key)
                                                ) {
                                                    (e.preventDefault(), e.stopPropagation());
                                                    let r = l + (("ArrowRight" === e.key) !== a ? 1 : -1);
                                                    r >= 0 && r < t.length && N(l, r) && (A.current = ll(s, n));
                                                    return;
                                                }
                                                let u = (0, nX.C)({
                                                    getFocusableElements: () =>
                                                        Array.from(i.querySelectorAll('[role="tab"]')),
                                                    getActiveElement: () => i.ownerDocument.activeElement,
                                                });
                                                switch (e.key) {
                                                    case "ArrowLeft":
                                                    case "ArrowRight":
                                                        r =
                                                            ("ArrowRight" === e.key) !== a
                                                                ? u.getNextFocusableElement({ wrap: !0 })
                                                                : u.getPreviousFocusableElement({ wrap: !0 });
                                                        break;
                                                    case "Home":
                                                        r = u.getFirstFocusableElement();
                                                        break;
                                                    case "End":
                                                        r = u.getLastFocusableElement();
                                                        break;
                                                    default:
                                                        return;
                                                }
                                                (e.preventDefault(), (await r)?.focus());
                                            })(l, e, n),
                                        onFocus: _,
                                        children: [
                                            (0, u.jsx)(p, { size: "xs", color: "currentColor", className: lt.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: lt.Gn,
                                                children: o,
                                            }),
                                        ],
                                    }),
                                },
                                i,
                            );
                        }),
                    }),
                }),
                (0, u.jsx)(le, { onAdd: a, panelId: s, targets: t }),
            ],
        })
    );
}
var la = n(27184),
    ls = n(153207),
    lu = n(672929),
    lo = n(401549),
    lc = n(811587),
    ld = n(719593),
    lf = n(827813),
    lm = n(331779),
    lh = n(697712),
    lp = n(373766),
    lg = n(828175),
    lx = n(844043),
    lv = n(137801),
    lb = n(95264),
    lj = n(616334),
    ly = n(606128);
function lw(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, m.cf)(
            [eJ.Ay, ls.A, ta.A, lo.A],
            () => {
                let e = eJ.Ay.getProject(t),
                    n = eJ.Ay.getIntegrationStatus(t) ?? ls.A.getIntegrationStatus(t),
                    l = (0, lc.YF)(ta.A.getPublishStatus(t), lo.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eJ.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, lc.lE)(l)) };
            },
            [t],
        ),
        [r] = o.useState(l),
        i = o.useRef(null),
        a = o.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(441532),
                n.e(422716),
                n.e(843328),
                n.e(909915),
                n.e(751977),
            ]).then(n.bind(n, 159312));
            return () => (0, u.jsx)(e, { projectId: t });
        }, [t]);
    return l
        ? (0, u.jsx)("div", {
              "data-conjure-entrance": !0,
              className: r ? void 0 : ly.CI,
              children: (0, u.jsx)(nw.Q, {
                  targetElementRef: i,
                  position: "bottom",
                  animationPosition: "top",
                  align: "right",
                  ignoreModalClicks: !0,
                  renderPopout: a,
                  children: (e) =>
                      (0, u.jsx)(A.$, {
                          ...e,
                          buttonRef: i,
                          variant: "secondary",
                          size: "sm",
                          text: eg.intl.string(eg.t.RDE0Sc),
                      }),
              }),
          })
        : null;
}
var lk = n(450030),
    lA = n(812771),
    lI = n(909735),
    lS = n(58736),
    lC = n(743898),
    lN = n(621466),
    lE = n(192308),
    l_ = n(775121),
    lM = n(186111),
    lP = n(989145),
    lR = n(81369),
    lT = n(826745),
    lL = n(34595),
    lD = n(470779);
function lF(e) {
    let {
            projectId: t,
            at: n,
            bounds: l,
            kind: r,
            value: i,
            onChange: a,
            onSubmit: s,
            onDismiss: c,
            canSubmit: f,
            closing: m,
            onUploadFile: h,
            anchor: p = "chip",
            allowAttachments: g = !0,
            placeholder: x,
            label: v,
        } = e,
        {
            drafts: b,
            addFiles: j,
            pasteFiles: y,
            removeDraft: w,
            settled: k,
            takeRefs: A,
        } = (0, lL.FM)({ projectId: t, surface: "design", onUploadFile: h }),
        I = o.useRef(null),
        S = (f || b.length > 0) && k && !m,
        C = o.useCallback(() => {
            if (!S) return;
            let e = A();
            s(e.length > 0 ? e : void 0);
        }, [S, A, s]),
        [N, E] = o.useState(!1);
    o.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => E(!0));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, []);
    let _ = o.useRef(null),
        [M, P] = o.useState(null);
    o.useLayoutEffect(() => {
        let e = _.current;
        if (null == e || "u" < typeof ResizeObserver) return;
        let t = new ResizeObserver(() => P({ height: e.offsetHeight }));
        return (t.observe(e), () => t.disconnect());
    }, []);
    let R = M?.height ?? 44,
        T = l.left + 8,
        L = l.top + 8,
        D = Math.max(n.x, T),
        F = Math.min(Math.max("point" === p ? n.y : n.y + 32 + 4, L), Math.max(L, l.top + l.height - R - 8));
    return (0, u.jsxs)("div", {
        ref: _,
        className: d()(lD.M0, { [lD.ho]: N && !m, [lD.ET]: m }),
        style: { left: D, top: F },
        "data-testid": "conjure-design-compose-bar",
        children: [
            g
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)("input", {
                              ref: I,
                              type: "file",
                              multiple: !0,
                              className: lD.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(nf.m, {
                              position: "bottom",
                              text: eg.intl.string(ep.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: lD.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eg.intl.string(ep.default.lgvqSB),
                                  children: (0, u.jsx)(lR.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: lD.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(lT.y, {
                autoFocus: !0,
                rows: 1,
                className: lD.hF,
                value: i,
                placeholder: x ?? ("" === r ? eg.intl.string(ep.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eg.intl.string(ep.default.KCYqWL),
                onChange: (e) => a(e.target.value),
                onPaste: m || !g ? void 0 : y,
                onKeyDown: (e) => {
                    if ("Escape" === e.key) {
                        (e.preventDefault(), e.stopPropagation(), c());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), C());
                },
            }),
            b.length > 0
                ? (0, u.jsx)("div", {
                      className: lD.ZO,
                      children: b.map((e) => (0, u.jsx)(lL.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function lO(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function lq(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function lG(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? lO(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = lO(e());
                l((e) => (lq(e, t) ? e : t));
            }
            n();
            let r = window.setInterval(n, 250);
            return (
                window.addEventListener("resize", n),
                () => {
                    (window.clearInterval(r), window.removeEventListener("resize", n));
                }
            );
        }, [t, e]),
        n
    );
}
var lU = n(876798),
    l$ = n(48507),
    lB = n(193885),
    lz = n(744898),
    lW = n(803656),
    lK = n(241326),
    lH = n(972213);
function lV(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function lX(e, t, n) {
    return {
        id: e,
        value: t,
        label: n,
        icon: function (e) {
            let { colorClass: n } = e;
            return (0, u.jsx)("svg", {
                className: n,
                width: 20,
                height: 20,
                viewBox: "0 0 24 24",
                "aria-hidden": !0,
                children: (0, u.jsx)("circle", {
                    cx: 12,
                    cy: 12,
                    r: 8,
                    fill: t,
                    stroke: "currentColor",
                    strokeWidth: 1.5,
                }),
            });
        },
    };
}
let lY = lX("red", lV(ty.A.unsafe_rawColors.RED_400), () => eg.intl.string(ep.default.tvXfjt)),
    lZ = [
        lY,
        lX("yellow", lV(ty.A.unsafe_rawColors.YELLOW_300), () => eg.intl.string(ep.default.FYuaJ1)),
        lX("green", lV(ty.A.unsafe_rawColors.GREEN_360), () => eg.intl.string(ep.default["Vv+paS"])),
        lX("blue", lV(ty.A.unsafe_rawColors.BLUE_345), () => eg.intl.string(ep.default.k9b1QJ)),
        lX("white", lV(ty.A.unsafe_rawColors.WHITE), () => eg.intl.string(ep.default["1sOXwH"])),
    ];
function lQ(e) {
    return lZ.find((t) => t.id === e) ?? lY;
}
var lJ = n(39416);
function l0(e) {
    let { colorClass: t } = e;
    return (0, u.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, u.jsx)("path", {
            d: "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinecap: "round",
            strokeLinejoin: "round",
        }),
    });
}
function l1(e) {
    let { colorClass: t } = e;
    return (0, u.jsxs)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("path", {
                d: "M10 4H5.5A1.5 1.5 0 0 0 4 5.5V10M4 14v4.5A1.5 1.5 0 0 0 5.5 20H10M14 4h4.5A1.5 1.5 0 0 1 20 5.5V10",
                stroke: "currentColor",
                strokeWidth: 1.8,
                strokeLinecap: "round",
            }),
            (0, u.jsx)("path", { d: "M13 13v8l2.3-2.2 1.6 3.2 1.6-.8-1.6-3.1 3.1-.1L13 13Z", fill: "currentColor" }),
        ],
    });
}
function l2(e) {
    let { colorClass: t } = e;
    return (0, u.jsx)("svg", {
        className: t,
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        children: (0, u.jsx)("path", {
            d: "M14.5 4.5 20 10l-8.5 8.5H7L4 15.5a1.5 1.5 0 0 1 0-2.1L14.5 4.5ZM9.5 9.5l5.5 5.5M7 18.5h13",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinejoin: "round",
        }),
    });
}
function l5(e) {
    return function (t) {
        let { colorClass: n } = t;
        return (0, u.jsx)("svg", {
            className: n,
            width: 20,
            height: 20,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: (0, u.jsx)("circle", { cx: 12, cy: 12, r: e / 2, fill: "currentColor" }),
        });
    };
}
let l4 = X.map((e) => l5(Math.min(16, e + 3))),
    l3 = Y.map((e) => l5(Math.min(16, e / 2.5))),
    l6 = [ep.default.jZtZUr, ep.default.cTQdD0, ep.default.J3ucEg],
    l7 = {
        circle: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, u.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, u.jsx)("circle", { cx: 12, cy: 12, r: 8, stroke: "currentColor", strokeWidth: 2 }),
                });
            },
            label: () => eg.intl.string(ep.default.oIZQbm),
        },
        square: {
            icon: function (e) {
                let { colorClass: t } = e;
                return (0, u.jsx)("svg", {
                    className: t,
                    width: 20,
                    height: 20,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": !0,
                    children: (0, u.jsx)("rect", {
                        x: 5,
                        y: 5,
                        width: 14,
                        height: 14,
                        rx: 1.5,
                        stroke: "currentColor",
                        strokeWidth: 2,
                    }),
                });
            },
            label: () => eg.intl.string(ep.default.ARNVr7),
        },
    };
function l8(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(nf.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: lJ.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(lU.k, {
                icon: t,
                size: "sm",
                variant: "icon-only",
                pressed: l,
                "aria-label": n,
                onClick: r,
            }),
        }),
    });
}
function l9(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(nf.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(nm.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function re(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: lJ.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: lJ.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function rt(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = lQ(n.colorId),
        h = l7[o],
        p = eg.intl.string(ep.default.hUm825),
        g = eg.intl.string(ep.default.n5IA3a),
        x = eg.intl.string(ep.default.r5dX6t),
        v = eg.intl.string(ep.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: lJ.t$,
        children: [
            (0, u.jsx)("div", {
                className: lJ.NT,
                children: (0, u.jsx)(l8, {
                    icon: l1,
                    label: eg.intl.string(ep.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ea(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: lJ.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eg.intl.string(ep.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(l8, {
                        icon: l0,
                        label: eg.intl.string(ep.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ea(t, "move"),
                    }),
                    (0, u.jsx)(l8, {
                        icon: l$.LettersIcon,
                        label: eg.intl.string(ep.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ea(t, "text"),
                    }),
                    (0, u.jsx)(re, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(l8, {
                                icon: lB.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ea(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            l4.map((n, l) =>
                                (0, u.jsx)(
                                    l8,
                                    {
                                        icon: n,
                                        label: eg.intl.string(l6[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(re, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(l8, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ea(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(l7).map((n) =>
                                (0, u.jsx)(
                                    l8,
                                    {
                                        icon: l7[n].icon,
                                        label: l7[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ea(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(re, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(l8, {
                                icon: l2,
                                label: g,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ea(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            l3.map((n, l) =>
                                (0, u.jsx)(
                                    l8,
                                    {
                                        icon: n,
                                        label: eg.intl.string(l6[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(re, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(l9, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            lZ.map((n) =>
                                (0, u.jsx)(
                                    l8,
                                    {
                                        icon: n.icon,
                                        label: n.label(),
                                        pressed: n.id === m.id,
                                        onClick: () => {
                                            var l;
                                            ((l = n.id),
                                                et(t, (e) => (e.colorId === l ? e : { ...e, colorId: l })),
                                                e());
                                        },
                                    },
                                    n.id,
                                ),
                            ),
                    }),
                    (0, u.jsx)("div", { className: lJ.Gz, role: "separator" }),
                    (0, u.jsx)(l9, {
                        icon: lz.UndoIcon,
                        label: eg.intl.string((0, N.cX)() ? ep.default["j/XmBQ"] : ep.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(l9, {
                        icon: lW.RedoIcon,
                        label: eg.intl.string((0, N.cX)() ? ep.default.C7jhpn : ep.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(l9, {
                        icon: lK.TrashIcon,
                        label: eg.intl.string(ep.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: lJ.Gz, role: "separator" }),
                    (0, u.jsx)(l9, { icon: lH.XLargeIcon, label: eg.intl.string(ep.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let rn = ty.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    rl = ty.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    rr = ty.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function ri(e, t, n) {
    function l(e) {
        return e * n.width;
    }
    function r(e) {
        return e * n.height;
    }
    for (let n of ((e.lineCap = "round"), (e.lineJoin = "round"), t))
        switch (
            ((e.globalCompositeOperation = "erase" === n.kind ? "destination-out" : "source-over"),
            "erase" !== n.kind && ((e.strokeStyle = n.color), (e.fillStyle = n.color)),
            n.kind)
        ) {
            case "marker":
            case "erase": {
                let [t, ...i] = n.points;
                if (null == t) break;
                for (let a of ((e.lineWidth = l(n.width)),
                e.beginPath(),
                e.moveTo(l(t.x), r(t.y)),
                0 === i.length && e.lineTo(l(t.x), r(t.y)),
                i))
                    e.lineTo(l(a.x), r(a.y));
                e.stroke();
                break;
            }
            case "square":
                ((e.lineWidth = l(n.width)),
                    e.strokeRect(
                        l(Math.min(n.from.x, n.to.x)),
                        r(Math.min(n.from.y, n.to.y)),
                        l(Math.abs(n.to.x - n.from.x)),
                        r(Math.abs(n.to.y - n.from.y)),
                    ));
                break;
            case "circle":
                ((e.lineWidth = l(n.width)),
                    e.beginPath(),
                    e.ellipse(
                        l((n.from.x + n.to.x) / 2),
                        r((n.from.y + n.to.y) / 2),
                        l(Math.abs(n.to.x - n.from.x) / 2),
                        r(Math.abs(n.to.y - n.from.y) / 2),
                        0,
                        0,
                        2 * Math.PI,
                    ),
                    e.stroke());
                break;
            case "text": {
                let t = l(n.size);
                ((e.font = `600 ${t}px sans-serif`),
                    (e.textBaseline = "top"),
                    (e.lineWidth = 0.18 * t),
                    (e.strokeStyle = rr),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function ra(e) {
    if ("u" > typeof OffscreenCanvas) {
        let t = new OffscreenCanvas(e.width, e.height),
            n = t.getContext("2d");
        return null == n
            ? null
            : { canvas: t, ctx: n, toBlob: () => t.convertToBlob({ type: "image/webp", quality: 0.92 }) };
    }
    let t = document.createElement("canvas");
    ((t.width = e.width), (t.height = e.height));
    let n = t.getContext("2d");
    return null == n ? null : { canvas: t, ctx: n, toBlob: () => new Promise((e) => t.toBlob(e, "image/webp", 0.92)) };
}
let rs = { dx: 0, dy: 0 },
    ru = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    ro = 1;
function rc(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Q.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = O(i),
        c = (0, lE.Rv)(),
        d = (0, m.bG)([lM.A], () => lM.A.hasLayers()),
        [f, h] = o.useState(!1);
    o.useEffect(() => {
        if (null != i)
            return () => {
                ee(i)?.active === !0 && ei(i);
            };
    }, [i]);
    let p = a?.active === !0 && "pick" === a.tool;
    o.useEffect(() => {
        null == i || !p || s || c || d || L(i);
    }, [i, p, s, c, d]);
    let g = o.useCallback(async () => {
        let e = r();
        if (null == e) return null;
        let t = await (0, la.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, nR.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, la.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (en(i, g), () => en(i, null));
    }, [i, g]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(rd, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function rd(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = lG(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, p] = o.useState(rs),
        g = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = lQ(n.colorId),
        A = "pick" !== y,
        I = "marker" === n.tool ? X[n.markerSize] : "eraser" === n.tool ? Y[n.eraserSize] : null,
        S = "eraser" === y ? null : k.value,
        C = o.useMemo(
            () =>
                null == I
                    ? void 0
                    : (function (e, t) {
                          let n = Math.ceil(Math.max(e, 24) / 2),
                              l = 2 * n + 4;
                          if (l > 128) return "crosshair";
                          let r = l / 2,
                              i = (e, t) => `<circle cx="${r}" cy="${r}" r="${e}" ${t}/>`,
                              a = [
                                  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}" viewBox="0 0 ${l} ${l}">`,
                                  i(n, `fill="none" stroke="${rl}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${rn}" stroke-width="2"`),
                                  i(3, `fill="${t ?? rn}" stroke="${rl}" stroke-width="1"`),
                                  "</svg>",
                              ].join("");
                          return `url("data:image/svg+xml,${encodeURIComponent(a)}") ${r} ${r}, crosshair`;
                      })(I, S),
            [I, S],
        ),
        N = "move" === y ? (w.present.find((e) => e.id === f) ?? null) : null,
        E =
            null != i &&
            i.left + i.width > 0 &&
            i.top + i.height > 0 &&
            i.left < window.innerWidth &&
            i.top < window.innerHeight;
    (o.useLayoutEffect(() => {
        d(x.current?.offsetWidth ?? 0);
    }, [E]),
        o.useLayoutEffect(() => {
            j.current = a;
        }, [a]));
    let _ = o.useCallback(() => {
        let e = g.current;
        if (null == e || null == i) return;
        let t = window.devicePixelRatio,
            n = Math.round(i.width * t),
            l = Math.round(i.height * t);
        (e.width !== n && (e.width = n), e.height !== l && (e.height = l));
        let r = e.getContext("2d");
        if (null == r) return;
        (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, n, l), r.setTransform(t, 0, 0, t, 0, 0));
        let a = b.current,
            s = null == a ? w.present : w.present.map((e) => (e.id === a.id ? $(e, h.dx, h.dy) : e)),
            u = v.current;
        ri(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
    }, [i, w.present, h]);
    o.useLayoutEffect(() => {
        E && _();
    }, [_, E]);
    let M = o.useCallback(
            (e) =>
                null == i ? { x: 0, y: 0 } : { x: (e.clientX - i.left) / i.width, y: (e.clientY - i.top) / i.height },
            [i],
        ),
        P = o.useCallback(() => {
            let e = j.current;
            if (null == e || null == i) return;
            j.current = null;
            let n = {
                id: `mark-${ro++}`,
                kind: "text",
                color: k.value,
                size: 20 / i.width,
                at: e.at,
                text: e.value.trim(),
            };
            (z(n, i) && es(t, { type: "commit", shape: n }), s(null), eu(t));
        }, [t, k, i]),
        R = o.useCallback(() => {
            ((j.current = null), s(null), eu(t));
        }, [t]),
        T = o.useCallback(
            (e) => {
                if (0 !== e.button || null == i) return;
                if (null != j.current) return void P();
                let t = M(e);
                switch (y) {
                    case "pick":
                        return;
                    case "move": {
                        let n = { x: t.x * i.width, y: t.y * i.height },
                            l = null == N ? null : H(N, i),
                            r =
                                null != l && n.x >= l.x && n.x <= l.x + l.width && n.y >= l.y && n.y <= l.y + l.height
                                    ? N
                                    : (function (e, t, n) {
                                          for (let l = e.length - 1; l >= 0; l--)
                                              if (
                                                  (function (e, t, n) {
                                                      let l = K(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => K(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (W(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = K(e.from, n),
                                                                  r = K(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => W(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = K(e.from, n),
                                                                  r = K(e.to, n),
                                                                  i = Math.abs(r.x - t.x) / 2,
                                                                  a = Math.abs(r.y - t.y) / 2;
                                                              if (0 === i || 0 === a) return !1;
                                                              let s = (t.x + r.x) / 2,
                                                                  u = (t.y + r.y) / 2;
                                                              return (
                                                                  Math.abs(
                                                                      Math.hypot((l.x - s) / i, (l.y - u) / a) - 1,
                                                                  ) <=
                                                                  (6 + (e.width * n.width) / 2) / Math.min(i, a)
                                                              );
                                                          }
                                                          case "text": {
                                                              let t = H(e, n);
                                                              return (
                                                                  l.x >= t.x - 6 &&
                                                                  l.x <= t.x + t.width + 6 &&
                                                                  l.y >= t.y - 6 &&
                                                                  l.y <= t.y + t.height + 6
                                                              );
                                                          }
                                                      }
                                                  })(e[l], t, n)
                                              )
                                                  return e[l];
                                          return null;
                                      })(w.present, t, i);
                        if ((m(r?.id ?? null), null == r)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            e.currentTarget.toggleAttribute("data-dragging", !0),
                            (b.current = { id: r.id, origin: t }));
                        return;
                    }
                    case "text":
                        s({ at: t, value: "" });
                        return;
                    case "eraser":
                        if (!B(w.present)) return;
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${ro++}`,
                                kind: "erase",
                                width: Y[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${ro++}`,
                                kind: "marker",
                                color: k.value,
                                width: X[n.markerSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "circle":
                    case "square":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${ro++}`,
                                kind: y,
                                color: k.value,
                                width: 4 / i.width,
                                from: t,
                                to: t,
                            }));
                }
                _();
            },
            [i, y, k, N, w.present, n.markerSize, n.eraserSize, M, P, _],
        ),
        L = o.useCallback(
            (e) => {
                let t = M(e),
                    n = b.current;
                if (null != n) return void p({ dx: t.x - n.origin.x, dy: t.y - n.origin.y });
                let l = v.current;
                null != l &&
                    ("marker" === l.kind || "erase" === l.kind
                        ? (v.current = { ...l, points: [...l.points, t] })
                        : ("circle" === l.kind || "square" === l.kind) && (v.current = { ...l, to: t }),
                    _());
            },
            [M, _],
        ),
        D = o.useCallback(() => {
            g.current?.removeAttribute("data-dragging");
            let e = b.current;
            if (null != e) {
                ((b.current = null), p(rs), es(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
                return;
            }
            let n = v.current;
            ((v.current = null),
                null != n && null != i && z(n, i) ? (es(t, { type: "commit", shape: n }), eu(t)) : _());
        }, [t, i, h, _]),
        F = o.useCallback(() => er(t), [t]),
        O = o.useCallback(() => es(t, { type: "undo" }), [t]),
        q = o.useCallback(() => es(t, { type: "redo" }), [t]),
        G = o.useCallback(() => es(t, { type: "clear" }), [t]),
        U = o.useRef({ tool: y, selected: N, exit: F, undo: O, redo: q });
    if (
        (o.useLayoutEffect(() => {
            U.current = { tool: y, selected: N, exit: F, undo: O, redo: q };
        }),
        o.useEffect(() => {
            if (E) return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
            function e(e) {
                if (
                    e.defaultPrevented ||
                    (0, lN.Cw)((0, lN.vq)(e.target, HTMLElement) ? e.target : null) ||
                    null != j.current
                )
                    return;
                let { tool: n, selected: l, exit: r, undo: i, redo: a } = U.current,
                    s = e.key.toLowerCase();
                if (e.metaKey || e.ctrlKey) {
                    if (e.altKey || ("z" !== s && "y" !== s)) return;
                    (e.preventDefault(), "y" === s || e.shiftKey ? a() : i());
                    return;
                }
                if (e.altKey) return;
                if ("Escape" === e.key) {
                    if ("pick" === n) return;
                    (e.preventDefault(), null != l ? m(null) : r());
                    return;
                }
                if (("Delete" === e.key || "Backspace" === e.key) && null != l) {
                    (e.preventDefault(), es(t, { type: "remove", id: l.id }), m(null));
                    return;
                }
                if (e.shiftKey) return;
                let u = ru[s];
                null != u && (e.preventDefault(), ea(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (A && E) return (l_.A.disable(), () => l_.A.enable());
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let V = Math.max(8, i.left - c - 8),
        Z = null == N ? null : H(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, nR.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: lJ.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: lJ.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: g,
                            className: lJ.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eg.intl.string(ep.default["qlgN+X"]),
                            onMouseDown: (e) => e.preventDefault(),
                            style: { cursor: l ? void 0 : C },
                            onPointerDown: T,
                            onPointerMove: L,
                            onPointerUp: D,
                            onPointerCancel: D,
                        }),
                        null == Z
                            ? null
                            : (0, u.jsxs)("div", {
                                  className: lJ.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: lJ.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: lJ.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: lJ.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: lJ.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(lF, {
                          projectId: t,
                          anchor: "point",
                          at: { x: i.left + a.at.x * i.width, y: i.top + a.at.y * i.height },
                          bounds: i,
                          kind: "",
                          placeholder: eg.intl.string(ep.default["8gX1lw"]),
                          label: eg.intl.string(ep.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: a.value,
                          onChange: (e) => s((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, lP.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: lJ.ej,
                    style: { left: V, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(rt, { projectId: t, state: n, onExit: F, onUndo: O, onRedo: q, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var rf = n(308081),
    rm = n(516521),
    rh = n(683071),
    rp = n(789645),
    rg = n(65593),
    rx = n(115982);
function rv(e) {
    return !(0, tN.BL)(e) && !0 !== e.stopRequested;
}
var rb = n(683063),
    rj = n(56681),
    ry = n(615839),
    rw = n(847374);
function rk(e) {
    let [t, n] = o.useState(e),
        [l, r] = o.useState("idle"),
        [i, a] = o.useState(e),
        s = (0, tI.j)();
    return (
        i !== e
            ? (a(e), r(s && e !== t ? "exit" : "idle"), s || n(e))
            : s || ("idle" === l && t === i) || (n(i), r("idle")),
        o.useEffect(() => {
            if ("exit" !== l) return;
            let e = setTimeout(() => {
                (n(i), r("enter"));
            }, 150);
            return () => clearTimeout(e);
        }, [l, i]),
        o.useEffect(() => {
            if ("enter" !== l) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => r("idle"));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [l]),
        { text: t, phase: l }
    );
}
var rA = n(59678);
function rI(e) {
    let {
            glyph: t,
            line: n,
            live: l,
            settled: r,
            tint: i,
            detail: a,
            connected: s = !1,
            connectsDown: c = !1,
            anchor: f = !1,
        } = e,
        [m, h] = o.useState(!1),
        p = o.useRef(null);
    o.useLayoutEffect(() => {
        l && p.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
    }, [l]);
    let g = o.useId(),
        x = o.useCallback(() => h((e) => !e), []),
        { text: v, phase: b } = rk(n),
        j = m ? rw.ChevronSmallDownIcon : np.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: rA.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(rA.qo, { [rA._q]: "exit" === b, [rA.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: rA.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: rA.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: rA.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(rA.$m, rA.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: p,
        className: rA.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(nZ.D, {
                      tag: "div",
                      className: d()(rA.ep, rA.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": eg.intl.formatToPlainString(ep.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: rA.ep, children: A }),
            (0, u.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: rA.BA, children: a }),
        ],
    });
}
var rS = n(738188),
    rC = n(256905),
    rN = n(922329),
    rE = n(624479),
    r_ = n(32880),
    rM = n(478016),
    rP = n(194085),
    rR = n(185585),
    rT = n(203982),
    rL = n(587481);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var rD = n(827762);
function rF(e) {
    let t = new Uint8Array(e.length);
    for (let n = 0; n < e.length; n++) {
        let l = Math.max(0, Math.min(1, e[n]));
        t[n] = Math.round(255 * l);
    }
    return rD.fromByteArray(t);
}
n(518950);
var rO = n(602674);
let rq = Promise.resolve();
function rG(e) {
    return e?.aborted === !0;
}
var rU = n(800284);
function r$(e) {
    let {
            projectId: t,
            attachmentId: n,
            eager: l,
            containerRef: r,
            markUnavailable: i,
            markFallback: a,
            onLoaded: s,
        } = e,
        u = "function" == typeof IntersectionObserver,
        [c, d] = o.useState(l && !u),
        [f, m] = o.useState(null),
        h = o.useRef(s);
    return (
        o.useEffect(() => {
            h.current = s;
        }),
        o.useEffect(() => {
            if (!l || c || !u) return;
            let e = r.current;
            if (null == e) return;
            let t = new IntersectionObserver(
                (e) => {
                    e.some((e) => e.isIntersecting) && (d(!0), t.disconnect());
                },
                { rootMargin: "200px 0px" },
            );
            return (t.observe(e), () => t.disconnect());
        }, [l, c, u, r]),
        o.useEffect(() => {
            if (!c) return;
            let e = new AbortController(),
                l = null;
            function r() {
                return e.signal.aborted;
            }
            return (
                !(async function () {
                    try {
                        let a = await (0, lP.jX)(t, n, { signal: e.signal });
                        if (r()) return;
                        if (null == a) return void i(n);
                        l = URL.createObjectURL(a);
                        try {
                            await h.current?.(a, e.signal);
                        } catch {}
                        if (r()) return;
                        m(l);
                    } catch {
                        r() || a(n);
                    }
                })(),
                () => {
                    (e.abort(), null != l && URL.revokeObjectURL(l));
                }
            );
        }, [c, t, n, i, a]),
        { blobUrl: f, loading: c && null == f, requestLoad: o.useCallback(() => d(!0), []) }
    );
}
(n(323874), n(14289), n(35956));
let rB = 'button:not([tabindex="-1"]), [role="button"]:not([tabindex="-1"])';
function rz(e) {
    let { ready: t, loading: n, containerRef: l, hostRef: r } = e,
        i = o.useRef(!1);
    o.useEffect(() => {
        if (!t || !i.current) return;
        i.current = !1;
        let e = r.current;
        if (null == e) return;
        let n = document.activeElement;
        if (null != n && n !== document.body && l.current?.contains(n) !== !0) return;
        let a = e.querySelector(rB);
        if (null != a) return void a.focus({ preventScroll: !0 });
        if ((e.focus({ preventScroll: !0 }), "function" != typeof MutationObserver)) return;
        let s = new MutationObserver(() => {
            let t = e.querySelector(rB);
            if (null == t) return;
            s.disconnect();
            let n = document.activeElement;
            (n === e || n === document.body || null == n) && t.focus({ preventScroll: !0 });
        });
        return (s.observe(e, { childList: !0, subtree: !0 }), () => s.disconnect());
    }, [t, l, r]);
    let a = o.useCallback(() => {
        i.current = l.current?.contains(document.activeElement) ?? !1;
    }, [l]);
    return {
        armFocusRestore: a,
        handleTriggerFocus: o.useCallback(() => {
            n && (i.current = !0);
        }, [n]),
        handleTriggerBlur: o.useCallback((e) => {
            document.activeElement !== e.currentTarget && (i.current = !1);
        }, []),
    };
}
var rW = n(182330);
function rK(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = `conjure-audio:${t}:${a}`,
        m = c <= nC.ap,
        h = o.useRef(null),
        p = o.useRef(null),
        g = o.useMemo(
            () =>
                (function (e) {
                    let t = 0x811c9dc5;
                    for (let n = 0; n < e.length; n++) ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 0x1000193)));
                    let n = [];
                    for (let e = 0; e < 48; e++) {
                        let l = (((t = Math.imul(t ^ (e + 1), 0x1000193)) >>> 0) % 1e3) / 1e3,
                            r = 0.35 + 0.65 * Math.sin((e / 47) * Math.PI);
                        n.push((0.2 + 0.7 * l) * r);
                    }
                    return rF(n);
                })(a),
            [a],
        ),
        [x, v] = o.useState(g),
        [b, j] = o.useState(void 0),
        [y, w] = o.useState(!1),
        {
            blobUrl: A,
            loading: I,
            requestLoad: S,
        } = r$({
            projectId: t,
            attachmentId: a,
            eager: m,
            containerRef: h,
            markUnavailable: l,
            markFallback: r,
            onLoaded: async (e, t) => {
                let n = await (async function (e, t) {
                    if (e.size > nC.ap || rG(t)) return { waveform: void 0, durationSecs: void 0 };
                    let n = (0, rO.v)();
                    return null == n || "function" != typeof n.decodeAudioData
                        ? { waveform: void 0, durationSecs: void 0 }
                        : await (async function (e) {
                              let t = rq,
                                  n = () => void 0;
                              ((rq = new Promise((e) => {
                                  n = e;
                              })),
                                  await t);
                              try {
                                  return await e();
                              } finally {
                                  n();
                              }
                          })(async () => {
                              if (rG(t)) return { waveform: void 0, durationSecs: void 0 };
                              try {
                                  let l = await e.arrayBuffer();
                                  if (rG(t)) return { waveform: void 0, durationSecs: void 0 };
                                  let r = await n.decodeAudioData(l.slice(0)),
                                      i = r.getChannelData(0),
                                      a = (function (e) {
                                          if (0 === e.length) return [];
                                          let t = Math.min(96, e.length),
                                              n = e.length / t,
                                              l = [],
                                              r = 0;
                                          for (let i = 0; i < t; i++) {
                                              let t = Math.floor(i * n),
                                                  a = Math.max(t + 1, Math.floor((i + 1) * n)),
                                                  s = 0;
                                              for (let n = t; n < a && n < e.length; n++) {
                                                  let t = Math.abs(e[n]);
                                                  t > s && (s = t);
                                              }
                                              (l.push(s), s > r && (r = s));
                                          }
                                          return r <= 0 ? l : l.map((e) => e / r);
                                      })(i);
                                  return {
                                      waveform: a.length > 0 ? rF(a) : void 0,
                                      durationSecs: Number.isFinite(r.duration) && r.duration > 0 ? r.duration : void 0,
                                  };
                              } catch {
                                  return { waveform: void 0, durationSecs: void 0 };
                              }
                          });
                })(e, t);
                t.aborted || (null != n.waveform && v(n.waveform), null != n.durationSecs && j(n.durationSecs));
            },
        });
    o.useEffect(() => {
        if (y && null == A)
            return (
                rT._.subscribe(e5.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                () => {
                    rT._.unsubscribe(e5.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                }
            );
        function e(e) {
            let { src: t } = e;
            t !== f && w(!1);
        }
    }, [y, A, f]);
    let {
            armFocusRestore: C,
            handleTriggerFocus: N,
            handleTriggerBlur: E,
        } = rz({ ready: null != A, loading: I, containerRef: h, hostRef: p }),
        _ = o.useCallback(() => {
            I || (w(!0), C(), rT._.dispatch(e5.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: f }), S());
        }, [I, C, f, S]),
        M = (0, rU.BI)(t, a, l),
        P = o.useCallback(() => {
            r(a);
        }, [a, r]),
        R = eg.intl.formatToPlainString(ep.default["tar/j3"], { name: s }),
        T = eg.intl.formatToPlainString(ep.default.pTdlPp, { name: s }),
        L = I ? eg.intl.formatToPlainString(ep.default.g53mTE, { name: s }) : R;
    return (0, u.jsxs)("div", {
        ref: h,
        className: d()(rW.cZ, { [rW.l0]: i }),
        role: "group",
        "aria-label": s,
        "data-testid": "conjure-inline-audio",
        children: [
            (0, u.jsxs)("div", {
                className: rW.G_,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        className: rW.gG,
                        children: s,
                    }),
                    (0, u.jsxs)("div", {
                        className: rW.nn,
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nC.id)(c),
                            }),
                            (0, u.jsx)(nZ.D, {
                                className: rW.hf,
                                onClick: M,
                                "aria-label": eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: s }),
                                children: (0, u.jsx)(r_.DownloadIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, u.jsx)("div", {
                ref: p,
                tabIndex: -1,
                className: rW.Y,
                children:
                    null != A
                        ? (0, u.jsx)(rR.A, {
                              src: A,
                              fileName: s,
                              fileSize: c,
                              mimeType: [n.content_type],
                              waveform: x,
                              durationSecs: b,
                              autoPlay: y,
                              preload: "metadata",
                              ariaLabel: s,
                              playLabel: R,
                              pauseLabel: T,
                              volume: rL.v1,
                              onVolumeChange: rL.ls,
                              onMute: rL.y5,
                              onError: P,
                              playbackCacheKey: f,
                          })
                        : m
                          ? (0, u.jsx)("div", {
                                className: rW.xs,
                                role: "status",
                                "aria-label": eg.intl.formatToPlainString(ep.default.g53mTE, { name: s }),
                                children: (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE }),
                            })
                          : (0, u.jsxs)(nZ.D, {
                                className: rW.Xh,
                                onClick: _,
                                onFocus: N,
                                onBlur: E,
                                "aria-label": L,
                                "aria-busy": I,
                                children: [
                                    (0, u.jsx)("span", {
                                        className: rW.Td,
                                        "aria-hidden": "true",
                                        children: I
                                            ? (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE })
                                            : (0, u.jsx)(ti.PlayIcon, { size: "sm", color: "currentColor" }),
                                    }),
                                    (0, u.jsx)(k.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: rW.gG,
                                        children: L,
                                    }),
                                ],
                            }),
            }),
        ],
    });
}
var rH = n(447991);
function rV(e) {
    let { onDownload: t, onClose: n = nQ.Z_, onSelect: l } = e;
    return (0, u.jsx)(nk.W, {
        "data-menu-migrated": !0,
        navId: "conjure-video-context",
        onClose: n,
        onSelect: l,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        children: (0, u.jsx)(nA.rX, {
            children: (0, u.jsx)(nA.Dr, {
                id: "download-video",
                label: eg.intl.string(ep.default.jg2MqY),
                icon: r_.DownloadIcon,
                action: t,
            }),
        }),
    });
}
function rX(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = c <= nC.xQ,
        m = o.useRef(null),
        h = o.useRef(null),
        [p, g] = o.useState(!1),
        {
            blobUrl: x,
            loading: v,
            requestLoad: b,
        } = r$({ projectId: t, attachmentId: a, eager: f, containerRef: m, markUnavailable: l, markFallback: r }),
        {
            armFocusRestore: j,
            handleTriggerFocus: y,
            handleTriggerBlur: w,
        } = rz({ ready: null != x, loading: v, containerRef: m, hostRef: h }),
        A = o.useCallback(() => {
            v || (g(!0), j(), b());
        }, [v, j, b]),
        I = (0, rU.BI)(t, a, l),
        S = o.useCallback(
            (e) => {
                (e.stopPropagation(), (0, nQ.jA)(e, (e) => (0, u.jsx)(rV, { ...e, onDownload: I })));
            },
            [I],
        ),
        C = o.useCallback(() => {
            r(a);
        }, [a, r]),
        N = v
            ? eg.intl.formatToPlainString(ep.default.tbvgaB, { name: s })
            : eg.intl.formatToPlainString(ep.default["b+Wa7A"], { name: s });
    return (0, u.jsxs)("div", {
        ref: m,
        className: d()(rW.GX, { [rW.vq]: i }),
        onContextMenu: S,
        "data-testid": "conjure-inline-video",
        children: [
            null != x
                ? (0, u.jsx)("div", {
                      ref: h,
                      tabIndex: -1,
                      className: d()(rW.Lz, { [rW.Cd]: i }),
                      children: (0, u.jsx)(rH.A, {
                          attachmentLayout: "single",
                          crossOrigin: null,
                          alt: s,
                          src: x,
                          fileSizeBytes: c,
                          mimeType: n.content_type,
                          initialActive: !0,
                          preload: "metadata",
                          autoplay: p,
                          initialVolume: (0, rL.v1)(),
                          initialMuted: (0, rL.uj)(),
                          getInitialVolume: rL.v1,
                          getInitialMuted: rL.uj,
                          orientation: "landscape",
                          parentTransitionState: null,
                          onVolumeChange: rL.ls,
                          onMutedChange: rL.y5,
                          onError: C,
                      }),
                  })
                : f
                  ? (0, u.jsx)("div", {
                        className: d()(rW.ZS, { [rW.cc]: i }),
                        role: "status",
                        "aria-label": eg.intl.formatToPlainString(ep.default.tbvgaB, { name: s }),
                        children: (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE }),
                    })
                  : (0, u.jsxs)(nZ.D, {
                        className: d()(rW.ps, { [rW.cc]: i }),
                        onClick: A,
                        onFocus: y,
                        onBlur: w,
                        "aria-label": N,
                        "aria-busy": v,
                        children: [
                            (0, u.jsx)("span", {
                                className: rW.qe,
                                "aria-hidden": "true",
                                children: v
                                    ? (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE })
                                    : (0, u.jsx)(ti.PlayIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                className: rW.e0,
                                children: s,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nC.id)(c),
                            }),
                        ],
                    }),
            (0, u.jsx)("div", {
                className: rW.Lv,
                children: (0, u.jsx)(rP.Ay, {
                    children: (0, u.jsx)(rP.qv, {
                        label: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: s }),
                        tooltipText: eg.intl.string(ep.default.jg2MqY),
                        icon: r_.DownloadIcon,
                        onClick: I,
                    }),
                }),
            }),
        ],
    });
}
var rY = n(253400);
function rZ(e) {
    let { projectId: t, attachments: n, compact: l = !1 } = e,
        [r, i] = o.useState(() => new Set()),
        [a, s] = o.useState(() => new Set()),
        c = o.useCallback((e) => {
            i((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        f = o.useCallback((e) => {
            s((t) => (t.has(e) ? t : new Set(t).add(e)));
        }, []),
        {
            inlineImages: m,
            inlineVideos: h,
            inlineAudios: p,
            otherAttachments: g,
        } = (0, nC.TG)(n, (e) => !r.has(e) && !a.has(e)),
        x = 1 === m.length,
        v = m.length >= 3 && 4 !== m.length;
    return (0, u.jsxs)("div", {
        className: rW.kL,
        children: [
            m.length > 0
                ? (0, u.jsx)("div", {
                      className: x ? d()(rW.aX, { [rW.FH]: l }) : d()(rW.Qc, { [rW.cE]: v, [rW.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: m.map((e, n) =>
                          (0, u.jsx)(
                              r1,
                              {
                                  projectId: t,
                                  attachment: e,
                                  inlineImages: m,
                                  viewerIndex: n,
                                  markUnavailable: c,
                                  markFallback: f,
                                  single: x,
                                  compact: l,
                              },
                              e.id,
                          ),
                      ),
                  })
                : null,
            h.length > 0
                ? (0, u.jsx)("div", {
                      className: rW.R_,
                      "data-testid": "conjure-inline-videos",
                      children: h.map((e) =>
                          (0, u.jsx)(
                              rX,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, u.jsx)("div", {
                      className: rW.R_,
                      "data-testid": "conjure-inline-audios",
                      children: p.map((e) =>
                          (0, u.jsx)(
                              rK,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            g.length > 0
                ? (0, u.jsx)("div", {
                      className: rW.Bv,
                      children: g.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(rQ, { name: e.name }, n)
                              : r.has(e.id)
                                ? (0, u.jsx)(rQ, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(rJ, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function rQ(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eg.intl.formatToPlainString(ep.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(rN.p, { name: l, compact: !0 });
}
function rJ(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(() => i(!0), []),
        s = (0, rU.BI)(t, n, a);
    return r
        ? (0, u.jsx)(rQ, { name: l, unavailable: !0 })
        : (0, u.jsx)(rN.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: l }),
              onClick: s,
          });
}
function r0(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = nQ.Z_, onSelect: i } = e;
    return (0, u.jsx)(nk.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        children: (0, u.jsxs)(nA.rX, {
            children: [
                t
                    ? (0, u.jsx)(nA.Dr, {
                          id: "copy-image",
                          label: eg.intl.string(ep.default.oHX1gh),
                          icon: rE.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(nA.Dr, {
                    id: "download-image",
                    label: eg.intl.string(ep.default.jg2MqY),
                    icon: r_.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function r1(e) {
    let {
            projectId: t,
            attachment: n,
            inlineImages: l,
            viewerIndex: r,
            markUnavailable: i,
            markFallback: a,
            single: s,
            compact: c,
        } = e,
        { id: f, name: m, content_type: p } = n,
        [g, x] = o.useState(null),
        [v, b] = o.useState(0),
        [j, y] = o.useState(!1),
        w = o.useRef(0),
        k = N.isPlatformEmbedded
            ? rY.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, lP.PK)(t, f);
                        e || x(n);
                    } catch {
                        e || a(f);
                    }
                })(),
                () => {
                    e = !0;
                }
            );
        }, [t, f, v, a]));
    let A = o.useCallback(async () => {
            try {
                let e = await Promise.all(
                    l.map(async (e) => ({
                        type: "IMAGE",
                        url: await (0, lP.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, rU.B0)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, rC.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (N.isPlatformEmbedded) {
                        let l = await (0, lP.PK)(e, t);
                        if (rY.Ay.canCopyImage(l)) return void (await rY.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, lP.PK)(e, t),
                            l = await fetch(n, { cache: "no-store" });
                        if (!l.ok) throw Error(`HTTP ${l.status}`);
                        return await (async function (e) {
                            if ("image/png" === e.type) return e;
                            let t = await createImageBitmap(e);
                            try {
                                let e = document.createElement("canvas");
                                ((e.width = t.width), (e.height = t.height));
                                let n = e.getContext("2d");
                                if (null == n) throw Error("Canvas 2D context unavailable");
                                return (
                                    n.drawImage(t, 0, 0),
                                    await new Promise((t, n) => {
                                        e.toBlob((e) => {
                                            null != e ? t(e) : n(Error("PNG encoding failed"));
                                        }, "image/png");
                                    })
                                );
                            } finally {
                                t.close();
                            }
                        })(await l.blob());
                    })();
                    await navigator.clipboard.write([new ClipboardItem({ "image/png": l })]);
                })(t, f, p),
                    y(!0),
                    window.clearTimeout(w.current),
                    (w.current = window.setTimeout(() => y(!1), 1500)),
                    (0, h.P0)({ text: eg.intl.string(eg.t.bhUpvC), variant: "success" }));
            } catch {
                (0, h.P0)({ text: eg.intl.string(eg.t.PTPbjx), variant: "critical" });
            }
        }, [t, f, p]),
        S = (0, rU.BI)(t, f, i),
        C = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, nQ.jA)(e, (e) => (0, u.jsx)(r0, { ...e, canCopy: k, onCopy: I, onDownload: S })));
            },
            [k, I, S],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, lP.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(rW.Qb, { [rW.qI]: !s }),
        onContextMenu: C,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(nZ.D, {
                className: rW.QY,
                onClick: A,
                "aria-label": eg.intl.formatToPlainString(ep.default.GtNukg, { name: m }),
                children:
                    null != g
                        ? (0, u.jsx)("img", {
                              src: g,
                              alt: m,
                              className: s ? d()(rW.H3, { [rW.u3]: c }) : rW.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(rW.h2, { [rW.Ik]: c }) : rW.XD }),
            }),
            null != g
                ? (0, u.jsx)("div", {
                      className: rW.Lv,
                      children: (0, u.jsxs)(rP.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(rP.qv, {
                                        label: eg.intl.string(j ? ep.default["4x3Dkr"] : ep.default.oHX1gh),
                                        icon: j ? rM.CheckmarkSmallIcon : rE.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, u.jsx)(rP.qv, {
                                  label: eg.intl.formatToPlainString(ep.default["g5+7Vs"], { name: m }),
                                  tooltipText: eg.intl.string(ep.default.jg2MqY),
                                  icon: r_.DownloadIcon,
                                  onClick: S,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var r2 = n(778712),
    r5 = n(730134),
    r4 = n(287809),
    r3 = n(427262);
function r6(e) {
    let { userId: t } = e,
        n = (0, m.bG)([r4.default], () => r4.default.getUser(t), [t]),
        l = (0, r3.tx)(n);
    if (null == n || null == l) return null;
    let r = eg.intl.formatToPlainString(ep.default["664n2O"], { name: l });
    return (0, u.jsx)(nf.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: rA.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(r5.A, { user: n, size: r2._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let r7 = /^(.*?)\s*\(([^()]+)\)$/,
    r8 = /^([\s\S]*?)\s\((exit \d+)\)$/,
    r9 = /[[\]{}<>`\xab\xbb;$\\=]/,
    ie = /'[^']*'|"[^"]*"/,
    it = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function il(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: rA.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: it[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function ir(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? r8 : r7).exec(t);
    return null == r || r9.test(r[2]) || ie.test(r[2])
        ? il(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  il(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? rA.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? rA.eh
                                  : rA.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var ii = n(162052);
function ia(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, rx.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = d()(rA.iq, { [ii.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: rA.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, u.jsx)(ir, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? rw.ChevronSmallDownIcon : np.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: rA.Dx,
        children: [
            (0, u.jsxs)(nZ.D, {
                tag: "div",
                className: rA.kG,
                "aria-expanded": r,
                "aria-controls": a,
                "aria-label": eg.intl.formatToPlainString(ep.default["KE1KI+"], { step: c }),
                onClick: s,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: x,
                        color: p,
                        className: g,
                        children: (0, u.jsx)(ir, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: rA.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: rA.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: rA.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [ii.Hz]: l && h }),
                                        children: (0, u.jsx)(ir, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(r6, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(nf.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: rA.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(rS.WarningIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          })
                                        : null,
                                ],
                            },
                            t,
                        );
                    }),
                    null != t && b.length > 0
                        ? (0, u.jsx)("div", {
                              className: rA.y8,
                              children: b.map((e) => (0, u.jsx)(iu, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(rZ, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function is() {}
function iu(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, eH.aF)(t, n).then(
                (t) => {
                    e || r(t);
                },
                () => {
                    e || a(!0);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [t, n]);
    let s = eg.intl.string(ep.default["5kjnI/"]),
        c = o.useCallback(() => {
            (0, eH.aF)(t, n).then((e) => {
                (0, rC.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, is);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(rN.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var io = n(895253);
function ic(e) {
    let { className: t, size: n = 20 } = e;
    return (0, u.jsxs)("svg", {
        className: t,
        width: n,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": !0,
        focusable: !1,
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, u.jsx)("path", { fill: "currentColor", d: io.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: io.tE, className: d()(rA.Z$, rA.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: io.tW, className: d()(rA.Z$, rA.Q_) }),
        ],
    });
}
function id(e) {
    let {
            projectId: t,
            steps: n,
            fallbackLabel: l,
            live: r,
            durationMs: i,
            connectsDown: a = !1,
            closed: s = !1,
            tier: o,
        } = e,
        c = (0, rx.SY)(n),
        d = (0, rj.Q7)(eg.intl.string(ep.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, ry.nY)(f) : null != c ? (0, rx.WQ)(c) : (l ?? eg.intl.string(ep.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(rI, {
        glyph: (0, u.jsx)(rb.u, {
            asset: (0, u.jsx)(ic, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: rA.nC, children: (0, u.jsx)(ic, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: rA.dO,
                  children: n.map((e) => (0, u.jsx)(ia, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var im = n(643278),
    ih = n(138212);
function ip(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(ih.wx, null != n && ih.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(ih.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(nZ.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var ig = n(148590);
function ix(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function iv(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, p] = o.useState(l);
    h !== l && (p(l), m(!l));
    let g = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(ip, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: ig.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(np.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(ig.vg, f && ig.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && ig.y6, !f && ig.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && ig.PH, !f && ig.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: ig.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
var ib = n(883646);
let ij = [];
function iy(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(ib.xL, {
            [ib.Vb]: "in_progress" === t,
            [ib.cT]: "completed" === t,
            [ib.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return eg.intl.string(ep.default.KvBdun);
                case "in_progress":
                    return eg.intl.string(ep.default["m5G9+S"]);
                case "unfinished":
                    return eg.intl.string(ep.default.lRpwhD);
                default:
                    return eg.intl.string(ep.default.sPGeWi);
            }
        })(t),
        children: [
            (0, u.jsx)(tr.y, {
                type: tr.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: ib.Qd,
                itemClassName: ib.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: ib.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: ib.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function iw(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : ij), [n, t]),
        r = o.useMemo(() => new Set(l.map((e) => e.key)), [l]),
        i = l.map((e) => e.key).join("\0"),
        [a, s] = o.useState(l),
        [c, d] = o.useState(i),
        [f, m] = o.useState(!1);
    c !== i && (d(i), s([...l, ...a.filter((e) => !r.has(e.key))]), 0 === l.length && m(!1));
    let h = a.some((e) => !r.has(e.key));
    if (
        (o.useEffect(() => {
            if (!h) return;
            let e = setTimeout(() => s(l), n ? 200 : 250);
            return () => clearTimeout(e);
        }, [h, l, n]),
        o.useEffect(() => {
            if (!n || 0 === a.length) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => m(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [n, a.length]),
        0 === a.length)
    )
        return null;
    let p = a.slice(0, 3),
        g = a.length - p.length;
    return (0, u.jsxs)("span", {
        className: ib.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    rb.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: ib.MA,
                            "data-leaving": r.has(t) ? void 0 : "true",
                            children: (0, u.jsx)(a, { size: 16, alt: l, ariaHidden: !0 }),
                        }),
                    },
                    t,
                );
            }),
            g > 0
                ? (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      className: ib.qA,
                      children: `+${g}`,
                  })
                : null,
        ],
    });
}
function ik(e) {
    let t,
        { todos: n, provisional: l, agents: r, live: i = !0 } = e,
        a = (function (e) {
            let t = e.join("\0"),
                [n, l] = o.useState(() => new Set(e)),
                [r, i] = o.useState(t),
                [a, s] = o.useState(() => new Set());
            return (
                r !== t && (i(t), l(new Set(e)), s(0 === n.size ? new Set() : new Set(e.filter((e) => !n.has(e))))),
                o.useEffect(() => {
                    if (0 === a.size) return;
                    let e = 0,
                        t = requestAnimationFrame(() => {
                            e = requestAnimationFrame(() => s(new Set()));
                        });
                    return () => {
                        (cancelAnimationFrame(t), cancelAnimationFrame(e));
                    };
                }, [a]),
                a
            );
        })(o.useMemo(() => n.map((e) => e.id), [n])),
        s =
            ((t = (r ?? ij).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = new Map();
                        for (let n of e) {
                            if (null == n.todoId || "" === n.todoId) continue;
                            let e = t.get(n.todoId);
                            null != e ? e.push(n) : t.set(n.todoId, [n]);
                        }
                        return t;
                    })(r ?? ij),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: ib.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(ib.AS, { [ib.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(iy, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: ib.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: ib.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(iw, { agents: s.get(e.id) ?? ij, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: ib.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(iy, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: ib.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: ib.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function iA(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eg.intl.formatToPlainString(ep.default["P/I+JW"], { completed: s, total: o }),
        d = eg.intl.formatToPlainString(ep.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(iv, {
        title: eg.intl.string(ep.default.RtzECX),
        meta: (0, u.jsx)(ix, { children: c }),
        superseded: a,
        className: ib.Nr,
        bodyClassName: ib.rf,
        beforeBody: r && !a ? (0, u.jsx)(tk.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(ik, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var iI = n(903847);
function iS(e) {
    let { line: t, placement: n, todos: l, todosLive: r = !0, provisionalTodo: i, agents: a, onJumpToActivity: s } = e,
        c = null != n,
        [f, m] = o.useState(n ?? "top"),
        [h, p] = o.useState(c),
        [g, x] = o.useState(!1),
        [v, b] = o.useState(!1),
        [j, y] = o.useState(c);
    (j !== c && (y(c), null != n ? (m(n), p(!0)) : (x(!1), b(!1))),
        o.useEffect(() => {
            if (c || !h) return;
            let e = setTimeout(() => p(!1), 150);
            return () => clearTimeout(e);
        }, [c, h]),
        o.useEffect(() => {
            if (!h || !c) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => x(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [h, c]));
    let [w, k] = o.useState(!1),
        [A, I] = o.useState(!1),
        [S, C] = o.useState(v);
    (S !== v && (C(v), v ? k(!0) : I(!1)),
        o.useEffect(() => {
            if (v || !w) return;
            let e = setTimeout(() => k(!1), 150);
            return () => clearTimeout(e);
        }, [v, w]),
        o.useEffect(() => {
            if (!w || !v) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => I(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [w, v]));
    let N = null != l && l.length > 0,
        E = o.useCallback(() => b((e) => !e), []);
    return h
        ? (0, u.jsxs)("div", {
              className: iI.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(iI.vK, { [iI.ho]: g && c, [iI.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(iI.Rk, rA.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(rI, {
                                        glyph: (0, u.jsx)(ic, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(nZ.D, {
                                    className: iI.pZ,
                                    onClick: s,
                                    "aria-label": eg.intl.string(ep.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(iI.Rk, rA.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(rI, {
                                            glyph: (0, u.jsx)(ic, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(nf.m, {
                                    text: eg.intl.string(ep.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(nZ.D, {
                                        className: iI.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eg.intl.string(ep.default.RtzECX),
                                        children: (0, u.jsx)(im.ClipboardListIcon, {
                                            size: "custom",
                                            width: 20,
                                            height: 20,
                                            color: "currentColor",
                                        }),
                                    }),
                                })
                              : null,
                      ],
                  }),
                  w && N
                      ? (0, u.jsx)("div", {
                            className: d()(iI.vB, { [iI.pg]: v && A, [iI.ui]: !v }),
                            children: (0, u.jsx)(iA, {
                                todos: l,
                                provisional: i,
                                agents: a,
                                live: r,
                                announceProgress: !1,
                            }),
                        })
                      : null,
              ],
          })
        : null;
}
let iC = new Map(),
    iN = (0, E.D)(() => ({ byMessageKey: {} }));
function iE(e, t) {
    let { [e]: n, ...l } = iN.getState().byMessageKey;
    iN.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var i_ = n(195880),
    iM = n(287111),
    iP = n(16619);
function iR(e) {
    let t = (0, iP.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var iT = n(337232);
let iL = new Map(),
    iD = new Set(),
    iF = !1;
function iO() {
    for (let e of iD) e();
}
function iq(e) {
    let t = iL.get(e);
    null != t && (clearTimeout(t.timer), iL.delete(e), iO());
}
function iG(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...iL.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? iq(e.callerProjectId)
                : "publishing" === e.phase && (e.callerSettledAfterBuild = !0);
            continue;
        }
        e.targets.some((e) => e.projectId === t) &&
            ((null != n && n < e.startedAt) ||
                (function (e, t) {
                    if (e.built.has(t)) {
                        e.publishInFlight && e.resettledWhilePublishing.add(t);
                        return;
                    }
                    (e.built.add(t),
                        e.built.size < e.targets.length ||
                            (e.publishAfterUpdate
                                ? (async function e(t) {
                                      let n;
                                      if (t.publishInFlight) return;
                                      let l = t.targets.filter(
                                          (e) =>
                                              !t.published.has(e.projectId) &&
                                              (null == t.publishProjectIds || t.publishProjectIds.has(e.projectId)),
                                      );
                                      if (0 === l.length)
                                          return void (t.callerSettledAfterBuild
                                              ? iq(t.callerProjectId)
                                              : ((t.phase = "connecting"), iO()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => iq(t.callerProjectId), 36e4)),
                                          iO());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, iT.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (iL.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), iO());
                                          return;
                                      }
                                      if (iL.get(t.callerProjectId) !== t) return;
                                      t.publishInFlight = !1;
                                      let r = n.filter((e) => "pending" === e.outcome).map((e) => e.targetId);
                                      for (let e of n)
                                          ("published" === e.outcome || "not_deployed" === e.outcome) &&
                                              (t.published.add(e.targetId),
                                              t.resettledWhilePublishing.delete(e.targetId));
                                      if (r.length > 0) {
                                          let n = [];
                                          for (let e of r)
                                              t.resettledWhilePublishing.delete(e) || (n.push(e), t.built.delete(e));
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void iO());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), iO());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? iq(t.callerProjectId)
                                          : ((t.phase = "connecting"), iO());
                                  })(e)
                                : ((e.phase = "connecting"), iO())));
                })(e, t));
    }
}
function iU(e) {
    let t = iL.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var i$ = n(515883);
function iB(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => iU(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(iU(e));
                    }
                    return (
                        t(),
                        iD.add(t),
                        () => {
                            iD.delete(t);
                        }
                    );
                }, [e]),
                t
            );
        })(t);
    if (null == n) return null;
    let l = (function (e) {
        let t = e.targetNames.join(", ");
        switch (e.phase) {
            case "updating":
                return eg.intl.formatToPlainString(ep.default.OMUkXO, { names: t });
            case "publishing":
                return eg.intl.formatToPlainString(ep.default.sKTdqC, { names: t });
            case "connecting":
                return eg.intl.string(ep.default.DP2PAp);
            case "publish_failed":
                return eg.intl.formatToPlainString(ep.default.lIpyky, { names: t });
        }
    })(n);
    return "publish_failed" === n.phase
        ? (0, u.jsx)("div", {
              className: i$.lm,
              children: (0, u.jsx)(rh.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: i$.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE, className: i$.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: i$.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(nm.K, {
                      icon: rp.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eg.intl.string(ep.default.KQUuAZ),
                      onClick: () => {
                          iq(t);
                      },
                  }),
              ],
          });
}
var iz = n(890497),
    iW = n(103557),
    iK = n(331322),
    iH = n(150934),
    iV = n(123292),
    iX = n(845079),
    iY = n(29073),
    iZ = n(590077);
function iQ(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: h, onSent: p } = e,
        g = (function (e, t, n, l, r) {
            let i = iR(e),
                [a, s] = o.useState(null),
                [u, c] = o.useState([]),
                [d, f] = o.useState(t.prompt),
                [h, p] = o.useState(!0),
                [g, x] = o.useState(!1),
                [v, b] = o.useState(!1),
                j = o.useRef(new Map()),
                y = o.useRef(!1),
                w = o.useRef(!1),
                k = o.useMemo(() => i.filter((e) => !u.some((t) => t.target.projectId === e.projectId)), [i, u]),
                A = o.useMemo(
                    () => (null != t.project_ids ? t.project_ids : null != t.project_id ? [t.project_id] : []),
                    [t],
                ),
                I = o.useMemo(() => {
                    let e = a ?? A;
                    return k.filter((t) => e.includes(t.projectId)).map((e) => e.projectId);
                }, [a, A, k]),
                S = o.useMemo(() => k.filter((e) => I.includes(e.projectId)), [k, I]),
                C = (0, m.cf)(
                    [eJ.Ay],
                    () => Object.fromEntries(S.map((e) => [e.projectId, eJ.Ay.getProject(e.projectId) ?? null])),
                    [S],
                ),
                N = (0, m.cf)(
                    [ta.A],
                    () => Object.fromEntries(S.map((e) => [e.projectId, ta.A.getPublishStatus(e.projectId)])),
                    [S],
                ),
                E = o.useMemo(() => new Set(t.live_project_ids ?? []), [t.live_project_ids]),
                _ = o.useMemo(() => new Set(t.drift_project_ids ?? []), [t.drift_project_ids]),
                M = o.useMemo(
                    () =>
                        null != r
                            ? []
                            : S.filter((e) => {
                                  let t = C[e.projectId];
                                  if (null == t || !(0, eJ.jf)(t)) return !1;
                                  let n = N[e.projectId]?.publishState;
                                  return E.has(e.projectId) || "live_current" === n || "live_outdated" === n;
                              }),
                    [E, r, C, N, S],
                ),
                P = o.useMemo(
                    () => M.filter((e) => _.has(e.projectId) || N[e.projectId]?.publishState === "live_outdated"),
                    [_, M, N],
                ),
                R = M.length > 0,
                T = o.useCallback((e) => {
                    s(e.slice(0, 10));
                }, []),
                L = d.trim(),
                D = n && !g && (S.length > 0 ? "" !== L : u.length > 0),
                F = o.useCallback(
                    (t) => {
                        if (!w.current)
                            if (((w.current = !0), x(!0), null != r)) r(t.map((e) => e.target));
                            else {
                                let n = new Set(P.map((e) => e.projectId)),
                                    l = new Set(M.filter((e) => h || !n.has(e.projectId)).map((e) => e.projectId)),
                                    r = l.size > 0;
                                (!(function (e, t, n) {
                                    let { publishAfterUpdate: l, publishProjectIds: r } = n;
                                    if (0 === t.length) return;
                                    (iF ||
                                        ((iF = !0),
                                        tu.h.subscribe("CONJURE_TURN_SETTLED", iG),
                                        tu.h.subscribe("CONJURE_TURN_NOTIFICATION", iG),
                                        tu.h.subscribe("CONJURE_CHAT_TURN_FINISHED", iG)),
                                        iq(e));
                                    let i = {
                                        callerProjectId: e,
                                        targets: t,
                                        publishAfterUpdate: l,
                                        publishProjectIds: r ?? null,
                                        startedAt: Date.now(),
                                        built: new Set(),
                                        published: new Set(),
                                        resettledWhilePublishing: new Set(),
                                        phase: "updating",
                                        publishInFlight: !1,
                                        callerSettledAfterBuild: !1,
                                        timer: setTimeout(() => iq(e), 6e5),
                                    };
                                    (iL.set(e, i), iO());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, iM.RQ)(
                                        e,
                                        (function (e) {
                                            let t = new Map();
                                            for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                            return Array.from(t, (e) => {
                                                let [t, n] = e,
                                                    l = n
                                                        .map((e) =>
                                                            eg.intl.formatToPlainString(ep.default.tcDZw9, {
                                                                name: e.name,
                                                                projectId: e.projectId,
                                                            }),
                                                        )
                                                        .join(", "),
                                                    r = eg.intl.formatToPlainString(ep.default.jZlNst, { targets: l });
                                                return `${r}

${t}`;
                                            }).join("\n\n");
                                        })(t),
                                    ));
                            }
                    },
                    [P, r, e, h, M],
                ),
                O = o.useCallback(() => {
                    let t, n;
                    if (!D) return;
                    if (0 === S.length) return void F(u);
                    (x(!0), b(!1));
                    let l =
                        ((t = eJ.Ay.getProject(e)?.name ?? e),
                        (n = eg.intl.formatToPlainString(ep.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        S.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, i_.m)() }), j.current.set(e.projectId, t)),
                                (0, iT.so)(e.projectId, l, t.nonce)
                            );
                        }),
                    ).then((e) => {
                        let t = S.filter((t, n) => "fulfilled" === e[n].status),
                            n = [...u, ...t.map((e) => ({ target: e, prompt: L }))];
                        if (t.length === S.length || y.current) {
                            n.length > 0 && F(n);
                            return;
                        }
                        (c(n), s(S.filter((e) => !t.includes(e)).map((e) => e.projectId)), x(!1), b(!0));
                    });
                }, [D, F, u, e, S, L]),
                q = o.useCallback(() => {
                    ((y.current = !0), u.length > 0 && !g && F(u), l());
                }, [F, u, l, g]);
            return {
                projects: k,
                targets: S,
                targetProjects: C,
                targetIds: I,
                setTargetIds: T,
                prompt: d,
                setPrompt: f,
                canPublishTargets: R,
                driftTargets: P,
                publishAfterUpdate: h,
                setPublishAfterUpdate: p,
                sending: g,
                failed: v,
                canSubmit: D,
                submit: O,
                dismiss: q,
            };
        })(s, c, f, h, p),
        v = g.targets.length > 0 && "" !== g.prompt.trim() && null == p,
        [b, j] = o.useState(!v),
        y = b || !v || g.failed,
        w = g.driftTargets.length > 0,
        I = g.canPublishTargets && g.publishAfterUpdate,
        S = o.useMemo(
            () =>
                g.projects.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [g.projects],
        ),
        C = `${c.id}-heading`,
        N =
            y && 0 === g.targets.length
                ? c.summary
                : ((t = g.targets),
                  (n = c.summary),
                  1 === t.length
                      ? eg.intl.formatToPlainString(ep.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? eg.intl.formatToPlainString(ep.default["xFr/Q+"], { count: t.length })
                        : n),
        E =
            null == p
                ? 1 === (l = g.targets).length
                    ? eg.intl.formatToPlainString(ep.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? eg.intl.string(ep.default["8uZLia"])
                      : null
                : null;
    return (0, u.jsxs)("section", {
        className: d()(iY.nd, iY.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: iY.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: iY.TK,
                        children: N,
                    }),
                    (0, u.jsx)(nm.K, {
                        icon: rp.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: g.dismiss,
                        "aria-label": eg.intl.string(ep.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: iZ.rf,
                children: [
                    y
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  0 === S.length
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: eg.intl.string(ep.default.TbbzW5),
                                        })
                                      : (0, u.jsx)(iz.Z, {
                                            label: eg.intl.string(ep.default["29gr8j"]),
                                            placeholder: eg.intl.string(ep.default.twlOb6),
                                            options: S,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...g.targetIds],
                                            onSelectionChange: g.setTargetIds,
                                            disabled: g.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, u.jsx)(iW.f, {
                                      label: eg.intl.string(ep.default.XZNsDA),
                                      value: g.prompt,
                                      onChange: g.setPrompt,
                                      maxLength: 4e3,
                                      disabled: g.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: g.failed ? eg.intl.string(ep.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, u.jsxs)(iK.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: iZ.zV,
                                      children: g.targets.map((e) => {
                                          let t = g.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: iZ.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(iX.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: iZ.Pz,
                                                                children: (0, u.jsx)(x.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: ty.A.colors.INTERACTIVE_ICON_DEFAULT,
                                                                }),
                                                            }),
                                                      (0, u.jsx)(k.E, {
                                                          tag: "span",
                                                          variant: "body-sm/medium",
                                                          color: "text-strong",
                                                          lineClamp: 1,
                                                          children: e.name,
                                                      }),
                                                  ],
                                              },
                                              e.projectId,
                                          );
                                      }),
                                  }),
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: c.summary,
                                  }),
                              ],
                          }),
                    w
                        ? (0, u.jsxs)(iK.B, {
                              gap: 4,
                              children: [
                                  (0, u.jsx)(iH.S, {
                                      label:
                                          1 === (r = g.driftTargets).length
                                              ? eg.intl.formatToPlainString(ep.default.lOHlck, { name: r[0].name })
                                              : eg.intl.string(ep.default["6rbn4J"]),
                                      checked: g.publishAfterUpdate,
                                      disabled: g.sending,
                                      onChange: g.setPublishAfterUpdate,
                                  }),
                                  I
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-feedback-warning",
                                            children:
                                                1 === (i = g.driftTargets).length
                                                    ? eg.intl.formatToPlainString(ep.default.am3RPD, {
                                                          name: i[0].name,
                                                      })
                                                    : eg.intl.string(ep.default.PpgWc1),
                                        })
                                      : null != E
                                        ? (0, u.jsx)(k.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              children: E,
                                          })
                                        : null,
                              ],
                          })
                        : g.canPublishTargets || y || null == E
                          ? null
                          : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: E }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: iY.qr,
                children: [
                    v
                        ? (0, u.jsx)(iV.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: y
                                  ? eg.intl.string(ep.default["h/6q4B"])
                                  : ((a = g.targets),
                                    eg.intl.string(1 === a.length ? ep.default.Yj0oT9 : ep.default.hGUZMk)),
                              disabled: g.sending,
                              onClick: () => j((e) => !e),
                          })
                        : null,
                    (0, u.jsx)("div", {
                        className: iY.zt,
                        children: (0, u.jsx)(A.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                g.targets.length > 0
                                    ? eg.intl.string(ep.default.huArw2)
                                    : eg.intl.string(ep.default.gG4j6o),
                            disabled: !g.canSubmit,
                            loading: g.sending,
                            onClick: g.submit,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var iJ = n(47167),
    i0 = n(994500),
    i1 = n(360047);
function i2(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function i5(e) {
    return 0 === e.options.length && null == e.input;
}
function i4(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function i3(e, t, n) {
    return n < e.questions.length - 1
        ? n + 1
        : (function (e, t, n) {
              let { questions: l } = e;
              for (let e = 1; e <= l.length; e++) {
                  var r, i;
                  let a = (n + e) % l.length;
                  if (((r = l[a]), (i = t[l[a].id]), !0 !== r.optional && (null == i || "" === i.text.trim())))
                      return a;
              }
              return null;
          })(e, t, n);
}
function i6(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function i7(e, t, n, l) {
    let r = n.trim(),
        i = e.options.filter((e) => t.includes(e.id)).map((e) => e.label);
    return {
        kind: "multi",
        optionIds: t,
        ...("" === r ? {} : { custom: r }),
        ...(null == l ? {} : { attachment: l.attachment }),
        text: [...i, ...(null == l ? [] : [l.text]), ...("" === r ? [] : [r])].join(", "),
    };
}
let i8 = {
    [e5.rbe.GUILD_TEXT]: "text",
    [e5.rbe.GUILD_VOICE]: "voice",
    [e5.rbe.GUILD_CATEGORY]: "category",
    [e5.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [e5.rbe.GUILD_STAGE_VOICE]: "stage",
    [e5.rbe.GUILD_FORUM]: "forum",
    [e5.rbe.GUILD_MEDIA]: "media",
};
function i9(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = t7.A.getChannel(t)?.type) ? void 0 : i8[n];
                return { kind: e, ...(null == l ? {} : { channel_type: l }) };
            }
            if ("user" === e) {
                let n = r4.default.getUser(t)?.username;
                return { kind: e, ...(null == n ? {} : { username: n }) };
            }
            return { kind: e };
        })(e, t),
    }));
}
let ae = { channel: "#", role: "@", user: "@", project: "", server: "" },
    at = {
        channel: [ep.default["9+dfPT"], ep.default.pGSJqE],
        role: [ep.default["2VkCoD"], ep.default.c8YlX8],
        user: [ep.default.GZIAxl, ep.default["4bptbQ"]],
        project: [ep.default.twlOb6, ep.default.twlOb6],
        server: [ep.default.ZWXDeI, ep.default.ZWXDeI],
    };
function an(e, t, n) {
    return "channel" === e && "category" === n
        ? eg.intl.string(t ? ep.default.PGwenO : ep.default["8sgO6Y"])
        : eg.intl.string(at[e][+!!t]);
}
var al = n(658675),
    ar = n(22231),
    ai = n(900797),
    aa = n(762026),
    as = n(377626);
function au(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: as.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: as.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: as.xk,
                      children: (0, u.jsx)(nh.ChevronSmallLeftIcon, { size: "xxs", color: ty.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: as.WO,
                      children: (0, u.jsx)(np.ChevronSmallRightIcon, { size: "xxs", color: ty.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: as.xA, "data-flow": t }, n) : null,
        ],
    });
}
var ao = n(900276);
function ac(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: ao.yA,
        children: [
            null != n
                ? (0, u.jsx)(iX.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: ao.Pz,
                      children: (0, u.jsx)(x.AppsIcon, { size: "xxs", color: ty.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function ad(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: ao.wx,
        role: "img",
        "aria-label": (0, aa.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(ac, { name: t, project: l }),
            (0, u.jsx)(au, { flow: i, play: a }),
            (0, u.jsx)(ac, { name: n, project: r }),
        ],
    });
}
var af = n(985965),
    am = n(831819);
function ah(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: am.N,
        children: (0, u.jsxs)(iK.B, {
            gap: 4,
            children: [
                (0, u.jsx)(ad, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(af.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var ap = n(155078);
function ag(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let ax = [];
function av(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eg.intl.string(ep.default.ZZ641e)
          : eg.intl.string(1 === e.options.length ? ep.default["2g3gk9"] : ep.default.dkzChE);
}
let ab = {};
function aj(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function ay(e, t) {
    return {
        image: e,
        selected: t,
        busy: null,
        error: null,
        onPick: () => void 0,
        onRemove: () => void 0,
        onUpload: () => void 0,
        onLink: () => Promise.resolve(!1),
    };
}
var aw = n(682163),
    ak = n(300344),
    aA = n(614733),
    aI = n(904363),
    aS = n(950902),
    aC = n(136722),
    aN = n(778858),
    aE = n(808728),
    a_ = n(696451),
    aM = n(488926),
    aP = n(426035),
    aR = n(246338);
let aT = aC.kg(e5.xBc.VIEW_CHANNEL, e5.xBc.SEND_MESSAGES);
var aL = n(384017);
function aD(e) {
    let {
            guildId: t,
            question: n,
            value: l,
            disabled: r,
            onChange: i,
            onFocus: a,
            onBlur: s,
            options: o,
            placeholder: c,
            onQueryChange: d,
            matchSorterOptions: f,
        } = e,
        m = !0 === n.multi_select,
        h = l.map((e) => e.id);
    function p(e) {
        return i9(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
    }
    let g = {
        options: o,
        placeholder: c,
        disabled: r,
        onQueryChange: d,
        matchSorterOptions: f,
        onFocus: a,
        onBlur: s,
        fullWidth: !0,
        maxOptionsVisible: 4,
        label: n.question,
        hideLabel: !0,
    };
    return (0, u.jsx)("div", {
        className: aL.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(iz.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, u.jsx)(iz.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function aF(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, ak.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: u } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, m.bG)(
                    [eJ.Ay],
                    () => {
                        let e = t ? eJ.Ay.getProject(l) : null;
                        return null == e ? null : (0, aP.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || a_.Ay.isMember(r, n) || aN.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, m.bG)(
                    [aE.A, a_.Ay, eZ.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eZ.A.getGuild(r)?.safetyAlertsChannelId,
                            l = aE.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, aR.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && a_.Ay.isMember(r, n))
                            return aM.$3({ permission: aT, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? aC.BY;
                        return aC.X8(s, aT) ? null : a;
                    },
                    [r, n, t, i.channel_filter],
                )),
            d = o.useRef(null),
            f = o.useRef(!1);
        o.useEffect(() => {
            if (!f.current && !s && null != r) {
                if (null == d.current) {
                    if (a.length > 0) f.current = !0;
                    else if (null != c) {
                        var e;
                        ((d.current = c.id),
                            u(((e = []), i9("channel", [c.id], () => (0, iJ.m1)(c, r4.default, i0.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(aD, {
              ...r,
              guildId: n,
              options: i,
              placeholder: an("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function aO(e) {
    let { guildId: t, ...n } = e,
        l = (0, aI.A)(t);
    return (0, u.jsx)(aD, { ...n, guildId: t, options: l, placeholder: an("role", !0 === n.question.multi_select) });
}
function aq(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, aA.A)(t);
    return (0, u.jsx)(aD, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: an("user", !0 === n.question.multi_select),
    });
}
function aG(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = iR(t),
        i = o.useMemo(
            () =>
                r.map((e) => ({
                    id: e.projectId,
                    label: e.name,
                    value: e.projectId,
                    ...(null == e.serverName ? {} : { description: e.serverName }),
                })),
            [r],
        );
    return 0 === i.length ? n : (0, u.jsx)(aD, { ...l, options: i, placeholder: an("project", !1) });
}
function aU(e) {
    let t = e.target;
    (0, lN.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function a$(e) {
    let { fallback: t, ...n } = e,
        l = (0, iP.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(aw.Ay, { guild: e, size: aw.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: aU,
              onMouseUp: aU,
              children: (0, u.jsx)(aD, { ...n, options: r, placeholder: an("server", !1) }),
          });
}
function aB(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, aS.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(aG, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(a$, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(aF, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(aO, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(aq, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var az = n(87221),
    aW = n(771871),
    aK = n(26430),
    aH = n(173936),
    aV = n(95477),
    aX = n(490707),
    aY = n(907702);
function aZ(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, aX._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(aY.Gt, aY.b6),
              children: [
                  (0, u.jsx)(az.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eg.intl.string(ep.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(aY.Gt, { [aY.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: aY.Sl,
                            onLoad: (e) => {
                                f(i);
                                let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
                                t > 0 && n > 0 && r({ width: t, height: n });
                            },
                            onError: s,
                            draggable: !1,
                        })
                      : null,
          });
}
function aQ(e) {
    let t,
        n,
        {
            projectId: l,
            option: r,
            multi: i,
            selected: a,
            disabled: s,
            reachable: o,
            tabbable: c,
            onPick: f,
            onView: m,
            onArrow: h,
            onMeasured: p,
            onRemove: g,
        } = e,
        x = eg.intl.formatToPlainString(ep.default.JGjZMs, { answer: r.label });
    return (0, u.jsxs)("div", {
        className: d()(aY.Vs, { [aY.Q9]: a, [aY.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(nZ.D, {
                className: d()(aY.Up, { [aY.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: s ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": a,
                "aria-label": eg.intl.formatToPlainString(ep.default.AQbxhf, { answer: r.label }),
                "aria-disabled": s,
                tabIndex: o && c ? 0 : -1,
                children: [
                    (0, u.jsxs)("span", {
                        className: aY.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(aZ, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, u.jsx)("span", { className: aY.Gt }),
                            (0, u.jsx)("span", {
                                className: aY.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(al.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(aW.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: aY.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, ap.E)(t) : "")
                                ? (function (e) {
                                      let t = e.toLowerCase().split(".");
                                      if (t.length < 2 || /^\d+$/.test(t[t.length - 1]) || e.includes(":")) return e;
                                      let [n, l] = t.slice(-2),
                                          r = t.length > 2 && 2 === l.length && n.length <= 3;
                                      return t.slice(r ? -3 : -2).join(".");
                                  })(n)
                                : r.label,
                    }),
                ],
            }),
            null != g
                ? (0, u.jsx)("span", {
                      className: aY.B4,
                      children: (0, u.jsx)(nf.m, {
                          text: eg.intl.string(ep.default.HQEXJM),
                          children: (0, u.jsx)(nm.K, {
                              icon: lK.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: g,
                              disabled: s,
                              "aria-label": eg.intl.string(ep.default.HQEXJM),
                              tabIndex: o ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, u.jsx)("span", {
                        className: aY.B4,
                        children: (0, u.jsx)(nf.m, {
                            text: eg.intl.string(ep.default["4/eeDD"]),
                            children: (0, u.jsx)(nm.K, {
                                icon: aK.MaximizeIcon,
                                size: "sm",
                                variant: "overlay-secondary",
                                onClick: () => m(r),
                                "aria-label": x,
                                tabIndex: o && c ? 0 : -1,
                            }),
                        }),
                    })
                  : null,
        ],
    });
}
function aJ(e) {
    let { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        c = !0 === n.multi_select,
        { options: f } = n,
        m = f.length > 4 ? "gallery" : "row",
        h = o.useRef(null),
        p = o.useRef(new Map()),
        [g, x] = o.useState(null),
        v = null != g && f.some((e) => e.id === g) ? g : (f.find((e) => l.includes(e.id)) ?? f[0])?.id,
        b = o.useMemo(() => {
            var e;
            return null == s.image
                ? null
                : ((e = s.image),
                  {
                      id: `own:${e.attachment.id}`,
                      label: eg.intl.string(ep.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [s.image]),
        j = o.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, lP.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rC.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rU.B0)(t, n[l].image.attachment_id),
                                        ...(null != i
                                            ? ((r = Math.max(1, 480 / Math.max(i.width, i.height))),
                                              { width: Math.round(i.width * r), height: Math.round(i.height * r) })
                                            : {}),
                                    };
                                }),
                                startingIndex: l,
                                shouldHideMediaOptions: !0,
                                location: "ConjureClarificationImageOptions",
                            });
                        },
                        () => {},
                    );
            },
            [f, b, t],
        ),
        y = o.useCallback(
            (e, t) => {
                let n = (f.findIndex((t) => t.id === e.id) + t + f.length) % f.length,
                    l = f[n];
                (x(l.id), h.current?.querySelectorAll("[data-conjure-image-option-pick]")[n]?.focus(), c || r || a(l));
            },
            [r, c, a, f],
        );
    return (0, u.jsxs)("div", {
        className: aY.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(aY.fF, "gallery" === m ? aY.nV : aY.nM, { [aY.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  aQ,
                                  {
                                      projectId: t,
                                      option: e,
                                      multi: c,
                                      selected: l.includes(e.id),
                                      disabled: r,
                                      reachable: i,
                                      tabbable: c || e.id === v,
                                      onPick: (e) => {
                                          (x(e.id), a(e));
                                      },
                                      onView: j,
                                      onArrow: y,
                                      onMeasured: (t) => p.current.set(e.id, t),
                                  },
                                  e.id,
                              ),
                          ),
                          null != b
                              ? (0, u.jsx)(
                                    aQ,
                                    {
                                        projectId: t,
                                        option: b,
                                        multi: c,
                                        selected: s.selected,
                                        disabled: r,
                                        reachable: i,
                                        tabbable: !0,
                                        onPick: s.onPick,
                                        onView: j,
                                        onArrow: () => void 0,
                                        onMeasured: (e) => p.current.set(b.id, e),
                                        onRemove: s.onRemove,
                                    },
                                    b.id,
                                )
                              : null,
                      ],
                  }),
            (0, u.jsx)(a0, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eg.intl.string(/\bicons?\b/i.test(n.question) ? ep.default.qU4WN6 : ep.default.cbMDDB),
            }),
        ],
    });
}
function a0(e) {
    let { projectId: t, own: n, disabled: l, reachable: r, uploadText: i } = e,
        a = o.useRef(null),
        [s, c] = o.useState(!1),
        [d, f] = o.useState(""),
        m = r ? 0 : -1,
        h = n.busy;
    function p() {
        "" !== d.trim() &&
            null == h &&
            n.onLink(d.trim()).then(
                (e) => {
                    e && (c(!1), f(""));
                },
                () => void 0,
            );
    }
    return (0, u.jsxs)("div", {
        className: aY.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: aY.QJ,
                children: [
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: nI.ImagePlusIcon,
                        text: i,
                        loading: "upload" === h,
                        disabled: l || "link" === h,
                        onClick: () => a.current?.click(),
                        tabIndex: m,
                        "data-conjure-own-image-upload": !0,
                    }),
                    s
                        ? null
                        : (0, u.jsx)(A.$, {
                              variant: "secondary",
                              size: "sm",
                              icon: aH.LinkIcon,
                              text: eg.intl.string(ep.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, u.jsx)("input", {
                        ref: a,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: aY.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, iM.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: aY.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: aY.Hs,
                              children: (0, u.jsx)(aV.k, {
                                  label: eg.intl.string(ep.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eg.intl.string(ep.default.AVhvn8),
                                  value: d,
                                  onChange: (e) => f(e),
                                  onKeyDown: (e) => {
                                      "Enter" === e.key
                                          ? (e.preventDefault(), p())
                                          : "Escape" === e.key && (e.stopPropagation(), c(!1));
                                  },
                                  autoFocus: !0,
                                  type: "url",
                                  error: null == h && n.error?.source === "link" ? n.error.text : null,
                                  disabled: l,
                                  "data-conjure-own-image-link-input": !0,
                              }),
                          }),
                          (0, u.jsxs)("div", {
                              className: aY.gd,
                              children: [
                                  (0, u.jsx)(A.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eg.intl.string(ep.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, u.jsx)(iV.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eg.intl.string(ep.default.eXZL4X),
                                      onClick: () => c(!1),
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
            n.error?.source === "upload"
                ? (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      "data-conjure-own-image-error": !0,
                      children: n.error.text,
                  })
                : null,
        ],
    });
}
function a1(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(nZ.D, {
        className: d()(aL.uK, { [aL.ue]: l, [aL.h4]: !0 === a }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eg.intl.formatToPlainString(c ? ep.default["2p6UFz"] : ep.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? s : void 0,
        "aria-disabled": l,
        role: null != a ? "checkbox" : void 0,
        "aria-checked": a,
        tabIndex: i ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": c ? "true" : void 0,
        children: [
            null != a
                ? (0, u.jsx)("span", { className: aL.dy, children: (0, u.jsx)(al.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: aL.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: aL.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: aL.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: aL.ed,
                            children: t.label,
                        }),
                    }),
                    f
                        ? (0, u.jsx)(k.E, {
                              tag: "span",
                              id: s,
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: t.detail,
                          })
                        : null,
                ],
            }),
            c
                ? (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-muted",
                      className: aL.rM,
                      children: eg.intl.string(ep.default.zku6r1),
                  })
                : null,
        ],
    });
}
function a2(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return ag(n)
        ? (0, u.jsx)(aJ, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      a1,
                      {
                          option: e,
                          position: t + 1,
                          disabled: r,
                          selected: o ? l.includes(e.id) : void 0,
                          onPick: a,
                          reachable: i,
                      },
                      e.id,
                  ),
              ),
          });
}
let a5 = [],
    a4 = [];
function a3(e) {
    let {
            projectId: t,
            question: n,
            draft: l,
            selected: r,
            direction: i,
            disabled: a,
            ownImage: s,
            ownSelected: o,
        } = e,
        c = "" === l.trim() ? null : l,
        f = !0 === n.multi_select ? eg.intl.string(ep.default.tE8qbz) : av(n);
    return (0, u.jsxs)("div", {
        className: d()(aL.Ge, aL.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: aL.aK,
                      children: f,
                  }),
            (0, u.jsx)(a2, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: ay(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && ag(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: aL.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: aL.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(ar.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(aL.Pu, aL.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: aL.$0,
                      children: (0, u.jsx)(iV.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eg.intl.string(ep.default.zxSq2q),
                          disabled: a,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function a6(e) {
    var t;
    let { projectId: n, clarification: l, onSubmit: r, onDismiss: i } = e,
        [a, s] = o.useState({}),
        [c, f] = o.useState({}),
        [h, p] = o.useState({}),
        [g, x] = o.useState(() =>
            Object.fromEntries(
                l.questions.flatMap((e) => (null != e.default_entities ? [[e.id, e.default_entities]] : [])),
            ),
        ),
        [v, b] = o.useState({}),
        { builds: j, linkFor: y } = (function (e, t, n) {
            let l = o.useMemo(
                    () =>
                        Object.fromEntries(
                            t.questions.flatMap((t) => {
                                let l = i2(e, t, n[t.id] ?? []);
                                return null == l ? [] : [[t.id, l]];
                            }),
                        ),
                    [t, n, e],
                ),
                [r, i] = o.useState({}),
                a = o.useRef(new Set());
            o.useEffect(() => {
                for (let e of Object.values(l))
                    a.current.has(e.key) ||
                        (a.current.add(e.key),
                        (async function (e, t, n) {
                            try {
                                let l = await (0, i1.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let s = (0, m.cf)(
                [eJ.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, eJ.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: ab,
                linkFor: o.useCallback(
                    (i) => {
                        let a = l[i],
                            u = null == a ? null : r[a.key],
                            o = n[i]?.[0]?.name,
                            c = s[e]?.name;
                        if (null == a || null == u || null == o || null == c) return null;
                        let d = a.caller === e,
                            f = s[a.caller],
                            m = {
                                caller: d ? c : o,
                                target: d ? o : c,
                                targetLive: u.live,
                                targetHasPreview: u.hasPreview,
                                callerHasPreview: null == f || (0, e$._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, aa.xP)(h?.link_purpose ?? u.purpose),
                        };
                    },
                    [t, n, l, e, s, r],
                ),
            };
        })(n, l, g),
        [w, I] = o.useState(!1),
        [S, C] = o.useState(0),
        [N, E] = o.useState(null),
        [_, M] = o.useState(null),
        [P, R] = o.useState(null),
        [T, L] = o.useState(!1),
        D = o.useRef(null),
        [F, O] = o.useState(null),
        q = o.useRef(null),
        G = o.useRef(0),
        U = null == r,
        $ = l.questions.length,
        B = Math.min(S, $ - 1),
        z = l.questions[B],
        [W, K] = o.useState({ id: z.id, expanded: !1 }),
        H = W.id === z.id && W.expanded,
        [V, X] = o.useState(null),
        Y = c[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = ag(z),
        J = Z ? eg.intl.string(ep.default.tE8qbz) : av(z),
        ee = Z
            ? (h[z.id] ?? a5)
            : ((t = a[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : ax),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eg.intl.string(ep.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : aj(t[e.id])),
                    [t, l, s],
                ),
                m = o.useCallback(
                    (e) => {
                        let t = l[e.id];
                        return null != t && !0 === s[e.id] ? { attachment: t.attachment, text: c } : void 0;
                    },
                    [c, l, s],
                ),
                h = o.useCallback(
                    (s, o) => {
                        let d = s.id,
                            m = !0 === s.multi_select,
                            h = l[d] ?? null;
                        if (o) return ay(h, f(s));
                        function p(e) {
                            return a((t) => ({ ...t, [d]: e }));
                        }
                        function g(e) {
                            return { kind: "image", attachment: e.attachment, text: c };
                        }
                        let x = t[d];
                        function v(t) {
                            (r((n) => {
                                let l = n[d];
                                return (
                                    null != l && (0, lP.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
                                );
                            }),
                                p({ busy: null, error: null }),
                                m ? u((e) => ({ ...e, [d]: !0 })) : n((e) => (e[d] === x ? { ...e, [d]: g(t) } : e)));
                        }
                        return {
                            image: h,
                            selected: f(s),
                            busy: i[d]?.busy ?? null,
                            error: i[d]?.error ?? null,
                            onPick: () => {
                                null != h &&
                                    (m ? u((e) => ({ ...e, [d]: !0 !== e[d] })) : n((e) => ({ ...e, [d]: g(h) })));
                            },
                            onRemove: () => {
                                null != h &&
                                    ((0, lP.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !aj(e[d])) return e;
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }));
                            },
                            onUpload: (e) => {
                                (p({ busy: "upload", error: null }),
                                    e.then(
                                        (e) => {
                                            "errorText" in e
                                                ? p({ busy: null, error: { source: "upload", text: e.errorText } })
                                                : v({ attachment: e });
                                        },
                                        () =>
                                            p({
                                                busy: null,
                                                error: { source: "upload", text: eg.intl.string(ep.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                p({ busy: "link", error: null }),
                                (0, lP.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        p({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eg.intl.string(ep.default.l79PMc),
                                            },
                                        }),
                                        !1
                                    ),
                                )
                            ),
                        };
                    },
                    [c, t, l, e, f, n, i],
                );
            return { imageFor: d, selectedFor: f, multiPartFor: m, controlsFor: h };
        })(n, a, s),
        en = et.imageFor(z.id),
        el = et.selectedFor(z),
        { text: er, phase: ei } = rk(z.question),
        ea = er === z.question,
        es = ea && V?.id === z.id && V.truncated;
    o.useLayoutEffect(() => {
        if (null == F || H || !ea) return;
        function e() {
            if (null == F) return;
            let e = F.scrollHeight > F.clientHeight + 1;
            X((t) => (t?.id === z.id && t.truncated === e ? t : { id: z.id, truncated: e }));
        }
        e();
        let t = new ResizeObserver(e);
        return (t.observe(F), () => t.disconnect());
    }, [ea, F, z.id, H]);
    let eu = eg.intl.string(H ? eg.t.iTcuma : eg.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = i6(t, n);
                        if ("" !== i) {
                            var a;
                            let s;
                            ((a = () => {
                                let e;
                                return r(
                                    i,
                                    (e = t.questions.flatMap((e) => {
                                        let t = n[e.id];
                                        if (null == t || "" === t.text.trim()) return [];
                                        let l =
                                                "option" === t.kind
                                                    ? [t.optionId]
                                                    : "multi" === t.kind
                                                      ? t.optionIds
                                                      : [],
                                            r =
                                                "custom" === t.kind
                                                    ? t.text.trim()
                                                    : "multi" === t.kind || "entities" === t.kind
                                                      ? t.custom
                                                      : void 0,
                                            i = "entities" === t.kind ? t.entities : [],
                                            a = "entities" === t.kind && i.length > 0 ? t.guildId : void 0,
                                            s = "image" === t.kind || "multi" === t.kind ? t.attachment : void 0;
                                        return [
                                            {
                                                question_id: e.id,
                                                option_ids: l,
                                                ...(null != r && "" !== r ? { custom: r } : {}),
                                                ...(null != s ? { attachment_id: s.id } : {}),
                                                ...(i.length > 0 ? { entities: i } : {}),
                                                ...(null != a ? { guild_id: a } : {}),
                                            },
                                        ];
                                    })).length > 0
                                        ? { clarification_id: t.id, answers: e }
                                        : null,
                                    t.questions.flatMap((e) => {
                                        let t = n[e.id];
                                        return null == t || "" === t.text.trim()
                                            ? []
                                            : "image" === t.kind || ("multi" === t.kind && null != t.attachment)
                                              ? [t.attachment]
                                              : [];
                                    }),
                                );
                            }),
                                0 ===
                                (s = t.questions.flatMap((t) => {
                                    let r = n[t.id];
                                    return r?.kind !== "entities"
                                        ? []
                                        : r.entities.flatMap((n) => {
                                              let r = i2(e, t, [n]);
                                              return null == r
                                                  ? []
                                                  : [
                                                        {
                                                            ...r,
                                                            build: l[t.id],
                                                            purpose: t.link_purpose,
                                                            flow: t.link_flow,
                                                        },
                                                    ];
                                          });
                                })).length
                                    ? a()
                                    : Promise.allSettled(
                                          s.map((e) => {
                                              let { target: t, caller: n, ...l } = e;
                                              return (0, i1.Ol)(t, n, l);
                                          }),
                                      ).then(a));
                        }
                    })(n, l, e, j, r);
            },
            [l, j, r, n],
        ),
        ec = o.useCallback(
            (e, t) => {
                G.current += 1;
                let n = G.current;
                (E({ direction: t, moves: n }),
                    M({ question: z, draft: Y, selected: ee, ownImage: en, ownSelected: el, direction: t, moves: n }),
                    L(!0),
                    C(e));
            },
            [Y, en, el, z, ee],
        ),
        ed = o.useCallback(() => {
            let e = D.current,
                t = q.current;
            null != e && null != t && R({ heading: e.offsetHeight, rows: t.offsetHeight });
        }, []);
    o.useLayoutEffect(() => {
        let e = D.current,
            t = q.current;
        if (null == e || null == t) return;
        ed();
        let n = new ResizeObserver(ed);
        return (n.observe(e), n.observe(t), () => n.disconnect());
    }, [ed]);
    let ef = N?.moves;
    o.useEffect(() => {
        if (null == ef) return;
        let e = setTimeout(() => M(null), 400),
            t = setTimeout(() => L(!1), 500);
        return () => {
            (clearTimeout(e), clearTimeout(t));
        };
    }, [ef]);
    let em = o.useCallback(
            (e) => {
                let t = i3(l, e, B);
                null == t ? eo(e) : ec(t, t < B ? "back" : "forward");
            },
            [l, B, eo, ec],
        ),
        eh = o.useCallback(
            (e) => {
                if (U) return;
                let t = { ...a, [z.id]: e };
                (s(t), em(t));
            },
            [em, a, U, z.id],
        ),
        ex = o.useCallback(() => {
            U || 0 === B || ec(B - 1, "back");
        }, [U, B, ec]),
        ev = B > 0 && !U,
        eb = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? U || s((e) => ({ ...e, [z.id]: t })) : eh(t);
            },
            [U, Q, z.id, eh],
        ),
        ej = o.useCallback(() => {
            (f((e) => ({ ...e, [z.id]: "" })), eh({ kind: "custom", text: eg.intl.string(ep.default.zxSq2q) }));
        }, [z.id, eh]),
        { multiPartFor: ey } = et,
        ew = o.useMemo(() => (Z ? i7(z, ee, Y, ey(z)) : null), [Y, Z, ey, z, ee]),
        ek = g[z.id] ?? a4,
        eA = y(z.id),
        eI = o.useMemo(() => {
            var e, t;
            let n;
            return null != z.input
                ? ((e = z.input),
                  (t = v[z.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: ek,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...ek.map((t) => {
                              let n = "channel" === e && "category" === t.channel_type ? "" : ae[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, ek, z.id, z.input]),
        eS = o.useCallback(
            (e, t) => {
                (x((t) => ({ ...t, [z.id]: e })), b((e) => ({ ...e, [z.id]: t })));
            },
            [z.id],
        ),
        eC = o.useCallback(() => I(!0), []),
        eN = o.useCallback(() => I(!1), []),
        eE = et.controlsFor(z, U),
        e_ = o.useMemo(() => {
            var e;
            let t;
            return (
                (e = a[z.id]),
                null ==
                (t = (function (e, t) {
                    if (!0 !== e.upload || !0 === e.multi_select || null == t) return null;
                    if ("option" === t.kind || "image" === t.kind) return t;
                    if ("multi" !== t.kind) return null;
                    if (null != t.attachment)
                        return { kind: "image", attachment: t.attachment, text: eg.intl.string(ep.default.wTsP5l) };
                    let n = e.options.find((e) => {
                        let { id: n } = e;
                        return t.optionIds.includes(n);
                    });
                    return null != n ? { kind: "option", optionId: n.id, text: n.label } : null;
                })(z, e))
                    ? null
                    : "" === Y.trim()
                      ? e?.kind === "multi"
                          ? t
                          : null
                      : "option" === t.kind
                        ? i7(z, [t.optionId], Y)
                        : i7(z, [], Y, t)
            );
        }, [a, Y, z]),
        eM = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, ew ?? e_, Y),
            [Y, ew, e_, eI],
        ),
        eP = o.useCallback(() => {
            null != eM && eh(eM);
        }, [eM, eh]),
        [eR, eT] = o.useState(!1),
        [eL, eD] = o.useState(!1);
    o.useEffect(() => {
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => eT(!0));
            });
        return () => {
            (cancelAnimationFrame(t), cancelAnimationFrame(e));
        };
    }, []);
    let eF = o.useCallback(() => {
            null != i && (eD(!0), setTimeout(i, 150));
        }, [i]),
        eO = eM ?? (null == eI && null == ew ? (a[z.id] ?? null) : null),
        eq = o.useMemo(
            () =>
                null == eO
                    ? (function (e, t, n) {
                          let l = e.questions[n];
                          if (l?.optional !== !0) return null;
                          let r = Object.fromEntries(
                              Object.entries(t).filter((e) => {
                                  let [t] = e;
                                  return t !== l.id;
                              }),
                          );
                          return null == i3(e, r, n) && "" === i6(e, r) ? null : r;
                      })(l, a, B)
                    : null,
            [a, l, B, eO],
        ),
        eG = null != eq,
        eU = (null != eO || eG) && !U,
        eB = B === $ - 1,
        ez = o.useCallback(() => {
            U || (null != eO ? eh(eO) : null != eq && (s(eq), em(eq)));
        }, [em, U, eO, eh, eq]),
        eW = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, lN.vq)(e.target, HTMLTextAreaElement) ||
                    (0, lN.vq)(e.target, HTMLInputElement) ||
                    ((!(0, lN.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && ev
                            ? (e.preventDefault(), ex())
                            : "ArrowRight" === e.key && eU && (e.preventDefault(), ez())));
            },
            [ev, eU, ex, ez],
        ),
        eK =
            Q && !0 !== z.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: aL.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: aL.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(ar.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(lT.y, {
                              value: Y,
                              onChange: (e) => {
                                  let { value: t } = e.currentTarget;
                                  f((e) => ({ ...e, [z.id]: t }));
                              },
                              onKeyDown: (e) => {
                                  "Enter" !== e.key ||
                                      e.shiftKey ||
                                      e.nativeEvent.isComposing ||
                                      (e.preventDefault(), eP());
                              },
                              placeholder: eg.intl.string(i5(z) ? ep.default.yLN1x6 : ep.default["tOC+tn"]),
                              "aria-label": eg.intl.formatToPlainString(ep.default["4JeYPB"], { question: z.question }),
                              disabled: U,
                              rows: 1,
                              className: aL.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(aL.$O, { [aL.fI]: eR && !eL, [aL.Oh]: eL }),
        role: "dialog",
        "aria-label": z.question,
        "data-conjure-clarification": l.id,
        "data-state": U ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": w && !T ? "true" : void 0,
        "data-step": B,
        tabIndex: -1,
        onKeyDown: eW,
        children: [
            (0, u.jsxs)("div", {
                className: aL.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: aL.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(iY.TK, aL.R_, { [aL.TB]: "exit" === ei, [aL.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: iY.Q7,
                                      children: (0, u.jsx)(nf.m, {
                                          text: eu,
                                          children: (0, u.jsx)(nm.K, {
                                              icon: H ? ai.ChevronSmallUpIcon : rw.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => K({ id: z.id, expanded: !H }),
                                              "aria-label": eu,
                                              "aria-controls": `${z.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, u.jsx)(nZ.D, {
                                      className: d()(iY.gb, iY.Q7),
                                      onClick: eF,
                                      "aria-label": eg.intl.string(ep.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(rp.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: aL.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, u.jsxs)("div", {
                            className: aL.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: q,
                                    className: aL.Ge,
                                    role: "group",
                                    "aria-labelledby": `${z.id}-label`,
                                    "data-direction": N?.direction,
                                    "data-parity": null == N ? void 0 : N.moves % 2,
                                    children: [
                                        null == J
                                            ? null
                                            : (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: aL.aK,
                                                  children: J,
                                              }),
                                        (0, u.jsx)(a2, {
                                            projectId: n,
                                            question: z,
                                            selected: ee,
                                            disabled: U,
                                            onPick: (e) =>
                                                Z
                                                    ? p((t) => {
                                                          var n, l;
                                                          let r;
                                                          return {
                                                              ...t,
                                                              [z.id]:
                                                                  ((n = t[z.id] ?? a5),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  z.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : eb(e),
                                            own: eE,
                                        }),
                                        null != z.input
                                            ? (0, u.jsx)(aB, {
                                                  projectId: n,
                                                  question: z,
                                                  value: ek,
                                                  disabled: U,
                                                  onChange: eS,
                                                  onFocus: eC,
                                                  onBlur: eN,
                                                  fallback: i4(z) ? null : eK,
                                              })
                                            : null,
                                        null != eA ? (0, u.jsx)(ah, { link: eA, disabled: U }) : null,
                                        null != z.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: aL.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        i4(z) ? eK : null,
                                        !0 === z.upload
                                            ? (0, u.jsx)("div", {
                                                  className: aL.$0,
                                                  children: (0, u.jsx)(iV.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eg.intl.string(ep.default.zxSq2q),
                                                      disabled: U,
                                                      onClick: ej,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == _
                                    ? null
                                    : (0, u.jsx)(
                                          a3,
                                          {
                                              projectId: n,
                                              question: _.question,
                                              draft: _.draft,
                                              selected: _.selected,
                                              ownImage: _.ownImage,
                                              ownSelected: _.ownSelected,
                                              direction: _.direction,
                                              disabled: U,
                                          },
                                          _.moves,
                                      ),
                            ],
                        }),
                    }),
                ],
            }),
            $ > 1 || Z || Q || null != z.input || !0 === z.optional || i5(z)
                ? (0, u.jsxs)("div", {
                      className: iY.qr,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  $ > 1
                                      ? eg.intl.formatToPlainString(ep.default.yzYUjq, { index: B + 1, total: $ })
                                      : null,
                          }),
                          (0, u.jsxs)("div", {
                              className: iY.zt,
                              children: [
                                  ev
                                      ? (0, u.jsx)(iV.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eg.intl.string(ep.default.Pk5lfA),
                                            onClick: ex,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, u.jsx)(A.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eB
                                          ? eg.intl.string(eg.t.geKm7t)
                                          : eg.intl.string(eG ? ep.default.ZcrbKz : ep.default.w1nRmT),
                                      disabled: !eU,
                                      onClick: ez,
                                      "data-conjure-clarification-next": !0,
                                      "data-submits": eB ? "true" : void 0,
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function a7(e) {
    let [t, n] = o.useState(!1),
        [l, r] = o.useState(e);
    return (
        l !== e && (r(e), "connecting" !== e && n(!1)),
        o.useEffect(() => {
            if ("connecting" !== e) return;
            let t = setTimeout(() => n(!0), 1500);
            return () => clearTimeout(t);
        }, [e]),
        "connecting" === e && t
    );
}
var a8 = n(782068),
    a9 = n(821759),
    se = n(60498),
    st = n(346396);
function sn(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = t.action;
    return "warning" === t.tone || "critical" === t.tone
        ? (0, u.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: st.lm,
              children: (0, u.jsx)(rh.w, {
                  type: t.tone,
                  role: "critical" === t.tone ? "alert" : "status",
                  message: t.title,
                  action: null != r && n ? { text: r.label, onClick: () => l(r.prompt) } : void 0,
              }),
          })
        : (0, u.jsxs)("section", {
              "data-conjure-copy-bar": t.tone,
              role: "status",
              "aria-label": t.title,
              className: st.M0,
              children: [
                  (0, u.jsx)("span", {
                      className: st.Kk,
                      children: (0, u.jsx)(p.RefreshIcon, {
                          size: "md",
                          color: ty.A.colors.ICON_SUBTLE,
                          "aria-hidden": !0,
                      }),
                  }),
                  (0, u.jsxs)("div", {
                      className: st.Pf,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/semibold",
                              color: "text-default",
                              children: t.title,
                          }),
                          null == t.subtitle
                              ? null
                              : (0, u.jsx)(k.E, {
                                    tag: "span",
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    children: t.subtitle,
                                }),
                      ],
                  }),
                  null != t.onCheckNow
                      ? (0, u.jsx)(A.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eg.intl.string(ep.default.LcB5xx),
                            loading: t.checking,
                            disabled: !n || t.checking,
                            onClick: t.onCheckNow,
                        })
                      : null,
              ],
          });
}
let sl = !1;
var sr = n(557744),
    si = n(223347),
    sa = n(611599);
n(205816);
var ss = n(155718),
    su = n(886094);
function so(e) {
    let t = e.split("_").join(" ").toLowerCase();
    return 0 === t.length ? t : t[0].toUpperCase() + t.slice(1);
}
let sc = { READ_MESSAGES: "VIEW_CHANNEL", VIEW_GUILD_INSIGHTS: "VIEW_GUILD_ANALYTICS" };
function sd(e) {
    let t = Object.hasOwn(sc, e) ? sc[e] : e;
    return Object.hasOwn(e5.xBc, t) ? e5.xBc[t] : null;
}
function sf(e) {
    return e.type === ss.kc.PRIMARY_ENTRY_POINT
        ? "\u21EA /"
        : e.type === ss.kc.USER || e.type === ss.kc.MESSAGE
          ? ""
          : "/";
}
let sm = new sa.Vy("allowConjurePlanPermissions"),
    sh = new Map();
async function sp(e, t) {
    if (sh.has(e)) return !1;
    let n = (async () => {
        if (0 === (t.bot_permissions ?? []).length) return;
        let n = eJ.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, e0.Qq)(eJ.Ay.getIntegrationStatus(e)))
            try {
                await (0, tc.U1)(e);
            } catch (e) {
                sm.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eJ.Ay.getProject(e),
                r = l?.guild_id == null ? null : eZ.A.getGuild(l.guild_id),
                i = eJ.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, e0.Qq)(i)) return null;
            let a = aC.WQ(aC.iu(i?.approved_bot_permissions ?? "0"), aC.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = sd(t);
                    return null == n || aC.aI(n, e5.xBc.ADMINISTRATOR) || aC.X8(a, n) ? e : aC.WQ(e, n);
                }, aC.BY);
            return aC.aI(s, aC.BY) ? null : (0, aP.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tc.rj)(e, l);
            } catch (e) {
                sm.warn("Could not allow the plan permissions", e);
            }
    })();
    sh.set(e, n);
    try {
        return (await n, !0);
    } finally {
        sh.get(e) === n && sh.delete(e);
    }
}
var sg = n(890698),
    sx = n(27232),
    sv = n(505930);
let sb = [1, 2, 3, 4, 5];
n(786986);
var sj = n(693654);
function sy(e) {
    let { dimension: t, value: n, disabled: l, onChange: r } = e,
        i = o.useId(),
        a = o.useId();
    return (0, u.jsxs)("div", {
        className: sj.zm,
        children: [
            (0, u.jsx)(k.E, { id: i, variant: "body-sm/medium", color: "text-default", children: (0, sg.wy)(t) }),
            (0, u.jsx)("div", {
                role: "radiogroup",
                "aria-labelledby": i,
                "aria-required": !0,
                className: sj.uf,
                children: sb.map((e) => {
                    let i = null != n && e <= n,
                        s = i ? sx.StarIcon : sv.StarOutlineIcon;
                    return (0, u.jsxs)(
                        "label",
                        {
                            className: sj.uK,
                            children: [
                                (0, u.jsx)("input", {
                                    type: "radio",
                                    name: a,
                                    value: e,
                                    checked: n === e,
                                    disabled: l,
                                    onChange: () => r(e),
                                    className: sj.hF,
                                    "aria-label": (0, sg.MF)(t, e),
                                }),
                                (0, u.jsx)("span", {
                                    className: d()(sj.d4, { [sj.cO]: i }),
                                    children: (0, u.jsx)(s, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                                }),
                            ],
                        },
                        e,
                    );
                }),
            }),
        ],
    });
}
function sw(e) {
    let { pending: t } = e,
        n = (0, sg.PM)(t),
        l = o.useId();
    return (0, u.jsxs)("section", {
        className: sj.Nr,
        "aria-labelledby": l,
        children: [
            (0, u.jsx)("div", {
                className: sj.X8,
                children: (0, u.jsx)(nf.m, {
                    text: eg.intl.string(eg.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(nm.K, {
                        "aria-label": eg.intl.string(eg.t.WAI6xu),
                        icon: rp.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        disabled: n.submitting,
                        onClick: n.dismiss,
                    }),
                }),
            }),
            (0, u.jsxs)(iK.B, {
                gap: 12,
                children: [
                    (0, u.jsxs)(iK.B, {
                        gap: 4,
                        className: sj.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: l,
                                variant: "heading-md/semibold",
                                children: eg.intl.string(ep.default.GVLtfq),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default["Zj4E+A"]),
                            }),
                        ],
                    }),
                    (0, u.jsxs)(iK.B, {
                        gap: 4,
                        children: [
                            n.dimensions.map((e) =>
                                (0, u.jsx)(
                                    sy,
                                    {
                                        dimension: e,
                                        value: n.scores[e],
                                        disabled: n.submitting,
                                        onChange: (t) => n.setScore(e, t),
                                    },
                                    e,
                                ),
                            ),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, u.jsx)(iW.f, {
                        label: eg.intl.string(ep.default.d28g0o),
                        placeholder: eg.intl.string(ep.default.EBB7lL),
                        value: n.feedback,
                        onChange: n.setFeedback,
                        rows: 3,
                        maxLength: 2e3,
                        disabled: n.submitting,
                    }),
                    null != n.error
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: n.error,
                          })
                        : null,
                    (0, u.jsx)(iK.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, u.jsx)(A.$, {
                            variant: "primary",
                            size: "sm",
                            text: eg.intl.string(ep.default.CYQood),
                            disabled: !n.canSubmit,
                            loading: n.submitting,
                            onClick: n.submit,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var sk = n(525530),
    sA = n(688954);
function sI(e, t) {
    let n = null != t ? new Set(t.filter((e) => e.set).map((e) => e.name)) : null,
        l = new Map(),
        r = new Set(),
        i = !1,
        a = !1;
    for (let t = e.length - 1; t >= 0; t--) {
        let s = e[t];
        if (null == s) continue;
        if ("user" === s.role) {
            a =
                a ||
                (function (e) {
                    let t = e.content.trim();
                    return t === eg.intl.string(ep.default.UGqnoV) || t === eg.intl.string(ep.default.sMQt5O);
                })(s);
            continue;
        }
        let u = s.secretRequest?.fields ?? [];
        if (0 === u.length || !(0, tN.BL)(s)) continue;
        let o = a;
        for (let e of (s.setupRequestCanceled
            ? l.set(s.render_id, "canceled")
            : o && null == n
              ? l.set(s.render_id, "pending")
              : o && null != n && u.every((e) => n.has(e.name))
                ? l.set(s.render_id, "received")
                : i
                  ? l.set(s.render_id, u.some((e) => r.has(e.name)) ? "superseded" : "inactive")
                  : l.set(s.render_id, "open"),
        u))
            r.add(e.name);
        ((i = !0), (a = !1));
    }
    return l;
}
function sS(e, t) {
    return { cardId: e, status: "pending" === t ? null : t };
}
var sC = n(442331);
function sN(e) {
    let t = e?.type === "remixed" ? e.settings_keys : void 0;
    return null == t || 0 === t.length ? null : { keys: t, note: eg.intl.string(ep.default.F2yVHg) };
}
var sE = n(512976),
    s_ = n(661095);
let sM = new Set(),
    sP = new Set();
function sR(e) {
    return (
        sP.add(e),
        () => {
            sP.delete(e);
        }
    );
}
function sT(e) {
    if (!sM.has(e)) for (let t of ((sM = new Set([...sM, e])), sP)) t();
}
function sL() {
    return o.useSyncExternalStore(sR, () => sM);
}
function sD(e) {
    if ("assistant" !== e.role) return null;
    let t = sN(e.projectEvent);
    return null != t ? t : (0, tN.BL)(e) ? (e.settingsRequest ?? null) : null;
}
function sF(e) {
    let t = new Set(),
        n = new Set(),
        l = !1,
        r = !1;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            s = null != a ? sD(a) : null;
        if (null == a || null == s) continue;
        let u = s.keys ?? [];
        for (let e of ((r || (0 === u.length ? l : u.some((e) => n.has(e)))) && t.add(a.id), u)) n.add(e);
        ((l = !0), (r = r || 0 === u.length));
    }
    return t;
}
function sO(e, t, n) {
    return (
        n.has(e) ||
        (function (e) {
            let t = new Set(),
                n = eg.intl.string(ep.default["08bsJL"]),
                l = !1;
            for (let r = e.length - 1; r >= 0; r--) {
                let i = e[r];
                null != i &&
                    ("user" === i.role ? (l = l || i.content.trim() === n) : l && null != sD(i) && t.add(i.id));
            }
            return t;
        })(t).has(e)
    );
}
let sq = [];
function sG(e, t, n) {
    let l = sL(),
        r = (0, m.bG)([tC.A], () => null != n && sO(n, tC.A.getMessages(e), l), [e, n, l]),
        i = (0, m.bG)(
            [tC.A],
            () => null != n && tC.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, m.bG)([tC.A], () => null != n && sF(tC.A.getMessages(e)).has(n), [e, n]),
        summary: (0, m.yK)(
            [sC.A, t7.A],
            () => {
                var n;
                let l = sC.A.getSettings(e);
                return null == t || null == l
                    ? sq
                    : ((n = (e) => t7.A.getChannel(e)?.name ?? null),
                      (0, sE.f8)(t, l).flatMap((e) => {
                          let t = (0, sE.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eg.intl.formatToPlainString(ep.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eg.intl.string(ep.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eg.intl.string(
                                                                      !0 === t
                                                                          ? ep.default.nXtpn3
                                                                          : ep.default["0vfaMW"],
                                                                  );
                                                              case "select":
                                                                  return l
                                                                      .map(
                                                                          (t) =>
                                                                              e.options?.find((e) => e.value === t)
                                                                                  ?.label ?? t,
                                                                      )
                                                                      .join(", ");
                                                              case "channel":
                                                                  return l
                                                                      .map((t) => {
                                                                          let l = n(t);
                                                                          return null == l
                                                                              ? eg.intl.string(ep.default.Fw9G9A)
                                                                              : "category" === e.channel_filter
                                                                                ? l
                                                                                : `#${l}`;
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eg.intl.string(ep.default.nEv677)
                                                                      : eg.intl.string(ep.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eg.intl.string(ep.default.Fw9G9A);
                                                              default:
                                                                  return l.join(", ");
                                                          }
                                                      })(t.def, (0, s_.MQ)(l, t.def), n),
                                        }),
                                    },
                                ]
                              : [];
                      })).map((e) => e.text);
            },
            [e, t],
        ),
    };
}
var sU = n(290798);
function s$(e, t) {
    if ("keys" === e.kind) {
        let { request: n, status: l } = e,
            r = new Set((t?.secrets ?? []).filter((e) => e.set).map((e) => e.name)),
            i = n.fields.filter((e) => !r.has(e.name)).length;
        return {
            status: "received" === l ? "saved" : l,
            presentation: "button",
            needed: "open" === l ? i : 0,
            form: { kind: "keys", request: n },
        };
    }
    let { request: n, askId: l, saved: r, superseded: i } = e,
        a = (function (e, t, n) {
            if (!n || null == t) return !1;
            let l = (0, sE.f8)(e, t);
            return l.length > 0 && 0 === (0, sE.C3)({ keys: l }, t, !0);
        })(n, t, r),
        s = e.canceled ? "canceled" : a ? "saved" : i ? "superseded" : "open";
    return {
        status: s,
        presentation: (0, sE.xn)(n, t),
        needed: "open" === s ? (0, sE.C3)(n, t, r) : 0,
        form: { kind: "settings", request: n, askId: l },
    };
}
let sB = new Set();
function sz(e, t) {
    if ("keys" === t.kind) {
        var l;
        return void ((l = t.request),
        (0, lE.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, lj.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => sT(i) : void 0,
    });
}
var sW = n(694264);
function sK(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => sz(t, n.form), [n, t]),
        i = eg.intl.string(ep.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: sW.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: sW.P,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: i }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eg.intl.formatToPlainString(ep.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, u.jsx)(A.$, { variant: "primary", size: "sm", text: eg.intl.string(ep.default.OCzOAI), onClick: r }),
            (0, u.jsx)(nf.m, {
                text: eg.intl.string(ep.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(nm.K, {
                    "aria-label": eg.intl.string(ep.default["920tul"]),
                    icon: rp.XSmallIcon,
                    variant: "icon-only",
                    size: "sm",
                    onClick: l,
                }),
            }),
        ],
    });
}
var sH = n(975571),
    sV = n(427123);
let sX = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
var sY = n(874421),
    sZ = n(932111),
    sQ = n(940874);
function sJ(e, t, n) {
    if ("user" === t.role && "queued" === t.disposition && null != t.user_id && t.user_id === n)
        return (n) => (0, sQ.tp)(e, t.id, n);
}
var s0 = n(404373),
    s1 = n(89222);
function s2(e) {
    return "" !== s1.A.getDraft(e).trim();
}
var s5 = n(29080);
function s4(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, rx.B4)(r),
        c = o.filter((e) => "message" === e.type).at(-1),
        d =
            !a &&
            null != c &&
            ((t = c.content),
            (n = t.trim()),
            (l = i.trim()),
            "" !== n && "" !== l && (n === l || (t.length >= 16e3 && l.startsWith(n))))
                ? c
                : null,
        f = o.filter((e) => e !== d),
        m = f.filter((e) => "message" === e.type).at(-1),
        h = !a && !s && "" !== i.trim();
    return {
        streamed: f,
        lastStreamedMessage: m,
        replyKey: d?.key,
        showsClosingMessage: h,
        closingContent: h ? i.trim() : "",
        attachmentsHost: (function (e) {
            let { hasAttachments: t, showsClosingMessage: n, endsOnStreamedMessage: l } = e;
            return t ? (n ? "closing" : l ? "streamed" : "standalone") : "none";
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, rx.Lf)(r) }),
    };
}
var s3 = n(62617);
function s6(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/d7121362a1dd49cc2f76842ee18df47d43222f636c15b2cd79b35c1f2e776de0.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s7(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/ae8c7a0e148f25de0104cf4a55b493ae5a152e6e40c2a6174829a36877151ae8.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s8(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/14e7ff4ad407e133db6190c31921bdd7c47e441f41404d7e68e6a28130a1e8c0.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function s9(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/215fa0316ecd0d1ebbbf10050248c932937689960558778ed42d756a6ccd0b8c.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ue(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/4867ec3848dee907a806f42ab3a0752903d3fc66e4aecc4491899b4e5861b8dd.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ut(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/3ad22669a09ffc99b77dd722a68aed8df6e7473cf5c6b05d0e1f15e8cc33ba86.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function un(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/27382d4ca9222e82c5a8b7f707415bd4c07e753313ab7157ec812e87dbde5502.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ul(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/a438a5f70741490b2fdc183738cfb25fc87fb5827a73ec3fec0bb012f9e591af.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ur(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/15d54b40e136870c91ae5a6280cf704f9600c19a76d3a749855a5389d0579739.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
function ui(e) {
    let { alt: t, ariaLabel: n, ariaHidden: l, role: r, size: i = 64 } = e,
        a = o.useMemo(() => (0, s3.H)({ width: i, height: i, intrinsicWidth: 64, intrinsicHeight: 64 }), [i]);
    return (0, u.jsx)("img", {
        style: a,
        src: "https://cdn.discordapp.com/assets/content/b535161aa891ee311a1e313a512aa102fbff6d623c25bfcbd9d9239c743d9b74.svg",
        className: (0, s3.Z)(),
        alt: t,
        "aria-label": n,
        "aria-hidden": l,
        role: r ?? "img",
    });
}
((s6.asset = { kind: "illocon", width: 64, height: 64 }),
    (s7.asset = { kind: "illocon", width: 64, height: 64 }),
    (s8.asset = { kind: "illocon", width: 64, height: 64 }),
    (s9.asset = { kind: "illocon", width: 64, height: 64 }),
    (ue.asset = { kind: "illocon", width: 64, height: 64 }),
    (ut.asset = { kind: "illocon", width: 64, height: 64 }),
    (un.asset = { kind: "illocon", width: 64, height: 64 }),
    (ul.asset = { kind: "illocon", width: 64, height: 64 }),
    (ur.asset = { kind: "illocon", width: 64, height: 64 }),
    (ui.asset = { kind: "illocon", width: 64, height: 64 }));
var ua = n(182368);
let us = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"],
    uu = {
        snail: () => ep.default.ABeVsS,
        goat: () => ep.default.dhXay8,
        frog: () => ep.default.SHeweG,
        bunny: () => ep.default.FytFE1,
        cat: () => ep.default["5c+sHs"],
        caterpillar: () => ep.default["/FYcne"],
        butterfly: () => ep.default["Ib/AxK"],
        dog: () => ep.default.zDjBR1,
        spider: () => ep.default["6sxyrN"],
        bee: () => ep.default.cVtefg,
        bot: () => ep.default.MjCw0v,
    },
    uo = {
        snail: { Illocon: s6, tint: "var(--illo-yellow-40)" },
        goat: { Illocon: s7, tint: "var(--illo-orange-40)" },
        frog: { Illocon: s8, tint: "var(--illo-green-40)" },
        bunny: { Illocon: s9, tint: "var(--illo-pink-40)" },
        cat: { Illocon: ue, tint: "var(--illo-pink-40)" },
        caterpillar: { Illocon: ut, tint: "var(--illo-green-40)" },
        butterfly: { Illocon: un, tint: "var(--illo-purple-40)" },
        dog: { Illocon: ul, tint: "var(--illo-yellow-40)" },
        spider: { Illocon: ur, tint: "var(--illo-orange-40)" },
        bee: { Illocon: ui, tint: "var(--illo-yellow-40)" },
        bot: { Illocon: ua.u, tint: "var(--illo-purple-40)" },
    };
function uc(e) {
    return { ...uo[e], name: eg.intl.string(uu[e]()) };
}
function ud(e) {
    return us.includes(e) ? uc(e) : void 0;
}
function uf(e) {
    let t = new Map();
    for (let [n, l] of (function (e) {
        let t = 0,
            n = e[0] ?? "";
        for (let e = 0; e < n.length; e++) t = (31 * t + n.charCodeAt(e)) % us.length;
        let l = new Map();
        return (
            e.forEach((e, n) => {
                l.set(e, us[(t + n) % us.length]);
            }),
            l
        );
    })(e))
        t.set(n, uc(l));
    return t;
}
function um(e) {
    return null != e.labelText && "" !== e.labelText ? e.labelText : eg.intl.string(ep.default.KcFvbo);
}
function uh(e) {
    let t = (0, rx.SY)(e.steps);
    return null != t ? (0, rx.WQ)(t) : um(e.task);
}
function up(e) {
    let t = uf(e.map((e) => e.taskId));
    return e.flatMap((e) => {
        if ("running" !== e.task.status) return [];
        let n = null != e.task.helperMark ? ud(e.task.helperMark) : void 0,
            l = n ?? t.get(e.taskId);
        return null == l
            ? []
            : [
                  {
                      key: e.taskId,
                      mark: l,
                      name: null != n && null != e.task.helperName ? e.task.helperName : l.name,
                      task: um(e.task),
                      todoId: e.task.todoId,
                      line: uh(e),
                  },
              ];
    });
}
function ug(e) {
    let { projectId: t, lane: n, Illocon: l, tint: r, name: i, connectsDown: a } = e,
        s = n.task,
        o = "running" === s.status,
        c = (0, rx.SY)(n.steps),
        d = o
            ? uh(n)
            : (function (e) {
                  let t = (function (e) {
                      let [t, n] = [e.charAt(0), e.charAt(1)];
                      return t !== t.toLocaleUpperCase() || n !== n.toLocaleLowerCase()
                          ? e
                          : t.toLocaleLowerCase() + e.slice(1);
                  })(um(e));
                  switch (e.status) {
                      case "failed":
                          return eg.intl.formatToPlainString(ep.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eg.intl.formatToPlainString(ep.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eg.intl.formatToPlainString(ep.default["++9woZ"], {
                                  task: t,
                                  duration: (0, ry.MB)(e.durationMs),
                              });
                          return eg.intl.formatToPlainString(ep.default.nmI9Uh, { task: t });
                      default:
                          return eg.intl.formatToPlainString(ep.default.nmI9Uh, { task: t });
                  }
              })(s),
        f = o ? c : void 0,
        m =
            s.detail.length > 0 ||
            n.steps.some((e) => {
                var t;
                return e !== f || (t = e).detail.length > 0 || t.screenshots.length > 0 || t.attachments.length > 0;
            })
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          n.steps.length > 0
                              ? (0, u.jsx)("ol", {
                                    className: rA.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(ia, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: rA.iq,
                                      children: (0, u.jsx)(ir, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(rI, {
        glyph: (0, u.jsx)(rb.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: um(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: rA.nC,
                children: (0, u.jsx)(l, { size: 24, alt: "", ariaHidden: !0 }),
            }),
        }),
        line: d,
        live: o,
        settled: !o,
        tint: r,
        detail: m,
        connected: !0,
        connectsDown: a,
    });
}
var ux = n(998445),
    uv = n(643210),
    ub = n(648127),
    uj = n(372795),
    uy = n(163897);
let uw = "conjure-browser-viewer";
function uk(e) {
    let { projectId: t, sessionIds: n } = e,
        l = (0, m.yK)(
            [uv.A],
            () =>
                n.flatMap((e) => {
                    let n = uv.A.getTab(t, e);
                    return null == n ? [] : [n];
                }),
            [t, n],
        );
    if (0 === l.length) return null;
    let r = l.map((e) => {
        let { session: t } = e;
        return t.id;
    });
    return (0, u.jsx)("ul", {
        className: uy.kR,
        "aria-label": eg.intl.string(ep.default.Uvkr1G),
        children: l.map((e) =>
            (0, u.jsx)("li", { children: (0, u.jsx)(uA, { projectId: t, tab: e, sessionIds: r }) }, e.session.id),
        ),
    });
}
function uA(e) {
    let { projectId: t, tab: l, sessionIds: r } = e,
        [i, a] = (function () {
            let [e, t] = o.useState(null),
                [n, l] = o.useState(!1);
            return (
                o.useEffect(() => {
                    if (null == e) return;
                    let t = new IntersectionObserver(
                        (e) => {
                            let [t] = e;
                            return l(t?.isIntersecting ?? !1);
                        },
                        { rootMargin: "200px" },
                    );
                    return (t.observe(e), () => t.disconnect());
                }, [e]),
                [t, n]
            );
        })(),
        s = (0, lE.Ry)(uw),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, ub.i)(l.session);
    return (0, u.jsxs)(nZ.D, {
        innerRef: i,
        className: d()(uy.Nr, h && uy.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, lE.mM)(
                    async () => {
                        let { default: l } = await Promise.all([
                            n.e(409495),
                            n.e(513843),
                            n.e(501962),
                            n.e(531527),
                        ]).then(n.bind(n, 273594));
                        return (n) => (0, u.jsx)(l, { ...n, projectId: t, sessionId: e, sessionIds: r });
                    },
                    { modalKey: uw },
                )
            );
        },
        "aria-label": eg.intl.formatToPlainString(ep.default.G3a822, { title: p }),
        children: [
            (0, u.jsxs)("div", {
                className: uy.Gt,
                children: [
                    (0, u.jsx)(uj.A, {
                        projectId: t,
                        sessionId: l.session.id,
                        fps: 3,
                        drawWidth: 200,
                        paused: !a || s || h,
                        className: uy.Ji,
                        "aria-label": eg.intl.formatToPlainString(ep.default.rnwqXb, { name: p }),
                        onStateChange: m,
                    }),
                    c
                        ? null
                        : (0, u.jsx)("div", {
                              className: uy.qf,
                              children: (0, u.jsx)(ux.GlobeEarthIcon, { size: "md", color: "currentColor" }),
                          }),
                    h
                        ? (0, u.jsx)("div", {
                              className: uy.HS,
                              children: (0, u.jsx)(k.E, {
                                  variant: "body-xs/medium",
                                  color: "text-strong",
                                  children: eg.intl.string(ep.default.ocRH08),
                              }),
                          })
                        : null,
                ],
            }),
            (0, u.jsxs)("span", {
                className: uy.pG,
                children: [
                    (0, u.jsx)("span", { className: d()(uy.W9, h && uy.oM) }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: p,
                    }),
                ],
            }),
        ],
    });
}
var uI = n(268409);
let uS = new WeakMap(),
    uC = new WeakMap();
function uN(e) {
    let { projectId: t, steps: n, tree: l, segment: r } = e,
        i = o.useMemo(
            () =>
                (function (e, t) {
                    let n = new Map();
                    for (let t of [...e.steps, ...e.tasks.flatMap((e) => e.steps)])
                        for (let e of t.browserSessions) n.has(e) || n.set(e, t.segment);
                    return [...n]
                        .filter((e) => {
                            let [, n] = e;
                            return null == t || n === t;
                        })
                        .map((e) => {
                            let [t] = e;
                            return t;
                        });
                })(l, r),
            [l, r],
        ),
        a = (0, m.yK)(
            [tC.A],
            () => {
                if (0 === i.length) return i;
                let e = (function (e) {
                    let t = uS.get(e);
                    if (null != t) return t;
                    let n = new Map();
                    for (let t of e)
                        for (let e of (function (e) {
                            let t = uC.get(e);
                            if (null == t) {
                                let n = [];
                                for (let t of e)
                                    if ("node" === t.kind) for (let e of t.node?.browser_sessions ?? []) n.push(e);
                                ((t = n), uC.set(e, t));
                            }
                            return t;
                        })(t.steps))
                            n.set(e, t.steps);
                    return (uS.set(e, n), n);
                })(tC.A.getMessages(t));
                return i.filter((t) => e.get(t) === n);
            },
            [i, t, n],
        );
    return 0 === a.length
        ? null
        : (0, u.jsx)("li", { className: uI.h, children: (0, u.jsx)(uk, { projectId: t, sessionIds: a }) });
}
var uE = n(413334);
function u_(e) {
    let { projectId: t, request: n, current: l, onReply: r } = e,
        {
            answer: i,
            actions: a,
            ownerOnly: s,
            error: c,
        } = (function (e, t, n, l) {
            let r = (0, m.bG)(
                    [eJ.Ay],
                    () => {
                        let t = eJ.Ay.getProject(e);
                        return null != t && (0, eJ.PV)(t);
                    },
                    [e],
                ),
                i = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, m.bG)(
                    [tC.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eg.intl.string(ep.default.Mt9ElY),
                                i = eg.intl.string(ep.default.peWVwI),
                                a = !1;
                            for (let t of e.slice(l + 1)) {
                                if ("user" !== t.role) {
                                    if (a) break;
                                    continue;
                                }
                                if (((a = !0), null == n || t.user_id !== n)) continue;
                                let e = t.content.trim();
                                if (e === r) return "allowed";
                                if (e === i) return "declined";
                            }
                            return null;
                        })(tC.A.getMessages(e), t, i),
                    [e, t, i],
                ),
                [s, u] = o.useState(null),
                c = a ?? s,
                d = o.useRef(!1),
                [f, h] = o.useState(!1),
                [p, g] = o.useState(null),
                x = n && null == c,
                v = o.useCallback(async () => {
                    if (null != l && !d.current) {
                        ((d.current = !0), h(!0), g(null));
                        try {
                            await (0, tc.r)(e);
                        } catch {
                            ((d.current = !1), h(!1));
                            let e = eg.intl.string(ep.default["xSbZZ/"]);
                            (g(e), nY.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            u("allowed"),
                            nY.O.announce(eg.intl.string(ep.default["3uwqln"]), "polite"),
                            l(eg.intl.string(ep.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        nY.O.announce(eg.intl.string(ep.default["7xEld5"]), "polite"),
                        l(eg.intl.string(ep.default.peWVwI)));
                }, [l]);
            return {
                answer: c,
                actions: x && r && null != l ? { allow: v, decline: b, pending: f } : null,
                ownerOnly: x && !r,
                error: x ? p : null,
            };
        })(t, n, l, r),
        d = o.useRef(null),
        f = o.useRef(!1);
    o.useEffect(() => {
        null != i && f.current && d.current?.focus();
    }, [i]);
    let h = null;
    return (
        "allowed" === i
            ? (h = eg.intl.string(ep.default["3uwqln"]))
            : "declined" === i
              ? (h = eg.intl.string(ep.default["7xEld5"]))
              : s && (h = eg.intl.string(ep.default.h9mXYY)),
        (0, u.jsx)(ip, {
            title: eg.intl.string(ep.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: uE.r,
                children: (0, u.jsxs)(iK.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, u.jsx)(k.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, u.jsx)(k.E, { variant: "body-sm/normal", children: eg.intl.string(ep.default.VKVKOD) }),
                        (0, u.jsx)(k.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eg.intl.string(ep.default["/dd3Tc"]),
                        }),
                        null != a
                            ? (0, u.jsxs)(iK.B, {
                                  direction: "horizontal",
                                  gap: 8,
                                  wrap: !0,
                                  children: [
                                      (0, u.jsx)(A.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: eg.intl.string(ep.default.O3neW5),
                                          loading: a.pending,
                                          disabled: a.pending,
                                          onClick: async () => {
                                              ((f.current = !0), await a.allow());
                                          },
                                      }),
                                      (0, u.jsx)(A.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: eg.intl.string(ep.default["2z/MBc"]),
                                          disabled: a.pending,
                                          onClick: () => {
                                              ((f.current = !0), a.decline());
                                          },
                                      }),
                                  ],
                              })
                            : null,
                        null != c
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  children: c,
                              })
                            : null,
                        null != h
                            ? (0, u.jsx)("div", {
                                  ref: d,
                                  tabIndex: -1,
                                  children: (0, u.jsx)(k.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: h,
                                  }),
                              })
                            : null,
                    ],
                }),
            }),
        })
    );
}
var uM = n(469393);
function uP(e) {
    let { proposal: t, onRestore: n } = e,
        l = (0, eP.lG)(t.authored_at);
    return (0, u.jsx)(ip, {
        title: eg.intl.string(ep.default["t+b0rz"]),
        children: (0, u.jsxs)("div", {
            className: uM.r,
            children: [
                (0, u.jsxs)("div", {
                    className: uM.z,
                    children: [
                        (0, u.jsx)(k.E, { variant: "body-md/medium", children: t.subject }),
                        null != l.relative
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  title: l.absolute ?? void 0,
                                  children: l.relative,
                              })
                            : null,
                    ],
                }),
                null != n
                    ? (0, u.jsx)(A.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eg.intl.string(ep.default.H8Jfhu),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
var uR = n(288610),
    uT = n(327651),
    uL = n(595198),
    uD = n.n(uL),
    uF = n(370653);
let uO = {
        [e$.q7.APP_CHANNEL]: ep.default["3/aHX6"],
        [e$.q7.VOICE_CHANNEL]: ep.default["3/aHX6"],
        [e$.q7.ACTIVITY]: ep.default["3/aHX6"],
        [e$.q7.OVERLAY]: ep.default["rPpf5/"],
        [e$.q7.PROFILE_WIDGET]: null,
        [e$.q7.AUTOMOD]: null,
        [e$.q7.BOT]: null,
        [e$.q7.APPLICATION_COMMANDS]: null,
    },
    uq = [e$.q7.ACTIVITY, e$.q7.APP_CHANNEL, e$.q7.VOICE_CHANNEL, e$.q7.OVERLAY];
function uG(e) {
    return uq.find((t) => (0, uF.m)(e, t)) ?? null;
}
var uU = n(358652);
let u$ = 1920 / 1018;
function uB(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let uz = uB(24, 1018),
    uW = uB(24, 1920);
function uK(e) {
    return null != e.overlay_design_image
        ? e.overlay_design_image
        : e.design_image?.name === "overlay-design-v2.png"
          ? e.design_image
          : null;
}
var uH = n(90947),
    uV = (((a = {}).IMAGE = "image"), a),
    uX = (((s = {}).PRIVATE = "private"), (s.PUBLIC = "public"), s),
    uY = n(142288),
    uZ = n(773669);
let uQ = [],
    uJ = {},
    u0 = {};
function u1(e) {
    return "custom_string" === e.value_type && "image" === e.presentation_type
        ? { ...e, value_type: "application_asset" }
        : e;
}
function u2(e) {
    return {
        key: e,
        asset_id: e,
        asset_type: uV.IMAGE,
        visibility: uX.PUBLIC,
        metadata: { width: 256, height: 256, content_type: "image/png", is_animated: !1 },
        updated_at: "",
    };
}
var u5 = n(910930);
let u4 = [ep.default["3eTjcV"], ep.default.l3j5nS];
var u3 = n(196350),
    u6 = n(966699),
    u7 = n(332173);
function u8(e) {
    let { name: t } = e;
    return (0, u.jsxs)(u7.A, { children: ["/", t] });
}
function u9(e) {
    let { text: t, commandNames: n } = e,
        l = (function (e, t) {
            if (null == t) return null;
            let n = [],
                l = 0;
            for (let r of e.matchAll(t)) {
                let t = (r.index ?? 0) + r[1].length;
                (t > l && n.push({ kind: "text", text: e.slice(l, t), start: l }),
                    n.push({ kind: "command", name: r[2], start: t }),
                    (l = t + 1 + r[2].length));
            }
            return 0 === n.length ? null : (l < e.length && n.push({ kind: "text", text: e.slice(l), start: l }), n);
        })(
            t,
            o.useMemo(
                () =>
                    (function (e) {
                        if (0 === e.length) return null;
                        let t = [...e].sort((e, t) => t.length - e.length).map(uD());
                        return RegExp(`(^|[\\s("'\u{201C}\u{2018}])/(${t.join("|")})(?![\\w-])`, "gu");
                    })(n),
                [n],
            ),
        );
    return null == l ? t : l.map((e) => ("command" === e.kind ? (0, u.jsx)(u8, { name: e.name }, e.start) : e.text));
}
n(827669);
var oe = n(757789),
    ot = n(26137),
    on = n(231483),
    ol = n(558393);
let or = { frame: ep.default.Z2bt4u, bot: ep.default.EbvC13, commands: ep.default.EbvC13, automod: ep.default.tiMvei },
    oi = {
        user_widget: { server: ep.default.VlI3et, personal: ep.default.njJ4YL },
        overlay_widget: { server: ep.default.nUcjJ1, personal: ep.default.RDpKqP },
    };
function oa(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var os = n(573634);
let ou = {
    frame: n5.GameControllerIcon,
    overlay_widget: oe.WindowTopIcon,
    user_widget: ot.UserCircleIcon,
    bot: n4.RobotIcon,
    commands: n4.RobotIcon,
    automod: on.ShieldIcon,
};
function oo(e) {
    let { caption: t, children: n, className: l } = e;
    return (0, u.jsxs)("div", {
        className: d()(os.e7, l),
        children: [(0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }), n],
    });
}
function oc(e) {
    let { labels: t } = e;
    return (0, u.jsx)("ul", {
        className: os.Ip,
        children: t.map((e) =>
            (0, u.jsx)(
                "li",
                {
                    className: os.jw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        tag: "span",
                        children: e,
                    }),
                },
                e,
            ),
        ),
    });
}
function od(e) {
    let { name: t, description: n } = e;
    return (0, u.jsxs)("li", {
        className: os.lj,
        children: [
            (0, u.jsx)("span", {
                className: d()(os.Vo, os.G),
                children: (0, u.jsx)(x.AppsIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
            }),
            (0, u.jsxs)("div", {
                className: os.aV,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", lineClamp: 1, children: t }),
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
                ],
            }),
        ],
    });
}
function of(e) {
    let { commands: t } = e;
    return (0, u.jsx)("ul", {
        className: os.wZ,
        children: t.map((e, t) => {
            let n = sf(e),
                l = e.description?.trim() ?? "";
            return (0, u.jsx)(
                "li",
                {
                    children: (0, u.jsxs)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        selectable: !0,
                        children: [
                            "/" === n
                                ? (0, u.jsx)(u8, { name: e.name })
                                : (0, u.jsx)(u7.A, { children: `${n}${e.name}` }),
                            "" !== l ? ` ${l}` : null,
                        ],
                    }),
                },
                t,
            );
        }),
    });
}
function om(e) {
    let { bullets: t, commandNames: n } = e;
    return (0, u.jsx)("ul", {
        className: os.p_,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: os.Aw,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/normal",
                        color: "text-default",
                        tag: "span",
                        selectable: !0,
                        children: (0, u.jsx)(u9, { text: e, commandNames: n }),
                    }),
                },
                t,
            ),
        ),
    });
}
function oh(e) {
    let { experience: t, inServer: n, bullets: l, preview: r, blocks: i, commandNames: a } = e,
        s = oa(t) ? x.AppsIcon : ou[t.kind],
        o = (function (e, t) {
            if (oa(e)) return eg.intl.string(ep.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = oi[e.kind];
                return eg.intl.string(t ? n.server : n.personal);
            }
            return eg.intl.string(or[e.kind]);
        })(t, n),
        c = n && t.kind in oi ? eg.intl.string(ep.default.UXJCSG) : null;
    return (0, u.jsxs)("section", {
        className: os.s9,
        "aria-label": o,
        children: [
            (0, u.jsxs)("div", {
                className: os.JQ,
                children: [
                    (0, u.jsx)("span", {
                        className: os.Vo,
                        children: (0, u.jsx)(s, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
                    (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", tag: "span", children: o }),
                ],
            }),
            null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            null != r ? (0, u.jsx)("div", { className: os.VH, children: r }) : null,
            "automod" === t.kind && 1 === l.length
                ? (0, u.jsx)(k.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      selectable: !0,
                      children: (0, u.jsx)(u9, { text: l[0], commandNames: a }),
                  })
                : l.length > 0
                  ? (0, u.jsx)(om, { bullets: l, commandNames: a })
                  : null,
            i.length > 0 ? (0, u.jsx)("div", { className: os.PG, children: i }) : null,
        ],
    });
}
function op(e) {
    var t;
    let n,
        l,
        r,
        { appName: i, inServer: a, guild: s, intro: c, proposal: d, renderPreview: f, commandNames: m } = e,
        h =
            ((t = d.experiences ?? []),
            (n = t
                .filter((e) => {
                    let { kind: t } = e;
                    return "commands" === t;
                })
                .flatMap((e) => {
                    let { changes: t } = e;
                    return t.filter(
                        (e) =>
                            !(function (e, t) {
                                if (0 === t.length) return !1;
                                let n = t.map(uD()).join("|");
                                return RegExp(`(?<![\\p{L}\\p{N}/.:])/(?:${n})(?![\\p{L}\\p{N}_-])`, "iu").test(e);
                            })(e, m),
                    );
                })),
            (l = t.find((e) => {
                let { kind: t } = e;
                return "bot" === t;
            })),
            t.flatMap((e) =>
                "commands" === e.kind
                    ? null != l
                        ? []
                        : [{ experience: e, bullets: n }]
                    : e === l
                      ? [{ experience: e, bullets: [...e.changes, ...n] }]
                      : [{ experience: e, bullets: e.changes }],
            )),
        p =
            ((r =
                h.find((e) => {
                    let { experience: t } = e;
                    return "bot" === t.kind || "commands" === t.kind;
                }) ?? h[0]),
            r?.experience.id);
    return (0, u.jsxs)("div", {
        className: os.aN,
        children: [
            (0, u.jsxs)("div", {
                className: os.Lv,
                children: [(0, u.jsx)(w.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }), c],
            }),
            h.map((e) => {
                let { experience: t, bullets: n } = e;
                return (0, u.jsxs)(
                    o.Fragment,
                    {
                        children: [
                            (0, u.jsx)("div", { className: os.yF, role: "separator" }),
                            (0, u.jsx)(oh, {
                                experience: t,
                                inServer: a,
                                bullets: n,
                                preview: f(t),
                                blocks: (function (e, t, n, l) {
                                    let r,
                                        i = n
                                            ? ((r = null != l ? ol.A.getGuildPermissionSpecMap(l) : null),
                                              [
                                                  {
                                                      key: "permissions",
                                                      caption: ep.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = sd(e)) ? (0, su.A)(t, r) : so(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ep.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: so,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eg.intl.string(n),
                                                                labels: [...new Set(l.map(r))],
                                                            },
                                                        ]
                                                      : [];
                                              })).map((e) => {
                                                  let { key: t, caption: n, labels: l } = e;
                                                  return (0, u.jsx)(
                                                      oo,
                                                      { caption: n, children: (0, u.jsx)(oc, { labels: l }) },
                                                      t,
                                                  );
                                              })
                                            : [];
                                    switch (t.kind) {
                                        case "frame":
                                            return [
                                                ...(function (e, t) {
                                                    let n = (function (e, t) {
                                                        if ("frame" !== t.kind) return null;
                                                        let n = eg.intl.string(ep.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(e$.q7.APP_CHANNEL)) {
                                                            let r = e.app_channel_names ?? [];
                                                            l = (
                                                                null != t.app_channels && t.app_channels.length > 0
                                                                    ? t.app_channels
                                                                    : r.length > 0
                                                                      ? r.map((e) => ({ name: e }))
                                                                      : [{ name: (0, uU.A)(t.name) }]
                                                            ).map((e) => {
                                                                let { name: t, description: l } = e,
                                                                    r = l?.trim() ?? "";
                                                                return { name: t, description: "" !== r ? r : n };
                                                            });
                                                        }
                                                        return {
                                                            channels: l,
                                                            launchableAnywhere: t.surfaces.includes(e$.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(e$.q7.VOICE_CHANNEL),
                                                        };
                                                    })(e, t);
                                                    if (null == n) return [];
                                                    let l = [];
                                                    n.channels.length > 0 &&
                                                        l.push(
                                                            (0, u.jsx)(
                                                                oo,
                                                                {
                                                                    className: os.Iw,
                                                                    caption: eg.intl.formatToPlainString(
                                                                        ep.default.w8F5sy,
                                                                        { count: n.channels.length },
                                                                    ),
                                                                    children: (0, u.jsx)("ul", {
                                                                        className: os.wZ,
                                                                        "data-conjure-plan-channels": "",
                                                                        children: n.channels.map((e) => {
                                                                            let { name: t, description: n } = e;
                                                                            return (0, u.jsx)(
                                                                                od,
                                                                                { name: t, description: n },
                                                                                t,
                                                                            );
                                                                        }),
                                                                    }),
                                                                },
                                                                "channels",
                                                            ),
                                                        );
                                                    let r = [
                                                        ...(n.usableInVoice
                                                            ? [eg.intl.string(ep.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eg.intl.string(ep.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, u.jsx)(
                                                                    oo,
                                                                    {
                                                                        caption: eg.intl.string(ep.default.MY6UGJ),
                                                                        children: (0, u.jsx)(oc, { labels: r }),
                                                                    },
                                                                    "features",
                                                                ),
                                                            ),
                                                        l
                                                    );
                                                })(e, t),
                                                ...i,
                                            ];
                                        case "bot":
                                        case "commands":
                                            return [
                                                ...(0 === e.commands.length
                                                    ? []
                                                    : [
                                                          (0, u.jsx)(
                                                              oo,
                                                              {
                                                                  caption: eg.intl.string(eg.t["0hKkS+"]),
                                                                  children: (0, u.jsx)(of, { commands: e.commands }),
                                                              },
                                                              "commands",
                                                          ),
                                                      ]),
                                                ...i,
                                            ];
                                        default:
                                            return i;
                                    }
                                })(d, t, t.id === p, s),
                                commandNames: m,
                            }),
                        ],
                    },
                    t.id,
                );
            }),
        ],
    });
}
var og = n(633075),
    ox = n(268925),
    ov = n(27399);
function ob(e) {
    let { applicationId: t, rendererProps: n } = e,
        l = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()),
        r = o.useMemo(() => new og.R({ applicationId: t }), [t]);
    return null == l
        ? null
        : (0, u.jsx)("div", {
              className: ov.H,
              children: (0, u.jsx)(ox.A, {
                  user: l,
                  widget: r,
                  allowEditing: !1,
                  disableInteraction: !0,
                  interactiveLinks: !0,
                  disableCTA: !0,
                  rendererProps: n,
              }),
          });
}
var oj = n(443863);
function oy(e) {
    let t,
        { projectId: n, src: l, alt: r, size: i, onError: a } = e,
        s =
            ((t = Math.min(1, 1872 / i.width, 970 / i.height)),
            { width: uB(i.width * t, 1920), height: uB(i.height * t, 1018) });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(ny, { projectId: n }),
            (0, u.jsx)("div", {
                className: oj.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": uz,
                    "--custom-conjure-plan-overlay-widget-end": uW,
                    "--custom-conjure-plan-overlay-widget-width": s.width,
                    "--custom-conjure-plan-overlay-widget-height": s.height,
                },
                children: (0, u.jsx)("img", { src: l, alt: r, className: oj.M7, onError: a }),
            }),
        ],
    });
}
function ow(e, t, n) {
    Promise.all(
        t.map((t) => {
            let { id: n } = t;
            return (0, lP.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rC.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rU.B0)(e, t[l].id) })),
                startingIndex: n,
                shouldHideMediaOptions: !0,
                location: "ConjureChat",
            });
        },
        () => {},
    );
}
function ok(e) {
    return new Promise((t) => setTimeout(t, e));
}
function oA(e) {
    let { projectId: t, src: n, alt: l, size: r, generateImageRef: i } = e,
        a = o.useRef(null);
    return (
        o.useEffect(() => {
            let e = a.current;
            if (null == e) return;
            let t = !1,
                n = [];
            return (
                !(async function (e) {
                    (await (async function (e) {
                        let t = Date.now() + 3e3;
                        for (; e.querySelectorAll("img").length < 2 && Date.now() < t;) await ok(50);
                    })(e),
                        await Promise.all(
                            Array.from(e.querySelectorAll("img"), async (e) => {
                                try {
                                    await e.decode();
                                    let l = await fetch(e.currentSrc, { cache: "reload" });
                                    if (!l.ok) return;
                                    let r = URL.createObjectURL(await l.blob());
                                    if (t) return void URL.revokeObjectURL(r);
                                    (n.push(r), (e.src = r), await e.decode());
                                } catch {}
                            }),
                        ),
                        t || i(e));
                })(e),
                () => {
                    ((t = !0), n.forEach((e) => URL.revokeObjectURL(e)));
                }
            );
        }, [i]),
        (0, u.jsx)("div", {
            ref: a,
            className: d()(oj.nj, oj.d9),
            style: { "--custom-conjure-plan-overlay-scene-aspect": String(u$) },
            children: (0, u.jsx)(oy, { projectId: t, src: n, alt: l, size: r, onError: () => {} }),
        })
    );
}
function oI(e) {
    let { projectId: t, design: n, alt: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, aX._)(t, r);
    return a
        ? null
        : (0, u.jsx)(nZ.D, {
              className: oj.xX,
              onClick: () => ow(t, [{ id: r, alt: l }], 0),
              "aria-label": eg.intl.string(ep.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: oj.sN, onError: s }),
          });
}
function oS(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, aX._)(t, r),
        [c, f] = o.useState(!1),
        [h, p] = o.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, m.bG)([tA.Ay], () => tA.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % u4.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: u4.map((e) => eg.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || h }),
        b = eg.intl.string(ep.default.mjryK4),
        j = eg.intl.string(ep.default["rPpf5/"]),
        { generateImage: y } = (0, uR.R)({
            renderComponent: (e) =>
                null == i ? null : (0, u.jsx)(oA, { ...e, projectId: t, src: i, alt: j, size: l }),
            imageOptions: { width: 1920 },
        });
    return a
        ? null
        : (0, u.jsxs)("div", {
              className: oj.RM,
              onMouseEnter: () => f(!0),
              onMouseLeave: () => f(!1),
              onFocus: () => p(!0),
              onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || p(!1);
              },
              children: [
                  (0, u.jsx)(nZ.D, {
                      className: d()(oj.xX, oj.nj, { [oj.qQ]: 0 === g }),
                      style: { "--custom-conjure-plan-overlay-scene-aspect": String(u$) },
                      onClick: () =>
                          (async function (e) {
                              let t,
                                  {
                                      projectId: n,
                                      id: l,
                                      widgetAlt: r,
                                      sceneAlt: i,
                                      startingIndex: a,
                                      captureScene: s,
                                  } = e;
                              try {
                                  t = await (0, lP.PK)(n, l);
                              } catch {
                                  return;
                              }
                              let u = null;
                              if (null != s)
                                  try {
                                      let e = await Promise.race([s(), ok(8e3)]);
                                      null != e && (u = URL.createObjectURL(e));
                                  } catch {}
                              let o = u;
                              (0, rC.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rU.B0)(n, l) },
                                      ...(null == o ? [] : [{ type: "IMAGE", url: o, alt: i }]),
                                  ],
                                  startingIndex: null == o ? 0 : a,
                                  shouldHideMediaOptions: !0,
                                  location: "ConjureChat",
                                  onClose: null == o ? void 0 : () => URL.revokeObjectURL(o),
                              });
                          })({
                              projectId: t,
                              id: r,
                              widgetAlt: b,
                              sceneAlt: j,
                              startingIndex: g,
                              captureScene: null == i ? null : y,
                          }),
                      "aria-label": eg.intl.string(ep.default.TvAPIm),
                      children:
                          null == i
                              ? null
                              : 0 === g
                                ? (0, u.jsx)("img", { src: i, alt: b, className: oj.Ac, onError: s })
                                : (0, u.jsx)(oy, { projectId: t, src: i, alt: j, size: l, onError: s }),
                  }),
                  (0, u.jsx)("div", {
                      className: oj._4,
                      role: "group",
                      "aria-label": eg.intl.string(ep.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              nZ.D,
                              {
                                  className: d()(oj.c, { [oj.Cw]: g === t }),
                                  "aria-pressed": g === t,
                                  onClick: () => v(t),
                                  children: (0, u.jsx)(k.E, {
                                      variant: "body-xs/medium",
                                      color: "none",
                                      tag: "span",
                                      children: e,
                                  }),
                              },
                              e,
                          ),
                      ),
                  }),
              ],
          });
}
function oC(e) {
    let { projectId: t, id: n, alt: l, onOpen: r } = e,
        { src: i, gone: a, handleError: s } = (0, aX._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(nZ.D, {
                  className: oj.ir,
                  onClick: r,
                  "aria-label": l,
                  children: null == i ? null : (0, u.jsx)("img", { src: i, alt: "", className: oj.rA, onError: s }),
              }),
          });
}
function oN(e) {
    let { projectId: t, proposal: n } = e,
        l = (n.reference_images ?? []).map((e, t) => {
            let { id: n } = e;
            return { id: n, alt: eg.intl.formatToPlainString(ep.default.xFgQ8L, { number: t + 1 }) };
        });
    return 0 === l.length
        ? null
        : (0, u.jsx)("section", {
              className: oj.Op,
              children: (0, u.jsxs)("div", {
                  className: oj.uW,
                  children: [
                      (0, u.jsx)(k.E, {
                          variant: "body-xs/medium",
                          color: "text-muted",
                          tag: "span",
                          children: eg.intl.string(ep.default.ubBJcy),
                      }),
                      (0, u.jsx)("ul", {
                          className: oj.Ft,
                          children: l.map((e, n) => {
                              let { id: r, alt: i } = e;
                              return (0, u.jsx)(oC, { projectId: t, id: r, alt: i, onOpen: () => ow(t, l, n) }, r);
                          }),
                      }),
                  ],
              }),
          });
}
function oE(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        { projectId: d, proposal: f, version: h, onApprove: p } = e,
        [g, x] = o.useState(!1),
        v = o.useRef(!1),
        b = o.useRef(!1),
        j = o.useRef(!0);
    o.useEffect(
        () => (
            (j.current = !0),
            () => {
                j.current = !1;
            }
        ),
        [],
    );
    let y = null != p;
    (o.useEffect(() => {
        y || ((b.current = !1), (v.current = !1), x(!1));
    }, [y]),
        o.useEffect(() => {
            ((b.current = !1), (v.current = !1), x(!1));
        }, [d, f]));
    let { botExchanges: w } = (0, u5.er)(f),
        I = (function (e, t) {
            let { widget_config: n, widget_preview: l = u0 } = t,
                r = (0, m.bG)([uZ.default], () => uZ.default.locale),
                i = (0, m.bG)([eJ.Ay], () => {
                    let t = eJ.Ay.getProject(e);
                    return t?.preview_application_id ?? t?.application_id ?? null;
                }),
                a = (function (e, t) {
                    let [n, l] = o.useState(uJ);
                    return (
                        o.useEffect(() => {
                            let n = Object.entries(t ?? {});
                            if (0 === n.length) return;
                            let r = !1;
                            return (
                                Promise.all(
                                    n.map((t) => {
                                        let [n, l] = t;
                                        return (0, lP.PK)(e, l.id).then(
                                            (e) => [n, e],
                                            () => null,
                                        );
                                    }),
                                ).then(
                                    (e) => {
                                        r || l(Object.fromEntries(e.filter((e) => null != e)));
                                    },
                                    () => {},
                                ),
                                () => {
                                    r = !0;
                                }
                            );
                        }, [e, t]),
                        n
                    );
                })(e, l.images),
                s = o.useMemo(
                    () =>
                        null == n
                            ? null
                            : (function (e, t, n, l) {
                                  let r = {};
                                  for (let [t, n] of Object.entries(e.surfaces))
                                      null != n &&
                                          (r[t] = (function (e) {
                                              let t = {};
                                              for (let [n, l] of Object.entries(e.components)) {
                                                  let e = {};
                                                  for (let [t, n] of Object.entries(l.fields))
                                                      e[t] = {
                                                          ...u1(n),
                                                          ...(null != n.fallback ? { fallback: u1(n.fallback) } : {}),
                                                      };
                                                  t[n] = { fields: e };
                                              }
                                              return { layout: e.layout, components: t };
                                          })(n));
                                  let i = uH.uW.safeParse(r);
                                  if (!i.success) return null;
                                  let a = i.data;
                                  if (!(0, uY.n7)(a)) return null;
                                  let s = Object.keys(t.sample_data ?? {}).length > 0,
                                      u = Object.keys(t.images ?? {}).some((e) => null == n[e]);
                                  return {
                                      locale: l,
                                      surfaceConfigs: a,
                                      isLoading: !1,
                                      hasIdentity: !0,
                                      showPlaceholders: !s || u,
                                      resolutionContext: {
                                          data: (function (e, t, n) {
                                              let l = (function (e) {
                                                      let t = new Map();
                                                      for (let n of Object.values(e.surfaces))
                                                          for (let e of Object.values(n?.components ?? {}))
                                                              for (let n of Object.values(e.fields))
                                                                  "data" !== n.value_type ||
                                                                      t.has(n.value) ||
                                                                      t.set(n.value, n.presentation_type);
                                                      return t;
                                                  })(e),
                                                  r = {};
                                              for (let [e, i] of Object.entries(t.sample_data ?? {}))
                                                  if ("image" === l.get(e)) {
                                                      let t = n[String(i)];
                                                      null != t &&
                                                          (r[e] = {
                                                              type: uH.oG.MEDIA,
                                                              media: { url: t, width: 256, height: 256 },
                                                          });
                                                  } else
                                                      "number" == typeof i
                                                          ? (r[e] = { type: uH.oG.NUMBER, value: i })
                                                          : (r[e] = { type: uH.oG.STRING, value: i });
                                              return r;
                                          })(e, t, n),
                                          applicationAssets: Object.keys(n).map(u2),
                                          getApplicationAssetUrl: (e) => n[e.key] ?? "",
                                          localizedStrings: uQ,
                                      },
                                  };
                              })(n, l, a, r),
                    [n, l, a, r],
                );
            return o.useMemo(() => (null == i || null == s ? null : { applicationId: i, rendererProps: s }), [i, s]);
        })(d, f),
        S = h?.superseded === !0,
        C = o.useRef({ projectId: d, proposal: f, superseded: S, onApprove: p });
    C.current = { projectId: d, proposal: f, superseded: S, onApprove: p };
    let N = f.what_changed?.trim() ?? "",
        E =
            ((t = f.commands),
            o.useMemo(
                () =>
                    t
                        .filter((e) => "/" === sf(e))
                        .map((e) => {
                            let { name: t } = e;
                            return t;
                        }),
                [t],
            )),
        _ =
            ((l =
                null == (n = uG(f))
                    ? null
                    : (f.experiences?.find((e) => {
                          let { surfaces: t } = e;
                          return t.includes(n);
                      })?.id ?? null)),
            (i = null != (r = f.design_image) && r.id !== uK(f)?.id ? r : null),
            (a = uK(f)),
            (s =
                f.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "frame" === t;
                })?.id ?? l),
            (c =
                f.experiences?.find((e) => {
                    let { kind: t } = e;
                    return "overlay_widget" === t;
                })?.id ?? l),
            {
                ui: null != i && null != s ? { experienceId: s, design: i } : null,
                overlay:
                    null != a && null != c ? { experienceId: c, design: a, size: ez(f.overlay_widget ?? null) } : null,
            }),
        M = (0, u5.yh)(f),
        P = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(d)?.name, [d]),
        R = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(d)?.install_scope === "guild", [d]),
        T = (0, m.bG)(
            [eJ.Ay, eZ.A],
            () => {
                let e = eJ.Ay.getProject(d)?.guild_id;
                return null != e ? (eZ.A.getGuild(e) ?? null) : null;
            },
            [d],
        ),
        L =
            S && null != h
                ? eg.intl.formatToPlainString(ep.default.YZ3qJs, { version: h.version })
                : eg.intl.string(ep.default["3b6e7o"]),
        D = S ? (0, u.jsx)(ix, { children: eg.intl.string(ep.default.hF2c41) }) : null;
    return (0, u.jsxs)(iv, {
        title: L,
        meta: D,
        superseded: S,
        bodyClassName: oj.rf,
        "data-conjure-plan-card": !0,
        children: [
            (0, u.jsx)("div", {
                className: oj.Qs,
                children: (0, u.jsx)(op, {
                    appName: P ?? f.experiences?.[0]?.name ?? "",
                    inServer: R,
                    guild: T,
                    intro: (0, u.jsxs)(u.Fragment, {
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-md/normal",
                                color: "text-default",
                                selectable: !0,
                                children: (0, u.jsx)(u9, { text: f.summary, commandNames: E }),
                            }),
                            (0, u.jsx)(oN, { projectId: d, proposal: f }),
                            "" !== N
                                ? (0, u.jsxs)("section", {
                                      className: oj.uW,
                                      children: [
                                          (0, u.jsx)(k.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              tag: "span",
                                              children: eg.intl.string(ep.default.iNS4dl),
                                          }),
                                          (0, u.jsx)(k.E, {
                                              variant: "body-md/normal",
                                              color: "text-default",
                                              selectable: !0,
                                              children: (0, u.jsx)(u9, { text: N, commandNames: E }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    proposal: f,
                    renderPreview: function (e) {
                        switch (e.kind) {
                            case "frame":
                            case "overlay_widget": {
                                let t,
                                    n =
                                        e.id === _.ui?.experienceId
                                            ? (0, u.jsx)(oI, {
                                                  projectId: d,
                                                  design: _.ui.design,
                                                  alt: eg.intl.string(
                                                      null == (t = uG(f)) ? ep.default["3/aHX6"] : uO[t],
                                                  ),
                                              })
                                            : null,
                                    l =
                                        e.id === _.overlay?.experienceId
                                            ? (0, u.jsx)(oS, {
                                                  projectId: d,
                                                  design: _.overlay.design,
                                                  size: _.overlay.size,
                                              })
                                            : null;
                                return null == n && null == l ? null : (0, u.jsxs)(u.Fragment, { children: [n, l] });
                            }
                            case "user_widget":
                                return null != I ? (0, u.jsx)(ob, { ...I }) : null;
                            case "automod":
                                return null != f.automod && f.automod.examples.length > 0
                                    ? (0, u.jsx)(u3.A, { automod: f.automod })
                                    : null;
                            case "commands":
                            case "bot": {
                                let t = (0, uT.If)(e, w, M);
                                return t.length > 0 ? (0, u.jsx)(u6.A, { projectId: d, exchanges: t }) : null;
                            }
                        }
                    },
                    commandNames: E,
                }),
            }),
            null == p || S
                ? null
                : (0, u.jsxs)("div", {
                      className: oj.qr,
                      children: [
                          (0, u.jsx)(A.$, {
                              variant: "primary",
                              size: "sm",
                              text: eg.intl.string(ep.default["6S+wRM"]),
                              disabled: g,
                              onClick: async () => {
                                  if (!v.current && !b.current) {
                                      ((v.current = !0), x(!0));
                                      try {
                                          let e = await sp(d, f),
                                              t = C.current;
                                          if (
                                              !e ||
                                              !j.current ||
                                              t.projectId !== d ||
                                              t.proposal !== f ||
                                              t.superseded ||
                                              null == t.onApprove
                                          )
                                              return;
                                          ((b.current = !0), t.onApprove());
                                      } finally {
                                          let e = C.current;
                                          e.projectId === d &&
                                              e.proposal === f &&
                                              ((v.current = !1), j.current && !b.current && x(!1));
                                      }
                                  }
                              },
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              tag: "span",
                              children: eg.intl.string(ep.default.IZoqbR),
                          }),
                      ],
                  }),
        ],
    });
}
function o_(e, t) {
    return (
        null != t &&
        !0 !== t.safetyHold &&
        ("new_ui" === e.reason ? !0 === t.newUiUnpublished : "not_live" === t.publishState)
    );
}
function oM(e, t) {
    return (e?.state === "action_needed" || e?.state === "publishing") && o_(t, e.status);
}
let oP = new WeakMap();
var oR = n(585412);
function oT(e) {
    let { projectId: t, publish: n } = e,
        l = (0, oR.A)(t, n);
    return (0, u.jsx)(A.$, {
        variant: "primary",
        size: "sm",
        loading: "publishing" === n.state && !n.showsProgress,
        text: n.label,
        onClick: () => l("card"),
    });
}
function oL(e) {
    let { projectId: t, cta: n } = e,
        l = (0, e1.Ay)(t);
    return null != l && oM(l, n)
        ? (0, u.jsxs)(iK.B, {
              gap: 12,
              align: "start",
              children: [
                  (0, u.jsx)(oT, { projectId: t, publish: l }),
                  null != l.failure
                      ? (0, u.jsx)(k.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: l.failure,
                        })
                      : null,
              ],
          })
        : null;
}
var oD = n(303345),
    oF = n(416473),
    oO = n(289830);
function oq(e) {
    let { projectId: t, proposal: n, current: l } = e,
        r = (function (e, t, n) {
            let l = (0, m.bG)(
                    [eJ.Ay],
                    () => {
                        let t = eJ.Ay.getProject(e);
                        return null != t && (0, eJ.jf)(t);
                    },
                    [e],
                ),
                [r, i] = o.useState("idle"),
                [a, s] = o.useState(null),
                u = o.useCallback(async () => {
                    (i("sending"), s(null));
                    try {
                        (await (0, oF.Du)(e, t.trigger), i("on"));
                    } catch (e) {
                        (s(e instanceof oD.A ? e.message : eg.intl.string(ep.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [c] = o.useState(() => Date.now()),
                d =
                    t.next_run_at > c
                        ? eg.intl.formatToPlainString(ep.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eg.intl.formatToPlainString(ep.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eg.intl.formatToPlainString(ep.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eg.intl.formatToPlainString(ep.default["q4AgE/"], { count: t / 60 })
                          : eg.intl.formatToPlainString(ep.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: d,
                status: r,
                error: a,
                onTurnOn: l && n && "on" !== r ? u : void 0,
            };
        })(t, n, l);
    return (0, u.jsx)(ip, {
        title: eg.intl.string(ep.default.ZtfX9V),
        children: (0, u.jsxs)("div", {
            className: oO.r,
            children: [
                (0, u.jsxs)("div", {
                    className: oO.z,
                    children: [
                        (0, u.jsx)(k.E, { variant: "body-md/medium", children: r.summary }),
                        null != r.firstPublish
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: r.firstPublish,
                              })
                            : null,
                        (0, u.jsx)(k.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eg.intl.string(ep.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eg.intl.string(ep.default.k4IRsm),
                              })
                            : null,
                        "error" === r.status
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: r.error,
                              })
                            : null,
                    ],
                }),
                null != r.onTurnOn
                    ? (0, u.jsx)(A.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eg.intl.string(ep.default.EuhBSG),
                          loading: "sending" === r.status,
                          disabled: "sending" === r.status,
                          onClick: r.onTurnOn,
                      })
                    : null,
            ],
        }),
    });
}
var oG = n(989271);
function oU(e) {
    let { idea: t, selected: n, onPick: l } = e,
        r = o.useId(),
        i = null == l;
    return (0, u.jsxs)(nZ.D, {
        className: d()(oG.nM, { [oG.f1]: i, [oG.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eg.intl.formatToPlainString(ep.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: oG.jo,
                children: [
                    n
                        ? (0, u.jsx)(rM.CheckmarkSmallIcon, {
                              size: "custom",
                              width: 20,
                              height: 20,
                              color: "currentColor",
                              className: oG.zf,
                              "aria-hidden": !0,
                          })
                        : null,
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-md/medium",
                        color: "none",
                        className: oG.G9,
                        children: t.title,
                    }),
                ],
            }),
            "" === t.value
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      id: r,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: t.value,
                  }),
        ],
    });
}
function o$(e) {
    let { ideas: t, pickedIdeaIds: n, onPick: l } = e,
        [r, i] = o.useState(() => new Set()),
        a = o.useCallback(
            (e) => {
                (i((t) => new Set(t).add(e.id)), l?.(e));
            },
            [l],
        );
    return (0, u.jsx)(ip, {
        title: eg.intl.string(ep.default["wx/o8Y"]),
        "data-conjure-idea-cards": !0,
        children: t.map((e) =>
            (0, u.jsx)(
                oU,
                { idea: e, selected: r.has(e.id) || n?.has(e.id) === !0, onPick: null == l ? void 0 : a },
                e.id,
            ),
        ),
    });
}
var oB = n(313537),
    oz = n(125372);
let oW = {
        add_to_server: ep.default["7SD3ul"],
        remove_from_server: ep.default.ErhKil,
        change_server: ep.default["1E5/ay"],
    },
    oK = {
        add_to_server: ep.default["Wy+mGW"],
        remove_from_server: ep.default.vUWHZe,
        change_server: ep.default.MfnSEe,
    };
var oH = n(404938),
    oV = n(905399),
    oX = n(733791),
    oY = n(680032),
    oZ = n(141227),
    oQ = n(127062),
    oJ = n(280645),
    o0 = n(177953),
    o1 = n(950305),
    o2 = n(152367),
    o5 = n(664121),
    o4 = n(32924);
let o3 = {
    bots: n4.RobotIcon,
    channels: x.AppsIcon,
    test_app: oQ.BeakerIcon,
    profile_widget: oJ.IdCardIcon,
    overlay: n5.GameControllerIcon,
    automod: on.ShieldIcon,
    collaboration: o0.GroupIcon,
    only_you: o1.UserIcon,
    location: o2.MagicWandIcon,
    server: o5.ServerIcon,
    settings: b.SettingsIcon,
};
function o6(e) {
    let { rows: t } = e;
    return (0, u.jsxs)(iK.B, {
        gap: 8,
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                children: eg.intl.string(ep.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: o4.aP,
                children: t.map((e) => {
                    let t = o3[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: o4.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: o4.Kk,
                                    "aria-hidden": !0,
                                }),
                                (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", children: e.text }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
function o7(e) {
    let { project: t, transitionState: n, onClose: l } = e,
        r = (function (e) {
            let [t, n] = o.useState(!1),
                [l, r] = o.useState(null);
            o.useEffect(() => (0, tc.GO)(e.id), [e.id]);
            let i = (0, oX.Bs)(e.id),
                a = (0, m.bG)(
                    [eJ.Ay, ta.A],
                    () => {
                        let t = ta.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                eJ.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
                                (e.preview_supported_surfaces?.length ?? 0) > 0 ||
                                (e.supported_surfaces?.length ?? 0) > 0)
                        );
                    },
                    [e.id, e.preview_supported_surfaces, e.supported_surfaces],
                ),
                [s, u] = o.useState(null),
                c = null == s ? i : s.target,
                d = null == s ? a : s.hasPreviewBuild,
                f = null != c || d,
                h = c?.appName ?? e.name,
                p = o.useMemo(() => (0, oY.wJ)(e, c, d), [e, c, d]),
                g = o.useCallback(async () => {
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, td.u6)(e.id));
                    try {
                        await (0, tc.kY)(e.id);
                    } catch {
                        return ((0, td.MX)(e.id), r(eg.intl.string(ep.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, oZ.Ay)(e, "removed"));
                    let t = eJ.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eg.intl.formatToPlainString(t ? ep.default.tOu7uv : ep.default.TWYUzf, { app: h });
                }, [h, a, i, e]);
            return {
                appName: h,
                rows: p,
                destructive: f,
                keptChannels: null == c ? null : (0, oX.Mi)(c),
                pending: t,
                error: l,
                submit: g,
            };
        })(t),
        { appName: i, rows: a, destructive: s, keptChannels: c, pending: d, error: f } = r;
    return (0, u.jsx)(oH.a, {
        transitionState: n,
        onClose: l,
        role: "alertdialog",
        title: eg.intl.formatToPlainString(ep.default.cAxBIL, { app: i }),
        notice: null == f ? void 0 : { type: "critical", message: f, role: "alert" },
        actions: [
            { text: eg.intl.string(eg.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: d },
            {
                text: eg.intl.string(ep.default.ErhKil),
                variant: s ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e && ((0, h.P0)({ text: e, variant: "success" }), (0, lE.s7)(), (0, oV.A)(t, null));
                },
                loading: d,
                disabled: d,
            },
        ],
        children: (0, u.jsxs)(iK.B, {
            gap: 12,
            children: [
                (0, u.jsx)(o6, { rows: a }),
                null != c ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: c }) : null,
            ],
        }),
    });
}
var o8 = n(691885);
function o9(e) {
    let { projectId: t, transitionState: n, onClose: l } = e,
        r = (0, oz.Ay)(t),
        { appName: i, moving: a, guilds: s, guild: c, rows: d, pending: f, error: m } = r,
        p = o.useMemo(
            () =>
                s.map((e) => ({
                    id: e.id,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(aw.Ay, { guild: e, size: aw.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(oH.a, {
        transitionState: n,
        onClose: l,
        title: eg.intl.formatToPlainString(a ? ep.default.M4jq44 : ep.default.PE4egI, { app: i }),
        notice: null != m ? { type: "critical", message: m, role: "alert" } : void 0,
        actions: [
            { text: eg.intl.string(eg.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: f },
            {
                text: eg.intl.string(a ? ep.default.MHSKBb : ep.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    if (null == e || null == c) return;
                    let n = eJ.Ay.getProject(t);
                    ((0, h.P0)({ text: e, variant: "success" }), (0, lE.s7)(), null != n && (0, oV.A)(n, c.id));
                },
                loading: f,
                disabled: null == c || f,
            },
        ],
        children: (0, u.jsxs)(iK.B, {
            gap: 16,
            children: [
                null != c
                    ? (0, u.jsx)(o8.l, {
                          label: eg.intl.string(ep.default.Uq5hU9),
                          options: p,
                          value: c.id,
                          onSelectionChange: r.pickGuild,
                          selectionMode: "single",
                          disabled: f,
                          fullWidth: !0,
                      })
                    : null,
                d.length > 0 ? (0, u.jsx)(o6, { rows: d }) : null,
            ],
        }),
    });
}
function ce(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        o,
        c,
        d,
        f,
        h,
        p,
        g,
        { projectId: x, change: v, current: b, onReply: j } = e,
        {
            project: y,
            action: w,
            latest: I,
            done: S,
            note: C,
        } = ((n = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(x), [x])),
        (l = (0, oB.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, m.bG)([eZ.A], () => eZ.A.getGuild(t)?.name, [t]) ?? eg.intl.string(ep.default["6bhivN"])),
        (a = (0, oz.Y3)(x).length > 0),
        (s = (0, m.bG)(
            [tC.A],
            () =>
                (function (e, t) {
                    let n = e.findIndex((e) => e.serverChange === t);
                    if (-1 === n) return !1;
                    let l = t.keep_label?.trim();
                    for (let t of e.slice(n + 1))
                        if (
                            null != t.serverChange ||
                            t.projectEvent?.type === "app_removed" ||
                            (null != l && "" !== l && "user" === t.role && t.content.trim() === l)
                        )
                            return !1;
                    return !0;
                })(tC.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, m.bG)(
                [tC.A],
                () =>
                    (function (e, t, n) {
                        let l = e.findIndex((e) => e.serverChange === t);
                        if (-1 === l) return !1;
                        let r = [];
                        for (let t of e.slice(l + 1)) {
                            if (null != t.serverChange) return !1;
                            t.projectEvent?.type === "app_removed" && r.push(t.projectEvent);
                        }
                        if ("add_to_server" === t.action) return 0 === r.length;
                        if ("remove_from_server" === t.action && 0 === r.length) return !0;
                        if (1 !== r.length) return !1;
                        let [i] = r;
                        return "change_server" === t.action
                            ? null != n &&
                                  i.moved_to_guild_id === n &&
                                  (null == t.guild_id || i.guild_id === t.guild_id)
                            : null == i.moved_to_guild_id && i.guild_id === t.guild_id;
                    })(tC.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, eJ.PV)(n)),
        (h = "remove_from_server" !== v.action),
        (p = d && f ? { kind: v.action, label: eg.intl.string(oW[v.action]), disabled: h && !a } : null),
        (g = null),
        d && !f
            ? (g = eg.intl.string(ep.default.Kt9exT))
            : p?.disabled === !0 && (g = eg.intl.string(ep.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: s,
            done: o ? eg.intl.formatToPlainString(oK[v.action], { server: i }) : null,
            note: g,
        }),
        N = v.keep_label,
        E = b || I,
        _ = E && null != w,
        M = b && _ && null != N && null != j,
        P = S ?? (E ? C : null);
    return null != P || _
        ? (0, u.jsxs)(iK.B, {
              gap: 8,
              children: [
                  _
                      ? (0, u.jsxs)(iK.B, {
                            direction: "horizontal",
                            gap: 8,
                            wrap: !0,
                            children: [
                                (0, u.jsx)(A.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: w.label,
                                    disabled: w.disabled,
                                    onClick: () => {
                                        var e, t;
                                        null != y &&
                                            (w?.kind === "remove_from_server"
                                                ? ((e = { project: y }),
                                                  (0, lE.qf)((t) => (0, u.jsx)(o7, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, lE.qf)((e) => (0, u.jsx)(o9, { ...e, ...t }))));
                                    },
                                }),
                                M
                                    ? (0, u.jsx)(A.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: N,
                                          onClick: () => j(N),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  null != P ? (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: P }) : null,
              ],
          })
        : null;
}
var ct = n(431527),
    cn = n(530557),
    cl = n(628284),
    cr = n(811359),
    ci = n(383668),
    ca = n(782973),
    cs = n(971824),
    cu = n(114339);
function co(e) {
    let { projectId: t, ...n } = e,
        l = (function (e, t) {
            let { overlayGamesPickerPrompts: n = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                l = "settings" === t.kind ? t : null,
                r = (0, m.bG)([sC.A], () => sC.A.getSettings(e), [e]),
                i = sG(e, l?.request ?? null, l?.askId),
                a =
                    "keys" === t.kind
                        ? (function (e) {
                              let { request: t, status: n, cardId: l, awaiting: r } = e;
                              return {
                                  ask: { kind: "keys", request: t, status: n },
                                  body: eg.intl.string(ep.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eg.intl.formatToPlainString(ep.default["Z+FC3j"], {
                                              label: e,
                                              value: eg.intl.string(ep.default["w0Pnu+"]),
                                          }),
                                      )
                                      .join(" \xb7 "),
                                  awaiting: null != r,
                                  transitionId: l,
                              };
                          })(t)
                        : (function (e, t) {
                              let { request: n, askId: l } = e,
                                  { saved: r, canceled: i, superseded: a, summary: s } = t;
                              return {
                                  ask: { kind: "settings", request: n, askId: l, saved: r, canceled: i, superseded: a },
                                  body: eg.intl.string(ep.default.XuOf5s),
                                  keys: n.keys,
                                  tags: [],
                                  summary: s.join(" \xb7 "),
                                  awaiting: !1,
                                  transitionId: null,
                              };
                          })(t, i),
                s = s$(a.ask, r),
                u = (function (e, t) {
                    let [n, l] = o.useState(() => sS(e, t));
                    return n.cardId !== e || (null == n.status && "pending" !== t)
                        ? (l(sS(e, t)), !1)
                        : null != n.status && t !== n.status;
                })(a.transitionId ?? "", null != a.transitionId ? s.status : "open"),
                c = l?.askId,
                d = o.useCallback(() => {
                    null != c && sT(c);
                }, [c]),
                { keys: f } = a,
                h = null != t.request.note && "" !== t.request.note ? t.request.note : null,
                p = n && f?.length === 1 && f[0] === ca.B;
            return {
                state: s,
                copy: {
                    title: eg.intl.string(ep.default["jZjP+I"]),
                    open: eg.intl.string(ep.default.d49riY),
                    saved: eg.intl.string(ep.default.AxBLLy),
                    canceled: eg.intl.string(ep.default["XXvWV+"]),
                    superseded: eg.intl.string(ep.default["+uXDk+"]),
                },
                awaiting: a.awaiting,
                note: h ?? (p ? null : a.body),
                tags: a.tags,
                summary: a.summary,
                editForm: { kind: "settings", request: { keys: f } },
                entering: u && "open" !== s.status && "pending" !== s.status,
                transitionId: a.transitionId,
                markSaved: d,
            };
        })(t, n, { overlayGamesPickerPrompts: !0 }),
        { status: r, presentation: i, form: a } = l.state,
        { copy: s } = l,
        c = d()(cu.Nr, ii.XR, { [cs.O]: l.awaiting }),
        f = d()(c, { [cu.rO]: l.entering }),
        h =
            l.tags.length > 0
                ? (0, u.jsx)(ct.C, {
                      label: s.title,
                      size: "xs",
                      items: l.tags.map((e) => ({ ...e, icon: cn.KeyIcon })),
                  })
                : null;
    if ("superseded" === r || "canceled" === r)
        return (0, u.jsx)(
            "article",
            {
                className: f,
                children: (0, u.jsx)(k.E, {
                    variant: "body-xs/semibold",
                    color: "text-muted",
                    tag: "span",
                    children: "canceled" === r ? s.canceled : s.superseded,
                }),
            },
            r,
        );
    if ("inactive" === r)
        return (0, u.jsxs)(
            "article",
            {
                className: f,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/semibold",
                        color: "text-muted",
                        tag: "span",
                        children: s.title,
                    }),
                    h,
                ],
            },
            r,
        );
    if ("pending" === r) return (0, u.jsx)("article", { className: c, children: h }, r);
    if ("saved" === r)
        return (0, u.jsxs)(
            "article",
            {
                className: f,
                children: [
                    (0, u.jsxs)("div", {
                        className: cu.Ol,
                        children: [
                            (0, u.jsx)("span", {
                                className: cu.bG,
                                "aria-hidden": !0,
                                children: (0, u.jsx)(cl.CircleCheckIcon, {
                                    size: "xs",
                                    color: ty.A.colors.ICON_FEEDBACK_POSITIVE,
                                }),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/semibold",
                                color: "text-feedback-positive",
                                tag: "span",
                                children: s.saved,
                            }),
                        ],
                    }),
                    "" !== l.summary
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-default",
                              selectable: !0,
                              children: l.summary,
                          })
                        : null,
                    (0, u.jsx)("div", {
                        className: cu.o1,
                        children: (0, u.jsx)(A.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eg.intl.string(eg.t.bt75uw),
                            onClick: () => sz(t, l.editForm),
                        }),
                    }),
                ],
            },
            r,
        );
    let p = (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-xs/semibold",
                color: l.awaiting ? "text-brand" : "text-muted",
                tag: "span",
                children: s.title,
            }),
            null != l.note
                ? (0, u.jsx)(ci.A, { text: l.note, variant: "body-sm/normal", color: "text-default" })
                : null,
            h,
        ],
    });
    return "button" === i
        ? (0, u.jsxs)("article", {
              className: c,
              children: [
                  p,
                  (0, u.jsx)("div", {
                      className: cu.o1,
                      children: (0, u.jsx)(A.$, {
                          variant: "primary",
                          size: "sm",
                          text: s.open,
                          onClick: () => sz(t, a),
                      }),
                  }),
              ],
          })
        : (0, u.jsx)(cr.A, {
              projectId: t,
              scopeKeys: a.request.keys,
              notifyAgent: !0,
              onSaved: l.markSaved,
              isPreview: !0,
              children: (e) => {
                  let { fields: t, canSave: n, saving: l, saveError: r, submit: i } = e;
                  return (0, u.jsxs)("form", {
                      className: c,
                      noValidate: !0,
                      onSubmit: async (e) => {
                          (e.preventDefault(), await i());
                      },
                      children: [
                          p,
                          t,
                          null != r
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: r,
                                })
                              : null,
                          (0, u.jsx)("div", {
                              className: cu.o1,
                              children: (0, u.jsx)(A.$, {
                                  variant: "primary",
                                  size: "sm",
                                  type: "submit",
                                  loading: l,
                                  disabled: !n,
                                  text: eg.intl.string(ep.default.A7dQd9),
                              }),
                          }),
                      ],
                  });
              },
          });
}
var cc = n(505932),
    cd = n(165648);
function cf(e) {
    let {
            projectId: t,
            steps: n,
            active: l = !1,
            turnActive: r = l,
            checklistSuperseded: i = !1,
            durationMs: a,
            interrupted: s = !1,
            todos: c,
            provisionalTodo: d,
            segment: f,
            hostsChecklist: m = !0,
            reportsDuration: h = !0,
            closed: p = !1,
            segmentDurationMs: g,
        } = e,
        x = o.useMemo(() => (0, rx.Jf)(n, l), [n, l]),
        v = o.useMemo(
            () =>
                null == f
                    ? x
                    : {
                          ...x,
                          steps: x.steps.filter((e) => e.segment === f),
                          tasks: x.tasks.filter((e) => e.task.segment === f),
                      },
            [x, f],
        );
    if (s)
        return (0, u.jsx)("ol", {
            className: rA.pj,
            "data-live": !1,
            children: (0, u.jsx)(rI, {
                glyph: (0, u.jsx)(s5.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eg.intl.string(ep.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, rx.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = uf(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = up(w);
    return (0, u.jsxs)("ol", {
        className: rA.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(id, {
                projectId: t,
                steps: v.steps,
                fallbackLabel: w.find((e) => null != e.task.groupLabel)?.task.groupLabel,
                live: l,
                closed: p,
                durationMs: b,
                connectsDown: w.length > 0,
                tier: x.turn?.tier,
            }),
            w.map((e, n) => {
                let l = null != e.task.helperMark ? ud(e.task.helperMark) : void 0,
                    r = l ?? k.get(e.taskId);
                return null == r
                    ? null
                    : (0, u.jsx)(
                          ug,
                          {
                              projectId: t,
                              lane: e,
                              Illocon: r.Illocon,
                              tint: r.tint,
                              name: null != l && null != e.task.helperName ? e.task.helperName : r.name,
                              connectsDown: n < w.length - 1,
                          },
                          e.taskId,
                      );
            }),
            (0, u.jsx)(uN, { projectId: t, steps: n, tree: x, segment: f }),
            y
                ? (0, u.jsx)("li", {
                      className: rA.YO,
                      children: (0, u.jsx)(iA, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
                  })
                : null,
        ],
    });
}
function cm(e) {
    let {
            projectId: t,
            steps: n,
            content: l,
            proposal: r,
            planVersion: i,
            ideas: a,
            attachments: s,
            secretRequest: c,
            secretRequestId: f,
            secretRequestAwaiting: h,
            secretRequestStatus: p = "open",
            settingsRequest: g,
            settingsAskId: x,
            publishCta: v,
            onPickIdea: b,
            pickedIdeaIds: j,
            onApprovePlan: y,
            sideReply: w = !1,
            sideReplyAcknowledges: A,
            hoistedProse: I = !1,
            hoistedAttachmentsHost: S,
            restoreProposal: C,
            onRestoreProposal: N,
            publishScheduleProposal: E,
            publishScheduleProposalCurrent: _ = !1,
            serverChange: M,
            serverChangeCurrent: P = !1,
            discordAccessRequest: R,
            discordAccessRequestCurrent: T = !1,
            onCardReply: L,
        } = e,
        D = o.useMemo(
            () => s4({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: F, lastStreamedMessage: O, showsClosingMessage: q, closingContent: G } = D,
        U = (0, m.bG)([sC.A], () => null != sC.A.getSettings(t), [t]),
        $ = (I ? S : void 0) ?? D.attachmentsHost,
        B = q && !I,
        z = null == s ? null : (0, u.jsx)(rZ, { projectId: t, attachments: s }),
        W = null == z ? null : (0, u.jsx)("div", { className: rA.MT, children: z }),
        K = w
            ? (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eg.intl.string(ep.default.Mv5OmK);
                          case "queued":
                              return eg.intl.string(ep.default["Po/2mi"]);
                          case "restarting":
                              return eg.intl.string(ep.default.Vj0woh);
                          default:
                              return eg.intl.string(ep.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, u.jsxs)("div", {
        className: rA.ue,
        children: [
            F.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: rA.dO,
                      children: F.filter((e) => "todos" !== e.type).map((e) =>
                          (0, u.jsxs)(
                              "li",
                              {
                                  className: rA.DV,
                                  children: [
                                      (0, u.jsx)("div", {
                                          className: cd.PT,
                                          children: (0, cc.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === $ && e === O ? W : null,
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  })
                : null,
            null != r
                ? (0, u.jsx)(oE, { projectId: t, proposal: r, version: i, onApprove: y })
                : B
                  ? (0, u.jsxs)("div", {
                        className: d()(rA.ky, ii.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(cd.PT, rA.cW),
                                children: (0, cc.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === $ ? W : null,
                            K,
                        ],
                    })
                  : null,
            null != c
                ? (0, u.jsx)(co, {
                      projectId: t,
                      kind: "keys",
                      cardId: f ?? "",
                      request: c,
                      status: p,
                      awaiting: "open" === p ? h : void 0,
                  })
                : null,
            null != g && U ? (0, u.jsx)(co, { projectId: t, kind: "settings", request: g, askId: x ?? "" }) : null,
            "standalone" !== $ && ("closing" !== $ || B) ? null : z,
            null != v ? (0, u.jsx)(oL, { projectId: t, cta: v }) : null,
            null != a && a.length > 0 ? (0, u.jsx)(o$, { ideas: a, pickedIdeaIds: j, onPick: b }) : null,
            null != C ? (0, u.jsx)(uP, { proposal: C, onRestore: N }) : null,
            null != M ? (0, u.jsx)(ce, { projectId: t, change: M, current: P, onReply: L }) : null,
            null != R ? (0, u.jsx)(u_, { projectId: t, request: R, current: T, onReply: L }) : null,
            null != E ? (0, u.jsx)(oq, { projectId: t, proposal: E, current: _ }) : null,
            B ? null : K,
        ],
    });
}
var ch = n(235599),
    cp = n(408634),
    cg = n(783977),
    cx = n(140177),
    cv = n(339200),
    cb = n(234320),
    cj = n(191023),
    cy = n(285796),
    cw = n(153171);
function ck(e) {
    let { projectId: t } = e;
    return (0, u.jsx)(rN.p, {
        name: eg.intl.string(ep.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: lJ.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(cj.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: lJ.OY,
                    children: (0, u.jsx)(ar.PencilIcon, {
                        size: "custom",
                        width: 10,
                        height: 10,
                        color: "currentColor",
                    }),
                }),
            ],
        }),
        subText: (0, u.jsx)(k.E, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: eg.intl.string(ep.default["9y+Dae"]),
        }),
        children: (0, u.jsx)("button", {
            type: "button",
            className: cw.o1,
            onClick: () => {
                ee(t)?.active === !1 ? ei(t) : et(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eg.intl.string(ep.default.N852dj),
            children: (0, u.jsx)(cy.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function cA(e) {
    let { send: t } = e,
        n = eg.intl.string(ep.default.xhFsEP),
        l = o.useCallback(() => {
            null != t.thumbUrl &&
                (0, rC.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, u.jsxs)(rN.p, {
        compact: !0,
        name: n,
        thumbSrc: t.thumbUrl,
        onOpen: null != t.thumbUrl ? l : void 0,
        openAriaLabel: null != t.thumbUrl ? eg.intl.formatToPlainString(ep.default.GtNukg, { name: n }) : void 0,
        subText:
            "failed" === t.status
                ? (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eg.intl.string(ep.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE, className: cw.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(iV.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eg.intl.string(ep.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var cI = n(831544),
    cS = n(933832),
    cC = n(490454),
    cN = n(434899),
    cE = n(681531);
function c_(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eg.intl.string(ep.default.tnTX4N);
    return (0, u.jsx)(nf.m, {
        text: r,
        keyboardShortcut: cC.tc.binds["0"],
        ariaHidden: !0,
        children: (0, u.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            "aria-keyshortcuts": cC.wC,
            children: (0, u.jsx)(cI.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function cM(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, m.bG)([tA.Ay], () => tA.Ay.useReducedMotion),
        a = o.useRef(null);
    o.useEffect(() => a.current?.focus(), []);
    let s = "finishing" === t,
        c = eg.intl.string(ep.default.b8I0p0),
        d = eg.intl.string(ep.default.N3K0Bb);
    return (0, u.jsxs)("div", {
        className: cE.M,
        role: "group",
        "aria-label": eg.intl.string(ep.default.C7gsU1),
        onKeyDown: function (e) {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
        },
        children: [
            (0, u.jsx)(nf.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(nm.K, {
                    icon: lH.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, u.jsx)(cN.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, u.jsx)(nf.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(nm.K, {
                    buttonRef: a,
                    icon: cS.CheckmarkLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": d,
                    loading: s,
                    onClick: r,
                }),
            }),
        ],
    });
}
var cP = n(674966),
    cR = n(719442),
    cT = n(408018),
    cL = n(186306),
    cD = n(323350),
    cF = n(35277),
    cO = n(306749),
    cq = n(267102),
    cG = n(95701),
    cU = n(259691);
let c$ = (0, cG.createChannelRecord)({ id: "1", type: e5.rbe.DM });
function cB(e) {
    let t = cv.VW.end(e, []);
    return { anchor: t, focus: t };
}
function cz(e) {
    return (0, cD.WO)(cv.VW.richValue(e), { mode: "raw" });
}
function cW(e, t) {
    ((e.children = (0, cT.x7)(t)), (e.selection = cB(e)), e.onChange());
}
function cK(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(sZ.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(cU.A, { attachmentId: r }), n] });
}
var cH = n(382541);
class cV {
    options;
    socket = null;
    stopped = !1;
    finishing = !1;
    finishTimeoutId;
    pending = [];
    constructor(e) {
        this.options = e;
    }
    async open() {
        try {
            await this.connect();
        } catch {
            this.end("disconnected");
        }
    }
    async connect() {
        let { ticket: e, baseUrl: t } = await (0, cH.dv)(this.options.projectId);
        if (this.stopped) return;
        let n = new URL("/agent/dictation", t.replace(/^http/, "ws"));
        n.searchParams.set("ticket", e);
        let l = new WebSocket(n.toString());
        ((this.socket = l),
            (l.onopen = () => {
                for (let e of this.pending) l.send(e);
                ((this.pending = []), this.finishing && this.sendFinish());
            }),
            (l.onmessage = (e) => this.handleMessage(e.data)),
            (l.onclose = () => this.end("disconnected")));
    }
    send(e) {
        this.stopped ||
            this.finishing ||
            (this.socket?.readyState === WebSocket.OPEN ? this.socket.send(e) : this.pending.push(e));
    }
    async finish(e) {
        this.stopped ||
            null != this.finishTimeoutId ||
            ((this.finishTimeoutId = window.setTimeout(() => this.end("disconnected"), 2e4)),
            await e,
            (this.finishing = !0),
            this.socket?.readyState === WebSocket.OPEN && this.sendFinish());
    }
    close() {
        ((this.stopped = !0), window.clearTimeout(this.finishTimeoutId), (this.pending = []), this.socket?.close());
    }
    sendFinish() {
        this.socket?.send(JSON.stringify({ type: "finish" }));
    }
    handleMessage(e) {
        if (this.stopped || "string" != typeof e) return;
        let t = JSON.parse(e);
        "transcript" === t.type ? this.options.onText(t.text) : "end" === t.type && this.end(t.reason);
    }
    end(e) {
        this.stopped || (this.close(), this.options.onEnd(e));
    }
}
var cX = n(24898);
let cY = n.p + "worklet.bc3f3052e4ffcd05.js";
async function cZ() {
    let e = cX.Ay.getInputDeviceId(),
        t = cX.Ay.getInputDevices()[e]?.name,
        n = (await navigator.mediaDevices.enumerateDevices()).filter((e) => {
            let { kind: t } = e;
            return "audioinput" === t;
        }),
        l =
            n.find((t) => {
                let { deviceId: n } = t;
                return n === e;
            }) ??
            n.find((e) => {
                let { label: n } = e;
                return null != t && "" !== t && n.startsWith(t);
            });
    return l?.deviceId;
}
function cQ(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function cJ(e) {
    for (let t of e.getTracks()) t.stop();
}
var c0 = n(765682),
    c1 = n(839998),
    c2 = n(950189),
    c5 = n(347111),
    c4 = n(417461),
    c3 = n(120234),
    c6 = n(901173),
    c7 = n(161431),
    c8 = n(695184),
    c9 = n(661191),
    de = n(503275);
function dt(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s,
        u,
        c = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        d = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(e), [e]),
        { creator: f, collaborators: h } =
            ((n = d?.id),
            (l = d?.owner_user_id),
            (r = (0, e$._C)(d)),
            (i = (0, m.yK)(
                [tC.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  tC.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                (null != l && (0, de.Y_)(l), null != r && (0, de.Y_)(r), i.forEach(de.Y_));
            }, [l, r, i]),
            (a = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l])),
            (s = (0, m.bG)([r4.default], () => (null == r ? null : r4.default.getUser(r)), [r])),
            (u = (0, m.yK)([r4.default], () => i.map((e) => r4.default.getUser(e)).filter((e) => null != e), [i])),
            o.useMemo(() => ({ creator: a ?? null, originalCreator: s ?? null, collaborators: u }), [a, s, u])),
        p = (0, m.bG)([e9.default], () => e9.default.getId()),
        g = null != d && (0, e$.pL)(d) ? d.guild_id : void 0,
        x = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            c && null != g && null != x && c8.A.requestMembers(g, x, 100);
        }, [c, g, x]),
        (0, m.yK)(
            [a_.Ay, eZ.A, r4.default],
            () => {
                if (null == x) return [];
                let e = null != g ? eZ.A.getGuild(g) : null,
                    t = (t) => (0, c6.mO)(t, x, null != e ? a_.Ay.getNick(e.id, t.id) : null),
                    n = new Set(d?.collaborator_role_ids ?? []),
                    l = null != e && n.has(c9.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : a_.Ay.getMemberIds(e.id)
                                  .map((e) => r4.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (a_.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              aM.$3({ permission: e5.xBc.MANAGE_GUILD, user: r, context: e })),
                                  ),
                    i = new Set();
                return [...[...(null != f ? [f] : []), ...h].filter(t), ...r].filter(
                    (e) => !(e.id === p || e.bot || i.has(e.id)) && (i.add(e.id), !0),
                );
            },
            [d, g, x, f, h, p],
        )
    );
}
var dn = n(97808),
    dl = n(143129),
    dr = n(573435),
    di = n(570597),
    da = n(723678),
    ds = n(537538);
let du = r2._3.SIZE_16,
    dc = (0, r2.FT)(du);
function dd(e) {
    let { projectId: t, disabled: n = !1, attachedBelow: l = !1 } = e,
        r = (0, da.Ay)(t),
        i = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(t)?.guild_id ?? void 0, [t]),
        a = (0, c4.Us)(t),
        s = (0, c4.zT)(),
        c = r.length > 0 && !s,
        [f, h] = o.useState(c),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(c);
    x !== c && (v(c), c ? h(!0) : g(!1));
    let [b, j] = o.useState(r);
    r.length > 0 &&
        !(function (e, t) {
            if (e.length !== t.length) return !1;
            for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
            return !0;
        })(b, r) &&
        j(r);
    let y = r.length > 0 ? r : b;
    if (
        (o.useEffect(() => {
            if (c || !f) return;
            let e = setTimeout(() => h(!1), 150);
            return () => clearTimeout(e);
        }, [c, f]),
        o.useEffect(() => {
            if (!f || !c) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => g(!0));
                });
            return () => {
                (cancelAnimationFrame(t), cancelAnimationFrame(e));
            };
        }, [f, c]),
        !f || 0 === y.length)
    )
        return null;
    let w = y.length > 3 ? y.slice(0, 2) : y,
        A = y.length - w.length,
        I = (0, di.X)(
            y.map((e) => (0, r3.mG)(e)),
            y.length,
        ),
        S = eg.intl.string(eg.t.WAI6xu);
    return (0, u.jsx)("div", {
        className: d()(ds.ap, { [ds.NN]: l, [ds.wE]: c && p, [ds.hG]: !c }),
        "data-testid": "conjure-collaborator-chat-bar",
        children: (0, u.jsx)("div", {
            className: ds.vW,
            children: (0, u.jsxs)("div", {
                className: ds.M0,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: ds.C,
                        children: eg.intl.format(ep.default.VG39Xm, {
                            users: I,
                            avatarsHook: (e, t) =>
                                (0, u.jsxs)(
                                    "span",
                                    {
                                        className: ds.HD,
                                        children: [
                                            (0, u.jsx)(tk.A, { children: I }),
                                            w.map((e, t) => {
                                                let n = t < w.length - 1;
                                                return (0, u.jsx)(
                                                    dr.Ay,
                                                    {
                                                        className: d()(ds.h$, { [ds.Ah]: n }),
                                                        width: dc,
                                                        height: dc,
                                                        mask: n ? dr.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                                                        children: (0, u.jsx)(dn.eu, {
                                                            src: e.getAvatarURL(i, dc),
                                                            size: du,
                                                            "aria-hidden": !0,
                                                        }),
                                                    },
                                                    e.id,
                                                );
                                            }),
                                            A > 0
                                                ? (0, u.jsxs)(k.E, {
                                                      tag: "span",
                                                      variant: "body-xs/semibold",
                                                      color: "text-default",
                                                      className: ds.OS,
                                                      "aria-hidden": !0,
                                                      children: ["+", A],
                                                  })
                                                : null,
                                        ],
                                    },
                                    t,
                                ),
                        }),
                    }),
                    (0, u.jsxs)("div", {
                        className: ds.ne,
                        children: [
                            (0, u.jsx)(dl.d, {
                                label: eg.intl.string(ep.default["GXR2+3"]),
                                hideLabel: !0,
                                checked: a,
                                disabled: n,
                                onChange: (e) => (0, c4.h0)(t, e),
                            }),
                            (0, u.jsx)(nf.m, {
                                text: S,
                                ariaHidden: !0,
                                children: (0, u.jsx)(nZ.D, {
                                    className: ds.b,
                                    onClick: c4.l7,
                                    "aria-label": S,
                                    "data-testid": "conjure-collaborator-chat-bar-dismiss",
                                    children: (0, u.jsx)(rp.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var df = n(957071),
    dm = n(927659),
    dh = n(351906),
    dp = n(407653),
    dg = n(322915);
function dx(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, m.bG)([dh.A], () => dh.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      dm.Ay.User,
                      {
                          index: t,
                          user: e.user,
                          nick: null,
                          status: null,
                          hidePersonalInformation: s,
                          selected: t === r,
                          onHover: i,
                          onClick: a,
                      },
                      e.user.id,
                  )
                : (0, u.jsx)(
                      dm.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(dp.A, { projectId: n, file: e.file, className: dg.Vk }),
                          selected: t === r,
                          onHover: i,
                          onClick: a,
                      },
                      e.file.id,
                  ),
        ),
        f = l.findIndex((e) => "file" === e.kind),
        h = -1 === f ? d : d.slice(0, f),
        p = -1 === f ? [] : d.slice(f);
    return (0, u.jsx)(dm.Ay, {
        id: t,
        className: dg.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eg.intl.string(ep.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, u.jsx)(dv, { titleId: o, title: eg.intl.string(ep.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, u.jsx)(dv, { titleId: c, title: eg.intl.string(ep.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function dv(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: dg.Gf, children: n }),
            l,
        ],
    });
}
var db = n(110384),
    dj = n(514042),
    dy = n(50311);
function dw(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
        i = (0, m.bG)([tC.A], () => !tC.A.isSaving(n), [n]);
    if (
        ((t = o.useRef([])),
        o.useEffect(() => {
            let e = t.current;
            ((t.current = l),
                l.some(
                    (t) =>
                        !e.some((e) => {
                            let { id: n } = e;
                            return n === t.id;
                        }),
                ) && nY.O.announce(eg.intl.formatToPlainString(ep.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, u.jsx)("div", {
            className: dy.NY,
            role: "region",
            "aria-label": eg.intl.string(ep.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: dy.p_,
                children: (0, u.jsx)(dA, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: sJ(n, e, r),
                }),
            }),
        });
    }
    return (0, u.jsx)(dk, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function dk(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eg.intl.formatToPlainString(ep.default.FcsvKd, { count: n.length }),
        d = eg.intl.string(ep.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: dy.NY,
            role: "region",
            "aria-label": eg.intl.string(ep.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(nZ.D, {
                className: dy.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: dy.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: dy.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: dy.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: dy.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(db.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: dy.Qs,
                                children: "" !== s.content ? s.content : eg.intl.string(ep.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: dy.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(dj.FileIcon, { size: "xxs", color: "currentColor" }),
                                          (0, u.jsx)(k.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              children: e,
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    (0, u.jsx)(ai.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: dy.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: dy.NY,
        role: "region",
        "aria-label": eg.intl.string(ep.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(nZ.D, {
                className: dy.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: dy.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: dy.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: dy.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: dy.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(rw.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: dy.ai }),
                ],
            }),
            (0, u.jsx)(rm.Ch, {
                className: dy.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: dy.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(dA, { message: e, steerable: r, onAction: sJ(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function dA(e) {
    let { message: t, steerable: n, showQueuedPrefix: l = !1, isSingle: r = !1, onAction: i } = e,
        { content: a, attachments: s, in_reply_to: c } = t,
        f = o.useId(),
        [m, h] = o.useState(null),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        [b, j] = o.useState(!1),
        y = s?.length ?? 0,
        w = b && (p || x);
    o.useLayoutEffect(() => {
        if (null == m || w) return;
        let e = () => j(m.scrollWidth > m.clientWidth);
        e();
        let t = window.requestAnimationFrame(e);
        if ("u" < typeof ResizeObserver) return () => window.cancelAnimationFrame(t);
        let n = new ResizeObserver(e);
        return (
            n.observe(m),
            () => {
                (window.cancelAnimationFrame(t), n.disconnect());
            }
        );
    }, [m, a, w]);
    let A = eg.intl.string(ep.default.urZwpN),
        I = eg.intl.string(ep.default.CXtLD2),
        S = eg.intl.string(ep.default.DOb1HM),
        C = y > 0 ? eg.intl.formatToPlainString(ep.default.JYmH0X, { count: y }) : null;
    return (0, u.jsxs)("li", {
        className: d()(dy.nM, { [dy.n6]: r, [dy.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => g(!0) : void 0,
        onMouseLeave: b ? () => g(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(dy.cQ, { [dy.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(nf.m, {
                                      text: eg.intl.string(ep.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: dy.Pl,
                                          children: (0, u.jsx)(k.E, {
                                              tag: "span",
                                              variant: "body-sm/semibold",
                                              color: "text-muted",
                                              children: eg.intl.string(ep.default["8gvVyp"]),
                                          }),
                                      }),
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: dy.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(nf.m, {
                              text: eg.intl.string(ep.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(dy.t8, { [dy.c$]: w }),
                                  children: (0, u.jsx)(db.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: dy.Qs,
                              children: eg.intl.string(ep.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: dy.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(dy.Qs, { [dy.Rh]: w }),
                                  children: (0, u.jsx)(k.E, {
                                      id: f,
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      children: a,
                                  }),
                              }),
                          }),
                    null != C
                        ? (0, u.jsx)(nf.m, {
                              text: C,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: dy.be,
                                  "aria-label": C,
                                  children: [
                                      (0, u.jsx)(dj.FileIcon, { size: "xxs", color: "currentColor" }),
                                      (0, u.jsx)(k.E, {
                                          tag: "span",
                                          variant: "body-xs/medium",
                                          color: "text-muted",
                                          children: y,
                                      }),
                                  ],
                              }),
                          })
                        : null,
                ],
            }),
            null != i
                ? (0, u.jsxs)("div", {
                      className: dy.o1,
                      children: [
                          n
                              ? (0, u.jsx)(nf.m, {
                                    text: S,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(nZ.D, {
                                        className: dy.xy,
                                        "aria-describedby": f,
                                        "data-testid": "conjure-queued-row-steer",
                                        onClick: () => i("steer"),
                                        children: (0, u.jsx)(k.E, {
                                            tag: "span",
                                            variant: "body-xs/medium",
                                            color: "none",
                                            children: I,
                                        }),
                                    }),
                                })
                              : null,
                          (0, u.jsx)(nf.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(nZ.D, {
                                  className: dy.DT,
                                  "aria-label": A,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, u.jsx)(rp.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let dI = Object.freeze({ x: 0.5, y: 0.5 });
function dS(e) {
    return "" !== e.trim();
}
function dC(e) {
    let t = e.name.trim(),
        n = (function (e) {
            switch (e.role) {
                case "button":
                    return "Button";
                case "link":
                    return "Link";
                case "heading":
                    return "Heading";
                case "textbox":
                    return "Input";
                case "checkbox":
                    return "Checkbox";
                case "radio":
                    return "Radio";
                case "combobox":
                    return "Dropdown";
                case "slider":
                    return "Slider";
                case "switch":
                    return "Toggle";
                case "img":
                    return "Image";
                case "list":
                    return "List";
                case "listitem":
                    return "List item";
                case "tab":
                    return "Tab";
                case "menuitem":
                    return "Menu item";
                case "dialog":
                    return "Dialog";
                case "progressbar":
                    return "Progress bar";
                case "separator":
                    return "Divider";
                case "label":
                    return "Label";
            }
            switch (e.tag) {
                case "img":
                case "picture":
                    return "Image";
                case "svg":
                    return "Icon";
                case "video":
                    return "Video";
                case "canvas":
                    return "Canvas";
                case "p":
                case "span":
                case "strong":
                case "em":
                case "small":
                case "blockquote":
                case "code":
                case "li":
                    return "Text";
                case "form":
                    return "Form";
                case "ul":
                case "ol":
                    return "List";
                case "table":
                    return "Table";
                case "header":
                    return "Header";
                case "footer":
                    return "Footer";
                case "nav":
                    return "Navigation";
                case "section":
                case "article":
                case "main":
                case "aside":
                case "figure":
                    return "Section";
                case "div":
                    return "Container";
            }
            return null;
        })(e);
    return null == n
        ? "" === t
            ? { kind: "" !== e.role ? e.role : e.tag, name: "" }
            : { kind: "", name: t }
        : { kind: n, name: t };
}
let dN = "[conjure:selected] ",
    dE = " \u2014 ";
function d_(e) {
    if (!e.startsWith(dN)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(dN.length),
        i = r.indexOf(dE),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var dM = n(300024);
function dP(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, de.vm)("user" === t.role ? t.userId : void 0),
        a = (0, r3.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eg.intl.string(eg.t.KD6OJJ)),
        c = o.useMemo(() => d_(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, c6.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(dM.eU, { [dM.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(nZ.D, {
                className: dM.aC,
                onClick: l,
                "aria-label": eg.intl.formatToPlainString(eg.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: dM.Pf,
                        children: eg.intl.format(eg.t["8E4GxS"], {
                            userHook: (e, n) =>
                                (0, u.jsx)(
                                    k.E,
                                    {
                                        tag: "span",
                                        variant: "body-sm/semibold",
                                        color: "assistant" === t.role ? "text-brand" : "text-default",
                                        children: s,
                                    },
                                    n,
                                ),
                        }),
                    }),
                    "" !== m
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: dM.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: dM.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(nf.m, {
                text: eg.intl.string(eg.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(nZ.D, {
                    className: dM.b,
                    onClick: n,
                    "aria-label": eg.intl.string(eg.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(cy.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var dR = n(50583),
    dT = n(719818),
    dL = n(465410);
let dD = null;
function dF(e) {
    let { text: t, typed: n, onBlur: l } = e,
        r = o.useRef(null),
        i = o.useRef(l);
    o.useEffect(() => {
        i.current = l;
    });
    let [a, s] = o.useState(0);
    return (
        o.useEffect(() => {
            function e() {
                (i.current?.(), s((e) => e + 1));
            }
            return (window.addEventListener("blur", e), () => window.removeEventListener("blur", e));
        }, []),
        o.useEffect(() => {
            a > 0 && r.current?.stop();
        }, [a]),
        (0, u.jsx)(cp.o, {
            ref: r,
            text: t,
            variant: "body-md/normal",
            delay: null,
            duration: 1e3,
            className: d()(dT.xM, { [dT.s2]: n }),
        })
    );
}
let dO = o.memo(function (e) {
        let {
                projectId: t,
                canSend: n,
                initialConnecting: l = !1,
                aiPaused: r = !1,
                running: i,
                restoring: a = !1,
                onSend: s,
                replyingTo: c = null,
                onCancelReply: f,
                onJumpToReplying: p,
                replyFocusNonce: g = 0,
                confirmBeforeSend: x,
                onInterrupt: v,
                onUploadFile: b,
                onApprove: j,
                onImport: y,
                onSendToOtherProjects: w,
                questionOpen: A = !1,
                secretPending: I = !1,
                onDraftHasTextChange: S,
                modelSettings: C,
                onModelSettingsChange: N,
                queued: E = [],
                visible: _ = !0,
            } = e,
            M = n && !r,
            P = (0, c4.Us)(t),
            [R, T] = o.useState(!1),
            L = o.useRef(null),
            D = o.useRef(null),
            F = (function (e) {
                let t = o.useContext(cq.Ay),
                    [n] = o.useState(() => {
                        let n = (0, cR.ie)();
                        return (
                            (n.children = (0, cT.x7)(e)),
                            (n.selection = cB(n)),
                            (0, cO.a)({
                                editor: n,
                                chatInputType: t6.oU.GENERIC_RICH_TEXTAREA,
                                channel: c$,
                                windowContext: t,
                                previewMarkdown: !0,
                                updateState: (e, t, n) => {
                                    let { value: l, selection: r } = n;
                                    (void 0 !== l && (e.children = l), null != r && (e.selection = r), e.onChange());
                                },
                            }),
                            (function (e) {
                                let { onChange: t } = e;
                                e.onChange = () => {
                                    let n = [];
                                    for (let [t, l] of cv.VW.nodes(e, { at: [], match: cv.l5.isText }))
                                        if (t.text.includes("<file:"))
                                            for (let e of t.text.matchAll(sZ.$c)) {
                                                let t = e.index ?? 0;
                                                n.push({ raw: e[0], path: l, start: t, end: t + e[0].length });
                                            }
                                    (n.length > 0 &&
                                        cL.o.withMergedEntry(e, () =>
                                            cv.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    cF.b.textToVoid(
                                                        e,
                                                        { type: "hostInlineVoid", raw: t, children: [{ text: "" }] },
                                                        {
                                                            anchor: { path: l, offset: r },
                                                            focus: { path: l, offset: i },
                                                        },
                                                    );
                                            }),
                                        ),
                                        t());
                                };
                            })(n),
                            n
                        );
                    });
                return (o.useLayoutEffect(() => n.onChange(), [n]), n);
            })(s1.A.getDraft(t)),
            [O, G] = o.useState(() => cz(F));
        (0, c3.N$)(O);
        let U = o.useRef(O),
            [$, B] = o.useState(null),
            z = o.useCallback(() => {
                let e = cz(F);
                (e !== U.current && ((U.current = e), (0, c5.I)(t, e), G(e)),
                    B(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !cv.ZF.isCollapsed(t)) return null;
                            let [n] = cv.VW.node(e, t.anchor.path);
                            return cv.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(F),
                    ));
            }, [F, t]),
            W = o.useCallback((e) => cW(F, e), [F]),
            K = "" !== O.trim(),
            H = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.isStaff() === !0),
            X = (function (e) {
                let { editor: t, projectId: n } = e,
                    [l, r] = o.useState("idle"),
                    i = o.useRef(null),
                    a = o.useRef([]),
                    s = o.useCallback(() => a.current, []),
                    u = o.useCallback(() => {
                        let e = i.current;
                        return ((i.current = null), e?.closeMicrophone?.(), e?.socket.close(), e);
                    }, []),
                    c = o.useCallback(() => {
                        if (null != i.current) return;
                        a.current = [];
                        let e = (function (e) {
                                let t = e.children,
                                    n = cv.VW.end(e, []),
                                    l = e.selection?.focus ?? n,
                                    { path: r, offset: i } = null == cv.VW.void(e, { at: l }) ? l : n,
                                    [a] = cv.VW.node(e, r),
                                    s = cv.l5.isText(a) ? a.text : "",
                                    u = (0 === i && r[r.length - 1] > 0) || /\S/.test(s.charAt(i - 1)) ? " " : "",
                                    o = /[^\s.,!?;:)]/.test(s.charAt(i)) ? " " : "",
                                    c = null;
                                function d(n) {
                                    cv.VW.withoutNormalizing(e, () => {
                                        if (null != c) {
                                            for (let t of [...e.children])
                                                e.apply({ type: "remove_node", path: [0], node: t });
                                            t.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                        }
                                        "" !== n && e.apply({ type: "insert_text", path: r, offset: i, text: n });
                                        let l = { path: r, offset: i + Math.max(0, n.length - o.length) };
                                        cF.b.select(e, { anchor: l, focus: l });
                                    });
                                }
                                return (t) => {
                                    let n = "" === t ? "" : `${u}${t}${o}`;
                                    n !== (c ?? "") &&
                                        (null == c
                                            ? cL.o.withSingleEntry(e, () => d(n))
                                            : cL.o.withMergedEntry(e, () => d(n)),
                                        (c = n));
                                };
                            })(t),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new cV({
                                    projectId: n,
                                    onText: e,
                                    onEnd: function (e) {
                                        s(
                                            (function (e) {
                                                switch (e) {
                                                    case "finished":
                                                        return null;
                                                    case "silence":
                                                        return eg.intl.string(ep.default["2GdJa/"]);
                                                    case "max_length":
                                                        return eg.intl.string(ep.default["+EEe/G"]);
                                                    case "ai_limit":
                                                        return eg.intl.string(ep.default.Z0hyNL);
                                                    default:
                                                        return eg.intl.string(ep.default.RD6OfA);
                                                }
                                            })(e),
                                        );
                                    },
                                }),
                            };
                        function s(e) {
                            i.current === l && (u(), r("idle"), null != e && (0, h.P0)({ text: e }));
                        }
                        ((i.current = l),
                            r("listening"),
                            (async function () {
                                try {
                                    await (async function () {
                                        if (!(await cP.A.requestPermission(c0.iL.AUDIO))) return void s(null);
                                        if (i.current !== l) return;
                                        let e = await (async function (e) {
                                            let t = (0, rO.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await cZ(),
                                                        t = await cQ(e);
                                                    if (null != e) return t;
                                                    let n = await cZ();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (cJ(t), cQ(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function u() {
                                                return (cJ(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(cY),
                                                    ((i = new AudioWorkletNode(t, "conjure-microphone", {
                                                        numberOfOutputs: 0,
                                                        channelCount: 1,
                                                        channelCountMode: "explicit",
                                                    })).port.onmessage = (t) => {
                                                        let { data: n } = t;
                                                        null == n ? a() : e(n);
                                                    }),
                                                    r.connect(i),
                                                    await n);
                                            } catch (e) {
                                                throw (u(), e);
                                            }
                                            return u;
                                        })((e) => {
                                            (a.current.push(
                                                (function (e) {
                                                    let t = new Int16Array(e),
                                                        n = 0;
                                                    for (let e of t) n += (e / 32768) ** 2;
                                                    return (
                                                        255 * Math.max(0, 1 - -((10 * Math.log10(n / t.length)) / 100))
                                                    );
                                                })(e),
                                            ),
                                                l.socket.send(e));
                                        });
                                        i.current !== l ? e() : ((l.closeMicrophone = e), await l.socket.open());
                                    })();
                                } catch {
                                    s(eg.intl.string(ep.default.pACKDR));
                                }
                            })());
                    }, [t, n, u]),
                    d = o.useCallback(() => {
                        let e = u();
                        null != e && (r("idle"), e.write(""));
                    }, [u]),
                    f = o.useCallback(() => {
                        let e = i.current;
                        if (null != e) {
                            if (null == e.closeMicrophone) return void d();
                            (r("finishing"), e.socket.finish(e.closeMicrophone()));
                        }
                    }, [d]);
                return (
                    o.useLayoutEffect(
                        () => () => {
                            null != u() && r("idle");
                        },
                        [n, u],
                    ),
                    { phase: l, getLevels: s, start: c, confirm: f, cancel: d }
                );
            })({ editor: F, projectId: t }),
            Y = "idle" !== X.phase,
            Z = X.confirm;
        o.useEffect(() => {
            _ || Z();
        }, [_, Z]);
        let J = o.useRef(!1);
        o.useEffect(() => {
            (J.current && !Y && dB(tn.current) && cv.VW.focus(F), (J.current = Y));
        }, [Y, F]);
        let en = Y
                ? X.confirm
                : M
                  ? function () {
                        (ch.rL.blur(F), X.start());
                    }
                  : null,
            ea = o.useRef(null);
        o.useEffect(() => S?.(K), [K, S]);
        let es = o.useRef(t);
        o.useLayoutEffect(() => {
            es.current !== t && ((es.current = t), T(!1), cW(F, s1.A.getDraft(t)));
        }, [F, t]);
        let eu = (0, m.bG)([tA.Ay], () => tA.Ay.isSubmitButtonEnabled),
            [eo, ec] = o.useState(!1),
            [ed, ef] = o.useState(!1);
        (o.useEffect(() => {
            i ? ef(!1) : (eo && ef(!0), ec(!1));
        }, [i, eo]),
            o.useEffect(() => {
                if (!ed) return;
                let e = setTimeout(() => ef(!1), dG);
                return () => clearTimeout(e);
            }, [ed]));
        let {
                drafts: em,
                addFiles: eh,
                pasteFiles: ex,
                removeDraft: ej,
                settled: ey,
                takeRefs: ew,
            } = (0, lL.FM)({ projectId: t, surface: "chat", onUploadFile: b }),
            ek = Q.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && V(n);
            }),
            eA = Q.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eI = o.useRef(eA);
        (o.useEffect(() => {
            let e = eI.current;
            ((eI.current = eA), _ && M && null != e && null != eA && eA !== e && cv.VW.focus(F));
        }, [eA, _, M, F]),
            o.useEffect(() => {
                M && g > 0 && cv.VW.focus(F);
            }, [g, M, F]));
        let eS = o.useRef(0),
            [eC, eN] = o.useState(0),
            eE = o.useRef(0),
            e_ = o.useCallback(() => {
                ((eE.current += 1), eN(eE.current));
            }, []),
            eM = o.useCallback(() => eN(0), []),
            eP = (0, lE.Rv)();
        ((0, ev.mL)(t, _ && !eP && !Y, (e) => {
            (W((0, ev.hC)(U.current, e)), M)
                ? (cancelAnimationFrame(eS.current),
                  (eS.current = requestAnimationFrame(() => {
                      (cv.VW.focus(F), (F.selection = cB(F)), F.onChange(), e_());
                  })))
                : e_();
        }),
            o.useEffect(() => () => cancelAnimationFrame(eS.current), []));
        let eR = o.useRef(!1);
        o.useEffect(() => {
            if (!_) {
                eR.current = !1;
                return;
            }
            if (eP) {
                eR.current = !0;
                return;
            }
            if (eR.current || !M) return;
            let e = requestAnimationFrame(() => {
                ((eR.current = !0), dB(tn.current) && cv.VW.focus(F));
            });
            return () => cancelAnimationFrame(e);
        }, [_, M, eP, F]);
        let eT = "" !== O.trim() || em.length > 0 || ek,
            eL = M && eT && ey && !Y,
            [eD, eF] = o.useState(null),
            eO = o.useCallback(() => eF(null), []);
        o.useEffect(() => {
            if (null == eD) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eF(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eD]);
        let eq = (0, c7.rU)(t),
            [eG, eU] = o.useState(null),
            [e$, eB] = o.useState(0),
            ez = o.useMemo(() => (null != $ && M ? (0, c6.OG)($, $.length) : null), [$, M]),
            eW = ez?.start ?? null;
        o.useEffect(() => {
            null == eW ? eU(null) : (0, c7.IP)(t);
        }, [eW, t]);
        let eK = eW === eG ? null : ez,
            eH = dt(t, eK?.text ?? null),
            eV = dt(t, O.includes("@") ? "" : null, !1),
            eX = o.useMemo(() => (null == eK ? [] : (0, c6.l$)(eH, eq, eK.text)), [eK, eH, eq]),
            eY = eK?.text;
        o.useEffect(() => eB(0), [eY]);
        let eZ = eX.length > 0,
            eQ = Math.min(e$, Math.max(0, eX.length - 1)),
            eJ = o.useId(),
            e0 = o.useCallback(
                (e) => {
                    let t = eX[e];
                    null != eK &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (cF.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                cF.b.insertText(e, `${n} `));
                        })(F, eK.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eX, eK, F],
            ),
            e1 = o.useCallback(() => {
                if (!eL) return;
                let e = (0, c6.wl)(O, eV),
                    n = P ? (0, c4.kn)(e) : e;
                function l() {
                    let e = ew(),
                        l = ek
                            ? (function (e) {
                                  let t = ee(e);
                                  if (null == t || !V(t)) return null;
                                  let n = t.history.present,
                                      l = t.keptStill ?? el(e);
                                  return (
                                      ee(e)?.active === !1
                                          ? ei(e)
                                          : et(e, (e) => ({ ...e, history: q, sketchDismissedFor: null })),
                                      function (t) {
                                          let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                                              i = arguments.length > 2 ? arguments[2] : void 0,
                                              { nonce: a, messageKey: s } = (0, eb.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (iC.set(s, u),
                                              (u.job = (function (e) {
                                                  let t = 0,
                                                      n = null,
                                                      l = null,
                                                      r = null,
                                                      i = !1,
                                                      a = !1,
                                                      s = !1;
                                                  function u() {
                                                      (async function () {
                                                          if (!(i || a || s)) {
                                                              ((i = !0), e.update("uploading", l));
                                                              try {
                                                                  if (((n ??= await e.capture(t++)), null == n))
                                                                      throw Error("capture failed");
                                                                  if (((l ??= await e.composite(n)), null == l))
                                                                      throw Error("composite failed");
                                                                  if (
                                                                      (null == r || (await e.isStaged(r)) || (r = null),
                                                                      s ||
                                                                          (e.update("uploading", l),
                                                                          (r ??= await e.upload(l)),
                                                                          s))
                                                                  )
                                                                      return;
                                                                  if (!e.send(r)) throw Error("send failed");
                                                                  ((a = !0), e.update("sent", l));
                                                              } catch {
                                                                  s || e.update("failed", l);
                                                              } finally {
                                                                  i = !1;
                                                              }
                                                          }
                                                      })().catch(() => {});
                                                  }
                                                  return (
                                                      u(),
                                                      {
                                                          retry: u,
                                                          cancel: () => {
                                                              s = !0;
                                                          },
                                                      }
                                                  );
                                              })({
                                                  capture: (t) => (0 === t ? l : el(e)),
                                                  composite: (e) =>
                                                      (async function (e, t) {
                                                          let n = await createImageBitmap(e);
                                                          try {
                                                              let e = { width: n.width, height: n.height },
                                                                  l = ra(e),
                                                                  r = ra(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  ri(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, lP.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, lP.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, eb.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          iE(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (iC.delete(s),
                                                              window.setTimeout(() => {
                                                                  (iE(s, null),
                                                                      null != u.thumbUrl &&
                                                                          URL.revokeObjectURL(u.thumbUrl));
                                                              }, 6e4)));
                                                  },
                                              })));
                                      }
                                  );
                              })(t)
                            : null,
                        r = c?.id,
                        i = e.length > 0 ? e : void 0;
                    null != r ? (s(n, i, l ?? void 0, r), f?.()) : s(n, i, l ?? void 0);
                    let a = (function (e, t, n) {
                        let l,
                            r,
                            i = n.indexOf("\n"),
                            a = -1 === i ? 256 : Math.min(i, 256),
                            s = n.slice(0, a);
                        if (null == e || "" === s) return s;
                        null == dD && (dD = document.createElement("canvas").getContext("2d"));
                        let u = dD;
                        if (null == u) return s;
                        let o = getComputedStyle(e);
                        u.font = "" !== o.font ? o.font : `${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;
                        let c =
                            t > 0
                                ? t
                                : ((l = parseFloat(o.paddingInlineStart)),
                                  (r = parseFloat(o.paddingInlineEnd)),
                                  e.clientWidth - (Number.isNaN(l) ? 0 : l) - (Number.isNaN(r) ? 0 : r));
                        if (c <= 0 || u.measureText(s).width <= c) return s;
                        let d = 0,
                            f = s.length;
                        for (; d < f;) {
                            let e = Math.ceil((d + f) / 2);
                            u.measureText(s.slice(0, e)).width <= c ? (d = e) : (f = e - 1);
                        }
                        let m = s.slice(0, d),
                            h = m.lastIndexOf(" ");
                        return (h > 0 ? m.slice(0, h) : m).trimEnd();
                    })(d$(tn.current), td.current, (0, c6.Lj)(O));
                    ("" !== a && eF(a), W(""), eU(null));
                }
                null == x || (0, c4.bc)(n) ? l() : x(l);
            }, [eL, ek, t, O, eV, P, s, c, f, x, ew, W]),
            e2 = o.useCallback(
                (e) => {
                    (e.preventDefault(), e1());
                },
                [e1],
            ),
            e4 = o.useCallback(() => {
                null != v && !eo && (ec(!0), v(), M && cv.VW.focus(F));
            }, [v, eo, M, F]),
            e3 = (i && null != v) || ed,
            e6 = null != C && null != N;
        !(e6 && (!Y || P)) && R && T(!1);
        let e7 = o.useCallback(
                (e) => {
                    ((0, c4.h0)(t, e), Y && !e && T(!1));
                },
                [t, Y],
            ),
            e8 = o.useCallback(() => {
                D.current = R;
            }, [R]),
            e9 = o.useCallback(
                (e) => {
                    let n = D.current;
                    ((D.current = null), e6) ? T(!(0 !== e.detail && null != n ? n : R)) : (0, c4.h0)(t, !1);
                },
                [e6, t, R],
            ),
            te = o.useCallback(
                (e) => {
                    if (eZ && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eX.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eB((eQ + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), e0(eQ));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eU(eK?.start ?? null));
                            return;
                        }
                    }
                    if ("Escape" === e.key && ee(t)?.active === !0) {
                        (e.preventDefault(), e.stopPropagation(), er(t));
                        return;
                    }
                    if ("Escape" === e.key && null != c && null != f) {
                        (e.preventDefault(), e.stopPropagation(), f());
                        return;
                    }
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                        null != j && (e.preventDefault(), j());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), e1());
                },
                [e1, j, eZ, eX.length, eQ, e0, eK, t, c, f],
            ),
            tt = o.useCallback(
                (e) => {
                    M && ex(e);
                },
                [M, ex],
            );
        (0, cb.Vo)({
            event: e5.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return tt(t);
            },
        });
        let tn = o.useRef(null),
            tl = o.useCallback(() => {
                let e = U.current;
                w?.((0, c6.Lj)(e), () => {
                    U.current !== e || J.current || W("");
                });
            }, [w, W]),
            [tr, ti] = o.useState(0),
            [ta, ts] = o.useState(!1);
        o.useEffect(() => {
            if (0 === O.length) return void ts(!1);
            let e = d$(tn.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && ti(t);
            }
            ts(!0);
            let t = setTimeout(() => ts(!1), dq);
            return () => clearTimeout(t);
        }, [O]);
        let tu = o.useMemo(() => ({ "--custom-glow-x": `${tr}px` }), [tr]),
            to = ta ? ` ${dT.EB}` : "",
            tc = a
                ? eg.intl.string(ep.default.qqlUiW)
                : r
                  ? eg.intl.string(ep.default.Z0hyNL)
                  : M || l
                    ? ek
                        ? eg.intl.string(ep.default["6rXxwa"])
                        : I
                          ? eg.intl.string(ep.default.VxH5vv)
                          : P
                            ? eg.intl.string(ep.default["0/ll2Z"])
                            : A
                              ? eg.intl.string(ep.default.IevBEw)
                              : eg.intl.string(i ? ep.default["0BJa/0"] : ep.default.TEeU7z)
                    : eg.intl.string(ep.default.zZ9NgM),
            td = o.useRef(0),
            tf = o.useRef(null),
            tm = o.useCallback((e) => {
                if ((tf.current?.disconnect(), null == e)) return;
                td.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    td.current = e.clientWidth;
                });
                (t.observe(e), (tf.current = t));
            }, []),
            th = o.useId(),
            tp = o.useId(),
            tg = eD ?? tc,
            tx = "" === O && "" !== tg;
        return (0, u.jsxs)("form", {
            onSubmit: e2,
            onFocus: () => ea.current?.bumpDispatchPriority(),
            className: dT.DA,
            children: [
                (0, u.jsx)(cb.Ah, {
                    ref: ea,
                    children: (0, u.jsx)(cb.EG, { event: e5.jej.RECORD_VOICE_MESSAGE, handler: H && _ ? en : null }),
                }),
                eZ
                    ? (0, u.jsx)(dx, {
                          id: eJ,
                          projectId: t,
                          suggestions: eX,
                          selectedIndex: eQ,
                          onHover: eB,
                          onSelect: e0,
                      })
                    : null,
                E.length > 0 ? (0, u.jsx)(dw, { projectId: t, queued: E }) : null,
                null != c && null != f
                    ? (0, u.jsx)(dP, { replyingTo: c, onCancel: f, onJumpTo: p, attachedBelow: E.length > 0 })
                    : null,
                (0, u.jsx)(dd, { projectId: t, disabled: !M, attachedBelow: E.length > 0 || (null != c && null != f) }),
                em.length > 0 || ek
                    ? (0, u.jsxs)("div", {
                          className: dT.lN,
                          children: [
                              em.map((e) => (0, u.jsx)(lL.Nl, { draft: e, drafts: em, onRemove: ej }, e.localId)),
                              ek ? (0, u.jsx)(ck, { projectId: t }) : null,
                          ],
                      })
                    : null,
                eC > 0
                    ? (0, u.jsx)("span", {
                          className: dT.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(c1.A, { onDone: eM }, eC),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${dT.wg} ${dT.LP}${to}`, style: tu, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${dT.wg} ${dT.L3}${to}`, style: tu, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: dT.VA,
                    ref: tn,
                    children: [
                        (0, u.jsx)(df.A, {
                            navId: "conjure-composer-attach",
                            disabled: !M || Y,
                            buttonClassName: `${dT.Y0} ${dT.nu}`,
                            iconClassName: dT.Qu,
                            onAddFiles: eh,
                            onImport: y,
                            onSendToOtherProjects: null != w ? tl : void 0,
                        }),
                        P
                            ? (0, u.jsx)(nf.m, {
                                  text: eg.intl.string(ep.default["5GI2Z0"]),
                                  shouldShow: !R,
                                  ariaHidden: !0,
                                  children: (0, u.jsx)(nZ.D, {
                                      innerRef: L,
                                      className: dT.SC,
                                      onMouseDown: e8,
                                      onClick: e9,
                                      "aria-label": eg.intl.string(ep.default["Qcs+fU"]),
                                      "aria-haspopup": e6 ? "dialog" : void 0,
                                      "aria-expanded": e6 ? R : void 0,
                                      "data-testid": "conjure-collaborator-chat-pill",
                                      children: (0, u.jsx)(k.E, {
                                          tag: "span",
                                          variant: "body-sm/semibold",
                                          color: "none",
                                          children: "!!",
                                      }),
                                  }),
                              })
                            : null,
                        (0, u.jsxs)("div", {
                            className: dT.$b,
                            children: [
                                tx
                                    ? (0, u.jsx)("div", {
                                          ref: tm,
                                          className: dT.ar,
                                          "aria-hidden": "true",
                                          children: (0, u.jsx)(
                                              dF,
                                              { text: tg, typed: null != eD, onBlur: eO },
                                              _ ? "visible" : "hidden",
                                          ),
                                      })
                                    : null,
                                (0, u.jsx)(tk.A, { id: tp, children: eg.intl.string(ep.default.ldNl9x) }),
                                (0, u.jsx)(sZ.Fu.Provider, {
                                    value: t,
                                    children: (0, u.jsx)(cx.A, {
                                        editor: F,
                                        containerClassName: d()(dT.sq, dL.dv),
                                        className: dT.jp,
                                        readOnly: !M || Y,
                                        canFocus: M && !Y,
                                        onChange: z,
                                        onBlur: () => B(null),
                                        onKeyDown: te,
                                        onPaste: tt,
                                        renderExtraElement: cK,
                                        "aria-labelledby": tp,
                                        "aria-describedby": tx ? th : void 0,
                                        "aria-autocomplete": "list",
                                        "aria-haspopup": "listbox",
                                        "aria-expanded": eZ,
                                        "aria-controls": eZ ? eJ : void 0,
                                        "aria-activedescendant": eZ ? ((0, dm.aI)(eQ) ?? void 0) : void 0,
                                    }),
                                }),
                                tx ? (0, u.jsx)(tk.A, { id: th, children: tc }) : null,
                            ],
                        }),
                        (0, u.jsxs)("div", {
                            className: d()(dT.Sz, { [dT.gB]: !Y && (e6 || e3) }),
                            children: [
                                H && !Y ? (0, u.jsx)(c_, { className: dT.Y0, disabled: !M, onClick: X.start }) : null,
                                Y
                                    ? (0, u.jsx)(cM, { dictation: X })
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              e6
                                                  ? (0, u.jsx)(c2.A, {
                                                        settings: C.tierSettings,
                                                        tiers: C.tiers,
                                                        choices: C.choices,
                                                        disabled: !M,
                                                        onChange: N,
                                                        collaboratorChatEnabled: P,
                                                        onCollaboratorChatChange: e7,
                                                        open: R,
                                                        onOpenChange: T,
                                                        className: `${dT.Y0} ${dT.$E}`,
                                                        icon: (0, u.jsx)(cg.FiltersHorizontalIcon, {
                                                            size: "custom",
                                                            width: 20,
                                                            height: 20,
                                                            color: "currentColor",
                                                        }),
                                                    })
                                                  : null,
                                              e3
                                                  ? (0, u.jsx)("span", {
                                                        className: dT.Bx,
                                                        onMouseDown: dU,
                                                        children: (0, u.jsx)(nf.m, {
                                                            text: eg.intl.string(ep.default.wiguT0),
                                                            ariaHidden: !0,
                                                            children: (0, u.jsx)("button", {
                                                                type: "button",
                                                                className: `${dT.Y0} ${dT.$E} ${dT.PG}`,
                                                                disabled: eo || !i,
                                                                onClick: e4,
                                                                "aria-label": eg.intl.string(ep.default.wiguT0),
                                                                children: (0, u.jsx)(s5.StopIcon, {
                                                                    size: "custom",
                                                                    width: 20,
                                                                    height: 20,
                                                                    color: "currentColor",
                                                                }),
                                                            }),
                                                        }),
                                                    })
                                                  : null,
                                          ],
                                      }),
                                Y && e6 && P
                                    ? (0, u.jsx)(c2.A, {
                                          settings: C.tierSettings,
                                          tiers: C.tiers,
                                          choices: C.choices,
                                          disabled: !M,
                                          onChange: N,
                                          collaboratorChatEnabled: P,
                                          onCollaboratorChatChange: e7,
                                          open: R,
                                          onOpenChange: T,
                                          anchorRef: L,
                                          align: "left",
                                          hideTrigger: !0,
                                      })
                                    : null,
                            ],
                        }),
                        eu
                            ? (0, u.jsx)("div", {
                                  className: dT.fF,
                                  children: (0, u.jsx)(dR.A, { type: "submit", shape: "square", disabled: !eL }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    }),
    dq = 1500,
    dG = 1e3;
function dU(e) {
    e.preventDefault();
}
function d$(e) {
    return e?.querySelector("[data-slate-editor]") ?? null;
}
function dB(e) {
    if (null == e || !e.ownerDocument.hasFocus()) return !1;
    let t = e.ownerDocument.activeElement;
    return (
        null == t ||
        t === e.ownerDocument.body ||
        (!e.contains(t) &&
            "IFRAME" !== t.tagName &&
            null == t.closest('input, textarea, [contenteditable]:not([contenteditable="false"]), [role="dialog"]'))
    );
}
var dz = n(560652),
    dW = n(772461),
    dK = n(825484);
function dH(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(iK.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eg.intl.string(ep.default.W4DsVo),
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eg.intl.string(ep.default.W4DsVo),
            }),
            (0, u.jsx)(k.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eg.intl.format(ep.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eg.intl.format(ep.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, u.jsxs)(dK.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(A.$, {
                        variant: "primary",
                        onClick: () => (0, dW.kA)(t, l, "once"),
                        text: eg.intl.string(ep.default.B05C3K),
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        onClick: () => (0, dW.kA)(t, l, "always"),
                        text: eg.intl.string(ep.default["rGv+om"]),
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        onClick: () => (0, dW.kA)(t, l, "deny"),
                        text: eg.intl.string(ep.default.vWkaSE),
                    }),
                ],
            }),
        ],
    });
}
var dV = n(986109);
let dX = o.createContext(null);
function dY(e) {
    let {
            role: t,
            children: n,
            rowKey: l,
            anchorId: r,
            highlighted: i = !1,
            replying: a = !1,
            continuation: s = !1,
            onContextMenu: c,
        } = e,
        f = o.useContext(dX),
        [m, h] = o.useState(() => tA.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
        p = o.useCallback((e) => {
            e.target === e.currentTarget && h(!0);
        }, []);
    return (0, u.jsx)("li", {
        onContextMenu: c,
        onAnimationEnd: m ? void 0 : p,
        "data-conjure-entrance": !0,
        "data-role": t,
        "data-conjure-message": r,
        "data-conjure-row-key": l,
        className: d()(dV.xk, { [dV.g5]: m, [dV.Qo]: i, [dV.jL]: a, [dV.q3]: s }),
        children: n,
    });
}
function dZ(e) {
    let { publish: t, isPublishing: n } = e;
    return n || t?.state === "publishing" ? null : (t?.pendingBotPermissions ?? null);
}
function dQ(e) {
    let { publish: t, isPublishing: n, pendingBotPermissions: l, canSend: r } = e;
    return !n && t?.state !== "publishing" && null != l && (null != dZ(e) || r);
}
var dJ = n(506774);
let d0 = "conjureTipDismissals",
    d1 = new Set(),
    d2 = new Set(),
    d5 = 0;
function d4() {
    let e = dJ.w.get(d0);
    return { forever: e?.forever ?? [], app: e?.app ?? {} };
}
function d3(e, t) {
    switch (e.dismissal) {
        case void 0:
            return !1;
        case "session":
            var n;
            return d1.has(((n = e.id), `${t}:${n}`));
        case "app":
            return d4().app[t]?.includes(e.id) === !0;
        case "forever":
            return d4().forever.includes(e.id);
    }
}
function d6(e, t) {
    if (null == e.dismissal || d3(e, t)) return;
    let n = d4();
    switch (e.dismissal) {
        case "session":
            var l;
            d1.add(((l = e.id), `${t}:${l}`));
            break;
        case "app":
            dJ.w.set(d0, { ...n, app: { ...n.app, [t]: [...(n.app[t] ?? []), e.id] } });
            break;
        case "forever":
            dJ.w.set(d0, { ...n, forever: [...n.forever, e.id] });
    }
    (d5++, d2.forEach((e) => e()));
}
function d7(e) {
    return (d2.add(e), () => d2.delete(e));
}
let d8 = {
        id: "ideas_intro",
        priority: 1,
        resolve: function (e) {
            let {
                agentIdle: t,
                draftHasText: n,
                quietMs: l,
                isPublishing: r,
                publishEvalPending: i,
                publishEvalShown: a,
            } = e;
            if (!t || n || r || i || a || dQ(e)) return null;
            let s = (function (e) {
                let { turn: t, justRemixed: n, isLive: l, settledTurns: r } = e;
                return n ? 6e4 : null == t ? null : l ? 6e4 : r >= 2 ? 9e4 : null;
            })(e);
            return null != s && l >= s ? "card" : null;
        },
        dismissal: "forever",
    },
    d9 = new Map(),
    fe = "live_behind";
var ft = n(880084),
    fn = n(134431),
    fl = n(550048);
function fr(e, t) {
    let n = (0, fn._k)(e),
        { changed: l } = (0, fl.Bl)(e),
        r = (0, m.bG)([ta.A], () => null != ta.A.getPublishStatus(e), [e]);
    return (
        null != t &&
        !t.adds &&
        "publishing" !== t.state &&
        t.status?.safetyHold !== !0 &&
        (!!(
            n.listed &&
            (l ||
                (function (e) {
                    let { summaryItems: t, changes: n } = e;
                    return t.length > 0 || n.some((e) => "cant_add" !== e.group);
                })(n))
        ) ||
            ("action_needed" === t.state && !!t.isUpdate && (t.awaitingApproval || (r && !n.summaryLoading))))
    );
}
var fi = n(722268);
function fa(e, t, n) {
    let l = o.useMemo(() => sN(t), [t]),
        { saved: r, canceled: i, superseded: a } = sG(e, l, n),
        s = (0, m.bG)(
            [sC.A],
            () => {
                let t = sC.A.getSettings(e);
                return null == l || null == n || null == t
                    ? null
                    : s$({ kind: "settings", request: l, askId: n, saved: r, canceled: i, superseded: a }, t).status;
            },
            [l, n, e, r, i, a],
        );
    return o.useMemo(() => (null == l || null == s ? null : { request: l, open: "open" === s }), [l, s]);
}
var fs = n(985751);
function fu(e) {
    return "publish_notice" === e.kind || "project_event" === e.kind;
}
function fo(e) {
    return (
        (e.intake?.questions.length ?? 0) > 0 ||
        null != e.clarification ||
        null != e.appBuildRequest ||
        null != e.restoreProposal ||
        null != e.serverChange ||
        null != e.discordAccessRequest ||
        null != e.publishScheduleProposal
    );
}
function fc(e) {
    return fo(e) || null != e.awaitingUser || null != e.secretRequest || null != e.settingsRequest;
}
let fd = [6e4, 9e4, 12e4];
var ff = n(292771);
function fm(e) {
    let { presentation: t, render: n } = e,
        l = (0, m.bG)([tA.Ay], () => tA.Ay.useReducedMotion),
        [r, i] = o.useState([{ presentation: t, leaving: !1 }]),
        a = r.find((e) => !e.leaving)?.presentation;
    a !== t &&
        i([
            ...r.filter((e) => e.presentation !== t).map((e) => ({ ...e, leaving: !0 })),
            { presentation: t, leaving: !1 },
        ]);
    let s = o.useRef(null),
        c = o.useRef(null),
        f = o.useRef(null),
        h = o.useRef(a);
    o.useLayoutEffect(() => {
        let e,
            t,
            n = s.current;
        if (null == n) return;
        let r = n.querySelector('[data-tip-layer="active"]'),
            i = r?.querySelector("[data-conjure-tip-icon]"),
            u = c.current,
            o = f.current,
            d = r?.offsetHeight ?? 0,
            m =
                null != i
                    ? ((e = n.getBoundingClientRect()),
                      { left: (t = i.getBoundingClientRect()).left - e.left, top: t.top - e.top, width: t.width })
                    : null;
        ((c.current = m), (f.current = d));
        let p = h.current !== a;
        if (((h.current = a), !p || l || null == o || null == u || null == i || null == m)) return;
        let g = u.width / Math.max(1, m.width);
        (i.animate(
            [
                {
                    transform: `translate(${u.left - m.left}px, ${u.top - m.top}px) scale(${g})`,
                    transformOrigin: "top left",
                },
                { transform: "none", transformOrigin: "top left" },
            ],
            { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
        ),
            n.animate([{ height: `${o}px` }, { height: `${d}px` }], {
                duration: 260,
                easing: "cubic-bezier(0.2, 0, 0, 1)",
            }));
    });
    let p = r.some((e) => e.leaving);
    return (
        o.useEffect(() => {
            if (!p) return;
            let e = setTimeout(() => i((e) => e.filter((e) => !e.leaving)), 260);
            return () => clearTimeout(e);
        }, [p, r]),
        (0, u.jsx)("div", {
            ref: s,
            className: ff.wg,
            children: r.map((e) =>
                (0, u.jsx)(
                    "div",
                    {
                        "data-tip-layer": e.leaving ? "leaving" : "active",
                        "aria-hidden": e.leaving || void 0,
                        className: d()(ff.qd, e.leaving ? ff.dv : ff.Hu),
                        children: n(e.presentation),
                    },
                    e.presentation,
                ),
            ),
        })
    );
}
var fh = n(247171);
function fp(e) {
    let { icon: t, tone: n, firstLine: l, className: r, children: i } = e;
    return (0, u.jsxs)("div", {
        className: d()(fh.row, r),
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: l,
                color: "none",
                className: d()(fh.gutter, fh[n]),
                "aria-hidden": !0,
                children: (0, u.jsx)(t, { size: "sm", color: "currentColor", "data-conjure-tip-icon": !0 }),
            }),
            (0, u.jsx)("div", { className: fh.content, children: i }),
        ],
    });
}
var fg = n(830205);
function fx(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(fp, {
        icon: t,
        tone: "muted",
        firstLine: "body-sm/normal",
        className: fg.aK,
        children: (0, u.jsxs)("div", {
            className: fg.n8,
            children: [
                (0, u.jsx)(k.E, {
                    tag: "div",
                    variant: "body-sm/normal",
                    color: "text-muted",
                    className: fg.Qq,
                    children: l,
                }),
                null != n
                    ? (0, u.jsx)(k.E, {
                          tag: "div",
                          variant: "body-sm/normal",
                          color: "none",
                          className: fg.X8,
                          children: (0, u.jsx)(nf.m, {
                              text: eg.intl.string(eg.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(nm.K, {
                                  "aria-label": eg.intl.string(eg.t.WAI6xu),
                                  icon: rp.XSmallIcon,
                                  variant: "icon-only",
                                  size: "sm",
                                  onClick: n,
                              }),
                          }),
                      })
                    : null,
            ],
        }),
    });
}
function fv(e) {
    let { projectId: t, pendingBotPermissions: n, allowableBotPermissions: l, copy: r } = e,
        i = o.useRef(!1),
        a = o.useRef(!1);
    if (null == n || null == r) return null;
    let s = "allow" === r ? (l ?? n) : n,
        c = (0, e0.PR)(s),
        d = c.join(", "),
        f = c.length,
        m = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, e0.Zu)(await (0, tc.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, e0.PR)(n)),
                            r = (0, e0.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, eb.dv)(
                                e,
                                eg.intl.formatToPlainString(ep.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, h.P0)({ text: eg.intl.string(ep.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    i.current = !1;
                }
            }
        },
        p = () => {
            !a.current &&
                ((a.current = !0),
                (0, eb.dv)(
                    t,
                    eg.intl.formatToPlainString(ep.default.tPn7DK, { permissions: (0, e0.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(fx, {
        icon: on.ShieldIcon,
        children:
            "turned_off" === r
                ? eg.intl.format(ep.default["R/h9HT"], { permissions: d, count: f, onRemove: p })
                : "remove" === r
                  ? eg.intl.format(ep.default.SKdPYf, { permissions: d, count: f, onRemove: p })
                  : "allow_or_remove" === r
                    ? eg.intl.format(ep.default.cfst54, { permissions: d, onAllow: m, onRemove: p })
                    : eg.intl.format(ep.default.wROpSg, { permissions: d, onAllow: m }),
    });
}
var fb = n(443865),
    fj = n(716502);
function fy(e) {
    let { icon: t, onDismiss: n, children: l } = e;
    return (0, u.jsx)(fp, {
        icon: t,
        tone: "brand",
        firstLine: "body-md/semibold",
        className: fj.Nr,
        children: (0, u.jsxs)("section", {
            className: fj.Qs,
            children: [
                l,
                null != n
                    ? (0, u.jsx)("div", {
                          className: fj.X8,
                          children: (0, u.jsx)(nf.m, {
                              text: eg.intl.string(eg.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(nm.K, {
                                  "aria-label": eg.intl.string(eg.t.WAI6xu),
                                  icon: rp.XSmallIcon,
                                  variant: "icon-only",
                                  size: "sm",
                                  onClick: n,
                              }),
                          }),
                      })
                    : null,
            ],
        }),
    });
}
function fw(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-md/semibold",
        color: "text-strong",
        className: fj.DD,
        children: t,
    });
}
function fk(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, {
        tag: "div",
        variant: "body-sm/normal",
        color: "text-muted",
        className: fj.rf,
        children: t,
    });
}
function fA(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: fj.o1, children: t });
}
let fI = {
    ...d8,
    render: (e, t) => {
        let {
            context: { onAskForIdeas: n },
            dismiss: l,
        } = t;
        return (0, u.jsxs)(fy, {
            icon: fb.LightbulbIcon,
            onDismiss: l,
            children: [
                (0, u.jsx)(fw, { children: eg.intl.string(ep.default.OJlbhX) }),
                (0, u.jsx)(fk, { children: eg.intl.string(ep.default["3vJBni"]) }),
                (0, u.jsx)(fA, {
                    children: (0, u.jsx)(A.$, {
                        variant: "primary",
                        size: "sm",
                        text: eg.intl.string(ep.default["U/bLzU"]),
                        disabled: null == n,
                        onClick: () => {
                            (l?.(), n?.());
                        },
                    }),
                }),
            ],
        });
    },
};
var fS = n(95635);
function fC(e) {
    let { projectId: t, publish: n, onDismiss: l } = e,
        r = (0, oR.A)(t, n);
    return (0, u.jsx)(fx, {
        icon: fS.UploadIcon,
        onDismiss: l,
        children: eg.intl.format(ep.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
    });
}
let fN = [
    {
        id: "bot_permissions",
        priority: 3,
        resolve: function (e) {
            return null != e.settledTurn && dQ(e) ? "hint" : null;
        },
        render: (e, t) => {
            let { context: n } = t;
            return (0, u.jsx)(fv, {
                projectId: n.projectId,
                pendingBotPermissions: n.pendingBotPermissions,
                allowableBotPermissions: dZ(n),
                copy: (function (e) {
                    if (!dQ(e)) return null;
                    if (!e.canSend) return "allow";
                    let { pendingBotPermissions: t, turnedOffBotPermissions: n } = e,
                        l = dZ(e);
                    return null != t && null != n && aC.aI(aC.iu(t), aC.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || aC.aI(aC.iu(l), aC.iu(t))) && null == n
                            ? "allow"
                            : "allow_or_remove";
                })(n),
            });
        },
    },
    {
        id: fe,
        priority: 2,
        resolve: function (e) {
            var t;
            let { turn: n, publish: l, updatePending: r, draftHasText: i, idleMs: a } = e;
            return null == n ||
                i ||
                null == l ||
                !r ||
                null != l.disabledReason ||
                a < 12e4 ||
                (null != n.publishCta && oM(l, n.publishCta))
                ? null
                : null != (t = e.messagesSinceShown(fe)) && t > 0 && t < 10
                  ? null
                  : "hint";
        },
        dismissal: "session",
        render: (e, t) => {
            let {
                context: { projectId: n, publish: l },
                dismiss: r,
            } = t;
            return null != l ? (0, u.jsx)(fC, { projectId: n, publish: l, onDismiss: r }) : null;
        },
    },
    fI,
];
var fE = n(817921);
function f_(e) {
    let { projectId: t, messages: n, draftHasText: l, onAskForIdeas: r } = e,
        i = (function (e, t, n, l, r) {
            let i,
                a = (function (e, t, n, l, r) {
                    let i,
                        a = (0, e1.Ay)(e),
                        s = fr(e, a),
                        u = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
                        c = t.at(-1),
                        d = null != c ? Math.max(c.created_at, c.finished_at ?? 0, c.settled_at ?? 0) : null,
                        f = (0, fi.Jm)(e),
                        h = null != f ? Math.max(d ?? 0, f) : null,
                        p = Math.max((0, fs.r)(d, r), (0, fs.r)(h, r)),
                        g = null != (0, sg.pL)(e),
                        x = (0, fi.$p)(e),
                        v = (0, m.bG)(
                            [ta.A],
                            () => ta.A.isProjectPublishing(e) || ta.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        b = (0, m.bG)(
                            [ta.A],
                            () => {
                                let t = ta.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, lc.lE)(t);
                            },
                            [e],
                        ),
                        [j, y] = (0, m.yK)(
                            [eJ.Ay, ft.Ay],
                            () => {
                                if (eJ.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, e0.Zu)(eJ.Ay.getIntegrationStatus(e)),
                                    n = ft.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, e0.JV)(t, n) : null];
                            },
                            [e],
                        ),
                        w = o.useMemo(
                            () =>
                                (function (e) {
                                    let t = new Set(),
                                        n = new Set();
                                    for (let l of e) {
                                        if ("assistant" !== l.role || fu(l) || "side_reply" === l.kind) continue;
                                        let e = l.turn_id ?? l.id;
                                        null != l.proposal || null != l.clarification || null != l.intake
                                            ? n.add(e)
                                            : (0, tN.BL)(l) && t.add(e);
                                    }
                                    return [...t].filter((e) => !n.has(e)).length;
                                })(t),
                            [t],
                        ),
                        k = (function (e) {
                            for (let t = e.length - 1; t >= 0; t--) {
                                let n = e[t];
                                if (!fu(n)) {
                                    if ("user" === n.role) return null;
                                    if ((0, tN.BL)(n)) return n;
                                    if (!(0, tN.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != tE(t),
                        I = null == k || fc(k) ? null : k,
                        S = null == k || fo(k) || A ? null : k,
                        C = c?.projectEvent?.type === "remixed" ? c.projectEvent : null,
                        N = fa(e, C, c?.id),
                        E = C?.settings_keys?.length ?? 0,
                        _ = (0, m.bG)([sC.A], () => E > 0 && null == sC.A.getSettings(e), [E, e]),
                        M = (0, dW.WT)(e);
                    return {
                        projectId: e,
                        turn: I,
                        settledTurn: S,
                        publish: a,
                        updatePending: s,
                        pendingBotPermissions: j,
                        turnedOffBotPermissions: y,
                        draftHasText: n,
                        agentIdle:
                            (null == (i = (0, tN.Ji)(t)) || !!(0, tN.B0)(t, t.lastIndexOf(i))) &&
                            (null == k || !fc(k)) &&
                            !A &&
                            N?.open !== !0 &&
                            !_ &&
                            0 === M.length,
                        idleMs: null != d ? Math.max(0, p - d) : 0,
                        quietMs: null != h ? Math.max(0, p - h) : 0,
                        justRemixed: null != C,
                        publishEvalPending: g,
                        publishEvalShown: x,
                        isPublishing: v,
                        isLive: b,
                        settledTurns: w,
                        messagesSinceShown: (n) => {
                            let l = d9.get(`${e}:${n}`);
                            return null != l
                                ? (function (e, t, n) {
                                      let l = 0;
                                      for (let r = e.length - 1; r >= 0 && e[r].created_at > t; r--) {
                                          let t = e[r];
                                          "user" === t.role && (null == t.user_id || t.user_id === n) && l++;
                                      }
                                      return l;
                                  })(t, l, u)
                                : null;
                        },
                        isDismissed: (t) => d3(t, e),
                        canSend: null != l,
                        onAskForIdeas: l,
                    };
                })(t, n, l, r, fd);
            (o.useSyncExternalStore(d7, () => d5),
                (i = o.useMemo(() => n.some((e) => (e.ideas?.length ?? 0) > 0), [n])),
                o.useEffect(() => {
                    i && d6(d8, t);
                }, [i, t]));
            let { callout: s, hint: u } = (function (e, t, n) {
                    let l = { callout: null, hint: null };
                    for (let r of [...e].sort((e, t) => t.priority - e.priority)) {
                        if (null != l.callout && null != l.hint) break;
                        if (n(r)) continue;
                        let e = r.resolve(t);
                        null != e &&
                            ("hint" === e
                                ? (l.hint ??= { tip: r, presentation: e })
                                : (l.callout ??= { tip: r, presentation: e }));
                    }
                    return l;
                })(e, a, a.isDismissed),
                c = [s, u].filter((e) => null != e);
            return (
                o.useEffect(() => {
                    let e = Date.now();
                    for (let { tip: n } of c)
                        0 !== a.messagesSinceShown(n.id) &&
                            (function (e, t, n) {
                                d9.set(`${e}:${t}`, n);
                            })(t, n.id, e);
                }),
                c.map((e) => ({
                    ...e,
                    options: { context: a, dismiss: null != e.tip.dismissal ? () => d6(e.tip, t) : void 0 },
                }))
            );
        })(fN, t, n, l, r);
    return 0 === i.length
        ? null
        : (0, u.jsx)(dY, {
              role: "assistant",
              continuation: !0,
              children: (0, u.jsx)("div", {
                  className: fE.X,
                  children: i.map((e) => {
                      let { tip: t, presentation: n, options: l } = e;
                      return (0, u.jsx)(fm, { presentation: n, render: (e) => t.render(e, l) }, t.id);
                  }),
              }),
          });
}
n(891784);
let fM = /^m\d+$/;
function fP(e) {
    return !fM.test(e) && !e.startsWith("optimistic:");
}
function fR(e) {
    return (
        !0 === e.interrupted ||
        !0 === e.continued ||
        ("side_reply" === e.kind && !e.id.startsWith("at:")) ||
        "publish_notice" === e.kind ||
        ("project_event" === e.kind &&
            (e.projectEvent?.type !== "upstream_update_notice" || !0 === e.projectEvent.auto_applied))
    );
}
function fT(e) {
    return "assistant" !== e.role || !0 === e.continued || null == e.turn_id || e.id.startsWith("turn:")
        ? e.id
        : `turn:${e.turn_id}`;
}
function fL(e, t) {
    if (fR(e) || !fP(fT(e))) return !1;
    let n = (t ?? e.content).trim();
    return "user" === e.role
        ? "" !== n || (null != e.attachments && e.attachments.length > 0)
        : !!(0, tN.BL)(e) &&
              ("" !== n ||
                  null != e.proposal ||
                  (null != e.attachments && e.attachments.length > 0) ||
                  (e.projectEvent?.type === "upstream_update_notice" && !0 !== e.projectEvent.auto_applied));
}
function fD(e, t) {
    let n = t ?? e.content,
        l =
            "" === n.trim()
                ? (function (e) {
                      if (e.proposal?.summary != null && "" !== e.proposal.summary.trim())
                          return e.proposal.summary.trim();
                      if (null != e.attachments && e.attachments.length > 0)
                          return e.attachments.map((e) => e.name).join(", ");
                      if (e.projectEvent?.type === "upstream_update_notice") {
                          let t = e.projectEvent.source_name;
                          return "template" === e.projectEvent.source_kind
                              ? null != t
                                  ? eg.intl.formatToPlainString(ep.default.fe4Sjl, { source: t })
                                  : eg.intl.string(ep.default["8RsvL8"])
                              : null != t
                                ? eg.intl.formatToPlainString(ep.default["uYy/XJ"], { source: t })
                                : eg.intl.string(ep.default.wut0GX);
                      }
                  })(e)
                : void 0;
    return {
        id: fT(e),
        role: e.role,
        content: n,
        ...("user" === e.role && null != e.user_id ? { userId: e.user_id } : {}),
        createdAt: e.created_at,
        ...(null != l ? { previewFallback: l } : {}),
    };
}
var fF = n(52133);
function fO(e) {
    let { guildId: t, update: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            " ",
            eg.intl.format(n ? ep.default.esEGL5 : ep.default["XrN+Bg"], {
                onOpen: () => (0, eC.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var fq = n(521277),
    fG = n(587895);
function fU(e) {
    return (0, m.bG)([eJ.Ay, fG.A], () => {
        let t = eJ.Ay.getProject(e);
        return null == t ? "" : (fG.A.getApplication(t.application_id)?.name ?? t.name);
    });
}
var f$ = n(951465),
    fB = n(369455);
function fz(e) {
    var t, n, l;
    let r,
        i,
        { projectId: a, notice: s } = e,
        o = fU(a),
        c =
            null ==
            (i = (0, m.bG)([eJ.Ay, eZ.A], () => {
                let e = eJ.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (eZ.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, m.cf)([eJ.Ay, ta.A, eZ.A, eQ.A], () => {
            let e = eJ.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(e$.q7.AUTOMOD) === !0 ||
                    ta.A.getPublishStatus(a)?.surface === "automod",
                n = eZ.A.getGuild(e.guild_id),
                l = null != n && eQ.A.can(e5.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, u.jsxs)(k.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eg.intl.format(
                ((t = s),
                (n = c?.name ?? null),
                (l = d.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ep.default.ESu5eZ
                        : ep.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ep.default.ZnQW4S
                          : ep.default.ev23Cw
                      : t.update
                        ? r
                            ? ep.default["LuS8a/"]
                            : ep.default.gQzuLC
                        : l
                          ? ep.default.KORRGl
                          : r
                            ? ep.default["/npn7F"]
                            : ep.default.MOrR29),
                {
                    name: o,
                    server: c?.name ?? "",
                    onOpenServer: () => {
                        null != c && (0, eC.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(fO, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(fW, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function fW(e) {
    let { projectId: t, notice: n } = e,
        l = (0, fq.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eg.intl.format(ep.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    nZ.D,
                                    {
                                        tag: "a",
                                        role: "link",
                                        className: fB.Z,
                                        onClick: () => (0, fq.Y0)(l.sent),
                                        children: e,
                                    },
                                    t,
                                ),
                        })
                      : eg.intl.format(ep.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, fq.tA)(t, l);
                                null != e && (0, f$.A)(e);
                            },
                        }),
              ],
          });
}
var fK = n(505527),
    fH = n(432005),
    fV = n(963852),
    fX = n(367790),
    fY = n(354777),
    fZ = n(763754),
    fQ = n(491182),
    fJ = n(74096),
    f0 = n(549587),
    f1 = n(448368),
    f2 = n(21299),
    f5 = n(538355),
    f4 = n(715628),
    f3 = n(752636),
    f6 = n(9842),
    f7 = n(589022),
    f8 = n(967198),
    f9 = n(863071),
    me = n(943444);
let mt = new Set(["*", "_", "~", "`", "[", "]", "(", ")"]),
    mn =
        /\[(?:[^[\]\n]|\[[^[\]\n]*\])+\]\([^\s)]+\)|<conjure:\/\/[A-Za-z0-9][^\s`>)]*>|conjure:\/\/[A-Za-z0-9](?:[^\s<>()[\]`"']*[^\s<>()[\]`"'.,!?;:])?/g;
function ml(e) {
    return null != e && e >= 127462 && e <= 127487;
}
function mr(e, t) {
    if (t <= 0) return;
    let n = e.charCodeAt(t - 1);
    if (n >= 56320 && n <= 57343 && t >= 2) {
        let l = e.charCodeAt(t - 2);
        if (l >= 55296 && l <= 56319) return (l - 55296) * 1024 + (n - 56320) + 65536;
    }
    return n;
}
function mi(e, t) {
    if (t <= 0 || t >= e.length) return !1;
    let n = e.charCodeAt(t - 1),
        l = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319 && l >= 56320 && l <= 57343) return !0;
    let r = mr(e, t),
        i = e.codePointAt(t);
    if (
        (null != i &&
            (8205 === i ||
                (i >= 65024 && i <= 65039) ||
                (i >= 127995 && i <= 127999) ||
                (i >= 768 && i <= 879) ||
                (i >= 8400 && i <= 8447) ||
                (i >= 65056 && i <= 65071) ||
                (i >= 917536 && i <= 917631))) ||
        8205 === r
    )
        return !0;
    if (ml(r) && ml(i)) {
        let n = 0,
            l = t;
        for (; n < 32 && ml(mr(e, l));) (n++, (l -= 2));
        return n % 2 == 1;
    }
    return !1;
}
function ma(e, t) {
    let { streaming: n } = t,
        l = (0, m.bG)([tA.Ay], () => tA.Ay.useReducedMotion),
        r = n && !l,
        [i, a] = o.useState(() => ({ target: e, length: e.length })),
        s = i;
    (s.target !== e &&
        (s = {
            target: e,
            length: r
                ? (function (e, t, n) {
                      let l = Math.min(Math.max(n, 0), e.length);
                      if (0 === l) return 0;
                      if (t.length >= l && t.startsWith(e.slice(0, l))) return l;
                      let r = Math.min(l, t.length),
                          i = 0;
                      for (; i < r && e.charCodeAt(i) === t.charCodeAt(i);) i++;
                      for (; i > 0 && mi(t, i);) i--;
                      return i;
                  })(s.target, e, s.length)
                : e.length,
        }),
        r || s.length === e.length || (s = { target: e, length: e.length }),
        s !== i && a(s));
    let u = r && s.length < e.length,
        c = o.useRef(s);
    o.useLayoutEffect(() => {
        c.current = s;
    });
    let d = o.useRef(0),
        f = o.useRef(0);
    (o.useEffect(() => {
        if (u)
            return (
                (f.current = 0),
                (d.current = requestAnimationFrame(function e(t) {
                    let n = 0 === f.current ? 32 : t - f.current;
                    if (n >= 32) {
                        f.current = t;
                        let e = c.current,
                            l = (function (e) {
                                let { target: t, revealed: n, elapsedMs: l } = e,
                                    r = Math.min(Math.max(n, 0), t.length),
                                    i = t.length - r;
                                if (i <= 0) return r;
                                if (i > 900) return t.length;
                                let a = Math.min(
                                        120,
                                        Math.max(1, Math.round(Math.max(0.16, i / 280) * Math.max(l, 0))),
                                    ),
                                    s = (function (e, t, n) {
                                        if (n >= e.length) return n;
                                        let l = n;
                                        for (; l > t + 1 && n - l < 12 && mt.has(e.charAt(l - 1));) l--;
                                        return mt.has(e.charAt(l - 1)) ? n : l;
                                    })(t, r, Math.min(t.length, r + a));
                                var u = (function (e, t) {
                                    if (t <= 0 || t >= e.length) return t;
                                    let n = Math.max(0, t - 200),
                                        l = Math.min(e.length, t + 200),
                                        r = e.slice(n, l);
                                    if (-1 === r.indexOf("[") && -1 === r.indexOf("conjure://")) return t;
                                    let i = t - n;
                                    mn.lastIndex = 0;
                                    let a = mn.exec(r);
                                    for (; null != a;) {
                                        let e = a.index,
                                            t = e + a[0].length;
                                        if (e >= i) break;
                                        if (i < t && t - e <= 200) return n + t;
                                        a = mn.exec(r);
                                    }
                                    return t;
                                })(t, s);
                                let o = u;
                                for (; o < t.length && o - u < 32 && mi(t, o);) o++;
                                return o;
                            })({ target: e.target, revealed: e.length, elapsedMs: n });
                        l !== e.length && a({ target: e.target, length: l });
                    }
                    d.current = requestAnimationFrame(e);
                })),
                () => cancelAnimationFrame(d.current)
            );
    }, [u]),
        o.useEffect(() => {
            if (u)
                return (
                    e(),
                    document.addEventListener("visibilitychange", e),
                    () => document.removeEventListener("visibilitychange", e)
                );
            function e() {
                if ("hidden" !== document.visibilityState) return;
                let { target: e } = c.current;
                a({ target: e, length: e.length });
            }
        }, [u]));
    let h = Math.min(s.length, e.length);
    return { text: h >= e.length ? e : e.slice(0, h), revealing: r && h < e.length };
}
var ms = n(890377),
    mu = n(92446),
    mo = n(957565),
    mc = n(180227);
function md(e) {
    let { groupStart: t, actions: n } = e;
    return 0 === n.length
        ? null
        : (0, u.jsx)("div", {
              className: d()(mc.QE, { [mc.Rn]: t }),
              children: (0, u.jsx)(rP.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          rP.qv,
                          { label: e.label, tooltipText: e.tooltip, icon: e.icon, onClick: e.onClick },
                          e.id,
                      ),
                  ),
              }),
          });
}
function mf(e) {
    return null == e
        ? []
        : [{ id: "reply", label: eg.intl.string(eg.t["5IEsGx"]), icon: db.ArrowAngleLeftUpIcon, onClick: e }];
}
function mm(e) {
    return mo.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eg.intl.string(eg.t.JrGD7E),
                  icon: rE.CopyIcon,
                  onClick: () => (0, mo.C)((0, f9.ON)(e)),
              },
          ]
        : [];
}
function mh(e) {
    let { content: t, groupStart: n, onQueuedAction: l, onReply: r } = e,
        i =
            null == l
                ? []
                : [
                      {
                          id: "steer",
                          label: eg.intl.string(ep.default.CXtLD2),
                          tooltip: eg.intl.string(ep.default.DOb1HM),
                          icon: ms.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eg.intl.string(ep.default.urZwpN),
                          icon: rp.XSmallIcon,
                          onClick: () => l("cancel"),
                      },
                  ];
    return (0, u.jsx)(md, { groupStart: n, actions: [...i, ...mf(r), ...mm(t)] });
}
function mp(e) {
    let { content: t, groupStart: n, onReply: l, onRestoreVersion: r, onViewTrace: i } = e,
        a =
            null == r
                ? []
                : [{ id: "restore-version", label: eg.intl.string(ep.default.H8Jfhu), icon: lz.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: mu.BugIcon, onClick: i }];
    return (0, u.jsx)(md, { groupStart: n, actions: [...mf(l), ...a, ...mm(t), ...s] });
}
var mg = n(767059);
let mx = (0, cG.createChannelRecord)({ id: "conjure-builder", type: e5.rbe.DM }),
    mv = {
        id: "conjure-conjure",
        username: "Conjure",
        global_name: "Conjure",
        discriminator: "0000",
        avatar: null,
        bot: !1,
    },
    mb = { ...mv, id: "0" };
function mj(e, t) {
    return null == e ? e : (0, u.jsx)("div", { className: d()(mc.Yq, { [mc.x1]: t }), children: e });
}
function my(e, t) {
    return null != e && e > 0 ? new Date(e).toISOString() : t;
}
let mw = { hideSimpleEmbedContent: !0, allowList: !0, allowHeading: !0, allowLinks: !0, previewLinkTarget: !0 };
function mk(e, t, n) {
    let l = o.useMemo(() => (0, sZ.aW)(e.content) || (0, f9.mU)(e.content) || (0, me.qG)(e.content), [e.content]),
        { content: r } = (0, f5.A)(l ? null : e, mw),
        i = o.useMemo(() => (l ? (0, fY.z2)(cc.U, e, mw).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: mx, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(fJ.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, f4.A)(a, i);
}
function mA(e) {
    let [t, n] = o.useState({ usernameProfile: !1, avatarProfile: !1 }),
        l = o.useCallback((e) => n((t) => ({ ...t, ...e })), []),
        r = o.useCallback(() => n({ usernameProfile: !1, avatarProfile: !1 }), []),
        i = (0, f2.m)(e, null, t.usernameProfile, l),
        a = (0, f2.Jo)(t.avatarProfile, l),
        s = (0, m.bG)([f8.A], () => f8.A.getGuildId()),
        c = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()),
        d = o.useCallback(
            (t) => {
                let n = r4.default.getUser(e.author.id) ?? e.author;
                return null == c ? null : (0, u.jsx)(f7.A, { ...t, user: n, currentUser: c, guildId: s ?? void 0 });
            },
            [c, s, e.author],
        );
    return {
        showAvatarPopout: t.avatarProfile,
        showUsernamePopout: t.usernameProfile,
        onClickAvatar: a,
        onClickUsername: i,
        onPopoutRequestClose: r,
        renderPopout: d,
        guildId: s ?? void 0,
    };
}
let mI = { formatInline: !0, allowGameMentions: !0 };
function mS(e) {
    let { baseMessage: t, referenced: n, isAssistantTarget: l = !1, selected: r, onJumpToReplied: i } = e,
        a = o.useMemo(() => "" !== n.content && ((0, sZ.aW)(n.content) || (0, f9.mU)(n.content)), [n.content]),
        { content: s } = (0, f5.A)(a ? null : n, mI),
        c = o.useMemo(() => {
            let e = "" === n.content ? null : a ? (0, fY.z2)(cc.U, n, mI).content : s;
            return null == r
                ? e
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsxs)("span", {
                              className: mc.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: mc.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 14,
                                      height: 14,
                                  }),
                                  r,
                              ],
                          }),
                          e,
                      ],
                  });
        }, [a, n, s, r]),
        { isReplyAuthorBlocked: d, isReplyAuthorIgnored: f } = (0, m.cf)(
            [i0.A],
            () => ({
                isReplyAuthorBlocked: !l && i0.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && i0.A.isIgnoredForMessage(n),
            }),
            [n, l],
        ),
        h = o.useMemo(() => (0, fZ.FT)(null, null), []),
        p = o.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        g = (0, fZ.X4)(l ? null : n),
        x = (0, fZ.X4)(t),
        v = mA(n),
        b = (0, u.jsx)(f1.A, {
            repliedAuthor: l ? p : g,
            baseAuthor: x,
            baseMessage: t,
            channel: mx,
            referencedMessage: { state: f6.a.LOADED, message: n },
            content: c,
            compact: !1,
            isReplyAuthorBlocked: d,
            isReplyAuthorIgnored: f,
            isReplySpineClickable: null != i,
            showReplySpine: !0,
            renderPopout: l ? void 0 : v.renderPopout,
            showAvatarPopout: !l && v.showAvatarPopout,
            showUsernamePopout: !l && v.showUsernamePopout,
            onClickAvatar: l ? void 0 : v.onClickAvatar,
            onClickUsername: l ? void 0 : v.onClickUsername,
            onClickReply: i,
            onPopoutRequestClose: l ? void 0 : v.onPopoutRequestClose,
        });
    return l
        ? (0, u.jsxs)("div", {
              className: mc.UP,
              children: [b, (0, u.jsx)("img", { className: mc._E, src: mg, alt: "" })],
          })
        : b;
}
function mC(e) {
    let t = e?.role === "assistant",
        n = (0, de.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : d_(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, fV.Ay)({ channelId: mx.id, content: i, author: t ? mb : n });
            return (0, fH.rh)({ ...a, id: e.id, timestamp: my(e.createdAt, a.timestamp), state: e5.cmJ.SENT });
        }, [e, l, n, t]),
        selected: l?.label,
        isAssistantTarget: t,
    };
}
function mN(e) {
    let { message: t, author: n } = e,
        l = mA(t);
    return (0, u.jsx)(f0.Ay, {
        message: t,
        channel: mx,
        author: n,
        guildId: l.guildId,
        subscribeToGroupId: t.id,
        renderPopout: l.renderPopout,
        showAvatarPopout: l.showAvatarPopout,
        showUsernamePopout: l.showUsernamePopout,
        onClickAvatar: l.onClickAvatar,
        onClickUsername: l.onClickUsername,
        onPopoutRequestClose: l.onPopoutRequestClose,
    });
}
function mE(e) {
    let {
            content: t,
            createdAt: n,
            userId: l,
            accessories: r,
            groupStart: i,
            replyTo: a,
            onJumpToReplied: s,
            onQueuedAction: c,
            onReply: d,
        } = e,
        f = (0, de.vm)(l),
        m = o.useMemo(() => (0, fZ.FT)(f, null), [f]),
        { referenced: h, selected: p, isAssistantTarget: g } = mC(a),
        x = o.useMemo(() => d_(t), [t]),
        v = x?.body ?? t,
        b = (0, c6.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: mx.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, fV.Ay)({ channelId: mx.id, content: v, author: f });
            return (0, fH.rh)({
                ...e,
                timestamp: my(n, e.timestamp),
                state: e5.cmJ.SENT,
                ...(null != j ? { type: e5.lAJ.REPLY, message_reference: j } : {}),
            });
        }, [v, f, n, j]);
    return null == y
        ? null
        : (0, u.jsx)(
              m_,
              {
                  message: y,
                  author: m,
                  content: v,
                  selected: x?.label,
                  referenced: h,
                  replySelected: p,
                  isAssistantReplyTarget: g,
                  onJumpToReplied: s,
                  accessories: r,
                  groupStart: i,
                  onQueuedAction: c,
                  onReply: d,
              },
              b,
          );
}
function m_(e) {
    let {
            message: t,
            author: n,
            content: l,
            selected: r,
            referenced: i,
            replySelected: a,
            isAssistantReplyTarget: s,
            onJumpToReplied: o,
            accessories: c,
            groupStart: d = !0,
            onQueuedAction: f,
            onReply: m,
        } = e,
        h = mk(t, l);
    return (0, u.jsx)(fQ.A, {
        className: mc.yE,
        author: n,
        childrenRepliedMessage:
            null == i
                ? null
                : (0, u.jsx)(mS, {
                      baseMessage: t,
                      referenced: i,
                      isAssistantTarget: s,
                      selected: a,
                      onJumpToReplied: o,
                  }),
        childrenHeader: d || null != i ? (0, u.jsx)(mN, { message: t, author: n }) : void 0,
        childrenMessageContent:
            null == r
                ? h
                : (0, u.jsxs)("div", {
                      className: mc.zq,
                      children: [
                          (0, u.jsxs)("span", {
                              className: mc.GV,
                              children: [
                                  (0, u.jsx)(y.ExperimentalDirectSelectIcon, {
                                      className: mc.Rj,
                                      color: "currentColor",
                                      size: "custom",
                                      width: 16,
                                      height: 16,
                                  }),
                                  r,
                              ],
                          }),
                          (0, u.jsx)("span", { className: mc.WO, children: h }),
                      ],
                  }),
        childrenAccessories: mj(c, "" !== l),
        childrenButtons: (0, u.jsx)(mh, { content: l, groupStart: d || null != i, onQueuedAction: f, onReply: m }),
    });
}
function mM(e) {
    let {
            content: t,
            createdAt: n,
            accessories: l,
            replyTo: r,
            onJumpToReplied: i,
            groupStart: a = !0,
            streaming: s = !1,
            buttons: c,
        } = e,
        { text: d, revealing: f } = ma(t, { streaming: (0, m.bG)([t8.A], () => s && t8.A.isFocused(), [s]) }),
        h = o.useMemo(() => (0, fZ.FT)(null, null), []),
        p = o.useMemo(() => ({ ...h, nick: "Conjure", colorString: "var(--text-brand)" }), [h]),
        { referenced: g, selected: x, isAssistantTarget: v } = mC(r),
        b = o.useMemo(() => (null == r ? void 0 : { channel_id: mx.id, message_id: r.id }), [r]),
        [j] = o.useState(() => (0, fV.Ay)({ channelId: mx.id, content: "", author: mv })),
        y = o.useMemo(
            () =>
                (0, fH.rh)({
                    ...j,
                    timestamp: my(n, j.timestamp),
                    state: e5.cmJ.SENT,
                    ...(null != b ? { type: e5.lAJ.REPLY, message_reference: b } : {}),
                }),
            [j, n, b],
        ),
        w = o.useMemo(() => y.set("content", d), [y, d]),
        k = o.useMemo(
            () => (0, f3.A)({ message: y, channel: mx, author: p, guildId: void 0, isGroupStart: a }),
            [y, p, a],
        ),
        A = mk(w, d, mc.OS);
    return (0, u.jsxs)("div", {
        className: mc.$4,
        "data-replying": null != g ? "true" : void 0,
        "data-conjure-revealing": f ? "true" : void 0,
        children: [
            (0, u.jsx)(fQ.A, {
                className: mc.yE,
                author: p,
                childrenRepliedMessage:
                    null == g
                        ? null
                        : (0, u.jsx)(mS, {
                              baseMessage: y,
                              referenced: g,
                              isAssistantTarget: v,
                              selected: x,
                              onJumpToReplied: i,
                          }),
                childrenHeader: k,
                childrenMessageContent: A,
                childrenAccessories: mj(l, "" !== d),
                disableInteraction: !0,
            }),
            c,
            a ? (0, u.jsx)("img", { className: mc.st, src: mg, alt: "" }) : null,
        ],
    });
}
var mP = n(981879);
function mR(e) {
    let { messageId: t, reaction: n } = e,
        l = o.useMemo(
            () =>
                (0, fH.rh)(
                    { ...(0, fV.Ay)({ channelId: mx.id, content: "" }), id: `conjure:${t}`, state: e5.cmJ.SENT },
                    {
                        reactions: [
                            {
                                emoji: { id: n.emojiId, name: n.emoji, animated: !0 === n.animated },
                                me: !1,
                                me_burst: !1,
                                count: 1,
                                burst_count: 0,
                            },
                        ],
                    },
                ),
            [t, n],
        );
    return (
        o.useEffect(() => {
            let e = { id: n.emojiId, name: n.emoji };
            function t() {
                (tu.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: mx.id,
                    messageId: l.id,
                    users: [mv],
                    emoji: e,
                    reactionType: fK.v6.NORMAL,
                }),
                    tu.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: mx.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: fK.v6.NORMAL,
                    }));
            }
            return (
                t(),
                tu.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    tu.h.unsubscribe("CONNECTION_OPEN", t);
                }
            );
        }, [l.id, n.emojiId, n.emoji]),
        (0, u.jsx)("div", {
            className: mP.H,
            children: (0, u.jsx)(fX.A, {
                message: l,
                channel: mx,
                disableReactionCreates: !0,
                disableReactionUpdates: !0,
                useChatFontScaling: !0,
                showTooltipWhenReadOnly: !0,
            }),
        })
    );
}
n(775443);
var mT = n(990779),
    mL = n(155899);
function mD(e) {
    let { onSelect: t, onClose: n = nQ.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, u.jsx)(nk.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(nA.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(nA.Dr, {
                          id: "reply",
                          label: eg.intl.string(eg.t["5IEsGx"]),
                          icon: db.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(nA.Dr, {
                          id: "restore-version",
                          label: eg.intl.string(ep.default.H8Jfhu),
                          icon: lz.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(nA.Dr, { id: "view-trace", label: "View Trace", icon: mu.BugIcon, action: i })
                    : null,
            ],
        }),
    });
}
function mF(e) {
    let t,
        {
            row: n,
            projectId: l,
            highlighted: r = !1,
            replying: i = !1,
            replyTo: a,
            onJumpTo: s,
            onReply: o,
            planVersion: c,
            pickedIdeaIds: d,
            secretRequestAwaiting: f,
            secretRequestStatus: h,
            isNewest: p = !1,
            onPickIdea: g,
            onApprovePlan: x,
            onRestoreVersion: v,
            onCardReply: b,
        } = e,
        j = n.message,
        y =
            null != v
                ? "assistant" !== j.role || null == j.sourceSha
                    ? null
                    : {
                          sha: j.sourceSha,
                          authorName: "",
                          authorEmail: "",
                          authoredAt: new Date(j.created_at).toISOString(),
                          subject: j.content,
                      }
                : null,
        w = null != y && null != v ? () => mO(y, v) : void 0,
        k =
            ((t =
                eI() && "assistant" === j.role && (0, tN.BL)(j)
                    ? (j.turn_id ?? j.steps.find((e) => null != e.turn_id)?.turn_id ?? j.id.replace(/^turn:/, ""))
                    : null),
            (0, m.bG)(
                [mT.A],
                () => {
                    let e =
                        null == t
                            ? null
                            : mT.A.getTimingTraces(l).findLast((e) => {
                                  let { name: n, spans: l } = e;
                                  return "turn" === n && l.find((e) => null == e.parent)?.attrs?.turn_id === t;
                              });
                    return null == e || e.live ? null : e.id;
                },
                [l, t],
            )),
        A =
            null != k
                ? () =>
                      (function (e, t) {
                          for (let n of ((ew = { projectId: e, traceId: t }), [...ey])) n(e);
                      })(l, k)
                : void 0,
        I = null != o && fL(j, n.content) ? () => o(fD(j, "" !== n.content ? n.content : void 0)) : void 0,
        S = fT(j),
        C = a?.id ?? j.in_reply_to,
        N = j.restoreProposal;
    return (0, u.jsx)(dY, {
        rowKey: n.key,
        role: "assistant",
        anchorId: S,
        highlighted: r,
        replying: i,
        continuation: !n.groupStart,
        onContextMenu:
            null != I || null != w || null != A
                ? (e) => {
                      var t, n, l, r;
                      return (
                          (t = e),
                          (n = I),
                          (l = w),
                          (r = A),
                          void (0, nQ.jA)(t, (e) =>
                              (0, u.jsx)(mD, { ...e, onReply: n, onRestoreVersion: l, onViewTrace: r }),
                          )
                      );
                  }
                : void 0,
        children: (0, u.jsx)(mM, {
            groupStart: n.groupStart,
            buttons: (0, u.jsx)(mp, {
                groupStart: n.groupStart,
                content: n.content,
                onReply: I,
                onRestoreVersion: w,
                onViewTrace: A,
            }),
            content: n.content,
            createdAt: j.created_at,
            replyTo: a,
            onJumpToReplied: null != C && null != s ? () => s(C) : void 0,
            accessories: (0, u.jsx)(cm, {
                projectId: l,
                steps: j.steps,
                content: "",
                proposal: j.proposal,
                planVersion: c,
                interrupted: !0 === j.interrupted,
                hoistedProse: !0,
                hoistedAttachmentsHost: n.attachmentsHost,
                sideReply: n.sideReply,
                sideReplyAcknowledges: j.acknowledges,
                active: n.active,
                ideas: n.active ? void 0 : j.ideas,
                pickedIdeaIds: null == j.ideas ? void 0 : d,
                attachments: j.attachments,
                secretRequest: n.active ? void 0 : j.secretRequest,
                secretRequestId: j.render_id,
                secretRequestAwaiting: f,
                secretRequestStatus: h,
                settingsRequest: n.active ? void 0 : j.settingsRequest,
                settingsAskId: j.id,
                publishCta: n.active ? null : j.publishCta,
                onPickIdea: g,
                onApprovePlan: x,
                restoreProposal: N,
                publishScheduleProposal: j.publishScheduleProposal,
                publishScheduleProposalCurrent: p,
                serverChange: n.active ? void 0 : j.serverChange,
                serverChangeCurrent: p,
                discordAccessRequest: n.active ? void 0 : j.discordAccessRequest,
                discordAccessRequestCurrent: p,
                onCardReply: b,
                onRestoreProposal:
                    null != N && null != v && p
                        ? () =>
                              mO(
                                  {
                                      sha: N.sha,
                                      authorName: "",
                                      authorEmail: "",
                                      authoredAt: N.authored_at,
                                      subject: N.subject,
                                  },
                                  v,
                              )
                        : void 0,
            }),
        }),
    });
}
function mO(e, t) {
    (0, mL.F)({ onConfirm: () => t(e) });
}
var mq = n(288539),
    mG = n(677683),
    mU = n(677690),
    m$ = n(159711);
function mB(e) {
    let t,
        n,
        { projectId: l } = e,
        { outcome: r, pinnedName: i } =
            ((t = (0, m.bG)([mG.A], () => mG.A.getOutcome(l))),
            (n = (0, m.bG)(
                [t7.A, r4.default, i0.A],
                () => {
                    let e = t?.status === "pinned" ? t7.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, iJ.m1)(e, r4.default, i0.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eg.intl.string(ep.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(ip, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: m$.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eg.intl.formatToPlainString(ep.default.gKe6Lw, { channelName: i ?? "" })
                          : eg.intl.string(ep.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(ip, { title: a, children: (0, u.jsx)(mz, { projectId: l }) });
}
function mz(e) {
    let { projectId: t } = e,
        {
            guildId: n,
            channels: l,
            selected: r,
            setPicked: i,
            pinning: a,
            failed: s,
            pin: c,
            skip: d,
        } = (function (e) {
            var t;
            let n = (0, m.bG)([eJ.Ay], () => eJ.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, m.yK)(
                        [aE.A, eQ.A],
                        () =>
                            null == t
                                ? []
                                : aE.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === e5.rbe.GUILD_VOICE && eQ.A.can(e5.xBc.MANAGE_CHANNELS, e),
                                      ),
                        [t],
                    )),
                [r, i] = o.useState(null),
                [a, s] = o.useState(!1),
                [u, c] = o.useState(!1),
                d = l.find((e) => e.id === r) ?? null,
                f = n?.application_id,
                h = o.useCallback(async () => {
                    if (null == d || null == f) return;
                    (s(!0), c(!1));
                    let t = await (0, mU.pk)(d.id, f);
                    (s(!1), t ? (0, mU.tg)(e, { status: "pinned", channelId: d.id }) : c(!0));
                }, [f, e, d]),
                p = o.useCallback(() => (0, mU.tg)(e, { status: "skipped" }), [e]);
            return {
                guildId: n?.guild_id ?? null,
                channels: l,
                selected: d,
                setPicked: i,
                pinning: a,
                failed: u,
                pin: h,
                skip: p,
            };
        })(t),
        f = (0, ak.A)(n, "voice"),
        h = o.useMemo(() => {
            let e = new Set(l.map((e) => e.id));
            return (f ?? []).filter((t) => e.has(t.value));
        }, [l, f]);
    return (0, u.jsx)("div", {
        className: m$.r,
        children: (0, u.jsxs)(iK.B, {
            gap: 12,
            children: [
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    children: eg.intl.string(ep.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, u.jsx)(iz.Z, {
                          selectionMode: "single",
                          label: eg.intl.string(ep.default.peOi1H),
                          placeholder: eg.intl.string(ep.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => i(e),
                          errorMessage: s ? eg.intl.string(ep.default.d7EeAm) : void 0,
                          disabled: a,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eg.intl.string(ep.default.JVUsIY),
                      }),
                (0, u.jsxs)("div", {
                    className: m$.o,
                    children: [
                        (0, u.jsx)(A.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eg.intl.string(ep.default.Iw0l8o),
                            disabled: a,
                            onClick: d,
                        }),
                        h.length > 0
                            ? (0, u.jsx)(A.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eg.intl.string(ep.default.FYI3qr),
                                  disabled: null == r,
                                  loading: a,
                                  onClick: c,
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
var mW = n(504972);
function mK(e, t, n) {
    return (0, u.jsx)(mq.A, { userId: e, content: `@${t}` }, n);
}
function mH(e) {
    let { items: t } = e;
    return (0, u.jsx)("ul", {
        className: mW.e,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: mW.y,
                    children: (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: e }),
                },
                t,
            ),
        ),
    });
}
function mV(e) {
    var t;
    let { projectId: n, askId: l, event: r, canSend: i = !1 } = e,
        a = (function (e, t, n) {
            let l = t.actor_user_id;
            o.useEffect(() => {
                (0, de.Y_)(l);
            }, [l]);
            let r = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l]),
                i = (0, r3.tx)(r),
                a = fU(e),
                s =
                    (0, m.bG)([eZ.A], () => (null == t.guild_id ? null : eZ.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eg.intl.string(ep.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, m.bG)([eZ.A], () => (null == u ? null : eZ.A.getGuild(u)?.name), [u]),
                d = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != u) {
                        let e = c ?? t.moved_to_guild_name ?? eg.intl.string(ep.default.R1tPlP);
                        return null == d
                            ? eg.intl.format(ep.default.NVM0sD, { app: a, server: s, newServer: e })
                            : eg.intl.format(ep.default["/hlliy"], { app: a, server: s, newServer: e, ...d });
                    }
                    return null == d
                        ? eg.intl.format(ep.default.Lwsrhg, { app: a, server: s })
                        : eg.intl.format(ep.default.qqePfT, { app: a, server: s, ...d });
                case "bot_removed":
                    return null == d
                        ? eg.intl.format(ep.default.mT7EQG, { app: a, server: s })
                        : eg.intl.format(ep.default["lA/crI"], { app: a, server: s, ...d });
                case "preview_bot_removed":
                    return null == d
                        ? eg.intl.format(ep.default["4LVIeo"], { app: a, server: s })
                        : eg.intl.format(ep.default.YJOV6D, { app: a, server: s, ...d });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == d
                        ? eg.intl.format(ep.default["4VQfid"], { channel: e, server: s })
                        : eg.intl.format(ep.default.RlMIJN, { channel: e, server: s, ...d });
                }
                case "remixed":
                    if ("personal_to_server" === t.conversion)
                        return eg.intl.format(ep.default.JWCfwt, { source: t.source_name });
                    if ("server_to_personal" === t.conversion)
                        return eg.intl.format(ep.default.sdBqx4, { source: t.source_name });
                    return eg.intl.format(ep.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eg.intl.string(ep.default.UGAfl9);
                case "upstream_update_notice":
                    if ("template" === t.source_kind)
                        return null != t.source_name
                            ? eg.intl.format(ep.default.hXeAmx, { source: t.source_name })
                            : eg.intl.string(ep.default.bIEt1i);
                    if (!0 === t.auto_applied)
                        return null != t.source_name
                            ? eg.intl.format(ep.default.q2etFp, { source: t.source_name })
                            : eg.intl.string(ep.default["ra+sQs"]);
                    return null != t.source_name
                        ? eg.intl.format(ep.default["NJZ6X+"], { source: t.source_name })
                        : eg.intl.string(ep.default.BEgrH8);
                case "staff_notice":
                    return t.message;
            }
        })(n, r, mK),
        s = fa(n, r, l),
        c = (0, m.bG)([a8.A], () => null != a8.A.getCopy(n), [n]),
        d = o.useCallback(() => {
            (0, eb.dv)(n, eg.intl.string(ep.default.IzTY5k), void 0, { inReplyTo: l });
        }, [l, n]);
    if ("voice_channel_pin" === r.type) return (0, u.jsx)(mB, { projectId: n });
    if ("upstream_update_notice" === r.type)
        return (0, u.jsxs)(iK.B, {
            gap: 8,
            align: "start",
            children: [
                (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                (0, u.jsx)(mH, { items: r.summary }),
                !0 === r.auto_applied
                    ? null
                    : (0, u.jsx)(A.$, {
                          variant: "secondary",
                          size: "sm",
                          text: eg.intl.string(ep.default.jNjtpQ),
                          disabled: !i,
                          onClick: d,
                      }),
            ],
        });
    let f =
            "remixed" === r.type
                ? ((t = !0 === r.copy || c),
                  null != r.conversion
                      ? []
                      : t
                        ? [
                              eg.intl.format(ep.default.YNr0YO, {}),
                              eg.intl.format(ep.default["9BOi1s"], {}),
                              eg.intl.format(ep.default.BjYCsY, {}),
                          ]
                        : [eg.intl.format(ep.default.s8PIYh, {}), eg.intl.format(ep.default.TQN0MY, {})])
                : [],
        h =
            "remixed" === r.type && f.length > 0
                ? (0, u.jsxs)(iK.B, {
                      gap: 8,
                      children: [
                          (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a }),
                          (0, u.jsx)(mH, { items: f }),
                      ],
                  })
                : (0, u.jsx)(k.E, { variant: "body-md/normal", color: "text-default", children: a });
    return null == s
        ? h
        : (0, u.jsxs)(iK.B, {
              gap: 8,
              children: [h, (0, u.jsx)(co, { projectId: n, kind: "settings", request: s.request, askId: l })],
          });
}
let mX = o.memo(
        function (e) {
            var t;
            let { row: n, projectId: l, highlighted: r, replying: i = !1, currentUserId: a, ...s } = e,
                o = n.message,
                c =
                    ((t = "user" === n.kind ? o.id : null),
                    iN.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
            switch (n.kind) {
                case "user": {
                    let e = (0, sZ.DW)(o.attachments, o.content),
                        t = null != e && e.length > 0 ? e : null,
                        d = o.in_reply_to,
                        f = null != s.onReply && fL(o) ? () => s.onReply?.(fD(o)) : void 0;
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "user",
                        anchorId: o.id,
                        highlighted: r,
                        replying: i,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(mE, {
                            groupStart: n.groupStart,
                            content: o.content,
                            createdAt: o.created_at,
                            userId: o.user_id,
                            replyTo: s.replyTo,
                            onJumpToReplied: null != d && null != s.onJumpTo ? () => s.onJumpTo?.(d) : void 0,
                            onReply: f,
                            accessories:
                                null != t || null != c || null != o.agentReaction
                                    ? (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              null != t ? (0, u.jsx)(rZ, { projectId: l, attachments: t }) : null,
                                              null != c ? (0, u.jsx)(cA, { send: c }) : null,
                                              null != o.agentReaction
                                                  ? (0, u.jsx)(mR, { messageId: o.id, reaction: o.agentReaction })
                                                  : null,
                                          ],
                                      })
                                    : void 0,
                            onQueuedAction: sJ(l, o, a),
                        }),
                    });
                }
                case "prose": {
                    let { replyTo: e, onJumpTo: t } = s;
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(mM, {
                            groupStart: n.groupStart,
                            content: n.content,
                            streaming: n.streaming,
                            replyTo: e,
                            onJumpToReplied: null != e && null != t ? () => t(e.id) : void 0,
                            createdAt: o.created_at,
                            accessories:
                                n.hostsAttachments && null != o.attachments
                                    ? (0, u.jsx)(rZ, { projectId: l, attachments: o.attachments })
                                    : void 0,
                        }),
                    });
                }
                case "activity":
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(cf, {
                            projectId: l,
                            steps: o.steps,
                            segment: n.segment,
                            active: n.active,
                            closed: n.closed,
                            segmentDurationMs: n.segmentDurationMs,
                            reportsDuration: n.reportsDuration,
                            hostsChecklist: n.hostsChecklist,
                            turnActive: n.turnActive,
                            checklistSuperseded: n.checklistSuperseded,
                            durationMs: null != o.finished_at ? o.finished_at - o.created_at : void 0,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "publishNotice":
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(mM, {
                            groupStart: n.groupStart,
                            content: null == o.publishNotice ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.publishNotice
                                    ? void 0
                                    : (0, u.jsx)(fz, { projectId: l, notice: o.publishNotice }),
                        }),
                    });
                case "projectEvent":
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        anchorId: o.id,
                        highlighted: r,
                        continuation: !n.groupStart,
                        children: (0, u.jsx)(mM, {
                            groupStart: n.groupStart,
                            content: null == o.projectEvent ? o.content : "",
                            createdAt: o.created_at,
                            accessories:
                                null == o.projectEvent
                                    ? void 0
                                    : (0, u.jsx)(mV, {
                                          projectId: l,
                                          askId: o.id,
                                          event: o.projectEvent,
                                          canSend: null != s.onCardReply,
                                      }),
                        }),
                    });
                case "interrupted":
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(cf, { projectId: l, interrupted: !0, steps: o.steps }),
                    });
                case "legacyTodos":
                    return (0, u.jsx)(dY, {
                        rowKey: n.key,
                        role: "assistant",
                        children: (0, u.jsx)(cf, {
                            projectId: l,
                            steps: mY,
                            active: !1,
                            checklistSuperseded: n.checklistSuperseded,
                            todos: o.todos,
                            provisionalTodo: o.provisionalTodo,
                        }),
                    });
                case "closing":
                    return (0, u.jsx)(mF, { row: n, projectId: l, highlighted: r, replying: i, ...s });
            }
        },
        function (e, t) {
            return (
                (0, fF.A)(e, t, ["row", "replyTo", "planVersion", "pickedIdeaIds"]) &&
                (0, fF.A)(e.row, t.row, ["message"]) &&
                e.row.kind === t.row.kind &&
                (function (e, t, n) {
                    if (t === n) return !0;
                    switch (e) {
                        case "user":
                            return (
                                t.id === n.id &&
                                t.content === n.content &&
                                t.created_at === n.created_at &&
                                t.user_id === n.user_id &&
                                t.in_reply_to === n.in_reply_to &&
                                t.agentReaction === n.agentReaction &&
                                t.attachments === n.attachments &&
                                t.disposition === n.disposition
                            );
                        case "prose":
                            return t.created_at === n.created_at && t.attachments === n.attachments;
                        case "publishNotice":
                            return (
                                t.content === n.content &&
                                t.created_at === n.created_at &&
                                t.publishNotice === n.publishNotice
                            );
                        case "projectEvent":
                            return (
                                t.content === n.content &&
                                t.created_at === n.created_at &&
                                t.projectEvent === n.projectEvent
                            );
                        default:
                            return !1;
                    }
                })(e.row.kind, e.row.message, t.row.message) &&
                (0, fF.A)(e.replyTo, t.replyTo) &&
                (0, fF.A)(e.planVersion, t.planVersion) &&
                (function (e, t) {
                    if (e === t) return !0;
                    if (null == e || null == t || e.size !== t.size) return !1;
                    for (let n of e) if (!t.has(n)) return !1;
                    return !0;
                })(e.pickedIdeaIds, t.pickedIdeaIds)
            );
        },
    ),
    mY = [],
    mZ = /^\s*sandbox operation\s+\S+\s+was interrupted\b/i,
    mQ = new WeakMap();
function mJ(e, t, n) {
    let l = Math.max(0, Math.min(e.length, n)),
        r = Math.max(0, Math.min(l, t));
    return { start: r, end: l, startKey: e[r] ?? null, endKey: l >= e.length ? null : (e[l - 1] ?? null) };
}
function m0(e, t, n) {
    if (null == t) return n;
    let l = e.indexOf(t);
    return -1 === l ? n : l;
}
let m1 = ["wheel", "touchstart", "pointerdown", "keydown"];
function m2(e) {
    let t = e?.querySelectorAll("[data-conjure-plan-card]"),
        n = t?.[t.length - 1]?.closest("[data-conjure-row-key]") ?? null;
    if (null == n) return null;
    let l = n.dataset.conjureRowKey ?? "",
        r = l.endsWith(":closing") ? l.slice(0, -7) : "",
        i = n.previousElementSibling;
    return "" !== r &&
        (0, lN.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let m5 = o.memo(function (e) {
    let {
            projectId: t,
            messages: n,
            emptyState: l,
            onPickIdea: r,
            onAskForIdeas: i,
            draftHasText: a,
            onApprovePlan: s,
            liveClarificationId: c,
            onRestoreVersion: f,
            onCardReply: h,
            replyingToId: p,
            onReply: g,
            scrollerRef: x,
            stickToBottomRef: v,
            pinned: b,
            onUnpin: j,
            onPinToBottom: y,
            onScrollToBottom: w,
            handleRef: A,
            onShowsLatestChange: I,
        } = e,
        S = o.useRef(null),
        [C, N] = o.useState(null),
        E = o.useCallback((e) => {
            ((S.current = e), N(e));
        }, []),
        [_, M] = o.useState(null),
        P = o.useRef(0);
    o.useEffect(() => () => window.clearTimeout(P.current), []);
    let R = o.useCallback((e) => {
            (M(e), window.clearTimeout(P.current), (P.current = window.setTimeout(() => M(null), 1600)));
        }, []),
        T = (0, m.bG)([ta.A], () => ta.A.getPublishStatus(t)),
        L = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
        D = o.useMemo(() => {
            let e;
            return (function (e, t) {
                let n = [],
                    l = (function (e) {
                        let t = new Set(),
                            n = !1;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            null != r &&
                                null !=
                                    (function (e) {
                                        if ("assistant" !== e.role) return null;
                                        let t = (0, rx.lt)(e.steps);
                                        return null != t ? t : null != e.todos && e.todos.length > 0 ? e.todos : null;
                                    })(r) &&
                                (n && t.add(r.render_id), (n = !0));
                        }
                        return t;
                    })(e);
                for (let r of e) {
                    let e = l.has(r.render_id),
                        i = null != r.clarification && r.clarification.id === t,
                        a = mQ.get(r);
                    if (null != a && a.superseded === e && a.liveCard === i) {
                        n.push(...a.planned);
                        continue;
                    }
                    let s = (function (e, t, n) {
                        let l = [];
                        function r(e, t) {
                            l.push({ row: e, groupable: { key: e.key, ...t } });
                        }
                        if ("user" === e.role)
                            return (
                                (0, tN.ST)(e) ||
                                    r(
                                        { kind: "user", key: e.render_id, message: e, groupStart: !1 },
                                        {
                                            actor: "user",
                                            authorId: e.user_id,
                                            boundary: void 0,
                                            separate: null != e.in_reply_to,
                                        },
                                    ),
                                l
                            );
                        if ("publish_notice" === e.kind) {
                            let t = `${e.render_id}:publish`;
                            return (
                                r(
                                    { kind: "publishNotice", key: t, message: e, groupStart: !1 },
                                    { actor: "assistant", boundary: t },
                                ),
                                l
                            );
                        }
                        if ("project_event" === e.kind) {
                            let t = `${e.render_id}:projectEvent`;
                            return (
                                r(
                                    { kind: "projectEvent", key: t, message: e, groupStart: !1 },
                                    { actor: "assistant", boundary: t },
                                ),
                                l
                            );
                        }
                        let i = !(0, tN.BL)(e),
                            a = s4({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, rx.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, rx.CT)(u, { turnActive: i }),
                            d = u.at(-1)?.index,
                            f = !1;
                        for (let n of u) {
                            if (null != n.prose && mZ.test(n.prose.content)) f = !0;
                            else if (null != n.prose && n.prose.key !== a.replyKey) {
                                let t = `${e.render_id}:${n.key}`;
                                r(
                                    {
                                        kind: "prose",
                                        proseKey: n.prose.key,
                                        key: t,
                                        message: e,
                                        groupStart: !1,
                                        content: n.prose.content,
                                        hostsAttachments:
                                            "streamed" === a.attachmentsHost &&
                                            n.prose.key === s &&
                                            null != e.attachments,
                                        streaming: i && n.index === d && !n.hasWork,
                                    },
                                    { actor: "assistant", boundary: t },
                                );
                            }
                            (n.hasWork || n.hasTodos) &&
                                r(
                                    {
                                        kind: "activity",
                                        key: `${e.render_id}:work-${n.index}`,
                                        message: e,
                                        groupStart: !1,
                                        segment: n.index,
                                        active: n.index === c,
                                        closed: n.index !== c,
                                        ...(null != n.durationMs ? { segmentDurationMs: n.durationMs } : {}),
                                        reportsDuration: n.index === o,
                                        hostsChecklist: n.hasTodos,
                                        turnActive: rv(e),
                                        checklistSuperseded: n.hasTodos && t,
                                    },
                                    { actor: null, boundary: void 0 },
                                );
                        }
                        let m = mZ.test(e.content ?? "");
                        if (
                            (!0 === e.interrupted || f || m
                                ? r(
                                      {
                                          kind: "interrupted",
                                          key: `${e.render_id}:interrupted`,
                                          message: e,
                                          groupStart: !1,
                                      },
                                      { actor: null, boundary: void 0 },
                                  )
                                : u.every((e) => !e.hasTodos) &&
                                  (e.todos?.length ?? 0) > 0 &&
                                  r(
                                      {
                                          kind: "legacyTodos",
                                          key: `${e.render_id}:todos`,
                                          message: e,
                                          groupStart: !1,
                                          checklistSuperseded: t,
                                      },
                                      { actor: null, boundary: void 0 },
                                  ),
                            (a.showsClosingMessage && !m) ||
                                null != e.proposal ||
                                (null != e.clarification && !n) ||
                                null != e.restoreProposal ||
                                null != e.publishScheduleProposal ||
                                (!i &&
                                    (null != e.ideas ||
                                        null != e.publishCta ||
                                        null != e.secretRequest ||
                                        null != e.settingsRequest ||
                                        null != e.serverChange ||
                                        null != e.discordAccessRequest)) ||
                                "standalone" === a.attachmentsHost)
                        ) {
                            let t = `${e.render_id}:closing`;
                            r(
                                {
                                    kind: "closing",
                                    proseKey: a.replyKey,
                                    key: t,
                                    message: e,
                                    groupStart: !1,
                                    active: i,
                                    attachmentsHost: a.attachmentsHost,
                                    content: a.closingContent,
                                    sideReply: "side_reply" === e.kind && null == e.in_reply_to,
                                },
                                {
                                    actor: "assistant",
                                    boundary: t,
                                    separate: null != e.proposal || null != e.clarification || "side_reply" === e.kind,
                                },
                            );
                        }
                        return l;
                    })(r, e, i);
                    (mQ.set(r, { superseded: e, liveCard: i, planned: s }), n.push(...s));
                }
                let r = (function (e) {
                    let t,
                        n,
                        l = [],
                        r = null,
                        i = !1,
                        a = !1;
                    for (let s of e) {
                        if (null == s.actor) {
                            (l.push(!1), (r = null), (t = void 0), (i = !1), (a = !1), (n = void 0));
                            continue;
                        }
                        let e = !i || r !== s.actor || t !== s.authorId || s.boundary !== n || !0 === s.separate || a;
                        (e && ((r = s.actor), (t = s.authorId), (i = !0), (a = !0 === s.separate), (n = s.boundary)),
                            l.push(e));
                    }
                    return l;
                })(n.map((e) => e.groupable));
                return n.map((e, t) => ({ ...e.row, groupStart: r[t] ?? !0 }));
            })(
                ((e = (function (e, t) {
                    for (let n = e.length - 1; n >= 0; n--) {
                        let l = e[n].publishCta;
                        if (null != l) return o_(l, t) ? e[n].id : null;
                    }
                    return null;
                })(n, T)),
                n.every((t) => null == t.publishCta || t.id === e)
                    ? n
                    : n.map((t) => {
                          if (null == t.publishCta || t.id === e) return t;
                          let n = oP.get(t);
                          return (null == n && ((n = { ...t, publishCta: null }), oP.set(t, n)), n);
                      })),
                c,
            );
        }, [n, T, c]),
        F = o.useMemo(() => D.map((e) => e.key), [D]),
        [O, q] = o.useState(null),
        G = (function (e, t, n) {
            if (null == t) return mJ(e, e.length - 60, e.length);
            let l = null == t.endKey,
                r = l ? e.length : m0(e, t.endKey, t.end - 1) + 1,
                i = m0(e, t.startKey, t.start);
            return (l && n && r - i > 120 && (i = r - 60), mJ(e, i, r));
        })(F, O, b),
        U = o.useRef(G),
        $ = o.useRef(F),
        B = o.useRef(D),
        z = o.useRef(null),
        W = o.useRef(null),
        [K] = o.useState(() => (0, dz.eg)(t)),
        H = o.useRef(new Set(K ? F : [])),
        V = o.useRef(null),
        X = o.useRef(!1),
        Y = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = X.current ? m2(S.current) : null;
            if (null == e || null == t) return;
            let n = new DOMMatrixReadOnly(getComputedStyle(t).transform).m42,
                l = t.getBoundingClientRect().top - n - e.getBoundingClientRect().top - 8;
            Math.abs(l) >= 1 && (e.scrollTop += l);
        }, [x]);
    o.useLayoutEffect(() => {
        let e = x.current?.getScrollerNode();
        if (null == e || null == C) return;
        let t = () => {
            X.current = !1;
        };
        for (let n of m1) e.addEventListener(n, t, { passive: !0 });
        return () => {
            for (let n of m1) e.removeEventListener(n, t);
        };
    }, [x, C]);
    let Z = o.useCallback(() => {
            let e = x.current?.getScrollerNode(),
                t = S.current;
            if (null == e || null == t) return;
            let n = e.getBoundingClientRect().top,
                l = t.querySelectorAll("[data-conjure-row-key]"),
                r = 0,
                i = l.length - 1,
                a = null;
            for (; r <= i;) {
                let e = (r + i) >> 1;
                l[e].getBoundingClientRect().bottom > n ? ((a = l[e]), (i = e - 1)) : (r = e + 1);
            }
            let s = a?.dataset.conjureRowKey;
            z.current = null != a && null != s ? { key: s, offset: a.getBoundingClientRect().top - n } : null;
        }, [x]),
        Q = o.useCallback(() => {
            let e = x.current?.getScrollerNode();
            if (null == e) return;
            let n = (function (e, t, n) {
                let { nearTop: l, nearBottom: r, pinned: i } = n;
                if (r && null != t.endKey) {
                    let n;
                    return ((n = Math.min(e.length, t.end + 30)), mJ(e, Math.max(t.start, n - 120), n));
                }
                if (!l) return null;
                if (0 === t.start) return "older";
                if (!i && !r) {
                    let n, l;
                    return ((n = t.start - 30), (l = Math.min(t.end, Math.max(n, 0) + 120)), mJ(e, n, l));
                }
                let a = Math.max(t.start - 30, t.end - 120);
                return a < t.start ? mJ(e, a, t.end) : null;
            })($.current, U.current, {
                nearTop: e.scrollTop < 600,
                nearBottom: e.scrollHeight - e.clientHeight - e.scrollTop < 600,
                pinned: v.current,
            });
            "older" === n ? (0, eb.P6)(t) : null != n && q(n);
        }, [x, v, t]),
        J = o.useRef(null),
        ee = o.useCallback(
            (e) => {
                var n;
                let l;
                ((J.current = null), (X.current = !1));
                let r =
                        "u" > typeof CSS && "function" == typeof CSS.escape
                            ? CSS.escape(e)
                            : e.replace(/["\\]/g, "\\$&"),
                    i = `[data-conjure-message="${r}"]`,
                    a = S.current?.querySelector(i);
                if (null != a) {
                    (j(), q(U.current), a.scrollIntoView({ block: "center", behavior: "smooth" }), R(e));
                    return;
                }
                let s = B.current.findIndex(
                    (t) => ("user" === t.kind || "closing" === t.kind) && (t.message.id === e || fT(t.message) === e),
                );
                if (-1 === s) {
                    (0, eb.P6)(t) && (J.current = e);
                    return;
                }
                (j(),
                    (W.current = () => {
                        (S.current?.querySelector(i)?.scrollIntoView({ block: "center" }), R(e));
                    }),
                    q(((n = $.current), mJ(n, (l = Math.max(0, s - 30)), l + 60))));
            },
            [R, j, t],
        );
    (o.useEffect(() => {
        let e = J.current;
        null != e && ee(e);
    }, [D, ee]),
        o.useImperativeHandle(
            A,
            () => ({
                handleScroll() {
                    (Z(),
                        q((e) => {
                            let t = U.current;
                            return null != e && e.startKey === t.startKey && e.endKey === t.endKey ? e : t;
                        }),
                        Q());
                },
                recordAnchor: Z,
                showLatest(e) {
                    if (((X.current = !1), null == U.current.endKey)) {
                        ((W.current = null), q(null), e?.());
                        return;
                    }
                    ((W.current = e ?? null), q(null));
                },
                snapshot() {
                    let e = z.current;
                    return null == e ? null : { window: U.current, anchor: e };
                },
                restore(e) {
                    let { window: t, anchor: n } = e;
                    if (!$.current.includes(n.key)) return !1;
                    (j(), (z.current = n));
                    let l = U.current;
                    if (l.startKey === t.startKey && l.endKey === t.endKey) {
                        let e = x.current?.getScrollerNode(),
                            t = S.current?.querySelector(`[data-conjure-row-key="${CSS.escape(n.key)}"]`);
                        null != e &&
                            null != t &&
                            (e.scrollTop += t.getBoundingClientRect().top - e.getBoundingClientRect().top - n.offset);
                    } else q(t);
                    return !0;
                },
                jumpTo: ee,
            }),
            [Z, Q, j, x, ee],
        ));
    let et = o.useCallback(() => {
        null != w ? w() : x.current?.scrollToBottom();
    }, [w, x]);
    o.useLayoutEffect(() => {
        if (null == C) return;
        let e = C.getBoundingClientRect().height,
            t = new ResizeObserver((t) => {
                let [n] = t,
                    l = n?.contentRect.height;
                if (null != l && l !== e) {
                    if (((e = l), v.current)) return void et();
                    (Y(), Z());
                }
            });
        return (t.observe(C), () => t.disconnect());
    }, [C, Y, Z, et, v]);
    let en = null == G.endKey;
    (o.useLayoutEffect(() => I?.(en), [en, I]),
        o.useLayoutEffect(() => {
            ((U.current = G), ($.current = F), (B.current = D));
        }),
        o.useLayoutEffect(() => {
            let e = x.current?.getScrollerNode(),
                l = S.current,
                r =
                    null !=
                    (function (e, t, n) {
                        if (0 === n.length) return null;
                        let l = n[n.length - 1],
                            r = "assistant" === l.role && null != l.proposal ? l.render_id : null,
                            i = e.current;
                        return (
                            (e.current = { projectId: t, planId: r }),
                            i?.projectId === t && null != r && r !== i.planId ? r : null
                        );
                    })(V, t, n);
            if (null != e && null != l) {
                let t = z.current,
                    n = -1;
                for (let e = D.length - 1; e >= 0; e--)
                    if (H.current.has(D[e].key)) {
                        n = e;
                        break;
                    }
                let i = n >= 0 ? D.slice(n + 1) : [],
                    a = null != L && i.some((e) => "user" === e.kind && e.message.user_id === L),
                    s = X.current && i.some((e) => "user" === e.kind);
                if (r && v.current && null != m2(l)) (j(), q(U.current), (X.current = !0), Y());
                else if (a || s) ((X.current = !1), y?.(), q(null), et());
                else if (v.current) et();
                else if (X.current) Y();
                else if (null != t) {
                    let n = Array.from(l.querySelectorAll("[data-conjure-row-key]")).find(
                            (e) => e.dataset.conjureRowKey === t.key,
                        ),
                        r = null == n ? 0 : n.getBoundingClientRect().top - e.getBoundingClientRect().top - t.offset;
                    0 !== r && (e.scrollTop += r);
                }
                let u = W.current;
                ((W.current = null), u?.(), Z(), Q());
            }
            H.current = new Set(F);
        }, [t, n, D, F, G.start, G.end, L, x, et, v, j, y, Y, Z, Q]));
    let el = o.useMemo(() => tE(n), [n]),
        er = o.useMemo(
            () =>
                (function (e) {
                    let t = new Map(),
                        n = null,
                        l = 0;
                    for (let r of e)
                        if ("assistant" === r.role) {
                            if ("plan_implemented" === r.kind) {
                                ((n = null), (l = 0));
                                continue;
                            }
                            null != r.proposal &&
                                (null != n && t.set(n, { version: l, superseded: !0 }),
                                (l += 1),
                                t.set(r.render_id, { version: l, superseded: !1 }),
                                (n = r.render_id));
                        }
                    return t;
                })(n),
            [n],
        ),
        ei = (0, m.bG)([tC.A], () => tC.A.getQueuedMessages(t), [t]),
        ea = o.useMemo(
            () =>
                (function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                        n = new Map(),
                        l = new Set();
                    for (let e of t) "user" === e.role && l.add(e.content.trim());
                    for (let t = e.length - 1; t >= 0; t--) {
                        let r = e[t];
                        if ("user" === r.role) {
                            l.add(r.content.trim());
                            continue;
                        }
                        if (null == r.ideas) continue;
                        let i = new Set();
                        for (let e of r.ideas) l.has(e.implementation_prompt.trim()) && i.add(e.id);
                        n.set(r.render_id, i);
                    }
                    return n;
                })(n, ei),
            [n, ei],
        ),
        es = o.useMemo(
            () =>
                (function (e) {
                    let t,
                        n = (function (e) {
                            let t = new Map();
                            for (let n of e) {
                                if (fR(n)) continue;
                                let e = fD(n);
                                fP(e.id) && (t.set(e.id, e), n.id !== e.id && fP(n.id) && t.set(n.id, e));
                            }
                            return t;
                        })(e),
                        l = new Map(),
                        r = new Set(),
                        i = 0;
                    function a(e) {
                        let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        if (null != e && (l || e !== t || 1 !== i || !(r.size <= 1))) return n.get(e);
                    }
                    for (let n of e) {
                        let e;
                        if ((0, tN.ST)(n)) continue;
                        let s = a(n.in_reply_to, "user" === n.role || "queued" === n.acknowledges);
                        if ((null != s && l.set(n.render_id, { direct: s }), "user" === n.role)) {
                            (null != n.user_id && r.add(n.user_id), (t = n.id), i++);
                            continue;
                        }
                        for (let l of (0, rx.B4)(n.steps)) {
                            if ("message" !== l.type) continue;
                            let n = a(l.inReplyTo);
                            (null != n && (e ??= new Map()).set(l.key, n), (t = void 0), (i = 0));
                        }
                        null != e && l.set(n.render_id, { direct: s, prose: e });
                        let u = !(0, tN.B5)(n) && !0 !== n.continued && (0, tN.BL)(n);
                        (("" !== n.content ||
                            (0, tN.B5)(n) ||
                            u ||
                            n.steps.some(rx.Gs) ||
                            null != (0, rx.lt)(n.steps)) &&
                            ((t = void 0), (i = 0)),
                            u && r.clear());
                    }
                    return l;
                })(n),
            [n],
        ),
        eu = n.at(-1),
        eo =
            (eu?.role !== "assistant" || null == eu.awaitingUser || null == eu.secretRequest
                ? null
                : !eu.setupRequestCanceled && (0, tN.BL)(eu)
                  ? eu.awaitingUser
                  : null) ?? void 0,
        ec = (0, m.bG)([sC.A], () => sC.A.getSettings(t)?.secrets, [t]),
        ed = (0, dW.WT)(t),
        ef = o.useMemo(() => sI(n, ec), [n, ec]);
    if (!(0, tN.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(dV.x7, dV.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: dV.Ub, children: (0, u.jsx)(tr.y, {}) }),
            });
        let e = "unavailable" === l ? ep.default.Td4Sf4 : ep.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: dV.x7,
            children: (0, u.jsx)(dY, { role: "assistant", children: (0, u.jsx)(mM, { content: eg.intl.string(e) }) }),
        });
    }
    return (0, u.jsx)(dX.Provider, {
        value: H,
        children: (0, u.jsxs)("ol", {
            ref: E,
            className: dV.x7,
            children: [
                D.slice(G.start, G.end).map((e) => {
                    let n = e.message,
                        l = es.get(n.render_id),
                        i = "prose" === e.kind || "closing" === e.kind ? e.proseKey : void 0,
                        a = null != i ? l?.prose?.get(i) : l?.direct,
                        o = fT(n),
                        c = null != p && (p === o || p === n.id);
                    if ("closing" !== e.kind)
                        return (0, u.jsx)(
                            mX,
                            {
                                row: e,
                                projectId: t,
                                highlighted: ("user" === e.kind || "projectEvent" === e.kind) && _ === n.id,
                                replying: "user" === e.kind && c,
                                currentUserId: "user" === e.kind ? L : void 0,
                                replyTo: a,
                                onJumpTo: ee,
                                onReply: "user" === e.kind ? g : void 0,
                                onCardReply: "projectEvent" === e.kind ? h : void 0,
                            },
                            e.key,
                        );
                    let d = n === eu;
                    return (0, u.jsx)(
                        mX,
                        {
                            row: e,
                            projectId: t,
                            highlighted: _ === o || _ === n.id,
                            replying: c,
                            replyTo: a,
                            onJumpTo: ee,
                            onReply: g,
                            planVersion: er.get(n.render_id),
                            pickedIdeaIds: ea.get(n.render_id),
                            secretRequestAwaiting: d ? eo : void 0,
                            secretRequestStatus: ef.get(n.render_id),
                            isNewest: d,
                            onPickIdea: r,
                            onApprovePlan: n.render_id === el ? s : void 0,
                            onRestoreVersion: f,
                            onCardReply: h,
                        },
                        e.key,
                    );
                }),
                en
                    ? ed.map((e) =>
                          (0, u.jsx)(
                              dY,
                              {
                                  role: "assistant",
                                  continuation: !0,
                                  children: (0, u.jsx)(mM, {
                                      groupStart: !1,
                                      content: "",
                                      accessories: (0, u.jsx)(dH, { projectId: t, approval: e }),
                                  }),
                              },
                              e.id,
                          ),
                      )
                    : null,
                null != eo && en
                    ? (0, u.jsx)(dY, {
                          role: "assistant",
                          continuation: !0,
                          children: (0, u.jsx)(mM, {
                              groupStart: !1,
                              content: "",
                              accessories: (0, u.jsx)(k.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eg.intl.string(ep.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                en ? (0, u.jsx)(f_, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var m4 = n(731084),
    m3 = n(336288),
    m6 = n(966507),
    m7 = n(187447);
function m8(e) {
    let { activity: t, id: n } = e,
        l = (0, tI.j)(),
        { text: r, revealing: i } = ma(t?.text ?? "", { streaming: l && null != t && "end" !== t.phase }),
        a = o.useRef(null),
        s = o.useRef(!0),
        c = o.useRef(0),
        f = o.useCallback(() => {
            let e = a.current,
                t = e?.getScrollerNode();
            if (null != e && null != t) {
                var n, l, r;
                ((n = s.current),
                    (l = e.getDistanceFromBottom()),
                    (r = t.scrollTop < c.current),
                    (s.current = l < 1 || (!r && (n || l < 16))),
                    (c.current = t.scrollTop));
            }
        }, []);
    return (
        o.useLayoutEffect(() => {
            if (!s.current) return;
            let e = a.current;
            e?.scrollToBottom({
                callback: () => {
                    let t = e.getScrollerNode();
                    null != t && (c.current = t.scrollTop);
                },
            });
        }, [r]),
        (0, u.jsx)("div", {
            id: n,
            role: "tooltip",
            className: m7.jn,
            "data-conjure-thinking-panel": !0,
            children: (0, u.jsx)(rm.Ch, {
                ref: a,
                onScroll: f,
                className: m7.Dq,
                "data-conjure-thinking-reasoning": !0,
                children: (0, u.jsx)("div", {
                    className: d()(cd.PT, m7.bb),
                    "data-conjure-revealing": i ? "true" : void 0,
                    children: (0, cc.U)(r, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                }),
            }),
        })
    );
}
var m9 = n(53659);
function he(e) {
    let {
            activity: t,
            compacting: n = !1,
            retry: l = null,
            saving: r = !1,
            restoring: i = !1,
            remixing: a = !1,
            recalling: s = !1,
            controlling: c = !1,
            publishPending: f = !1,
            publishing: m = !1,
            publishAdds: h = !1,
            spoken: p,
            onSpokenChange: g,
        } = e,
        x = o.useRef(null),
        v = o.useId(),
        [b, j] = o.useState(null),
        y = (0, m4.xu)({
            activity: t,
            compacting: n,
            retry: l,
            saving: r,
            restoring: i,
            remixing: a,
            recalling: s,
            controlling: c,
            publishPending: f,
            publishing: m,
            publishAdds: h,
        }),
        w = (0, m6.A)(l),
        A = (0, m4.e5)(y, l, w),
        I = y === m4.kx["0"],
        S = y === ep.default.rOmyii,
        [C, N] = o.useState(p ?? A),
        [E, _] = o.useState(S);
    E !== S && _(S);
    let M = (0, tI.j)();
    (r || S || E || (0, m4.E4)(A, C) || (!M && !I)) && C !== A && N(A);
    let P = o.useRef(A);
    (o.useEffect(() => {
        P.current = A;
    }, [A]),
        o.useEffect(() => {
            E || g?.(C);
        }, [C, E, g]));
    let R = o.useRef(null),
        T = o.useRef(C);
    o.useEffect(() => {
        T.current = C;
    }, [C]);
    let L = o.useRef(I),
        D = o.useRef(0);
    (o.useEffect(() => {
        ((L.current = I), !I && (0, m4.E8)(T.current) && N(P.current));
    }, [I]),
        o.useEffect(() => {
            if (!M) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, m4.E8)(T.current) ? D.current + 1 : 0), N((0, m4.Ov)(D.current)))
                    : P.current !== T.current
                      ? N(P.current)
                      : R.current?.play();
            }
            return (
                (e = window.setTimeout(() => {
                    (n(), (t = window.setInterval(n, 2400)));
                }, 1800)),
                () => {
                    (window.clearTimeout(e), window.clearInterval(t));
                }
            );
        }, [M]));
    let F = null != t && "" !== t.text,
        O = t?.session ?? null,
        q = F && null != O && b === O,
        G = o.useCallback(() => {
            F && null != O && j((e) => (e === O ? null : O));
        }, [F, O]),
        U = o.useCallback(() => j(null), []);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: U,
        renderPopout: () => (0, u.jsx)(m8, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(nZ.D, {
                innerRef: x,
                className: d()(m9.hF, F && m9.Xd),
                "aria-label": eg.intl.string(
                    i
                        ? ep.default.qqlUiW
                        : y === ep.default.j8tmjK
                          ? ep.default.j8tmjK
                          : I
                            ? m4.kx["0"]
                            : ep.default["Uuj/gh"],
                ),
                "aria-expanded": q,
                "aria-describedby": q ? v : void 0,
                "data-conjure-thinking-trigger": !0,
                "data-conjure-activity": A,
                onClick: G,
                children: [
                    (0, u.jsx)("span", {
                        className: m9.bl,
                        children: (0, u.jsx)(m3.i, { size: 10, color: "currentColor" }),
                    }),
                    (0, u.jsx)("span", {
                        className: m9.xu,
                        "aria-hidden": !!c || !!I || !!S || void 0,
                        children:
                            M && !S
                                ? (0, u.jsx)(cp.o, {
                                      ref: R,
                                      text: C,
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      duration: 1e3,
                                      delay: null,
                                      className: m9.yE,
                                  })
                                : (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      className: m9.yE,
                                      children: C,
                                  }),
                    }),
                    S && null != l ? (0, u.jsx)(tk.A, { children: (0, m4.FC)(l) }) : null,
                ],
            }),
    });
}
let ht = { second: 1e3, minute: 6e4 };
function hn(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "second",
        [n, l] = o.useState(() => Date.now());
    return (
        o.useEffect(() => {
            let n;
            if (null == e) return;
            let r = ht[t];
            return (
                !(function t() {
                    let i = Date.now();
                    (l(i), (n = setTimeout(t, r - ((((i - e) % r) + r) % r))));
                })(),
                () => clearTimeout(n)
            );
        }, [e, t]),
        null == e ? void 0 : Math.max(0, n - e)
    );
}
var hl = n(719374);
function hr(e) {
    let { startedAt: t, variant: n = "body-xs/medium" } = e,
        l = hn(t);
    return (0, u.jsx)(k.E, {
        tag: "span",
        variant: n,
        color: "text-muted",
        "aria-hidden": !0,
        className: hl.$,
        "data-conjure-turn-timer": !0,
        children: (0, ry.C7)(l),
    });
}
function hi(e) {
    let { startedAt: t } = e,
        n = hn(t, "minute");
    return (0, u.jsx)(tk.A, { role: "timer", children: (0, ry.Us)(n) });
}
var ha = n(885574),
    hs = n(242779),
    hu = n(436804);
function ho(e) {
    return e.toLocaleString();
}
function hc(e) {
    let { label: t, usage: n, cached: l = !0 } = e;
    return (0, u.jsxs)("div", {
        className: hu.Q$,
        children: [
            (0, u.jsxs)("div", {
                className: hu.mf,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: t }),
                    (0, u.jsxs)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [ho((0, hs.aM)(n)), " tokens"],
                    }),
                ],
            }),
            (0, u.jsxs)(k.E, {
                tag: "div",
                variant: "body-xs/normal",
                color: "text-muted",
                children: [
                    ho(n.input_tokens),
                    " in \xb7 ",
                    ho(n.output_tokens),
                    " out",
                    l
                        ? ` \xb7 ${ho(n.cache_creation_input_tokens)} cache write \xb7 ${ho(n.cache_read_input_tokens)} cache read`
                        : "",
                ],
            }),
        ],
    });
}
function hd(e) {
    let { project: t } = e,
        n = (0, hs.wU)(t.compaction),
        l = (0, hs.wU)(t.classifier),
        r = (0, hs.wU)(t.image),
        i = (0, hs.wV)(t.orchestrator, t.codegen),
        a = (0, hs.wV)(i, n);
    return (0, u.jsxs)("div", {
        className: hu.si,
        role: "dialog",
        "aria-label": eg.intl.string(ep.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: hu.Q$,
                children: (0, u.jsxs)("div", {
                    className: hu.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eg.intl.formatToPlainString(ep.default.gMuw5d, {
                                mp: ho((0, hs.a7)(t.cost_usd)),
                            }),
                        }),
                        (0, u.jsxs)(k.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: [t.turns, " turn", 1 === t.turns ? "" : "s"],
                        }),
                    ],
                }),
            }),
            (0, u.jsx)(hc, { label: eg.intl.string(ep.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(hc, { label: eg.intl.string(ep.default.ANCEo3), usage: n }),
            (0, u.jsx)(hc, { label: eg.intl.string(ep.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(hc, { label: eg.intl.string(ep.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: hu.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eg.intl.string(ep.default["8OUg09"]),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: 0 === (0, hs.sj)(a) ? "\u2014" : `${Math.round(100 * (0, hs.CA)(a))}%`,
                    }),
                ],
            }),
        ],
    });
}
function hf(e) {
    let { project: t } = e,
        n = o.useRef(null);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(hd, { project: t }),
        children: (e) =>
            (0, u.jsx)(nZ.D, {
                innerRef: n,
                className: hu.Y$,
                "aria-label": eg.intl.string(ep.default.Z96gxQ),
                ...e,
                children: (0, u.jsx)(ha.CircleInformationIcon, {
                    size: "xxs",
                    color: "currentColor",
                    "aria-hidden": !0,
                }),
            }),
    });
}
var hm = n(997421);
function hh(e) {
    let {
            projectId: t,
            thinking: n,
            turnStartedAt: l,
            restoring: r = !1,
            remixStartedAt: i,
            recalling: a = !1,
            thinkingActivity: s,
            compacting: c,
            retry: d,
            saving: f,
            projectUsage: h,
            connState: p,
        } = e,
        g = (0, eS.Zv)(t),
        x = (0, m.bG)([ta.A], () => ta.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, m.bG)([ta.A], () => (0, lc.fc)(ta.A.getPublishStatus(t), ta.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, m4.E8)(e) || e === eg.intl.string(ep.default.mKK6wB) || e === eg.intl.string(ep.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == h ? null : (0, m4.uc)(h),
        A = null != i,
        I = i ?? (n ? l : void 0),
        S = n || r || A || !0 === f,
        C = a7(p);
    return (0, u.jsxs)("div", {
        className: hm.jf,
        children: [
            (0, u.jsxs)("div", {
                className: hm.Xx,
                role: "status",
                "aria-live": "polite",
                "data-conjure-activity": !0,
                children: [
                    S || a || g || x
                        ? (0, u.jsx)(he, {
                              activity: s,
                              compacting: c,
                              retry: d,
                              saving: f,
                              restoring: r,
                              remixing: A,
                              recalling: a,
                              controlling: g,
                              publishPending: x && S,
                              publishing: x,
                              publishAdds: v,
                              spoken: b,
                              onSpokenChange: y,
                          })
                        : null,
                    null != I ? (0, u.jsx)(hr, { startedAt: I }) : null,
                ],
            }),
            null != I ? (0, u.jsx)(hi, { startedAt: I }) : null,
            null == h || null == w
                ? null
                : (0, u.jsxs)("span", {
                      className: hm.BP,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/medium",
                              color: "text-muted",
                              "aria-label": w.aria,
                              children: w.text,
                          }),
                          (0, u.jsx)(hf, { project: h }),
                      ],
                  }),
            "open" !== p && ("connecting" !== p || C)
                ? (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "failed" === p ? "text-feedback-critical" : "text-muted",
                      role: "status",
                      "aria-label": eg.intl.formatToPlainString(ep.default["tCo+ZM"], { status: (0, m4.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: hm.XF,
                      children: (0, m4.Db)(p),
                  })
                : null,
        ],
    });
}
var hp = n(698638),
    hg = n(608711);
function hx(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        { projectId: d, restoreState: f, onRestoreVersion: p, onImportProject: g, visible: x = !0 } = e,
        v = (0, m.bG)([tC.A], () => tC.A.getMessages(d), [d]),
        b = (0, m.bG)([eb.Ay], () => eb.Ay.getConnState(d), [d]),
        j = (0, m.bG)([tC.A], () => tC.A.getProjectUsage(d), [d]),
        y = (0, m.bG)([tC.A], () => tC.A.getThinkingActivity(d), [d]),
        w = (0, m.bG)([tC.A], () => tC.A.isCompacting(d), [d]),
        k = (0, m.bG)([tC.A], () => tC.A.getModelRetry(d), [d]),
        A = (0, m.bG)([tC.A], () => tC.A.isSaving(d), [d]),
        I = (0, m.bG)([sr.A], () => sr.A.getModelSettings(d), [d]),
        S = o.useRef(null),
        C = o.useRef(null),
        N = o.useRef(null),
        E = o.useRef(null),
        {
            stickToBottomRef: _,
            pinned: M,
            atBottom: P,
            unpin: R,
            pinToBottom: T,
            scrollToBottom: L,
            releasePinHold: D,
            showsLatest: F,
            showsLatestRef: O,
            handleShowsLatestChange: q,
            updatePin: G,
        } = (function (e) {
            let t = o.useRef(!0),
                [n, l] = o.useState(!0),
                [r, i] = o.useState(!0),
                a = o.useRef(!1),
                s = o.useRef(!1),
                u = o.useRef(0),
                c = o.useCallback(() => {
                    ((s.current = !1), (a.current = !0), (t.current = !1), l(!1));
                }, []),
                d = o.useCallback(() => {
                    ((a.current = !1), (t.current = !0), i(!0), l(!0));
                }, []),
                f = o.useCallback(() => {
                    ((a.current = !1), (s.current = !1));
                }, []),
                m = o.useCallback(() => {
                    let t = e.current;
                    if (null == t) return;
                    ((s.current = !0), t.scrollToBottom());
                    let n = t.getScrollerNode();
                    null != n && (u.current = n.scrollTop);
                }, [e]),
                [h, p] = o.useState(!0),
                g = o.useRef(!0),
                x = o.useCallback((e) => {
                    ((g.current = e), p(e));
                }, []);
            o.useLayoutEffect(() => {
                let t = e.current?.getScrollerNode();
                if (null != t) {
                    for (let e of m1) t.addEventListener(e, f, { passive: !0 });
                    return () => {
                        for (let e of m1) t.removeEventListener(e, f);
                    };
                }
            }, [e, f]);
            let v = o.useCallback(() => {
                let n = e.current;
                if (null == n) return;
                let r = n.getScrollerNode(),
                    o = r?.scrollTop ?? 0,
                    c = o < u.current;
                u.current = o;
                let d = n.getDistanceFromBottom();
                if (s.current) {
                    if (!c && t.current && g.current) return;
                    s.current = !1;
                }
                let f = !a.current && d < 32 && g.current;
                t.current = f;
                let m = d > 1 || !g.current;
                (i((e) => (!m === e ? e : !m)), l((e) => (e === f ? e : f)));
            }, [e]);
            return {
                stickToBottomRef: t,
                pinned: n,
                atBottom: r,
                unpin: c,
                pinToBottom: d,
                scrollToBottom: m,
                releasePinHold: f,
                showsLatest: h,
                showsLatestRef: g,
                handleShowsLatestChange: x,
                updatePin: v,
            };
        })(C),
        U = o.useCallback(() => {
            (T(), N.current?.showLatest(L));
        }, [T, L]),
        $ = o.useCallback(() => {
            function e() {
                let e = S.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (D(), O.current ? e() : N.current?.showLatest(e));
        }, [D, O]),
        B = o.useCallback(() => {
            (G(), N.current?.handleScroll());
            let e = E.current;
            null != e && (e.position = _.current ? null : (N.current?.snapshot() ?? null));
        }, [G, _]),
        z = o.useContext(eL.A) === d;
    o.useLayoutEffect(() => {
        if (!z) return;
        let e = { position: eF.A.getProjectView(d).chatScroll };
        return ((E.current = e), () => (0, eD.g7)(d, { chatScroll: e.position }));
    }, [z, d]);
    let W = o.useRef(!z);
    (o.useLayoutEffect(() => {
        if (W.current || !(0, tN.i_)(v)) return;
        W.current = !0;
        let e = eF.A.getProjectView(d).chatScroll;
        null != e && N.current?.restore(e) !== !0 && null != E.current && (E.current.position = null);
    }, [v, d]),
        o.useLayoutEffect(() => {
            let e = S.current;
            if (null == e) return;
            let t = C.current?.getScrollerNode(),
                n = e.getBoundingClientRect().width,
                l = t?.getBoundingClientRect().height,
                r = new ResizeObserver((t) => {
                    let r = !1;
                    for (let i of t)
                        if (i.target === e) {
                            let e = i.contentRect.width;
                            if (e === n) continue;
                            ((n = e), (r = !0));
                        } else {
                            let e = i.contentRect.height;
                            if (e === l) continue;
                            ((l = e), (r = !0));
                        }
                    r && (_.current ? L() : N.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [L, _]),
        o.useEffect(() => {
            (0, eb.ensureConnection)(d);
        }, [d]),
        (0, s0.E1)(d, (0, tI.j)()));
    let K = (function (e) {
            let t = (0, td.ss)(e),
                n = (0, e1.Ay)(e),
                l = n?.guildId ?? null,
                r = (0, m.bG)([eZ.A], () => (null == l ? null : (eZ.A.getGuild(l)?.name ?? null))),
                [i, a] = o.useState(null),
                s = n?.missingSurface ?? null;
            return null == s || i === e || "settling" === t || ("settled" === t && n?.adds === !0)
                ? null
                : {
                      message: eg.intl.format("channel" === s ? ep.default["1cm4fj"] : ep.default.Lm7IRC, {
                          server: r ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(d),
        H = (function (e) {
            let t = (0, m.bG)([sV.A], () => sV.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : sX.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = sH.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eg.intl.format(ep.default["bw/n4C"], { helpdeskURL: e })
                            : eg.intl.format(ep.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eg.intl.formatToPlainString(ep.default.GHgG2B, { percent: l, limit: n }) };
        })(d),
        V =
            ((t = (0, m.bG)([ts.A], () => ts.A.getFailure(d))),
            (n = o.useCallback(() => (0, sk.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eg.intl.format(ep.default.Up6Ssw, { reason: t }),
                      retry: { text: eg.intl.string(ep.default["ywA+ET"]), onClick: n },
                  }),
        X = (0, m.bG)([ts.A], () => ts.A.getSetupStartedAt(d), [d]),
        [Y, Z] = o.useState(null),
        Q = Y?.projectId === d ? Y.target : null,
        [J, ee] = o.useState(0),
        et = o.useCallback(
            (e) => {
                (Z({ projectId: d, target: e }), ee((e) => e + 1));
            },
            [d],
        ),
        en = o.useCallback(() => Z(null), []),
        el = o.useCallback(() => {
            null != Q && N.current?.jumpTo(Q.id);
        }, [Q]),
        er = o.useCallback(
            (e, t, n) => {
                (U(), (0, eb.dv)(d, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [U, d],
        ),
        ei = o.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    (U(), n(e, t, l));
                    return;
                }
                er(e, t, l);
            },
            [U, er],
        ),
        ea = o.useCallback(
            (e) => {
                let t = a8.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !sl &&
                        ((sl = !0),
                        (0, ed.A)({
                            title: eg.intl.string(ep.default["5+rrdk"]),
                            subtitle: eg.intl.string(ep.default.vroUpo),
                            confirmText: eg.intl.string(ep.default.m6iDSK),
                            cancelText: eg.intl.string(eg.t["ETE/oC"]),
                            variant: "primary",
                            onConfirm: e,
                            onCloseCallback: () => {
                                sl = !1;
                            },
                        }))
                    );
                e();
            },
            [d],
        ),
        es = o.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of iC)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, eb.re)(e, l.nonce),
                        (function (e) {
                            let t = iC.get(e);
                            (iC.delete(e), iE(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                tC.A.isThinking(d)) &&
                (0, eb.fu)(d);
        }, [d]),
        eu = o.useCallback(
            (e) => {
                (U(), (0, iM.RQ)(d, e.implementation_prompt));
            },
            [U, d],
        ),
        eo = o.useCallback(
            (e) => {
                (U(), (0, iM.RQ)(d, e));
            },
            [U, d],
        ),
        [ec, ef] = (function (e) {
            let [t, n] = o.useState(() => s2(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? s2(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        em = (function (e) {
            let t = (0, m.bG)([a8.A], () => a8.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, se.cg)(e),
                [a, s] = o.useState(() => Date.now()),
                u = n?.status === "updating";
            o.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = o.useCallback(() => {
                (0, a9.PO)(e);
            }, [e]);
            return o.useMemo(() => {
                if (null == t) return null;
                let e = t.sourceName;
                return t.updatesPaused
                    ? {
                          tone: "neutral",
                          title: eg.intl.string(ep.default.afXzZ1),
                          subtitle:
                              null != e
                                  ? eg.intl.formatToPlainString(ep.default["+lAaTT"], { name: e })
                                  : eg.intl.string(ep.default["O/blcf"]),
                          action: null,
                          checking: !1,
                          onCheckNow: null,
                      }
                    : u || l
                      ? {
                            tone: "neutral",
                            title: eg.intl.string(ep.default["5/M5Gm"]),
                            subtitle: eg.intl.string(u ? ep.default.FbHw7C : ep.default.pNteZ7),
                            action: null,
                            checking: !0,
                            onCheckNow: c,
                        }
                      : n?.status === "held"
                        ? {
                              tone: "warning",
                              title: eg.intl.string(ep.default["VzGvA/"]),
                              subtitle: null,
                              action: {
                                  label: eg.intl.string(ep.default.tIYcrF),
                                  prompt: eg.intl.string(ep.default.setC1f),
                              },
                              checking: !1,
                              onCheckNow: null,
                          }
                        : i
                          ? null
                          : n?.status === "failed"
                            ? {
                                  tone: "critical",
                                  title: eg.intl.string(ep.default.H6hbWW),
                                  subtitle: null,
                                  action: {
                                      label: eg.intl.string(ep.default.sQQL6V),
                                      prompt: eg.intl.string(ep.default.WpSU8x),
                                  },
                                  checking: !1,
                                  onCheckNow: null,
                              }
                            : {
                                  tone: "neutral",
                                  title: eg.intl.string(ep.default["5/M5Gm"]),
                                  subtitle:
                                      null != r
                                          ? (function (e, t) {
                                                let n = Math.floor(Math.max(0, t - e) / 6e4);
                                                if (n < 1) return eg.intl.string(ep.default["6VNsHS"]);
                                                if (n < 60)
                                                    return eg.intl.formatToPlainString(ep.default.N3QD6W, {
                                                        minutes: n,
                                                    });
                                                let l = Math.floor(n / 60);
                                                return eg.intl.formatToPlainString(ep.default.KctnEC, { hours: l });
                                            })(r, Math.max(a, r))
                                          : null,
                                  action: null,
                                  checking: !1,
                                  onCheckNow: c,
                              };
            }, [t, n, u, l, i, r, a, c]);
        })(d),
        eh = o.useCallback(() => er(eg.intl.string(ep.default["t5CN3+"])), [er]),
        ex = o.useCallback(
            (e, t, n) => {
                (U(), (0, iM.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [U, d],
        ),
        ev = o.useCallback((e) => (0, si.X)(d, e), [d]),
        ej = o.useCallback((e) => (0, lP.vX)(d, e), [d]),
        ey = o.useCallback((e) => (0, lL.gn)(d, "chat", Array.from(e), ej), [d, ej]),
        ew = a7(b),
        ek = f?.status === "restoring",
        eA = "open" === b && !ek,
        eI = v[v.length - 1],
        eS = eI?.render_id ?? null,
        eC = null != eI && "assistant" === eI.role && null != eI.proposal,
        eN = eI?.role === "assistant" ? (eI.proposal ?? null) : null,
        eE = null != eN ? eI.id : null,
        e_ = o.useMemo(() => tE(v), [v]),
        eM = o.useRef(!1),
        eP = o.useRef(null),
        eR = o.useRef(!0);
    (o.useEffect(
        () => (
            (eR.current = !0),
            () => {
                eR.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            eP.current = null;
        }, [d]),
        o.useEffect(() => {
            (eA && null != e_) || (eP.current = null);
        }, [eA, e_]));
    let eT = o.useRef({
        canSend: eA,
        pendingProposalMessageId: eE,
        pendingPlanId: e_,
        lastMessageKey: eS,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eT.current = { canSend: eA, pendingProposalMessageId: eE, pendingPlanId: e_, lastMessageKey: eS, projectId: d };
    }, [eA, eE, e_, eS, d]);
    let eO = o.useCallback(async () => {
            let e = e_ ?? eE,
                t = null != e && eP.current?.key === e && eP.current.lastMessageKey === eS;
            if (!eM.current && eA && !t) {
                eM.current = !0;
                try {
                    if ((U(), null != eN && !(await sp(d, eN)))) return;
                    let e = eT.current;
                    if (!eR.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eE) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && eP.current?.key === t && eP.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (eP.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, iM.RQ)(d, eg.intl.string(ep.default.Zc7gML)));
                } finally {
                    eM.current = !1;
                }
            }
        }, [eA, U, d, eN, eE, e_, eS]),
        [eq, eG] = o.useState(null),
        eU = o.useMemo(
            () =>
                (function (e) {
                    for (let t = e.length - 1; t >= 0; t--) {
                        let n = e[t];
                        if (null == n.clarification || 0 === n.clarification.questions.length) continue;
                        let l = n.clarificationAt ?? n.settled_at;
                        for (let n = t + 1; n < e.length; n++) {
                            let t = e[n];
                            if (
                                ("user" === t.role && (null == l || t.created_at > l)) ||
                                ("assistant" === t.role &&
                                    !(0, tN.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, tN.BL)(t) ||
                                        "plan_implemented" === t.kind ||
                                        null != t.proposal ||
                                        null != t.intake ||
                                        null != t.sourceSha))
                            )
                                return null;
                        }
                        return n.clarification;
                    }
                    return null;
                })(v),
            [v],
        ),
        e$ = null != eU && eU.id !== eq ? eU : null,
        eB = o.useCallback(() => {
            null != e$ && eG(e$.id);
        }, [e$]),
        [ez, eW] = o.useState(null),
        eK = (function (e) {
            let [t, n] = o.useState(null),
                l = o.useRef(null),
                r = o.useCallback((e) => {
                    ((l.current = e), n(e));
                }, []),
                i = t?.projectId === e ? t : null,
                a = o.useCallback(
                    (t, n) =>
                        r({
                            projectId: e,
                            request: {
                                id: `manual:${e}:${Date.now()}`,
                                summary: eg.intl.string(ep.default["o2++BO"]),
                                prompt: t.trim().slice(0, 4e3),
                            },
                            clearComposer: n,
                        }),
                    [e, r],
                ),
                s = o.useCallback(() => r(null), [r]),
                u = o.useCallback(
                    (e) => {
                        let t = l.current;
                        t?.request.id === e && (t.clearComposer(), r(null));
                    },
                    [r],
                );
            return { request: i?.request ?? null, open: a, close: s, sent: u };
        })(d),
        eH = eI?.appBuildRequest != null && (0, tN.BL)(eI) && eI.appBuildRequest.id !== ez ? eI.appBuildRequest : null,
        eV = eK.request ?? (null == e$ ? eH : null),
        eX = null == eK.request ? e$ : null,
        eY = null != eV && eV === eK.request,
        { close: eQ, sent: eJ } = eK,
        e0 = eK.request?.id,
        e2 = o.useCallback(() => {
            eY ? eQ() : null != eV && eW(eV.id);
        }, [eV, eY, eQ]),
        e5 = o.useCallback(
            (e) => {
                (null != e0 && eJ(e0),
                    (0, h.P0)({
                        text: eg.intl.formatToPlainString(ep.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [e0, eJ],
        ),
        e4 =
            ((l = (0, m.bG)([sC.A], () => sC.A.getSettings(d), [d])),
            (r = sL()),
            (i = o.useMemo(
                () =>
                    (function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sB;
                        for (let l = e.length - 1; l >= 0; l--) {
                            let r = e[l];
                            if (null == r || "assistant" !== r.role) continue;
                            let i = (function (e, t, n, l) {
                                let r = (0, tN.BL)(e) ? e.secretRequest : void 0;
                                if (null != r && r.fields.length > 0)
                                    return {
                                        kind: "keys",
                                        request: r,
                                        status: sI(t, n?.secrets).get(e.render_id) ?? "open",
                                    };
                                let i = sD(e);
                                return null == i
                                    ? null
                                    : {
                                          kind: "settings",
                                          request: i,
                                          askId: e.id,
                                          canceled: e.setupRequestCanceled,
                                          saved: sO(e.id, t, l),
                                          superseded: sF(t).has(e.id),
                                      };
                            })(r, e, t, n);
                            if (null == i) continue;
                            if (null != r.turn_id && null == r.settled_at && !e[(0, tN.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = s$(i, t);
                            return a > 0 ? { id: (0, tN.MI)(r), needed: a, form: s } : null;
                        }
                        return null;
                    })(v, l, r),
                [v, l, r],
            )),
            (a = i?.id),
            {
                ask: i,
                dismiss: o.useCallback(async () => {
                    if (null != a)
                        try {
                            let e = await (0, sA.h)(d, "/agent/cancel-setup-request", {
                                method: "POST",
                                query: { id: a },
                            });
                            if (!e.ok) throw Error(`Cancel setup request failed (${e.status})`);
                            (tu.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                sU.A.showToast({ text: eg.intl.string(ep.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            sU.A.showToast({ text: eg.intl.string(ep.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e3, e6] = o.useState(null),
        e7 = eX?.id ?? eV?.id,
        e8 = null != e$ || null != eV;
    o.useLayoutEffect(() => {
        let e = C.current?.getScrollerNode(),
            t = e3?.firstElementChild;
        if (null == e3 || null == e || !(0, lN.vq)(t, HTMLElement) || null == e7) return;
        function n() {
            _.current && L();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - e3.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [e3, e7, C, L, _]);
    let e9 = tS({
            historyLoaded: (0, m.bG)([tC.A], () => tC.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, m.bG)([tC.A], () => tC.A.isHistoryUnavailable(d), [d]),
            connState: b,
        }),
        te = !(0, tN.i_)(v),
        tt = "loading" === e9 && te,
        tn = o.useMemo(() => {
            for (let e = v.length - 1; e >= 0; e--) {
                let t = v[e];
                if ("assistant" === t.role && !(0, tN.BL)(t)) return t;
            }
        }, [v]),
        tl = null != tn,
        tr = (0, sg.XY)(d, x, tl, ec),
        ti =
            ((s = (0, m.bG)([tC.A], () => tC.A.getMessages(d), [d])),
            (c = (0, m.bG)([tC.A], () => tC.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        ta = null != tn ? (0, sY.S)(tn) : void 0,
        to = eC && eA ? eO : void 0,
        tc = o.useCallback(() => {
            let e = eT.current;
            eR.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (eP.current?.key !== e.pendingPlanId || eP.current.lastMessageKey !== e.lastMessageKey) &&
                ((eP.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                U(),
                (0, iM.RQ)(d, eg.intl.string(ep.default.EMgIuY)));
        }, [U, d]),
        [tf, tm] = o.useState(null),
        [th, tp] = o.useState(tl);
    (th !== tl && (tp(tl), tl || tm(null)),
        o.useEffect(() => {
            if (!tl) return;
            let e = C.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? tm(null)
                        : tm(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [tl, tn?.steps, F]));
    let tg = F ? tf : "bottom",
        tx = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), (0, rx.w)(e) ?? eg.intl.string(ep.default.t8skVB)) : "";
        }, [tn]),
        tv = o.useMemo(() => (null != tn ? ((0, rx.lt)(tn.steps) ?? tn.todos) : void 0), [tn]),
        tb = tn?.provisionalTodo,
        tj = null != tn && rv(tn),
        ty = o.useMemo(() => {
            var e;
            return null != tn ? ((e = tn.steps), up((0, rx.Jf)(e, !0).tasks)) : void 0;
        }, [tn]);
    return (0, u.jsxs)("section", {
        ref: S,
        "data-conjure-chat": !0,
        className: hg.TE,
        children: [
            eA
                ? (0, u.jsx)(rg.A, {
                      title: eg.intl.string(ep.default.gy7byi),
                      description: eg.intl.string(ep.default["dkv/WO"]),
                      icons: hp.ir,
                      onDrop: ey,
                  })
                : null,
            (0, u.jsx)(iS, {
                onJumpToActivity: $,
                line: tx,
                placement: tl && "top" === tg ? "top" : null,
                todos: tv,
                todosLive: tj,
                provisionalTodo: tb,
                agents: ty,
            }),
            (0, u.jsxs)("div", {
                className: hg.JX,
                children: [
                    (0, u.jsx)(rm.Ch, {
                        ref: C,
                        onScroll: B,
                        scrollbarGutter: tt ? "both-edges" : "stable",
                        className: P ? hg.N$ : `${hg.N$} ${hg.hB}`,
                        children: (0, u.jsx)(sZ.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(m5, {
                                projectId: d,
                                messages: v,
                                emptyState: e9,
                                liveClarificationId: eX?.id,
                                onPickIdea: eA ? eu : void 0,
                                onAskForIdeas: eA ? eh : void 0,
                                draftHasText: ec,
                                onApprovePlan: eA ? tc : void 0,
                                onRestoreVersion: ek || tl ? void 0 : p,
                                onCardReply: eA ? eo : void 0,
                                replyingToId: Q?.id ?? null,
                                onReply: eA ? et : void 0,
                                scrollerRef: C,
                                stickToBottomRef: _,
                                pinned: M,
                                onUnpin: R,
                                onPinToBottom: T,
                                onScrollToBottom: L,
                                handleRef: N,
                                onShowsLatestChange: q,
                            }),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: hg.NJ,
                        children: (0, u.jsx)(hh, {
                            projectId: d,
                            thinking: tl,
                            turnStartedAt: ta,
                            restoring: ek,
                            remixStartedAt: X,
                            recalling: tt,
                            thinkingActivity: y,
                            compacting: w,
                            retry: k,
                            saving: A,
                            projectUsage: j,
                            connState: b,
                        }),
                    }),
                    null == eX
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e6,
                              className: hg.B5,
                              children: (0, u.jsx)(
                                  a6,
                                  { projectId: d, clarification: eX, onSubmit: eA ? ex : void 0, onDismiss: eB },
                                  eX.id,
                              ),
                          }),
                    null == eV
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e6,
                              className: hg.B5,
                              children: (0, u.jsx)(
                                  iQ,
                                  { projectId: d, request: eV, canSend: eA, onDismiss: e2, onSent: eY ? e5 : void 0 },
                                  eV.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: hg.Jx,
                children: [
                    (0, u.jsx)(iS, {
                        onJumpToActivity: $,
                        line: tx,
                        placement: tl && "bottom" === tg ? "bottom" : null,
                        todos: tv,
                        todosLive: tj,
                        provisionalTodo: tb,
                        agents: ty,
                    }),
                    (0, u.jsx)(iB, { projectId: d }),
                    null == tr ? null : (0, u.jsx)(sw, { pending: tr }, tr.publishTurnId),
                    null == V
                        ? null
                        : (0, u.jsx)("div", {
                              className: hg.qB,
                              children: (0, u.jsx)(rh.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: V.message,
                                  action: V.retry,
                              }),
                          }),
                    null == K
                        ? null
                        : (0, u.jsxs)("div", {
                              className: hg.Db,
                              children: [
                                  (0, u.jsx)(rh.w, { type: "warning", role: "status", message: K.message }),
                                  (0, u.jsx)("div", {
                                      className: hg.jU,
                                      children: (0, u.jsx)(nf.m, {
                                          text: eg.intl.string(eg.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(nm.K, {
                                              "aria-label": eg.intl.string(eg.t.WAI6xu),
                                              icon: rp.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: K.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == H
                        ? null
                        : (0, u.jsx)("div", {
                              className: hg.qB,
                              children: (0, u.jsx)(rh.w, {
                                  type: H.blocked ? "critical" : "warning",
                                  role: H.blocked ? "alert" : "status",
                                  message: H.message,
                              }),
                          }),
                    null == e4.ask ? null : (0, u.jsx)(sK, { projectId: d, ask: e4.ask, onDismiss: e4.dismiss }),
                    null == em || e8 ? null : (0, u.jsx)(sn, { bar: em, canSend: eA && !tl, onSendPrompt: er }),
                    (0, u.jsx)(dO, {
                        projectId: d,
                        canSend: eA,
                        initialConnecting: "connecting" === b && !ew && tl && !ek,
                        running: tl,
                        restoring: ek,
                        onSend: ei,
                        replyingTo: Q,
                        onCancelReply: en,
                        onJumpToReplying: el,
                        replyFocusNonce: J,
                        confirmBeforeSend: ea,
                        onInterrupt: eA ? es : void 0,
                        onUploadFile: ej,
                        onImport: g,
                        onSendToOtherProjects: e8 ? void 0 : eK.open,
                        onApprove: to,
                        questionOpen: e8,
                        secretPending: e4.ask?.form.kind === "keys",
                        modelSettings: I,
                        onModelSettingsChange: ev,
                        onDraftHasTextChange: ef,
                        queued: ti,
                        aiPaused: H?.blocked === !0,
                        visible: x,
                    }),
                ],
            }),
        ],
    });
}
let hv = new Set();
var hb = n(142397);
function hj(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let t = (0, m.bG)(
                    [eJ.Ay, eZ.A],
                    () => {
                        let t = eJ.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eZ.A.getGuild(t);
                        return null != n && (0, oz.Kt)(n);
                    },
                    [e],
                ),
                [n, l] = o.useState(() => hv.has(e));
            o.useEffect(() => {
                l(hv.has(e));
            }, [e]);
            let r = o.useCallback(() => {
                (hv.add(e), l(!0));
            }, [e]);
            return !t || n ? null : { message: eg.intl.string(ep.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eg.intl.string(eg.t.WAI6xu);
    return (0, u.jsxs)("div", {
        role: "status",
        className: hb.M0,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-sm/normal",
                color: "none",
                className: hb.Kk,
                children: (0, u.jsx)(ha.CircleInformationIcon, {
                    size: "xs",
                    color: ty.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-strong", className: hb.iU, children: n.message }),
            (0, u.jsx)("div", {
                className: hb.VN,
                children: (0, u.jsx)(nf.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, u.jsx)(nm.K, {
                        "aria-label": l,
                        icon: rp.XSmallIcon,
                        variant: "icon-only",
                        size: "sm",
                        onClick: n.onDismiss,
                    }),
                }),
            }),
        ],
    });
}
var hy = n(649361),
    hw = n(283973);
function hk(e) {
    let { projectId: t } = e,
        l = (0, m.bG)(
            [eJ.Ay],
            () => {
                let e = eJ.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, eJ.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = o.useRef(null);
    if (null == l) return null;
    let i = eg.intl.string(ep.default["08CnFY"]);
    return (0, u.jsx)(nw.Q, {
        targetElementRef: r,
        position: "bottom",
        align: "right",
        animationPosition: "top",
        ignoreModalClicks: !0,
        renderPopout: async () => {
            let { default: e } = await Promise.all([
                n.e(481442),
                n.e(441532),
                n.e(801342),
                n.e(808375),
                n.e(909915),
                n.e(193696),
            ]).then(n.bind(n, 165539));
            return () => (0, u.jsx)(e, { projectId: t, guildId: l, returnRef: r });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(lS.Ay.Icon, {
                ref: r,
                onClick: n,
                tooltip: l ? null : i,
                icon: hw.UserPlusIcon,
                "aria-label": i,
                "aria-haspopup": "dialog",
                "aria-expanded": l,
                selected: l,
            });
        },
    });
}
var hA = n(761508),
    hI = n(209695);
function hS(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1024) return `${Math.round(e)} B`;
    let t = e / 1024;
    if (t < 1024) return `${t >= 100 ? Math.round(t) : t.toFixed(1)} KB`;
    let n = t / 1024;
    if (n < 1024) return `${n >= 100 ? Math.round(n) : n.toFixed(1)} MB`;
    let l = n / 1024;
    return `${l >= 100 ? Math.round(l) : l.toFixed(1)} GB`;
}
function hC(e) {
    if (!Number.isFinite(e) || e < 0) return "\u2014";
    if (e < 1) return `${e.toFixed(2)} ms`;
    if (e < 1e3) return `${e >= 100 ? Math.round(e) : e.toFixed(1)} ms`;
    let t = e / 1e3;
    return t < 60 ? `${t >= 10 ? Math.round(t) : t.toFixed(1)} s` : `${Math.floor(t / 60)} m ${Math.round(t % 60)} s`;
}
function hN(e) {
    return Number.isFinite(e) ? e.toLocaleString() : "\u2014";
}
function hE(e) {
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) return e;
    let n = new Date();
    return t.getFullYear() === n.getFullYear() && t.getMonth() === n.getMonth() && t.getDate() === n.getDate()
        ? t.toLocaleTimeString()
        : t.toLocaleString();
}
function h_(e) {
    let t = e.split("/").filter((e) => "" !== e),
        n = t[t.length - 1] ?? e;
    return n.length > 12 ? n.slice(0, 12) : n;
}
function hM(e) {
    return eg.intl.string("preview" === e ? ep.default["2yLYlG"] : ep.default.eiAi57);
}
let hP = ["all", "preview", "stable", "web"];
function hR(e) {
    switch (e.reason) {
        case "local":
            return eg.intl.string(ep.default.mUeKML);
        case "unconfigured":
            return eg.intl.string(ep.default.bGefb5);
        case "unauthorized":
            return eg.intl.string(ep.default.KLx6Bb);
        default:
            return null != e.detail
                ? eg.intl.formatToPlainString(ep.default.t09Q6q, { detail: e.detail })
                : eg.intl.string(ep.default["t+tG59"]);
    }
}
function hT(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eg.intl.formatToPlainString(ep.default["XO/bN4"], {
              p50: hS(e.memory_p50_bytes ?? 0),
              p999: hS(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let hL = {
    logs: () => ep.default.KtPwZU,
    db: () => ep.default["7l+DFG"],
    db_preview: () => ep.default.FAuffi,
    runtime: () => ep.default["Gkl+ab"],
    runtime_preview: () => ep.default.ynpJzv,
    bot: () => ep.default["5/i0cj"],
    bot_preview: () => ep.default.m2jsnw,
};
var hD = n(911608),
    hF = n(177427),
    hO = n(400154);
function hq(e) {
    let { children: t } = e;
    return (0, u.jsx)("div", { className: hO.Mf, children: t });
}
function hG(e) {
    let { generatedAt: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)("div", {
        className: hF.KE,
        children: [
            (0, u.jsx)("div", {
                className: hF.IQ,
                children:
                    "loading" === n
                        ? (0, u.jsx)(tr.y, { type: tr.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eg.intl.string(ep.default.ZVByPX),
                            })
                          : null != t
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eg.intl.formatToPlainString(ep.default.INVO50, { time: hE(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(A.$, { variant: "secondary", size: "sm", text: eg.intl.string(ep.default.oKEgiu), onClick: l }),
        ],
    });
}
function hU(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t });
}
function h$(e) {
    let { title: t, children: n } = e;
    return (0, u.jsxs)("section", {
        className: hF.uW,
        "aria-label": t,
        children: [
            (0, u.jsx)(k.E, { variant: "body-xs/semibold", color: "text-muted", className: hF.Gf, children: t }),
            n,
        ],
    });
}
function hB(e) {
    let { label: t, value: n, hint: l, critical: r = !1, icon: i, state: a } = e;
    return (0, u.jsxs)("div", {
        className: hF.N8,
        children: [
            (0, u.jsxs)("div", {
                className: hF.x7,
                children: [
                    (0, u.jsxs)("span", {
                        className: hF.kS,
                        children: [i, (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t })],
                    }),
                    (0, u.jsxs)("span", {
                        className: hF.kS,
                        children: [
                            a,
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: r ? "text-feedback-critical" : "text-default",
                                children: n,
                            }),
                        ],
                    }),
                ],
            }),
            null != l && (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
        ],
    });
}
function hz(e) {
    let { label: t, used: n, max: l, formatValue: r } = e,
        i = l > 0 ? Math.min(1, Math.max(0, n / l)) : 0,
        a = i >= 0.9;
    return (0, u.jsxs)("div", {
        className: hF.N8,
        children: [
            (0, u.jsxs)("div", {
                className: hF.x7,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/medium",
                        color: a ? "text-feedback-critical" : "text-default",
                        children: `${r(n)} / ${r(l)}`,
                    }),
                ],
            }),
            (0, u.jsx)(hD.z, {
                value: 100 * i,
                valueLabel: `${r(n)} of ${r(l)}`,
                "aria-label": t,
                className: a ? hF.dh : void 0,
            }),
        ],
    });
}
function hW(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(hB, {
            label: eg.intl.string(ep.default.SXP7pD),
            value: eg.intl.string(ep.default.E5hKVi),
            hint: hR(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(hB, {
            label: eg.intl.string(ep.default.SXP7pD),
            value: "\u2014",
            hint: eg.intl.string(ep.default.AGvoMJ),
        });
    let l = hT(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hB, { label: eg.intl.string(ep.default["H/X+FI"]), value: hC(n.cpu_ms) }),
            null != l ? (0, u.jsx)(hB, { label: eg.intl.string(ep.default.lmFmMO), value: l }) : null,
        ],
    });
}
function hK(e) {
    let { analytics: t } = e,
        n = eg.intl.string(ep.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(h$, { title: n, children: (0, u.jsx)(hU, { children: hR(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? hL[t] : null) ? eg.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(h$, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(hU, { children: eg.intl.string(ep.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          hB,
                          {
                              label: n,
                              value: eg.intl.formatToPlainString(ep.default["w/2voO"], { cpu: hC(t.cpu_ms) }),
                              hint: hT(t) ?? void 0,
                          },
                          t.role,
                      );
                  }),
    });
}
function hH(e) {
    let { title: t, preview: n, stable: l, renderEnv: r } = e,
        i = [];
    return (
        null != n && i.push((0, u.jsx)(o.Fragment, { children: r("preview", n) }, "preview")),
        null != l && i.push((0, u.jsx)(o.Fragment, { children: r("stable", l) }, "stable")),
        (0, u.jsx)(h$, {
            title: t,
            children: i.length > 0 ? i : (0, u.jsx)(hU, { children: eg.intl.string(ep.default.umcjif) }),
        })
    );
}
function hV(e) {
    var t;
    let { env: n, bot: l } = e;
    return l.ever_started
        ? (0, u.jsxs)(u.Fragment, {
              children: [
                  (0, u.jsx)(hB, {
                      label: eg.intl.formatToPlainString(ep.default["01ZMS4"], { env: hM(n) }),
                      value: ((t = l.connected), eg.intl.string(t ? ep.default.Wv025I : ep.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(hB, {
                      label: eg.intl.string(ep.default["z1dh+F"]),
                      value: hN(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${hE(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(hB, { label: eg.intl.string(ep.default.Iz5GnJ), value: hN(l.guild_count) }),
                  (0, u.jsx)(hB, {
                      label: eg.intl.string(ep.default["7UqtNv"]),
                      value: hN(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eg.intl.formatToPlainString(ep.default.MasSly, {
                                    code: l.last_close_code,
                                    time: hE(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default["x3+JXJ"]),
                            value: hN(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(hB, { label: hM(n), value: eg.intl.string(ep.default.lTHQss) });
}
function hX(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(hB, {
        label: hM(t),
        value: eg.intl.formatToPlainString(ep.default["Xq+wHT"], {
            requests: hN(n.requests),
            failures: hN(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eg.intl.formatToPlainString(ep.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: hE(n.last_failure.at),
                  })
                : eg.intl.formatToPlainString(ep.default["7KlGT6"], { time: hE(n.since) }),
    });
}
function hY(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hB, {
                label: eg.intl.formatToPlainString(ep.default["92gVTm"], { env: hM(t) }),
                value: hN(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    hB,
                    {
                        label: eg.intl.formatToPlainString(ep.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eg.intl.formatToPlainString(ep.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eg.intl.formatToPlainString(ep.default.wxAWNv, { time: hE(e.next_run_at) })
                                  : void 0,
                    },
                    `${t}-${e.id}`,
                ),
            ),
        ],
    });
}
function hZ(e) {
    let { env: t, metrics: n } = e;
    return (0, u.jsx)(hB, {
        label: hM(t),
        value: eg.intl.formatToPlainString(ep.default.suAOj9, { calls: hN(n.calls), errors: hN(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function hQ(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(h$, {
            title: t,
            children: (0, u.jsx)(hU, { children: eg.intl.string(ep.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(h$, {
        title: t,
        children: [
            (0, u.jsx)(hB, {
                label: eg.intl.string(ep.default.xtD4Zp),
                value: hN(n.requests),
                hint: eg.intl.formatToPlainString(ep.default["7KlGT6"], { time: hE(n.since) }),
            }),
            (0, u.jsx)(hB, { label: eg.intl.string(ep.default.gfRhR3), value: hN(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hz, {
                              label: eg.intl.string(ep.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: hC,
                          }),
                          (0, u.jsx)(hB, {
                              label: eg.intl.string(ep.default.mSKImM),
                              value: hC(n.cpu_ms_total / n.requests),
                              hint: eg.intl.formatToPlainString(ep.default.JqMU05, {
                                  total: hC(n.cpu_ms_total),
                                  wall: hC(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(hB, {
                      label: eg.intl.string(ep.default.LEJ5r3),
                      value: eg.intl.string(ep.default["2Ekb2b"]),
                      hint: eg.intl.string(ep.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(hB, { label: eg.intl.string(ep.default.xvmL1D), value: hC(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(hB, {
                      label: eg.intl.string(ep.default["4sQYwH"]),
                      value: hN(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(hB, {
                label: eg.intl.string(ep.default.bQenOy),
                value: hN(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eg.intl.formatToPlainString(ep.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(hB, { label: eg.intl.string(ep.default.xgpn4Y), value: h_(n.build) }) : null,
        ],
    });
}
function hJ(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eg.intl.string(ep.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: hM("preview"), metrics: l },
                  { key: "stable", label: hM("stable"), metrics: n },
              ];
    return (0, u.jsx)(h$, {
        title: eg.intl.string(ep.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(hB, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(hB, {
                                  label: eg.intl.formatToPlainString(ep.default.u7kJJ4, { env: n }),
                                  value: hS(l.r2_bytes),
                                  hint: eg.intl.formatToPlainString(
                                      l.r2_truncated ? ep.default.lH0oQw : ep.default.m9h02S,
                                      { count: hN(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(hz, {
                                        label: eg.intl.formatToPlainString(ep.default.mnbPqt, { env: n }),
                                        used: l.db_bytes,
                                        max: i.db_bytes,
                                        formatValue: hS,
                                    })
                                  : null,
                          ],
                      },
                      t,
                  );
        }),
    });
}
function h0(e) {
    let { status: t, fetchState: n, onRefresh: l } = e;
    return (0, u.jsxs)(hq, {
        children: [
            (0, u.jsx)(hG, { generatedAt: t?.generated_at ?? null, fetchState: n, onRefresh: l }),
            null != t
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hQ, {
                              title: eg.intl.string(ep.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hQ, {
                              title: eg.intl.string(ep.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hJ, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(hH, {
                                    title: eg.intl.string(ep.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hV, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(hH, {
                                    title: eg.intl.string(ep.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hX, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(hH, {
                                    title: eg.intl.string(ep.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hY, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(hH, {
                                    title: eg.intl.string(ep.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hZ, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(hK, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(h$, {
                              title: eg.intl.string(ep.default.fQMpFp),
                              children: [
                                  (0, u.jsx)(hB, {
                                      label: hM("preview"),
                                      value:
                                          null != t.deployments.preview_build
                                              ? h_(t.deployments.preview_build)
                                              : "\u2014",
                                  }),
                                  (0, u.jsx)(hB, {
                                      label: hM("stable"),
                                      value:
                                          null != t.deployments.stable_build
                                              ? h_(t.deployments.stable_build)
                                              : "\u2014",
                                  }),
                              ],
                          }),
                      ],
                  })
                : null,
        ],
    });
}
var h1 = n(207438),
    h2 = n(365199),
    h5 = n(683438),
    h4 = n(564218),
    h3 = n(488412),
    h6 = n(667931);
function h7(e, t) {
    let n = t.trim().toLowerCase();
    return "" === n
        ? e
        : e.filter((e) =>
              (function (e) {
                  let t = [e.name];
                  for (let n of e.spans)
                      for (let e of (t.push(n.name, n.error ?? ""),
                      [...Object.values(n.attrs ?? {}), ...Object.values(n.details ?? {})]))
                          t.push(String(e));
                  return t.join(" ").toLowerCase();
              })(e).includes(n),
          );
}
var h8 = n(36986),
    h9 = n(311540),
    pe = n(747653),
    pt = n(880449);
function pn(e) {
    return { kind: "launch", trace: e.trace, launchId: e.launchId };
}
var pl = n(575759),
    pr = n(296032),
    pi = n(872892);
let pa = { running: pi.Vf, ok: pi.mo, error: pi.Sr };
function ps(e) {
    let { status: t } = e;
    return (0, u.jsx)("span", { className: `${pi.Om} ${pa[t]}`, role: "img", "aria-label": h3.Pv[t] });
}
function pu(e, t) {
    (0, lE.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function po(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(nZ.D, {
        className: pi.nM,
        onClick: n,
        children: [
            (0, u.jsxs)("div", {
                className: pi.sU,
                children: [
                    (0, u.jsx)(ps, { status: (0, h6.lQ)(t) }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/semibold",
                        color: "text-default",
                        className: pi._k,
                        children: t.name,
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        tabularNumbers: !0,
                        children: (0, h3.LK)(t),
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                children: (0, h3.Tl)(t),
            }),
            null == l
                ? null
                : (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-feedback-critical", children: l }),
        ],
    });
}
function pc(e) {
    let { projectId: t, traces: n } = e,
        l = o.useRef(null),
        r = o.useCallback(() => {
            let e = JSON.stringify({
                kind: "conjure.timing_traces",
                version: 1,
                project_id: t,
                exported_at: new Date().toISOString(),
                traces: n,
            });
            (0, h4.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: nw.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(nk.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eg.intl.string(ep.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(nA.rX, {
                    children: (0, u.jsx)(nA.Dr, {
                        id: "export",
                        label: eg.intl.string(ep.default.Vfxk7i),
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, u.jsx)(nm.K, {
                ...e,
                buttonRef: l,
                icon: h2.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "More",
                "aria-haspopup": "menu",
                "aria-expanded": n,
            });
        },
    });
}
function pd(e) {
    let t,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        { projectId: f } = e,
        [h, p] = o.useState(""),
        g =
            ((t = (0, m.yK)([mT.A], () => mT.A.getTimingTraces(f), [f])),
            (l = (0, m.yK)(
                [eJ.Ay],
                () => {
                    let e = eJ.Ay.getProject(f);
                    return null == e ? [] : [e.application_id, e.preview_application_id];
                },
                [f],
            )),
            (r = (0, m.bG)([pe.A], () => pe.A.getRecords())),
            (i = o.useMemo(
                () =>
                    r
                        .filter((e) => l.includes(e.applicationId))
                        .map((e) => ({ launchId: e.launchId, trace: (0, pt.x)(e) })),
                [l, r],
            )),
            (a = o.useMemo(() => h7(t, h), [t, h])),
            (s = o.useMemo(() => {
                let e;
                return (
                    (e = new Set(
                        h7(
                            i.map((e) => e.trace),
                            h,
                        ),
                    )),
                    i.filter((t) => e.has(t.trace))
                );
            }, [i, h])),
            (c = o.useMemo(
                () =>
                    (function (e, t) {
                        let n,
                            l = [...e].reverse(),
                            r = [
                                ...((n = [...t]).sort((e, t) => e.trace.started_at - t.trace.started_at), n),
                            ].reverse(),
                            i = [],
                            a = 0;
                        for (let e of l) {
                            for (; a < r.length && r[a].trace.started_at > e.started_at;) (i.push(pn(r[a])), (a += 1));
                            i.push({ kind: "worker", trace: e });
                        }
                        for (let e of r.slice(a)) i.push(pn(e));
                        return i;
                    })(a, s),
                [a, s],
            )),
            (d = o.useMemo(() => (0, h9.J)(h8.S, a), [a])),
            { entries: c, workerTraces: a, workerStats: d, isEmpty: 0 === t.length && 0 === i.length });
    return g.isEmpty
        ? (0, u.jsxs)("div", {
              className: pi.Ie,
              children: [
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eg.intl.string(ep.default["25ufLG"]),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eg.intl.string(ep.default.HEpbKX),
                  }),
                  (0, u.jsx)(pl.y, {}),
              ],
          })
        : (0, u.jsxs)("div", {
              className: pi.nd,
              children: [
                  (0, u.jsxs)("div", {
                      className: pi.Ko,
                      children: [
                          (0, u.jsx)("div", {
                              className: pi.fH,
                              children: (0, u.jsx)(h5.I, {
                                  query: h,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: eg.intl.string(ep.default.zNEBix),
                                  "aria-label": eg.intl.string(ep.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(pl.y, {}),
                          (0, u.jsx)(pc, { projectId: f, traces: g.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(rm.Ch, {
                      className: pi.XG,
                      children: [
                          (0, u.jsx)(pr.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eg.intl.string(ep.default.qr85rh),
                                })
                              : (0, u.jsx)("ul", {
                                    className: pi.p_,
                                    "aria-label": "Traces",
                                    children: g.entries.map((e) =>
                                        (0, u.jsx)(
                                            "li",
                                            {
                                                children: (0, u.jsx)(po, {
                                                    trace: e.trace,
                                                    onOpen: () =>
                                                        (function (e, t) {
                                                            if ("launch" === t.kind) {
                                                                var l;
                                                                return void ((l = t.launchId),
                                                                (0, lE.mM)(async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(510016),
                                                                        n.e(514721),
                                                                    ]).then(n.bind(n, 911928));
                                                                    return (t) => (0, u.jsx)(e, { ...t, launchId: l });
                                                                }));
                                                            }
                                                            pu(e, t.trace.id);
                                                        })(f, e),
                                                }),
                                            },
                                            e.trace.id,
                                        ),
                                    ),
                                }),
                      ],
                  }),
              ],
          });
}
var pf = n(678708),
    pm = n(414499),
    ph = n(714800),
    pp = n(81466),
    pg = n(424383),
    px = n(816943),
    pv = n(268791),
    pb = n(872351),
    pj = n(708988);
let py = "Restart Agent",
    pw = { ok: ["OK", "ok"], near: ["Near the Limit", "warning"], over: ["Over the Limit", "error"] };
function pk(e) {
    return null != e && "" !== e ? e.slice(0, 12) : "None";
}
function pA(e, t) {
    return { label: e, value: null != t && "" !== t ? hE(t) : "Unknown", icon: "calendar" };
}
function pI(e) {
    for (let [t, n] of [
        ["GB", 1e9],
        ["MB", 1e6],
        ["KB", 1e3],
    ])
        if (e >= n) return `${Number((e / n).toFixed(1))} ${t}`;
    return `${e} B`;
}
function pS(e, t, n, l) {
    let [r, i] = pw[n.status];
    return { label: e, value: `${pI(n.bytes)} of ${pI(n.max)} \xb7 ${r}`, hint: l, icon: t, state: i };
}
function pC(e) {
    if (null == e) return { label: "Last Save", value: "None since this agent instance started", icon: "save" };
    let t = hE(e.at);
    return e.ok
        ? { label: "Last Save", value: `OK (${e.status ?? "saved"})`, hint: t, icon: "save", state: "ok" }
        : {
              label: "Last Save",
              value: "Failed",
              hint: null != e.error ? `${t} \xb7 ${e.error}` : t,
              icon: "save",
              state: "error",
          };
}
let pN = { main: "Main vs Remote", wip: "WIP vs Remote" };
function pE(e) {
    let t = `container ${pk(e.local)} \xb7 remote ${pk(e.remote)}`,
        n = e.ahead ?? 0,
        l = e.behind ?? 0,
        r = { label: pN[e.ref], icon: "remote", hint: t };
    switch (e.state) {
        case "in_sync":
            return { ...r, value: "In Sync", state: "ok" };
        case "ahead":
            return { ...r, value: `${hN(n)} Ahead`, hint: `${t} \xb7 not pushed yet`, state: "ahead" };
        case "behind":
            return { ...r, value: `${hN(l)} Behind`, state: "behind" };
        case "diverged":
            return { ...r, value: `Diverged (${hN(n)} Ahead, ${hN(l)} Behind)`, state: "error" };
        case "not_fetched":
            return { ...r, value: "Behind", hint: `${t} \xb7 the remote head isn't in the container`, state: "behind" };
        case "missing_remote":
            return { ...r, value: "Missing on Remote", state: "error" };
        case "missing_local":
            return { ...r, value: "Missing in Container", state: "warning" };
    }
}
let p_ = ["main", "wip"],
    pM = {
        checkout: pf.FolderIcon,
        edit: ar.PencilIcon,
        remote: pm.CloudIcon,
        commits: ph.ListNumberedIcon,
        calendar: pp.CalendarIcon,
        save: pg.SaveIcon,
        objects: o5.ServerIcon,
        download: px.CloudDownloadIcon,
        size: pv.SpeedometerIcon,
        file: dj.FileIcon,
    },
    pP = {
        ok: [cl.CircleCheckIcon, ty.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [rS.WarningIcon, ty.A.colors.ICON_FEEDBACK_WARNING],
        error: [cy.CircleXIcon, ty.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [pb.ArrowSmallUpIcon, ty.A.colors.ICON_MUTED],
        behind: [pj.ArrowSmallDownIcon, ty.A.colors.ICON_MUTED],
    };
function pR(e) {
    let { projectId: t } = e,
        { state: n } = {
            state: (0, m.bG)([mT.A], () => mT.A.getGitInfoState(t), [t]),
            load: o.useCallback(() => (0, h1.DK)(t), [t]),
        },
        l = (function (e) {
            let { pending: t, error: n, info: l, observedAt: r } = e;
            if (t) return { line: "Reading the repository", critical: !1 };
            if (null != n) return { line: n, critical: !0 };
            if (null == r) return { line: "", critical: !1 };
            let i = [];
            if (null != l) {
                l.running
                    ? null != l.localError
                        ? i.push([`Workspace unreadable: ${l.localError}`, !0])
                        : null != l.localWarning && i.push(["Read stopped early; some rows were not read", !0])
                    : i.push(["Workspace not running", !1]);
                let { status: e, error: t } = l.remote;
                ("missing" === e && i.push(["Remote repository missing", !0]),
                    "error" === e && i.push([`Remote read failed: ${t ?? "unknown error"}`, !0]),
                    "disabled" === e && i.push(["Source repositories are off", !1]));
            }
            return {
                line: [
                    `Updated ${hE(r)}`,
                    ...i.map((e) => {
                        let [t] = e;
                        return t;
                    }),
                ].join(" \xb7 "),
                critical: i.some((e) => {
                    let [, t] = e;
                    return t;
                }),
            };
        })(n);
    return (0, u.jsxs)(h$, {
        title: eg.intl.string(ep.default.yMn68a),
        children: [
            (0, u.jsx)("div", {
                className: hO.Lj,
                children:
                    "" !== l.line &&
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/normal",
                        role: "status",
                        color: l.critical ? "text-feedback-critical" : "text-muted",
                        children: l.line,
                    }),
            }),
            null != n.info &&
                (function (e) {
                    var t;
                    let n;
                    if (!e.running || null != e.localError) return [pC(e.lastSave)];
                    if (!e.checkout)
                        return [
                            { label: "Resume", value: "Never Cloned", icon: "checkout", state: "error" },
                            pC(e.lastSave),
                        ];
                    let l = [{ label: "Resume", value: "OK", icon: "checkout", state: "ok" }];
                    void 0 !== e.dirtyFiles &&
                        l.push({
                            label: "Uncommitted Files",
                            value: null == e.dirtyFiles ? "Unknown" : hN(e.dirtyFiles),
                            hint: null == e.dirtyFiles ? "git status didn't finish in time." : void 0,
                            icon: "edit",
                        });
                    let r = p_.flatMap((t) => e.comparisons?.find((e) => e.ref === t) ?? []);
                    (r.length > 0
                        ? l.push(...r.map(pE))
                        : l.push(
                              { label: "Main", value: pk(e.heads.main), icon: "remote" },
                              { label: "WIP", value: pk(e.heads.wip), icon: "remote" },
                          ),
                        l.push(
                            { label: "Commits", value: null != e.commits ? hN(e.commits) : "Unknown", icon: "commits" },
                            pA("Oldest Commit", e.oldest),
                            pA("Newest Commit", e.newest),
                            pC(e.lastSave),
                        ),
                        null != e.objects &&
                            l.push(
                                ((n = 1 === (t = e.objects).packs ? "1 pack" : `${hN(t.packs)} packs`),
                                {
                                    label: "Objects",
                                    value: `${hN(t.loose)} loose (${hS(t.looseBytes)}) \xb7 ${hN(t.packed)} packed in ${n} (${hS(t.packBytes)})`,
                                    hint: t.garbage > 0 ? `${hN(t.garbage)} garbage files` : void 0,
                                    icon: "objects",
                                }),
                            ));
                    let i = (function (e) {
                        if (null == e.partialClone) return null;
                        let t = { label: "Partial Clone", icon: "download" };
                        return e.partialClone
                            ? null == e.missingObjects
                                ? { ...t, value: "Yes", hint: "Counting objects not downloaded didn't finish in time." }
                                : {
                                      ...t,
                                      value: `Yes \xb7 ${hN(e.missingObjects)} not downloaded`,
                                      hint: "Fetched on demand; this read never fetches.",
                                  }
                            : { ...t, value: "No" };
                    })(e);
                    return (
                        null != i && l.push(i),
                        null != e.localBytes &&
                            l.push(
                                pS(
                                    "Repository Size",
                                    "size",
                                    e.localBytes,
                                    "Local copy: every commit, but only the file versions this container has read.",
                                ),
                            ),
                        null === e.largestFile
                            ? l.push({
                                  label: "Largest File",
                                  value: "Unknown",
                                  hint: "The scan for it didn't finish in time.",
                                  icon: "file",
                              })
                            : null != e.largestFile &&
                              l.push(
                                  pS("Largest File", "file", e.largestFile, "Largest file version in the local copy."),
                              ),
                        l
                    );
                })(n.info).map((e) => {
                    let { label: t, value: n, hint: l, icon: r, state: i } = e,
                        a = pM[r],
                        [s, o] = null != i ? pP[i] : [null, void 0];
                    return (0, u.jsx)(
                        hB,
                        {
                            label: t,
                            value: n,
                            hint: l,
                            critical: "error" === i,
                            icon: (0, u.jsx)(a, { size: "xs", color: ty.A.colors.ICON_MUTED }),
                            state: null != s ? (0, u.jsx)(s, { size: "xs", color: o }) : void 0,
                        },
                        t,
                    );
                }),
        ],
    });
}
function pT(e) {
    let { projectId: t } = e,
        {
            state: n,
            busy: l,
            clearAlarm: r,
            setClearAlarm: i,
            confirmCopy: a,
            restart: s,
        } = (function (e) {
            let t = (0, m.bG)([mT.A], () => mT.A.getRestartAgentState(e), [e]),
                [n, l] = o.useState(!1),
                r = "restarting" === t.phase ? t.startedAt : null,
                i = "restarted" === t.phase ? t.instanceSince : null,
                a = o.useRef(i);
            (o.useEffect(() => {
                null != i && i !== a.current && ((a.current = i), (0, h1.DK)(e));
            }, [e, i]),
                o.useEffect(() => {
                    if (null == r) return;
                    function t() {
                        let t = mT.A.getInstancePollRequestedAt(e);
                        (null != t && Date.now() - t < 1e4) || (0, h1.gX)(e);
                    }
                    t();
                    let n = setInterval(t, 2e3),
                        l = setTimeout(
                            () =>
                                tu.h.dispatch({
                                    type: "CONJURE_RESTART_AGENT_RESULT",
                                    projectId: e,
                                    outcome: "timed_out",
                                    reason: "No new agent instance answered within 60 s",
                                    observedAt: new Date().toISOString(),
                                }),
                            Math.max(5e3, r + 6e4 - Date.now()),
                        );
                    return () => {
                        (clearInterval(n), clearTimeout(l));
                    };
                }, [e, r]));
            let s = o.useCallback(() => (0, h1.VW)(e, n), [e, n]);
            return {
                state: t,
                busy: "pending" === t.phase || "restarting" === t.phase,
                clearAlarm: n,
                setClearAlarm: l,
                confirmCopy: {
                    title: "Restart Agent?",
                    body: `Ends this project's agent instance; the next request starts a new one. Lost: in-memory state and any running turn. Kept: saved data (conversation, settings, storage) and the container disk. ${n ? "The pending alarm is cleared, so scheduled wakeups wait until something sets it again." : "The pending alarm is kept."}`,
                    confirm: py,
                },
                restart: s,
            };
        })(t),
        c = o.useCallback(() => {
            (0, ed.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: hO.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: hO.nM,
                children: [
                    (0, u.jsx)(iH.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: nS.RetryIcon,
                        text: py,
                        loading: l,
                        disabled: l,
                        onClick: c,
                    }),
                ],
            }),
            (0, u.jsx)(k.E, {
                variant: "body-xs/normal",
                role: "status",
                color: "failed" === n.phase ? "text-feedback-critical" : "text-muted",
                children: (function (e) {
                    switch (e.phase) {
                        case "idle":
                            return "Starts a new agent instance; the container keeps running.";
                        case "pending":
                            return "Asking the worker to restart.";
                        case "restarting":
                            return "Restarting; waiting for a new instance to answer.";
                        case "restarted":
                            return `Restarted \xb7 new instance since ${hE(e.instanceSince)}`;
                        case "failed":
                            return `Failed: ${e.reason} \xb7 ${hE(e.observedAt)}`;
                    }
                })(n),
            }),
        ],
    });
}
function pL(e, t) {
    return (0, u.jsx)(hB, {
        label: e,
        value: eg.intl.formatToPlainString(ep.default.yHJxuP, { count: hN((0, hs.aM)(t)) }),
        hint: eg.intl.formatToPlainString(ep.default.yxj1Va, {
            input: hN(t.input_tokens),
            output: hN(t.output_tokens),
            cacheRead: hN(t.cache_read_input_tokens),
        }),
    });
}
function pD(e) {
    let t,
        n,
        l,
        r,
        i,
        a,
        s,
        c,
        d,
        f,
        { projectId: h, status: p, fetchState: g, onRefresh: x } = e,
        {
            lastTurn: v,
            lastCompaction: b,
            lastDecline: j,
            forceState: y,
            restartState: w,
            turnRunning: I,
            handleForceCompaction: S,
            handleForceCompactionOverride: C,
            handleRestartWorkspace: N,
            lifetime: E,
            limits: _,
            session: M,
            contextCeiling: P,
        } = ((t = (0, m.bG)([mT.A], () => mT.A.getLastTurnUsage(h), [h])),
        (n = (0, m.bG)([mT.A], () => mT.A.getLastCompaction(h), [h])),
        (l = (0, m.bG)([mT.A], () => mT.A.getLastCompactionDecline(h), [h])),
        (r = (0, m.bG)([mT.A], () => mT.A.getForceCompactionState(h), [h])),
        (i = (0, m.bG)([mT.A], () => mT.A.getSandboxRestartState(h), [h])),
        (a = (0, m.bG)([tC.A], () => tC.A.isThinking(h), [h])),
        (s = o.useCallback(() => (0, h1.Lj)(h), [h])),
        (c = o.useCallback(() => (0, h1.Lj)(h, !0), [h])),
        (d = o.useCallback(() => (0, h1.bq)(h), [h])),
        (f = p?.agent?.limits ?? null),
        {
            lastTurn: t,
            lastCompaction: n,
            lastDecline: l,
            forceState: r,
            restartState: i,
            turnRunning: a,
            handleForceCompaction: s,
            handleForceCompactionOverride: c,
            handleRestartWorkspace: d,
            lifetime: p?.agent?.lifetime ?? null,
            limits: f,
            session: p?.agent?.session ?? null,
            contextCeiling: n?.promptCeiling ?? f?.context_window_tokens ?? null,
        });
    return (0, u.jsxs)("div", {
        className: hO.Mf,
        children: [
            (0, u.jsx)(hG, { generatedAt: p?.generated_at ?? null, fetchState: g, onRefresh: x }),
            (0, u.jsx)(h$, {
                title: eg.intl.string(ep.default.JghNal),
                children:
                    null == E
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eg.intl.string(ep.default.s0U5Fv),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hB, {
                                      label: eg.intl.string(ep.default["9nqym2"]),
                                      value: hN((0, hs.a7)(E.cost_usd)),
                                      hint: eg.intl.formatToPlainString(ep.default.NCdUIh, { count: hN(E.turns) }),
                                  }),
                                  pL(eg.intl.string(ep.default.xtxP0e), E.orchestrator),
                                  pL(eg.intl.string(ep.default["9Sj3SX"]), E.codegen),
                                  pL(eg.intl.string(ep.default.ANCEo3), (0, hs.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(hB, {
                                          label: eg.intl.string(ep.default.SQHm7C),
                                          value: Object.entries(p.agent.outcomes)
                                              .sort((e, t) => {
                                                  let [, n] = e,
                                                      [, l] = t;
                                                  return l - n;
                                              })
                                              .map((e) => {
                                                  let [t, n] = e;
                                                  return `${hN(n)} ${t}`;
                                              })
                                              .join(" \xb7 "),
                                      }),
                              ],
                          }),
            }),
            (0, u.jsx)(h$, {
                title: eg.intl.string(ep.default.dZHPE5),
                children:
                    null == v
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eg.intl.string(ep.default.DfVjal),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  pL(eg.intl.string(ep.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(hB, {
                                      label: eg.intl.string(ep.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, hs.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(h$, {
                title: eg.intl.string(ep.default.NbRk9a),
                children: [
                    null != b && null != P
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hz, {
                                      label: eg.intl.string(ep.default.Kw5wiQ),
                                      used: b.tokensAfter,
                                      max: P,
                                      formatValue: hN,
                                  }),
                                  (0, u.jsx)(hB, {
                                      label: eg.intl.string(ep.default.mRbSns),
                                      value: `${hN(b.tokensBefore)} \u{2192} ${hN(b.tokensAfter)}`,
                                      hint: eg.intl.formatToPlainString(ep.default.Vq3skS, {
                                          count: hN(b.retainedMessages),
                                          time: hE(b.observedAt),
                                      }),
                                  }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children:
                                  null != P
                                      ? eg.intl.formatToPlainString(ep.default.GMLCNv, { ceiling: hN(P) })
                                      : eg.intl.string(ep.default.s0U5Fv),
                          }),
                    null != j &&
                        (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default["4BX5KK"]),
                            value: `${hN(j.projected)} / ${hN(j.threshold)}`,
                            critical: !0,
                            hint: eg.intl.formatToPlainString(ep.default["6ngCax"], { time: hE(j.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: hO.Lj,
                        children: [
                            (0, u.jsx)(A.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eg.intl.string(ep.default["1EiJeb"]),
                                disabled: "pending" === y,
                                onClick: S,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof y && "compacted" !== y.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eg.intl.string(ep.default.wox6Ev);
                                    if ("pending" === e) return eg.intl.string(ep.default.OcPHQ1);
                                    let t = hE(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eg.intl.formatToPlainString(ep.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ep.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ep.default.YZb4hK
                                              : ep.default.ZoUSVK;
                                    return eg.intl.formatToPlainString(n, {
                                        reason: e.reason ?? eg.intl.string(ep.default["8bqZ/R"]),
                                        time: t,
                                    });
                                })(y),
                            }),
                            "object" == typeof y &&
                                !0 === y.pendingTurn &&
                                (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        (0, u.jsx)(A.$, {
                                            variant: "critical-primary",
                                            size: "sm",
                                            text: eg.intl.string(ep.default.ZxG2AI),
                                            onClick: C,
                                        }),
                                        (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eg.intl.string(ep.default.V73vdN),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    (0, u.jsxs)("div", {
                        className: hO.Lj,
                        children: [
                            (0, u.jsx)(A.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eg.intl.string(ep.default["5qCjBu"]),
                                loading: "pending" === w,
                                disabled: "pending" === w || I,
                                onClick: N,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                role: "status",
                                color:
                                    "object" == typeof w && "restarted" !== w.outcome
                                        ? "text-feedback-critical"
                                        : "text-muted",
                                children: (function (e) {
                                    if ("idle" === e) return eg.intl.string(ep.default.mlok8D);
                                    if ("pending" === e) return eg.intl.string(ep.default["1ugSyK"]);
                                    let t = hE(e.observedAt);
                                    return eg.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ep.default["76mfqO"] : ep.default.FiVRoT,
                                        { reason: e.reason ?? "", time: t },
                                    );
                                })(w),
                            }),
                        ],
                    }),
                    (0, u.jsx)(pT, { projectId: h }),
                ],
            }),
            (0, u.jsx)(pR, { projectId: h }),
            (null != M || p?.analytics != null) &&
                (0, u.jsxs)(h$, {
                    title: eg.intl.string(ep.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(hB, {
                                        label: eg.intl.string(ep.default.CLXHAs),
                                        value: hE(M.instance_since),
                                        hint: eg.intl.string(ep.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(hB, {
                                        label: eg.intl.string(ep.default["8V8e1Z"]),
                                        value: hN(M.sockets),
                                    }),
                                    (0, u.jsx)(hB, {
                                        label: eg.intl.string(ep.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eg.intl.string(ep.default.Wv025I)
                                            : eg.intl.string(ep.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, u.jsx)(hB, {
                                            label: eg.intl.string(ep.default["3oUYnv"]),
                                            value: hN(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, u.jsx)(hW, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(h$, {
                    title: eg.intl.string(ep.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default.IlDBN3),
                            value: hN(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default["ZdzKR+"]),
                            value: eg.intl.formatToPlainString(ep.default.yHJxuP, {
                                count: hN(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default.cIhN2W),
                            value: eg.intl.formatToPlainString(ep.default.yHJxuP, {
                                count: hN(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(hB, {
                            label: eg.intl.string(ep.default["+fOn/q"]),
                            value: hN(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(hB, { label: eg.intl.string(ep.default.kIHga0), value: hN(_.max_build_attempts) }),
                        (0, u.jsx)(hB, { label: eg.intl.string(ep.default.Iw03yW), value: hN(_.max_session_attempts) }),
                    ],
                }),
        ],
    });
}
var pF = n(237528),
    pO = n(629584),
    pq = n(697361),
    pG = n(531893);
function pU(e) {
    let { state: t } = e;
    return "failed" !== t.status
        ? null
        : (0, u.jsx)("div", {
              className: pG.ut,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-feedback-critical",
                  children: eg.intl.string(ep.default.h1SE6R),
              }),
          });
}
function p$(e) {
    let { state: t, emptyTitle: n, emptyBody: l } = e;
    return "failed" === t.status
        ? (0, u.jsxs)("div", {
              className: pG.qf,
              children: [
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/medium",
                      color: "text-default",
                      children: eg.intl.string(ep.default.h1SE6R),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eg.intl.string(ep.default["8SErdg"]),
                  }),
              ],
          })
        : (0, u.jsxs)("div", {
              className: pG.qf,
              children: [
                  (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-default", children: n }),
                  (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-muted", children: l }),
              ],
          });
}
function pB(e) {
    let { state: t } = e;
    return t.truncated
        ? (0, u.jsx)("div", {
              className: pG.ps,
              children: (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: eg.intl.string(ep.default.V7Ri8H),
              }),
          })
        : null;
}
var pz = n(109079);
let pW = o.memo(function (e) {
    var t;
    let { entry: n, showSource: l } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useMemo(
            () =>
                (function (e) {
                    let t;
                    if (e.length > 16e3) return null;
                    let n = e.indexOf("{"),
                        l = e.indexOf("["),
                        r = -1 === n ? l : -1 === l ? n : Math.min(n, l);
                    if (-1 === r) return null;
                    let i = e.slice(r).trim();
                    if (i.length < 2) return null;
                    try {
                        t = JSON.parse(i);
                    } catch {
                        return null;
                    }
                    if ("object" != typeof t || null == t) return null;
                    let a = e.slice(0, r).trim(),
                        s = JSON.stringify(t, null, 2);
                    return Array.isArray(t)
                        ? { prefix: a, pretty: s, marker: "[\u2026]", size: t.length }
                        : { prefix: a, pretty: s, marker: "{\u2026}", size: Object.keys(t).length };
                })(n.message),
            [n.message],
        ),
        c = "error" === n.level ? "text-feedback-critical" : "text-default";
    return (0, u.jsxs)("div", {
        className: pz.vK,
        children: [
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "text-subtle",
                className: pz.Mt,
                selectable: !0,
                children: (0, pq.R)(n.ts) ?? n.ts,
            }),
            (0, u.jsx)(k.E, {
                tag: "span",
                variant: "footnote/semibold",
                color:
                    "error" === (t = n.level)
                        ? "text-feedback-critical"
                        : "warn" === t
                          ? "text-feedback-warning"
                          : "text-muted",
                className: pz.dm,
                children: n.level,
            }),
            (0, u.jsxs)("div", {
                className: pz.t4,
                children: [
                    l &&
                        null != n.source &&
                        (0, u.jsx)("span", { className: pz.Cq, children: (0, u.jsx)(pF.v, { text: n.source }) }),
                    null != n.kind &&
                        (0, u.jsx)("span", {
                            className: pz.Cq,
                            title: n.build ?? void 0,
                            children: (0, u.jsx)(pF.v, {
                                text: eg.intl.string(ep.default.TrC9c8),
                                variant: "redLight",
                            }),
                        }),
                    null != s
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  "" !== s.prefix &&
                                      (0, u.jsxs)(k.E, {
                                          tag: "span",
                                          variant: "body-xs/normal",
                                          color: c,
                                          selectable: !0,
                                          children: [s.prefix, " "],
                                      }),
                                  (0, u.jsxs)(nZ.D, {
                                      className: pz.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eg.intl.string(ep.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(rw.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(np.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                }),
                                          (0, u.jsxs)(k.E, {
                                              tag: "span",
                                              variant: "body-xs/medium",
                                              color: "none",
                                              children: [
                                                  s.marker,
                                                  " ",
                                                  eg.intl.formatToPlainString(
                                                      "[\u2026]" === s.marker
                                                          ? ep.default.kUhyUv
                                                          : ep.default["N+fphl"],
                                                      { count: s.size },
                                                  ),
                                              ],
                                          }),
                                      ],
                                  }),
                                  r &&
                                      (0, u.jsx)(k.E, {
                                          tag: "div",
                                          variant: "body-xs/normal",
                                          color: c,
                                          className: pz.dF,
                                          selectable: !0,
                                          id: a,
                                          children: s.pretty,
                                      }),
                              ],
                          })
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: c,
                              selectable: !0,
                              children: n.message,
                          }),
                ],
            }),
        ],
    });
});
function pK(e) {
    let { projectId: t } = e,
        n = (0, m.bG)([hI.A], () => hI.A.getLogs(t), [t]),
        l = (0, m.bG)([hI.A], () => hI.A.getHistoryState(t, "logs")),
        [r, i] = o.useState("all"),
        [a, s] = o.useState(""),
        c = o.useMemo(() => {
            let e;
            return (
                (e = a.trim().toLowerCase()),
                n.filter((t) => {
                    var n;
                    let { log: l } = t;
                    return (
                        "string" == typeof l.message &&
                        "string" == typeof l.level &&
                        "string" == typeof l.ts &&
                        ("all" === r ||
                            ("preview" === (n = l.source) || "stable" === n || "web" === n ? n : "other") === r) &&
                        ("" === e ||
                            l.message.toLowerCase().includes(e) ||
                            l.level.includes(e) ||
                            (l.source?.toLowerCase().includes(e) ?? !1))
                    );
                })
            );
        }, [n, r, a]),
        d = o.useRef(null),
        f = o.useRef(!0);
    o.useEffect(() => {
        f.current && d.current?.scrollToBottom();
    }, [c]);
    let h = o.useCallback(() => {
            let e = d.current;
            null != e && (f.current = 32 > e.getDistanceFromBottom());
        }, []),
        p = o.useMemo(
            () =>
                hP.map((e) => ({
                    value: e,
                    name: (function (e) {
                        switch (e) {
                            case "preview":
                            case "stable":
                                return hM(e);
                            case "web":
                                return eg.intl.string(ep.default.IVzfVV);
                            default:
                                return eg.intl.string(ep.default["Um1/8L"]);
                        }
                    })(e),
                })),
            [],
        );
    return (0, u.jsxs)("div", {
        className: pz.$F,
        children: [
            (0, u.jsxs)("div", {
                className: pz.y4,
                children: [
                    (0, u.jsx)(pO.I, {
                        look: "pill",
                        "aria-label": eg.intl.string(ep.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: pz.KT,
                        children: (0, u.jsx)(h5.I, {
                            query: a,
                            onChange: s,
                            onClear: () => s(""),
                            size: "sm",
                            placeholder: eg.intl.string(ep.default["m2+37Y"]),
                            "aria-label": eg.intl.string(ep.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, u.jsx)(pU, { state: l }),
            (0, u.jsxs)(rm.Ch, {
                ref: d,
                onScroll: h,
                overflow: "auto",
                className: pz.sx,
                children: [
                    (0, u.jsx)(pB, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(p$, {
                              state: l,
                              emptyTitle: eg.intl.string(ep.default.S7qlPG),
                              emptyBody: eg.intl.string(ep.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eg.intl.string(ep.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, u.jsx)(pW, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var pH = n(592465);
function pV(e) {
    let { projectId: t, onClose: n } = e,
        l = eI(),
        [r, i] = o.useState(() => (l && ew?.projectId === t ? "trace" : "logs")),
        a = (0, m.bG)([mT.A], () => mT.A.getStatus(t), [t]),
        s = (0, m.bG)([mT.A], () => mT.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, h1.R7)(t), (0, h1.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, eb.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ew || ew.projectId !== e) return null;
            let { traceId: t } = ew;
            return ((ew = null), t);
        })(t);
        return null != e && (pu(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        ek(t, () => {
            d() && i("trace");
        }));
    let f = o.useCallback(() => {
            (0, mo.C)(
                JSON.stringify(
                    {
                        captured_at: new Date().toISOString(),
                        project_id: t,
                        status: mT.A.getStatus(t),
                        last_turn_usage: mT.A.getLastTurnUsage(t),
                        last_compaction: mT.A.getLastCompaction(t),
                        last_compaction_decline: mT.A.getLastCompactionDecline(t),
                        timing_traces: mT.A.getTimingTraces(t),
                        logs: hI.A.getLogs(t),
                    },
                    null,
                    2,
                ),
                () => (0, h.P0)({ text: eg.intl.string(ep.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = eg.intl.string(ep.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: pH.nd,
        "aria-label": p,
        children: [
            (0, u.jsxs)(lS.Ay, {
                "aria-label": p,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(lS.Ay.Icon, {
                            icon: rE.CopyIcon,
                            tooltip: eg.intl.string(ep.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(lS.Ay.Icon, {
                            icon: rp.XSmallIcon,
                            tooltip: eg.intl.string(eg.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(lS.Ay.ChannelIcon, { icon: mu.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(lS.Ay.Title, { children: p }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: pH.rf,
                children: [
                    (0, u.jsxs)(hA.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eg.intl.string(ep.default.RvvWIh),
                        className: pH.vR,
                        children: [
                            (0, u.jsx)(hA.V.Item, { id: "logs", children: eg.intl.string(ep.default["+VRYCm"]) }),
                            (0, u.jsx)(hA.V.Item, { id: "worker", children: eg.intl.string(ep.default["50D0FZ"]) }),
                            (0, u.jsx)(hA.V.Item, { id: "agent", children: eg.intl.string(ep.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(hA.V.Item, { id: "trace", children: eg.intl.string(ep.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(pK, { projectId: t })
                        : "worker" === r
                          ? (0, u.jsx)(h0, { status: a, fetchState: s, onRefresh: c })
                          : "trace" === r && l
                            ? (0, u.jsx)(pd, { projectId: t })
                            : (0, u.jsx)(pD, { projectId: t, status: a, fetchState: s, onRefresh: c }),
                ],
            }),
        ],
    });
}
var pX = n(365912),
    pY = n(873715);
n(884868);
let pZ = Object.freeze({ x: -1, y: -1 });
function pQ(e) {
    let t = Array.isArray(e?.results) ? e.results[0] : void 0;
    if (null == t) return { status: "failed" };
    if (t.ok) {
        let e = (function (e) {
            if (null == e || "string" != typeof e.ref || "string" != typeof e.tag) return null;
            let t = e.rect;
            if (
                null == t ||
                "number" != typeof t.x ||
                "number" != typeof t.y ||
                "number" != typeof t.width ||
                "number" != typeof t.height
            )
                return null;
            let n = {
                ref: e.ref,
                role: "string" == typeof e.role ? e.role : "",
                name: "string" == typeof e.name ? e.name : "",
                tag: e.tag,
                rect: { x: t.x, y: t.y, width: t.width, height: t.height },
            };
            return (
                "string" == typeof e.value && (n.value = e.value),
                "string" == typeof e.path && "" !== e.path && (n.path = e.path),
                "string" == typeof e.marker && (n.marker = e.marker),
                n
            );
        })(t.element);
        return null == e ? { status: "failed" } : { status: "picked", target: e };
    }
    return "not_found" === t.code
        ? { status: "none" }
        : "invalid_command" === t.code
          ? { status: "unsupported" }
          : { status: "failed" };
}
var pJ = n(192888);
function p0(e, t) {
    return (0, pJ.W)(
        e,
        "control",
        { steps: [{ action: "inspect", x: t.x, y: t.y }], timeoutMs: 1500, passive: !0 },
        { timeoutMs: 5500, label: "inspect" },
    ).then(pQ, () => ({ status: "failed" }));
}
var p1 = n(108308);
function p2(e, t, n) {
    return {
        left: t.left + e.rect.x * n,
        top: t.top + e.rect.y * n,
        width: Math.max(e.rect.width * n, 1),
        height: Math.max(e.rect.height * n, 1),
    };
}
function p5(e) {
    let t = e.snapshot ?? e.results.find((e) => null != e.snapshot)?.snapshot;
    if (null == t || !Array.isArray(t.elements)) return null;
    let n = t.viewport?.width,
        l = t.viewport?.height;
    return "number" != typeof n || "number" != typeof l || n < 1
        ? null
        : {
              elements: t.elements,
              viewport: { width: n, height: l },
              url: "string" == typeof t.url ? t.url : "",
              title: "string" == typeof t.title ? t.title : "",
          };
}
function p4(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i, onOpenChat: a } = e,
        s = null != n && n === l ? t : null,
        { active: c } = O(s),
        d = (0, m.bG)([eb.Ay], () => (null == s ? null : eb.Ay.getConnState(s)), [s]),
        f = o.useRef(null);
    o.useEffect(() => {
        f.current === s &&
            ("open" === d ? (f.current = null) : ("failed" === d || "closed" === d) && ((f.current = null), a?.()));
    }, [s, d, a]);
    let h = (0, eS.Zv)(s),
        p = (0, lE.Rv)(),
        g = (0, lE.Ry)(rC.K),
        [x, v] = o.useState(null),
        [b, j] = o.useState(!1),
        [y, w] = o.useState(!1),
        [A, I] = o.useState(null),
        [S, C] = o.useState(!1),
        N = o.useRef(null),
        E = o.useRef(null),
        _ = o.useRef(null),
        [M, P] = o.useState(null),
        [R, T] = o.useState(!1),
        [L, F] = o.useState(null),
        [q, G] = o.useState(null),
        U = o.useRef(!1),
        [$, B] = o.useState(!1),
        z = (0, m.bG)([lM.A], () => lM.A.hasLayers()),
        W = c && !h && !p && !z,
        K = g && c && !h && !z;
    null == L || ((W || K) && L.projectId === s) || F(null);
    let H = L?.projectId ?? null;
    o.useEffect(() => {
        if (null != H) return () => (0, iM.xJ)(H, "design");
    }, [H]);
    let V = lG(r, W || K);
    o.useEffect(() => {
        if (!W || null == s) return;
        let e = !0,
            t = r();
        if (null == t) return void w(!0);
        (j(!0), w(!1));
        let n = `design-feedback-${crypto.randomUUID()}`;
        return (
            (0, pY.J)(t, n, { steps: [{ action: "snapshot" }], timeoutMs: 8e3, passive: !0 }).then(
                (t) => {
                    if (!e) return;
                    j(!1);
                    let n = "completed" === t.status ? p5(t.response) : null;
                    null == n ? w(!0) : v(n);
                },
                () => {
                    e && (j(!1), w(!0));
                },
            ),
            () => {
                e = !1;
            }
        );
    }, [W, r, s]);
    let X = o.useRef(null);
    o.useEffect(() => {
        if (!W || null == V || null == s) return;
        if (null == x) {
            X.current = V;
            return;
        }
        if (lq(X.current, V)) return;
        let e = window.setTimeout(() => {
            let e = r();
            null != e &&
                ((X.current = V),
                (0, pY.J)(e, `design-feedback-${crypto.randomUUID()}`, {
                    steps: [{ action: "snapshot" }],
                    timeoutMs: 8e3,
                    passive: !0,
                }).then((e) => {
                    if ("completed" !== e.status || !et.current) return;
                    let t = p5(e.response);
                    null != t && v(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [W, V, x, s, r]);
    let Y = !W && !K;
    o.useEffect(() => {
        if (Y)
            return () => {
                (I(null), F(null), v(null));
            };
    }, [Y]);
    let Z = o.useRef(null),
        Q = o.useRef(null),
        J = o.useRef(!1),
        et = o.useRef(!1);
    o.useEffect(() => {
        ((et.current = W), W || ((Z.current = null), (Q.current = null), (_.current = null), C(!1)));
    }, [W]);
    let en = o.useCallback(
            function e() {
                if (J.current) return;
                let t = Z.current;
                if (null == t) return;
                Z.current = null;
                let n = r();
                null != n &&
                    ((J.current = !0),
                    p0(n, t).then((t) => {
                        if (((J.current = !1), et.current)) {
                            if ("picked" !== t.status || p8(t.target, eu.current.rect, eu.current.scale))
                                "picked" === t.status || "none" === t.status
                                    ? I(null)
                                    : "unsupported" === t.status && T(!0);
                            else {
                                let e = dC(t.target);
                                (P((t) => (p7(t, e) ? t : e)),
                                    I((e) => {
                                        var n;
                                        return ((n = t.target),
                                        null == e || null == n
                                            ? e === n
                                            : e.ref === n.ref &&
                                              e.rect.x === n.rect.x &&
                                              e.rect.y === n.rect.y &&
                                              e.rect.width === n.rect.width &&
                                              e.rect.height === n.rect.height)
                                            ? e
                                            : t.target;
                                    }));
                            }
                            e();
                        }
                    }));
            },
            [r],
        ),
        el = o.useCallback(() => {
            if (null == L) return;
            let e = !U.current;
            (G({ at: L.at, label: L.label, draft: L.draft, instant: e }), B(e), F(null));
        }, [L]);
    (o.useEffect(() => {
        if (!$) return;
        let e = 0,
            t = requestAnimationFrame(() => {
                e = requestAnimationFrame(() => B(!1));
            });
        return () => {
            (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
        };
    }, [$]),
        o.useEffect(() => {
            if (null == q) return;
            let e = setTimeout(() => G(null), p3);
            return () => clearTimeout(e);
        }, [q]));
    let ei = null == x || null == V || x.viewport.width < 1 ? 1 : V.width / x.viewport.width,
        ea = null != x || y,
        es = o.useMemo(() => x?.elements ?? [], [x]),
        eu = o.useRef({ rect: null, scale: 1 });
    o.useLayoutEffect(() => {
        eu.current = { rect: V, scale: ei };
    }, [V, ei]);
    let eo = o.useCallback(
            (e, t, n) => {
                null != s &&
                    ((0, iM.xJ)(s, "design"),
                    (U.current = !1),
                    F({ projectId: s, target: e, anchor: t, draft: "", at: n, label: dC(e) }));
            },
            [s],
        ),
        ec = o.useCallback((e, t) => ({ x: (e.clientX - t.left) / ei, y: (e.clientY - t.top) / ei }), [ei]),
        ed = o.useCallback(() => {
            let e = _.current;
            if (null == e) return;
            let t = N.current;
            null != t && (t.style.transform = `translate3d(${e.x + 20}px, ${e.y + 20}px, 0)`);
            let n = E.current;
            null != n && (n.style.transform = `translate3d(${e.x}px, ${e.y}px, 0)`);
        }, []);
    o.useLayoutEffect(ed);
    let ef = o.useCallback(
            (e) => {
                if (null == V) return;
                if (((_.current = { x: e.clientX, y: e.clientY }), ed(), C(!0), null != L)) {
                    (Math.abs(e.clientX - L.at.x) > p6 || Math.abs(e.clientY - L.at.y) > p6) && (U.current = !0);
                    return;
                }
                if (!ea) return void I(null);
                let t = ec(e, V);
                if (R) {
                    let e = (function (e, t, n) {
                            let l = null,
                                r = 1 / 0;
                            for (let i of e) {
                                let { x: e, y: a, width: s, height: u } = i.rect;
                                if (s < 1 || u < 1 || t < e || n < a || t > e + s || n > a + u) continue;
                                let o = s * u;
                                o < r && ((l = i), (r = o));
                            }
                            return l;
                        })(es, t.x, t.y),
                        n = null != e && p8(e, V, ei) ? null : e;
                    if (null != n) {
                        let e = dC(n);
                        P((t) => (p7(t, e) ? t : e));
                    }
                    I((e) => (e?.ref === n?.ref ? e : n));
                    return;
                }
                let n = { x: Math.round(t.x), y: Math.round(t.y) },
                    l = Q.current;
                (null == l || l.x !== n.x || l.y !== n.y) && ((Q.current = n), (Z.current = n), en());
            },
            [V, ei, ea, ec, R, es, L, ed, en],
        ),
        em = W && (S || L?.target.marker != null);
    o.useEffect(() => {
        if (em)
            return () => {
                let e = r();
                null != e && p0(e, pZ);
            };
    }, [em, r]);
    let eh = o.useCallback(() => {
        (C(!1), I(null), (Q.current = null), (Z.current = null));
    }, []);
    o.useEffect(() => {
        if (!W || !S || !ea || R || null != L) return;
        let e = _.current,
            { rect: t, scale: n } = eu.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((Q.current = l), (Z.current = l), en());
    }, [W, S, ea, R, L, en]);
    let ex = o.useCallback(
            (e) => {
                if (null != L) return void el();
                if (null == A || null == V) return;
                let t = ec(e, V);
                eo(
                    A,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? dI
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(A, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [A, V, ec, L, eo, el],
        ),
        ev = o.useCallback(() => {
            null != s && (I(null), ee(s)?.active === !0 ? er(s) : D(s));
        }, [s]),
        ej = o.useCallback(() => {
            null != s && (null != L ? el() : ev());
        }, [s, L, el, ev]),
        ey = o.useRef(ej),
        ew = o.useRef(s),
        ek = o.useRef(ev);
    o.useLayoutEffect(() => {
        ((ey.current = ej), (ew.current = s), (ek.current = ev));
    });
    let eA = o.useRef(null);
    o.useEffect(() => {
        if (W)
            return (
                l_.A.disable(),
                window.addEventListener("keydown", e),
                document.addEventListener("mousedown", t),
                () => {
                    (window.removeEventListener("keydown", e),
                        document.removeEventListener("mousedown", t),
                        l_.A.enable());
                }
            );
        function e(e) {
            "Escape" === e.key && (e.preventDefault(), ey.current());
        }
        function t(e) {
            let t = e.target;
            !(0, lN.vq)(t) ||
                eA.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, pX.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ew.current || ee(ew.current)?.active !== !0) && ek.current());
        }
    }, [W, i]);
    let eI = o.useCallback(
            (e) => {
                if (null == s) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ej());
                    return;
                }
                if (null != L || 0 === es.length) return;
                let t = "ArrowRight" === e.key || "ArrowDown" === e.key,
                    n = "ArrowLeft" === e.key || "ArrowUp" === e.key;
                if (t || n) {
                    e.preventDefault();
                    let n = null == A ? -1 : es.findIndex((e) => e.ref === A.ref);
                    I(es[(n + (t ? 1 : -1) + es.length) % es.length]);
                    return;
                }
                "Enter" === e.key &&
                    null != A &&
                    (e.preventDefault(),
                    eo(A, dI, { x: (V?.left ?? 0) + A.rect.x * ei, y: (V?.top ?? 0) + A.rect.y * ei }));
            },
            [s, L, es, A, eo, ej, V, ei],
        ),
        eC = o.useCallback(
            (e) => {
                if (null == s || null == L || (!dS(L.draft) && (e?.length ?? 0) === 0)) return;
                let t = (0, eb.dv)(
                    s,
                    (function (e, t) {
                        let n,
                            l,
                            { kind: r, name: i } = dC(e),
                            a = [r, i].filter((e) => "" !== e).join(": ");
                        return `${dN}${a}${dE}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                    })(L.target, L.draft),
                    e,
                );
                (el(), I(null), t ? "open" !== eb.Ay.getConnState(s) && (f.current = s) : ((f.current = null), a?.()));
            },
            [s, L, el, a],
        ),
        eN = o.useCallback((e) => (null == s ? Promise.reject(Error("no project")) : (0, lP.vX)(s, e)), [s]),
        eE = c
            ? b
                ? eg.intl.string(ep.default["Eb/YV9"])
                : y
                  ? eg.intl.string(ep.default.FD30bh)
                  : eg.intl.string(ep.default.dTSqLF)
            : "",
        e_ = W && null != V,
        eM = L?.target ?? null,
        eP = L ?? q,
        eR = L ?? (q?.instant === !0 ? null : q);
    return (0, nR.createPortal)(
        (0, u.jsxs)("div", {
            ref: eA,
            className: p1.Li,
            children: [
                (0, u.jsx)(tk.A, {
                    tag: "div",
                    role: "status",
                    "aria-live": "polite",
                    "data-testid": "conjure-design-announcer",
                    children: eE,
                }),
                e_
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: p1.MT,
                                  style: { left: V.left, top: V.top, width: V.width, height: V.height },
                                  "data-plain-cursor": S ? void 0 : "",
                                  "data-testid": "conjure-design-surface",
                                  role: "application",
                                  "aria-label": eg.intl.string(ep.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: ef,
                                  onMouseLeave: eh,
                                  onClick: ex,
                                  onKeyDown: eI,
                              }),
                              null != A && null == A.marker && null == L ? (0, u.jsx)(p9, { box: p2(A, V, ei) }) : null,
                              (0, u.jsx)("div", {
                                  ref: N,
                                  className: p1.aZ,
                                  children: (0, u.jsx)("div", {
                                      className: p1.xz,
                                      "data-shown": null != A && null == L ? "" : void 0,
                                      "data-instant": $ ? "" : void 0,
                                      children: (0, u.jsxs)(k.E, {
                                          variant: "body-xs/medium",
                                          className: p1.Ux,
                                          children: [
                                              null == M
                                                  ? null
                                                  : (0, u.jsx)("span", { className: p1.Tl, children: M.kind }),
                                              null == M || "" === M.name
                                                  ? null
                                                  : (0, u.jsxs)("span", { className: p1.kh, children: [" ", M.name] }),
                                          ],
                                      }),
                                  }),
                              }),
                              (0, u.jsx)("div", {
                                  ref: E,
                                  className: p1.Y,
                                  children: S ? (0, u.jsx)("div", { className: p1.u }) : null,
                              }),
                              null == eR
                                  ? null
                                  : (0, u.jsx)("div", {
                                        className: p1.aZ,
                                        style: { transform: `translate3d(${eR.at.x + 20}px, ${eR.at.y + 20}px, 0)` },
                                        children: (0, u.jsx)("div", {
                                            className: p1.xz,
                                            "data-shown": "",
                                            "data-locked": "",
                                            "data-closing": null == L ? "" : void 0,
                                            children: (0, u.jsxs)(k.E, {
                                                variant: "body-xs/medium",
                                                className: p1.Ux,
                                                children: [
                                                    (0, u.jsx)("span", { className: p1.Tl, children: eR.label.kind }),
                                                    "" === eR.label.name
                                                        ? null
                                                        : (0, u.jsxs)("span", {
                                                              className: p1.kh,
                                                              children: [" ", eR.label.name],
                                                          }),
                                                ],
                                            }),
                                        }),
                                    }),
                              null != eM && null == eM.marker
                                  ? (0, u.jsx)("div", { className: p1.D0, style: p2(eM, V, ei), "aria-hidden": !0 })
                                  : null,
                          ],
                      })
                    : null,
                (e_ || (K && null != V)) && null != eP && null != s
                    ? (0, u.jsx)("div", {
                          hidden: !e_,
                          inert: !e_ || void 0,
                          children: (0, u.jsx)(lF, {
                              projectId: s,
                              at: { x: eP.at.x + 20, y: eP.at.y + 20 },
                              bounds: V,
                              kind: eP.label.kind,
                              value: eP.draft,
                              canSubmit: null != L && dS(eP.draft),
                              onChange: (e) => {
                                  null != L && F({ ...L, draft: e });
                              },
                              onSubmit: eC,
                              onDismiss: el,
                              onUploadFile: eN,
                              closing: null == L,
                          }),
                      })
                    : null,
            ],
        }),
        document.body,
    );
}
let p3 = 300,
    p6 = 2;
function p7(e, t) {
    return null != e && e.kind === t.kind && e.name === t.name;
}
function p8(e, t, n) {
    if (null == t || n <= 0) return !1;
    let l = t.width / n,
        r = t.height / n;
    return !(l < 1) && !(r < 1) && e.rect.width >= 0.98 * l && e.rect.height >= 0.98 * r;
}
function p9(e) {
    let { box: t } = e;
    return (0, u.jsx)("div", { className: p1.Zt, style: t, "data-testid": "conjure-design-highlight" });
}
var ge = n(318774),
    gt = n(251363),
    gn = n(697744),
    gl = n(944142),
    gr = n(532247),
    gi = n(501628);
function ga(e) {
    let { progress: t } = e,
        { Component: n } = (function () {
            let e = (0, gn.c)(),
                { events: t, getDuration: n } = e;
            o.useEffect(() => {
                let e = null,
                    l = 0;
                return (
                    (e = requestAnimationFrame(function r() {
                        ((e = null), null != n()) ? t.onMouseEnter() : l++ < 120 && (e = requestAnimationFrame(r));
                    })),
                    () => {
                        null != e && cancelAnimationFrame(e);
                    }
                );
            }, [t, n]);
            let l = (0, tI.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = eA.Q_.useSetting();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(n, { size: "custom", width: 32, height: 32, color: "var(--icon-overlay-light)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t.title }),
            (0, u.jsx)("div", {
                className: gi.Ci,
                children: Array.from({ length: t.stepCount }, (e, n) =>
                    (0, u.jsx)(
                        "span",
                        {
                            className: gi.PM,
                            "data-state": n < t.stepIndex ? "done" : n === t.stepIndex ? "current" : "todo",
                        },
                        n,
                    ),
                ),
            }),
            l && null != t.stepLabel
                ? (0, u.jsx)(k.E, { variant: "body-xs/normal", color: "text-overlay-light", children: t.stepLabel })
                : null,
        ],
    });
}
function gs(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, surface: r } = e,
        i = null != t && null != n && n === l,
        a = (0, m.bG)([gl.A], () => (i ? gl.A.getLiveReload(t) : null), [i, t]),
        s = (0, lu.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, gr.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, gr.QP)(e, a)));
            let d = (0, m.bG)(
                    [tg.A],
                    () => {
                        let e = tg.A.getFrame(n);
                        return (0, tX.x1)(e) && e.data.proxyTicketRefreshing;
                    },
                    [n],
                ),
                f = o.useRef(d),
                h = o.useRef(!1);
            return (
                o.useEffect(() => {
                    ((f.current = d), d && (h.current = !0));
                }, [d]),
                o.useEffect(() => {
                    if (null == r) return;
                    function e() {
                        return i(null);
                    }
                    function t(t) {
                        null != t.target && t.target === (0, gt.ow)(null, n) && e();
                    }
                    ((h.current = f.current), document.addEventListener("load", t, !0));
                    let l = window.setTimeout(() => {
                            h.current || e();
                        }, 4e3),
                        a = window.setTimeout(e, 15e3);
                    return () => {
                        (document.removeEventListener("load", t, !0), window.clearTimeout(l), window.clearTimeout(a));
                    };
                }, [r, n]),
                r
            );
        })(c, d, s),
        h = d ? null : (0, gr.h_)(c, a?.step ?? null, f);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(tk.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
            null != h
                ? (0, u.jsx)("div", {
                      className: gi.Lw,
                      "data-testid": "conjure-live-reload-overlay",
                      "aria-hidden": !0,
                      children: (0, u.jsx)(ga, { progress: h }),
                  })
                : null,
        ],
    });
}
let gu = 0;
var go = n(175841),
    gc = n(156548),
    gd = n(750506),
    gf = n(867193),
    gm = n(539197),
    gh = n(977020);
function gp(e) {
    let { projectId: t } = e,
        n = (0, gm.X2)(t),
        l = (function (e) {
            let [t, n] = o.useState(null);
            return (
                o.useLayoutEffect(() => {
                    if (null == e) return;
                    function t() {
                        let t = (0, gm.Ie)(e);
                        n((e) =>
                            null != e &&
                            e.left === t.left &&
                            e.top === t.top &&
                            e.width === t.width &&
                            e.height === t.height
                                ? e
                                : t,
                        );
                    }
                    t();
                    let l = window.setInterval(t, 250);
                    return (
                        window.addEventListener("resize", t),
                        () => {
                            (window.clearInterval(l), window.removeEventListener("resize", t));
                        }
                    );
                }, [e]),
                null == e ? null : t
            );
        })(n?.iframe ?? null);
    if (null == n || null == l) return null;
    let { left: r, top: i, width: a, height: s, scale: c } = l;
    function f(e, t) {
        return { "--custom-conjure-cursor-x": `${e * c}px`, "--custom-conjure-cursor-y": `${t * c}px` };
    }
    return (0, u.jsxs)("div", {
        className: gh.$Q,
        style: { left: r, top: i, width: a, height: s, "--custom-conjure-cursor-scale": c },
        "aria-hidden": !0,
        [gm.t$]: "",
        children: [
            n.presses > 0
                ? (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)("div", { className: d()(gh.hN, gh.vW), style: f(n.pressX, n.pressY) }),
                              (0, u.jsx)("div", { className: d()(gh.hN, gh.A7), style: f(n.pressX, n.pressY) }),
                          ],
                      },
                      n.presses,
                  )
                : null,
            (0, u.jsx)("svg", {
                className: d()(gh.UE, { [gh.SP]: n.shown, [gh.Vq]: n.pressed, [gh.GP]: n.dipping }),
                style: f(n.x, n.y),
                width: "18",
                height: "24",
                viewBox: "0 0 18 24",
                children: (0, u.jsx)("path", { d: "M2 2 L2 20 L6.5 16 L9.5 23 L12.5 21.5 L9.5 15 L16 15 Z" }),
            }),
        ],
    });
}
var gg = n(417760);
function gx(e) {
    let { phase: t, projectId: n, compact: l } = e,
        { stop: r, stopping: i } = (function (e) {
            let t = (0, m.bG)([tC.A], () => null != e && tC.A.isThinking(e)),
                [n, l] = o.useState(!1),
                [r, i] = o.useState(t);
            (t !== r && (i(t), t || l(!1)),
                o.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = o.useCallback(() => {
                null != e && (l(!0), (0, eb.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, eS.CU)(n),
        s = "controlling" === t,
        c = eg.intl.string(s ? (a ? ep.default["VJW/5P"] : ep.default["+hD2Iz"]) : ep.default["h+i1r9"]),
        f =
            null != r
                ? (0, u.jsx)(A.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eg.intl.string(ep.default.oU59sU),
                      loading: i,
                      onClick: r,
                      "data-testid": "conjure-control-stop",
                  })
                : null;
    return l
        ? (0, u.jsxs)("div", {
              className: d()(gg.M0, gg.oE),
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  s
                      ? (0, u.jsx)(m3.i, { size: 12, color: "currentColor" })
                      : (0, u.jsx)(go.SparklesIcon, { size: "sm", color: "currentColor" }),
                  (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "none", className: gg.ID, children: c }),
                  s ? (0, u.jsx)(tk.A, { children: eg.intl.string(ep.default.fg1sor) }) : null,
                  s ? (0, u.jsx)("div", { className: gg.lC, children: f }) : null,
              ],
          })
        : (0, u.jsxs)("div", {
              className: gg.M0,
              "data-phase": t,
              "data-testid": "conjure-control-notice",
              children: [
                  (0, u.jsxs)("div", {
                      className: gg.sp,
                      children: [
                          (0, u.jsx)(go.SparklesIcon, { size: "sm", color: "currentColor" }),
                          s ? (0, u.jsx)(m3.i, { size: 12, color: "currentColor" }) : null,
                          (0, u.jsxs)("div", {
                              className: gg.f4,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      className: gg.w9,
                                      children: c,
                                  }),
                                  s
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-xs/medium",
                                            color: "none",
                                            className: gg.Rb,
                                            children: eg.intl.string(ep.default.fg1sor),
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
                  s ? (0, u.jsx)("div", { className: gg.lC, children: f }) : null,
              ],
          });
}
function gv(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveTarget: r, frameId: i } = e,
        a = (0, eS.Zv)(null != n && n === l ? t : null),
        s = (function (e) {
            let [t, n] = o.useState(e),
                [l, r] = o.useState(!1);
            return (e !== t && (n(e), r(!e)),
            o.useEffect(() => {
                if (!l) return;
                let e = setTimeout(() => r(!1), 2400);
                return () => clearTimeout(e);
            }, [l]),
            e)
                ? "controlling"
                : l
                  ? "handoff"
                  : "idle";
        })(a),
        c = (0, lE.Rv)(),
        d = (0, gc.cR)(i);
    o.useEffect(() => {
        a && d && null != i && (0, gc.BL)(i);
    }, [a, d, i]);
    let [f, m] = o.useState(null),
        [h, p] = o.useState(null),
        [g, x] = o.useState(null),
        v = "idle" !== s;
    o.useEffect(() => {
        if (!v) return;
        function e() {
            let e = lO(r());
            m((t) => (lq(t, e) ? t : e));
            let t = null == h ? null : lO(h);
            (x((e) => (lq(e, t) ? e : t)), null != h && (0, gf.C)(h.getBoundingClientRect().height));
        }
        e();
        let t = window.setInterval(e, 250);
        window.addEventListener("resize", e);
        let n = null == h ? null : new ResizeObserver(e);
        return (
            null != h && n?.observe(h),
            () => {
                (window.clearInterval(t),
                    window.removeEventListener("resize", e),
                    n?.disconnect(),
                    null != h && (0, gf.C)(0));
            }
        );
    }, [v, r, h]);
    let b = "idle" !== s && null != f,
        j = b && "controlling" === s && !c,
        y = null != f && f.width < 420,
        w = null == f ? void 0 : { left: f.left, top: f.top, width: f.width, height: f.height },
        k =
            null == f
                ? void 0
                : (function (e, t) {
                      if (null == t) return { left: e.left, top: e.top, width: e.width, height: e.height };
                      let n = Math.min(e.left, t.left),
                          l = Math.min(e.top, t.top);
                      return {
                          left: n,
                          top: l,
                          width: Math.max(e.left + e.width, t.left + t.width) - n,
                          height: Math.max(e.top + e.height, t.top + t.height) - l,
                      };
                  })(f, g),
        A = (function () {
            let [e] = o.useContext(gd.uY),
                [t] = o.useState(() => document.createElement("div"));
            return (
                o.useLayoutEffect(() => {
                    if (null != e) return (e.prepend(t), () => t.remove());
                }, [e, t]),
                null == e ? document.body : t
            );
        })();
    return (0, u.jsxs)(u.Fragment, {
        children: [
            b
                ? (0, u.jsx)("div", {
                      ref: p,
                      className: gg.D,
                      "data-phase": s,
                      children: (0, u.jsx)("div", {
                          className: gg.QF,
                          children: (0, u.jsx)(gx, { phase: s, projectId: t, compact: y }),
                      }),
                  })
                : null,
            (0, nR.createPortal)(
                (0, u.jsx)(u.Fragment, {
                    children: (0, u.jsx)(tk.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === s
                                ? eg.intl.string(ep.default.oWcemF)
                                : "handoff" === s
                                  ? eg.intl.string(ep.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, nR.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gg.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(c1.A, {}),
                              }),
                              (0, u.jsx)("div", {
                                  className: gg.om,
                                  style: w,
                                  "data-testid": "conjure-control-block",
                                  "aria-hidden": !0,
                              }),
                              (0, u.jsx)(gp, { projectId: t }),
                          ],
                      }),
                      A,
                  )
                : null,
        ],
    });
}
var gb = n(621884),
    gj = n(853555),
    gy = n(11678);
let gw = new Map(),
    gk = !1;
function gA() {
    let e = new Map();
    for (let t of new Set([...tC.A.getActivityOrderedProjectIds(), ...(0, eS.T7)()])) {
        if (!(0, gy.h)(t) || eG.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eJ.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, tt.Rc)(t), (0, tt.Th)(t)].find(tX.x1);
            return n?.id ?? null;
        })(t);
        null != n && e.set(t, n);
    }
    for (let [l, r] of [...gw]) {
        var t, n;
        e.get(l) !== r.frameId &&
            ((t = l),
            (n = r),
            gw.delete(t),
            n.unregisterLookup(),
            tq.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove());
    }
    for (let [t, n] of e)
        gw.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = nL.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gI(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gw.set(e, l),
                    (l.unregisterLookup = (0, gj.Ng)(e, () => (0, gt.n5)(n, t))),
                    tq.A.registerFrameTarget(t, n, th.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gw) gI(t.element, e, t.frameId);
}
function gI(e, t, n) {
    if (tg.A.getFrame(n)?.surface.type === e4.U.OVERLAY) {
        let n = eK(eJ.Ay.getProject(t));
        (e.classList.remove(nL.L), (e.style.width = `${n.width}px`), (e.style.height = `${n.height}px`));
        return;
    }
    let l = tD.A.isBuilderPreviewMobile();
    e.classList.toggle(nL.L, !l);
    let r = l ? tF(tD.A.isBuilderPreviewLandscape()) : null;
    ((e.style.width = null != r ? `${r.width}px` : ""), (e.style.height = null != r ? `${r.height}px` : ""));
}
var gS = n(860658),
    gC = n(47671),
    gN = n(418842),
    gE = n(413599);
let g_ = 0;
var gM = n(487887);
let gP = null;
var gR = n(780338),
    gT = n(782603),
    gL = n(189714);
function gD(e) {
    let { projectId: t } = e,
        n = (0, gL.iI)(t),
        l = o.useRef(null),
        r = eg.intl.string(eg.t.h850Ss);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: l,
        animation: nw.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(nk.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(nA.rX, {
                    children: (0, u.jsx)(nA.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eg.intl.string(n ? ep.default.s9rCuH : ep.default["a+i/As"]),
                        action: () => (0, gL.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(lS.Ay.Icon, {
                ref: l,
                onClick: i,
                tooltip: a ? null : r,
                icon: n ? gR.BellSlashIcon : gT.BellIcon,
                "aria-label": r,
                "aria-haspopup": "menu",
                "aria-expanded": a,
                selected: a,
            });
        },
    });
}
var gF = n(541940);
function gO(e) {
    let {
            projectId: t,
            designFeedbackToggleRef: n,
            applicationId: l,
            previewApplicationId: r,
            surface: i,
            mainClassName: a,
            header: s,
            controlBar: c,
            solidToolbar: f,
            fullBleedApp: h,
            connectBuilder: p,
            previewPanelId: g,
            previewPanelLabelledBy: x,
            content: v,
            sidebar: b,
            showsFrame: j,
            paused: y,
            onOpenChat: w,
            animateLaunchEntrance: k,
        } = e,
        [A, I] = o.useState(null),
        S = (0, lu.A)(l, i),
        C = S?.id ?? null;
    (!(function (e, t) {
        let n = (0, m.bG)([gE.A], () => (0, gS.x4)(gE.A.theme)),
            l = (0, m.bG)([gC.A], () => gC.A.gradientPreset),
            {
                reducedMotion: r,
                fontScale: i,
                highContrast: a,
                forcedColors: s,
                underlineLinks: u,
            } = (0, m.cf)([tA.Ay], () => ({
                reducedMotion: tA.Ay.useReducedMotion,
                fontScale: (0, gS.U0)(),
                highContrast: tA.Ay.isHighContrastModeEnabled,
                forcedColors: tA.Ay.useForcedColors,
                underlineLinks: tA.Ay.alwaysShowLinkDecorations,
            })),
            c = eA.hH.useSetting(),
            d = (0, m.bG)([dh.A], () => dh.A.hidePersonalInformation),
            f = (0, gN.C)(),
            h = (0, m.bG)(
                [tg.A, tD.A],
                () => {
                    let e = tg.A.getFrame(t);
                    return tD.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== e4.U.OVERLAY &&
                        e.applicationId === tD.A.getPhoneLensApplicationId()
                        ? "mobile"
                        : "desktop";
                },
                [t],
            ),
            p = o.useRef(!1),
            g = o.useRef(!1),
            x = o.useRef(null),
            v = o.useCallback(() => {
                let l = (0, gt.n5)(e, t);
                if (null == l) return;
                x.current = l;
                let o = {
                    revision: ++g_,
                    baseTheme: n,
                    customTheme: (0, gS.Lq)(),
                    uiDensity: f,
                    messageDisplayCompact: c,
                    fontScale: i,
                    reducedMotion: r,
                    highContrast: a,
                    forcedColors: s,
                    underlineLinks: u,
                    formFactor: h,
                    hidePersonalInformation: d,
                };
                (0, pJ.W)(l, "set-env", o, {
                    timeoutMs: 6e3,
                    retryMs: 250,
                    sourceMatch: "origin",
                    label: "viewer environment",
                }).catch(() => {});
            }, [n, s, i, h, t, d, a, c, e, r, f, u]),
            b = o.useRef(v);
        o.useLayoutEffect(() => {
            b.current = v;
        });
        let j = o.useCallback(() => {
            p.current ||
                ((p.current = !0),
                queueMicrotask(() => {
                    ((p.current = !1), g.current || b.current());
                }));
        }, []);
        (o.useEffect(
            () => (
                (g.current = !1),
                () => {
                    g.current = !0;
                }
            ),
            [],
        ),
            o.useEffect(() => {
                j();
            }, [l, j]),
            o.useLayoutEffect(() => {
                (v(), j());
            }, [j, v]),
            o.useLayoutEffect(() => {
                let n = (0, gt.n5)(e, t);
                null != n && n !== x.current && j();
            }),
            o.useEffect(() => {
                function n(n) {
                    n.target === (0, gt.n5)(e, t) && ((x.current = null), j());
                }
                return (document.addEventListener("load", n, !0), () => document.removeEventListener("load", n, !0));
            }, [t, e, j]),
            o.useEffect(() => {
                let e = new MutationObserver(j);
                return (
                    e.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style"] }),
                    e.observe(document.head, { childList: !0, subtree: !0, characterData: !0 }),
                    () => e.disconnect()
                );
            }, [j]));
    })(A, C),
        o.useEffect(() => {
            if (null != t && p) return (0, gj.Ng)(t, () => (0, gt.n5)(A, C));
        }, [t, p, A, C]));
    let N = o.useCallback(() => (0, gt.ow)(A, C), [A, C]),
        E = o.useCallback(() => (j ? (0, gt.ow)(A, C) : A), [j, A, C]),
        _ = f || h,
        M = null == c ? null : (0, u.jsx)("div", { className: gF.Fr, children: c });
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsxs)("div", {
                className: d()(gF.Mh, a),
                children: [
                    s,
                    (0, u.jsxs)("div", {
                        className: gF.dw,
                        children: [
                            f ? M : null,
                            (0, u.jsxs)("div", {
                                className: d()(gF.Ji, { [gF.g3]: _ }),
                                "data-conjure-full-bleed-canvas": _ ? "" : void 0,
                                children: [
                                    (0, u.jsx)("div", { className: gF.qj }),
                                    h
                                        ? null
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)("div", { className: gF.p0 }),
                                                  (0, u.jsx)("div", {
                                                      className: gF.q3,
                                                      children: (0, u.jsx)("div", { className: gF.RB }),
                                                  }),
                                              ],
                                          }),
                                    f ? null : M,
                                    (0, u.jsxs)("div", {
                                        className: gF.jN,
                                        children: [
                                            y || !p
                                                ? null
                                                : (0, u.jsx)(gv, {
                                                      projectId: t ?? null,
                                                      applicationId: l,
                                                      previewApplicationId: r,
                                                      resolveTarget: E,
                                                      frameId: C,
                                                  }),
                                            (0, u.jsx)("div", {
                                                ref: I,
                                                id: g,
                                                role: null == g ? void 0 : "tabpanel",
                                                "aria-labelledby": x,
                                                "data-conjure-entrance": k ? "" : void 0,
                                                className: d()(gF.fm, { [gF.u]: k }),
                                                children: v,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            b,
            y || !p
                ? null
                : (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(p4, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: N,
                              toggleRef: n,
                              onOpenChat: w,
                          }),
                          (0, u.jsx)(rc, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: N }),
                      ],
                  }),
        ],
    });
}
function gq(e) {
    var t, n, l;
    let r,
        i,
        {
            projectId: a,
            guildId: s,
            designFeedbackToggleRef: c,
            applicationId: f,
            previewApplicationId: h,
            surface: p,
            frameLaunchParams: g,
            backgroundPreviewSurfaces: x,
            header: v,
            controlBar: b,
            solidToolbar: j = !1,
            fullBleedApp: y = !1,
            connectBuilder: w = !0,
            pinnedSidebar: k,
            pinnedSidebarOpen: A = !1,
            pinnedSidebarShowsFrame: I = !1,
            previewPanelId: S,
            previewPanelLabelledBy: C,
            chatOpen: N,
            onOpenChat: E,
            onCloseChat: _,
            onRestoreVersion: M,
            onImportProject: P,
            debugOpen: R = !1,
            onCloseDebug: T,
            restoreState: L,
            previewReady: D,
            previewGate: F,
            availability: O,
            activeMode: q,
            widgetApplicationId: G,
            overlayWidgetSize: U,
            previewPaused: $ = !1,
            onResumePreview: B,
        } = e;
    (0, gb.k)(w ? a : null, w ? G : null);
    let z = p.type === e4.U.MAIN || (0, tt.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, m.cf)([tD.A], () => ({
            mobile: tD.A.isBuilderPreviewMobile(),
            landscape: tD.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gM.aX.LANDSCAPE : gM.aX.PORTRAIT), (gP = e));
                else {
                    if (gP !== e) return;
                    ((l = gM.aX.UNHANDLED), (gP = null));
                }
                tu.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(z ? f : null);
    let W = o.useRef(null),
        [K, H] = o.useState(0),
        [V] = o.useState(() => null != a && (0, dz.eg)(a));
    ((t = w ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, rf.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, rf.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let X = !w && A && null != k,
        Y = (0, eX.yf)(O, q) || (X && I),
        Z = "overlay" === q && O.modes.includes("overlay") ? tt.p$ : p,
        Q = null != f && (0, tt.Q5)(p);
    ((n = Q ? f : null),
        (l = Q && Y ? (0, tX.VA)(f, p) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, tt.Mm)(n)) e.id !== r.current && (0, e7.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            z && ((i.current = ++gu), (0, eq.HV)(f));
        }, [f, z]),
        o.useEffect(() => {
            if (!z) return;
            let e = i.current;
            return () => {
                e === gu && (0, eq.HV)(null);
            };
        }, [f, z]),
        o.useEffect(() => {
            if (null != a && w)
                return (
                    gk ||
                        ((gk = !0),
                        tC.A.addChangeListener(gA),
                        eJ.Ay.addChangeListener(gA),
                        tg.A.addChangeListener(gA),
                        tD.A.addChangeListener(gA),
                        eG.A.addChangeListener(gA),
                        (0, eS.W3)(gA),
                        gA()),
                    (0, eb.y5)(a)
                );
        }, [a, w]),
        o.useLayoutEffect(() => {
            let e = W.current;
            if (null == e) return;
            function t() {
                null != e && H(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let J = X ? (I ? 360 : 340) : 450,
        ee = Math.max(J, K - 320),
        et = (0, lC.P)({ maxWidth: ee, minWidth: J }),
        en = (0, lI.f4)("ConjureBuilderView"),
        el = w && (N || z),
        er = X && en && !et,
        ei = !et && ((w && N) || (X && !er)),
        ea = I ? Math.min(520, Math.max(400, Math.floor((K > 0 ? K : 960) * 0.48))) : 380;
    return (0, u.jsx)("div", {
        className: gF.cL,
        children: (0, u.jsx)("div", {
            ref: W,
            className: gF.LB,
            children: (0, u.jsx)(gO, {
                projectId: a,
                designFeedbackToggleRef: c,
                applicationId: f,
                previewApplicationId: h,
                surface: Z,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: S,
                previewPanelLabelledBy: C,
                showsFrame: Y,
                paused: $,
                onOpenChat: E,
                animateLaunchEntrance: V,
                mainClassName: null == v ? void 0 : d()(gF.ez, { [gF.zt]: ei }),
                content: (0, u.jsx)(nK, {
                    applicationId: f,
                    previewApplicationId: h,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: D,
                    previewGate: F,
                    availability: O,
                    activeMode: q,
                    widgetApplicationId: G,
                    overlayWidgetSize: U,
                    projectId: a,
                    paused: $,
                    onResume: B,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, u.jsx)(gs, { projectId: a, applicationId: f, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar: X
                    ? (0, u.jsx)("div", {
                          className: d()(gF.v7, { [gF.z4]: et }),
                          children: (0, u.jsx)(lA.A, {
                              sidebarType: lA.X.ThreadSidebar,
                              minWidth: J,
                              maxWidth: ee,
                              defaultWidth: ea,
                              persistOnResizeOnly: !0,
                              capturePointer: !0,
                              children: k,
                          }),
                      })
                    : null != a && el
                      ? (0, u.jsx)("div", {
                            "data-conjure-entrance": V ? "" : void 0,
                            className: N ? d()(gF.v7, { [gF.z4]: et, [gF.iu]: et && null != b, [gF.QW]: V }) : gF.LL,
                            children: (0, u.jsx)(lA.A, {
                                sidebarType: lA.X.CallChatSidebar,
                                maxWidth: ee,
                                capturePointer: !0,
                                children: (0, u.jsx)("div", {
                                    className: gF.cO,
                                    children: R
                                        ? (0, u.jsx)(pV, { projectId: a, onClose: T ?? (() => {}) }, a)
                                        : (0, u.jsxs)(u.Fragment, {
                                              children: [
                                                  (0, u.jsx)(ge.Ay, { projectId: a }),
                                                  (0, u.jsx)(gG, { projectId: a, guildId: s, onClose: _ }),
                                                  (0, u.jsx)(hj, { projectId: a }),
                                                  (0, u.jsx)("div", {
                                                      className: gF.cb,
                                                      children: (0, u.jsx)(
                                                          hx,
                                                          {
                                                              projectId: a,
                                                              restoreState: L,
                                                              onRestoreVersion: M,
                                                              onImportProject: P,
                                                              visible: N,
                                                          },
                                                          a,
                                                      ),
                                                  }),
                                              ],
                                          }),
                                }),
                            }),
                        })
                      : null,
            }),
        }),
    });
}
function gG(e) {
    let { projectId: t, guildId: n, onClose: l } = e,
        r = eg.intl.string(ep.default.vLoFRs),
        i = eg.intl.string(ep.default.JD6Oit);
    return (0, u.jsx)(lS.Ay, {
        "aria-label": r,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(hy.A, { projectId: t, guildId: n }),
                (0, u.jsx)(hk, { projectId: t }),
                (0, u.jsx)(gD, { projectId: t }),
                (0, u.jsx)(lS.Ay.Icon, { icon: lk.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, u.jsx)(lS.Ay.Title, { children: r }),
    });
}
var gU = n(609731),
    g$ = n(788120),
    gB = n(473935),
    gz = n(387758);
let gW = new Set([
    "bad_request",
    "bad_connection_type",
    "unknown_project",
    "not_declared",
    "not_configured",
    "not_deployed",
    "child_error",
    "child_malformed",
    "child_unavailable",
]);
var gK = n(421682);
let gH = new Set();
var gV = n(530165),
    gX = n(127139),
    gY = n(167483),
    gZ = n(256616),
    gQ = n(719588),
    gJ = n(273569);
function g0(e) {
    (0, h.P0)({ text: e, variant: "critical" });
}
function g1(e) {
    let {
            projectId: t,
            projectName: n,
            guildId: l,
            isOwner: r,
            onExport: i,
            onHistory: a,
            onToggleDebug: s,
            debugOpen: c,
            onRemix: d,
            canPinToRail: f = !1,
            pinnedToRail: h = !1,
            onPinToRail: p,
            onUnpinFromRail: g,
            onCloseMenu: x,
        } = e,
        v = (0, gQ.A)(t, n),
        b = (0, oX.CU)(t),
        j = (0, oX.nO)(t),
        y = (0, gV.UC)(t),
        { pending: w, connect: k } = (function (e, t) {
            let [n, l] = o.useState(gH),
                r = o.useRef(gH),
                i = o.useCallback((e) => {
                    ((r.current = (function (e, t) {
                        if (!e.has(t)) return e;
                        let n = new Set(e);
                        return (n.delete(t), n);
                    })(r.current, e)),
                        l(r.current));
                }, []);
            return {
                pending: n,
                connect: o.useCallback(
                    (n) => {
                        if (null == e) return;
                        let a = (function (e, t) {
                            if (e.has(t)) return null;
                            let n = new Set(e);
                            return (n.add(t), n);
                        })(r.current, n.type);
                        null != a &&
                            ((r.current = a),
                            l(a),
                            (async function () {
                                let l = await (async function (e, t) {
                                    let n, l;
                                    try {
                                        n = await (0, sA.h)(e, "/agent/external-auth/authorize-url", {
                                            method: "POST",
                                            json: { connection_type: t },
                                        });
                                    } catch {
                                        return { type: "error", error: "unavailable" };
                                    }
                                    if (!n.ok) {
                                        let e = null;
                                        try {
                                            var r;
                                            ((r = (await n.json())?.error),
                                                (e = "string" == typeof r && gW.has(r) ? r : null));
                                        } catch {}
                                        return {
                                            type: "error",
                                            error: (function (e, t) {
                                                switch (t) {
                                                    case "not_configured":
                                                        return "not_configured";
                                                    case "not_deployed":
                                                        return "not_deployed";
                                                    case "not_declared":
                                                    case "unknown_project":
                                                        return "not_declared";
                                                    case "child_error":
                                                    case "child_malformed":
                                                    case "child_unavailable":
                                                        return "unavailable";
                                                    case "bad_request":
                                                    case "bad_connection_type":
                                                        return "unknown";
                                                }
                                                return 404 === e
                                                    ? "not_declared"
                                                    : e >= 500
                                                      ? "unavailable"
                                                      : "unknown";
                                            })(n.status, e),
                                        };
                                    }
                                    try {
                                        l = (await n.json())?.url;
                                    } catch {
                                        return { type: "error", error: "unavailable" };
                                    }
                                    return "string" == typeof l && l.startsWith("https://")
                                        ? { type: "url", url: l }
                                        : { type: "error", error: "unavailable" };
                                })(e, n.type);
                                (i(n.type), "url" === l.type)
                                    ? (0, gK.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" == ("not_configured" === l.error ? "setup" : "generic")
                                              ? eg.intl.string(ep.default["jCQ/1B"])
                                              : eg.intl.string(ep.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, g0),
        A = (0, m.bG)([sC.A], () => sC.A.getDeclaredConnections(t), [t]),
        I = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eg.intl.string(ep.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eg.intl.formatToPlainString(ep.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eg.intl.formatToPlainString(ep.default.GnHcWc, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: !0,
                          },
                );
            return i;
        })({
            canRefresh: !1,
            refreshPending: !1,
            offers: o.useMemo(
                () =>
                    (function (e) {
                        let t = [],
                            n = new Set();
                        for (let l of e) {
                            let e =
                                "string" != typeof l.type ||
                                "" === l.type ||
                                "string" != typeof l.label ||
                                "" === l.label.trim()
                                    ? null
                                    : l.configured
                                      ? "authorize"
                                      : "finish-setup";
                            null == e || n.has(l.type) || (n.add(l.type), t.push({ connection: l, offer: e }));
                        }
                        return t;
                    })(A),
                [A],
            ),
            connectPending: w,
        }),
        S = o.useMemo(() => new Map(A.map((e) => [e.type, e])), [A]),
        C = (0, gj.UJ)(t),
        N = null != C ? (0, tm.FO)(C) : null;
    return (0, u.jsxs)(nk.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eg.intl.string(eg.t.ogxXGq),
        onClose: x,
        onSelect: x,
        children: [
            f && (null != p || null != g)
                ? (0, u.jsx)(nA.rX, {
                      children:
                          h && null != g
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "unpin-from-rail",
                                    label: eg.intl.string(ep.default.fQk4Zq),
                                    icon: gU.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: gU.PinUprightSlashIcon },
                                    action: g,
                                })
                              : h || null == p
                                ? null
                                : (0, u.jsx)(nA.Dr, {
                                      id: "pin-to-rail",
                                      label: eg.intl.string(ep.default.ACVCM1),
                                      icon: g$.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: g$.PinUprightIcon },
                                      action: p,
                                  }),
                  })
                : null,
            null != d
                ? (0, u.jsx)(nA.rX, {
                      children: (0, u.jsx)(nA.Dr, { id: "remix", label: eg.intl.string(ep.default.SKQZHi), action: d }),
                  })
                : null,
            (0, u.jsxs)(nA.rX, {
                children: [
                    r
                        ? (0, u.jsx)(nA.Dr, {
                              id: "move",
                              label: eg.intl.string(ep.default.J9OF2X),
                              action: () => (0, gJ.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(nA.Dr, { id: "export", label: eg.intl.string(ep.default.WsEEP7), action: i }),
                    (0, u.jsx)(nA.Dr, { id: "history", label: eg.intl.string(ep.default["3hIVou"]), action: a }),
                ],
            }),
            mo.p5 || null != s || null != N
                ? (0, u.jsxs)(nA.rX, {
                      children: [
                          mo.p5
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "copy-project-id",
                                    label: eg.intl.string(ep.default["nm/zuU"]),
                                    icon: gB.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gB.IdIcon },
                                    action: () => (0, gX.o)(t),
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(nA.sL, {
                                    id: "debug",
                                    label: eg.intl.string(ep.default.Mt5k9d),
                                    leftIcon: mu.BugIcon,
                                    leadingAccessory: { type: "icon", icon: mu.BugIcon },
                                    checked: c,
                                    action: s,
                                })
                              : null,
                          null != N
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "open-devtools",
                                    label: eg.intl.string(ep.default.gQB2mY),
                                    icon: gz.AngleBracketsIcon,
                                    leadingAccessory: { type: "icon", icon: gz.AngleBracketsIcon },
                                    action: N,
                                })
                              : null,
                      ],
                  })
                : null,
            I.length > 0
                ? (0, u.jsx)(nA.rX, {
                      children: I.map((e) =>
                          (0, u.jsx)(
                              nA.Dr,
                              {
                                  id: e.id,
                                  label: e.label,
                                  disabled: e.disabled,
                                  dontCloseOnAction: !0,
                                  action: () => {
                                      let t = null == e.connectionType ? null : S.get(e.connectionType);
                                      null != t && k(t);
                                  },
                              },
                              e.id,
                          ),
                      ),
                  })
                : null,
            r
                ? (0, u.jsxs)(nA.rX, {
                      children: [
                          b
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "unpublish",
                                    label: eg.intl.string(ep.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = eJ.Ay.getProject(t);
                                        null != e && (0, gZ.A)({ project: e });
                                    },
                                })
                              : null,
                          j
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eg.intl.string(ep.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = eJ.Ay.getProject(t);
                                        null != e && (0, gZ.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(nA.Dr, {
                              id: "delete",
                              label: eg.intl.string(eg.t.oyYWHE),
                              color: "danger",
                              action: v,
                          }),
                      ],
                  })
                : null,
            null != y
                ? (0, u.jsx)(nA.rX, {
                      children: (0, u.jsx)(nA.Dr, {
                          id: "unpublish-from-server",
                          label: eg.intl.string(ep.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = eJ.Ay.getProject(t);
                              null != e && (0, gY.A)({ project: e, target: y, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function g2(e) {
    let t = o.useRef(null),
        n = eg.intl.string(eg.t["UKOtz+"]);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(g1, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)(C.A.Icon, {
                ref: t,
                icon: h2.MoreHorizontalIcon,
                tooltip: i ? null : n,
                "aria-label": n,
                "aria-haspopup": "menu",
                "aria-expanded": i,
                selected: i,
                onClick: r,
            });
        },
    });
}
var g5 = n(509434),
    g4 = n(358618),
    g3 = n(80291),
    g6 = n(152916),
    g7 = n(770689),
    g8 = n(342296),
    g9 = n(29630),
    xe = n(372423),
    xt = n(560094),
    xn = n(437093),
    xl = n(870857);
let xr = r2._3.SIZE_24;
function xi(e) {
    var t;
    let n,
        l,
        r,
        { project: i, previewApplicationId: a, previewFrameId: s, solid: c = !1 } = e;
    ((t = i.id),
        (n = (0, m.bG)([eb.Ay], () => (null != t ? eb.Ay.getConnState(t) : "closed"), [t])),
        (l = (0, m.bG)([xe.A], () => xe.A.getLocalActivity(a), [a])),
        (r = o.useRef(null)),
        o.useEffect(() => {
            if (null == t || "open" !== n) {
                r.current = null;
                return;
            }
            if (null != l) {
                (0, xt.I)(t, l) && (r.current = { projectId: t, activity: l });
                return;
            }
            r.current?.projectId === t && ((0, xt.I)(t, null), (r.current = null));
        }, [n, l, t]),
        o.useEffect(
            () => () => {
                let e = r.current;
                null != e && ((0, xt.I)(e.projectId, null), (r.current = null));
            },
            [t],
        ));
    let { currentUser: f, localActivity: h, localUpdatedAt: p, collaborators: g } = (0, g9.OP)(i.id, a),
        x = o.useRef(null),
        v = null != h && null != f,
        b = v ? f : g[0]?.user,
        j = v ? h : (g[0]?.activity ?? null);
    if (null == b || null == j) return null;
    let y = (0, g7.A)(j).text,
        w = (0, g9.oF)(j),
        k = v ? `${null != y && "" !== y ? `${y} ` : ""}${w}` : `${(0, r3.mG)(b)}: ${w}`,
        A = eg.intl.formatToPlainString(ep.default.kVsMwh, { summary: k });
    return (0, u.jsx)(g8.A, {
        targetElementRef: x,
        user: b,
        guildId: i.guild_id,
        position: "bottom",
        align: "right",
        clickTrap: !0,
        renderPreviewActivity: (e) =>
            (0, u.jsx)(xn.A, {
                projectId: i.id,
                user: b,
                activity: j,
                isSelf: v,
                previewApplicationId: a,
                previewFrameId: s,
                onClose: e,
            }),
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, u.jsx)(nf.m, {
                text: n ? null : k,
                position: "bottom",
                ariaHidden: !0,
                children: (0, u.jsx)(nZ.D, {
                    ...e,
                    innerRef: x,
                    className: d()(xl.x6, { [xl.Co]: n, [xl.k5]: c }),
                    "aria-label": A,
                    "aria-haspopup": "dialog",
                    "aria-expanded": n,
                    children: (0, u.jsxs)("span", {
                        className: xl.Yf,
                        "aria-hidden": !0,
                        children: [
                            (0, u.jsx)(dn.eu, {
                                src: b.getAvatarURL(i.guild_id, (0, r2.FT)(xr)),
                                size: xr,
                                "aria-hidden": !0,
                            }),
                            (0, u.jsx)("span", { className: d()(xl.Om, { [xl.lC]: v && p > 0 }) }, p),
                        ],
                    }),
                }),
            });
        },
    });
}
var xa = n(533835),
    xs = n(65051),
    xu = n(51906),
    xo = n(803306),
    xc = n(851767),
    xd = n(555755),
    xf = n(150981),
    xm = n(31300),
    xh = n(646270),
    xp = n(831453),
    xg = n(86147),
    xx = n(729475),
    xv = n(12470),
    xb = n(811893),
    xj = n(475815);
let xy = [
    { id: "viewport-desktop", value: "desktop", icon: xm.ScreenIcon, label: ep.default.tKGF0Q },
    { id: "viewport-phone-portrait", value: "phone-portrait", icon: xh.MobilePhoneIcon, label: ep.default["5gZM91"] },
    { id: "viewport-phone-landscape", value: "phone-landscape", icon: xp.RotateIcon, label: ep.default.PybUqG },
];
function xw(e) {
    let {
            projectId: t,
            viewport: n,
            onSelectViewport: l,
            viewportDisabled: r,
            drawing: i,
            fullscreenFrame: a,
            onTogglePopout: s,
            poppedOut: o,
            onCloseMenu: c,
        } = e,
        d = (function (e, t) {
            let n = (0, gc.cR)(e?.id ?? null),
                l = (0, eS.Zv)(t),
                r = (0, m.bG)(
                    [nT.A, tg.A],
                    () => null != e && nT.A.getWindowOpen(e5.MLl.ACTIVITY_POPOUT) && tg.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tX.x1)(e) || r || l) return null;
            let i = (0, gc.fl)(e.id);
            return null != i && (0, xj.Ub)(i) ? { active: n, toggle: () => (0, gc.U8)(e.id) } : null;
        })(a, t),
        f = d?.active === !0 ? xg.FullscreenExitIcon : xx.FullscreenEnterIcon,
        h = o ? xv.WindowReturnIcon : xb.WindowLaunchIcon,
        p = eg.intl.string(ep.default.WjdaFw),
        g = r && o ? eg.intl.string(ep.default.C15c6F) : void 0;
    return (0, u.jsxs)(nk.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-display-${t}`,
        "aria-label": eg.intl.string(ep.default["3UuiaD"]),
        onClose: c,
        onSelect: c,
        children: [
            (0, u.jsx)(nA.rX, {
                label: eg.intl.string(ep.default.BGoSKR),
                children: xy.map((e) => {
                    let { id: t, value: i, icon: a, label: s } = e;
                    return (0, u.jsx)(
                        nA.iD,
                        {
                            id: t,
                            group: "viewport",
                            leftIcon: a,
                            leadingAccessory: { type: "icon", icon: a },
                            label: eg.intl.string(s),
                            subtext: g,
                            checked: n === i,
                            disabled: r,
                            action: () => l(i),
                        },
                        t,
                    );
                }),
            }),
            null != d || null != s
                ? (0, u.jsxs)(nA.rX, {
                      children: [
                          null != d
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "toggle-fullscreen",
                                    icon: f,
                                    leadingAccessory: { type: "icon", icon: f },
                                    label: eg.intl.string(d.active ? eg.t.Z7MyNB : eg.t.OIDkcp),
                                    action: d.toggle,
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(nA.Dr, {
                                    id: "toggle-popout",
                                    icon: h,
                                    leadingAccessory: { type: "icon", icon: h },
                                    label: eg.intl.string(o ? eg.t["NKV/MO"] : eg.t["3Zypbv"]),
                                    subtext: i && !o ? p : void 0,
                                    disabled: i && !o,
                                    action: s,
                                })
                              : null,
                      ],
                  })
                : null,
        ],
    });
}
function xk(e) {
    let t = o.useRef(null),
        n = eg.intl.string(ep.default["3UuiaD"]),
        l = "desktop" === e.viewport ? xm.ScreenIcon : xh.MobilePhoneIcon,
        r = e.viewportDisabled && null == e.fullscreenFrame && null == e.onTogglePopout,
        i = r ? e.blockedLabel(n) : n;
    return (0, u.jsx)(nw.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nw.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xw, { ...e, onCloseMenu: n });
        },
        children: (e, n) => {
            let { onClick: a } = e,
                { isShown: s } = n;
            return (0, u.jsx)(lS.Ay.Icon, {
                ref: t,
                icon: l,
                tooltip: s ? null : i,
                "aria-label": i,
                "aria-haspopup": "menu",
                "aria-expanded": s,
                selected: s,
                disabled: r,
                onClick: a,
            });
        },
    });
}
var xA = n(705609);
function xI(e) {
    let t = e.currentTarget,
        n = e.target;
    if (n === t || !t.contains(n) || !n.matches(":focus-visible") || t.scrollWidth <= t.clientWidth) return;
    let l = getComputedStyle(t),
        r = t.getBoundingClientRect(),
        i = n.getBoundingClientRect(),
        a = r.left + Number.parseFloat(l.paddingLeft),
        s = r.right - Number.parseFloat(l.paddingRight);
    i.right > s
        ? t.scrollBy({ left: Math.min(i.right - s, i.left - a) })
        : i.left < a && t.scrollBy({ left: i.left - a });
}
function xS(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(lS.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function xC(e) {
    let { text: t, onClick: n } = e;
    return (0, u.jsx)(A.$, {
        variant: "secondary",
        size: "sm",
        icon: g5.LinkExternalSmallIcon,
        iconPosition: "end",
        text: t,
        onClick: n,
    });
}
function xN(e) {
    var t;
    let n,
        l,
        r,
        i,
        a,
        s,
        c,
        f,
        h,
        g,
        x,
        v,
        b,
        j,
        y,
        w,
        k,
        {
            project: S,
            toolbar: C,
            activeMode: N,
            activeTarget: E,
            onAdd: _,
            widgetRefreshApplicationId: M,
            previewPaused: P,
            onTogglePreviewPaused: R,
            onTogglePopout: T,
            poppedOut: L,
            agentDrivingPreview: D,
            previewControlsBlocked: F,
            blockedPreviewControlLabel: q,
            previewPanelId: G,
            editToggle: U,
            solid: $ = !1,
            animateEntrance: B = !1,
        } = e,
        {
            previewTargetOptions: z,
            handleSelectPreviewTarget: W,
            handleReorderPreviewTargets: K,
            previewFrame: H,
            refreshFrame: V,
            isRefreshing: X,
            handleRefresh: Y,
            viewport: Z,
            handleSelectViewport: Q,
        } = C,
        J = "frame" === N,
        ee = J || "overlay" === N,
        et = (0, I.A)(H?.id),
        { pending: en, refresh: el } = (0, g3.A)(M),
        er = eo(S.id),
        { active: ei } = O(S.id),
        ea = er && !P,
        es =
            ((n = (0, xa.A)(S)),
            (l = (0, oB.fL)(S)),
            (r = S?.application_id ?? null),
            (i = S?.id ?? null),
            (s = null != (a = E?.mode === "frame" && E.surface === e4.U.APP_CHANNEL ? E : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (h = (0, m.bG)(
                [t7.A, eQ.A, r4.default, i0.A, ta.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = ta.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(t7.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === e5.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    eQ.A.can(e5.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, iJ.m1)(e, r4.default, i0.A) === (0, xs.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, xs.A)(f);
                        return t.find((t) => (0, iJ.m1)(t, r4.default, i0.A) === e)?.id ?? null;
                    }
                    return t[0]?.id ?? null;
                },
                [n, s, l, r, i, c, f],
            )),
            (g = E?.mode === "widget"),
            o.useMemo(
                () =>
                    n
                        ? g
                            ? { type: "profile" }
                            : null != l && null != h
                              ? { type: "app_channel", guildId: l, channelId: h }
                              : null
                        : null,
                [n, g, l, h],
            )),
        eu =
            ((t = E?.mode === "widget"),
            (x = (0, xa.A)(S)),
            (v = (0, m.bG)([e9.default], () => e9.default.getId())),
            (b = t && ("guild" === S.install_scope || S.owner_user_id === v)),
            (j = x && S.supported_surfaces?.includes(e$.q7.PROFILE_WIDGET) === !0),
            (y = (0, m.bG)(
                [eJ.Ay, ls.A],
                () =>
                    "user" === S.install_scope &&
                    (eJ.Ay.getIntegrationStatus(S.id) ?? ls.A.getIntegrationStatus(S.id))
                        ?.owner_authorization_revoked === !0,
                [S.id, S.install_scope],
            )),
            (w = b && j && !y),
            o.useEffect(() => {
                w && (0, xu.yO)((0, xo.eO)(v));
            }, [w, v]),
            (k = (0, m.bG)(
                [xc.A],
                () => {
                    if (!w) return !1;
                    let e = xc.A.getUserProfile(v);
                    return null == e
                        ? null
                        : null == e.fetchError && !(e.widgets ?? []).some((e) => (0, og.E)(e, S.application_id));
                },
                [w, v, S.application_id],
            )),
            t ? (b && !w ? "publish_first" : x && null != k ? (k ? "add" : "open") : null) : null),
        ec = o.useCallback(
            () =>
                (0, eC.D5)({
                    type: "profile_widget",
                    guildId: "guild" === S.install_scope ? (S.guild_id ?? void 0) : void 0,
                    applicationId: S.application_id,
                }),
            [S.application_id, S.guild_id, S.install_scope],
        ),
        ed = (0, xd.A)(S, ec, xf.A),
        ef = J ? (0, g6.A)(H) : null,
        em = (0, m.bG)([lf.A], () => lf.A.isPinned(S.id), [S.id]),
        eh = (J || "bot" === N) && (0, lh._I)(S, !0),
        ex = eg.intl.string(ep.default.B6hJQC),
        ev = null;
    if ("publish_first" === eu) {
        let e = eg.intl.string(ep.default.kDnsfQ);
        ev = (0, u.jsx)(nf.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, u.jsx)(A.$, {
                variant: "secondary",
                size: "sm",
                text: ex,
                "aria-label": `${ex}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eu
            ? (ev = (0, u.jsx)(A.$, {
                  variant: "secondary",
                  size: "sm",
                  text: ex,
                  loading: ed.adding,
                  disabled: ed.disabled,
                  onClick: ed.add,
              }))
            : "open" === eu
              ? (ev = (0, u.jsx)(xC, { text: eg.intl.string(ep.default["+W6q0F"]), onClick: ec }))
              : es?.type === "app_channel"
                ? (ev = (0, u.jsx)(xC, { text: eg.intl.string(ep.default.BNaTA3), onClick: () => (0, eC.D5)(es) }))
                : eh &&
                  (ev = em
                      ? (0, u.jsx)(xC, { text: eg.intl.string(ep.default.g9lhyb), onClick: () => (0, lv.gD)(S.id) })
                      : (0, u.jsx)(A.$, {
                            variant: "secondary",
                            size: "sm",
                            icon: g$.PinUprightIcon,
                            text: eg.intl.string(ep.default.srLfk0),
                            onClick: () => (0, lv.x9)(S.id, S.name),
                        }));
    let eb = null;
    "widget" === N
        ? null != M &&
          (eb = (0, u.jsx)(xS, {
              icon: p.RefreshIcon,
              label: eg.intl.string(ep.default["/nOi5n"]),
              disabled: en,
              onClick: el,
          }))
        : (0, tX.x1)(V) &&
          (eb = (0, u.jsx)(xS, {
              icon: p.RefreshIcon,
              label: eg.intl.string(ep.default.FZIHQN),
              disabled: X,
              onClick: Y,
          }));
    let ej = null != U && (ee || er || ei),
        ey = ee || et,
        ew = P
            ? eg.intl.string(ep.default.ShwYoc)
            : ea
              ? `${eg.intl.string(ep.default.lrbh2R)} (${eg.intl.string(ep.default.WjdaFw)})`
              : eg.intl.string(ep.default.lrbh2R),
        ek =
            ej || ey || null != eb
                ? (0, u.jsxs)("div", {
                      className: $ ? xA.RL : xA.Io,
                      children: [
                          ej ? U : null,
                          eb,
                          null != ef
                              ? (0, u.jsx)(xS, {
                                    icon: ef.muted ? g4.VoiceXIcon : n0.VoiceNormalIcon,
                                    label: ef.label,
                                    onClick: ef.toggle,
                                })
                              : null,
                          J
                              ? (0, u.jsx)(xk, {
                                    projectId: S.id,
                                    viewport: Z,
                                    onSelectViewport: Q,
                                    viewportDisabled: F,
                                    blockedLabel: q,
                                    drawing: ea,
                                    fullscreenFrame: P ? null : H,
                                    onTogglePopout: T,
                                    poppedOut: L,
                                })
                              : null,
                          ey
                              ? (0, u.jsx)(xS, {
                                    icon: P ? ti.PlayIcon : s5.StopIcon,
                                    label: ew,
                                    disabled: !P && (D || ea),
                                    onClick: R,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": B ? "" : void 0,
        className: d()(xA.M0, { [xA.fR]: $, [ly.CI]: B }),
        onFocus: $ ? xI : void 0,
        children: [
            (0, u.jsx)(li, {
                targets: z,
                activeTarget: E,
                projectName: S.name,
                onSelect: W,
                onReorder: K,
                onAdd: _,
                panelId: G,
                solid: $,
            }),
            (0, u.jsxs)("div", {
                className: xA.o1,
                children: [
                    (0, u.jsx)(xi, {
                        project: S,
                        previewApplicationId: S.preview_application_id ?? S.application_id,
                        previewFrameId: (0, tX.x1)(H) ? H.id : null,
                        solid: $,
                    }),
                    ev,
                    $ && null != ev && null != ek ? (0, u.jsx)("div", { className: xA.yF, "aria-hidden": !0 }) : null,
                    ek,
                ],
            }),
        ],
    });
}
var xE = n(112173);
function x_(e) {
    let {
            projectId: t,
            pinned: n,
            onPin: l,
            onUnpin: r,
            onEdit: i,
            onReorderViews: a,
            onOpenSettings: s,
            onOpenProfileWidget: c,
            onOpenOverlaySettings: d,
            onTogglePopout: f,
            poppedOut: m,
            onCloseApp: h,
        } = e,
        p = o.useRef(null),
        g = eg.intl.string(eg.t["UKOtz+"]),
        x = m ? xv.WindowReturnIcon : xb.WindowLaunchIcon,
        j = null != c || null != d;
    return (0, u.jsx)(nw.Y, {
        targetElementRef: p,
        position: "bottom",
        align: "right",
        animation: nw.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(nk.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eg.intl.string(eg.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    j
                        ? (0, u.jsxs)(nA.rX, {
                              children: [
                                  null != c
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "open-profile-widget",
                                            label: eg.intl.string(ep.default["G1zp9+"]),
                                            icon: o1.UserIcon,
                                            leadingAccessory: { type: "icon", icon: o1.UserIcon },
                                            action: c,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "open-overlay-settings",
                                            label: eg.intl.string(ep.default.IkuBYe),
                                            icon: n5.GameControllerIcon,
                                            leadingAccessory: { type: "icon", icon: n5.GameControllerIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != f || null != h
                        ? (0, u.jsxs)(nA.rX, {
                              children: [
                                  null != f
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "toggle-popout",
                                            label: eg.intl.string(m ? eg.t["NKV/MO"] : eg.t["3Zypbv"]),
                                            icon: x,
                                            leadingAccessory: { type: "icon", icon: x },
                                            action: f,
                                        })
                                      : null,
                                  null != h
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "close-app",
                                            label: eg.intl.string(ep.default["/TlGcK"]),
                                            icon: v.DoorExitIcon,
                                            leadingAccessory: { type: "icon", icon: v.DoorExitIcon },
                                            action: h,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != a || null != i || null != s
                        ? (0, u.jsxs)(nA.rX, {
                              children: [
                                  null != a
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "reorder-views",
                                            label: eg.intl.string(ep.default["i/26hH"]),
                                            icon: xE.ArrowsUpDownIcon,
                                            leadingAccessory: { type: "icon", icon: xE.ArrowsUpDownIcon },
                                            action: a,
                                        })
                                      : null,
                                  null != i
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "edit-app",
                                            label: eg.intl.string(ep.default.jMMrDM),
                                            icon: o2.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: o2.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != s
                                      ? (0, u.jsx)(nA.Dr, {
                                            id: "settings",
                                            label: eg.intl.string(ep.default.FzfmQ8),
                                            icon: b.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: b.SettingsIcon },
                                            action: s,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, u.jsx)(nA.rX, {
                        children: n
                            ? (0, u.jsx)(nA.Dr, {
                                  id: "unpin",
                                  label: eg.intl.string(ep.default.fQk4Zq),
                                  icon: gU.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: gU.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(nA.Dr, {
                                  id: "pin",
                                  label: eg.intl.string(ep.default.ACVCM1),
                                  icon: g$.PinUprightIcon,
                                  leadingAccessory: { type: "icon", icon: g$.PinUprightIcon },
                                  action: l,
                              }),
                    }),
                ],
            });
        },
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: l } = t;
            return (0, u.jsx)(C.A.Icon, {
                ref: p,
                icon: h2.MoreHorizontalIcon,
                tooltip: l ? null : g,
                "aria-label": g,
                "aria-haspopup": "menu",
                "aria-expanded": l,
                selected: l,
                onClick: n,
            });
        },
    });
}
var xM = n(77142),
    xP = n(962998),
    xR = n(984782),
    xT = n(204857),
    xL = n(278416),
    xD = n(456106),
    xF = n(995273),
    xO = n(47031),
    xq = n(78921),
    xG = n(98329);
let xU = {
        ...xq.P,
        name: xL.TagIcon,
        description: ha.CircleInformationIcon,
        icon: cj.ImageIcon,
        cover: xD.ImageTextIcon,
        permission: on.ShieldIcon,
    },
    x$ = [
        { group: "added", label: () => eg.intl.string(ep.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eg.intl.string(ep.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eg.intl.string(ep.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eg.intl.string(ep.default.TK2mQq), color: "text-feedback-warning" },
    ];
function xB(e) {
    let { change: t } = e,
        n = xU[t.icon];
    if ("cant_add" === t.group)
        return (0, u.jsxs)("li", {
            className: xG.ml,
            children: [
                (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xG.aL, "aria-hidden": !0 }),
                (0, u.jsx)("div", {
                    className: xG.xZ,
                    children: (0, u.jsx)(k.E, {
                        variant: "body-md/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: t.label,
                    }),
                }),
                null != t.detail
                    ? (0, u.jsx)("div", {
                          className: xG.qn,
                          children: (0, u.jsx)(k.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: t.detail,
                          }),
                      })
                    : null,
            ],
        });
    let l = "removed" === t.group && "app_channel" === t.icon;
    return (0, u.jsxs)("li", {
        className: xG.nM,
        children: [
            (0, u.jsx)(n, { size: "refresh_sm", color: "currentColor", className: xG.aL, "aria-hidden": !0 }),
            (0, u.jsx)("div", {
                className: l ? xG.Ep : xG.xZ,
                children: (0, u.jsx)(k.E, {
                    variant: "body-md/medium",
                    color: "text-default",
                    lineClamp: l ? void 0 : 1,
                    children: t.label,
                }),
            }),
            null != t.detail
                ? (0, u.jsx)("div", {
                      className: xG.qn,
                      children: (0, u.jsx)(k.E, {
                          variant: "body-xs/normal",
                          color: "text-subtle",
                          children: t.detail,
                      }),
                  })
                : null,
        ],
    });
}
function xz(e) {
    let {
            request: t,
            onClose: n,
            onMouseEnter: l,
            onMouseLeave: r,
            onFocusCapture: i,
            onBlurCapture: a,
            onKeyDown: s,
            popoutRef: c,
        } = e,
        { projectId: d, publishOptions: f } = t,
        m = (0, e1.Ay)(d, f),
        {
            changes: h,
            summaryItems: p,
            summaryLoading: g,
            pendingBotPermissions: x,
            viewPlacement: v,
            appChannelsLimitCaption: b,
            removedAppChannelIds: j,
        } = (0, fn._k)(d),
        y = (0, fl.Ay)(d, m?.status ?? null, v, j),
        A = p.length > 0 || g,
        I = y.changed || p.length > 0 || h.some((e) => "cant_add" !== e.group),
        S = o.useId(),
        C = `${S}-summary`,
        N = m?.status?.publishedAt,
        E = null == N ? 0 / 0 : Date.parse(N);
    function _(e) {
        "Enter" !== e.key ||
            e.nativeEvent.isComposing ||
            229 === e.keyCode ||
            null == m ||
            m.disabled ||
            y.blocked ||
            (e.preventDefault(),
            n(),
            (0, xT.rJ)(t, {
                pendingBotPermissions: x,
                viewPlacement: y.viewPlacement,
                removedAppChannelIds: j,
                renames: y.renames,
            }));
    }
    return (0, u.jsxs)("div", {
        ref: c,
        className: xG.SW,
        role: "region",
        "aria-labelledby": S,
        onMouseEnter: l,
        onMouseLeave: r,
        onFocusCapture: i,
        onBlurCapture: a,
        onKeyDown: s,
        children: [
            (0, u.jsxs)("div", {
                className: xG.Qs,
                children: [
                    (0, u.jsxs)("div", {
                        className: xG.wx,
                        children: [
                            (0, u.jsx)(w.D, {
                                id: S,
                                variant: "heading-md/semibold",
                                children: eg.intl.string(ep.default.XhR1Pu),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eg.intl.string(I ? ep.default.VkrhaO : ep.default.zujdWF),
                            }),
                        ],
                    }),
                    A || h.length > 0
                        ? (0, u.jsxs)("div", {
                              className: xG.TN,
                              children: [
                                  A
                                      ? (0, u.jsxs)("section", {
                                            className: xG.Os,
                                            "aria-labelledby": C,
                                            children: [
                                                (0, u.jsx)(k.E, {
                                                    id: C,
                                                    variant: "body-sm/medium",
                                                    color: "text-subtle",
                                                    children: eg.intl.string(ep.default.wwaNfN),
                                                }),
                                                p.length > 0
                                                    ? (0, u.jsx)("ul", {
                                                          className: xG.QW,
                                                          children: p.map((e, t) =>
                                                              (0, u.jsxs)(
                                                                  "li",
                                                                  {
                                                                      className: xG.lW,
                                                                      children: [
                                                                          (0, u.jsx)("span", {
                                                                              className: xG.lL,
                                                                              "aria-hidden": !0,
                                                                          }),
                                                                          (0, u.jsx)("div", {
                                                                              className: xG.g5,
                                                                              children: (0, u.jsx)(k.E, {
                                                                                  variant: "body-md/normal",
                                                                                  color: "text-default",
                                                                                  children: e,
                                                                              }),
                                                                          }),
                                                                      ],
                                                                  },
                                                                  t,
                                                              ),
                                                          ),
                                                      })
                                                    : (0, u.jsx)("div", {
                                                          className: xG.rD,
                                                          role: "status",
                                                          "aria-live": "polite",
                                                          children: (0, u.jsx)(k.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: eg.intl.string(ep.default.aXnW9Z),
                                                          }),
                                                      }),
                                            ],
                                        })
                                      : null,
                                  x$.map((e) => {
                                      let { group: t, label: n, color: l } = e,
                                          r = h.filter((e) => e.group === t);
                                      if (0 === r.length) return null;
                                      let i = `${S}-${t}`;
                                      return (0, u.jsxs)(
                                          "section",
                                          {
                                              className: xG.Os,
                                              "aria-labelledby": i,
                                              children: [
                                                  (0, u.jsx)(k.E, {
                                                      id: i,
                                                      variant: "body-sm/medium",
                                                      color: l,
                                                      children: n(),
                                                  }),
                                                  (0, u.jsx)("ul", {
                                                      className: xG.Ge,
                                                      children: r.map((e) => {
                                                          let n =
                                                              "added" === t && "app_channel" === e.icon
                                                                  ? y.added.get(e.label)
                                                                  : null;
                                                          return null != n
                                                              ? (0, u.jsx)(
                                                                    "li",
                                                                    {
                                                                        className: xG.nM,
                                                                        onKeyDown: _,
                                                                        children: (0, u.jsx)(xO.A, { ...n }),
                                                                    },
                                                                    e.key,
                                                                )
                                                              : (0, u.jsx)(xB, { change: e }, e.key);
                                                      }),
                                                  }),
                                                  "cant_add" === t && null != b
                                                      ? (0, u.jsx)(k.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-feedback-warning",
                                                            children: b,
                                                        })
                                                      : null,
                                              ],
                                          },
                                          t,
                                      );
                                  }),
                              ],
                          })
                        : null,
                    y.existing.length > 0
                        ? (0, u.jsxs)("section", {
                              className: xG.Os,
                              "aria-labelledby": `${S}-channels`,
                              children: [
                                  (0, u.jsx)(k.E, {
                                      id: `${S}-channels`,
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      children: eg.intl.string(ep.default.PG89Fd),
                                  }),
                                  (0, u.jsx)("ul", {
                                      className: xG.Ge,
                                      children: y.existing.map((e) => {
                                          let { id: t, input: n } = e;
                                          return (0, u.jsxs)(
                                              "li",
                                              {
                                                  className: xG.nM,
                                                  onKeyDown: _,
                                                  children: [
                                                      (0, u.jsx)(xO.A, { ...n }),
                                                      y.renames?.some((e) => "id" in e && e.id === t)
                                                          ? (0, u.jsx)(k.E, {
                                                                variant: "body-sm/medium",
                                                                color: "text-subtle",
                                                                children: eg.intl.string(ep.default.A7KWfD),
                                                            })
                                                          : null,
                                                  ],
                                              },
                                              t,
                                          );
                                      }),
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            Number.isNaN(E)
                ? null
                : (0, u.jsx)("div", {
                      className: xG.qr,
                      children: (0, u.jsx)("div", {
                          className: xG.Ub,
                          children: (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: eg.intl.formatToPlainString(ep.default.NuKw7I, { time: (0, xF.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let xW = (0, n(196765).v)(() => ({ request: null })),
    xK = new Map();
function xH(e) {
    xW.setState({ request: e });
}
function xV(e) {
    xW.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function xX(e) {
    return xW.getState().request?.projectId === e;
}
function xY(e) {
    let {
            projectId: t,
            buttonRef: n,
            popoutRef: l,
            onPopoutMouseEnter: r,
            onPopoutMouseLeave: i,
            onPopoutFocusCapture: a,
            onPopoutBlurCapture: s,
            onPopoutKeyDown: c,
            onPopoutEscape: d,
            children: f,
        } = e,
        m =
            (o.useEffect(
                () => (
                    xK.set(t, (xK.get(t) ?? 0) + 1),
                    () => {
                        let e = (xK.get(t) ?? 1) - 1;
                        e > 0 ? xK.set(t, e) : (xK.delete(t), xX(t) && xV(t));
                    }
                ),
                [t],
            ),
            xW((e) => (e.request?.projectId === t ? e.request : null))),
        h = o.useCallback(() => {
            xV(t);
        }, [t]);
    return (0, u.jsx)(nw.Y, {
        targetElementRef: n,
        shouldShow: null != m,
        position: "bottom",
        animationPosition: "top",
        align: "left",
        ignoreModalClicks: !0,
        onRequestClose: (e, t) => {
            "user:escape" === t
                ? null != d
                    ? d()
                    : h()
                : ((0, lN.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || h();
        },
        renderPopout: () =>
            null == m
                ? null
                : (0, u.jsx)(xz, {
                      request: m,
                      onClose: h,
                      onMouseEnter: r,
                      onMouseLeave: i,
                      onFocusCapture: a,
                      onBlurCapture: s,
                      onKeyDown: c,
                      popoutRef: l,
                  }),
        children: () => f(null != m),
    });
}
var xZ = n(323140);
let xQ = "input:not([disabled]), textarea:not([disabled])";
function xJ() {
    return (0, u.jsx)(tr.y, { type: tr.t.SPINNING_CIRCLE_SIMPLE, className: xZ.Hv, itemClassName: xZ.C5 });
}
function x0(e) {
    var t;
    let { project: n, button: l } = e,
        { publishOptions: r, publish: i, state: a, variant: s, text: c, hint: f } = l,
        h = (0, oR.A)(n.id, i, r),
        p = i?.status?.safetyHold === !0,
        g = (function (e, t) {
            let { publish: n, variant: l } = t;
            return fr(e, n) ? "primary" : n?.isUpdate === !0 ? "secondary" : l;
        })(n.id, l),
        x = (0, fl.Bl)(n.id),
        v = (0, xT.r0)(n.id),
        b = ((t = n.id), xW((e) => e.request?.projectId === t)),
        j = (0, gV.UC)(n.id),
        y = i?.guildId ?? null,
        w = (0, m.bG)([fG.A, xc.A], () => (0, aP.AS)(n, y), [n, y]),
        k = o.useRef(null),
        I = o.useRef(null),
        S = o.useRef(!1),
        C = o.useRef(!1),
        N = o.useRef(!1),
        E = o.useRef(null),
        _ = o.useRef(null),
        M = v || "publishing" === a,
        P = null != i && !i.disabled && !M && !p && (0, fn.SB)(i.status) && !(0, xR.Qg)(n.install_scope, i.status, w),
        R = f ?? ("up_to_date" !== a || P ? null : eg.intl.string(ep.default.fkonYz)),
        T = null != i && ("guild" === n.install_scope || "primary" === s || "primary" === g || M || b || p),
        [L] = o.useState(T),
        D = o.useCallback(() => {
            (null != E.current && (clearTimeout(E.current), (E.current = null)),
                null != _.current && (clearTimeout(_.current), (_.current = null)));
        }, []),
        F = o.useCallback(() => {
            (null != E.current && (clearTimeout(E.current), (E.current = null)),
                !xX(n.id) ||
                    S.current ||
                    C.current ||
                    I.current?.contains(document.activeElement) === !0 ||
                    (null != _.current && clearTimeout(_.current),
                    (_.current = setTimeout(() => {
                        ((_.current = null),
                            S.current || C.current || I.current?.contains(document.activeElement) === !0 || xV(n.id));
                    }, 150))));
        }, [n.id]),
        O = o.useCallback(() => {
            null != _.current && (clearTimeout(_.current), (_.current = null));
        }, []),
        q = o.useCallback(() => {
            ((C.current = !0), O());
        }, [O]),
        G = o.useCallback(() => {
            ((C.current = !1), F());
        }, [F]),
        U = o.useCallback(
            (e) => {
                let t = e.relatedTarget;
                ((0, lN.vq)(t, Node) && (I.current?.contains(t) === !0 || k.current?.contains(t))) ||
                    S.current ||
                    C.current ||
                    F();
            },
            [F],
        ),
        $ = o.useCallback(() => {
            let e = I.current?.contains(document.activeElement) === !0;
            (D(), (C.current = !1), xV(n.id), e && ((N.current = !0), k.current?.focus(), (N.current = !1)));
        }, [D, n.id]),
        B = o.useCallback(
            (e) => {
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), $());
                    return;
                }
                if ("Tab" !== e.key) return;
                let t = I.current?.querySelectorAll(
                    'input:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                );
                if (null == t || 0 === t.length) return;
                let n = e.shiftKey ? t[0] : t[t.length - 1];
                document.activeElement === n &&
                    (e.preventDefault(), (N.current = !0), k.current?.focus(), (N.current = !1));
            },
            [$],
        );
    if (
        (o.useEffect(() => {
            P || (D(), (C.current = !1), xV(n.id));
        }, [P, D, n.id]),
        o.useEffect(() => {
            !b && ((C.current = !1), x.blocked && (0, fl.KP)(n.id));
        }, [b, x.blocked, n.id]),
        o.useEffect(() => D, [D]),
        !T)
    )
        return null;
    function z() {
        null == i || i.disabled || M || p || ((0, xP.dx)(n.id), P && (0, fn.ms)(n.id));
    }
    function W(e) {
        if (N.current) {
            N.current = !1;
            return;
        }
        P &&
            (function (e) {
                try {
                    return e.matches(":focus-visible");
                } catch {
                    return !1;
                }
            })(e.currentTarget) &&
            (z(), O(), xX(n.id) || xH({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
    }
    function K(e) {
        if (!xX(n.id)) return;
        let t = e.relatedTarget;
        ((0, lN.vq)(t, Node) && I.current?.contains(t) === !0) || S.current || C.current || xV(n.id);
    }
    function H(e) {
        if (xX(n.id)) {
            if ("Escape" === e.key) {
                (e.preventDefault(), D(), xV(n.id));
                return;
            }
            if ("ArrowDown" === e.key) {
                let t = I.current?.querySelector(xQ);
                null != t && (e.preventDefault(), O(), t.focus());
            }
        }
    }
    function V() {
        if (x.blocked) {
            if (P && b) {
                let e =
                    I.current?.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]') ??
                    I.current?.querySelector(xQ);
                e?.focus();
                return;
            }
            (0, fl.KP)(n.id);
        }
        (D(), (C.current = !1), xV(n.id), h("header"));
    }
    return (0, u.jsx)("div", {
        "data-conjure-entrance": !0,
        className: d()(xZ.As, { [ly.CI]: !L }),
        onMouseEnter: function () {
            ((S.current = !0),
                z(),
                !P ||
                    (O(),
                    xX(n.id) ||
                        (null != E.current && clearTimeout(E.current),
                        (E.current = setTimeout(() => {
                            ((E.current = null),
                                xX(n.id) || xH({ projectId: n.id, publishOptions: r, entryPoint: "header" }));
                        }, 250)))));
        },
        onMouseLeave: function () {
            ((S.current = !1), F());
        },
        onContextMenu:
            null == j
                ? void 0
                : (e) => {
                      (0, nQ.jA)(e, () =>
                          (0, u.jsx)(nk.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eg.intl.string(eg.t.ogxXGq),
                              onClose: nQ.Z_,
                              onSelect: nQ.Z_,
                              children: (0, u.jsx)(nA.Dr, {
                                  id: "unpublish-from-server",
                                  label: eg.intl.string(ep.default.mS61Dm),
                                  color: "danger",
                                  action: () => (0, gY.A)({ project: n, target: j, action: "remove" }),
                              }),
                          }),
                      );
                  },
        children: (0, u.jsx)(xY, {
            projectId: n.id,
            buttonRef: k,
            popoutRef: I,
            onPopoutMouseEnter: q,
            onPopoutMouseLeave: G,
            onPopoutFocusCapture: O,
            onPopoutBlurCapture: U,
            onPopoutKeyDown: B,
            onPopoutEscape: $,
            children: (e) =>
                (0, u.jsx)(nf.m, {
                    text: e ? null : R,
                    targetElementRef: k,
                    children: (0, u.jsx)(A.$, {
                        buttonRef: k,
                        size: "sm",
                        variant: M ? "primary" : g,
                        icon: M ? xJ : void 0,
                        text:
                            v && "publishing" !== a
                                ? eg.intl.string(ep.default.Rhx0rn)
                                : "secondary" !== s || p
                                  ? c
                                  : eg.intl.string(ep.default["120EFN"]),
                        "aria-expanded": !!e || void 0,
                        "aria-busy": !!M || void 0,
                        "aria-disabled": !!M || void 0,
                        onFocus: W,
                        onBlur: K,
                        onKeyDown: H,
                        onClick: M ? void 0 : V,
                    }),
                }),
        }),
    });
}
var x1 = n(631417);
function x2(e) {
    let { onOpenProjectSettings: t } = e,
        n = eg.intl.string(ep.default.KxFFKT),
        l = eg.intl.string(ep.default["2OzS71"]),
        r = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(o1.UserIcon, { size: "xxs", color: "currentColor", className: x1.sc, "aria-hidden": !0 }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "none",
                    className: x1.$o,
                    children: n,
                }),
            ],
        });
    return null == t
        ? (0, u.jsx)("span", { className: x1.DL, children: r })
        : (0, u.jsx)(nf.m, {
              asContainer: !0,
              text: l,
              position: "bottom",
              children: (0, u.jsx)(nZ.D, { className: d()(x1.DL, x1.ZB), onClick: t, "aria-label": l, children: r }),
          });
}
function x5(e) {
    let {
            title: t,
            actions: n,
            viewSwitcher: l,
            breadcrumb: r,
            project: i,
            onOpenProjectSettings: a,
            draft: s = !1,
        } = e,
        o = eg.intl.string(ep.default.FzfmQ8),
        c = null != i && null == (0, oB.fL)(i);
    return (0, u.jsx)(C.A, {
        hideSearch: !0,
        toolbar: n,
        className: x1.wx,
        "aria-label": t,
        children: (0, u.jsxs)("div", {
            className: x1.QF,
            children: [
                null == i
                    ? (0, u.jsx)(o2.MagicWandIcon, {
                          size: "custom",
                          width: 20,
                          height: 20,
                          color: ty.A.colors.ICON_STRONG,
                          className: x1.Kk,
                      })
                    : null,
                null != r
                    ? (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)(C.A.Title, { onClick: r.onClick, children: r.title }),
                              (0, u.jsx)(C.A.Caret, {}),
                          ],
                      })
                    : null,
                null != i
                    ? null != a
                        ? (0, u.jsx)(nf.m, {
                              asContainer: !0,
                              text: o,
                              position: "bottom",
                              children: (0, u.jsx)(nZ.D, {
                                  className: x1.FF,
                                  onClick: a,
                                  "aria-label": o,
                                  children: (0, u.jsx)(iX.A, { project: i, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(iX.A, { project: i, size: "title", className: x1.VJ })
                    : null,
                (0, u.jsx)(C.A.Title, { className: x1.Qw, wrapperClassName: x1.DD, children: t }),
                c ? (0, u.jsx)(x2, { onOpenProjectSettings: a }) : null,
                s
                    ? (0, u.jsxs)(k.E, {
                          tag: "span",
                          variant: "body-xs/medium",
                          color: "text-subtle",
                          className: x1.qY,
                          children: [
                              (0, u.jsx)(ar.PencilIcon, {
                                  size: "xxs",
                                  color: ty.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eg.intl.string(ep.default["2+GiMw"]),
                          ],
                      })
                    : null,
                l,
            ],
        }),
    });
}
function x4(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        E = "pinned" === c,
        [_, M] = o.useState(() => "u" < typeof window || window.innerWidth >= 1100),
        P = o.useContext(eL.A),
        [R] = o.useState(() => (null != P ? eF.A.getProjectView(P) : null)),
        [T, F] = o.useState(!E && (R?.chatOpen ?? !0)),
        [q, G] = o.useState(!E && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != P && (0, eD.g7)(P, { chatOpen: T, debugOpen: q });
    }, [P, T, q]);
    let U = o.useCallback(
            (e) => {
                null != P && (0, eD.g7)(P, { previewSelection: e });
            },
            [P],
        ),
        $ = eI(),
        B = eE("ConjureSelectedProjectScreen"),
        z = o.useCallback(() => F(!0), []),
        W = o.useCallback(() => {
            (G(!1), F(!0));
        }, []),
        { restoreState: K, handleRestoreVersion: H } = (function (e, t) {
            let [n, l] = o.useState(null),
                r = e?.id ?? null,
                i = o.useRef(r),
                a = o.useRef(!0),
                s = o.useRef(!1);
            return (
                (i.current = r),
                o.useEffect(
                    () => (
                        (a.current = !0),
                        () => {
                            a.current = !1;
                        }
                    ),
                    [],
                ),
                {
                    restoreState: n,
                    handleRestoreVersion: o.useCallback(
                        function (n) {
                            let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                u = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (null == e || s.current) return;
                            let o = e.id;
                            function c() {
                                return a.current && i.current === o;
                            }
                            ((s.current = !0),
                                t(),
                                l({ entry: n, status: "restoring" }),
                                (0, eR.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, h.P0)({
                                                        text: eg.intl.formatToPlainString(ep.default.Z4n6LX, {
                                                            title: (0, eP.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eT.c)(o, r);
                                                null != e && (0, h.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, h.P0)({
                                                    text: eg.intl.string(ep.default["PSdo+w"]),
                                                    variant: "critical",
                                                }));
                                        },
                                    )
                                    .finally(() => {
                                        c() && (s.current = !1);
                                    }));
                        },
                        [e, t],
                    ),
                }
            );
        })(r, W),
        V = r?.id ?? null,
        {
            integrationStatus: X,
            isPreviewApplicationLoading: Y,
            checkingIntegration: Z,
            previewReady: en,
            hasFrame: el,
        } = (function (e) {
            let [t, n] = o.useState(null),
                l = e?.id ?? null,
                r = o.useRef(l),
                i = o.useRef(null);
            r.current = l;
            let a = (0, m.bG)(
                    [eJ.Ay, ls.A],
                    () => (null == l ? null : (eJ.Ay.getIntegrationStatus(l) ?? ls.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, e6.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                h = a?.bot_permissions_changed === !0,
                p = (0, eX.Qg)({
                    installScope: e?.install_scope ?? null,
                    previewReady: d,
                    integrationInstalled: a?.integration_installed ?? null,
                    botPermissionsChanged: h,
                });
            o.useEffect(() => {
                p &&
                    !c &&
                    null != s &&
                    (async function (e) {
                        try {
                            await (0, e6.TA)(e);
                        } catch {}
                    })(s);
            }, [h, c, p, s]);
            let g = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tc.CG)(l)?.catch(() => (0, tc.U1)(l, e.signal)) ?? (0, tc.U1)(l, e.signal));
                } catch {
                } finally {
                    e.signal.aborted || i.current !== e || r.current !== l || n(l);
                }
            }, [l]);
            return (
                o.useEffect(
                    () => (
                        g(),
                        () => {
                            (i.current?.abort(), (i.current = null));
                        }
                    ),
                    [g],
                ),
                {
                    integrationStatus: a,
                    isPreviewApplicationLoading: u,
                    checkingIntegration: c,
                    previewReady: d,
                    hasFrame: f,
                }
            );
        })(r),
        es = (0, m.bG)([ta.A], () => (null == V ? null : ta.A.getPublishStatus(V)), [V]),
        eu = (0, m.bG)([lo.A], () => (null == V ? null : lo.A.getPublishStatus(V)), [V]),
        ey = (0, lc.YF)(es, eu, r, X),
        { showControls: ew, onPreviewShown: eA } = (0, tH.Sr)(r, X, ey),
        eN = es?.previewAppChannels ?? X?.preview_app_channels ?? eu?.previewAppChannels,
        eB = ey?.views?.views,
        ez = ey?.publishState ?? null,
        eW = (0, f.zy)().state?.conjureEntryPoint,
        tr = (0, m.bG)(
            [eb.Ay],
            () => {
                if (null == V) return !1;
                let e = eb.Ay.getConnState(V);
                return "failed" === e || "closed" === e;
            },
            [V],
        ),
        ti = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, m.cf)(
                [ta.A],
                () => {
                    let t = null == e ? null : ta.A.getPublishStatus(e);
                    return {
                        externalApp: t?.externalApp ?? null,
                        externalAppDisabled: t?.externalAppDisabled === !0,
                        externalAppTitle: t?.externalAppTitle ?? null,
                        externalAppBody: t?.externalAppBody ?? null,
                    };
                },
                [e],
            );
            return o.useMemo(
                () =>
                    null == t
                        ? null
                        : {
                              title: l ?? eg.intl.string(ep.default.sU2td9),
                              body: r ?? eg.intl.format(ep.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(V),
        ts = (0, ej.A)(V),
        tu = (0, m.bG)([eU.A], () => (null == V ? null : eU.A.getOrder(V)), [V]),
        to = (0, m.bG)([eU.A], () => null != V && eU.A.hasSynced(V), [V]),
        td = o.useCallback(
            (e) => {
                null != V && ((0, eH.No)(V, e), (0, eb.ensureConnection)(V));
            },
            [V],
        ),
        tf = E && !to;
    o.useEffect(() => {
        tf && null != V && (0, eb.ensureConnection)(V);
    }, [tf, V]);
    let {
            availability: tm,
            activeMode: th,
            setMode: tg,
            frameSurface: tx,
            frameSurfaceOptions: tv,
            setFrameSurface: tb,
            appChannel: tj,
            setAppChannel: ty,
            view: tw,
            setView: tk,
            frameLaunchParams: tA,
            widgetApplicationId: tI,
        } = (function (e) {
            let {
                    applicationId: t,
                    previewApplicationId: n,
                    declaredActivity: l,
                    previewSupportedSurfaces: r,
                    installScope: i,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                    mainCardOnly: u = !1,
                    supportsOverlay: c = !1,
                    previewAppChannels: d = tn,
                    previewViews: f = tl,
                    previewSurfaceOrder: h,
                    previewSurfaceOrderReady: p,
                    initialSelection: g,
                    onSelectionChange: x,
                } = e,
                v = p ?? null != h,
                [b, j] = o.useState(g?.mode ?? null),
                [y, w] = o.useState(g?.frameSurface ?? null),
                [k, A] = o.useState(g?.appChannel ?? null),
                [I, S] = o.useState(g?.view ?? null),
                [C, N] = o.useState(t),
                [E, _] = o.useState(() => ({ appId: t, order: h, settled: v }));
            C !== t
                ? (N(t),
                  _({ appId: t, order: h, settled: v }),
                  null != C &&
                      (j(g?.mode ?? null), w(g?.frameSurface ?? null), A(g?.appChannel ?? null), S(g?.view ?? null)))
                : !E.settled && (v || h !== E.order) && _({ appId: t, order: h, settled: v });
            let M = o.useRef(x);
            (o.useLayoutEffect(() => {
                M.current = x;
            }),
                o.useEffect(() => {
                    M.current?.({ mode: b, frameSurface: y, appChannel: k, view: I });
                }, [b, y, k, I]));
            let P = null != n && n === t ? n : null,
                R = (0, m.bG)([e9.default], () => e9.default.getId()),
                { applicationWidgetConfig: T } = (0, e3.A)(R, P ?? void 0),
                L = T?.surfaces,
                D = (0, eX.yZ)(L),
                F = null != P && (u ? D.hasMainCard : D.hasAny),
                { data: O } = (0, e6.YY)(n ?? void 0),
                q = null != n && O?.bot?.id != null,
                { data: G, isLoading: U } = (0, e6.YY)(t ?? void 0),
                $ = l || (0, e8.X)(G),
                B = null != t && U && null == G,
                z = (0, eX.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: F, hasBotDm: q },
                    widgetResolvable: null != P,
                    botDmResolvable: q,
                }),
                W = f.length > 0,
                K = (0, eX.Xm)({
                    installScope: i,
                    ...z,
                    hasFrame: z.hasFrame || W,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                H = o.useMemo(() => (0, te.ku)(r, f), [r, f]),
                V = E.appId === t ? E.order : h,
                X = o.useMemo(() => (0, eY.FO)((0, eY.Fd)(K.modes, H, d, f), V), [K.modes, H, d, f, V]),
                Y = o.useMemo(() => ({ ...K, defaultMode: X[0]?.mode ?? K.defaultMode }), [K, X]),
                Z = o.useMemo(() => (0, eY.n4)(X), [X]),
                {
                    frameSurface: Q,
                    view: J,
                    appChannel: ee,
                } = (0, te.hv)({ frameSurface: y, appChannel: k, view: I }, H, d, f, Z),
                et = J?.id ?? ee,
                en = o.useMemo(() => (null == et ? void 0 : { customId: et }), [et]);
            return (
                o.useEffect(() => {
                    null != t && (0, tt.sY)(t, Q, et);
                }, [t, Q, et]),
                o.useEffect(() => {
                    if (null == t) return;
                    let e = W
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = H.map(te.BR),
                        l = !W && (0 === e.length || H.includes(e4.U.MAIN));
                    for (let r of (0, tt.Mm)(t)) {
                        let t = (0, tt._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e4.U.APP_CHANNEL ? l : !W) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e7.r)(r.id);
                    }
                }, [t, W, f, d, H]),
                {
                    availability: Y,
                    isResolving: B,
                    activeMode: B ? null : (0, eX.Qs)(b, Y),
                    setMode: j,
                    frameSurface: Q,
                    frameSurfaceOptions: H,
                    setFrameSurface: w,
                    appChannel: ee,
                    setAppChannel: A,
                    view: J,
                    setView: S,
                    frameLaunchParams: en,
                    widgetApplicationId: P,
                }
            );
        })({
            applicationId: r?.preview_application_id ?? null,
            previewApplicationId: r?.preview_application_id ?? null,
            declaredActivity: el,
            previewSupportedSurfaces: r?.preview_supported_surfaces,
            installScope: r?.install_scope ?? null,
            ownerAuthorizationRevoked: X?.owner_authorization_revoked === !0,
            testAppAuthorizationMissing: X?.test_app_authorization_missing === !0,
            supportsOverlay: r?.preview_supported_surfaces?.includes(e$.q7.OVERLAY) === !0,
            previewAppChannels: eN,
            previewViews: eB,
            previewSurfaceOrder: tu,
            previewSurfaceOrderReady: to,
            initialSelection: R?.previewSelection,
            onSelectionChange: U,
        }),
        tS = eK(r);
    ((0, eV.x)(V, (e) => {
        tm.modes.includes(e) && tg(e);
    }),
        ek(V, () => {
            (F(!0), G(!0));
        }));
    let tC = tm.modes.includes("frame"),
        tN = tm.modes.includes("bot"),
        tE = (0, lp.nC)(E ? r : null),
        t_ = (0, m.bG)([eG.A], () => eG.A.isPaused(V), [V]),
        tM = (function (e) {
            let {
                    project: t,
                    modes: n,
                    activeMode: l,
                    frameSurface: r,
                    frameSurfaceOptions: i,
                    previewAppChannels: a,
                    previewViews: s,
                    previewSurfaceOrder: u,
                    onReorderPreviewTargets: c,
                    frameLaunchParams: d,
                    setMode: f,
                    setFrameSurface: h,
                    setAppChannel: p,
                    setView: g,
                } = e,
                x = o.useMemo(() => (0, eY.FO)((0, eY.Fd)(n, i, a, s), u), [n, i, a, s, u]),
                v = o.useCallback((e) => (0, eY.IU)(e, f, h, p, g), [p, h, f, g]),
                b = o.useMemo(() => (null == c ? void 0 : (e) => c((0, eY.aw)(u, e.map(eY.F_)))), [c, u]),
                j = (0, m.bG)([tD.A], () => tD.A.isBuilderPreviewMobile()),
                y = (0, m.bG)([tD.A], () => tD.A.isBuilderPreviewLandscape()),
                w = o.useCallback((e) => {
                    "desktop" === e ? (0, eq.GG)(!1) : ((0, eq.GG)(!0), (0, eq.Lw)("phone-landscape" === e));
                }, []),
                k = (0, tt.jS)(t),
                A = d?.customId,
                I = o.useMemo(() => (0, tt.Op)(k, r, A), [k, r, A]),
                S = o.useMemo(
                    () =>
                        x.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, tt.Op)(k, e.surface, t)];
                        }),
                    [x, k, A],
                ),
                C = (0, lu.A)(t?.preview_application_id ?? null, I),
                N = (0, lu.A)(t?.preview_application_id ?? null, tt.p$),
                E = "overlay" === l ? N : C,
                _ = (0, tX.x1)(E) && E.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, tt.Mm)(E.applicationId))
                            (0, tX.x1)(e) && !e.data.proxyTicketRefreshing && tp.A.refreshProxyTicket(e.id);
                }, [l, E, _]);
            return {
                previewTargetOptions: x,
                handleSelectPreviewTarget: v,
                handleReorderPreviewTargets: b,
                viewport: j ? (y ? "phone-landscape" : "phone-portrait") : "desktop",
                handleSelectViewport: w,
                previewSurface: I,
                backgroundPreviewSurfaces: S,
                previewFrame: C,
                refreshFrame: E,
                isRefreshing: _,
                handleRefresh: M,
            };
        })({
            project: r,
            modes: tm.modes,
            activeMode: th,
            frameSurface: tx,
            frameSurfaceOptions: tv,
            previewAppChannels: eN,
            previewViews: eB,
            previewSurfaceOrder: tu,
            onReorderPreviewTargets: null == ti ? td : void 0,
            frameLaunchParams: tA,
            setMode: tg,
            setFrameSurface: tb,
            setAppChannel: ty,
            setView: tk,
        }),
        { previewSurface: tP, backgroundPreviewSurfaces: tR, previewFrame: tT } = tM,
        tL = o.useMemo(() => (0, lh.C6)(tM.previewTargetOptions, tu), [tM.previewTargetOptions, tu]),
        tF = o.useMemo(() => tM.previewTargetOptions.filter((e) => "frame" === e.mode), [tM.previewTargetOptions]),
        tO = o.useMemo(
            () => tM.previewTargetOptions.filter((e) => "frame" === e.mode || "bot" === e.mode).length,
            [tM.previewTargetOptions],
        ),
        tq = E && tC && tN,
        tG = tq && "bot" === tL,
        tU = tq && "frame" === tL;
    o.useEffect(() => {
        E &&
            (tC && tN
                ? th !== tL && tm.modes.includes(tL) && tg(tL)
                : ("widget" === th || "overlay" === th) && tm.modes.includes(tL) && tg(tL));
    }, [E, tC, tN, th, tm.modes, tL, tg]);
    let t$ = r?.preview_application_id ?? null;
    o.useEffect(() => {
        null != t$ &&
            (E && null != V && null != tT ? (0, ex.EQ)(t$, { frameId: tT.id, projectId: V }) : (0, ex.lw)(t$));
    }, [E, t$, tT, V]);
    let tB = (0, I.A)(tT?.id),
        tz = (0, S.A)(tT),
        tW = tC && !t_,
        tK = eo(V),
        tV = Q.useState((e) => (null == V ? null : (e.byProject[V]?.keptStill ?? null))),
        tY = tz.isPoppedOut ? ep.default.pmkK8i : t_ ? ep.default["2GWmY/"] : null,
        tZ = null != tY;
    function tQ(e) {
        return null == tY ? e : eg.intl.formatToPlainString(tY, { label: e });
    }
    let tJ = o.useCallback(() => F(!1), []),
        t0 = o.useCallback(() => {
            "bot" !== tL ? M(!0) : tN && tg("bot");
        }, [tN, tL, tg]);
    o.useEffect(() => {
        if (E) return (0, lm.rz)(V, t0);
    }, [E, V, t0]);
    let t1 = (0, m.bG)([lf.A], () => lf.A.isPinned(V), [V]),
        t2 = (0, lh._I)(r, tC || tN),
        t5 = o.useCallback(() => {
            null != r && (0, lv.x9)(r.id, r.name);
        }, [r]),
        t4 = o.useCallback(() => {
            null != r && (0, lv.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t3,
            designFeedbackToggleRef: t6,
            agentDrivingPreview: t7,
            designFeedbackLabel: t8,
            handleToggleDesignFeedback: t9,
        } = (function (e, t) {
            let { active: n } = O(e);
            o.useEffect(() => {
                null != e && n && !t && D(e);
            }, [e, n, t]);
            let l = o.useRef(null),
                r = (0, eS.Zv)(e),
                i = eg.intl.string(r ? ep.default.Sme0T0 : n ? ep.default.vn5Rzu : ep.default["cl/Jyl"]),
                a = o.useCallback(() => {
                    if (null != e) {
                        if (n) return void D(e);
                        L(e);
                    }
                }, [e, n]);
            return {
                designFeedbackActive: n,
                designFeedbackToggleRef: l,
                agentDrivingPreview: r,
                designFeedbackLabel: i,
                handleToggleDesignFeedback: a,
            };
        })(V, tW && (!tz.isPoppedOut || tK)),
        [ne] = o.useState(() => N.isPlatformEmbedded && (0, la.qM)());
    o.useEffect(() => {
        null != V && tK && !tW && ei(V);
    }, [V, tK, tW]);
    let nt = o.useRef(null);
    o.useEffect(() => {
        let e = nt.current === V && !tK;
        if (((nt.current = tK ? V : null), !e || null == V || null == tV || E)) return;
        let t = !0;
        return (
            !(async function () {
                try {
                    await tV;
                } finally {
                    t && ee(V)?.keptStill === tV && W();
                }
            })(),
            () => {
                t = !1;
            }
        );
    }, [V, tK, tV, E, W]);
    let nn = o.useCallback(() => {
            null != V &&
                (!(function (e) {
                    let t = ee(e);
                    if (null != t) {
                        t.active || et(e, (e) => ({ ...e, active: !0, keptStill: null }));
                        return;
                    }
                    let { byProject: n } = Q.getState();
                    Q.setState({ byProject: { ...n, [e]: J } });
                })(V),
                ea(V, "marker"));
        }, [V]),
        nl = o.useCallback(
            (e) => {
                null != V && (W(), (0, ev.MP)(V, e));
            },
            [V, W],
        ),
        nr = o.useCallback(() => {
            null != V && er(V);
        }, [V]),
        na =
            tZ && !tK
                ? tQ(eg.intl.string(ep.default["XWU+XF"]))
                : eg.intl.string(tK ? ep.default.tuQ5f3 : t7 ? ep.default.agwlrD : ep.default["XWU+XF"]),
        ns = tZ ? tQ(eg.intl.string(ep.default["cl/Jyl"])) : t8,
        nu = o.useCallback(() => {
            G((e) => !e && (F(!0), !0));
        }, []),
        no = o.useCallback(() => G(!1), []),
        nc = o.useCallback(() => {
            null != V && (0, eq._j)(V);
        }, [V]),
        nd = o.useCallback(() => {
            null != V && (t_ ? (0, eq._j)(V) : (0, eq.di)(V, tT?.id));
        }, [V, t_, tT?.id]),
        nf = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tT?.id), (0, eb.Bn)(e), (0, e7.r)(t), (0, eq.rO)(e)), a());
        }, [r, tT?.id, a]),
        nm =
            ((t = (0, eh.z)(r)),
            (n = o.useCallback(
                (e) => {
                    if (null == r) return;
                    let t = r.id,
                        n = (0, em.vt)(e);
                    null != n
                        ? (0, h.P0)({ text: n, variant: "critical" })
                        : (0, ed.A)({
                              title: eg.intl.formatToPlainString(ep.default["Gm+u1+"], { name: r.name }),
                              subtitle: eg.intl.string(ep.default.M7H3sJ),
                              confirmText: eg.intl.string(ep.default.gFHykw),
                              variant: "critical",
                              onConfirm: async () => {
                                  z();
                                  try {
                                      await (0, ef.hs)(t, e, e.name);
                                  } catch (e) {
                                      (0, h.P0)({ text: (0, ef.TX)(e), variant: "critical" });
                                  }
                              },
                          });
                },
                [r, z],
            )),
            { onExport: t, onImport: (l = (0, em.yN)(n)).open, importInput: l.input }),
        nh = o.useCallback(async () => {
            if (
                !(
                    null == V ||
                    (await (async function (e, t) {
                        return (0, e0.Qq)(eJ.Ay.getIntegrationStatus(e))
                            ? (await (0, e2.b)(e), eJ.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, e1.vL)(e, t)) !== "failed";
                    })(V, s))
                )
            ) {
                let e, t;
                (0, h.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? eJ.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? eZ.A.getGuild(e)
                                    : null) && eQ.A.can(e5.xBc.MANAGE_GUILD, t)
                            ? eg.intl.string(ep.default.omAJZf)
                            : eg.intl.string(ep.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        np = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, e$._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, e0.Qq)(t),
                s = (0, m.bG)([eb.Ay], () => null != l && eb.Ay.isPreviewBotReady(l), [l]),
                [u, c] = o.useState(null);
            s && null != l && u !== l && c(l);
            let d = a && u !== l;
            return (
                o.useEffect(() => {
                    if (!d || null == l) return;
                    let e = setTimeout(() => c(l), 5e3);
                    return () => clearTimeout(e);
                }, [d, l]),
                d
            );
        })(r, X, th)
            ? (0, eX.aN)(th, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: nh, loading: Y }
                : Z && null == X && !(null != ez ? "nothing_built" === ez : "create" === eW || "remix" === eW)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        ng = (0, m.bG)([eJ.Ay], () => null != V && eJ.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || ng) && a();
    }, [r, i, ng, a]);
    let nx = (0, ld.A)(V, s, Z || Y),
        { publishOptions: nv, pendingChanges: nb } = nx,
        nj = o.useCallback(() => {
            null != r && (0, lb.A)(r, s);
        }, [r, s]),
        ny = "frame" === th || (tG && _),
        nw = ny && !t_ && (0, tX.x1)(tT) && (tz.isPoppedOut || tz.canPopout),
        nk = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eM.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: K?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, K?.status, H],
        );
    (0, e_.z)(V, nk);
    let nA =
            null == r || ts
                ? void 0
                : () =>
                      (0, lj.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: z,
                          onOpenDatabaseHistory: () => nk("database"),
                      }),
        nI = tm.modes.includes("widget") && "available" === tm.profileState ? tI : null,
        nS = null != ti,
        nC = eg.intl.string(ep.default.FzfmQ8),
        nN = eg.intl.string(ep.default.xjJAQm),
        nE = eg.intl.string(ep.default.FZIHQN),
        n_ = eg.intl.string(ep.default["/TlGcK"]),
        nM = (0, eY.M1)(th, tx, tj, tw),
        nP = (0, eY.M1)("frame", tx, tj, tw),
        nR = null != nP ? (0, eY.F_)(nP) : null,
        nT = o.useCallback(
            (e) => {
                tG ? (0, eY.IU)(e, () => {}, tb, ty, tk) : tM.handleSelectPreviewTarget(e);
            },
            [tG, tM, ty, tb, tk],
        ),
        nL = null != r && tO >= 2 ? () => (0, lx.A)(r) : void 0,
        nD =
            E && null != r && ny
                ? (0, u.jsx)(lg.A, {
                      projectName: r.name,
                      targets: tF,
                      activeKey: nR,
                      onSelect: nT,
                      onReorderViews: nL,
                  })
                : null,
        nF =
            tE.mentionCount > 0
                ? { type: "important", position: "bottom", text: String(tE.mentionCount) }
                : tE.hasUnread
                  ? { type: "unread", position: "bottom" }
                  : void 0,
        nO = eg.intl.string(_ ? ep.default.x4yeZg : ep.default.A7wAq0),
        nq = eg.intl.string(_ ? ep.default.dfMGct : ep.default["ph2/mo"]),
        nG = o.useCallback(() => M(!1), []),
        nU =
            null != r && (0, lh.i7)(r)
                ? () => (0, eC.D5)({ type: "profile_widget", applicationId: r.application_id })
                : void 0,
        n$ = null != r && (0, lh.Xn)(r) && (0, eC.de)() ? () => (0, eC.D5)({ type: "overlay" }) : void 0,
        nB = (0, u.jsx)(x5, {
            title: r?.name ?? eg.intl.string(ep.default.G1WwgK),
            project: r,
            viewSwitcher: tG ? null : nD,
            onOpenProjectSettings: E ? void 0 : nA,
            draft: !E && nb && !nS,
            actions:
                null == r
                    ? null
                    : E
                      ? (0, u.jsxs)("div", {
                            className: xZ.FO,
                            children: [
                                "frame" === th && (0, tX.x1)(tM.refreshFrame)
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: nE,
                                          "aria-label": nE,
                                          disabled: tM.isRefreshing,
                                          onClick: tM.handleRefresh,
                                      })
                                    : null,
                                tU
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: g.ChatIcon,
                                          tooltip: nO,
                                          "aria-label": nO,
                                          selected: _,
                                          badge: _ ? void 0 : nF,
                                          onClick: () => M((e) => !e),
                                      })
                                    : null,
                                tG
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: x.AppsIcon,
                                          tooltip: nq,
                                          "aria-label": nq,
                                          selected: _,
                                          onClick: () => M((e) => !e),
                                      })
                                    : null,
                                ny && tB
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: v.DoorExitIcon,
                                          tooltip: n_,
                                          "aria-label": n_,
                                          onClick: nf,
                                      })
                                    : null,
                                (0, u.jsx)(x_, {
                                    projectId: r.id,
                                    pinned: t1,
                                    onPin: t5,
                                    onUnpin: t4,
                                    onReorderViews: nL,
                                    onEdit: ts ? void 0 : () => (0, eO.A)(r.id, "app_channel"),
                                    onOpenSettings: nA,
                                    onOpenProfileWidget: nU,
                                    onOpenOverlaySettings: n$,
                                    onTogglePopout: nw ? (tz.isPoppedOut ? tz.popIn : tz.popOut) : void 0,
                                    poppedOut: tz.isPoppedOut,
                                    onCloseApp: ny && (0, tX.x1)(tT) ? nf : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: xZ.FO,
                            children: [
                                null != nA
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: b.SettingsIcon,
                                          tooltip: nC,
                                          "aria-label": nC,
                                          onClick: nA,
                                      })
                                    : null,
                                (0, u.jsx)(g2, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eJ.PV)(r),
                                    onExport: nm.onExport,
                                    onHistory: () => nk(),
                                    onToggleDebug: $ ? nu : void 0,
                                    debugOpen: q,
                                    onRemix: (0, eJ.H_)(r) ? nj : void 0,
                                    canPinToRail: t2,
                                    pinnedToRail: t1,
                                    onPinToRail: t5,
                                    onUnpinFromRail: t4,
                                }),
                                (0, u.jsx)("div", {
                                    className: xZ.Cl,
                                    children: ew
                                        ? (0, u.jsxs)(
                                              o.Fragment,
                                              {
                                                  children: [
                                                      (0, u.jsx)(lw, { projectId: r.id }),
                                                      nS ? null : (0, u.jsx)(x0, { project: r, button: nx }),
                                                  ],
                                              },
                                              r.id,
                                          )
                                        : null,
                                }),
                                T || ts
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: xZ.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(C.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nN,
                                                  "aria-label": nN,
                                                  onClick: z,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        nz = o.useId(),
        nW = tC
            ? ne
                ? (0, u.jsx)(C.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: na,
                      "aria-label": na,
                      role: "switch",
                      "aria-checked": tK,
                      selected: tK,
                      disabled: (tZ || t7) && !tK,
                      onClick: tK ? nr : nn,
                  })
                : (0, u.jsx)(C.A.Icon, {
                      ref: t6,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: ns,
                      "aria-label": ns,
                      role: "switch",
                      "aria-checked": t3,
                      selected: t3,
                      disabled: tZ || t7,
                      onClick: t9,
                  })
            : null,
        nH = ew && !E && null != r && ((null == es && !!tr) || (null != ez && "nothing_built" !== ez)),
        [nV, nX] = o.useState(() => ({ projectId: V, shown: nH }));
    nV.projectId !== V && nX({ projectId: V, shown: nH });
    let nY = nV.projectId === V ? nV.shown : nH,
        nZ = nH
            ? (0, u.jsx)(xN, {
                  solid: B,
                  editToggle: nW,
                  project: r,
                  toolbar: tM,
                  activeMode: th,
                  activeTarget: nM,
                  onAdd: nl,
                  widgetRefreshApplicationId: nI,
                  previewPaused: t_,
                  onTogglePreviewPaused: nd,
                  onTogglePopout: nw ? (tz.isPoppedOut ? tz.popIn : tz.popOut) : void 0,
                  poppedOut: tz.isPoppedOut,
                  agentDrivingPreview: t7,
                  previewControlsBlocked: tZ,
                  blockedPreviewControlLabel: tQ,
                  previewPanelId: nz,
                  animateEntrance: !nY,
              })
            : null,
        nQ = (0, u.jsxs)("div", {
            className: d()(xZ.nj, ly.TU),
            children: [
                nm.importInput,
                (0, u.jsx)("main", {
                    className: xZ.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: xZ.j5,
                                  children: [
                                      nB,
                                      (0, u.jsxs)("div", {
                                          className: xZ.sD,
                                          children: [
                                              (0, u.jsx)(w.D, {
                                                  variant: "heading-lg/semibold",
                                                  children: eg.intl.string(ep.default.G1WwgK),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-muted",
                                                  children: eg.intl.string(ep.default.fINulo),
                                              }),
                                              (0, u.jsx)(A.$, {
                                                  variant: "secondary",
                                                  size: "sm",
                                                  text: eg.intl.string(ep.default["WFJ/vb"]),
                                                  onClick: () => (0, tc.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : ts
                              ? (0, u.jsxs)("div", {
                                    className: xZ.j5,
                                    children: [
                                        nB,
                                        (0, u.jsx)("div", {
                                            className: xZ.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eg.intl.string(ep.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != ti
                                ? (0, u.jsx)(e1.bI.Provider, {
                                      value: nv,
                                      children: (0, u.jsxs)("div", {
                                          className: xZ.j5,
                                          children: [
                                              nB,
                                              (0, u.jsxs)("div", {
                                                  className: xZ.$b,
                                                  children: [
                                                      (0, u.jsx)(w.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: ti.title,
                                                      }),
                                                      (0, u.jsx)(k.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: ti.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, u.jsxs)(e1.bI.Provider, {
                                      value: nv,
                                      children: [
                                          (0, u.jsx)(
                                              gq,
                                              {
                                                  projectId: r.id,
                                                  guildId: s,
                                                  designFeedbackToggleRef: t6,
                                                  applicationId: r.preview_application_id,
                                                  previewApplicationId: r.preview_application_id,
                                                  surface: tP,
                                                  frameLaunchParams: tA,
                                                  backgroundPreviewSurfaces: tR,
                                                  header: nB,
                                                  controlBar: nZ,
                                                  solidToolbar: B,
                                                  fullBleedApp: E,
                                                  connectBuilder: !E,
                                                  pinnedSidebar:
                                                      tU && null != r.preview_application_id
                                                          ? (0, u.jsx)(xM.A, {
                                                                title: eg.intl.string(ep.default.aNGe6r),
                                                                icon: g.ChatIcon,
                                                                onClose: nG,
                                                                children: (0, u.jsx)(ni, {
                                                                    projectId: r.id,
                                                                    previewApplicationId: r.preview_application_id,
                                                                }),
                                                            })
                                                          : tG
                                                            ? (0, u.jsx)(xM.A, {
                                                                  title: eg.intl.string(ep.default.p2KoQE),
                                                                  icon: x.AppsIcon,
                                                                  viewSwitcher: nD,
                                                                  toolbarActions: (0, tX.x1)(tM.refreshFrame)
                                                                      ? (0, u.jsx)(C.A.Icon, {
                                                                            icon: p.RefreshIcon,
                                                                            tooltip: nE,
                                                                            "aria-label": nE,
                                                                            disabled: tM.isRefreshing,
                                                                            onClick: tM.handleRefresh,
                                                                        })
                                                                      : null,
                                                                  onClose: nG,
                                                                  children: (0, u.jsx)(nK, {
                                                                      applicationId: r.preview_application_id,
                                                                      previewApplicationId: r.preview_application_id,
                                                                      surface: tP,
                                                                      frameLaunchParams: tA,
                                                                      backgroundPreviewSurfaces: tR,
                                                                      previewReady: en,
                                                                      previewGate: np,
                                                                      availability: tm,
                                                                      activeMode: "frame",
                                                                      widgetApplicationId: tI,
                                                                      overlayWidgetSize: tS,
                                                                      projectId: r.id,
                                                                      paused: t_,
                                                                      onResume: nc,
                                                                      plainLoading: !0,
                                                                  }),
                                                              })
                                                            : null,
                                                  pinnedSidebarOpen: tq && _,
                                                  pinnedSidebarShowsFrame: tG,
                                                  previewPanelId: null == nZ ? void 0 : nz,
                                                  previewPanelLabelledBy:
                                                      null == nZ || null == nM ? void 0 : ll(nz, nM),
                                                  chatOpen: !E && T,
                                                  onOpenChat: W,
                                                  onCloseChat: tJ,
                                                  debugOpen: $ && q,
                                                  onCloseDebug: no,
                                                  onRestoreVersion: H,
                                                  onImportProject: (0, eJ.PV)(r) ? nm.onImport : void 0,
                                                  restoreState: K,
                                                  previewReady: en,
                                                  previewGate: np,
                                                  availability: tm,
                                                  activeMode: th,
                                                  widgetApplicationId: tI,
                                                  overlayWidgetSize: tS,
                                                  previewPaused: t_,
                                                  onResumePreview: nc,
                                              },
                                              r.id,
                                          ),
                                          tU && !_ && null != tE.dmChannelId
                                              ? (0, u.jsx)(ec.A, {
                                                    channelId: tE.dmChannelId,
                                                    applicationId: r.preview_application_id,
                                                    surface: tP,
                                                    onOpenChat: () => M(!0),
                                                })
                                              : null,
                                      ],
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tH.gH.Provider, { value: eA, children: nQ });
}
