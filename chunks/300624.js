let l, r, i;
n.d(t, { A: () => x5 });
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
function K(e, t, n) {
    let l = n.x - t.x,
        r = n.y - t.y,
        i = l * l + r * r,
        a = 0 === i ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * l + (e.y - t.y) * r) / i));
    return Math.hypot(e.x - (t.x + a * l), e.y - (t.y + a * r));
}
function W(e, t) {
    return { x: e.x * t.width, y: e.y * t.height };
}
function H(e, t) {
    switch (e.kind) {
        case "marker":
        case "erase": {
            let n = e.points.map((e) => W(e, t)),
                l = (e.width * t.width) / 2,
                r = n.map((e) => e.x),
                i = n.map((e) => e.y),
                a = Math.min(...r) - l,
                s = Math.min(...i) - l;
            return { x: a, y: s, width: Math.max(...r) + l - a, height: Math.max(...i) + l - s };
        }
        case "circle":
        case "square": {
            let n = W(e.from, t),
                l = W(e.to, t),
                r = (e.width * t.width) / 2;
            return {
                x: Math.min(n.x, l.x) - r,
                y: Math.min(n.y, l.y) - r,
                width: Math.abs(l.x - n.x) + 2 * r,
                height: Math.abs(l.y - n.y) + 2 * r,
            };
        }
        case "text": {
            let n = W(e.at, t),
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
    ed = n(949757),
    ef = n(536947),
    em = n(263150),
    eh = n(536608),
    ep = n(596556),
    eg = n(2177);
let ex = new Set(),
    ev = null;
function eb(e, t) {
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
                ex.add(t),
                () => {
                    ex.delete(t);
                }
            );
        }, [e]));
}
var ej = n(253932);
function ey() {
    return ej.Q_.useSetting() || !1;
}
var ew = n(573083),
    ek = n(215380),
    eA = n(146587),
    eI = n(899434);
let eS = (0, n(945810).mj)({
    name: "2026-10-conjure-mcp-ui",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !1 }, 2: { enabled: !0 } },
});
function eC(e) {
    return eS.useConfig({ location: e }).enabled;
}
var eN = n(686507),
    eE = n(380682),
    e_ = n(128761),
    eM = n(503922),
    eP = n(967008),
    eR = n(227007),
    eT = n(398773),
    eL = n(735769),
    eD = n(381991),
    eF = n(513845),
    eO = n(802905),
    eq = n(111256),
    eG = n(951178);
let eU = { width: 320, height: 240 };
function e$(e) {
    let t = e?.default_size;
    return null != t && Number.isFinite(t.width) && Number.isFinite(t.height) && t.width > 0 && t.height > 0 ? t : eU;
}
function eB(e, t) {
    let { width: n, height: l } = e;
    return null == n || null == l || n <= 0 || l <= 0 ? 1 : Math.min(1, n / t.width, l / t.height);
}
function ez(e) {
    return e$(e?.preview_overlay_widget ?? null);
}
var eK = n(463660),
    eW = n(855859),
    eH = n(238490),
    eV = n(355028),
    eX = n(71393),
    eY = n(576705),
    eZ = n(260498),
    eQ = n(814662),
    eJ = n(738604),
    e0 = n(378749),
    e1 = n(652215),
    e2 = n(991690),
    e4 = n(294323),
    e5 = n(627363),
    e3 = n(457827),
    e6 = n(25451),
    e7 = n(46653),
    e8 = n(373677),
    e9 = n(754027);
let te = [],
    tt = [];
var tn = n(289873),
    tl = n(782134),
    tr = n(722701),
    ti = n(894443),
    ta = n(73153),
    ts = n(878014),
    tu = n(233470),
    to = n(624048),
    tc = n(357858),
    td = n(429582),
    tf = n(343030),
    tm = n(625180),
    th = n(91242),
    tp = n(759829),
    tg = n(11411),
    tx = n(206600),
    tv = n(771293),
    tb = n(646514),
    tj = n(306788),
    ty = n(140735),
    tw = n(775602),
    tk = n(218394);
function tA(e) {
    let { historyLoaded: t, historyUnavailable: n, connState: l } = e;
    return n ? "unavailable" : t ? "greeting" : "failed" === l || "closed" === l ? "unavailable" : "loading";
}
var tI = n(179509),
    tS = n(886540);
function tC(e) {
    if (e.at(-1)?.role !== "assistant") return null;
    for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if ("assistant" === n.role) {
            if (!(0, tS.BL)(n) || "plan_implemented" === n.kind) return null;
            if (null != n.proposal) return n.render_id;
        }
    }
    return null;
}
var tN = n(178630),
    tE = n(798556);
let t_ = [
        [ek.default["3eDPxr"], ek.default["9roTln"]],
        [ek.default.swzUJ3, ek.default.h9rT1n],
        [ek.default["UNrBO+"], ek.default["S/2dV7"]],
        [ek.default["5BJABd"], ek.default.jJEtPS],
        [ek.default.UIr83d, ek.default["3MFXfs"]],
    ],
    tM =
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
function tP(e) {
    let { className: t, framed: n = !1, loading: l = !1, projectId: r = null } = e,
        i = (0, tk.j)(),
        a = (0, m.bG)([tw.Ay], () => tw.Ay.useReducedMotion),
        s = (0, m.bG)(
            [tI.A, ep.Ay],
            () => {
                if (null == r || l) return "tips";
                let e = tI.A.getMessages(r);
                return e.length > 0
                    ? null != tC(e)
                        ? "plan"
                        : "tips"
                    : "loading" ===
                        tA({
                            historyLoaded: tI.A.hasLoadedHistory(r),
                            historyUnavailable: tI.A.isHistoryUnavailable(r),
                            connState: ep.Ay.getConnState(r),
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
            let [t] = o.useState(tM.take),
                [n, l] = o.useState(() => ({
                    index: t?.index ?? Math.floor(Math.random() * t_.length),
                    previous: null,
                })),
                r = o.useRef(t?.nextRotateAt ?? null),
                { index: i } = n;
            return (
                o.useLayoutEffect(() => tM.hold(), []),
                o.useEffect(() => {
                    if (e) {
                        ((r.current = null), tM.save({ index: i, nextRotateAt: null }));
                        return;
                    }
                    let t = r.current ?? Date.now() + 8e3;
                    ((r.current = t), tM.save({ index: i, nextRotateAt: t }));
                    let n = setTimeout(
                        () => {
                            ((r.current = null), l((e) => ({ index: (e.index + 1) % t_.length, previous: e.index })));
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
        className: d()(t, tE.zr, { [tN.Gt]: n }),
        "data-conjure-preview-full-bleed": n ? "" : void 0,
        "data-conjure-preview-placeholder": n ? "" : void 0,
        "data-conjure-preview-plan": c ? "" : void 0,
        children: [
            c
                ? (0, u.jsxs)("div", {
                      "data-conjure-entrance": !0,
                      className: d()(tE.Qs, { [tE.Gc]: g }),
                      onAnimationEnd: () => p(null),
                      children: [
                          (0, u.jsx)("div", {
                              className: tE.L0,
                              children: (0, u.jsx)(tj.TopicsIcon, {
                                  size: "md",
                                  color: tb.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-md/medium",
                              color: "text-default",
                              children: eA.intl.string(ek.default.YkMlvW),
                          }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: eA.intl.string(ek.default["6JvkWE"]),
                          }),
                      ],
                  })
                : null,
            "tips" === s || g
                ? (0, u.jsxs)("section", {
                      "data-conjure-entrance": !0,
                      className: d()(tE.Qs, tE.Xq, { [tE.Hu]: !I && !c, [tE.dv]: g }),
                      inert: c,
                      "aria-hidden": c,
                      "aria-label": eA.intl.string(ek.default.apJvcn),
                      "aria-live": y ? "polite" : "off",
                      tabIndex: c ? -1 : 0,
                      onMouseOver: () => v(!0),
                      onMouseLeave: () => v(!1),
                      onFocus: C,
                      onBlur: () => j(!1),
                      children: [
                          (0, u.jsx)(k.E, {
                              className: tE.UP,
                              variant: "body-xs/medium",
                              color: "text-muted",
                              children: eA.intl.string(ek.default["J/dKqN"]),
                          }),
                          (0, u.jsx)("div", {
                              className: tE.t$,
                              children: t_.map((e, t) => {
                                  let [n, l] = e,
                                      r = (function (e, t) {
                                          let { index: n, previous: l } = t;
                                          return e === n ? "active" : e === l ? "leaving" : "waiting";
                                      })(t, w);
                                  return (0, u.jsxs)(
                                      "div",
                                      {
                                          className: tE.uN,
                                          "data-state": r,
                                          "aria-hidden": "active" !== r,
                                          children: [
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-subtle",
                                                  children: eA.intl.string(n),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: eA.intl.string(l),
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
            l ? (0, u.jsx)(ty.A, { tag: "div", role: "status", children: eA.intl.string(eA.t.ZTNur7) }) : null,
        ],
    });
}
function tR(e) {
    let { plain: t } = e;
    return t
        ? (0, u.jsx)("div", { className: tN.u1, role: "status", children: (0, u.jsx)(tn.y, {}) })
        : (0, u.jsx)(ty.A, {
              tag: "div",
              role: "status",
              "data-conjure-preview-loading": "",
              "data-conjure-preview-full-bleed": "",
              children: eA.intl.string(eA.t.ZTNur7),
          });
}
var tT = n(111534);
function tL(e) {
    return { width: e ? 844 : 390, height: e ? 390 : 844 };
}
var tD = n(685364),
    tF = n(944100);
function tO(e, t) {
    let n = Number.parseFloat(e);
    return Number.isFinite(n) ? n : t;
}
let tq = { opacity: "", visibility: "", clipPath: "" };
var tG = n(924464);
function tU(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function t$(e) {
    let { children: t, frameId: n, framed: l, hidden: r = !1, instant: i = !1, scalable: a = !0 } = e,
        { mobile: s, landscape: c } = (0, m.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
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
            r = tq;
        function i(e, t) {
            (t.opacity !== r.opacity && (e.style.opacity = t.opacity),
                t.visibility !== r.visibility && (e.style.visibility = t.visibility),
                t.clipPath !== r.clipPath && (e.style.clipPath = t.clipPath),
                (r = t));
        }
        function a() {
            (null != l && i(l, tq), (l = null));
        }
        function s() {
            null == t &&
                (function r() {
                    t = null;
                    let s = tF.A.getFrameEntry(n)?.container ?? null,
                        u = tF.A.getWinningTarget(n),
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
                                        null != l && ((n *= tO(getComputedStyle(l).opacity, 1)), l !== e);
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
                                                        ((Math.max(0, tO(n.borderTopLeftRadius, 0) - e.clientLeft) *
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
        let u = tF.A.subscribe(s);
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
                l = tU(n.paddingLeft) + tU(n.paddingRight),
                r = tU(n.paddingTop) + tU(n.paddingBottom),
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
                    i || (x.current = (0, tD.Tr)(e)),
                    () => {
                        e.classList.contains(tN.I0) || (0, tD.jp)(e);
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
            let r = () => l({ width: e.offsetWidth, height: e.offsetHeight, chrome: (0, tD.eh)(e) });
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
            null != e && null != t && null != v && ((x.current = null), (0, tD.JR)(e, t, !1));
        }, [j, v]));
    let I = null != v && v.width > 0 && v.height > 0 ? v : null,
        S = null == I ? void 0 : { width: I.width - I.borderWidth, height: I.height - I.borderHeight },
        C = j.mobile
            ? (function (e, t) {
                  let n = tL(e);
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
        className: d()(tG.dw, { [tG.PQ]: j.mobile }),
        children: (0, u.jsx)("div", {
            ref: h,
            className: d()(tG.hq, { [tG.FP]: null != C, [tN.Gt]: l, [tN.kH]: !i, [tN.I0]: r, [tN.Zy]: k }),
            "data-conjure-preview-full-bleed": A ? "" : void 0,
            "data-conjure-preview-phone": l && j.mobile ? "" : void 0,
            style: E,
            children: (0, u.jsx)("div", {
                ref: g,
                className: d()(tG.R9, tN.hv, { [tG.Vg]: null != C && a }),
                children: t,
            }),
        }),
    });
}
var tB = n(347927);
function tz(e) {
    let { title: t, body: n, wide: l = !1, children: r } = e;
    return (0, u.jsxs)("div", {
        className: d()(tB.Bf, l && tB.Qx),
        children: [
            (0, u.jsxs)("div", {
                className: tB.Ux,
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
var tK = n(9039),
    tW = n(332383),
    tH = n(165610),
    tV = n(957272);
let tX = d()(tV.qs, tN.Gt);
function tY(e) {
    let [t, n] = o.useState(0);
    function l() {
        n((e) => e + 1);
    }
    let r = "guildId" in e.surface ? (e.surface.guildId ?? "") : "",
        i = `${t}:${r}`;
    return !0 === e.moved ? (0, u.jsx)(tZ, { ...e, onRetry: l }, i) : (0, u.jsx)(tQ, { ...e, onRetry: l }, i);
}
function tZ(e) {
    let { applicationId: t, surface: n, launch: l, framed: r = !0, plainLoading: i = !1, onRetry: a } = e,
        s = (0, tH.VA)(t, n),
        c = null != (0, tp.A)(s),
        { data: d, isLoading: f } = (0, e5.YY)(t),
        m = null != d && !(0, ts.D)(d),
        h = m || (null == d && f),
        [p, g] = o.useState(!1),
        [x, v] = o.useState(!1),
        b = o.useCallback(async () => {
            v(!0);
            let e = !1;
            try {
                (await (0, tu.$N)(t), (e = !0));
            } catch {}
            (v(!1), e && a());
        }, [t, a]),
        j = o.useRef({ surface: n, launch: l });
    return (o.useLayoutEffect(() => {
        j.current = { surface: n, launch: l };
    }),
    o.useEffect(() => {
        if (h || null != th.A.getFrame(s)) return;
        let e = !1;
        return (
            !(async function () {
                try {
                    await tm.A.launchFrame({ applicationId: t, ...j.current, showErrorModal: !1 });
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
        ? (0, u.jsx)(tQ, { ...e })
        : m
          ? (0, u.jsx)(t0, { state: tx.n.Error, framed: r, plainLoading: i, onRetry: b, retrying: x })
          : (0, u.jsx)(t0, { state: p ? tx.n.Error : tx.n.Loading, framed: r, plainLoading: i, onRetry: a });
}
function tQ(e) {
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
        { frame: m, state: h } = (0, tx.A)({ applicationId: t, surface: n, launch: l }),
        [p, g] = o.useState(!1),
        x = o.useCallback(async () => {
            g(!0);
            let e = !1;
            try {
                (await (0, tu.$N)(t), (e = !0));
            } catch {}
            (g(!1), e && f());
        }, [t, f]);
    if (((0, tv.A)(t, n), h === tx.n.Launched)) {
        let e = (0, u.jsx)(tg.A, { frameId: m.id, level: tf.A.WithinAppContent, className: tV.Z7, overlay: r });
        return (0, e9.Q5)(n) || (0, e9.UT)(m)
            ? (0, u.jsx)(tJ, { frame: m, framed: i, plainLoading: d, children: e })
            : e;
    }
    return a && h === tx.n.DoesNotSupportSurface
        ? (0, u.jsx)(t0, { state: tx.n.Error, framed: i, plainLoading: d, onRetry: x, retrying: p })
        : (0, u.jsx)(t0, { state: h, framed: i, plainLoading: d, isAutomod: s, projectId: c, onRetry: f });
}
function tJ(e) {
    let { frame: t, framed: n, plainLoading: l, children: r } = e,
        { loaded: i, waitingOnUser: a, nativeView: s } = (0, tW.X7)(t),
        o = i || a,
        c = (0, u.jsxs)(u.Fragment, { children: [i && !a ? (0, u.jsx)(tK.Sl, {}) : null, r] });
    return (0, e9.UT)(t)
        ? c
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  o ? null : (0, u.jsx)("div", { className: tV.bX, children: (0, u.jsx)(tR, { plain: l || !n }) }),
                  (0, u.jsx)(t$, {
                      frameId: t.id,
                      framed: n,
                      hidden: !o,
                      instant: s,
                      scalable: !s || (0, td.GS)(),
                      children: c,
                  }),
              ],
          });
}
function t0(e) {
    let {
            state: t,
            framed: n,
            plainLoading: l = !1,
            isAutomod: r = !1,
            projectId: i,
            onRetry: a,
            retrying: s = !1,
        } = e,
        o = n ? tX : tV.qs;
    switch (t) {
        case tx.n.RenderingElsewhere:
            return (0, u.jsx)("div", {
                className: o,
                children: (0, u.jsx)(tz, {
                    title: eA.intl.string(ek.default["9kpdo7"]),
                    body: eA.intl.string(ek.default.iIA8Nj),
                }),
            });
        case tx.n.NoApplication:
            return (0, u.jsx)(tP, { className: tV.qs, framed: n, projectId: l ? null : i });
        case tx.n.DoesNotSupportSurface:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    r ? (0, u.jsx)(tK.Sl, {}) : null,
                    (0, u.jsx)(tz, {
                        wide: r,
                        title: eA.intl.string(r ? ek.default.JZvIcM : ek.default["7k4GyN"]),
                        body: eA.intl.string(r ? ek.default.VXcQmF : ek.default.zdIy3R),
                    }),
                ],
            });
        case tx.n.Error:
            return (0, u.jsxs)("div", {
                className: o,
                children: [
                    (0, u.jsx)(w.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: eA.intl.string(ek.default.lTPbnG),
                    }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-feedback-critical",
                        className: tV.tj,
                        children: eA.intl.string(ek.default.e6GiAZ),
                    }),
                    (0, u.jsx)("div", {
                        className: tV.pb,
                        children: (0, u.jsx)(A.$, {
                            size: "sm",
                            variant: "secondary",
                            text: eA.intl.string(ek.default["WFJ/vb"]),
                            onClick: a,
                            loading: s,
                        }),
                    }),
                ],
            });
        case tx.n.AwaitingLaunch:
        case tx.n.Loading:
            return (0, u.jsx)(tR, { plain: l || !n });
    }
}
var t1 = n(308528),
    t2 = n(334738),
    t4 = n(173346),
    t5 = n(355622),
    t3 = n(734057),
    t6 = n(531685),
    t7 = n(365971);
let t8 = null,
    t9 = new Map();
var ne = n(703462);
function nt(e) {
    let { message: t } = e;
    return (0, u.jsxs)("div", {
        className: d()(ne.fB, tN.Gt),
        "data-conjure-preview-full-bleed": "",
        children: [
            (0, u.jsx)(x.AppsIcon, { size: "lg", color: "var(--icon-muted)" }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
        ],
    });
}
function nn(e) {
    let { channel: t } = e,
        n = o.useRef(null);
    return (
        (0, tD.Ay)(n),
        (0, u.jsx)("div", {
            ref: n,
            className: d()(ne.gK, tN.Gt, tN.kH),
            "data-conjure-preview-full-bleed": "",
            children: (0, u.jsxs)("div", {
                className: d()(ne.$w, tN.hv),
                children: [
                    (0, u.jsx)(tK.Sl, {}),
                    (0, u.jsx)(t4.A, { channel: t, guild: null, chatInputType: t5.oU.SIDEBAR }, t.id),
                ],
            }),
        })
    );
}
function nl(e) {
    let t,
        n,
        { projectId: l, previewApplicationId: r } = e,
        i = eC("ConjureDmPreview"),
        [a, s] = o.useState(null),
        c = a?.previewApplicationId === r ? a.channelId : null,
        f = (0, m.bG)(
            [t3.A, e7.default],
            () =>
                null != c
                    ? t3.A.getChannel(c)
                    : i
                      ? (function (e, t, n) {
                            if (null == e || e !== t8) return null;
                            let l = t9.get(`${t}:${n}`),
                                r = null != l ? t3.A.getChannel(l) : null;
                            return null != r && r.isDM() && r.getRecipientId() === n ? r : null;
                        })(e7.default.getId(), l, r)
                      : null,
            [c, i, l, r],
        );
    ((t = f?.id ?? null),
        o.useEffect(() => {
            null != t && t1.default.preload(e1.ME, t);
        }, [t]),
        (n = (0, m.bG)([t6.A], () => t6.A.isFocused())),
        o.useEffect(() => {
            if (null == t || !n) return;
            let e = (0, t7.Xg)();
            return (
                (0, t2.yl)(t, e),
                () => {
                    (0, t2.dm)(t, e);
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
                      let n = e7.default.getId(),
                          l = await (0, eF.CN)(e);
                      if (null == n || e7.default.getId() !== n) return l;
                      t8 !== n && (t9.clear(), (t8 = n));
                      let r = `${e}:${t}`;
                      (t9.delete(r), t9.set(r, l));
                      let i = t9.keys().next();
                      return (t9.size > 8 && !0 !== i.done && t9.delete(i.value), l);
                  })(l, r)
                : (0, eF.CN)(l)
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
        ? (0, u.jsx)(nt, { message: eA.intl.string(ek.default["VP/O8s"]) })
        : null == f
          ? (0, u.jsx)("div", {
                className: d()(ne.fB, tN.Gt),
                "data-conjure-preview-full-bleed": "",
                role: "status",
                children: (0, u.jsx)(tn.y, {}),
            })
          : (0, u.jsx)(nn, { channel: f });
}
var nr = n(765671),
    ni = n(596977),
    na = n(493490),
    ns = n(17742);
let nu = [];
function no(e) {
    let t = (0, m.bG)([na.A], () => (null != e ? na.A.getCaptures(e) : nu)),
        n = (0, m.bG)([na.A], () => (null != e ? na.A.getSelectedCapture(e) : null)),
        [l, r] = o.useState(null),
        i = null != n ? `${n.id}:${n.image_etag}` : null;
    return (
        o.useEffect(() => {
            if (null == e || null == n || null == i) return;
            let t = !1;
            return (
                (async () => {
                    try {
                        let l = await (0, ns._F)(e, n);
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
var nc = n(866665),
    nd = n(408278),
    nf = n(921853),
    nm = n(320448),
    nh = n(582063);
function np(e) {
    let { projectId: t, captures: n, selected: l } = e,
        r = [...n, null],
        i = null != l ? n.indexOf(l) : n.length;
    function a(e) {
        let n = r[(i + e + r.length) % r.length];
        (0, eF.vX)(t, n?.id ?? null);
    }
    let s = eA.intl.string(ek.default.Gl3XtE),
        o = eA.intl.string(ek.default["3FvcrY"]);
    return (0, u.jsxs)("div", {
        className: nh.aF,
        children: [
            (0, u.jsx)(nc.m, {
                text: s,
                position: "top",
                children: (0, u.jsx)(nd.K, {
                    icon: nf.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": s,
                    onClick: () => a(-1),
                }),
            }),
            (0, u.jsx)("div", {
                className: nh.Dn,
                "aria-live": "polite",
                children:
                    null != l
                        ? (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: eA.intl.formatToPlainString(ek.default["140n5k"], {
                                  name: l.name,
                                  index: i + 1,
                                  count: n.length,
                              }),
                          })
                        : (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-strong",
                              children: eA.intl.string(ek.default.wVJL0P),
                          }),
            }),
            (0, u.jsx)(nc.m, {
                text: o,
                position: "top",
                children: (0, u.jsx)(nd.K, {
                    icon: nm.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": o,
                    onClick: () => a(1),
                }),
            }),
        ],
    });
}
var ng = n(714917),
    nx = n(970211),
    nv = n(937964);
function nb(e) {
    let { projectId: t, gameCaptures: n = !1 } = e,
        {
            src: l,
            blurred: r,
            handleError: i,
        } = (function (e, t) {
            let n = (0, m.bG)([ng.A], () => (null != e ? ng.A.getBackground(e) : null)),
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
                                r = await (0, eK.Mg)(e, l);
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
        })(t, nv),
        a = no(n ? t : null);
    return null != a.selected
        ? null != a.src
            ? (0, u.jsx)("img", { className: nx.F1, src: a.src, alt: "", "aria-hidden": !0 })
            : null
        : null == l
          ? null
          : (0, u.jsx)("img", {
                className: d()(nx.LO, { [nx.Ty]: r }),
                src: l,
                alt: "",
                "aria-hidden": !0,
                onError: i,
            });
}
var nj = n(954040),
    ny = n(165862),
    nw = n(477782),
    nk = n(750943),
    nA = n(417270),
    nI = n(666476);
let nS = ["image/png", "image/jpeg", "image/gif", "image/webp"];
function nC() {
    (0, h.P0)({ text: eA.intl.string(ek.default.jj3abP), variant: "critical" });
}
function nN(e) {
    let { projectId: t } = e,
        n = o.useRef(null),
        l = o.useRef(null),
        r = eA.intl.string(ek.default["xd/1IW"]);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(nj.Y, {
                targetElementRef: n,
                align: "left",
                position: "bottom",
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, u.jsx)(nE, { projectId: t, onClose: n, onUpload: () => l.current?.click() });
                },
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, u.jsx)("div", {
                        ref: n,
                        className: nh.m2,
                        children: (0, u.jsx)(nc.m, {
                            position: "bottom",
                            text: r,
                            asContainer: !0,
                            children: (0, u.jsx)(nd.K, {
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
                accept: nS.join(","),
                hidden: !0,
                "aria-hidden": !0,
                tabIndex: -1,
                onChange: (e) => {
                    let n = e.currentTarget.files?.[0];
                    ((e.currentTarget.value = ""),
                        null != n &&
                            (nS.includes(n.type)
                                ? n.size > nI.aI
                                    ? (0, h.P0)({ text: eA.intl.string(ek.default.T8Spiu), variant: "critical" })
                                    : (0, eK.M$)(t, n).catch(nC)
                                : (0, h.P0)({ text: eA.intl.string(ek.default.AO7zpk), variant: "critical" })));
                },
            }),
        ],
    });
}
function nE(e) {
    let { projectId: t, onClose: n, onUpload: l } = e,
        r = (0, m.bG)([ng.A], () => ng.A.getBackground(t)),
        i = r?.blur !== !1,
        a = r?.imageEtag ?? null;
    return (0, u.jsxs)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-background",
        "aria-label": eA.intl.string(ek.default["xd/1IW"]),
        onClose: n,
        onSelect: void 0,
        children: [
            (0, u.jsxs)(nw.rX, {
                children: [
                    (0, u.jsx)(nw.Dr, {
                        id: "conjure-overlay-background-upload",
                        label: eA.intl.string(ek.default.uQpDky),
                        icon: nk.ImagePlusIcon,
                        action: () => {
                            (n(), l());
                        },
                    }),
                    (0, u.jsx)(nw.Dr, {
                        id: "conjure-overlay-background-reset",
                        label: eA.intl.string(ek.default.AiAz8J),
                        icon: nA.RetryIcon,
                        disabled: null == a,
                        action: () => {
                            (n(), (0, eK.Og)(t).catch(nC));
                        },
                    }),
                ],
            }),
            (0, u.jsx)(nw.rX, {
                children: (0, u.jsx)(nw.fP, {
                    id: "conjure-overlay-background-blur",
                    label: eA.intl.string(ek.default["hyN+kc"]),
                    checked: i,
                    action: () => {
                        (0, eK.Y1)(t, !i) || nC();
                    },
                }),
            }),
        ],
    });
}
function n_(e) {
    let { applicationId: t, projectId: n, size: l, frameOverlay: r } = e,
        { ref: i, width: a, height: s } = (0, nr.Ay)(),
        { captures: c, selected: f } = no(n),
        m = (function (e, t, n) {
            let { width: l, height: r } = e;
            if (null == l || null == r || l <= 0 || r <= 0) return { top: 24, end: 24, scale: 1 };
            if (null == t || t.width <= 0 || t.height <= 0)
                return { top: 24, end: 24, scale: eB({ width: l - 48, height: r - 48 }, n) };
            let i = t.width / t.height,
                a = Math.min(l, r * i),
                s = a / 1920,
                u = eB({ width: 1872, height: 1920 / i - 48 }, n);
            return { top: (r - a / i) / 2 + 24 * s, end: (l - a) / 2 + 24 * s, scale: u * s };
        })({ width: a, height: s }, f, l),
        h = o.useRef(null);
    return (
        (0, tD.Tf)(h),
        o.useEffect(() => (0, ni.L0)(), []),
        (0, u.jsxs)("div", {
            ref: h,
            className: d()(nh.JH, tN.Gt),
            children: [
                (0, u.jsx)(nb, { projectId: n, gameCaptures: !0 }),
                (0, u.jsx)("div", {
                    ref: i,
                    className: nh.dw,
                    children: (0, u.jsx)("div", {
                        className: nh.HL,
                        style: {
                            "--custom-conjure-overlay-widget-width": `${l.width}px`,
                            "--custom-conjure-overlay-widget-height": `${l.height}px`,
                            "--custom-conjure-overlay-widget-top": `${m.top}px`,
                            "--custom-conjure-overlay-widget-end": `${m.end}px`,
                            "--custom-conjure-overlay-widget-scale": String(m.scale),
                        },
                        children: (0, u.jsx)(tY, {
                            applicationId: t,
                            surface: e9.p$,
                            frameOverlay: r,
                            framed: !1,
                            screenExpected: !0,
                            projectId: n,
                        }),
                    }),
                }),
                null != n ? (0, u.jsx)(nN, { projectId: n }) : null,
                null != n && c.length > 0 ? (0, u.jsx)(np, { projectId: n, captures: c, selected: f }) : null,
            ],
        })
    );
}
var nM = n(333007),
    nP = n(869146),
    nR = n(187645);
let nT = [],
    nL = d()(nR.t, nR.L);
function nD(e) {
    let { applicationId: t, shownFrameId: n, backgroundPreviewSurfaces: l = nT } = e;
    !(function (e, t, n) {
        let l = (0, m.yK)([th.A], () => (0, e9.Mm)(e, th.A.getAllFrames()), [e]),
            r = (0, tW.Fh)(l, t),
            i = (0, m.bG)([nP.A], () => nP.A.getWindowOpen(e1.MLl.ACTIVITY_POPOUT)),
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
                          let n = (0, tH.VA)(e, t);
                          return (
                              !a.has(n) &&
                              l.every((e) => {
                                  let { id: t } = e;
                                  return t !== n;
                              })
                          );
                      })
                    : void 0,
            u = null == s ? null : (0, tH.VA)(e, s),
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
                        await tm.A.launchFrame({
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
        [th.A],
        () =>
            (0, e9.Mm)(t, th.A.getAllFrames())
                .filter((e) => (0, tH.x1)(e) && e.id !== n)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        [t, n],
    );
    return (0, nM.createPortal)(
        (0, u.jsx)("div", {
            inert: !0,
            "aria-hidden": !0,
            children: r.map((e) => (0, u.jsx)(tg.A, { frameId: e, level: tf.A.Backstage, className: nL }, e)),
        }),
        document.body,
    );
}
function nF(e) {
    let { onAddBot: t, loading: n = !1 } = e;
    return (0, u.jsx)(tz, {
        title: eA.intl.string(ek.default.xlEjZ8),
        body: eA.intl.string(ek.default["4ByPbd"]),
        children: (0, u.jsx)(A.$, {
            size: "sm",
            variant: "primary",
            text: eA.intl.string(ek.default.RGeB11),
            onClick: t,
            loading: n,
        }),
    });
}
var nO = n(187097),
    nq = n(388664),
    nG = n(384739);
function nU(e) {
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
                        await (0, tu.qQ)(e);
                    } catch {
                        a.current && (i(!0), l(!1));
                        return;
                    }
                    ((0, nq.A)(await (0, nG.i)(t)), a.current && l(!1));
                }
            }, [t, n, e]);
            return { pending: n, failed: r, authorize: s };
        })(t, n);
    return (0, u.jsxs)(tz, {
        wide: !0,
        title: eA.intl.string(ek.default.HSmn1d),
        body: eA.intl.string(ek.default["5ptUPz"]),
        children: [
            (0, u.jsx)(A.$, {
                size: "sm",
                variant: "primary",
                text: eA.intl.string(ek.default.vYIlne),
                loading: l,
                onClick: i,
            }),
            r
                ? (0, u.jsx)("div", {
                      role: "alert",
                      children: (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          children: eA.intl.string(ek.default.UWeNpn),
                      }),
                  })
                : null,
        ],
    });
}
var n$ = n(652227);
let nB = d()(n$.qs, tN.Gt);
function nz(e) {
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
            overlayWidgetSize: p = eU,
            projectId: g,
            renderFrameOverlay: x,
            paused: v = !1,
            onResume: b,
            plainLoading: j = !1,
        } = e,
        y = (0, m.bG)([ti.A], () => null != g && null != ti.A.getSetupStartedAt(g), [g]),
        w = (0, m.bG)([ti.A], () => null != g && ti.A.isStarting(g), [g]),
        A = c.modes.includes("frame"),
        I = (function (e, t, n) {
            let { data: l, error: r } = (0, e5.YY)(n ? t : null),
                i = null != l && (0, ts.D)(l),
                a = n && null != t && (null != l ? !i : null == r);
            return (
                o.useEffect(() => {
                    i && null != e && ta.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 });
                }, [i, e]),
                o.useEffect(() => {
                    if (a && null != t)
                        return (
                            ta.h.subscribe("CONJURE_REMIX_STATE_SET", n),
                            () => ta.h.unsubscribe("CONJURE_REMIX_STATE_SET", n)
                        );
                    function n(n) {
                        n.projectId === e &&
                            (async function (e) {
                                try {
                                    await (0, tu.$N)(e);
                                } catch {}
                            })(t);
                    }
                }, [a, e, t]),
                a
            );
        })(g, t, (y || w) && "frame" === f && A),
        S = (0, m.bG)(
            [eZ.Ay, tr.A],
            () => {
                if (null == g) return !1;
                let e = tr.A.getPublishStatus(g)?.surface;
                return null != e
                    ? "automod" === e
                    : eZ.Ay.getProject(g)?.preview_supported_surfaces?.includes(eG.q7.AUTOMOD) === !0;
            },
            [g],
        ),
        C = (0, to.ss)(g),
        N = "settling" === C;
    if (s?.type === "checking") return (0, u.jsx)(tR, { plain: j });
    if (s?.type === "bot_install" && !N)
        return (0, u.jsx)("div", {
            className: nB,
            children: (0, u.jsx)(nF, { onAddBot: s.onAddBot, loading: s.loading }),
        });
    if (!a)
        return j
            ? (0, u.jsx)(tR, { plain: !0 })
            : (0, u.jsx)(tP, { className: n$.qs, framed: !0, loading: y, projectId: g });
    if (null == t) return null;
    if (N)
        return (0, u.jsxs)("div", {
            className: d()(nB, n$.Lk),
            role: "status",
            children: [
                (0, u.jsx)(tn.y, {}),
                (0, u.jsx)(k.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: eA.intl.string(ek.default["+1Em5x"]),
                }),
            ],
        });
    if (I && !v) return (0, u.jsx)(tR, { plain: j });
    let E = (0, eH.yf)(c, f);
    return (0, u.jsxs)(nK, {
        children: [
            (0, e9.Q5)(l) && !v
                ? (0, u.jsx)(nD, {
                      applicationId: t,
                      shownFrameId: E ? (0, tH.VA)(t, l) : null,
                      backgroundPreviewSurfaces: i,
                  })
                : null,
            E
                ? v
                    ? (0, u.jsx)(nW, { projectId: g, onResume: b })
                    : (0, u.jsx)(tY, {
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
                          className: nB,
                          children: (0, u.jsx)(tz, {
                              wide: !0,
                              title: eA.intl.string(ek.default["08U+YO"]),
                              body: eA.intl.string(ek.default.pKBfrc),
                          }),
                      })
                    : "unavailable-not-authorized" === c.profileState && null != g
                      ? (0, u.jsx)("div", {
                            className: n$.qs,
                            children: (0, u.jsx)(nU, { projectId: g, applicationId: h }),
                        })
                      : (0, u.jsx)(nO.A, { applicationId: h })
                : null,
            "overlay" === f && c.modes.includes("overlay")
                ? v
                    ? (0, u.jsx)(nW, { projectId: g, onResume: b })
                    : (0, u.jsx)(n_, { applicationId: t, projectId: g, size: p, frameOverlay: x?.(e9.p$) })
                : null,
            "bot" === f && null != n && null != g ? (0, u.jsx)(nl, { projectId: g, previewApplicationId: n }) : null,
        ],
    });
}
function nK(e) {
    let { children: t } = e,
        [n] = o.useState(() => null == tM.take());
    return (0, u.jsx)("div", { "data-conjure-entrance": !0, className: d()(n$.RG, { [n$.Lj]: n }), children: t });
}
function nW(e) {
    let { projectId: t, onResume: n } = e;
    return (
        (0, tc.Pu)(t),
        (0, u.jsx)("div", {
            className: nB,
            children: (0, u.jsx)(tz, {
                wide: !0,
                title: eA.intl.string(ek.default["20HwTT"]),
                body: eA.intl.string(ek.default.IDmoeG),
                children:
                    null != n
                        ? (0, u.jsx)(A.$, {
                              size: "sm",
                              variant: "primary",
                              icon: tl.PlayIcon,
                              text: eA.intl.string(ek.default.ShwYoc),
                              onClick: n,
                          })
                        : null,
            }),
        })
    );
}
n(321073);
var nH = n(52724),
    nV = n(765178),
    nX = n(939249),
    nY = n(442433),
    nZ = n(499373),
    nQ = n(983851),
    nJ = n(794083),
    n0 = n(861004),
    n1 = n(687966),
    n2 = n(430392);
let n4 = { [e2.U.APP_CHANNEL]: x.AppsIcon, [e2.U.VOICE_CHANNEL]: nQ.VoiceNormalIcon, [e2.U.MAIN]: nJ.ActivitiesIcon };
function n5(e) {
    switch (e.mode) {
        case "frame":
            return n4[e.surface];
        case "widget":
            return n0.UserSquareIcon;
        case "overlay":
            return n1.GameControllerIcon;
        case "bot":
            return n2.RobotIcon;
    }
}
var n3 = n(989171);
let n6 = [
    {
        id: "app-channel",
        singletonMode: null,
        icon: n5({ mode: "frame", surface: e2.U.APP_CHANNEL }),
        label: ek.default.giV2I7,
        description: ek.default.f94cAm,
        prompt: ek.default.cmSEup,
    },
    {
        id: "bot",
        singletonMode: "bot",
        icon: n5({ mode: "bot" }),
        label: ek.default.hPEQqZ,
        description: ek.default["e5+sW+"],
        prompt: ek.default.we48he,
    },
    {
        id: "profile-widget",
        singletonMode: "widget",
        icon: n5({ mode: "widget" }),
        label: ek.default.UZRBAV,
        description: ek.default.Dc59fu,
        prompt: ek.default.fQjSfg,
    },
    {
        id: "overlay-widget",
        singletonMode: "overlay",
        icon: n5({ mode: "overlay" }),
        label: ek.default.SvQFfA,
        description: ek.default["6IYt8I"],
        prompt: ek.default["2mTz98"],
    },
];
function n7(e) {
    let { onAdd: t, panelId: n, targets: l = [], onCloseMenu: r } = e,
        i = eA.intl.string(ek.default.h2z6Lc),
        a = new Set(l.map((e) => e.mode)),
        s = n6.filter((e) => null == e.singletonMode || !a.has(e.singletonMode));
    return (0, u.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: `${n}-add`,
        "aria-label": i,
        onClose: r,
        onSelect: r,
        children: (0, u.jsx)(nw.rX, {
            label: i,
            children: s.map((e) => {
                let { id: n, icon: l, label: r, description: i, prompt: a } = e;
                return (0, u.jsx)(
                    nw.Dr,
                    {
                        id: n,
                        icon: l,
                        leadingAccessory: { type: "icon", icon: l },
                        label: eA.intl.string(r),
                        subtext: eA.intl.string(i),
                        action: () => t(`${eA.intl.string(a)} `),
                    },
                    n,
                );
            }),
        }),
    });
}
function n8(e) {
    let t = o.useRef(null),
        n = eA.intl.string(ek.default.h2z6Lc);
    return (0, u.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "left",
        animation: nj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(n7, { ...e, onCloseMenu: n });
        },
        children: (e, l) => {
            let { onClick: r } = e,
                { isShown: i } = l;
            return (0, u.jsx)("div", {
                ref: t,
                className: n3.W,
                children: (0, u.jsx)(nc.m, {
                    text: i ? null : n,
                    children: (0, u.jsx)(nd.K, {
                        icon: nZ.PlusMediumIcon,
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
var n9 = n(388155);
let le = "--custom-conjure-tab-x";
function lt(e, t) {
    return `${e}-tab-${(0, eV.F_)(t).replace(/\s+/g, "-")}`;
}
function ln(e, t) {
    let n = e.getBoundingClientRect(),
        l = t.getBoundingClientRect();
    l.left < n.left ? (e.scrollLeft -= n.left - l.left) : l.right > n.right && (e.scrollLeft += l.right - n.right);
}
function ll(e) {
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
        m = null == n ? null : (0, eV.F_)(n),
        h = t.some((e) => (0, eV.F_)(e) === m) ? m : t.length > 0 ? (0, eV.F_)(t[0]) : null,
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
                for (let e of (a.observe(t), t.querySelectorAll(`.${n9.Mf}`))) a.observe(e);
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
        let a = (0, eV.R)(t, e, n);
        return (
            i(a),
            nV.O.announce(
                eA.intl.formatToPlainString(ek.default.ycJyGw, {
                    label: (0, eV.MA)(r, l),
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
        for (let e of ((b.current = null), v.current.values())) e.style.removeProperty(le);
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
            n = e.currentTarget.closest(`.${n9.Mf}`);
        null != t && null != n && ln(t, n);
    }
    return (
        o.useLayoutEffect(() => {
            let e = p.current,
                t = x.current;
            null != e && null != t && ln(e, t);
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
            className: d()(n9.Os, { [n9.F$]: c }),
            children: [
                (0, u.jsx)("div", {
                    ref: p,
                    className: d()(n9.vR, { [n9.e$]: C.left, [n9.Rh]: C.right, [n9.uM]: null != I }),
                    children: (0, u.jsx)("div", {
                        ref: g,
                        className: n9.gj,
                        role: "tablist",
                        "aria-label": eA.intl.string(ek.default.I2ucou),
                        children: t.map((e, n) => {
                            let i = (0, eV.F_)(e),
                                a = i === m,
                                o = (0, eV.MA)(e, l),
                                p = n5(e);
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
                                                let t = (0, eV.F_)(e),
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
                                                t.element.style.setProperty(le, `${l}px`);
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
                                                                    ? i.style.removeProperty(le)
                                                                    : i.style.setProperty(le, `${a}px`));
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
                                                d = lt(s, n);
                                            (0, nY.jA)(e, () =>
                                                (0, u.jsxs)(ny.W, {
                                                    "data-menu-migrated": !0,
                                                    navId: `conjure-preview-tab-order-${d}`,
                                                    "aria-label": eA.intl.string(eA.t.ogxXGq),
                                                    onClose: nY.Z_,
                                                    onSelect: nY.Z_,
                                                    children: [
                                                        l > 0
                                                            ? (0, u.jsx)(nw.Dr, {
                                                                  id: "set-first",
                                                                  label: eA.intl.string(ek.default["G/TRv6"]),
                                                                  action: () => N(l, 0),
                                                              })
                                                            : null,
                                                        o
                                                            ? (0, u.jsx)(nw.Dr, {
                                                                  id: "move-left",
                                                                  label: eA.intl.string(ek.default["2FUwwJ"]),
                                                                  action: () => N(l, i),
                                                              })
                                                            : null,
                                                        c
                                                            ? (0, u.jsx)(nw.Dr, {
                                                                  id: "move-right",
                                                                  label: eA.intl.string(ek.default["974G+P"]),
                                                                  action: () => N(l, a),
                                                              })
                                                            : null,
                                                    ],
                                                }),
                                            );
                                        })(l, e, n),
                                    className: d()(n9.Mf, { [n9.yR]: a, [n9.Vh]: c, [n9.VS]: I === i }),
                                    children: (0, u.jsxs)(nX.D, {
                                        id: lt(s, e),
                                        className: n9.eg,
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
                                                    r >= 0 && r < t.length && N(l, r) && (A.current = lt(s, n));
                                                    return;
                                                }
                                                let u = (0, nH.C)({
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
                                            (0, u.jsx)(p, { size: "xs", color: "currentColor", className: n9.Ll }),
                                            (0, u.jsx)(k.E, {
                                                variant: "body-sm/medium",
                                                color: "none",
                                                lineClamp: 1,
                                                className: n9.Gn,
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
                (0, u.jsx)(n8, { onAdd: a, panelId: s, targets: t }),
            ],
        })
    );
}
var lr = n(27184),
    li = n(153207),
    la = n(672929),
    ls = n(401549),
    lu = n(811587),
    lo = n(719593),
    lc = n(827813),
    ld = n(331779),
    lf = n(697712),
    lm = n(373766),
    lh = n(828175),
    lp = n(844043),
    lg = n(137801),
    lx = n(95264),
    lv = n(616334),
    lb = n(606128);
function lj(e) {
    let { projectId: t } = e,
        { canShare: l } = (0, m.cf)(
            [eZ.Ay, li.A, tr.A, ls.A],
            () => {
                let e = eZ.Ay.getProject(t),
                    n = eZ.Ay.getIntegrationStatus(t) ?? li.A.getIntegrationStatus(t),
                    l = (0, lu.YF)(tr.A.getPublishStatus(t), ls.A.getPublishStatus(t), e, n)?.publishState,
                    r = null != e && (0, eZ.PV)(e);
                return { canShare: null != e && null != l && (r ? "nothing_built" !== l : (0, lu.lE)(l)) };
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
              className: r ? void 0 : lb.CI,
              children: (0, u.jsx)(nj.Q, {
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
                          text: eA.intl.string(eA.t.RDE0Sc),
                      }),
              }),
          })
        : null;
}
var ly = n(450030),
    lw = n(812771),
    lk = n(909735),
    lA = n(58736),
    lI = n(743898),
    lS = n(621466),
    lC = n(192308),
    lN = n(675704),
    lE = n(775121),
    l_ = n(186111),
    lM = n(989145),
    lP = n(81369),
    lR = n(826745),
    lT = n(34595),
    lL = n(470779);
function lD(e) {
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
        } = (0, lT.FM)({ projectId: t, surface: "design", onUploadFile: h }),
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
        className: d()(lL.M0, { [lL.ho]: N && !m, [lL.ET]: m }),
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
                              className: lL.Fg,
                              tabIndex: -1,
                              "aria-hidden": !0,
                              onChange: (e) => {
                                  (j(Array.from(e.target.files ?? [])), (e.target.value = ""));
                              },
                          }),
                          (0, u.jsx)(nc.m, {
                              position: "bottom",
                              text: eA.intl.string(ek.default.lgvqSB),
                              ariaHidden: !0,
                              children: (0, u.jsx)("button", {
                                  type: "button",
                                  className: lL.tY,
                                  onClick: () => I.current?.click(),
                                  "aria-label": eA.intl.string(ek.default.lgvqSB),
                                  children: (0, u.jsx)(lP.FileUpIcon, {
                                      size: "custom",
                                      color: "currentColor",
                                      className: lL.WW,
                                  }),
                              }),
                          }),
                      ],
                  })
                : null,
            (0, u.jsx)(lR.y, {
                autoFocus: !0,
                rows: 1,
                className: lL.hF,
                value: i,
                placeholder: x ?? ("" === r ? eA.intl.string(ek.default.MPPV1Q) : `Edit ${r}`),
                "aria-label": v ?? eA.intl.string(ek.default.KCYqWL),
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
                      className: lL.ZO,
                      children: b.map((e) => (0, u.jsx)(lT.Nl, { draft: e, drafts: b, onRemove: w }, e.localId)),
                  })
                : null,
        ],
    });
}
function lF(e) {
    if (null == e) return null;
    let t = e.getBoundingClientRect();
    return t.width < 1 || t.height < 1 ? null : { left: t.left, top: t.top, width: t.width, height: t.height };
}
function lO(e, t) {
    return null == e || null == t
        ? e === t
        : e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
function lq(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [n, l] = o.useState(() => (t ? lF(e()) : null));
    return (
        o.useEffect(() => {
            if (!t) return;
            function n() {
                let t = lF(e());
                l((e) => (lO(e, t) ? e : t));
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
var lG = n(876798),
    lU = n(48507),
    l$ = n(193885),
    lB = n(744898),
    lz = n(803656),
    lK = n(241326),
    lW = n(972213);
function lH(e) {
    return e.resolve({ saturation: 1 }).hex();
}
function lV(e, t, n) {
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
let lX = lV("red", lH(tb.A.unsafe_rawColors.RED_400), () => eA.intl.string(ek.default.tvXfjt)),
    lY = [
        lX,
        lV("yellow", lH(tb.A.unsafe_rawColors.YELLOW_300), () => eA.intl.string(ek.default.FYuaJ1)),
        lV("green", lH(tb.A.unsafe_rawColors.GREEN_360), () => eA.intl.string(ek.default["Vv+paS"])),
        lV("blue", lH(tb.A.unsafe_rawColors.BLUE_345), () => eA.intl.string(ek.default.k9b1QJ)),
        lV("white", lH(tb.A.unsafe_rawColors.WHITE), () => eA.intl.string(ek.default["1sOXwH"])),
    ];
function lZ(e) {
    return lY.find((t) => t.id === e) ?? lX;
}
var lQ = n(39416);
function lJ(e) {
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
function l0(e) {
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
function l1(e) {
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
function l2(e) {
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
let l4 = X.map((e) => l2(Math.min(16, e + 3))),
    l5 = Y.map((e) => l2(Math.min(16, e / 2.5))),
    l3 = [ek.default.jZtZUr, ek.default.cTQdD0, ek.default.J3ucEg],
    l6 = {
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
            label: () => eA.intl.string(ek.default.oIZQbm),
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
            label: () => eA.intl.string(ek.default.ARNVr7),
        },
    };
function l7(e) {
    let { icon: t, label: n, pressed: l, onClick: r } = e;
    return (0, u.jsx)(nc.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)("span", {
            className: lQ.z6,
            "data-active": l ? "" : void 0,
            children: (0, u.jsx)(lG.k, {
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
function l8(e) {
    let { icon: t, label: n, disabled: l, onClick: r } = e;
    return (0, u.jsx)(nc.m, {
        text: n,
        position: "left",
        children: (0, u.jsx)(nd.K, {
            icon: t,
            size: "sm",
            variant: "icon-only",
            disabled: l,
            "aria-label": n,
            onClick: r,
        }),
    });
}
function l9(e) {
    let { label: t, trigger: n, children: l, direction: r } = e,
        [i, a] = o.useState(!1),
        s = o.useCallback(() => a(!1), []),
        c = o.useCallback(() => a((e) => !e), []);
    return (0, u.jsxs)("div", {
        className: lQ.pr,
        onMouseEnter: () => a(!0),
        onMouseLeave: s,
        children: [
            n(c),
            i
                ? (0, u.jsx)("div", {
                      className: lQ.mz,
                      "data-direction": r,
                      role: "group",
                      "aria-label": t,
                      children: l(s),
                  })
                : null,
        ],
    });
}
function re(e) {
    let { projectId: t, state: n, onExit: l, onUndo: r, onRedo: i, onClear: a } = e,
        { tool: s, lastShape: o, markerSize: c, eraserSize: d, history: f } = n,
        m = lZ(n.colorId),
        h = l6[o],
        p = eA.intl.string(ek.default.hUm825),
        g = eA.intl.string(ek.default.n5IA3a),
        x = eA.intl.string(ek.default.r5dX6t),
        v = eA.intl.string(ek.default.VfYqDq);
    return (0, u.jsxs)("div", {
        className: lQ.t$,
        children: [
            (0, u.jsx)("div", {
                className: lQ.NT,
                children: (0, u.jsx)(l7, {
                    icon: l0,
                    label: eA.intl.string(ek.default.YtyKcM),
                    pressed: "pick" === s,
                    onClick: () => ea(t, "pick"),
                }),
            }),
            (0, u.jsxs)("div", {
                className: lQ.H$,
                role: "toolbar",
                "aria-orientation": "vertical",
                "aria-label": eA.intl.string(ek.default["0IAEFf"]),
                children: [
                    (0, u.jsx)(l7, {
                        icon: lJ,
                        label: eA.intl.string(ek.default.qTOXqb),
                        pressed: "move" === s,
                        onClick: () => ea(t, "move"),
                    }),
                    (0, u.jsx)(l7, {
                        icon: lU.LettersIcon,
                        label: eA.intl.string(ek.default.AGb8aK),
                        pressed: "text" === s,
                        onClick: () => ea(t, "text"),
                    }),
                    (0, u.jsx)(l9, {
                        label: p,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(l7, {
                                icon: l$.PaintbrushThinIcon,
                                label: p,
                                pressed: "marker" === s,
                                onClick: () => {
                                    (ea(t, "marker"), e());
                                },
                            }),
                        children: (e) =>
                            l4.map((n, l) =>
                                (0, u.jsx)(
                                    l7,
                                    {
                                        icon: n,
                                        label: eA.intl.string(l3[l]),
                                        pressed: "marker" === s && c === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, markerSize: l, tool: "marker" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(l9, {
                        label: x,
                        direction: "row",
                        trigger: (e) =>
                            (0, u.jsx)(l7, {
                                icon: h.icon,
                                label: x,
                                pressed: "circle" === s || "square" === s,
                                onClick: () => {
                                    (ea(t, o), e());
                                },
                            }),
                        children: (e) =>
                            Object.keys(l6).map((n) =>
                                (0, u.jsx)(
                                    l7,
                                    {
                                        icon: l6[n].icon,
                                        label: l6[n].label(),
                                        pressed: s === n,
                                        onClick: () => {
                                            (ea(t, n), e());
                                        },
                                    },
                                    n,
                                ),
                            ),
                    }),
                    (0, u.jsx)(l9, {
                        label: g,
                        direction: "column",
                        trigger: (e) =>
                            (0, u.jsx)(l7, {
                                icon: l1,
                                label: g,
                                pressed: "eraser" === s,
                                onClick: () => {
                                    (ea(t, "eraser"), e());
                                },
                            }),
                        children: (e) =>
                            l5.map((n, l) =>
                                (0, u.jsx)(
                                    l7,
                                    {
                                        icon: n,
                                        label: eA.intl.string(l3[l]),
                                        pressed: "eraser" === s && d === l,
                                        onClick: () => {
                                            (et(t, (e) => ({ ...e, eraserSize: l, tool: "eraser" })), D(t), e());
                                        },
                                    },
                                    l,
                                ),
                            ),
                    }),
                    (0, u.jsx)(l9, {
                        label: v,
                        direction: "row",
                        trigger: (e) => (0, u.jsx)(l8, { icon: m.icon, label: v, onClick: e }),
                        children: (e) =>
                            lY.map((n) =>
                                (0, u.jsx)(
                                    l7,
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
                    (0, u.jsx)("div", { className: lQ.Gz, role: "separator" }),
                    (0, u.jsx)(l8, {
                        icon: lB.UndoIcon,
                        label: eA.intl.string((0, N.cX)() ? ek.default["j/XmBQ"] : ek.default.AeHDE6),
                        disabled: 0 === f.past.length,
                        onClick: r,
                    }),
                    (0, u.jsx)(l8, {
                        icon: lz.RedoIcon,
                        label: eA.intl.string((0, N.cX)() ? ek.default.C7jhpn : ek.default.pp16iB),
                        disabled: 0 === f.future.length,
                        onClick: i,
                    }),
                    (0, u.jsx)(l8, {
                        icon: lK.TrashIcon,
                        label: eA.intl.string(ek.default.wo5a0i),
                        disabled: 0 === f.present.length,
                        onClick: a,
                    }),
                    (0, u.jsx)("div", { className: lQ.Gz, role: "separator" }),
                    (0, u.jsx)(l8, { icon: lW.XLargeIcon, label: eA.intl.string(ek.default.tuQ5f3), onClick: l }),
                ],
            }),
        ],
    });
}
let rt = tb.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex(),
    rn = tb.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex(),
    rl = tb.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex();
function rr(e, t, n) {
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
                    (e.strokeStyle = rl),
                    e.strokeText(n.text, l(n.at.x), r(n.at.y)),
                    e.fillText(n.text, l(n.at.x), r(n.at.y)));
            }
        }
    e.globalCompositeOperation = "source-over";
}
function ri(e) {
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
let ra = { dx: 0, dy: 0 },
    rs = { v: "move", p: "pick", t: "text", m: "marker", o: "circle", r: "square", e: "eraser" },
    ru = 1;
function ro(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r } = e,
        i = null != n && n === l ? t : null,
        a = Q.useState((e) => (null == i ? null : (e.byProject[i] ?? null))),
        { active: s } = O(i),
        c = (0, lC.Rv)(),
        d = (0, m.bG)([l_.A], () => l_.A.hasLayers()),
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
        let t = await (0, lr.wn)(e);
        if (null != t) return t;
        function n() {
            h(!1);
        }
        (0, nM.flushSync)(() => h(!0));
        try {
            await new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
            let t = new Promise((e) => window.setTimeout(() => e(null), 5e3));
            return await Promise.race([(0, lr.fs)(e, n), t]);
        } finally {
            n();
        }
    }, [r]);
    return (o.useEffect(() => {
        if (null != i) return (en(i, g), () => en(i, null));
    }, [i, g]),
    null == i || null == a || !a.active || c || d)
        ? null
        : (0, u.jsx)(rc, { projectId: i, state: a, capturing: f, resolveIframe: r });
}
function rc(e) {
    let { projectId: t, state: n, capturing: l, resolveIframe: r } = e,
        i = lq(r),
        [a, s] = o.useState(null),
        [c, d] = o.useState(0),
        [f, m] = o.useState(null),
        [h, p] = o.useState(ra),
        g = o.useRef(null),
        x = o.useRef(null),
        v = o.useRef(null),
        b = o.useRef(null),
        j = o.useRef(null),
        { tool: y, history: w } = n,
        k = lZ(n.colorId),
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
                                  i(n, `fill="none" stroke="${rn}" stroke-width="4"`),
                                  i(n, `fill="none" stroke="${rt}" stroke-width="2"`),
                                  i(3, `fill="${t ?? rt}" stroke="${rn}" stroke-width="1"`),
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
        rr(r, null == u ? s : [...s, u], { width: i.width, height: i.height });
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
                id: `mark-${ru++}`,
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
                                                      let l = W(t, n);
                                                      switch (e.kind) {
                                                          case "erase":
                                                              return !1;
                                                          case "marker": {
                                                              let t = 6 + (e.width * n.width) / 2,
                                                                  r = e.points.map((e) => W(e, n));
                                                              if (1 === r.length)
                                                                  return Math.hypot(l.x - r[0].x, l.y - r[0].y) <= t;
                                                              for (let e = 1; e < r.length; e++)
                                                                  if (K(l, r[e - 1], r[e]) <= t) return !0;
                                                              return !1;
                                                          }
                                                          case "square": {
                                                              let t = W(e.from, n),
                                                                  r = W(e.to, n),
                                                                  i = 6 + (e.width * n.width) / 2,
                                                                  a = [t, { x: r.x, y: t.y }, r, { x: t.x, y: r.y }];
                                                              return a.some((e, t) => K(l, e, a[(t + 1) % 4]) <= i);
                                                          }
                                                          case "circle": {
                                                              let t = W(e.from, n),
                                                                  r = W(e.to, n),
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
                                id: `mark-${ru++}`,
                                kind: "erase",
                                width: Y[n.eraserSize] / i.width,
                                points: [t],
                            }));
                        break;
                    case "marker":
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (v.current = {
                                id: `mark-${ru++}`,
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
                                id: `mark-${ru++}`,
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
                ((b.current = null), p(ra), es(t, { type: "move", id: e.id, dx: h.dx, dy: h.dy }));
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
                    (0, lS.Cw)((0, lS.vq)(e.target, HTMLElement) ? e.target : null) ||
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
                let u = rs[s];
                null != u && (e.preventDefault(), ea(t, u));
            }
        }, [t, E]),
        o.useEffect(() => {
            if (!A || !E) return;
            let e = { QUICKSWITCHER_SHOW: lN.R };
            return (lE.A.disable(), lE.A.enableTemp(e), () => lE.A.disableTemp(e));
        }, [A, E]),
        !E || null == i)
    )
        return null;
    let V = Math.max(8, i.left - c - 8),
        Z = null == N ? null : H(null == b.current ? N : $(N, h.dx, h.dy), i);
    return (0, nM.createPortal)(
        (0, u.jsxs)("div", {
            children: [
                (0, u.jsx)("div", {
                    className: lQ.qe,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "aria-hidden": !0,
                }),
                (0, u.jsxs)("div", {
                    className: lQ.Pw,
                    style: { left: i.left, top: i.top, width: i.width, height: i.height },
                    "data-testid": "conjure-edit-ink",
                    children: [
                        (0, u.jsx)("canvas", {
                            ref: g,
                            className: lQ.Ji,
                            "data-tool": y,
                            "data-interactive": A && !l ? "" : void 0,
                            "aria-label": eA.intl.string(ek.default["qlgN+X"]),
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
                                  className: lQ.r1,
                                  style: { left: Z.x, top: Z.y, width: Z.width, height: Z.height },
                                  "aria-hidden": !0,
                                  children: [
                                      (0, u.jsx)("span", { className: lQ.p$, "data-corner": "nw" }),
                                      (0, u.jsx)("span", { className: lQ.p$, "data-corner": "ne" }),
                                      (0, u.jsx)("span", { className: lQ.p$, "data-corner": "sw" }),
                                      (0, u.jsx)("span", { className: lQ.p$, "data-corner": "se" }),
                                  ],
                              }),
                    ],
                }),
                null == a
                    ? null
                    : (0, u.jsx)(lD, {
                          projectId: t,
                          anchor: "point",
                          at: { x: i.left + a.at.x * i.width, y: i.top + a.at.y * i.height },
                          bounds: i,
                          kind: "",
                          placeholder: eA.intl.string(ek.default["8gX1lw"]),
                          label: eA.intl.string(ek.default["5W7SSZ"]),
                          allowAttachments: !1,
                          value: a.value,
                          onChange: (e) => s((t) => (null == t ? null : { ...t, value: e })),
                          onSubmit: P,
                          onUploadFile: (e) => (0, lM.vX)(t, e),
                          onDismiss: R,
                          canSubmit: "" !== a.value.trim(),
                          closing: !1,
                      }),
                (0, u.jsx)("div", {
                    ref: x,
                    className: lQ.ej,
                    style: { left: V, top: i.top },
                    "data-conjure-edit-rail": "",
                    children: (0, u.jsx)(re, { projectId: t, state: n, onExit: F, onUndo: O, onRedo: q, onClear: G }),
                }),
            ],
        }),
        document.body,
    );
}
var rd = n(308081),
    rf = n(516521),
    rm = n(683071),
    rh = n(789645),
    rp = n(65593),
    rg = n(115982);
function rx(e) {
    return !(0, tS.BL)(e) && !0 !== e.stopRequested;
}
var rv = n(683063),
    rb = n(56681),
    rj = n(615839),
    ry = n(847374);
function rw(e) {
    let [t, n] = o.useState(e),
        [l, r] = o.useState("idle"),
        [i, a] = o.useState(e),
        s = (0, tk.j)();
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
var rk = n(59678);
function rA(e) {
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
        { text: v, phase: b } = rw(n),
        j = m ? ry.ChevronSmallDownIcon : nm.ChevronSmallRightIcon,
        y = null != a,
        w = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: rk.hd, children: t }),
                (0, u.jsx)(k.E, {
                    tag: "span",
                    variant: "body-md/normal",
                    color: "currentColor",
                    className: d()(rk.qo, { [rk._q]: "exit" === b, [rk.GD]: "enter" === b }),
                    children: v,
                }),
                y ? (0, u.jsx)(j, { size: "xs", color: "currentColor", className: rk.nD }) : null,
            ],
        }),
        A = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)("span", { className: rk.$m, children: w }),
                l
                    ? (0, u.jsx)("span", {
                          className: rk.pw,
                          "aria-hidden": !0,
                          children: (0, u.jsx)("span", { className: d()(rk.$m, rk.Yj), children: w }),
                      })
                    : null,
            ],
        });
    return (0, u.jsxs)("li", {
        ref: p,
        className: rk.K1,
        "data-live": l,
        "data-settled": r,
        "data-connected": s,
        "data-connects-down": c,
        "data-conjure-turn-status": f ? "true" : void 0,
        style: null != i ? { "--custom-conjure-shimmer-tint": i } : void 0,
        children: [
            y
                ? (0, u.jsx)(nX.D, {
                      tag: "div",
                      className: d()(rk.ep, rk.EK),
                      "aria-expanded": m,
                      "aria-controls": g,
                      "aria-label": eA.intl.formatToPlainString(ek.default.yByAPh, { activity: v }),
                      onClick: x,
                      children: A,
                  })
                : (0, u.jsx)("div", { className: rk.ep, children: A }),
            (0, u.jsx)("div", { id: g, hidden: !m, "data-conjure-entrance": !0, className: rk.BA, children: a }),
        ],
    });
}
var rI = n(738188),
    rS = n(256905),
    rC = n(922329),
    rN = n(624479),
    rE = n(32880),
    r_ = n(478016),
    rM = n(194085),
    rP = n(185585),
    rR = n(203982),
    rT = n(587481);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var rL = n(827762);
function rD(e) {
    let t = new Uint8Array(e.length);
    for (let n = 0; n < e.length; n++) {
        let l = Math.max(0, Math.min(1, e[n]));
        t[n] = Math.round(255 * l);
    }
    return rL.fromByteArray(t);
}
n(518950);
var rF = n(602674);
let rO = Promise.resolve();
function rq(e) {
    return e?.aborted === !0;
}
var rG = n(800284);
function rU(e) {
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
                        let a = await (0, lM.jX)(t, n, { signal: e.signal });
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
let r$ = 'button:not([tabindex="-1"]), [role="button"]:not([tabindex="-1"])';
function rB(e) {
    let { ready: t, loading: n, containerRef: l, hostRef: r } = e,
        i = o.useRef(!1);
    o.useEffect(() => {
        if (!t || !i.current) return;
        i.current = !1;
        let e = r.current;
        if (null == e) return;
        let n = document.activeElement;
        if (null != n && n !== document.body && l.current?.contains(n) !== !0) return;
        let a = e.querySelector(r$);
        if (null != a) return void a.focus({ preventScroll: !0 });
        if ((e.focus({ preventScroll: !0 }), "function" != typeof MutationObserver)) return;
        let s = new MutationObserver(() => {
            let t = e.querySelector(r$);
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
var rz = n(182330);
function rK(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = `conjure-audio:${t}:${a}`,
        m = c <= nI.ap,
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
                    return rD(n);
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
        } = rU({
            projectId: t,
            attachmentId: a,
            eager: m,
            containerRef: h,
            markUnavailable: l,
            markFallback: r,
            onLoaded: async (e, t) => {
                let n = await (async function (e, t) {
                    if (e.size > nI.ap || rq(t)) return { waveform: void 0, durationSecs: void 0 };
                    let n = (0, rF.v)();
                    return null == n || "function" != typeof n.decodeAudioData
                        ? { waveform: void 0, durationSecs: void 0 }
                        : await (async function (e) {
                              let t = rO,
                                  n = () => void 0;
                              ((rO = new Promise((e) => {
                                  n = e;
                              })),
                                  await t);
                              try {
                                  return await e();
                              } finally {
                                  n();
                              }
                          })(async () => {
                              if (rq(t)) return { waveform: void 0, durationSecs: void 0 };
                              try {
                                  let l = await e.arrayBuffer();
                                  if (rq(t)) return { waveform: void 0, durationSecs: void 0 };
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
                                      waveform: a.length > 0 ? rD(a) : void 0,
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
                rR._.subscribe(e1.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                () => {
                    rR._.unsubscribe(e1.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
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
        } = rB({ ready: null != A, loading: I, containerRef: h, hostRef: p }),
        _ = o.useCallback(() => {
            I || (w(!0), C(), rR._.dispatch(e1.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: f }), S());
        }, [I, C, f, S]),
        M = (0, rG.BI)(t, a, l),
        P = o.useCallback(() => {
            r(a);
        }, [a, r]),
        R = eA.intl.formatToPlainString(ek.default["tar/j3"], { name: s }),
        T = eA.intl.formatToPlainString(ek.default.pTdlPp, { name: s }),
        L = I ? eA.intl.formatToPlainString(ek.default.g53mTE, { name: s }) : R;
    return (0, u.jsxs)("div", {
        ref: h,
        className: d()(rz.cZ, { [rz.l0]: i }),
        role: "group",
        "aria-label": s,
        "data-testid": "conjure-inline-audio",
        children: [
            (0, u.jsxs)("div", {
                className: rz.G_,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-xs/medium",
                        color: "text-default",
                        className: rz.gG,
                        children: s,
                    }),
                    (0, u.jsxs)("div", {
                        className: rz.nn,
                        children: [
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nI.id)(c),
                            }),
                            (0, u.jsx)(nX.D, {
                                className: rz.hf,
                                onClick: M,
                                "aria-label": eA.intl.formatToPlainString(ek.default["g5+7Vs"], { name: s }),
                                children: (0, u.jsx)(rE.DownloadIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, u.jsx)("div", {
                ref: p,
                tabIndex: -1,
                className: rz.Y,
                children:
                    null != A
                        ? (0, u.jsx)(rP.A, {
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
                              volume: rT.v1,
                              onVolumeChange: rT.ls,
                              onMute: rT.y5,
                              onError: P,
                              playbackCacheKey: f,
                          })
                        : m
                          ? (0, u.jsx)("div", {
                                className: rz.xs,
                                role: "status",
                                "aria-label": eA.intl.formatToPlainString(ek.default.g53mTE, { name: s }),
                                children: (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE }),
                            })
                          : (0, u.jsxs)(nX.D, {
                                className: rz.Xh,
                                onClick: _,
                                onFocus: N,
                                onBlur: E,
                                "aria-label": L,
                                "aria-busy": I,
                                children: [
                                    (0, u.jsx)("span", {
                                        className: rz.Td,
                                        "aria-hidden": "true",
                                        children: I
                                            ? (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE })
                                            : (0, u.jsx)(tl.PlayIcon, { size: "sm", color: "currentColor" }),
                                    }),
                                    (0, u.jsx)(k.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: rz.gG,
                                        children: L,
                                    }),
                                ],
                            }),
            }),
        ],
    });
}
var rW = n(447991);
function rH(e) {
    let { onDownload: t, onClose: n = nY.Z_, onSelect: l } = e;
    return (0, u.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-video-context",
        onClose: n,
        onSelect: l,
        "aria-label": eA.intl.string(eA.t.ogxXGq),
        children: (0, u.jsx)(nw.rX, {
            children: (0, u.jsx)(nw.Dr, {
                id: "download-video",
                label: eA.intl.string(ek.default.jg2MqY),
                icon: rE.DownloadIcon,
                action: t,
            }),
        }),
    });
}
function rV(e) {
    let { projectId: t, attachment: n, markUnavailable: l, markFallback: r, compact: i = !1 } = e,
        { id: a, name: s, size: c } = n,
        f = c <= nI.xQ,
        m = o.useRef(null),
        h = o.useRef(null),
        [p, g] = o.useState(!1),
        {
            blobUrl: x,
            loading: v,
            requestLoad: b,
        } = rU({ projectId: t, attachmentId: a, eager: f, containerRef: m, markUnavailable: l, markFallback: r }),
        {
            armFocusRestore: j,
            handleTriggerFocus: y,
            handleTriggerBlur: w,
        } = rB({ ready: null != x, loading: v, containerRef: m, hostRef: h }),
        A = o.useCallback(() => {
            v || (g(!0), j(), b());
        }, [v, j, b]),
        I = (0, rG.BI)(t, a, l),
        S = o.useCallback(
            (e) => {
                (e.stopPropagation(), (0, nY.jA)(e, (e) => (0, u.jsx)(rH, { ...e, onDownload: I })));
            },
            [I],
        ),
        C = o.useCallback(() => {
            r(a);
        }, [a, r]),
        N = v
            ? eA.intl.formatToPlainString(ek.default.tbvgaB, { name: s })
            : eA.intl.formatToPlainString(ek.default["b+Wa7A"], { name: s });
    return (0, u.jsxs)("div", {
        ref: m,
        className: d()(rz.GX, { [rz.vq]: i }),
        onContextMenu: S,
        "data-testid": "conjure-inline-video",
        children: [
            null != x
                ? (0, u.jsx)("div", {
                      ref: h,
                      tabIndex: -1,
                      className: d()(rz.Lz, { [rz.Cd]: i }),
                      children: (0, u.jsx)(rW.A, {
                          attachmentLayout: "single",
                          crossOrigin: null,
                          alt: s,
                          src: x,
                          fileSizeBytes: c,
                          mimeType: n.content_type,
                          initialActive: !0,
                          preload: "metadata",
                          autoplay: p,
                          initialVolume: (0, rT.v1)(),
                          initialMuted: (0, rT.uj)(),
                          getInitialVolume: rT.v1,
                          getInitialMuted: rT.uj,
                          orientation: "landscape",
                          parentTransitionState: null,
                          onVolumeChange: rT.ls,
                          onMutedChange: rT.y5,
                          onError: C,
                      }),
                  })
                : f
                  ? (0, u.jsx)("div", {
                        className: d()(rz.ZS, { [rz.cc]: i }),
                        role: "status",
                        "aria-label": eA.intl.formatToPlainString(ek.default.tbvgaB, { name: s }),
                        children: (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE }),
                    })
                  : (0, u.jsxs)(nX.D, {
                        className: d()(rz.ps, { [rz.cc]: i }),
                        onClick: A,
                        onFocus: y,
                        onBlur: w,
                        "aria-label": N,
                        "aria-busy": v,
                        children: [
                            (0, u.jsx)("span", {
                                className: rz.qe,
                                "aria-hidden": "true",
                                children: v
                                    ? (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE })
                                    : (0, u.jsx)(tl.PlayIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                className: rz.e0,
                                children: s,
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, nI.id)(c),
                            }),
                        ],
                    }),
            (0, u.jsx)("div", {
                className: rz.Lv,
                children: (0, u.jsx)(rM.Ay, {
                    children: (0, u.jsx)(rM.qv, {
                        label: eA.intl.formatToPlainString(ek.default["g5+7Vs"], { name: s }),
                        tooltipText: eA.intl.string(ek.default.jg2MqY),
                        icon: rE.DownloadIcon,
                        onClick: I,
                    }),
                }),
            }),
        ],
    });
}
var rX = n(253400);
function rY(e) {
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
        } = (0, nI.TG)(n, (e) => !r.has(e) && !a.has(e)),
        x = 1 === m.length,
        v = m.length >= 3 && 4 !== m.length;
    return (0, u.jsxs)("div", {
        className: rz.kL,
        children: [
            m.length > 0
                ? (0, u.jsx)("div", {
                      className: x ? d()(rz.aX, { [rz.FH]: l }) : d()(rz.Qc, { [rz.cE]: v, [rz.z6]: l }),
                      "data-testid": "conjure-inline-images",
                      children: m.map((e, n) =>
                          (0, u.jsx)(
                              r0,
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
                      className: rz.R_,
                      "data-testid": "conjure-inline-videos",
                      children: h.map((e) =>
                          (0, u.jsx)(
                              rV,
                              { projectId: t, attachment: e, markUnavailable: c, markFallback: f, compact: l },
                              e.id,
                          ),
                      ),
                  })
                : null,
            p.length > 0
                ? (0, u.jsx)("div", {
                      className: rz.R_,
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
                      className: rz.Bv,
                      children: g.map((e, n) =>
                          null == e.id
                              ? (0, u.jsx)(rZ, { name: e.name }, n)
                              : r.has(e.id)
                                ? (0, u.jsx)(rZ, { name: e.name, unavailable: !0 }, e.id)
                                : (0, u.jsx)(rQ, { projectId: t, id: e.id, name: e.name }, e.id),
                      ),
                  })
                : null,
        ],
    });
}
function rZ(e) {
    let { name: t, unavailable: n = !1 } = e,
        l = n ? eA.intl.formatToPlainString(ek.default.nd81jR, { name: t }) : t;
    return (0, u.jsx)(rC.p, { name: l, compact: !0 });
}
function rQ(e) {
    let { projectId: t, id: n, name: l } = e,
        [r, i] = o.useState(!1),
        a = o.useCallback(() => i(!0), []),
        s = (0, rG.BI)(t, n, a);
    return r
        ? (0, u.jsx)(rZ, { name: l, unavailable: !0 })
        : (0, u.jsx)(rC.n, {
              name: l,
              thumbSrc: null,
              ariaLabel: eA.intl.formatToPlainString(ek.default["g5+7Vs"], { name: l }),
              onClick: s,
          });
}
function rJ(e) {
    let { canCopy: t, onCopy: n, onDownload: l, onClose: r = nY.Z_, onSelect: i } = e;
    return (0, u.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-image-context",
        onClose: r,
        onSelect: i,
        "aria-label": eA.intl.string(eA.t.ogxXGq),
        children: (0, u.jsxs)(nw.rX, {
            children: [
                t
                    ? (0, u.jsx)(nw.Dr, {
                          id: "copy-image",
                          label: eA.intl.string(ek.default.oHX1gh),
                          icon: rN.CopyIcon,
                          action: n,
                      })
                    : null,
                (0, u.jsx)(nw.Dr, {
                    id: "download-image",
                    label: eA.intl.string(ek.default.jg2MqY),
                    icon: rE.DownloadIcon,
                    action: l,
                }),
            ],
        }),
    });
}
function r0(e) {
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
            ? rX.Ay.canCopyImage()
            : "u" > typeof navigator && "function" == typeof navigator.clipboard?.write && "u" > typeof ClipboardItem;
    (o.useEffect(() => () => window.clearTimeout(w.current), []),
        o.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    try {
                        let n = await (0, lM.PK)(t, f);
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
                        url: await (0, lM.PK)(t, e.id),
                        alt: e.name,
                        onDownload: (0, rG.B0)(t, e.id),
                    })),
                );
                if (null == e[r]) return;
                (0, rS.R)({ items: e, startingIndex: r, shouldHideMediaOptions: !0, location: "ConjureChat" });
            } catch {}
        }, [t, l, r]),
        I = o.useCallback(async () => {
            try {
                (await (async function (e, t, n) {
                    if (N.isPlatformEmbedded) {
                        let l = await (0, lM.PK)(e, t);
                        if (rX.Ay.canCopyImage(l)) return void (await rX.Ay.copyImage(l, n));
                    }
                    if (
                        "u" < typeof navigator ||
                        "function" != typeof navigator.clipboard?.write ||
                        "u" < typeof ClipboardItem
                    )
                        throw Error("Copy image not supported");
                    let l = (async () => {
                        let n = await (0, lM.PK)(e, t),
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
                    (0, h.P0)({ text: eA.intl.string(eA.t.bhUpvC), variant: "success" }));
            } catch {
                (0, h.P0)({ text: eA.intl.string(eA.t.PTPbjx), variant: "critical" });
            }
        }, [t, f, p]),
        S = (0, rG.BI)(t, f, i),
        C = o.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, nY.jA)(e, (e) => (0, u.jsx)(rJ, { ...e, canCopy: k, onCopy: I, onDownload: S })));
            },
            [k, I, S],
        ),
        E = o.useCallback(async () => {
            x(null);
            try {
                (await (0, lM.n6)(t, f)) ? (0 === v ? b(1) : a(f)) : i(f);
            } catch {
                a(f);
            }
        }, [t, f, i, a, v]);
    return (0, u.jsxs)("div", {
        className: d()(rz.Qb, { [rz.qI]: !s }),
        onContextMenu: C,
        "data-testid": "conjure-inline-image",
        children: [
            (0, u.jsx)(nX.D, {
                className: rz.QY,
                onClick: A,
                "aria-label": eA.intl.formatToPlainString(ek.default.GtNukg, { name: m }),
                children:
                    null != g
                        ? (0, u.jsx)("img", {
                              src: g,
                              alt: m,
                              className: s ? d()(rz.H3, { [rz.u3]: c }) : rz.fB,
                              onError: E,
                          })
                        : (0, u.jsx)("div", { className: s ? d()(rz.h2, { [rz.Ik]: c }) : rz.XD }),
            }),
            null != g
                ? (0, u.jsx)("div", {
                      className: rz.Lv,
                      children: (0, u.jsxs)(rM.Ay, {
                          children: [
                              k
                                  ? (0, u.jsx)(rM.qv, {
                                        label: eA.intl.string(j ? ek.default["4x3Dkr"] : ek.default.oHX1gh),
                                        icon: j ? r_.CheckmarkSmallIcon : rN.CopyIcon,
                                        onClick: I,
                                    })
                                  : null,
                              (0, u.jsx)(rM.qv, {
                                  label: eA.intl.formatToPlainString(ek.default["g5+7Vs"], { name: m }),
                                  tooltipText: eA.intl.string(ek.default.jg2MqY),
                                  icon: rE.DownloadIcon,
                                  onClick: S,
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
var r1 = n(778712),
    r2 = n(730134),
    r4 = n(287809),
    r5 = n(427262);
function r3(e) {
    let { userId: t } = e,
        n = (0, m.bG)([r4.default], () => r4.default.getUser(t), [t]),
        l = (0, r5.tx)(n);
    if (null == n || null == l) return null;
    let r = eA.intl.formatToPlainString(ek.default["664n2O"], { name: l });
    return (0, u.jsx)(nc.m, {
        text: r,
        ariaHidden: !0,
        children: (0, u.jsx)("span", {
            className: rk.jz,
            role: "img",
            "aria-label": r,
            children: (0, u.jsx)(r2.A, { user: n, size: r1._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
let r6 = /^(.*?)\s*\(([^()]+)\)$/,
    r7 = /^([\s\S]*?)\s\((exit \d+)\)$/,
    r8 = /[[\]{}<>`\xab\xbb;$\\=]/,
    r9 = /'[^']*'|"[^"]*"/,
    ie = {
        "body-xs/normal": "body-xs/semibold",
        "body-sm/normal": "body-sm/semibold",
        "body-md/normal": "body-md/semibold",
    };
function it(e, t) {
    let n;
    return e.startsWith("$ ")
        ? (0, u.jsxs)("span", { className: rk.SS, children: [(0, u.jsx)("strong", { children: "$" }), e.slice(1)] })
        : null == (n = /^\S+/.exec(e))
          ? e
          : (0, u.jsxs)(u.Fragment, {
                children: [
                    (0, u.jsx)(k.E, { tag: "span", variant: ie[t], color: "none", children: n[0] }),
                    e.slice(n[0].length),
                ],
            });
}
function il(e) {
    let { text: t, variant: n, prose: l } = e;
    if (!0 === l) return t;
    let r = (t.startsWith("$ ") ? r7 : r6).exec(t);
    return null == r || r8.test(r[2]) || r9.test(r[2])
        ? it(t, n)
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  it(r[1], n),
                  " ",
                  r[2].split(/(\s+)/).map((e, t) => {
                      let n;
                      return /^\s*$/.test(e)
                          ? e
                          : ((n = e.startsWith("+")
                                ? rk.sI
                                : e.startsWith("-") || e.startsWith("\u2212")
                                  ? rk.eh
                                  : rk.zH),
                            (0, u.jsx)("span", { className: n, children: e }, t));
                  }),
              ],
          });
}
var ir = n(162052);
function ii(e) {
    let { projectId: t, node: n, active: l = !1 } = e,
        [r, i] = o.useState(!1),
        a = o.useId(),
        s = o.useCallback(() => i((e) => !e), []),
        c = (0, rg.WQ)(n),
        f = n.detail,
        m = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        h = "text-muted" === m,
        p = l && h ? "none" : r && h ? "currentColor" : m,
        g = d()(rk.iq, { [ir.Hz]: l && h }),
        x = "body-md/normal",
        v = "body-sm/normal",
        b = null != t ? n.screenshots : [],
        j = null != t ? n.attachments : [];
    if (0 === f.length && 0 === b.length && 0 === j.length)
        return (0, u.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: rk.Dx,
            children: (0, u.jsx)(k.E, {
                tag: "div",
                variant: x,
                color: p,
                selectable: !0,
                className: g,
                children: (0, u.jsx)(il, { text: c, variant: x, prose: !0 }),
            }),
        });
    let y = r ? ry.ChevronSmallDownIcon : nm.ChevronSmallRightIcon;
    return (0, u.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: rk.Dx,
        children: [
            (0, u.jsxs)(nX.D, {
                tag: "div",
                className: rk.kG,
                "aria-expanded": r,
                "aria-controls": a,
                "aria-label": eA.intl.formatToPlainString(ek.default["KE1KI+"], { step: c }),
                onClick: s,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: x,
                        color: p,
                        className: g,
                        children: (0, u.jsx)(il, { text: c, variant: x, prose: !0 }),
                    }),
                    (0, u.jsx)(y, { size: "xs", color: "currentColor", className: rk.Ue }),
                ],
            }),
            (0, u.jsxs)("div", {
                id: a,
                hidden: !r,
                "data-conjure-entrance": !0,
                className: rk.yJ,
                children: [
                    f.map((e, t) => {
                        let r = n.detailDrivenBy[t],
                            i = n.detailError[t] ?? null;
                        return (0, u.jsxs)(
                            "div",
                            {
                                className: rk.l6,
                                children: [
                                    (0, u.jsx)(k.E, {
                                        tag: "div",
                                        variant: v,
                                        color: l && h ? "none" : "text-muted",
                                        selectable: !0,
                                        className: d()({ [ir.Hz]: l && h }),
                                        children: (0, u.jsx)(il, { text: e, variant: v }),
                                    }),
                                    null != r ? (0, u.jsx)(r3, { userId: r }) : null,
                                    null != i
                                        ? (0, u.jsx)(nc.m, {
                                              text: i,
                                              ariaHidden: !0,
                                              children: (0, u.jsx)("span", {
                                                  className: rk.n9,
                                                  role: "img",
                                                  "aria-label": i,
                                                  children: (0, u.jsx)(rI.WarningIcon, {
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
                              className: rk.y8,
                              children: b.map((e) => (0, u.jsx)(is, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && j.length > 0 ? (0, u.jsx)(rY, { projectId: t, attachments: j, compact: !0 }) : null,
                ],
            }),
        ],
    });
}
function ia() {}
function is(e) {
    let { projectId: t, screenshotId: n } = e,
        [l, r] = o.useState(null),
        [i, a] = o.useState(!1);
    o.useEffect(() => {
        let e = !1;
        return (
            (0, eK.aF)(t, n).then(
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
    let s = eA.intl.string(ek.default["5kjnI/"]),
        c = o.useCallback(() => {
            (0, eK.aF)(t, n).then((e) => {
                (0, rS.R)({
                    items: [{ type: "IMAGE", url: e, alt: s }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, ia);
        }, [t, n, s]);
    return i ? null : (0, u.jsx)(rC.n, { name: s, thumbSrc: l, ariaLabel: s, onClick: c, onThumbError: () => a(!0) });
}
var iu = n(895253);
function io(e) {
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
            (0, u.jsx)("path", { fill: "currentColor", d: iu.fy }),
            (0, u.jsx)("path", { fill: "currentColor", d: iu.tE, className: d()(rk.Z$, rk.KH) }),
            (0, u.jsx)("path", { fill: "currentColor", d: iu.tW, className: d()(rk.Z$, rk.Q_) }),
        ],
    });
}
function ic(e) {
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
        c = (0, rg.SY)(n),
        d = (0, rb.Q7)(eA.intl.string(ek.default.uk6jhJ), o),
        f = r ? void 0 : i,
        m = null != f ? (0, rj.nY)(f) : null != c ? (0, rg.WQ)(c) : (l ?? eA.intl.string(ek.default.t8skVB)),
        h = n.length > 1 || n.some((e) => e.detail.length > 0 || e.screenshots.length > 0 || e.attachments.length > 0);
    return (0, u.jsx)(rA, {
        glyph: (0, u.jsx)(rv.u, {
            asset: (0, u.jsx)(io, { size: 32 }),
            assetSize: 32,
            title: d.title,
            body: d.body,
            position: "left",
            children: (0, u.jsx)("span", { className: rk.nC, children: (0, u.jsx)(io, {}) }),
        }),
        line: m,
        anchor: !0,
        live: r,
        settled: null != f || (!r && s),
        connectsDown: a,
        detail: h
            ? (0, u.jsx)("ol", {
                  className: rk.dO,
                  children: n.map((e) => (0, u.jsx)(ii, { projectId: t, node: e, active: r && e === c }, e.id)),
              })
            : void 0,
    });
}
var id = n(643278),
    im = n(138212);
function ih(e) {
    let { title: t, trailing: n, children: l, className: r, headerClassName: i, headerButtonProps: a, ...s } = e,
        o = d()(im.wx, null != n && im.o5, i),
        c = (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(k.E, { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: t }),
                n,
            ],
        });
    return (0, u.jsxs)("section", {
        className: d()(im.Nr, r),
        ...s,
        children: [
            null != a
                ? (0, u.jsx)(nX.D, { className: o, ...a, children: c })
                : (0, u.jsx)("header", { className: o, children: c }),
            l,
        ],
    });
}
var ip = n(148590);
function ig(e) {
    let { children: t } = e;
    return (0, u.jsx)(k.E, { variant: "body-sm/medium", color: "text-subtle", tag: "span", children: t });
}
function ix(e) {
    let { title: t, meta: n, superseded: l = !1, bodyClassName: r, beforeBody: i, children: a, ...s } = e,
        c = o.useId(),
        [f, m] = o.useState(!l),
        [h, p] = o.useState(l);
    h !== l && (p(l), m(!l));
    let g = o.useCallback(() => m((e) => !e), []),
        x = null != n || l;
    return (0, u.jsxs)(ih, {
        ...s,
        title: t,
        trailing: x
            ? (0, u.jsxs)("span", {
                  className: ip.ZY,
                  children: [
                      n,
                      l
                          ? (0, u.jsx)(nm.ChevronSmallRightIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: d()(ip.vg, f && ip.aD),
                            })
                          : null,
                  ],
              })
            : void 0,
        headerClassName: d()(l && ip.y6, !f && ip.RG),
        headerButtonProps: l ? { onClick: g, "aria-expanded": f, "aria-controls": c } : void 0,
        "data-superseded": l ? "true" : void 0,
        children: [
            i,
            (0, u.jsx)("div", {
                id: c,
                className: d()(l && ip.PH, !f && ip.yB),
                inert: !f,
                children: (0, u.jsx)("div", {
                    className: ip.p7,
                    children: (0, u.jsx)("div", { className: r, children: a }),
                }),
            }),
        ],
    });
}
var iv = n(883646);
let ib = [];
function ij(e) {
    let { status: t } = e;
    return (0, u.jsxs)("span", {
        className: d()(iv.xL, {
            [iv.Vb]: "in_progress" === t,
            [iv.cT]: "completed" === t,
            [iv.GZ]: "unfinished" === t,
        }),
        role: "img",
        "aria-label": (function (e) {
            switch (e) {
                case "completed":
                    return eA.intl.string(ek.default.KvBdun);
                case "in_progress":
                    return eA.intl.string(ek.default["m5G9+S"]);
                case "unfinished":
                    return eA.intl.string(ek.default.lRpwhD);
                default:
                    return eA.intl.string(ek.default.sPGeWi);
            }
        })(t),
        children: [
            (0, u.jsx)(tn.y, {
                type: tn.y.Type.SPINNING_CIRCLE_SIMPLE,
                className: iv.Qd,
                itemClassName: iv.xB,
                "aria-hidden": !0,
            }),
            (0, u.jsx)("svg", {
                className: iv.L5,
                viewBox: "0 0 10.1668 10.1668",
                "aria-hidden": !0,
                focusable: "false",
                children: (0, u.jsx)("path", { className: iv.Gr, d: "M1 5.52L3.92 9.17L9.17 1" }),
            }),
        ],
    });
}
function iy(e) {
    let { agents: t, active: n } = e,
        l = o.useMemo(() => (n ? t : ib), [n, t]),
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
        className: iv.X6,
        "data-shown": n && f ? "true" : void 0,
        "aria-hidden": !0,
        children: [
            p.map((e) => {
                let { key: t, mark: n, name: l, task: i } = e,
                    { Illocon: a } = n;
                return (0, u.jsx)(
                    rv.u,
                    {
                        asset: (0, u.jsx)(a, { size: 32, alt: "", ariaHidden: !0 }),
                        assetSize: 32,
                        title: l,
                        body: i,
                        position: "top",
                        children: (0, u.jsx)("span", {
                            className: iv.MA,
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
                      className: iv.qA,
                      children: `+${g}`,
                  })
                : null,
        ],
    });
}
function iw(e) {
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
            ((t = (r ?? ib).map((e) => `${e.key}\0${e.todoId ?? ""}\0${e.name}\0${e.task}`).join("\x1f")),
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
                    })(r ?? ib),
                [t],
            ));
    return (0, u.jsxs)("ul", {
        className: iv.p_,
        children: [
            n.map((e) => {
                var t;
                let n = ((t = e.status), "completed" === t || i ? t : "unfinished");
                return (0, u.jsxs)(
                    "li",
                    {
                        className: d()(iv.AS, { [iv.J1]: "completed" === n }),
                        "data-arriving": a.has(e.id) ? "true" : void 0,
                        children: [
                            (0, u.jsx)(ij, { status: n }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/medium",
                                color: "in_progress" === n || "pending" === n ? "text-default" : "text-subtle",
                                tag: "span",
                                className: iv.iV,
                                selectable: !0,
                                children: (0, u.jsx)("span", {
                                    className: iv.Qq,
                                    children:
                                        "in_progress" === n && null != e.activeForm && "" !== e.activeForm
                                            ? e.activeForm
                                            : e.text,
                                }),
                            }),
                            (0, u.jsx)(iy, { agents: s.get(e.id) ?? ib, active: "completed" !== n }),
                        ],
                    },
                    e.id,
                );
            }),
            null != l
                ? (0, u.jsxs)("li", {
                      className: iv.AS,
                      "data-provisional": !0,
                      children: [
                          (0, u.jsx)(ij, { status: "pending" }),
                          (0, u.jsx)(k.E, {
                              variant: "body-sm/medium",
                              color: "text-muted",
                              tag: "span",
                              className: iv.iV,
                              selectable: !0,
                              children: (0, u.jsx)("span", { className: iv.Qq, children: l }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function ik(e) {
    let { todos: t, provisional: n, agents: l, announceProgress: r = !0, live: i = !0, superseded: a = !1 } = e,
        { completed: s, total: o } = { completed: t.filter((e) => "completed" === e.status).length, total: t.length };
    if (0 === o) return null;
    let c = eA.intl.formatToPlainString(ek.default["P/I+JW"], { completed: s, total: o }),
        d = eA.intl.formatToPlainString(ek.default["7tzwKB"], { completed: s, total: o });
    return (0, u.jsx)(ix, {
        title: eA.intl.string(ek.default.RtzECX),
        meta: (0, u.jsx)(ig, { children: c }),
        superseded: a,
        className: iv.Nr,
        bodyClassName: iv.rf,
        beforeBody: r && !a ? (0, u.jsx)(ty.A, { role: "status", "aria-live": "polite", children: d }) : null,
        "data-conjure-todo-card": !0,
        children: (0, u.jsx)(iw, { todos: t, provisional: n, agents: l, live: i }),
    });
}
var iA = n(903847);
function iI(e) {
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
              className: iA.qd,
              "data-placement": f,
              "data-conjure-floating-activity": !0,
              children: [
                  (0, u.jsxs)("div", {
                      className: d()(iA.vK, { [iA.ho]: g && c, [iA.ET]: !c }),
                      children: [
                          null == s
                              ? (0, u.jsx)("ol", {
                                    className: d()(iA.Rk, rk.pj),
                                    "data-live": "true",
                                    children: (0, u.jsx)(rA, {
                                        glyph: (0, u.jsx)(io, {}),
                                        line: t,
                                        live: !0,
                                        settled: !1,
                                    }),
                                })
                              : (0, u.jsx)(nX.D, {
                                    className: iA.pZ,
                                    onClick: s,
                                    "aria-label": eA.intl.string(ek.default.hEK6qu),
                                    children: (0, u.jsx)("ol", {
                                        className: d()(iA.Rk, rk.pj),
                                        "data-live": "true",
                                        children: (0, u.jsx)(rA, {
                                            glyph: (0, u.jsx)(io, {}),
                                            line: t,
                                            live: !0,
                                            settled: !1,
                                        }),
                                    }),
                                }),
                          N
                              ? (0, u.jsx)(nc.m, {
                                    text: eA.intl.string(ek.default.RtzECX),
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(nX.D, {
                                        className: iA.BO,
                                        onClick: E,
                                        "aria-expanded": v,
                                        "aria-label": eA.intl.string(ek.default.RtzECX),
                                        children: (0, u.jsx)(id.ClipboardListIcon, {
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
                            className: d()(iA.vB, { [iA.pg]: v && A, [iA.ui]: !v }),
                            children: (0, u.jsx)(ik, {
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
let iS = new Map(),
    iC = (0, E.D)(() => ({ byMessageKey: {} }));
function iN(e, t) {
    let { [e]: n, ...l } = iC.getState().byMessageKey;
    iC.setState({ byMessageKey: null == t ? l : { ...l, [e]: t } });
}
var iE = n(195880),
    i_ = n(287111),
    iM = n(16619);
function iP(e) {
    let t = (0, iM.qh)("ConjureClarificationProjectPicker");
    return o.useMemo(
        () =>
            t
                .filter((t) => t.projectId !== e)
                .map((e) => ({ projectId: e.projectId, name: e.name, serverName: e.guildName })),
        [t, e],
    );
}
var iR = n(337232);
let iT = new Map(),
    iL = new Set(),
    iD = !1;
function iF() {
    for (let e of iL) e();
}
function iO(e) {
    let t = iT.get(e);
    null != t && (clearTimeout(t.timer), iT.delete(e), iF());
}
function iq(e) {
    let t = e.projectId;
    if (null == t) return;
    let n = "number" == typeof e.nonce ? e.nonce : null;
    for (let e of [...iT.values()]) {
        if (e.callerProjectId === t) {
            "connecting" === e.phase
                ? iO(e.callerProjectId)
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
                                              ? iO(t.callerProjectId)
                                              : ((t.phase = "connecting"), iF()));
                                      ((t.publishInFlight = !0),
                                          (t.phase = "publishing"),
                                          clearTimeout(t.timer),
                                          (t.timer = setTimeout(() => iO(t.callerProjectId), 36e4)),
                                          iF());
                                      try {
                                          n = await Promise.all(
                                              l.map(async (e) => ({
                                                  targetId: e.projectId,
                                                  outcome: await (0, iR.p6)(e.projectId, t.callerProjectId),
                                              })),
                                          );
                                      } catch {
                                          if (iT.get(t.callerProjectId) !== t) return;
                                          ((t.publishInFlight = !1), (t.phase = "publish_failed"), iF());
                                          return;
                                      }
                                      if (iT.get(t.callerProjectId) !== t) return;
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
                                          return 0 === n.length ? void e(t) : ((t.phase = "updating"), void iF());
                                      }
                                      if (n.some((e) => "failed" === e.outcome)) {
                                          ((t.phase = "publish_failed"), iF());
                                          return;
                                      }
                                      t.callerSettledAfterBuild
                                          ? iO(t.callerProjectId)
                                          : ((t.phase = "connecting"), iF());
                                  })(e)
                                : ((e.phase = "connecting"), iF())));
                })(e, t));
    }
}
function iG(e) {
    let t = iT.get(e);
    return null == t ? null : { phase: t.phase, targetNames: t.targets.map((e) => e.name) };
}
var iU = n(515883);
function i$(e) {
    let { projectId: t } = e,
        n = (function (e) {
            let [t, n] = o.useState(() => iG(e));
            return (
                o.useEffect(() => {
                    function t() {
                        n(iG(e));
                    }
                    return (
                        t(),
                        iL.add(t),
                        () => {
                            iL.delete(t);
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
                return eA.intl.formatToPlainString(ek.default.OMUkXO, { names: t });
            case "publishing":
                return eA.intl.formatToPlainString(ek.default.sKTdqC, { names: t });
            case "connecting":
                return eA.intl.string(ek.default.DP2PAp);
            case "publish_failed":
                return eA.intl.formatToPlainString(ek.default.lIpyky, { names: t });
        }
    })(n);
    return "publish_failed" === n.phase
        ? (0, u.jsx)("div", {
              className: iU.lm,
              children: (0, u.jsx)(rm.w, { type: "warning", role: "alert", message: l }),
          })
        : (0, u.jsxs)("div", {
              className: iU.Io,
              role: "status",
              "aria-live": "polite",
              "data-conjure-app-build-progress": n.phase,
              children: [
                  (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE, className: iU.u1 }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-sm/medium",
                      color: "text-default",
                      className: iU.Pf,
                      children: l,
                  }),
                  (0, u.jsx)(nd.K, {
                      icon: rh.XSmallIcon,
                      size: "sm",
                      variant: "icon-only",
                      "aria-label": eA.intl.string(ek.default.KQUuAZ),
                      onClick: () => {
                          iO(t);
                      },
                  }),
              ],
          });
}
var iB = n(890497),
    iz = n(103557),
    iK = n(331322),
    iW = n(150934),
    iH = n(123292),
    iV = n(845079),
    iX = n(29073),
    iY = n(590077);
function iZ(e) {
    var t, n, l, r, i, a;
    let { projectId: s, request: c, canSend: f, onDismiss: h, onSent: p } = e,
        g = (function (e, t, n, l, r) {
            let i = iP(e),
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
                    [eZ.Ay],
                    () => Object.fromEntries(S.map((e) => [e.projectId, eZ.Ay.getProject(e.projectId) ?? null])),
                    [S],
                ),
                N = (0, m.cf)(
                    [tr.A],
                    () => Object.fromEntries(S.map((e) => [e.projectId, tr.A.getPublishStatus(e.projectId)])),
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
                                  if (null == t || !(0, eZ.jf)(t)) return !1;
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
                                    (iD ||
                                        ((iD = !0),
                                        ta.h.subscribe("CONJURE_TURN_SETTLED", iq),
                                        ta.h.subscribe("CONJURE_TURN_NOTIFICATION", iq),
                                        ta.h.subscribe("CONJURE_CHAT_TURN_FINISHED", iq)),
                                        iO(e));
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
                                        timer: setTimeout(() => iO(e), 6e5),
                                    };
                                    (iT.set(e, i), iF());
                                })(
                                    e,
                                    t.map((e) => e.target),
                                    { publishAfterUpdate: r, ...(r ? { publishProjectIds: l } : {}) },
                                ),
                                    (0, i_.RQ)(
                                        e,
                                        (function (e) {
                                            let t = new Map();
                                            for (let { target: n, prompt: l } of e) t.set(l, [...(t.get(l) ?? []), n]);
                                            return Array.from(t, (e) => {
                                                let [t, n] = e,
                                                    l = n
                                                        .map((e) =>
                                                            eA.intl.formatToPlainString(ek.default.tcDZw9, {
                                                                name: e.name,
                                                                projectId: e.projectId,
                                                            }),
                                                        )
                                                        .join(", "),
                                                    r = eA.intl.formatToPlainString(ek.default.jZlNst, { targets: l });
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
                        ((t = eZ.Ay.getProject(e)?.name ?? e),
                        (n = eA.intl.formatToPlainString(ek.default.ScoZLp, { name: t, projectId: e })),
                        `${L}

${n}`);
                    Promise.allSettled(
                        S.map((e) => {
                            let t = j.current.get(e.projectId);
                            return (
                                t?.content !== l &&
                                    ((t = { content: l, nonce: (0, iE.m)() }), j.current.set(e.projectId, t)),
                                (0, iR.so)(e.projectId, l, t.nonce)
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
                      ? eA.intl.formatToPlainString(ek.default["7QrosO"], { name: t[0].name })
                      : t.length > 1
                        ? eA.intl.formatToPlainString(ek.default["xFr/Q+"], { count: t.length })
                        : n),
        E =
            null == p
                ? 1 === (l = g.targets).length
                    ? eA.intl.formatToPlainString(ek.default["6HM3q+"], { name: l[0].name })
                    : l.length > 1
                      ? eA.intl.string(ek.default["8uZLia"])
                      : null
                : null;
    return (0, u.jsxs)("section", {
        className: d()(iX.nd, iX.jx),
        "aria-labelledby": C,
        "data-conjure-app-build-request": c.id,
        children: [
            (0, u.jsxs)("div", {
                className: iX.wx,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        id: C,
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: iX.TK,
                        children: N,
                    }),
                    (0, u.jsx)(nd.K, {
                        icon: rh.XSmallIcon,
                        size: "sm",
                        variant: "icon-only",
                        onClick: g.dismiss,
                        "aria-label": eA.intl.string(ek.default.KQUuAZ),
                    }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: iY.rf,
                children: [
                    y
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  0 === S.length
                                      ? (0, u.jsx)(k.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: eA.intl.string(ek.default.TbbzW5),
                                        })
                                      : (0, u.jsx)(iB.Z, {
                                            label: eA.intl.string(ek.default["29gr8j"]),
                                            placeholder: eA.intl.string(ek.default.twlOb6),
                                            options: S,
                                            selectionMode: "multiple",
                                            wrapTags: !0,
                                            value: [...g.targetIds],
                                            onSelectionChange: g.setTargetIds,
                                            disabled: g.sending,
                                            maxOptionsVisible: 4,
                                            fullWidth: !0,
                                        }),
                                  (0, u.jsx)(iz.f, {
                                      label: eA.intl.string(ek.default.XZNsDA),
                                      value: g.prompt,
                                      onChange: g.setPrompt,
                                      maxLength: 4e3,
                                      disabled: g.sending,
                                      autosize: !0,
                                      rows: 3,
                                      maxRows: 8,
                                      error: g.failed ? eA.intl.string(ek.default.kMZz8G) : null,
                                  }),
                              ],
                          })
                        : (0, u.jsxs)(iK.B, {
                              gap: 10,
                              children: [
                                  (0, u.jsx)("div", {
                                      className: iY.zV,
                                      children: g.targets.map((e) => {
                                          let t = g.targetProjects[e.projectId];
                                          return (0, u.jsxs)(
                                              "div",
                                              {
                                                  className: iY.qH,
                                                  children: [
                                                      null != t
                                                          ? (0, u.jsx)(iV.A, { project: t, size: "header" })
                                                          : (0, u.jsx)("span", {
                                                                className: iY.Pz,
                                                                children: (0, u.jsx)(x.AppsIcon, {
                                                                    size: "xxs",
                                                                    color: tb.A.colors.INTERACTIVE_ICON_DEFAULT,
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
                                  (0, u.jsx)(iW.S, {
                                      label:
                                          1 === (r = g.driftTargets).length
                                              ? eA.intl.formatToPlainString(ek.default.lOHlck, { name: r[0].name })
                                              : eA.intl.string(ek.default["6rbn4J"]),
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
                                                    ? eA.intl.formatToPlainString(ek.default.am3RPD, {
                                                          name: i[0].name,
                                                      })
                                                    : eA.intl.string(ek.default.PpgWc1),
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
                className: iX.qr,
                children: [
                    v
                        ? (0, u.jsx)(iH.Q, {
                              variant: "secondary",
                              textVariant: "body-sm/medium",
                              text: y
                                  ? eA.intl.string(ek.default["h/6q4B"])
                                  : ((a = g.targets),
                                    eA.intl.string(1 === a.length ? ek.default.Yj0oT9 : ek.default.hGUZMk)),
                              disabled: g.sending,
                              onClick: () => j((e) => !e),
                          })
                        : null,
                    (0, u.jsx)("div", {
                        className: iX.zt,
                        children: (0, u.jsx)(A.$, {
                            variant: "primary",
                            size: "sm",
                            text:
                                g.targets.length > 0
                                    ? eA.intl.string(ek.default.huArw2)
                                    : eA.intl.string(ek.default.gG4j6o),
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
var iQ = n(47167),
    iJ = n(994500),
    i0 = n(360047);
function i1(e, t, n) {
    let l = n[0]?.id;
    return null == l
        ? null
        : !0 === t.link
          ? { target: l, caller: e, key: `${l}:${e}` }
          : "incoming" === t.link
            ? { target: e, caller: l, key: `${e}:${l}` }
            : null;
}
function i2(e) {
    return 0 === e.options.length && null == e.input;
}
function i4(e) {
    return !1 !== e.allow_custom && !0 !== e.link && "incoming" !== e.link;
}
function i5(e, t, n) {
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
function i3(e, t) {
    return e.questions
        .map((e, n) => ({ question: e, index: n, answer: t[e.id] }))
        .filter((e) => null != e.answer && "" !== e.answer.text.trim())
        .map((e) => {
            let { question: t, index: n, answer: l } = e;
            return `${n + 1}. ${t.question} \u{2192} ${l.text.trim()}`;
        })
        .join("\n");
}
function i6(e, t, n, l) {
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
let i7 = {
    [e1.rbe.GUILD_TEXT]: "text",
    [e1.rbe.GUILD_VOICE]: "voice",
    [e1.rbe.GUILD_CATEGORY]: "category",
    [e1.rbe.GUILD_ANNOUNCEMENT]: "announcement",
    [e1.rbe.GUILD_STAGE_VOICE]: "stage",
    [e1.rbe.GUILD_FORUM]: "forum",
    [e1.rbe.GUILD_MEDIA]: "media",
};
function i8(e, t, n, l) {
    return t.slice(0, 10).map((t) => ({
        id: t,
        name: n(t) ?? l.find((e) => e.id === t)?.name ?? t,
        ...(function (e, t) {
            if ("channel" === e) {
                var n;
                let l = null == (n = t3.A.getChannel(t)?.type) ? void 0 : i7[n];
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
let i9 = { channel: "#", role: "@", user: "@", project: "", server: "" },
    ae = {
        channel: [ek.default["9+dfPT"], ek.default.pGSJqE],
        role: [ek.default["2VkCoD"], ek.default.c8YlX8],
        user: [ek.default.GZIAxl, ek.default["4bptbQ"]],
        project: [ek.default.twlOb6, ek.default.twlOb6],
        server: [ek.default.ZWXDeI, ek.default.ZWXDeI],
    };
function at(e, t, n) {
    return "channel" === e && "category" === n
        ? eA.intl.string(t ? ek.default.PGwenO : ek.default["8sgO6Y"])
        : eA.intl.string(ae[e][+!!t]);
}
var an = n(658675),
    al = n(22231),
    ar = n(900797),
    ai = n(762026),
    aa = n(377626);
function as(e) {
    let { flow: t, play: n } = e;
    return (0, u.jsxs)("span", {
        className: aa.M3,
        "aria-hidden": !0,
        children: [
            (0, u.jsx)("span", { className: aa.n8 }),
            "gets" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: aa.xk,
                      children: (0, u.jsx)(nf.ChevronSmallLeftIcon, { size: "xxs", color: tb.A.colors.ICON_MUTED }),
                  })
                : null,
            "sends" === t || "both" === t
                ? (0, u.jsx)("span", {
                      className: aa.WO,
                      children: (0, u.jsx)(nm.ChevronSmallRightIcon, { size: "xxs", color: tb.A.colors.ICON_MUTED }),
                  })
                : null,
            null != t ? (0, u.jsx)("span", { className: aa.xA, "data-flow": t }, n) : null,
        ],
    });
}
var au = n(900276);
function ao(e) {
    let { name: t, project: n } = e;
    return (0, u.jsxs)("div", {
        className: au.yA,
        children: [
            null != n
                ? (0, u.jsx)(iV.A, { project: n, size: "header" })
                : (0, u.jsx)("div", {
                      className: au.Pz,
                      children: (0, u.jsx)(x.AppsIcon, { size: "xxs", color: tb.A.colors.INTERACTIVE_ICON_DEFAULT }),
                  }),
            (0, u.jsx)(k.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t }),
        ],
    });
}
function ac(e) {
    let { caller: t, target: n, callerProject: l, targetProject: r, flow: i } = e,
        [a, s] = o.useState(0);
    return (0, u.jsxs)("div", {
        className: au.wx,
        role: "img",
        "aria-label": (0, ai.XK)({ caller: t, target: n }, i),
        onMouseEnter: () => s((e) => e + 1),
        children: [
            (0, u.jsx)(ao, { name: t, project: l }),
            (0, u.jsx)(as, { flow: i, play: a }),
            (0, u.jsx)(ao, { name: n, project: r }),
        ],
    });
}
var ad = n(985965),
    af = n(831819);
function am(e) {
    let { link: t } = e;
    return (0, u.jsx)("div", {
        className: af.N,
        children: (0, u.jsxs)(iK.B, {
            gap: 4,
            children: [
                (0, u.jsx)(ac, {
                    caller: t.sides.caller,
                    target: t.sides.target,
                    callerProject: t.callerProject,
                    targetProject: t.targetProject,
                    flow: t.flow,
                }),
                null != t.purpose ? (0, u.jsx)(ad.A, { purpose: t.purpose }) : null,
            ],
        }),
    });
}
var ah = n(155078);
function ap(e) {
    return !0 === e.upload || e.options.some((e) => null != e.image);
}
let ag = [];
function ax(e) {
    return !0 !== e.upload
        ? null
        : 0 === e.options.length
          ? eA.intl.string(ek.default.ZZ641e)
          : eA.intl.string(1 === e.options.length ? ek.default["2g3gk9"] : ek.default.dkzChE);
}
let av = {};
function ab(e) {
    return e?.kind === "image" || (e?.kind === "multi" && null != e.attachment);
}
function aj(e, t) {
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
var ay = n(682163),
    aw = n(300344),
    ak = n(614733),
    aA = n(904363),
    aI = n(950902),
    aS = n(136722),
    aC = n(778858),
    aN = n(808728),
    aE = n(696451),
    a_ = n(488926),
    aM = n(426035),
    aP = n(246338);
let aR = aS.kg(e1.xBc.VIEW_CHANNEL, e1.xBc.SEND_MESSAGES);
var aT = n(384017);
function aL(e) {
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
        return i8(n.input ?? "channel", e, (e) => o.find((t) => t.value === e)?.label, l);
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
        className: aT.YX,
        "data-conjure-clarification-picker": n.input,
        children: m
            ? (0, u.jsx)(iB.Z, {
                  ...g,
                  selectionMode: "multiple",
                  wrapTags: !0,
                  value: h,
                  onSelectionChange: (e) => i(p(e), t),
              })
            : (0, u.jsx)(iB.Z, {
                  ...g,
                  selectionMode: "single",
                  clearable: !0,
                  value: h[0] ?? null,
                  onSelectionChange: (e) => i(null == e ? [] : p([e]), t),
              }),
    });
}
function aD(e) {
    let { projectId: t, guildId: n, fallback: l, ...r } = e,
        i = (0, aw.A)(n, r.question.channel_filter);
    return (!(function (e) {
        let t,
            n,
            { projectId: l, guildId: r, question: i, value: a, disabled: s, onChange: u } = e,
            c =
                ((t = null != r && "channel" === i.input && "safety_alerts_channel" === i.default),
                (n = (0, m.bG)(
                    [eZ.Ay],
                    () => {
                        let e = t ? eZ.Ay.getProject(l) : null;
                        return null == e ? null : (0, aM.ug)(e);
                    },
                    [l, t],
                )),
                o.useEffect(() => {
                    null == r || null == n || aE.Ay.isMember(r, n) || aC.A.requestMembersById(r, [n]);
                }, [r, n]),
                (0, m.bG)(
                    [aN.A, aE.Ay, eX.A],
                    () => {
                        if (!t || null == r) return null;
                        let e = eX.A.getGuild(r)?.safetyAlertsChannelId,
                            l = aN.A.getChannels(r);
                        if (null == e || null == l) return null;
                        let a = (0, aP.Lp)(l, i.channel_filter).find((t) => t.id === e);
                        if (null == a) return null;
                        if (null != n && aE.Ay.isMember(r, n))
                            return a_.$3({ permission: aR, user: n, context: a }) ? a : null;
                        let s = a.permissionOverwrites[r]?.deny ?? aS.BY;
                        return aS.X8(s, aR) ? null : a;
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
                            u(((e = []), i8("channel", [c.id], () => (0, iQ.m1)(c, r4.default, iJ.A), e)), r));
                    }
                    return;
                }
                1 !== a.length || a[0].id !== d.current ? (f.current = !0) : null == c && ((f.current = !0), u([], r));
            }
        }, [c, s, r, u, a]);
    })({ projectId: t, guildId: n, ...r }),
    null == i)
        ? l
        : (0, u.jsx)(aL, {
              ...r,
              guildId: n,
              options: i,
              placeholder: at("channel", !0 === r.question.multi_select, r.question.channel_filter),
          });
}
function aF(e) {
    let { guildId: t, ...n } = e,
        l = (0, aA.A)(t);
    return (0, u.jsx)(aL, { ...n, guildId: t, options: l, placeholder: at("role", !0 === n.question.multi_select) });
}
function aO(e) {
    let { guildId: t, ...n } = e,
        { options: l, onQueryChange: r, matchSorterOptions: i } = (0, ak.A)(t);
    return (0, u.jsx)(aL, {
        ...n,
        guildId: t,
        options: l,
        onQueryChange: r,
        matchSorterOptions: i,
        placeholder: at("user", !0 === n.question.multi_select),
    });
}
function aq(e) {
    let { projectId: t, fallback: n, ...l } = e,
        r = iP(t),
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
    return 0 === i.length ? n : (0, u.jsx)(aL, { ...l, options: i, placeholder: at("project", !1) });
}
function aG(e) {
    let t = e.target;
    (0, lS.vq)(t, HTMLInputElement) && requestAnimationFrame(() => t.select());
}
function aU(e) {
    let { fallback: t, ...n } = e,
        l = (0, iM.z9)("ConjureClarificationEntityPicker"),
        r = o.useMemo(
            () =>
                l.map((e) => ({
                    id: `conjure-target-${e.id}`,
                    value: e.id,
                    label: e.name,
                    leading: (0, u.jsx)(ay.Ay, { guild: e, size: ay.Ay.Sizes.MINI, active: !0 }),
                })),
            [l],
        );
    return 0 === r.length
        ? t
        : (0, u.jsx)("div", {
              onFocus: aG,
              onMouseUp: aG,
              children: (0, u.jsx)(aL, { ...n, options: r, placeholder: at("server", !1) }),
          });
}
function a$(e) {
    let { projectId: t, fallback: n = null, ...l } = e,
        r = (0, aI.Tj)(t, !0);
    if ("project" === l.question.input) return (0, u.jsx)(aq, { projectId: t, fallback: n, ...l }, l.question.id);
    if ("server" === l.question.input) return (0, u.jsx)(aU, { fallback: n, ...l }, l.question.id);
    if (null == r) return n;
    switch (l.question.input) {
        case "channel":
            return (0, u.jsx)(aD, { projectId: t, guildId: r, fallback: n, ...l }, l.question.id);
        case "role":
            return (0, u.jsx)(aF, { guildId: r, ...l }, l.question.id);
        case "user":
            return (0, u.jsx)(aO, { guildId: r, ...l }, l.question.id);
        default:
            return n;
    }
}
var aB = n(87221),
    az = n(771871),
    aK = n(26430),
    aW = n(173936),
    aH = n(95477),
    aV = n(490707),
    aX = n(907702);
function aY(e) {
    let { projectId: t, attachmentId: n, alt: l, onMeasured: r } = e,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, n),
        [c, f] = o.useState(null),
        m = null != i && c === i;
    return a
        ? (0, u.jsxs)("span", {
              className: d()(aX.Gt, aX.b6),
              children: [
                  (0, u.jsx)(aB.ImageWarningIcon, { size: "md", color: "currentColor" }),
                  (0, u.jsx)(k.E, {
                      tag: "span",
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: eA.intl.string(ek.default.lhgD88),
                  }),
              ],
          })
        : (0, u.jsx)("span", {
              className: d()(aX.Gt, { [aX.iP]: !m }),
              children:
                  null != i
                      ? (0, u.jsx)("img", {
                            src: i,
                            alt: l,
                            className: aX.Sl,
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
function aZ(e) {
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
        x = eA.intl.formatToPlainString(ek.default.JGjZMs, { answer: r.label });
    return (0, u.jsxs)("div", {
        className: d()(aX.Vs, { [aX.Q9]: a, [aX.RX]: s }),
        "data-conjure-clarification-option": r.id,
        children: [
            (0, u.jsxs)(nX.D, {
                className: d()(aX.Up, { [aX.XF]: null != r.image }),
                "data-conjure-image-option-pick": !0,
                onClick: s ? (null != r.image ? () => m(r) : void 0) : () => f(r),
                onKeyDown: (e) => {
                    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                    let t = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
                    null != t && (e.preventDefault(), h(r, t));
                },
                role: i ? "checkbox" : "radio",
                "aria-checked": a,
                "aria-label": eA.intl.formatToPlainString(ek.default.AQbxhf, { answer: r.label }),
                "aria-disabled": s,
                tabIndex: o && c ? 0 : -1,
                children: [
                    (0, u.jsxs)("span", {
                        className: aX.$_,
                        children: [
                            null != r.image
                                ? (0, u.jsx)(aY, {
                                      projectId: l,
                                      attachmentId: r.image.attachment_id,
                                      alt: r.label,
                                      onMeasured: p,
                                  })
                                : (0, u.jsx)("span", { className: aX.Gt }),
                            (0, u.jsx)("span", {
                                className: aX.q3,
                                "aria-hidden": !0,
                                children: i
                                    ? (0, u.jsx)(an.P, { checked: a, disabled: s })
                                    : (0, u.jsx)(az.T, { checked: a, disabled: s }),
                            }),
                        ],
                    }),
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: aX.pG,
                        children:
                            "" !== (n = null != (t = r.image?.page_url ?? r.image?.url) ? (0, ah.E)(t) : "")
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
                      className: aX.B4,
                      children: (0, u.jsx)(nc.m, {
                          text: eA.intl.string(ek.default.HQEXJM),
                          children: (0, u.jsx)(nd.K, {
                              icon: lK.TrashIcon,
                              size: "sm",
                              variant: "overlay-secondary",
                              onClick: g,
                              disabled: s,
                              "aria-label": eA.intl.string(ek.default.HQEXJM),
                              tabIndex: o ? 0 : -1,
                          }),
                      }),
                  })
                : null != r.image
                  ? (0, u.jsx)("span", {
                        className: aX.B4,
                        children: (0, u.jsx)(nc.m, {
                            text: eA.intl.string(ek.default["4/eeDD"]),
                            children: (0, u.jsx)(nd.K, {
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
function aQ(e) {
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
                      label: eA.intl.string(ek.default.SUdqCQ),
                      image: { attachment_id: e.attachment.id },
                  });
        }, [s.image]),
        j = o.useCallback(
            (e) => {
                let n = (null == b ? f : [...f, b]).flatMap((e) => (null != e.image ? [{ ...e, image: e.image }] : [])),
                    l = n.findIndex((t) => t.id === e.id);
                l < 0 ||
                    Promise.all(n.map((e) => (0, lM.PK)(t, e.image.attachment_id))).then(
                        (e) => {
                            (0, rS.R)({
                                items: e.map((e, l) => {
                                    let r,
                                        i = p.current.get(n[l].id);
                                    return {
                                        type: "IMAGE",
                                        url: e,
                                        original: e,
                                        alt: n[l].label,
                                        onDownload: (0, rG.B0)(t, n[l].image.attachment_id),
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
        className: aX.Nz,
        "data-conjure-image-options": !0,
        children: [
            0 === f.length && null == b
                ? null
                : (0, u.jsxs)("div", {
                      ref: h,
                      className: d()(aX.fF, "gallery" === m ? aX.nV : aX.nM, { [aX.m3]: c }),
                      role: c ? "group" : "radiogroup",
                      "aria-labelledby": `${n.id}-label`,
                      "data-layout": m,
                      "data-count": f.length,
                      children: [
                          f.map((e) =>
                              (0, u.jsx)(
                                  aZ,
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
                                    aZ,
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
            (0, u.jsx)(aJ, {
                projectId: t,
                own: s,
                disabled: r,
                reachable: i,
                uploadText: eA.intl.string(/\bicons?\b/i.test(n.question) ? ek.default.qU4WN6 : ek.default.cbMDDB),
            }),
        ],
    });
}
function aJ(e) {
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
        className: aX.ZV,
        "data-conjure-own-image-actions": !0,
        children: [
            (0, u.jsxs)("div", {
                className: aX.QJ,
                children: [
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        size: "sm",
                        icon: nk.ImagePlusIcon,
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
                              icon: aW.LinkIcon,
                              text: eA.intl.string(ek.default["1TgOO+"]),
                              disabled: l || "upload" === h,
                              onClick: () => c(!0),
                              tabIndex: m,
                              "data-conjure-own-image-link": !0,
                          }),
                    (0, u.jsx)("input", {
                        ref: a,
                        type: "file",
                        accept: "image/png,image/jpeg,image/gif,image/webp",
                        className: aX.Fg,
                        tabIndex: -1,
                        "aria-hidden": !0,
                        onChange: (e) => {
                            let l = e.currentTarget.files?.[0];
                            ((e.currentTarget.value = ""), null != l && n.onUpload((0, i_.rh)(t, l, l.name, l.type)));
                        },
                    }),
                ],
            }),
            s
                ? (0, u.jsxs)("div", {
                      className: aX.vG,
                      children: [
                          (0, u.jsx)("div", {
                              className: aX.Hs,
                              children: (0, u.jsx)(aH.k, {
                                  label: eA.intl.string(ek.default.yoBuHE),
                                  hideLabel: !0,
                                  placeholder: eA.intl.string(ek.default.AVhvn8),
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
                              className: aX.gd,
                              children: [
                                  (0, u.jsx)(A.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eA.intl.string(ek.default.FbRbeM),
                                      loading: "link" === h,
                                      disabled: l || "" === d.trim(),
                                      onClick: p,
                                      "data-conjure-own-image-link-add": !0,
                                  }),
                                  (0, u.jsx)(iH.Q, {
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      text: eA.intl.string(ek.default.eXZL4X),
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
function a0(e) {
    let { option: t, position: n, disabled: l, onPick: r, reachable: i = !0, selected: a } = e,
        s = o.useId(),
        c = !0 === t.recommended,
        f = null != t.detail && "" !== t.detail;
    return (0, u.jsxs)(nX.D, {
        className: d()(aT.uK, { [aT.ue]: l, [aT.h4]: !0 === a }),
        onClick: l ? void 0 : () => r(t),
        "aria-label": eA.intl.formatToPlainString(c ? ek.default["2p6UFz"] : ek.default.AQbxhf, { answer: t.label }),
        "aria-describedby": f ? s : void 0,
        "aria-disabled": l,
        role: null != a ? "checkbox" : void 0,
        "aria-checked": a,
        tabIndex: i ? 0 : -1,
        "data-conjure-clarification-option": t.id,
        "data-recommended": c ? "true" : void 0,
        children: [
            null != a
                ? (0, u.jsx)("span", { className: aT.dy, children: (0, u.jsx)(an.P, { checked: a, disabled: l }) })
                : (0, u.jsx)("span", { className: aT.Gy, "aria-hidden": !0, children: n }),
            (0, u.jsxs)("span", {
                className: aT.qO,
                children: [
                    (0, u.jsx)("span", {
                        className: aT.l8,
                        children: (0, u.jsx)(k.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "none",
                            className: aT.ed,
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
                      className: aT.rM,
                      children: eA.intl.string(ek.default.zku6r1),
                  })
                : null,
        ],
    });
}
function a1(e) {
    let { projectId: t, question: n, selected: l, disabled: r, reachable: i = !0, onPick: a, own: s } = e,
        o = !0 === n.multi_select;
    return ap(n)
        ? (0, u.jsx)(aQ, { projectId: t, question: n, selectedIds: l, disabled: r, reachable: i, onPick: a, own: s })
        : (0, u.jsx)(u.Fragment, {
              children: n.options.map((e, t) =>
                  (0, u.jsx)(
                      a0,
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
let a2 = [],
    a4 = [];
function a5(e) {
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
        f = !0 === n.multi_select ? eA.intl.string(ek.default.tE8qbz) : ax(n);
    return (0, u.jsxs)("div", {
        className: d()(aT.Ge, aT.x1),
        "data-direction": i,
        "aria-hidden": !0,
        children: [
            null == f
                ? null
                : (0, u.jsx)(k.E, {
                      tag: "div",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: aT.aK,
                      children: f,
                  }),
            (0, u.jsx)(a1, {
                projectId: t,
                question: n,
                selected: r,
                disabled: a,
                onPick: () => void 0,
                reachable: !1,
                own: aj(s, o),
            }),
            !1 === n.allow_custom || (!0 !== n.upload && ap(n))
                ? null
                : (0, u.jsxs)("div", {
                      className: aT.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: aT.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(al.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          null == c ? null : (0, u.jsx)("span", { className: d()(aT.Pu, aT.es), children: c }),
                      ],
                  }),
            !0 === n.upload
                ? (0, u.jsx)("div", {
                      className: aT.$0,
                      children: (0, u.jsx)(iH.Q, {
                          variant: "secondary",
                          textVariant: "body-sm/medium",
                          text: eA.intl.string(ek.default.zxSq2q),
                          disabled: a,
                          tabIndex: -1,
                      }),
                  })
                : null,
        ],
    });
}
function a3(e) {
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
                                let l = i1(e, t, n[t.id] ?? []);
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
                                let l = await (0, i0.LW)(e, t);
                                i((e) => ({ ...e, [n]: l }));
                            } catch {}
                        })(e.target, e.caller, e.key));
            }, [l]);
            let s = (0, m.cf)(
                [eZ.Ay],
                () =>
                    Object.fromEntries(
                        Object.values(l).flatMap((e) => [e.target, e.caller].map((e) => [e, eZ.Ay.getProject(e)])),
                    ),
                [l],
            );
            return {
                builds: av,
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
                                callerHasPreview: null == f || (0, eG._7)(f),
                                callerHostedExternally: !1,
                            },
                            h = t.questions.find((e) => e.id === i);
                        return {
                            sides: m,
                            callerProject: f ?? null,
                            targetProject: s[a.target] ?? null,
                            flow: h?.link_flow ?? u.flow,
                            purpose: (0, ai.xP)(h?.link_purpose ?? u.purpose),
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
        [K, W] = o.useState({ id: z.id, expanded: !1 }),
        H = K.id === z.id && K.expanded,
        [V, X] = o.useState(null),
        Y = c[z.id] ?? "",
        Z = !0 === z.multi_select,
        Q = ap(z),
        J = Z ? eA.intl.string(ek.default.tE8qbz) : ax(z),
        ee = Z
            ? (h[z.id] ?? a2)
            : ((t = a[z.id]), t?.kind === "option" ? [t.optionId] : t?.kind === "multi" ? t.optionIds : ag),
        et = (function (e, t, n) {
            let [l, r] = o.useState({}),
                [i, a] = o.useState({}),
                [s, u] = o.useState({}),
                c = eA.intl.string(ek.default.wTsP5l),
                d = o.useCallback((e) => l[e] ?? null, [l]),
                f = o.useCallback(
                    (e) => null != l[e.id] && (!0 === e.multi_select ? !0 === s[e.id] : ab(t[e.id])),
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
                        if (o) return aj(h, f(s));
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
                                    null != l && (0, lM.Vm)(e, l.attachment.id).catch(() => void 0), { ...n, [d]: t }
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
                                    ((0, lM.Vm)(e, h.attachment.id).catch(() => void 0),
                                    r((e) => {
                                        let { [d]: t, ...n } = e;
                                        return n;
                                    }),
                                    u((e) => ({ ...e, [d]: !1 })),
                                    n((e) => {
                                        if (m || !ab(e[d])) return e;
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
                                                error: { source: "upload", text: eA.intl.string(ek.default["kUw/b1"]) },
                                            }),
                                    ));
                            },
                            onLink: (t) => (
                                p({ busy: "link", error: null }),
                                (0, lM.gm)(e, t).then(
                                    (e) => (v({ attachment: e }), !0),
                                    (e) => (
                                        p({
                                            busy: null,
                                            error: {
                                                source: "link",
                                                text:
                                                    e instanceof Error && "" !== e.message
                                                        ? e.message
                                                        : eA.intl.string(ek.default.l79PMc),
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
        { text: er, phase: ei } = rw(z.question),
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
    let eu = eA.intl.string(H ? eA.t.iTcuma : eA.t.dcl9MQ),
        eo = o.useCallback(
            (e) => {
                null != r &&
                    (function (e, t, n, l, r) {
                        let i = i3(t, n);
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
                                              let r = i1(e, t, [n]);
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
                                              return (0, i0.Ol)(t, n, l);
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
                let t = i5(l, e, B);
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
        ep = o.useCallback(() => {
            U || 0 === B || ec(B - 1, "back");
        }, [U, B, ec]),
        eg = B > 0 && !U,
        ex = o.useCallback(
            (e) => {
                f((e) => ({ ...e, [z.id]: "" }));
                let t = { kind: "option", optionId: e.id, text: e.label };
                Q ? U || s((e) => ({ ...e, [z.id]: t })) : eh(t);
            },
            [U, Q, z.id, eh],
        ),
        ev = o.useCallback(() => {
            (f((e) => ({ ...e, [z.id]: "" })), eh({ kind: "custom", text: eA.intl.string(ek.default.zxSq2q) }));
        }, [z.id, eh]),
        { multiPartFor: eb } = et,
        ej = o.useMemo(() => (Z ? i6(z, ee, Y, eb(z)) : null), [Y, Z, eb, z, ee]),
        ey = g[z.id] ?? a4,
        ew = y(z.id),
        eI = o.useMemo(() => {
            var e, t;
            let n;
            return null != z.input
                ? ((e = z.input),
                  (t = v[z.id]),
                  (n = Y.trim()),
                  {
                      kind: "entities",
                      entities: ey,
                      ...(null == t ? {} : { guildId: t }),
                      ...("" === n ? {} : { custom: n }),
                      text: [
                          ...ey.map((t) => {
                              let n = "channel" === e && "category" === t.channel_type ? "" : i9[e];
                              return t.name.startsWith(n) ? t.name : `${n}${t.name}`;
                          }),
                          ...("" === n ? [] : [n]),
                      ].join(", "),
                  })
                : null;
        }, [Y, v, ey, z.id, z.input]),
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
                        return { kind: "image", attachment: t.attachment, text: eA.intl.string(ek.default.wTsP5l) };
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
                        ? i6(z, [t.optionId], Y)
                        : i6(z, [], Y, t)
            );
        }, [a, Y, z]),
        eM = o.useMemo(
            () =>
                (function (e, t, n) {
                    if (null != e) return "" !== e.text ? e : null;
                    if (null != t) return "" !== t.text ? t : null;
                    let l = n.trim();
                    return "" !== l ? { kind: "custom", text: l } : null;
                })(eI, ej ?? e_, Y),
            [Y, ej, e_, eI],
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
        eO = eM ?? (null == eI && null == ej ? (a[z.id] ?? null) : null),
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
                          return null == i5(e, r, n) && "" === i3(e, r) ? null : r;
                      })(l, a, B)
                    : null,
            [a, l, B, eO],
        ),
        eU = null != eq,
        e$ = (null != eO || eU) && !U,
        eB = B === $ - 1,
        ez = o.useCallback(() => {
            U || (null != eO ? eh(eO) : null != eq && (s(eq), em(eq)));
        }, [em, U, eO, eh, eq]),
        eK = o.useCallback(
            (e) => {
                e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    (0, lS.vq)(e.target, HTMLTextAreaElement) ||
                    (0, lS.vq)(e.target, HTMLInputElement) ||
                    ((!(0, lS.vq)(e.target, HTMLElement) || null == e.target.closest("[data-conjure-image-options]")) &&
                        ("ArrowLeft" === e.key && eg
                            ? (e.preventDefault(), ep())
                            : "ArrowRight" === e.key && e$ && (e.preventDefault(), ez())));
            },
            [eg, e$, ep, ez],
        ),
        eW =
            Q && !0 !== z.upload
                ? null
                : (0, u.jsxs)("div", {
                      className: aT.Xy,
                      children: [
                          (0, u.jsx)("span", {
                              className: aT.Gy,
                              "aria-hidden": !0,
                              children: (0, u.jsx)(al.PencilIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  color: "currentColor",
                              }),
                          }),
                          (0, u.jsx)(lR.y, {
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
                              placeholder: eA.intl.string(i2(z) ? ek.default.yLN1x6 : ek.default["tOC+tn"]),
                              "aria-label": eA.intl.formatToPlainString(ek.default["4JeYPB"], { question: z.question }),
                              disabled: U,
                              rows: 1,
                              className: aT.Pu,
                              "data-conjure-clarification-other": z.id,
                          }),
                      ],
                  });
    return (0, u.jsxs)("section", {
        className: d()(aT.$O, { [aT.fI]: eR && !eL, [aT.Oh]: eL }),
        role: "dialog",
        "aria-label": z.question,
        "data-conjure-clarification": l.id,
        "data-state": U ? "inert" : "open",
        "data-question-expanded": H ? "true" : void 0,
        "data-picker-open": w && !T ? "true" : void 0,
        "data-step": B,
        tabIndex: -1,
        onKeyDown: eK,
        children: [
            (0, u.jsxs)("div", {
                className: aT.rf,
                style: null == P ? void 0 : { height: P.heading + P.rows },
                "data-moving": T ? "" : void 0,
                children: [
                    (0, u.jsxs)("div", {
                        ref: D,
                        className: aT.wx,
                        children: [
                            (0, u.jsx)(k.E, {
                                ref: O,
                                tag: "span",
                                id: `${z.id}-label`,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                selectable: !0,
                                lineClamp: H ? void 0 : 5,
                                className: d()(iX.TK, aT.R_, { [aT.TB]: "exit" === ei, [aT.JU]: "enter" === ei }),
                                children: er,
                            }),
                            es || H
                                ? (0, u.jsx)("div", {
                                      className: iX.Q7,
                                      children: (0, u.jsx)(nc.m, {
                                          text: eu,
                                          children: (0, u.jsx)(nd.K, {
                                              icon: H ? ar.ChevronSmallUpIcon : ry.ChevronSmallDownIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              onClick: () => W({ id: z.id, expanded: !H }),
                                              "aria-label": eu,
                                              "aria-controls": `${z.id}-label`,
                                              "aria-expanded": H,
                                          }),
                                      }),
                                  })
                                : null,
                            null == i
                                ? null
                                : (0, u.jsx)(nX.D, {
                                      className: d()(iX.gb, iX.Q7),
                                      onClick: eF,
                                      "aria-label": eA.intl.string(ek.default.qVXlk0),
                                      "data-conjure-clarification-close": !0,
                                      children: (0, u.jsx)(rh.XSmallIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                        ],
                    }),
                    (0, u.jsx)("div", {
                        className: aT.Cg,
                        style: null == P ? void 0 : { insetBlockStart: P.heading },
                        children: (0, u.jsxs)("div", {
                            className: aT.I,
                            children: [
                                (0, u.jsxs)("div", {
                                    ref: q,
                                    className: aT.Ge,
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
                                                  className: aT.aK,
                                                  children: J,
                                              }),
                                        (0, u.jsx)(a1, {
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
                                                                  ((n = t[z.id] ?? a2),
                                                                  (l = e.id),
                                                                  (r = n.includes(l)
                                                                      ? n.filter((e) => e !== l)
                                                                      : [...n, l]),
                                                                  z.options
                                                                      .filter((e) => r.includes(e.id))
                                                                      .map((e) => e.id)),
                                                          };
                                                      })
                                                    : ex(e),
                                            own: eE,
                                        }),
                                        null != z.input
                                            ? (0, u.jsx)(a$, {
                                                  projectId: n,
                                                  question: z,
                                                  value: ey,
                                                  disabled: U,
                                                  onChange: eS,
                                                  onFocus: eC,
                                                  onBlur: eN,
                                                  fallback: i4(z) ? null : eW,
                                              })
                                            : null,
                                        null != ew ? (0, u.jsx)(am, { link: ew, disabled: U }) : null,
                                        null != z.note
                                            ? (0, u.jsx)(k.E, {
                                                  tag: "div",
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  className: aT.aK,
                                                  children: z.note,
                                              })
                                            : null,
                                        i4(z) ? eW : null,
                                        !0 === z.upload
                                            ? (0, u.jsx)("div", {
                                                  className: aT.$0,
                                                  children: (0, u.jsx)(iH.Q, {
                                                      variant: "secondary",
                                                      textVariant: "body-sm/medium",
                                                      text: eA.intl.string(ek.default.zxSq2q),
                                                      disabled: U,
                                                      onClick: ev,
                                                      "data-conjure-no-image": !0,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                                null == _
                                    ? null
                                    : (0, u.jsx)(
                                          a5,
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
            $ > 1 || Z || Q || null != z.input || !0 === z.optional || i2(z)
                ? (0, u.jsxs)("div", {
                      className: iX.qr,
                      children: [
                          (0, u.jsx)(k.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-muted",
                              "aria-live": "polite",
                              "data-conjure-clarification-progress": !0,
                              children:
                                  $ > 1
                                      ? eA.intl.formatToPlainString(ek.default.yzYUjq, { index: B + 1, total: $ })
                                      : null,
                          }),
                          (0, u.jsxs)("div", {
                              className: iX.zt,
                              children: [
                                  eg
                                      ? (0, u.jsx)(iH.Q, {
                                            variant: "secondary",
                                            textVariant: "body-sm/medium",
                                            text: eA.intl.string(ek.default.Pk5lfA),
                                            onClick: ep,
                                            "data-conjure-clarification-back": !0,
                                        })
                                      : null,
                                  (0, u.jsx)(A.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: eB
                                          ? eA.intl.string(eA.t.geKm7t)
                                          : eA.intl.string(eU ? ek.default.ZcrbKz : ek.default.w1nRmT),
                                      disabled: !e$,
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
function a6(e) {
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
var a7 = n(782068),
    a8 = n(821759),
    a9 = n(60498),
    se = n(346396);
function st(e) {
    let { bar: t, canSend: n, onSendPrompt: l } = e,
        r = t.action;
    return "warning" === t.tone || "critical" === t.tone
        ? (0, u.jsx)("div", {
              "data-conjure-copy-bar": t.tone,
              className: se.lm,
              children: (0, u.jsx)(rm.w, {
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
              className: se.M0,
              children: [
                  (0, u.jsx)("span", {
                      className: se.Kk,
                      children: (0, u.jsx)(p.RefreshIcon, {
                          size: "md",
                          color: tb.A.colors.ICON_SUBTLE,
                          "aria-hidden": !0,
                      }),
                  }),
                  (0, u.jsxs)("div", {
                      className: se.Pf,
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
                            text: eA.intl.string(ek.default.LcB5xx),
                            loading: t.checking,
                            disabled: !n || t.checking,
                            onClick: t.onCheckNow,
                        })
                      : null,
              ],
          });
}
var sn = n(314116);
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
    return Object.hasOwn(e1.xBc, t) ? e1.xBc[t] : null;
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
        let n = eZ.Ay.getProject(e);
        if (null != n && (null == n.guild_id || "user" === n.install_scope)) return;
        if (null == n || !(0, eQ.Qq)(eZ.Ay.getIntegrationStatus(e)))
            try {
                await (0, tu.U1)(e);
            } catch (e) {
                sm.warn("Could not load project integration status before allowing plan permissions", e);
            }
        let l = (function (e, t) {
            let n = t.bot_permissions ?? [],
                l = eZ.Ay.getProject(e),
                r = l?.guild_id == null ? null : eX.A.getGuild(l.guild_id),
                i = eZ.Ay.getIntegrationStatus(e);
            if (0 === n.length || null == l || null == r || !(0, eQ.Qq)(i)) return null;
            let a = aS.WQ(aS.iu(i?.approved_bot_permissions ?? "0"), aS.iu(i?.pending_bot_permissions ?? "0")),
                s = n.reduce((e, t) => {
                    let n = sd(t);
                    return null == n || aS.aI(n, e1.xBc.ADMINISTRATOR) || aS.X8(a, n) ? e : aS.WQ(e, n);
                }, aS.BY);
            return aS.aI(s, aS.BY) ? null : (0, aM.sD)(l, r, s.toString());
        })(e, t);
        if (null != l)
            try {
                await (0, tu.rj)(e, l);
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
                children: (0, u.jsx)(nc.m, {
                    text: eA.intl.string(eA.t.WAI6xu),
                    asContainer: !0,
                    children: (0, u.jsx)(nd.K, {
                        "aria-label": eA.intl.string(eA.t.WAI6xu),
                        icon: rh.XSmallIcon,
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
                                children: eA.intl.string(ek.default.GVLtfq),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: eA.intl.string(ek.default["Zj4E+A"]),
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
                                children: eA.intl.string(ek.default.BvaFUc),
                            }),
                        ],
                    }),
                    (0, u.jsx)(iz.f, {
                        label: eA.intl.string(ek.default.d28g0o),
                        placeholder: eA.intl.string(ek.default.EBB7lL),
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
                            text: eA.intl.string(ek.default.CYQood),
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
                    return t === eA.intl.string(ek.default.UGqnoV) || t === eA.intl.string(ek.default.sMQt5O);
                })(s);
            continue;
        }
        let u = s.secretRequest?.fields ?? [];
        if (0 === u.length || !(0, tS.BL)(s)) continue;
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
    return null == t || 0 === t.length ? null : { keys: t, note: eA.intl.string(ek.default.F2yVHg) };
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
    return null != t ? t : (0, tS.BL)(e) ? (e.settingsRequest ?? null) : null;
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
                n = eA.intl.string(ek.default["08bsJL"]),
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
        r = (0, m.bG)([tI.A], () => null != n && sO(n, tI.A.getMessages(e), l), [e, n, l]),
        i = (0, m.bG)(
            [tI.A],
            () => null != n && tI.A.getMessages(e).some((e) => e.id === n && e.setupRequestCanceled),
            [e, n],
        );
    return {
        saved: r,
        canceled: i,
        superseded: (0, m.bG)([tI.A], () => null != n && sF(tI.A.getMessages(e)).has(n), [e, n]),
        summary: (0, m.yK)(
            [sC.A, t3.A],
            () => {
                var n;
                let l = sC.A.getSettings(e);
                return null == t || null == l
                    ? sq
                    : ((n = (e) => t3.A.getChannel(e)?.name ?? null),
                      (0, sE.f8)(t, l).flatMap((e) => {
                          let t = (0, sE.Fk)(e, l);
                          return null != t && t.filled
                              ? [
                                    {
                                        key: e,
                                        text: eA.intl.formatToPlainString(ek.default["Z+FC3j"], {
                                            label: t.def?.label ?? e,
                                            value:
                                                "secret" === t.kind
                                                    ? eA.intl.string(ek.default["w0Pnu+"])
                                                    : (function (e, t, n) {
                                                          let l = Array.isArray(t) ? t.map(String) : [String(t)];
                                                          switch (e.type) {
                                                              case "checkbox":
                                                                  return eA.intl.string(
                                                                      !0 === t
                                                                          ? ek.default.nXtpn3
                                                                          : ek.default["0vfaMW"],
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
                                                                              ? eA.intl.string(ek.default.Fw9G9A)
                                                                              : "category" === e.channel_filter
                                                                                ? l
                                                                                : `#${l}`;
                                                                      })
                                                                      .join(", ");
                                                              case "game":
                                                                  return 0 === l.length
                                                                      ? eA.intl.string(ek.default.nEv677)
                                                                      : eA.intl.string(ek.default.Fw9G9A);
                                                              case "role":
                                                              case "user":
                                                                  return eA.intl.string(ek.default.Fw9G9A);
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
        (0, lC.mM)(async () => {
            let { default: t } = await Promise.all([n.e(291953), n.e(197826)]).then(n.bind(n, 644441));
            return (n) => (0, u.jsx)(t, { ...n, projectId: e, request: l });
        }));
    }
    let { request: r, askId: i } = t;
    (0, lv.A)(e, {
        initialTab: "app",
        scopeKeys: r.keys,
        note: r.note,
        notifyAgent: null != i,
        isPreview: !0,
        onSaved: null != i ? () => sT(i) : void 0,
    });
}
var sK = n(694264);
function sW(e) {
    let { projectId: t, ask: n, onDismiss: l } = e,
        r = o.useCallback(() => sz(t, n.form), [n, t]),
        i = eA.intl.string(ek.default.DLw3tf);
    return (0, u.jsxs)("section", {
        className: sK.M,
        "aria-label": i,
        children: [
            (0, u.jsxs)("div", {
                className: sK.P,
                children: [
                    (0, u.jsx)(k.E, { variant: "body-sm/semibold", color: "text-default", tag: "span", children: i }),
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        children: eA.intl.formatToPlainString(ek.default.GCBZ4y, { count: n.needed }),
                    }),
                ],
            }),
            (0, u.jsx)(A.$, { variant: "primary", size: "sm", text: eA.intl.string(ek.default.OCzOAI), onClick: r }),
            (0, u.jsx)(nc.m, {
                text: eA.intl.string(ek.default["920tul"]),
                asContainer: !0,
                children: (0, u.jsx)(nd.K, {
                    "aria-label": eA.intl.string(ek.default["920tul"]),
                    icon: rh.XSmallIcon,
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
var s4 = n(29080);
function s5(e) {
    var t;
    let n,
        l,
        { steps: r, content: i, hasProposal: a, hasLiveClarification: s = !1, hasAttachments: u } = e,
        o = (0, rg.B4)(r),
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
        })({ hasAttachments: u, showsClosingMessage: h, endsOnStreamedMessage: (0, rg.Lf)(r) }),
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
        snail: () => ek.default.ABeVsS,
        goat: () => ek.default.dhXay8,
        frog: () => ek.default.SHeweG,
        bunny: () => ek.default.FytFE1,
        cat: () => ek.default["5c+sHs"],
        caterpillar: () => ek.default["/FYcne"],
        butterfly: () => ek.default["Ib/AxK"],
        dog: () => ek.default.zDjBR1,
        spider: () => ek.default["6sxyrN"],
        bee: () => ek.default.cVtefg,
        bot: () => ek.default.MjCw0v,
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
    return { ...uo[e], name: eA.intl.string(uu[e]()) };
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
    return null != e.labelText && "" !== e.labelText ? e.labelText : eA.intl.string(ek.default.KcFvbo);
}
function uh(e) {
    let t = (0, rg.SY)(e.steps);
    return null != t ? (0, rg.WQ)(t) : um(e.task);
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
        c = (0, rg.SY)(n.steps),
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
                          return eA.intl.formatToPlainString(ek.default.YrVgOf, { task: t });
                      case "cancelled":
                          return eA.intl.formatToPlainString(ek.default.kWfWa6, { task: t });
                      case "done":
                          if (null != e.resultText && "" !== e.resultText) return e.resultText;
                          if (null != e.durationMs)
                              return eA.intl.formatToPlainString(ek.default["++9woZ"], {
                                  task: t,
                                  duration: (0, rj.MB)(e.durationMs),
                              });
                          return eA.intl.formatToPlainString(ek.default.nmI9Uh, { task: t });
                      default:
                          return eA.intl.formatToPlainString(ek.default.nmI9Uh, { task: t });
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
                                    className: rk.dO,
                                    children: n.steps.map((e) =>
                                        (0, u.jsx)(ii, { projectId: t, node: e, active: o && e === c }, e.id),
                                    ),
                                })
                              : null,
                          s.detail.map((e, t) =>
                              (0, u.jsx)(
                                  "div",
                                  {
                                      className: rk.iq,
                                      children: (0, u.jsx)(il, { text: e, variant: "body-sm/normal" }),
                                  },
                                  t,
                              ),
                          ),
                      ],
                  })
                : void 0;
    return (0, u.jsx)(rA, {
        glyph: (0, u.jsx)(rv.u, {
            asset: (0, u.jsx)(l, { size: 32, alt: "", ariaHidden: !0 }),
            assetSize: 32,
            title: i,
            body: um(s),
            position: "left",
            children: (0, u.jsx)("span", {
                className: rk.nC,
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
        "aria-label": eA.intl.string(ek.default.Uvkr1G),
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
        s = (0, lC.Ry)(uw),
        [c, f] = o.useState(!1),
        m = o.useCallback((e, t) => f(t), []),
        { ended: h } = l,
        p = (0, ub.i)(l.session);
    return (0, u.jsxs)(nX.D, {
        innerRef: i,
        className: d()(uy.Nr, h && uy.Xj),
        onClick: () => {
            var e;
            return (
                (e = l.session.id),
                void (0, lC.mM)(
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
        "aria-label": eA.intl.formatToPlainString(ek.default.G3a822, { title: p }),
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
                        "aria-label": eA.intl.formatToPlainString(ek.default.rnwqXb, { name: p }),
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
                                  children: eA.intl.string(ek.default.ocRH08),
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
            [tI.A],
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
                })(tI.A.getMessages(t));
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
                    [eZ.Ay],
                    () => {
                        let t = eZ.Ay.getProject(e);
                        return null != t && (0, eZ.PV)(t);
                    },
                    [e],
                ),
                i = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(e)?.owner_user_id, [e]),
                a = (0, m.bG)(
                    [tI.A],
                    () =>
                        (function (e, t, n) {
                            let l = e.findIndex((e) => e.discordAccessRequest === t);
                            if (-1 === l) return null;
                            let r = eA.intl.string(ek.default.Mt9ElY),
                                i = eA.intl.string(ek.default.peWVwI),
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
                        })(tI.A.getMessages(e), t, i),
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
                            await (0, tu.r)(e);
                        } catch {
                            ((d.current = !1), h(!1));
                            let e = eA.intl.string(ek.default["xSbZZ/"]);
                            (g(e), nV.O.announce(e, "assertive"));
                            return;
                        }
                        (h(!1),
                            u("allowed"),
                            nV.O.announce(eA.intl.string(ek.default["3uwqln"]), "polite"),
                            l(eA.intl.string(ek.default.Mt9ElY)));
                    }
                }, [e, l]),
                b = o.useCallback(() => {
                    null == l ||
                        d.current ||
                        ((d.current = !0),
                        u("declined"),
                        nV.O.announce(eA.intl.string(ek.default["7xEld5"]), "polite"),
                        l(eA.intl.string(ek.default.peWVwI)));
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
            ? (h = eA.intl.string(ek.default["3uwqln"]))
            : "declined" === i
              ? (h = eA.intl.string(ek.default["7xEld5"]))
              : s && (h = eA.intl.string(ek.default.h9mXYY)),
        (0, u.jsx)(ih, {
            title: eA.intl.string(ek.default["6dsBR+"]),
            children: (0, u.jsx)("div", {
                className: uE.r,
                children: (0, u.jsxs)(iK.B, {
                    gap: 8,
                    children: [
                        null != n.note && "" !== n.note
                            ? (0, u.jsx)(k.E, { variant: "body-md/medium", children: n.note })
                            : null,
                        (0, u.jsx)(k.E, { variant: "body-sm/normal", children: eA.intl.string(ek.default.VKVKOD) }),
                        (0, u.jsx)(k.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: eA.intl.string(ek.default["/dd3Tc"]),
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
                                          text: eA.intl.string(ek.default.O3neW5),
                                          loading: a.pending,
                                          disabled: a.pending,
                                          onClick: async () => {
                                              ((f.current = !0), await a.allow());
                                          },
                                      }),
                                      (0, u.jsx)(A.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          text: eA.intl.string(ek.default["2z/MBc"]),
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
        l = (0, e_.lG)(t.authored_at);
    return (0, u.jsx)(ih, {
        title: eA.intl.string(ek.default["t+b0rz"]),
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
                          text: eA.intl.string(ek.default.H8Jfhu),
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
        [eG.q7.APP_CHANNEL]: ek.default["3/aHX6"],
        [eG.q7.VOICE_CHANNEL]: ek.default["3/aHX6"],
        [eG.q7.ACTIVITY]: ek.default["3/aHX6"],
        [eG.q7.OVERLAY]: ek.default["rPpf5/"],
        [eG.q7.PROFILE_WIDGET]: null,
        [eG.q7.AUTOMOD]: null,
        [eG.q7.BOT]: null,
        [eG.q7.APPLICATION_COMMANDS]: null,
    },
    uq = [eG.q7.ACTIVITY, eG.q7.APP_CHANNEL, eG.q7.VOICE_CHANNEL, eG.q7.OVERLAY];
function uG(e) {
    return uq.find((t) => (0, uF.m)(e, t)) ?? null;
}
var uU = n(358652);
let u$ = 1920 / 1018;
function uB(e, t) {
    return `${Number(((e / t) * 100).toFixed(3))}%`;
}
let uz = uB(24, 1018),
    uK = uB(24, 1920);
function uW(e) {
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
var u4 = n(910930);
let u5 = [ek.default["3eTjcV"], ek.default.l3j5nS];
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
let or = { frame: ek.default.Z2bt4u, bot: ek.default.EbvC13, commands: ek.default.EbvC13, automod: ek.default.tiMvei },
    oi = {
        user_widget: { server: ek.default.VlI3et, personal: ek.default.njJ4YL },
        overlay_widget: { server: ek.default.nUcjJ1, personal: ek.default.RDpKqP },
    };
function oa(e) {
    return "frame" === e.kind && !0 !== e.game;
}
var os = n(573634);
let ou = {
    frame: n1.GameControllerIcon,
    overlay_widget: oe.WindowTopIcon,
    user_widget: ot.UserCircleIcon,
    bot: n2.RobotIcon,
    commands: n2.RobotIcon,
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
            if (oa(e)) return eA.intl.string(ek.default.BM4Ymz);
            if ("user_widget" === e.kind || "overlay_widget" === e.kind) {
                let n = oi[e.kind];
                return eA.intl.string(t ? n.server : n.personal);
            }
            return eA.intl.string(or[e.kind]);
        })(t, n),
        c = n && t.kind in oi ? eA.intl.string(ek.default.UXJCSG) : null;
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
                                                      caption: ek.default["2UbW6r"],
                                                      names: e.bot_permissions,
                                                      label: (e) => {
                                                          let t;
                                                          return null != (t = sd(e)) ? (0, su.A)(t, r) : so(e);
                                                      },
                                                  },
                                                  {
                                                      key: "intents",
                                                      caption: ek.default["7TKfpj"],
                                                      names: e.privileged_intents,
                                                      label: so,
                                                  },
                                              ].flatMap((e) => {
                                                  let { key: t, caption: n, names: l, label: r } = e;
                                                  return null != l && l.length > 0
                                                      ? [
                                                            {
                                                                key: t,
                                                                caption: eA.intl.string(n),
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
                                                        let n = eA.intl.string(ek.default["6/3tGY"]),
                                                            l = [];
                                                        if (t.surfaces.includes(eG.q7.APP_CHANNEL)) {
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
                                                            launchableAnywhere: t.surfaces.includes(eG.q7.ACTIVITY),
                                                            usableInVoice: t.surfaces.includes(eG.q7.VOICE_CHANNEL),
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
                                                                    caption: eA.intl.formatToPlainString(
                                                                        ek.default.w8F5sy,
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
                                                            ? [eA.intl.string(ek.default["4oGg2h"])]
                                                            : []),
                                                        ...(n.launchableAnywhere
                                                            ? [eA.intl.string(ek.default.BTGCfR)]
                                                            : []),
                                                    ];
                                                    return (
                                                        r.length > 0 &&
                                                            l.push(
                                                                (0, u.jsx)(
                                                                    oo,
                                                                    {
                                                                        caption: eA.intl.string(ek.default.MY6UGJ),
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
                                                                  caption: eA.intl.string(eA.t["0hKkS+"]),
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
            (0, u.jsx)(nb, { projectId: n }),
            (0, u.jsx)("div", {
                className: oj.nk,
                style: {
                    "--custom-conjure-plan-overlay-widget-top": uz,
                    "--custom-conjure-plan-overlay-widget-end": uK,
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
            return (0, lM.PK)(e, n);
        }),
    ).then(
        (l) => {
            (0, rS.R)({
                items: l.map((n, l) => ({ type: "IMAGE", url: n, alt: t[l].alt, onDownload: (0, rG.B0)(e, t[l].id) })),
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
        { src: i, gone: a, handleError: s } = (0, aV._)(t, r);
    return a
        ? null
        : (0, u.jsx)(nX.D, {
              className: oj.xX,
              onClick: () => ow(t, [{ id: r, alt: l }], 0),
              "aria-label": eA.intl.string(ek.default.TvAPIm),
              children: null == i ? null : (0, u.jsx)("img", { src: i, alt: l, className: oj.sN, onError: s }),
          });
}
function oS(e) {
    let { projectId: t, design: n, size: l } = e,
        { id: r } = n,
        { src: i, gone: a, handleError: s } = (0, aV._)(t, r),
        [c, f] = o.useState(!1),
        [h, p] = o.useState(!1),
        {
            slide: g,
            labels: x,
            pick: v,
        } = (function (e) {
            let { ready: t, paused: n = !1 } = e,
                l = (0, m.bG)([tw.Ay], () => tw.Ay.useReducedMotion),
                [r, i] = o.useState(0),
                [a, s] = o.useState(!1),
                u = t && !l && !n && !a,
                c = l && !a ? 0 : r;
            o.useEffect(() => {
                if (!u) return;
                let e = setInterval(() => i((e) => (e + 1) % u5.length), 4e3);
                return () => clearInterval(e);
            }, [u]);
            let d = o.useCallback((e) => {
                    (s(!0), i(e));
                }, []),
                f = o.useCallback(() => d(c), [d, c]);
            return { slide: c, labels: u5.map((e) => eA.intl.string(e)), pick: d, hold: f };
        })({ ready: null != i, paused: c || h }),
        b = eA.intl.string(ek.default.mjryK4),
        j = eA.intl.string(ek.default["rPpf5/"]),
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
                  (0, u.jsx)(nX.D, {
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
                                  t = await (0, lM.PK)(n, l);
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
                              (0, rS.R)({
                                  items: [
                                      { type: "IMAGE", url: t, alt: r, onDownload: (0, rG.B0)(n, l) },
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
                      "aria-label": eA.intl.string(ek.default.TvAPIm),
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
                      "aria-label": eA.intl.string(ek.default.EH36X6),
                      children: x.map((e, t) =>
                          (0, u.jsx)(
                              nX.D,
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
        { src: i, gone: a, handleError: s } = (0, aV._)(t, n);
    return a
        ? null
        : (0, u.jsx)("li", {
              children: (0, u.jsx)(nX.D, {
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
            return { id: n, alt: eA.intl.formatToPlainString(ek.default.xFgQ8L, { number: t + 1 }) };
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
                          children: eA.intl.string(ek.default.ubBJcy),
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
    let { botExchanges: w } = (0, u4.er)(f),
        I = (function (e, t) {
            let { widget_config: n, widget_preview: l = u0 } = t,
                r = (0, m.bG)([uZ.default], () => uZ.default.locale),
                i = (0, m.bG)([eZ.Ay], () => {
                    let t = eZ.Ay.getProject(e);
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
                                        return (0, lM.PK)(e, l.id).then(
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
            (i = null != (r = f.design_image) && r.id !== uW(f)?.id ? r : null),
            (a = uW(f)),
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
                    null != a && null != c ? { experienceId: c, design: a, size: e$(f.overlay_widget ?? null) } : null,
            }),
        M = (0, u4.yh)(f),
        P = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(d)?.name, [d]),
        R = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(d)?.install_scope === "guild", [d]),
        T = (0, m.bG)(
            [eZ.Ay, eX.A],
            () => {
                let e = eZ.Ay.getProject(d)?.guild_id;
                return null != e ? (eX.A.getGuild(e) ?? null) : null;
            },
            [d],
        ),
        L =
            S && null != h
                ? eA.intl.formatToPlainString(ek.default.YZ3qJs, { version: h.version })
                : eA.intl.string(ek.default["3b6e7o"]),
        D = S ? (0, u.jsx)(ig, { children: eA.intl.string(ek.default.hF2c41) }) : null;
    return (0, u.jsxs)(ix, {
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
                                              children: eA.intl.string(ek.default.iNS4dl),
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
                                                  alt: eA.intl.string(
                                                      null == (t = uG(f)) ? ek.default["3/aHX6"] : uO[t],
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
                              text: eA.intl.string(ek.default["6S+wRM"]),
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
                              children: eA.intl.string(ek.default.IZoqbR),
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
        l = (0, eJ.Ay)(t);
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
                    [eZ.Ay],
                    () => {
                        let t = eZ.Ay.getProject(e);
                        return null != t && (0, eZ.jf)(t);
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
                        (s(e instanceof oD.A ? e.message : eA.intl.string(ek.default.EXceox)), i("error"));
                    }
                }, [e, t.trigger]),
                [c] = o.useState(() => Date.now()),
                d =
                    t.next_run_at > c
                        ? eA.intl.formatToPlainString(ek.default.orZDqY, {
                              time: new Date(t.next_run_at).toLocaleString(void 0, {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                              }),
                          })
                        : null;
            return {
                summary: (function (e) {
                    if ("cron" === e.type)
                        return eA.intl.formatToPlainString(ek.default.aewci7, { expression: e.expression });
                    let t = e.everyMs / 6e4;
                    return t % 1440 == 0
                        ? eA.intl.formatToPlainString(ek.default["x/G8tD"], { count: t / 1440 })
                        : t % 60 == 0
                          ? eA.intl.formatToPlainString(ek.default["q4AgE/"], { count: t / 60 })
                          : eA.intl.formatToPlainString(ek.default["+y7hwg"], { count: t });
                })(t.trigger),
                firstPublish: d,
                status: r,
                error: a,
                onTurnOn: l && n && "on" !== r ? u : void 0,
            };
        })(t, n, l);
    return (0, u.jsx)(ih, {
        title: eA.intl.string(ek.default.ZtfX9V),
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
                            children: eA.intl.string(ek.default.cxNHma),
                        }),
                        "on" === r.status
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-sm/normal",
                                  role: "status",
                                  children: eA.intl.string(ek.default.k4IRsm),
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
                          text: eA.intl.string(ek.default.EuhBSG),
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
    return (0, u.jsxs)(nX.D, {
        className: d()(oG.nM, { [oG.f1]: i, [oG.CZ]: n }),
        onClick: i ? void 0 : () => l(t),
        "aria-label": eA.intl.formatToPlainString(ek.default.H8G39M, { title: t.title }),
        "aria-describedby": "" === t.value ? void 0 : r,
        "aria-disabled": i,
        "aria-pressed": n,
        children: [
            (0, u.jsxs)("div", {
                className: oG.jo,
                children: [
                    n
                        ? (0, u.jsx)(r_.CheckmarkSmallIcon, {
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
    return (0, u.jsx)(ih, {
        title: eA.intl.string(ek.default["wx/o8Y"]),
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
let oK = {
        add_to_server: ek.default["7SD3ul"],
        remove_from_server: ek.default.ErhKil,
        change_server: ek.default["1E5/ay"],
    },
    oW = {
        add_to_server: ek.default["Wy+mGW"],
        remove_from_server: ek.default.vUWHZe,
        change_server: ek.default.MfnSEe,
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
    o4 = n(664121),
    o5 = n(32924);
let o3 = {
    bots: n2.RobotIcon,
    channels: x.AppsIcon,
    test_app: oQ.BeakerIcon,
    profile_widget: oJ.IdCardIcon,
    overlay: n1.GameControllerIcon,
    automod: on.ShieldIcon,
    collaboration: o0.GroupIcon,
    only_you: o1.UserIcon,
    location: o2.MagicWandIcon,
    server: o4.ServerIcon,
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
                children: eA.intl.string(ek.default["kG/2e8"]),
            }),
            (0, u.jsx)("div", {
                className: o5.aP,
                children: t.map((e) => {
                    let t = o3[e.key];
                    return (0, u.jsxs)(
                        "div",
                        {
                            className: o5.nM,
                            children: [
                                (0, u.jsx)(t, {
                                    size: "sm",
                                    color: "currentColor",
                                    className: o5.Kk,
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
            o.useEffect(() => (0, tu.GO)(e.id), [e.id]);
            let i = (0, oX.Bs)(e.id),
                a = (0, m.bG)(
                    [eZ.Ay, tr.A],
                    () => {
                        let t = tr.A.getPublishStatus(e.id)?.publishState;
                        return (
                            "nothing_built" !== t &&
                            "live_auto_synced" !== t &&
                            (null != t ||
                                eZ.Ay.getIntegrationStatus(e.id)?.preview_ready === !0 ||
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
                    (n(!0), r(null), u({ target: i, hasPreviewBuild: a }), (0, to.u6)(e.id));
                    try {
                        await (0, tu.kY)(e.id);
                    } catch {
                        return ((0, to.MX)(e.id), r(eA.intl.string(ek.default["d+wTRF"])), u(null), n(!1), null);
                    }
                    (n(!1), (0, oZ.Ay)(e, "removed"));
                    let t = eZ.Ay.getIntegrationStatus(e.id)?.owner_authorization_revoked === !0;
                    return eA.intl.formatToPlainString(t ? ek.default.tOu7uv : ek.default.TWYUzf, { app: h });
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
        title: eA.intl.formatToPlainString(ek.default.cAxBIL, { app: i }),
        notice: null == f ? void 0 : { type: "critical", message: f, role: "alert" },
        actions: [
            { text: eA.intl.string(eA.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: d },
            {
                text: eA.intl.string(ek.default.ErhKil),
                variant: s ? "critical-primary" : "primary",
                onClick: async function () {
                    let e = await r.submit();
                    null != e && ((0, h.P0)({ text: e, variant: "success" }), (0, lC.s7)(), (0, oV.A)(t, null));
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
                    leading: (0, u.jsx)(ay.Ay, { guild: e, size: ay.Ay.Sizes.MINI, active: !0 }),
                })),
            [s],
        );
    return (0, u.jsx)(oH.a, {
        transitionState: n,
        onClose: l,
        title: eA.intl.formatToPlainString(a ? ek.default.M4jq44 : ek.default.PE4egI, { app: i }),
        notice: null != m ? { type: "critical", message: m, role: "alert" } : void 0,
        actions: [
            { text: eA.intl.string(eA.t["ETE/oC"]), variant: "secondary", onClick: l, disabled: f },
            {
                text: eA.intl.string(a ? ek.default.MHSKBb : ek.default["+uQwxA"]),
                variant: "primary",
                onClick: async function () {
                    let e = await r.submit();
                    if (null == e || null == c) return;
                    let n = eZ.Ay.getProject(t);
                    ((0, h.P0)({ text: e, variant: "success" }), (0, lC.s7)(), null != n && (0, oV.A)(n, c.id));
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
                          label: eA.intl.string(ek.default.Uq5hU9),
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
        } = ((n = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(x), [x])),
        (l = (0, oB.fL)(n)),
        (r = n?.install_scope === "guild"),
        (t = "remove_from_server" === v.action ? v.guild_id : l),
        (i = (0, m.bG)([eX.A], () => eX.A.getGuild(t)?.name, [t]) ?? eA.intl.string(ek.default["6bhivN"])),
        (a = (0, oz.Y3)(x).length > 0),
        (s = (0, m.bG)(
            [tI.A],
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
                })(tI.A.getMessages(x), v),
            [x, v],
        )),
        (o =
            (0, m.bG)(
                [tI.A],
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
                    })(tI.A.getMessages(x), v, l),
                [x, v, l],
            ) &&
            null != n &&
            ("remove_from_server" === v.action ? !r : r)),
        (c = "add_to_server" === v.action || null == v.guild_id || l === v.guild_id),
        (d = null != n && ("add_to_server" === v.action ? !r : r) && c && !o),
        (f = null != n && (0, eZ.PV)(n)),
        (h = "remove_from_server" !== v.action),
        (p = d && f ? { kind: v.action, label: eA.intl.string(oK[v.action]), disabled: h && !a } : null),
        (g = null),
        d && !f
            ? (g = eA.intl.string(ek.default.Kt9exT))
            : p?.disabled === !0 && (g = eA.intl.string(ek.default.NXvmoQ)),
        {
            project: n,
            action: p,
            latest: s,
            done: o ? eA.intl.formatToPlainString(oW[v.action], { server: i }) : null,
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
                                                  (0, lC.qf)((t) => (0, u.jsx)(o7, { ...t, ...e })))
                                                : ((t = { projectId: x }),
                                                  (0, lC.qf)((e) => (0, u.jsx)(o9, { ...e, ...t }))));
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
                                  body: eA.intl.string(ek.default.MPGSHL),
                                  keys: t.fields.map((e) => e.name),
                                  tags: t.fields.map((e) => ({ id: e.name, label: e.label })),
                                  summary: t.fields
                                      .map((e) => e.label)
                                      .map((e) =>
                                          eA.intl.formatToPlainString(ek.default["Z+FC3j"], {
                                              label: e,
                                              value: eA.intl.string(ek.default["w0Pnu+"]),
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
                                  body: eA.intl.string(ek.default.XuOf5s),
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
                    title: eA.intl.string(ek.default["jZjP+I"]),
                    open: eA.intl.string(ek.default.d49riY),
                    saved: eA.intl.string(ek.default.AxBLLy),
                    canceled: eA.intl.string(ek.default["XXvWV+"]),
                    superseded: eA.intl.string(ek.default["+uXDk+"]),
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
        c = d()(cu.Nr, ir.XR, { [cs.O]: l.awaiting }),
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
                                    color: tb.A.colors.ICON_FEEDBACK_POSITIVE,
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
                            text: eA.intl.string(eA.t.bt75uw),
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
                                  text: eA.intl.string(ek.default.A7dQd9),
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
        x = o.useMemo(() => (0, rg.Jf)(n, l), [n, l]),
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
            className: rk.pj,
            "data-live": !1,
            children: (0, u.jsx)(rA, {
                glyph: (0, u.jsx)(s4.StopIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
                line: eA.intl.string(ek.default.oOmBdX),
                live: !1,
                settled: !0,
            }),
        });
    let b = l ? void 0 : (g ?? (h ? (x.turn?.durationMs ?? a) : void 0)),
        j = m ? ((0, rg.lt)(n) ?? c ?? null) : null,
        y = null != j && j.length > 0;
    if (0 === v.steps.length && 0 === v.tasks.length && !y) return null;
    let w = v.tasks,
        k = uf(w.map((e) => e.taskId)),
        A = !p && (l || w.some((e) => "running" === e.task.status)),
        I = up(w);
    return (0, u.jsxs)("ol", {
        className: rk.pj,
        "data-live": A,
        children: [
            (0, u.jsx)(ic, {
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
                      className: rk.YO,
                      children: (0, u.jsx)(ik, { todos: j, provisional: d, agents: I, live: r, superseded: i }),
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
            () => s5({ steps: n, content: l, hasProposal: null != r, hasAttachments: null != s && s.length > 0 }),
            [n, l, r, s],
        ),
        { streamed: F, lastStreamedMessage: O, showsClosingMessage: q, closingContent: G } = D,
        U = (0, m.bG)([sC.A], () => null != sC.A.getSettings(t), [t]),
        $ = (I ? S : void 0) ?? D.attachmentsHost,
        B = q && !I,
        z = null == s ? null : (0, u.jsx)(rY, { projectId: t, attachments: s }),
        K = null == z ? null : (0, u.jsx)("div", { className: rk.MT, children: z }),
        W = w
            ? (0, u.jsx)(k.E, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  children: (function (e) {
                      switch (e) {
                          case "steered":
                              return eA.intl.string(ek.default.Mv5OmK);
                          case "queued":
                              return eA.intl.string(ek.default["Po/2mi"]);
                          case "restarting":
                              return eA.intl.string(ek.default.Vj0woh);
                          default:
                              return eA.intl.string(ek.default.gY3L8p);
                      }
                  })(A),
              })
            : null;
    return (0, u.jsxs)("div", {
        className: rk.ue,
        children: [
            F.length > 0 && !I
                ? (0, u.jsx)("ol", {
                      className: rk.dO,
                      children: F.filter((e) => "todos" !== e.type).map((e) =>
                          (0, u.jsxs)(
                              "li",
                              {
                                  className: rk.DV,
                                  children: [
                                      (0, u.jsx)("div", {
                                          className: cd.PT,
                                          children: (0, cc.U)(e.content, !0, {
                                              allowList: !0,
                                              allowHeading: !0,
                                              allowLinks: !0,
                                          }),
                                      }),
                                      "streamed" === $ && e === O ? K : null,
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
                        className: d()(rk.ky, ir.XR),
                        children: [
                            (0, u.jsx)("div", {
                                className: d()(cd.PT, rk.cW),
                                children: (0, cc.U)(G, !0, { allowList: !0, allowHeading: !0, allowLinks: !0 }),
                            }),
                            "closing" === $ ? K : null,
                            W,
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
            B ? null : W,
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
    return (0, u.jsx)(rC.p, {
        name: eA.intl.string(ek.default.xhFsEP),
        thumb: (0, u.jsxs)("span", {
            className: lQ.PA,
            "aria-hidden": !0,
            children: [
                (0, u.jsx)(cj.ImageIcon, { size: "sm", color: "currentColor" }),
                (0, u.jsx)("span", {
                    className: lQ.OY,
                    children: (0, u.jsx)(al.PencilIcon, {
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
            children: eA.intl.string(ek.default["9y+Dae"]),
        }),
        children: (0, u.jsx)("button", {
            type: "button",
            className: cw.o1,
            onClick: () => {
                ee(t)?.active === !1 ? ei(t) : et(t, (e) => ({ ...e, sketchDismissedFor: e.history.present }));
            },
            "aria-label": eA.intl.string(ek.default.N852dj),
            children: (0, u.jsx)(cy.CircleXIcon, { size: "xs", color: "currentColor" }),
        }),
    });
}
function cA(e) {
    let { send: t } = e,
        n = eA.intl.string(ek.default.xhFsEP),
        l = o.useCallback(() => {
            null != t.thumbUrl &&
                (0, rS.R)({
                    items: [{ type: "IMAGE", url: t.thumbUrl, alt: n }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
        }, [t.thumbUrl, n]);
    return (0, u.jsxs)(rC.p, {
        compact: !0,
        name: n,
        thumbSrc: t.thumbUrl,
        onOpen: null != t.thumbUrl ? l : void 0,
        openAriaLabel: null != t.thumbUrl ? eA.intl.formatToPlainString(ek.default.GtNukg, { name: n }) : void 0,
        subText:
            "failed" === t.status
                ? (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      children: eA.intl.string(ek.default["3PeGo2"]),
                  })
                : null,
        children: [
            "uploading" === t.status ? (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE, className: cw.Rk }) : null,
            "failed" === t.status
                ? (0, u.jsx)(iH.Q, {
                      variant: "secondary",
                      textVariant: "body-sm/medium",
                      text: eA.intl.string(ek.default["WFJ/vb"]),
                      onClick: t.retry,
                  })
                : null,
        ],
    });
}
var cI = n(674966),
    cS = n(382541);
class cC {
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
        let { ticket: e, baseUrl: t } = await (0, cS.dv)(this.options.projectId);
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
var cN = n(24898);
let cE = n.p + "worklet.bc3f3052e4ffcd05.js";
async function c_() {
    let e = cN.Ay.getInputDeviceId(),
        t = cN.Ay.getInputDevices()[e]?.name,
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
function cM(e) {
    return navigator.mediaDevices.getUserMedia({
        audio: {
            deviceId: null != e ? { ideal: e } : void 0,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
        },
    });
}
function cP(e) {
    for (let t of e.getTracks()) t.stop();
}
var cR = n(765682),
    cT = n(831544),
    cL = n(933832),
    cD = n(490454),
    cF = n(434899),
    cO = n(681531);
function cq(e) {
    let { className: t, disabled: n, onClick: l } = e,
        r = eA.intl.string(ek.default.tnTX4N);
    return (0, u.jsx)(nc.m, {
        text: r,
        keyboardShortcut: cD.tc.binds["0"],
        ariaHidden: !0,
        children: (0, u.jsx)("button", {
            type: "button",
            className: t,
            disabled: n,
            onClick: l,
            "aria-label": r,
            "aria-keyshortcuts": cD.wC,
            children: (0, u.jsx)(cT.MicrophoneIcon, { size: "custom", width: 20, height: 20, color: "currentColor" }),
        }),
    });
}
function cG(e) {
    let {
            dictation: { phase: t, getLevels: n, cancel: l, confirm: r },
        } = e,
        i = (0, m.bG)([tw.Ay], () => tw.Ay.useReducedMotion),
        a = o.useRef(null);
    o.useEffect(() => a.current?.focus(), []);
    let s = "finishing" === t,
        c = eA.intl.string(ek.default.b8I0p0),
        d = eA.intl.string(ek.default.N3K0Bb);
    return (0, u.jsxs)("div", {
        className: cO.M,
        role: "group",
        "aria-label": eA.intl.string(ek.default.C7gsU1),
        onKeyDown: function (e) {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
        },
        children: [
            (0, u.jsx)(nc.m, {
                text: c,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(nd.K, {
                    icon: lW.XLargeIcon,
                    variant: "icon-only",
                    size: "sm",
                    "aria-label": c,
                    onClick: l,
                }),
            }),
            (0, u.jsx)(cF.A, { getSamples: n, recording: !s, reducedMotion: i, collapsing: !1 }),
            (0, u.jsx)(nc.m, {
                text: d,
                asContainer: !0,
                ariaHidden: !0,
                children: (0, u.jsx)(nd.K, {
                    buttonRef: a,
                    icon: cL.CheckmarkLargeIcon,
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
var cU = n(839998),
    c$ = n(950189),
    cB = n(347111),
    cz = n(417461),
    cK = n(120234),
    cW = n(901173),
    cH = n(161431),
    cV = n(695184),
    cX = n(661191),
    cY = n(503275);
function cZ(e, t) {
    let n,
        l,
        r,
        i,
        a,
        s,
        u,
        c = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        d = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(e), [e]),
        { creator: f, collaborators: h } =
            ((n = d?.id),
            (l = d?.owner_user_id),
            (r = (0, eG._C)(d)),
            (i = (0, m.yK)(
                [tI.A],
                () =>
                    null == n
                        ? []
                        : [
                              ...new Set(
                                  tI.A.getMessages(n)
                                      .flatMap((e) => (null != e.user_id && e.user_id !== l ? [e.user_id] : []))
                                      .reverse(),
                              ),
                          ],
                [n, l],
            )),
            o.useEffect(() => {
                (null != l && (0, cY.Y_)(l), null != r && (0, cY.Y_)(r), i.forEach(cY.Y_));
            }, [l, r, i]),
            (a = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l])),
            (s = (0, m.bG)([r4.default], () => (null == r ? null : r4.default.getUser(r)), [r])),
            (u = (0, m.yK)([r4.default], () => i.map((e) => r4.default.getUser(e)).filter((e) => null != e), [i])),
            o.useMemo(() => ({ creator: a ?? null, originalCreator: s ?? null, collaborators: u }), [a, s, u])),
        p = (0, m.bG)([e7.default], () => e7.default.getId()),
        g = null != d && (0, eG.pL)(d) ? d.guild_id : void 0,
        x = t?.toLowerCase() ?? null;
    return (
        o.useEffect(() => {
            c && null != g && null != x && cV.A.requestMembers(g, x, 100);
        }, [c, g, x]),
        (0, m.yK)(
            [aE.Ay, eX.A, r4.default],
            () => {
                if (null == x) return [];
                let e = null != g ? eX.A.getGuild(g) : null,
                    t = (t) => (0, cW.mO)(t, x, null != e ? aE.Ay.getNick(e.id, t.id) : null),
                    n = new Set(d?.collaborator_role_ids ?? []),
                    l = null != e && n.has(cX.default.castGuildIdAsEveryoneGuildRoleId(e.id)),
                    r =
                        null == e
                            ? []
                            : aE.Ay.getMemberIds(e.id)
                                  .map((e) => r4.default.getUser(e))
                                  .filter(
                                      (r) =>
                                          null != r &&
                                          t(r) &&
                                          (l ||
                                              (aE.Ay.getMember(e.id, r.id)?.roles ?? []).some((e) => n.has(e)) ||
                                              a_.$3({ permission: e1.xBc.MANAGE_GUILD, user: r, context: e })),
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
var cQ = n(97808),
    cJ = n(143129),
    c0 = n(573435),
    c1 = n(570597),
    c2 = n(723678),
    c4 = n(537538);
let c5 = r1._3.SIZE_16,
    c3 = (0, r1.FT)(c5);
function c6(e) {
    let { projectId: t, disabled: n = !1, attachedBelow: l = !1 } = e,
        r = (0, c2.Ay)(t),
        i = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(t)?.guild_id ?? void 0, [t]),
        a = (0, cz.Us)(t),
        s = (0, cz.zT)(),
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
        I = (0, c1.X)(
            y.map((e) => (0, r5.mG)(e)),
            y.length,
        ),
        S = eA.intl.string(eA.t.WAI6xu);
    return (0, u.jsx)("div", {
        className: d()(c4.ap, { [c4.NN]: l, [c4.wE]: c && p, [c4.hG]: !c }),
        "data-testid": "conjure-collaborator-chat-bar",
        children: (0, u.jsx)("div", {
            className: c4.vW,
            children: (0, u.jsxs)("div", {
                className: c4.M0,
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "div",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: c4.C,
                        children: eA.intl.format(ek.default.VG39Xm, {
                            users: I,
                            avatarsHook: (e, t) =>
                                (0, u.jsxs)(
                                    "span",
                                    {
                                        className: c4.HD,
                                        children: [
                                            (0, u.jsx)(ty.A, { children: I }),
                                            w.map((e, t) => {
                                                let n = t < w.length - 1;
                                                return (0, u.jsx)(
                                                    c0.Ay,
                                                    {
                                                        className: d()(c4.h$, { [c4.Ah]: n }),
                                                        width: c3,
                                                        height: c3,
                                                        mask: n ? c0.Ay.Masks.VOICE_USER_SUMMARY_ITEM : null,
                                                        children: (0, u.jsx)(cQ.eu, {
                                                            src: e.getAvatarURL(i, c3),
                                                            size: c5,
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
                                                      className: c4.OS,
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
                        className: c4.ne,
                        children: [
                            (0, u.jsx)(cJ.d, {
                                label: eA.intl.string(ek.default["GXR2+3"]),
                                hideLabel: !0,
                                checked: a,
                                disabled: n,
                                onChange: (e) => (0, cz.h0)(t, e),
                            }),
                            (0, u.jsx)(nc.m, {
                                text: S,
                                ariaHidden: !0,
                                children: (0, u.jsx)(nX.D, {
                                    className: c4.b,
                                    onClick: cz.l7,
                                    "aria-label": S,
                                    "data-testid": "conjure-collaborator-chat-bar-dismiss",
                                    children: (0, u.jsx)(rh.XSmallIcon, { size: "xs", color: "currentColor" }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var c7 = n(957071),
    c8 = n(927659),
    c9 = n(351906),
    de = n(407653),
    dt = n(322915);
function dn(e) {
    let { id: t, projectId: n, suggestions: l, selectedIndex: r, onHover: i, onSelect: a } = e,
        s = (0, m.bG)([c9.A], () => c9.A.hidePersonalInformation ?? !1),
        o = `${t}-users`,
        c = `${t}-files`;
    if (0 === l.length) return null;
    let d = l.map((e, t) =>
            "user" === e.kind
                ? (0, u.jsx)(
                      c8.Ay.User,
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
                      c8.Ay.Generic,
                      {
                          index: t,
                          text: e.file.name,
                          icon: (0, u.jsx)(de.A, { projectId: n, file: e.file, className: dt.Vk }),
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
    return (0, u.jsx)(c8.Ay, {
        id: t,
        className: dt.nx,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, u.jsxs)("div", {
            id: t,
            role: "listbox",
            "aria-label": eA.intl.string(ek.default.Vb3sUg),
            children: [
                h.length > 0
                    ? (0, u.jsx)(dl, { titleId: o, title: eA.intl.string(ek.default.Vb3sUg), children: h })
                    : null,
                p.length > 0
                    ? (0, u.jsx)(dl, { titleId: c, title: eA.intl.string(ek.default.zA5KLM), children: p })
                    : null,
            ],
        }),
    });
}
function dl(e) {
    let { titleId: t, title: n, children: l } = e;
    return (0, u.jsxs)("div", {
        role: "group",
        "aria-labelledby": t,
        children: [
            (0, u.jsx)(k.E, { id: t, variant: "body-xs/semibold", color: "text-muted", className: dt.Gf, children: n }),
            l,
        ],
    });
}
var dr = n(110384),
    di = n(514042),
    da = n(50311);
function ds(e) {
    let t,
        { projectId: n, queued: l } = e,
        r = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.id),
        i = (0, m.bG)([tI.A], () => !tI.A.isSaving(n), [n]);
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
                ) && nV.O.announce(eA.intl.formatToPlainString(ek.default.REnNUn, { count: l.length }), "polite"));
        }, [l]),
        0 === l.length)
    )
        return null;
    if (1 === l.length) {
        let e = l[0];
        return (0, u.jsx)("div", {
            className: da.NY,
            role: "region",
            "aria-label": eA.intl.string(ek.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsx)("ul", {
                className: da.p_,
                children: (0, u.jsx)(dc, {
                    message: e,
                    steerable: i,
                    showQueuedPrefix: !0,
                    isSingle: !0,
                    onAction: sJ(n, e, r),
                }),
            }),
        });
    }
    return (0, u.jsx)(du, { projectId: n, queued: l, currentUserId: r, steerable: i });
}
function du(e) {
    let { projectId: t, queued: n, currentUserId: l, steerable: r } = e,
        [i, a] = o.useState(!0),
        s = n[0],
        c = eA.intl.formatToPlainString(ek.default.FcsvKd, { count: n.length }),
        d = eA.intl.string(ek.default["+iqa8J"]);
    if (i) {
        let e = s.attachments?.length ?? 0;
        return (0, u.jsx)("div", {
            className: da.NY,
            role: "region",
            "aria-label": eA.intl.string(ek.default.hzgPbZ),
            "data-testid": "conjure-queued-bar",
            children: (0, u.jsxs)(nX.D, {
                className: da.eB,
                "aria-expanded": !1,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!1),
                children: [
                    (0, u.jsxs)("div", {
                        className: da.cQ,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/semibold",
                                color: "text-muted",
                                className: da.Pl,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: da.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            null != s.in_reply_to
                                ? (0, u.jsx)("span", {
                                      className: da.t8,
                                      "aria-hidden": !0,
                                      children: (0, u.jsx)(dr.ArrowAngleLeftUpIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  })
                                : null,
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "" === s.content ? "text-muted" : "text-default",
                                className: da.Qs,
                                children: "" !== s.content ? s.content : eA.intl.string(ek.default["07XimM"]),
                            }),
                            e > 0
                                ? (0, u.jsxs)("span", {
                                      className: da.be,
                                      "aria-hidden": !0,
                                      children: [
                                          (0, u.jsx)(di.FileIcon, { size: "xxs", color: "currentColor" }),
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
                    (0, u.jsx)(ar.ChevronSmallUpIcon, { size: "xxs", color: "currentColor", className: da.ai }),
                ],
            }),
        });
    }
    return (0, u.jsxs)("div", {
        className: da.NY,
        role: "region",
        "aria-label": eA.intl.string(ek.default.hzgPbZ),
        "data-testid": "conjure-queued-bar",
        children: [
            (0, u.jsxs)(nX.D, {
                className: da.wx,
                "aria-expanded": !0,
                "data-testid": "conjure-queued-bar-toggle",
                onClick: () => a(!0),
                children: [
                    (0, u.jsxs)("div", {
                        className: da.TK,
                        children: [
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-default",
                                className: da.DD,
                                children: c,
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: da.me,
                                "aria-hidden": !0,
                                children: "\xb7",
                            }),
                            (0, u.jsx)(k.E, {
                                tag: "span",
                                variant: "body-xs/normal",
                                color: "text-muted",
                                className: da.VA,
                                children: d,
                            }),
                        ],
                    }),
                    (0, u.jsx)(ry.ChevronSmallDownIcon, { size: "xxs", color: "currentColor", className: da.ai }),
                ],
            }),
            (0, u.jsx)(rf.Ch, {
                className: da.XG,
                overflow: "auto",
                scrollbarGutter: !1,
                children: (0, u.jsx)("ul", {
                    className: da.p_,
                    children: n.map((e) =>
                        (0, u.jsx)(dc, { message: e, steerable: r, onAction: sJ(t, e, l) }, e.render_id),
                    ),
                }),
            }),
        ],
    });
}
function dc(e) {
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
    let A = eA.intl.string(ek.default.urZwpN),
        I = eA.intl.string(ek.default.CXtLD2),
        S = eA.intl.string(ek.default.DOb1HM),
        C = y > 0 ? eA.intl.formatToPlainString(ek.default.JYmH0X, { count: y }) : null;
    return (0, u.jsxs)("li", {
        className: d()(da.nM, { [da.n6]: r, [da.cE]: w }),
        "data-testid": "conjure-queued-row",
        onMouseEnter: b ? () => g(!0) : void 0,
        onMouseLeave: b ? () => g(!1) : void 0,
        children: [
            (0, u.jsxs)("div", {
                className: d()(da.cQ, { [da.Dy]: w }),
                "data-testid": "conjure-queued-row-main",
                children: [
                    l
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(nc.m, {
                                      text: eA.intl.string(ek.default["+iqa8J"]),
                                      ariaHidden: !0,
                                      children: (0, u.jsx)("span", {
                                          className: da.Pl,
                                          children: (0, u.jsx)(k.E, {
                                              tag: "span",
                                              variant: "body-sm/semibold",
                                              color: "text-muted",
                                              children: eA.intl.string(ek.default["8gvVyp"]),
                                          }),
                                      }),
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: da.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                              ],
                          })
                        : null,
                    null != c
                        ? (0, u.jsx)(nc.m, {
                              text: eA.intl.string(ek.default.U7OSHS),
                              ariaHidden: !0,
                              children: (0, u.jsx)("span", {
                                  className: d()(da.t8, { [da.c$]: w }),
                                  children: (0, u.jsx)(dr.ArrowAngleLeftUpIcon, { size: "xxs", color: "currentColor" }),
                              }),
                          })
                        : null,
                    "" === a
                        ? (0, u.jsx)(k.E, {
                              id: f,
                              tag: "span",
                              variant: "body-sm/normal",
                              color: "text-muted",
                              className: da.Qs,
                              children: eA.intl.string(ek.default["07XimM"]),
                          })
                        : (0, u.jsx)("span", {
                              className: da.Wn,
                              tabIndex: b ? 0 : void 0,
                              onFocus: b ? () => v(!0) : void 0,
                              onBlur: b ? () => v(!1) : void 0,
                              children: (0, u.jsx)("span", {
                                  ref: h,
                                  className: d()(da.Qs, { [da.Rh]: w }),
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
                        ? (0, u.jsx)(nc.m, {
                              text: C,
                              ariaHidden: !0,
                              children: (0, u.jsxs)("span", {
                                  className: da.be,
                                  "aria-label": C,
                                  children: [
                                      (0, u.jsx)(di.FileIcon, { size: "xxs", color: "currentColor" }),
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
                      className: da.o1,
                      children: [
                          n
                              ? (0, u.jsx)(nc.m, {
                                    text: S,
                                    ariaHidden: !0,
                                    children: (0, u.jsx)(nX.D, {
                                        className: da.xy,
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
                          (0, u.jsx)(nc.m, {
                              text: A,
                              ariaHidden: !0,
                              children: (0, u.jsx)(nX.D, {
                                  className: da.DT,
                                  "aria-label": A,
                                  "aria-describedby": f,
                                  "data-testid": "conjure-queued-row-remove",
                                  onClick: () => i("cancel"),
                                  children: (0, u.jsx)(rh.XSmallIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
let dd = Object.freeze({ x: 0.5, y: 0.5 });
function df(e) {
    return "" !== e.trim();
}
function dm(e) {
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
let dh = "[conjure:selected] ",
    dp = " \u2014 ";
function dg(e) {
    if (!e.startsWith(dh)) return null;
    let t = e.indexOf("\n"),
        n = -1 === t ? e : e.slice(0, t),
        l = -1 === t ? "" : e.slice(t + 1),
        r = n.slice(dh.length),
        i = r.indexOf(dp),
        a = (-1 === i ? r : r.slice(0, i)).trim();
    return "" === a ? null : { label: a, body: l };
}
var dx = n(300024);
function dv(e) {
    let { replyingTo: t, onCancel: n, onJumpTo: l, attachedBelow: r = !1 } = e,
        i = (0, cY.vm)("user" === t.role ? t.userId : void 0),
        a = (0, r5.tx)(i),
        s = "assistant" === t.role ? "Conjure" : (a ?? eA.intl.string(eA.t.KD6OJJ)),
        c = o.useMemo(() => dg(t.content), [t.content]),
        f = (c?.body ?? t.content).replace(/\s+/g, " ").trim(),
        m = "" !== f ? (0, cW.Lj)(f) : (t.previewFallback ?? "");
    return (0, u.jsxs)("div", {
        className: d()(dx.eU, { [dx.v9]: r }),
        "data-testid": "conjure-reply-bar",
        children: [
            (0, u.jsxs)(nX.D, {
                className: dx.aC,
                onClick: l,
                "aria-label": eA.intl.formatToPlainString(eA.t.EpJL4E, { username: s }),
                children: [
                    (0, u.jsx)(k.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: dx.Pf,
                        children: eA.intl.format(eA.t["8E4GxS"], {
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
                                      className: dx.me,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, u.jsx)(k.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: dx.VH,
                                      children: m,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, u.jsx)(nc.m, {
                text: eA.intl.string(eA.t.jSnJGT),
                ariaHidden: !0,
                children: (0, u.jsx)(nX.D, {
                    className: dx.b,
                    onClick: n,
                    "aria-label": eA.intl.string(eA.t.jSnJGT),
                    "data-testid": "conjure-reply-bar-cancel",
                    children: (0, u.jsx)(cy.CircleXIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
var db = n(50583),
    dj = n(719442),
    dy = n(408018),
    dw = n(186306),
    dk = n(323350),
    dA = n(35277),
    dI = n(306749),
    dS = n(267102),
    dC = n(95701),
    dN = n(259691);
let dE = (0, dC.createChannelRecord)({ id: "1", type: e1.rbe.DM });
function d_(e) {
    let t = cv.VW.end(e, []);
    return { anchor: t, focus: t };
}
function dM(e) {
    return (0, dk.WO)(cv.VW.richValue(e), { mode: "raw" });
}
function dP(e, t) {
    ((e.children = (0, dy.x7)(t)), (e.selection = d_(e)), e.onChange());
}
function dR(e) {
    let { attributes: t, children: n, element: l } = e;
    if ("hostInlineVoid" !== l.type) return null;
    let r = new RegExp(sZ.$c.source).exec(l.raw)?.[1];
    return null == r
        ? null
        : (0, u.jsxs)("span", { ...t, contentEditable: !1, children: [(0, u.jsx)(dN.A, { attachmentId: r }), n] });
}
var dT = n(719818),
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
                onJumpToReplying: h,
                replyFocusNonce: p = 0,
                confirmBeforeSend: g,
                onInterrupt: x,
                onUploadFile: v,
                onApprove: b,
                onSendToOtherProjects: j,
                questionOpen: y = !1,
                secretPending: w = !1,
                onDraftHasTextChange: A,
                modelSettings: I,
                onModelSettingsChange: S,
                queued: C = [],
                visible: N = !0,
            } = e,
            E = n && !r,
            _ = (0, cz.Us)(t),
            [M, P] = o.useState(!1),
            R = o.useRef(null),
            T = o.useRef(null),
            L = (function (e) {
                let t = o.useContext(dS.Ay),
                    [n] = o.useState(() => {
                        let n = (0, dj.ie)();
                        return (
                            (n.children = (0, dy.x7)(e)),
                            (n.selection = d_(n)),
                            (0, dI.a)({
                                editor: n,
                                chatInputType: t5.oU.GENERIC_RICH_TEXTAREA,
                                channel: dE,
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
                                        dw.o.withMergedEntry(e, () =>
                                            cv.VW.withoutNormalizing(e, () => {
                                                for (let { raw: t, path: l, start: r, end: i } of n.reverse())
                                                    dA.b.textToVoid(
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
            [D, F] = o.useState(() => dM(L));
        (0, cK.N$)(D);
        let O = o.useRef(D),
            [G, U] = o.useState(null),
            $ = o.useCallback(() => {
                let e = dM(L);
                (e !== O.current && ((O.current = e), (0, cB.I)(t, e), F(e)),
                    U(
                        (function (e) {
                            let { selection: t } = e;
                            if (null == t || !cv.ZF.isCollapsed(t)) return null;
                            let [n] = cv.VW.node(e, t.anchor.path);
                            return cv.l5.isText(n) ? n.text.slice(0, t.anchor.offset) : null;
                        })(L),
                    ));
            }, [L, t]),
            B = o.useCallback((e) => dP(L, e), [L]),
            z = "" !== D.trim(),
            K = (function (e) {
                let { beginInsertion: t, projectId: n, visible: l } = e,
                    r = (0, m.bG)([r4.default], () => r4.default.getCurrentUser()?.isStaff() === !0),
                    [i, a] = o.useState("idle"),
                    s = o.useRef(null),
                    u = o.useRef([]),
                    c = o.useCallback(() => u.current, []),
                    d = o.useCallback(() => {
                        let e = s.current;
                        return ((s.current = null), e?.closeMicrophone?.(), e?.socket.close(), e);
                    }, []),
                    f = o.useCallback(() => {
                        let e = d();
                        null != e && (a("idle"), e.write(""));
                    }, [d]),
                    h = o.useCallback(() => {
                        let e = s.current;
                        if (null != e) {
                            if (null == e.closeMicrophone) return void f();
                            (a("finishing"), e.socket.finish(e.closeMicrophone()));
                        }
                    }, [f]),
                    p = o.useCallback(() => {
                        if (null != s.current) return;
                        u.current = [];
                        let e = t(),
                            l = {
                                write: e,
                                closeMicrophone: null,
                                socket: new cC({
                                    projectId: n,
                                    onText: e,
                                    onEnd: function (e) {
                                        r(
                                            (function (e) {
                                                switch (e) {
                                                    case "finished":
                                                        return null;
                                                    case "silence":
                                                        return eA.intl.string(ek.default["2GdJa/"]);
                                                    case "max_length":
                                                        return eA.intl.string(ek.default["+EEe/G"]);
                                                    case "ai_limit":
                                                        return eA.intl.string(ek.default.Z0hyNL);
                                                    default:
                                                        return eA.intl.string(ek.default.RD6OfA);
                                                }
                                            })(e),
                                        );
                                    },
                                }),
                            };
                        function r(e) {
                            s.current === l && (d(), a("idle"), null != e && sU.A.showToast({ text: e }));
                        }
                        ((s.current = l),
                            a("listening"),
                            (async function () {
                                try {
                                    await (async function () {
                                        if (!(await cI.A.requestPermission(cR.iL.AUDIO))) return void r(null);
                                        if (s.current !== l) return;
                                        let e = await (async (e) => {
                                            let t = (0, rF.v)();
                                            if (null == t) throw Error("Web Audio is not supported");
                                            let n = t.resume(),
                                                l = await (async function () {
                                                    let e = await c_(),
                                                        t = await cM(e);
                                                    if (null != e) return t;
                                                    let n = await c_();
                                                    return null == n ||
                                                        t.getAudioTracks()[0]?.getSettings().deviceId === n
                                                        ? t
                                                        : (cP(t), cM(n));
                                                })(),
                                                r = t.createMediaStreamSource(l),
                                                i = null,
                                                a = () => {},
                                                s = new Promise((e) => {
                                                    a = e;
                                                });
                                            function u() {
                                                return (cP(l), r.disconnect(), i?.port.postMessage("close"), s);
                                            }
                                            try {
                                                (await t.audioWorklet.addModule(cE),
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
                                            (u.current.push(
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
                                        s.current !== l ? e() : ((l.closeMicrophone = e), await l.socket.open());
                                    })();
                                } catch {
                                    r(eA.intl.string(ek.default.pACKDR));
                                }
                            })());
                    }, [t, n, d, h]);
                return (
                    o.useLayoutEffect(
                        () => () => {
                            null != d() && a("idle");
                        },
                        [n, d],
                    ),
                    o.useEffect(() => (l ? h : void 0), [l, h]),
                    { enabled: r && !0, phase: i, getLevels: c, start: p, confirm: h, cancel: f }
                );
            })({
                beginInsertion: o.useCallback(
                    () =>
                        (function (e) {
                            var t, n;
                            let l = e.children,
                                r = cv.VW.end(e, []),
                                i = e.selection?.focus ?? r,
                                { path: a, offset: s } = null == cv.VW.void(e, { at: i }) ? i : r,
                                [u] = cv.VW.node(e, a),
                                o = cv.l5.isText(u) ? u.text : "",
                                c = 0 === s && a[a.length - 1] > 0,
                                d =
                                    ((t = o.slice(0, s)),
                                    (n = o.slice(s)),
                                    { prefix: /\S$/.test(t) ? " " : "", suffix: /^[^\s.,!?;:)]/.test(n) ? " " : "" }),
                                f = c ? " " : d.prefix,
                                { suffix: m } = d,
                                h = null;
                            function p(t) {
                                cv.VW.withoutNormalizing(e, () => {
                                    if (null != h) {
                                        for (let t of [...e.children])
                                            e.apply({ type: "remove_node", path: [0], node: t });
                                        l.forEach((t, n) => e.apply({ type: "insert_node", path: [n], node: t }));
                                    }
                                    "" !== t && e.apply({ type: "insert_text", path: a, offset: s, text: t });
                                    let n = { path: a, offset: s + Math.max(0, t.length - m.length) };
                                    dA.b.select(e, { anchor: n, focus: n });
                                });
                            }
                            return (t) => {
                                let n = "" === t ? "" : `${f}${t}${m}`;
                                n !== (h ?? "") &&
                                    (null == h
                                        ? dw.o.withSingleEntry(e, () => p(n))
                                        : dw.o.withMergedEntry(e, () => p(n)),
                                    (h = n));
                            };
                        })(L),
                    [L],
                ),
                projectId: t,
                visible: N,
            }),
            W = "idle" !== K.phase,
            H = o.useRef(!1);
        o.useEffect(() => {
            (H.current && !W && dB(e8.current) && cv.VW.focus(L), (H.current = W));
        }, [W, L]);
        let X = W
                ? K.confirm
                : E
                  ? function () {
                        (ch.rL.blur(L), K.start());
                    }
                  : null,
            Y = o.useRef(null);
        o.useEffect(() => A?.(z), [z, A]);
        let Z = o.useRef(t);
        o.useLayoutEffect(() => {
            Z.current !== t && ((Z.current = t), P(!1), dP(L, s1.A.getDraft(t)));
        }, [L, t]);
        let J = (0, m.bG)([tw.Ay], () => tw.Ay.isSubmitButtonEnabled),
            [en, ea] = o.useState(!1),
            [es, eu] = o.useState(!1);
        (o.useEffect(() => {
            i ? eu(!1) : (en && eu(!0), ea(!1));
        }, [i, en]),
            o.useEffect(() => {
                if (!es) return;
                let e = setTimeout(() => eu(!1), dG);
                return () => clearTimeout(e);
            }, [es]));
        let {
                drafts: eo,
                addFiles: ec,
                pasteFiles: ed,
                removeDraft: ef,
                settled: em,
                takeRefs: eg,
            } = (0, lT.FM)({ projectId: t, surface: "chat", onUploadFile: v }),
            ex = Q.useState((e) => {
                let n = null == t ? null : e.byProject[t];
                return null != n && V(n);
            }),
            ev = Q.useState((e) => (null == t ? null : (e.byProject[t]?.chatFocusRequest ?? null))),
            eb = o.useRef(ev);
        (o.useEffect(() => {
            let e = eb.current;
            ((eb.current = ev), N && E && null != e && null != ev && ev !== e && cv.VW.focus(L));
        }, [ev, N, E, L]),
            o.useEffect(() => {
                E && p > 0 && cv.VW.focus(L);
            }, [p, E, L]));
        let ej = o.useRef(0),
            [ey, ew] = o.useState(0),
            eI = o.useRef(0),
            eS = o.useCallback(() => {
                ((eI.current += 1), ew(eI.current));
            }, []),
            eC = o.useCallback(() => ew(0), []),
            eN = (0, lC.Rv)();
        ((0, eh.mL)(t, N && !eN && !W, (e) => {
            (B((0, eh.hC)(O.current, e)), E)
                ? (cancelAnimationFrame(ej.current),
                  (ej.current = requestAnimationFrame(() => {
                      (cv.VW.focus(L), (L.selection = d_(L)), L.onChange(), eS());
                  })))
                : eS();
        }),
            o.useEffect(() => () => cancelAnimationFrame(ej.current), []));
        let eE = o.useRef(!1);
        o.useEffect(() => {
            if (!N) {
                eE.current = !1;
                return;
            }
            if (eN) {
                eE.current = !0;
                return;
            }
            if (eE.current || !E) return;
            let e = requestAnimationFrame(() => {
                ((eE.current = !0), dB(e8.current) && cv.VW.focus(L));
            });
            return () => cancelAnimationFrame(e);
        }, [N, E, eN, L]);
        let e_ = "" !== D.trim() || eo.length > 0 || ex,
            eM = E && e_ && em && !W,
            [eP, eR] = o.useState(null),
            eT = o.useCallback(() => eR(null), []);
        o.useEffect(() => {
            if (null == eP) return;
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(() => eR(null));
                });
            return () => {
                (cancelAnimationFrame(t), 0 !== e && cancelAnimationFrame(e));
            };
        }, [eP]);
        let eL = (0, cH.rU)(t),
            [eD, eF] = o.useState(null),
            [eO, eq] = o.useState(0),
            eG = o.useMemo(() => (null != G && E ? (0, cW.OG)(G, G.length) : null), [G, E]),
            eU = eG?.start ?? null;
        o.useEffect(() => {
            null == eU ? eF(null) : (0, cH.IP)(t);
        }, [eU, t]);
        let e$ = eU === eD ? null : eG,
            eB = cZ(t, e$?.text ?? null),
            ez = cZ(t, D.includes("@") ? "" : null, !1),
            eK = o.useMemo(() => (null == e$ ? [] : (0, cW.l$)(eB, eL, e$.text)), [e$, eB, eL]),
            eW = e$?.text;
        o.useEffect(() => eq(0), [eW]);
        let eH = eK.length > 0,
            eV = Math.min(eO, Math.max(0, eK.length - 1)),
            eX = o.useId(),
            eY = o.useCallback(
                (e) => {
                    let t = eK[e];
                    null != e$ &&
                        null != t &&
                        (function (e, t, n) {
                            let { selection: l } = e;
                            if (null == l) return;
                            let { path: r, offset: i } = l.anchor;
                            (dA.b.select(e, { anchor: { path: r, offset: t }, focus: { path: r, offset: i } }),
                                dA.b.insertText(e, `${n} `));
                        })(L, e$.start, "user" === t.kind ? `<@${t.user.id}>` : `<file:${t.file.id}>`);
                },
                [eK, e$, L],
            ),
            eZ = o.useCallback(() => {
                if (!eM) return;
                let e = (0, cW.wl)(D, ez),
                    n = _ ? (0, cz.kn)(e) : e;
                function l() {
                    let e = eg(),
                        l = ex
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
                                              { nonce: a, messageKey: s } = (0, ep.Wx)(e, t, r, i),
                                              u = { projectId: e, nonce: a, job: null, thumbUrl: null };
                                          (iS.set(s, u),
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
                                                                  l = ri(e),
                                                                  r = ri(e);
                                                              if (null == l || null == r) return null;
                                                              return (
                                                                  rr(r.ctx, t, e),
                                                                  l.ctx.drawImage(n, 0, 0),
                                                                  l.ctx.drawImage(r.canvas, 0, 0),
                                                                  await l.toBlob()
                                                              );
                                                          } finally {
                                                              n.close();
                                                          }
                                                      })(e, n),
                                                  upload: (t) =>
                                                      (0, lM.vX)(e, new File([t], "sketch.webp", { type: t.type })),
                                                  isStaged: (t) => (0, lM.n6)(e, t.id),
                                                  send: (n) =>
                                                      (0, ep.dv)(e, t, [...r, n], {
                                                          nonce: a,
                                                          ...(null != i ? { inReplyTo: i } : {}),
                                                      }),
                                                  update: (e, t) => {
                                                      (null != t &&
                                                          null == u.thumbUrl &&
                                                          (u.thumbUrl = URL.createObjectURL(t)),
                                                          iN(s, {
                                                              status: e,
                                                              thumbUrl: u.thumbUrl,
                                                              retry: () => u.job?.retry(),
                                                          }),
                                                          "sent" === e &&
                                                              (iS.delete(s),
                                                              window.setTimeout(() => {
                                                                  (iN(s, null),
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
                    })(d$(e8.current), ts.current, (0, cW.Lj)(D));
                    ("" !== a && eR(a), B(""), eF(null));
                }
                null == g || (0, cz.bc)(n) ? l() : g(l);
            }, [eM, ex, t, D, ez, _, s, c, f, g, eg, B]),
            eQ = o.useCallback(
                (e) => {
                    (e.preventDefault(), eZ());
                },
                [eZ],
            ),
            eJ = o.useCallback(() => {
                null != x && !en && (ea(!0), x(), E && cv.VW.focus(L));
            }, [x, en, E, L]),
            e0 = (i && null != x) || es,
            e2 = null != I && null != S;
        !(e2 && (!W || _)) && M && P(!1);
        let e4 = o.useCallback(
                (e) => {
                    ((0, cz.h0)(t, e), W && !e && P(!1));
                },
                [t, W],
            ),
            e5 = o.useCallback(() => {
                T.current = M;
            }, [M]),
            e3 = o.useCallback(
                (e) => {
                    let n = T.current;
                    ((T.current = null), e2) ? P(!(0 !== e.detail && null != n ? n : M)) : (0, cz.h0)(t, !1);
                },
                [e2, t, M],
            ),
            e6 = o.useCallback(
                (e) => {
                    if (eH && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
                        let t = eK.length;
                        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
                            (e.preventDefault(), eq((eV + ("ArrowDown" === e.key ? 1 : t - 1)) % t));
                            return;
                        }
                        if ("Enter" === e.key || "Tab" === e.key) {
                            (e.preventDefault(), e.nativeEvent.stopImmediatePropagation(), eY(eV));
                            return;
                        }
                        if ("Escape" === e.key) {
                            (e.preventDefault(), e.stopPropagation(), eF(e$?.start ?? null));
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
                        null != b && (e.preventDefault(), b());
                        return;
                    }
                    "Enter" !== e.key || e.shiftKey || (e.preventDefault(), eZ());
                },
                [eZ, b, eH, eK.length, eV, eY, e$, t, c, f],
            ),
            e7 = o.useCallback(
                (e) => {
                    E && ed(e);
                },
                [E, ed],
            );
        (0, cb.Vo)({
            event: e1.jej.GLOBAL_CLIPBOARD_PASTE,
            handler: (e) => {
                let { event: t } = e;
                return e7(t);
            },
        });
        let e8 = o.useRef(null),
            e9 = o.useCallback(() => {
                let e = O.current;
                j?.((0, cW.Lj)(e), () => {
                    O.current !== e || H.current || B("");
                });
            }, [j, B]),
            [te, tt] = o.useState(0),
            [tn, tl] = o.useState(!1);
        o.useEffect(() => {
            if (0 === D.length) return void tl(!1);
            let e = d$(e8.current);
            if (null != e) {
                let t = (function (e) {
                    let t = e.ownerDocument.getSelection(),
                        n = e.closest("form");
                    if (null == n || null == t || 0 === t.rangeCount || !e.contains(t.anchorNode)) return null;
                    let l = t.getRangeAt(0).getBoundingClientRect();
                    return 0 === l.height ? null : l.left - n.getBoundingClientRect().left;
                })(e);
                null != t && tt(t);
            }
            tl(!0);
            let t = setTimeout(() => tl(!1), dq);
            return () => clearTimeout(t);
        }, [D]);
        let tr = o.useMemo(() => ({ "--custom-glow-x": `${te}px` }), [te]),
            ti = tn ? ` ${dT.EB}` : "",
            ta = a
                ? eA.intl.string(ek.default.qqlUiW)
                : r
                  ? eA.intl.string(ek.default.Z0hyNL)
                  : E || l
                    ? ex
                        ? eA.intl.string(ek.default["6rXxwa"])
                        : w
                          ? eA.intl.string(ek.default.VxH5vv)
                          : _
                            ? eA.intl.string(ek.default["0/ll2Z"])
                            : y
                              ? eA.intl.string(ek.default.IevBEw)
                              : eA.intl.string(i ? ek.default["0BJa/0"] : ek.default.TEeU7z)
                    : eA.intl.string(ek.default.zZ9NgM),
            ts = o.useRef(0),
            tu = o.useRef(null),
            to = o.useCallback((e) => {
                if ((tu.current?.disconnect(), null == e)) return;
                ts.current = e.clientWidth;
                let t = new ResizeObserver(() => {
                    ts.current = e.clientWidth;
                });
                (t.observe(e), (tu.current = t));
            }, []),
            tc = o.useId(),
            td = o.useId(),
            tf = eP ?? ta,
            tm = "" === D && "" !== tf;
        return (0, u.jsxs)("form", {
            onSubmit: eQ,
            onFocus: () => Y.current?.bumpDispatchPriority(),
            className: dT.DA,
            children: [
                (0, u.jsx)(cb.Ah, {
                    ref: Y,
                    children: (0, u.jsx)(cb.EG, {
                        event: e1.jej.RECORD_VOICE_MESSAGE,
                        handler: K.enabled && N ? X : null,
                    }),
                }),
                eH
                    ? (0, u.jsx)(dn, {
                          id: eX,
                          projectId: t,
                          suggestions: eK,
                          selectedIndex: eV,
                          onHover: eq,
                          onSelect: eY,
                      })
                    : null,
                C.length > 0 ? (0, u.jsx)(ds, { projectId: t, queued: C }) : null,
                null != c && null != f
                    ? (0, u.jsx)(dv, { replyingTo: c, onCancel: f, onJumpTo: h, attachedBelow: C.length > 0 })
                    : null,
                (0, u.jsx)(c6, { projectId: t, disabled: !E, attachedBelow: C.length > 0 || (null != c && null != f) }),
                eo.length > 0 || ex
                    ? (0, u.jsxs)("div", {
                          className: dT.lN,
                          children: [
                              eo.map((e) => (0, u.jsx)(lT.Nl, { draft: e, drafts: eo, onRemove: ef }, e.localId)),
                              ex ? (0, u.jsx)(ck, { projectId: t }) : null,
                          ],
                      })
                    : null,
                ey > 0
                    ? (0, u.jsx)("span", {
                          className: dT.bp,
                          "data-testid": "conjure-composer-highlight",
                          children: (0, u.jsx)(cU.A, { onDone: eC }, ey),
                      })
                    : null,
                (0, u.jsx)("span", { className: `${dT.wg} ${dT.LP}${ti}`, style: tr, "aria-hidden": !0 }),
                (0, u.jsx)("span", { className: `${dT.wg} ${dT.L3}${ti}`, style: tr, "aria-hidden": !0 }),
                (0, u.jsxs)("div", {
                    className: dT.VA,
                    ref: e8,
                    children: [
                        (0, u.jsx)(c7.A, {
                            navId: "conjure-composer-attach",
                            disabled: !E || W,
                            buttonClassName: `${dT.Y0} ${dT.nu}`,
                            iconClassName: dT.Qu,
                            onAddFiles: ec,
                            onSendToOtherProjects: null != j ? e9 : void 0,
                        }),
                        _
                            ? (0, u.jsx)(nc.m, {
                                  text: eA.intl.string(ek.default["5GI2Z0"]),
                                  shouldShow: !M,
                                  ariaHidden: !0,
                                  children: (0, u.jsx)(nX.D, {
                                      innerRef: R,
                                      className: dT.SC,
                                      onMouseDown: e5,
                                      onClick: e3,
                                      "aria-label": eA.intl.string(ek.default["Qcs+fU"]),
                                      "aria-haspopup": e2 ? "dialog" : void 0,
                                      "aria-expanded": e2 ? M : void 0,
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
                                tm
                                    ? (0, u.jsx)("div", {
                                          ref: to,
                                          className: dT.ar,
                                          "aria-hidden": "true",
                                          children: (0, u.jsx)(
                                              dF,
                                              { text: tf, typed: null != eP, onBlur: eT },
                                              N ? "visible" : "hidden",
                                          ),
                                      })
                                    : null,
                                (0, u.jsx)(ty.A, { id: td, children: eA.intl.string(ek.default.ldNl9x) }),
                                (0, u.jsx)(sZ.Fu.Provider, {
                                    value: t,
                                    children: (0, u.jsx)(cx.A, {
                                        editor: L,
                                        containerClassName: d()(dT.sq, dL.dv),
                                        className: dT.jp,
                                        readOnly: !E || W,
                                        canFocus: E && !W,
                                        onChange: $,
                                        onBlur: () => U(null),
                                        onKeyDown: e6,
                                        onPaste: e7,
                                        renderExtraElement: dR,
                                        "aria-labelledby": td,
                                        "aria-describedby": tm ? tc : void 0,
                                        "aria-autocomplete": "list",
                                        "aria-haspopup": "listbox",
                                        "aria-expanded": eH,
                                        "aria-controls": eH ? eX : void 0,
                                        "aria-activedescendant": eH ? ((0, c8.aI)(eV) ?? void 0) : void 0,
                                    }),
                                }),
                                tm ? (0, u.jsx)(ty.A, { id: tc, children: ta }) : null,
                            ],
                        }),
                        (0, u.jsxs)("div", {
                            className: d()(dT.Sz, { [dT.gB]: !W && (e2 || e0) }),
                            children: [
                                K.enabled && !W
                                    ? (0, u.jsx)(cq, { className: dT.Y0, disabled: !E, onClick: K.start })
                                    : null,
                                W
                                    ? (0, u.jsx)(cG, { dictation: K })
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              e2
                                                  ? (0, u.jsx)(c$.A, {
                                                        settings: I.tierSettings,
                                                        tiers: I.tiers,
                                                        choices: I.choices,
                                                        disabled: !E,
                                                        onChange: S,
                                                        collaboratorChatEnabled: _,
                                                        onCollaboratorChatChange: e4,
                                                        open: M,
                                                        onOpenChange: P,
                                                        className: `${dT.Y0} ${dT.$E}`,
                                                        icon: (0, u.jsx)(cg.FiltersHorizontalIcon, {
                                                            size: "custom",
                                                            width: 20,
                                                            height: 20,
                                                            color: "currentColor",
                                                        }),
                                                    })
                                                  : null,
                                              e0
                                                  ? (0, u.jsx)("span", {
                                                        className: dT.Bx,
                                                        onMouseDown: dU,
                                                        children: (0, u.jsx)(nc.m, {
                                                            text: eA.intl.string(ek.default.wiguT0),
                                                            ariaHidden: !0,
                                                            children: (0, u.jsx)("button", {
                                                                type: "button",
                                                                className: `${dT.Y0} ${dT.$E} ${dT.PG}`,
                                                                disabled: en || !i,
                                                                onClick: eJ,
                                                                "aria-label": eA.intl.string(ek.default.wiguT0),
                                                                children: (0, u.jsx)(s4.StopIcon, {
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
                                W && e2 && _
                                    ? (0, u.jsx)(c$.A, {
                                          settings: I.tierSettings,
                                          tiers: I.tiers,
                                          choices: I.choices,
                                          disabled: !E,
                                          onChange: S,
                                          collaboratorChatEnabled: _,
                                          onCollaboratorChatChange: e4,
                                          open: M,
                                          onOpenChange: P,
                                          anchorRef: R,
                                          align: "left",
                                          hideTrigger: !0,
                                      })
                                    : null,
                            ],
                        }),
                        J
                            ? (0, u.jsx)("div", {
                                  className: dT.fF,
                                  children: (0, u.jsx)(db.A, { type: "submit", shape: "square", disabled: !eM }),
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
    dK = n(772461),
    dW = n(825484);
function dH(e) {
    let { projectId: t, approval: n } = e,
        { id: l, host: r, reason: i } = n;
    return (0, u.jsxs)(iK.B, {
        gap: 8,
        align: "start",
        role: "group",
        "aria-label": eA.intl.string(ek.default.W4DsVo),
        children: [
            (0, u.jsx)(k.E, {
                variant: "body-xs/semibold",
                color: "text-brand",
                tag: "span",
                children: eA.intl.string(ek.default.W4DsVo),
            }),
            (0, u.jsx)(k.E, {
                variant: "body-sm/normal",
                color: "text-default",
                selectable: !0,
                children: eA.intl.format(ek.default.E4Gc7e, { host: r }),
            }),
            "" !== i
                ? (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      selectable: !0,
                      children: eA.intl.format(ek.default["5poqiN"], { reason: i }),
                  })
                : null,
            (0, u.jsxs)(dW.e, {
                size: "sm",
                direction: "horizontal",
                children: [
                    (0, u.jsx)(A.$, {
                        variant: "primary",
                        onClick: () => (0, dK.kA)(t, l, "once"),
                        text: eA.intl.string(ek.default.B05C3K),
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        onClick: () => (0, dK.kA)(t, l, "always"),
                        text: eA.intl.string(ek.default["rGv+om"]),
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "secondary",
                        onClick: () => (0, dK.kA)(t, l, "deny"),
                        text: eA.intl.string(ek.default.vWkaSE),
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
        [m, h] = o.useState(() => tw.Ay.useReducedMotion || (null != l && f?.current.has(l) === !0)),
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
    d4 = 0;
function d5() {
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
            return d5().app[t]?.includes(e.id) === !0;
        case "forever":
            return d5().forever.includes(e.id);
    }
}
function d6(e, t) {
    if (null == e.dismissal || d3(e, t)) return;
    let n = d5();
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
    (d4++, d2.forEach((e) => e()));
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
        r = (0, m.bG)([tr.A], () => null != tr.A.getPublishStatus(e), [e]);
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
        l = (0, m.bG)([tw.Ay], () => tw.Ay.useReducedMotion),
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
                          children: (0, u.jsx)(nc.m, {
                              text: eA.intl.string(eA.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(nd.K, {
                                  "aria-label": eA.intl.string(eA.t.WAI6xu),
                                  icon: rh.XSmallIcon,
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
        c = (0, eQ.PR)(s),
        d = c.join(", "),
        f = c.length,
        m = async () => {
            if (null != l && !i.current) {
                i.current = !0;
                try {
                    await (async function (e, t) {
                        let n = (0, eQ.Zu)(await (0, tu.rj)(e, t)),
                            l = new Set(null == n ? [] : (0, eQ.PR)(n)),
                            r = (0, eQ.PR)(t).filter((e) => !l.has(e));
                        0 !== r.length &&
                            (0, ep.dv)(
                                e,
                                eA.intl.formatToPlainString(ek.default.vdTDw0, { permissions: r.join(", ") }),
                            );
                    })(t, l);
                } catch {
                    (0, h.P0)({ text: eA.intl.string(ek.default["Cf+Xxg"]), variant: "critical" });
                } finally {
                    i.current = !1;
                }
            }
        },
        p = () => {
            !a.current &&
                ((a.current = !0),
                (0, ep.dv)(
                    t,
                    eA.intl.formatToPlainString(ek.default.tPn7DK, { permissions: (0, eQ.PR)(n).join(", ") }),
                ) || (a.current = !1));
        };
    return (0, u.jsx)(fx, {
        icon: on.ShieldIcon,
        children:
            "turned_off" === r
                ? eA.intl.format(ek.default["R/h9HT"], { permissions: d, count: f, onRemove: p })
                : "remove" === r
                  ? eA.intl.format(ek.default.SKdPYf, { permissions: d, count: f, onRemove: p })
                  : "allow_or_remove" === r
                    ? eA.intl.format(ek.default.cfst54, { permissions: d, onAllow: m, onRemove: p })
                    : eA.intl.format(ek.default.wROpSg, { permissions: d, onAllow: m }),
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
                          children: (0, u.jsx)(nc.m, {
                              text: eA.intl.string(eA.t.WAI6xu),
                              asContainer: !0,
                              children: (0, u.jsx)(nd.K, {
                                  "aria-label": eA.intl.string(eA.t.WAI6xu),
                                  icon: rh.XSmallIcon,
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
                (0, u.jsx)(fw, { children: eA.intl.string(ek.default.OJlbhX) }),
                (0, u.jsx)(fk, { children: eA.intl.string(ek.default["3vJBni"]) }),
                (0, u.jsx)(fA, {
                    children: (0, u.jsx)(A.$, {
                        variant: "primary",
                        size: "sm",
                        text: eA.intl.string(ek.default["U/bLzU"]),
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
        children: eA.intl.format(ek.default.fWfeZ8, { onPublish: () => r("outdated_notice") }),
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
                    return null != t && null != n && aS.aI(aS.iu(t), aS.iu(n))
                        ? "turned_off"
                        : null == l
                          ? "remove"
                          : (null == t || aS.aI(aS.iu(l), aS.iu(t))) && null == n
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
                        a = (0, eJ.Ay)(e),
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
                            [tr.A],
                            () => tr.A.isProjectPublishing(e) || tr.A.getPublishStatus(e)?.publishing === !0,
                            [e],
                        ),
                        b = (0, m.bG)(
                            [tr.A],
                            () => {
                                let t = tr.A.getPublishStatus(e)?.publishState;
                                return null != t && (0, lu.lE)(t);
                            },
                            [e],
                        ),
                        [j, y] = (0, m.yK)(
                            [eZ.Ay, ft.Ay],
                            () => {
                                if (eZ.Ay.getProject(e)?.install_scope !== "guild") return [null, null];
                                let t = (0, eQ.Zu)(eZ.Ay.getIntegrationStatus(e)),
                                    n = ft.Ay.getTurnedOffBotPermissions(e);
                                return [t, null != t && null != n ? (0, eQ.JV)(t, n) : null];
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
                                        null != l.proposal || null != l.clarification
                                            ? n.add(e)
                                            : (0, tS.BL)(l) && t.add(e);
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
                                    if ((0, tS.BL)(n)) return n;
                                    if (!(0, tS.B0)(e, t)) break;
                                }
                            }
                            return null;
                        })(t),
                        A = null != tC(t),
                        I = null == k || fc(k) ? null : k,
                        S = null == k || fo(k) || A ? null : k,
                        C = c?.projectEvent?.type === "remixed" ? c.projectEvent : null,
                        N = fa(e, C, c?.id),
                        E = C?.settings_keys?.length ?? 0,
                        _ = (0, m.bG)([sC.A], () => E > 0 && null == sC.A.getSettings(e), [E, e]),
                        M = (0, dK.WT)(e);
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
                            (null == (i = (0, tS.Ji)(t)) || !!(0, tS.B0)(t, t.lastIndexOf(i))) &&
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
            (o.useSyncExternalStore(d7, () => d4),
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
        : !!(0, tS.BL)(e) &&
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
                                  ? eA.intl.formatToPlainString(ek.default.fe4Sjl, { source: t })
                                  : eA.intl.string(ek.default["8RsvL8"])
                              : null != t
                                ? eA.intl.formatToPlainString(ek.default["uYy/XJ"], { source: t })
                                : eA.intl.string(ek.default.wut0GX);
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
            eA.intl.format(n ? ek.default.esEGL5 : ek.default["XrN+Bg"], {
                onOpen: () => (0, eI.D5)({ type: "automod", guildId: t }),
            }),
        ],
    });
}
var fq = n(521277),
    fG = n(587895);
function fU(e) {
    return (0, m.bG)([eZ.Ay, fG.A], () => {
        let t = eZ.Ay.getProject(e);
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
            (i = (0, m.bG)([eZ.Ay, eX.A], () => {
                let e = eZ.Ay.getProject(a);
                return null == e || "guild" !== e.install_scope || null == e.guild_id
                    ? null
                    : (eX.A.getGuild(e.guild_id) ?? null);
            }))
                ? null
                : { guildId: i.id, name: i.name },
        d = (0, m.cf)([eZ.Ay, tr.A, eX.A, eY.A], () => {
            let e = eZ.Ay.getProject(a);
            if (null == e || "guild" !== e.install_scope || null == e.guild_id) return { automod: !1, guildId: null };
            let t =
                    e.supported_surfaces?.includes(eG.q7.AUTOMOD) === !0 ||
                    tr.A.getPublishStatus(a)?.surface === "automod",
                n = eX.A.getGuild(e.guild_id),
                l = null != n && eY.A.can(e1.xBc.MANAGE_GUILD, n);
            return { automod: t, guildId: t && l ? e.guild_id : null };
        });
    return (0, u.jsxs)(k.E, {
        variant: "body-md/normal",
        color: "text-default",
        children: [
            eA.intl.format(
                ((t = s),
                (n = c?.name ?? null),
                (l = d.automod),
                (r = null != n),
                !0 === t.commands_failed
                    ? r
                        ? ek.default.ESu5eZ
                        : ek.default["PrQg+B"]
                    : !0 === t.channel_skipped
                      ? r
                          ? ek.default.ZnQW4S
                          : ek.default.ev23Cw
                      : t.update
                        ? r
                            ? ek.default["LuS8a/"]
                            : ek.default.gQzuLC
                        : l
                          ? ek.default.KORRGl
                          : r
                            ? ek.default["/npn7F"]
                            : ek.default.MOrR29),
                {
                    name: o,
                    server: c?.name ?? "",
                    onOpenServer: () => {
                        null != c && (0, eI.D5)({ type: "server", guildId: c.guildId });
                    },
                },
            ),
            null != d.guildId
                ? (0, u.jsx)(fO, { guildId: d.guildId, update: s.update })
                : !d.automod && s.update && null != s.published_revision
                  ? (0, u.jsx)(fK, { projectId: a, notice: s })
                  : null,
        ],
    });
}
function fK(e) {
    let { projectId: t, notice: n } = e,
        l = (0, fq.Ay)(t, n);
    return null == l
        ? null
        : (0, u.jsxs)(u.Fragment, {
              children: [
                  " ",
                  "sent" === l.state
                      ? eA.intl.format(ek.default["35VEu5"], {
                            sentHook: (e, t) =>
                                (0, u.jsx)(
                                    nX.D,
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
                      : eA.intl.format(ek.default["6/zJpD"], {
                            onSend: () => {
                                let e = (0, fq.tA)(t, l);
                                null != e && (0, f$.A)(e);
                            },
                        }),
              ],
          });
}
var fW = n(505527),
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
    f4 = n(538355),
    f5 = n(715628),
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
        l = (0, m.bG)([tw.Ay], () => tw.Ay.useReducedMotion),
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
              children: (0, u.jsx)(rM.Ay, {
                  children: n.map((e) =>
                      (0, u.jsx)(
                          rM.qv,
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
        : [{ id: "reply", label: eA.intl.string(eA.t["5IEsGx"]), icon: dr.ArrowAngleLeftUpIcon, onClick: e }];
}
function mm(e) {
    return mo.p5 && 0 !== e.length
        ? [
              {
                  id: "copy-text",
                  label: eA.intl.string(eA.t.JrGD7E),
                  icon: rN.CopyIcon,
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
                          label: eA.intl.string(ek.default.CXtLD2),
                          tooltip: eA.intl.string(ek.default.DOb1HM),
                          icon: ms.DoubleChevronSmallRightIcon,
                          onClick: () => l("steer"),
                      },
                      {
                          id: "remove-from-queue",
                          label: eA.intl.string(ek.default.urZwpN),
                          icon: rh.XSmallIcon,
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
                : [{ id: "restore-version", label: eA.intl.string(ek.default.H8Jfhu), icon: lB.UndoIcon, onClick: r }],
        s = null == i ? [] : [{ id: "view-trace", label: "View Trace", icon: mu.BugIcon, onClick: i }];
    return (0, u.jsx)(md, { groupStart: n, actions: [...mf(l), ...a, ...mm(t), ...s] });
}
var mg = n(767059);
let mx = (0, dC.createChannelRecord)({ id: "conjure-builder", type: e1.rbe.DM }),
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
        { content: r } = (0, f4.A)(l ? null : e, mw),
        i = o.useMemo(() => (l ? (0, fY.z2)(cc.U, e, mw).content : null), [l, e]) ?? r,
        a = o.useMemo(() => ({ message: e, channel: mx, compact: !1 }), [e]);
    return "" === t
        ? null
        : null != n
          ? (0, u.jsx)(fJ.Ay, { className: n, message: e, content: i, compact: !1 })
          : (0, f5.A)(a, i);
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
        { content: s } = (0, f4.A)(a ? null : n, mI),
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
            [iJ.A],
            () => ({
                isReplyAuthorBlocked: !l && iJ.A.isBlockedForMessage(n),
                isReplyAuthorIgnored: !l && iJ.A.isIgnoredForMessage(n),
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
        n = (0, cY.vm)(null == e || t ? void 0 : e.userId),
        l = o.useMemo(() => (null == e ? null : dg(e.content)), [e]);
    return {
        referenced: o.useMemo(() => {
            if (null == e || (!t && null == n)) return null;
            let r = l?.body ?? e.content,
                i = "" !== r.trim() ? r : (e.previewFallback ?? ""),
                a = (0, fV.Ay)({ channelId: mx.id, content: i, author: t ? mb : n });
            return (0, fH.rh)({ ...a, id: e.id, timestamp: my(e.createdAt, a.timestamp), state: e1.cmJ.SENT });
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
        f = (0, cY.vm)(l),
        m = o.useMemo(() => (0, fZ.FT)(f, null), [f]),
        { referenced: h, selected: p, isAssistantTarget: g } = mC(a),
        x = o.useMemo(() => dg(t), [t]),
        v = x?.body ?? t,
        b = (0, cW.Qu)(v),
        j = o.useMemo(() => (null == a ? void 0 : { channel_id: mx.id, message_id: a.id }), [a]),
        y = o.useMemo(() => {
            if (null == f) return null;
            let e = (0, fV.Ay)({ channelId: mx.id, content: v, author: f });
            return (0, fH.rh)({
                ...e,
                timestamp: my(n, e.timestamp),
                state: e1.cmJ.SENT,
                ...(null != j ? { type: e1.lAJ.REPLY, message_reference: j } : {}),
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
        { text: d, revealing: f } = ma(t, { streaming: (0, m.bG)([t6.A], () => s && t6.A.isFocused(), [s]) }),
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
                    state: e1.cmJ.SENT,
                    ...(null != b ? { type: e1.lAJ.REPLY, message_reference: b } : {}),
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
                    { ...(0, fV.Ay)({ channelId: mx.id, content: "" }), id: `conjure:${t}`, state: e1.cmJ.SENT },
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
                (ta.h.dispatch({
                    type: "MESSAGE_REACTION_ADD_USERS",
                    channelId: mx.id,
                    messageId: l.id,
                    users: [mv],
                    emoji: e,
                    reactionType: fW.v6.NORMAL,
                }),
                    ta.h.dispatch({
                        type: "MESSAGE_REACTION_SET_FETCHED",
                        channelId: mx.id,
                        messageId: l.id,
                        emoji: e,
                        reactionType: fW.v6.NORMAL,
                    }));
            }
            return (
                t(),
                ta.h.subscribe("CONNECTION_OPEN", t),
                () => {
                    ta.h.unsubscribe("CONNECTION_OPEN", t);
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
    let { onSelect: t, onClose: n = nY.Z_, onReply: l, onRestoreVersion: r, onViewTrace: i } = e;
    return (0, u.jsx)(ny.W, {
        "data-menu-migrated": !0,
        navId: "conjure-turn-context",
        onClose: n,
        "aria-label": eA.intl.string(eA.t.ogxXGq),
        onSelect: t,
        children: (0, u.jsxs)(nw.rX, {
            children: [
                null != l
                    ? (0, u.jsx)(nw.Dr, {
                          id: "reply",
                          label: eA.intl.string(eA.t["5IEsGx"]),
                          icon: dr.ArrowAngleLeftUpIcon,
                          action: l,
                      })
                    : null,
                null != r
                    ? (0, u.jsx)(nw.Dr, {
                          id: "restore-version",
                          label: eA.intl.string(ek.default.H8Jfhu),
                          icon: lB.UndoIcon,
                          action: r,
                      })
                    : null,
                null != i
                    ? (0, u.jsx)(nw.Dr, { id: "view-trace", label: "View Trace", icon: mu.BugIcon, action: i })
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
                ey() && "assistant" === j.role && (0, tS.BL)(j)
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
                          for (let n of ((ev = { projectId: e, traceId: t }), [...ex])) n(e);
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
                          void (0, nY.jA)(t, (e) =>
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
                [t3.A, r4.default, iJ.A],
                () => {
                    let e = t?.status === "pinned" ? t3.A.getChannel(t.channelId) : null;
                    return null == e ? null : (0, iQ.m1)(e, r4.default, iJ.A);
                },
                [t],
            )),
            { outcome: t, pinnedName: n }),
        a = eA.intl.string(ek.default.UGAfl9);
    return null != r
        ? (0, u.jsx)(ih, {
              title: a,
              children: (0, u.jsx)(k.E, {
                  className: m$.r,
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children:
                      "pinned" === r.status
                          ? eA.intl.formatToPlainString(ek.default.gKe6Lw, { channelName: i ?? "" })
                          : eA.intl.string(ek.default["+kpQ3v"]),
              }),
          })
        : (0, u.jsx)(ih, { title: a, children: (0, u.jsx)(mz, { projectId: l }) });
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
            let n = (0, m.bG)([eZ.Ay], () => eZ.Ay.getProject(e), [e]),
                l =
                    ((t = n?.guild_id ?? null),
                    (0, m.yK)(
                        [aN.A, eY.A],
                        () =>
                            null == t
                                ? []
                                : aN.A.getChannels(t)
                                      .VOCAL.map((e) => {
                                          let { channel: t } = e;
                                          return t;
                                      })
                                      .filter(
                                          (e) => e.type === e1.rbe.GUILD_VOICE && eY.A.can(e1.xBc.MANAGE_CHANNELS, e),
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
        f = (0, aw.A)(n, "voice"),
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
                    children: eA.intl.string(ek.default["1vVBAw"]),
                }),
                h.length > 0
                    ? (0, u.jsx)(iB.Z, {
                          selectionMode: "single",
                          label: eA.intl.string(ek.default.peOi1H),
                          placeholder: eA.intl.string(ek.default["9+dfPT"]),
                          options: h,
                          value: r?.id ?? null,
                          onSelectionChange: (e) => i(e),
                          errorMessage: s ? eA.intl.string(ek.default.d7EeAm) : void 0,
                          disabled: a,
                          maxOptionsVisible: 4,
                          fullWidth: !0,
                      })
                    : (0, u.jsx)(k.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: eA.intl.string(ek.default.JVUsIY),
                      }),
                (0, u.jsxs)("div", {
                    className: m$.o,
                    children: [
                        (0, u.jsx)(A.$, {
                            variant: "secondary",
                            size: "sm",
                            text: eA.intl.string(ek.default.Iw0l8o),
                            disabled: a,
                            onClick: d,
                        }),
                        h.length > 0
                            ? (0, u.jsx)(A.$, {
                                  variant: "primary",
                                  size: "sm",
                                  text: eA.intl.string(ek.default.FYI3qr),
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
var mK = n(504972);
function mW(e, t, n) {
    return (0, u.jsx)(mq.A, { userId: e, content: `@${t}` }, n);
}
function mH(e) {
    let { items: t } = e;
    return (0, u.jsx)("ul", {
        className: mK.e,
        children: t.map((e, t) =>
            (0, u.jsx)(
                "li",
                {
                    className: mK.y,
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
                (0, cY.Y_)(l);
            }, [l]);
            let r = (0, m.bG)([r4.default], () => (null == l ? null : r4.default.getUser(l)), [l]),
                i = (0, r5.tx)(r),
                a = fU(e),
                s =
                    (0, m.bG)([eX.A], () => (null == t.guild_id ? null : eX.A.getGuild(t.guild_id)?.name), [
                        t.guild_id,
                    ]) ??
                    ("app_removed" === t.type ? t.guild_name : null) ??
                    eA.intl.string(ek.default.R1tPlP),
                u = "app_removed" === t.type ? t.moved_to_guild_id : void 0,
                c = (0, m.bG)([eX.A], () => (null == u ? null : eX.A.getGuild(u)?.name), [u]),
                d = null == r || null == i ? null : { user: i, userHook: (e, t) => n(r.id, i, t) };
            switch (t.type) {
                case "app_removed":
                    if (null != u) {
                        let e = c ?? t.moved_to_guild_name ?? eA.intl.string(ek.default.R1tPlP);
                        return null == d
                            ? eA.intl.format(ek.default.NVM0sD, { app: a, server: s, newServer: e })
                            : eA.intl.format(ek.default["/hlliy"], { app: a, server: s, newServer: e, ...d });
                    }
                    return null == d
                        ? eA.intl.format(ek.default.Lwsrhg, { app: a, server: s })
                        : eA.intl.format(ek.default.qqePfT, { app: a, server: s, ...d });
                case "bot_removed":
                    return null == d
                        ? eA.intl.format(ek.default.mT7EQG, { app: a, server: s })
                        : eA.intl.format(ek.default["lA/crI"], { app: a, server: s, ...d });
                case "preview_bot_removed":
                    return null == d
                        ? eA.intl.format(ek.default["4LVIeo"], { app: a, server: s })
                        : eA.intl.format(ek.default.YJOV6D, { app: a, server: s, ...d });
                case "app_channel_deleted": {
                    let e = t.channel_name ?? "";
                    return null == d
                        ? eA.intl.format(ek.default["4VQfid"], { channel: e, server: s })
                        : eA.intl.format(ek.default.RlMIJN, { channel: e, server: s, ...d });
                }
                case "remixed":
                    if ("personal_to_server" === t.conversion)
                        return eA.intl.format(ek.default.JWCfwt, { source: t.source_name });
                    if ("server_to_personal" === t.conversion)
                        return eA.intl.format(ek.default.sdBqx4, { source: t.source_name });
                    return eA.intl.format(ek.default.mHCXtm, { source: t.source_name });
                case "voice_channel_pin":
                    return eA.intl.string(ek.default.UGAfl9);
                case "upstream_update_notice":
                    if ("template" === t.source_kind)
                        return null != t.source_name
                            ? eA.intl.format(ek.default.hXeAmx, { source: t.source_name })
                            : eA.intl.string(ek.default.bIEt1i);
                    if (!0 === t.auto_applied)
                        return null != t.source_name
                            ? eA.intl.format(ek.default.q2etFp, { source: t.source_name })
                            : eA.intl.string(ek.default["ra+sQs"]);
                    return null != t.source_name
                        ? eA.intl.format(ek.default["NJZ6X+"], { source: t.source_name })
                        : eA.intl.string(ek.default.BEgrH8);
                case "staff_notice":
                    return t.message;
            }
        })(n, r, mW),
        s = fa(n, r, l),
        c = (0, m.bG)([a7.A], () => null != a7.A.getCopy(n), [n]),
        d = o.useCallback(() => {
            (0, ep.dv)(n, eA.intl.string(ek.default.IzTY5k), void 0, { inReplyTo: l });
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
                          text: eA.intl.string(ek.default.jNjtpQ),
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
                              eA.intl.format(ek.default.YNr0YO, {}),
                              eA.intl.format(ek.default["9BOi1s"], {}),
                              eA.intl.format(ek.default.BjYCsY, {}),
                          ]
                        : [eA.intl.format(ek.default.s8PIYh, {}), eA.intl.format(ek.default.TQN0MY, {})])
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
                    iC.useState((e) => (null == t ? null : (e.byMessageKey[t] ?? null))));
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
                                              null != t ? (0, u.jsx)(rY, { projectId: l, attachments: t }) : null,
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
                                    ? (0, u.jsx)(rY, { projectId: l, attachments: o.attachments })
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
        (0, lS.vq)(i, HTMLElement) &&
        i.dataset.conjureRowKey?.startsWith(r) === !0 &&
        !i.dataset.conjureRowKey.startsWith(`${r}work-`)
        ? i
        : n;
}
let m4 = o.memo(function (e) {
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
        T = (0, m.bG)([tr.A], () => tr.A.getPublishStatus(t)),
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
                                        let t = (0, rg.lt)(e.steps);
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
                                (0, tS.ST)(e) ||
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
                        let i = !(0, tS.BL)(e),
                            a = s5({
                                steps: e.steps,
                                content: e.content,
                                hasProposal: null != e.proposal,
                                hasLiveClarification: n,
                                hasAttachments: (e.attachments?.length ?? 0) > 0,
                            }),
                            s = a.lastStreamedMessage?.key,
                            u = (0, rg.C6)(e.steps, { turnActive: i }),
                            { lastWork: o, open: c } = (0, rg.CT)(u, { turnActive: i }),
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
                                        turnActive: rx(e),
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
        K = o.useRef(null),
        [W] = o.useState(() => (0, dz.eg)(t)),
        H = o.useRef(new Set(W ? F : [])),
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
            "older" === n ? (0, ep.P6)(t) : null != n && q(n);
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
                    (0, ep.P6)(t) && (J.current = e);
                    return;
                }
                (j(),
                    (K.current = () => {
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
                        ((K.current = null), q(null), e?.());
                        return;
                    }
                    ((K.current = e ?? null), q(null));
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
                let u = K.current;
                ((K.current = null), u?.(), Z(), Q());
            }
            H.current = new Set(F);
        }, [t, n, D, F, G.start, G.end, L, x, et, v, j, y, Y, Z, Q]));
    let el = o.useMemo(() => tC(n), [n]),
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
        ei = (0, m.bG)([tI.A], () => tI.A.getQueuedMessages(t), [t]),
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
                        if ((0, tS.ST)(n)) continue;
                        let s = a(n.in_reply_to, "user" === n.role || "queued" === n.acknowledges);
                        if ((null != s && l.set(n.render_id, { direct: s }), "user" === n.role)) {
                            (null != n.user_id && r.add(n.user_id), (t = n.id), i++);
                            continue;
                        }
                        for (let l of (0, rg.B4)(n.steps)) {
                            if ("message" !== l.type) continue;
                            let n = a(l.inReplyTo);
                            (null != n && (e ??= new Map()).set(l.key, n), (t = void 0), (i = 0));
                        }
                        null != e && l.set(n.render_id, { direct: s, prose: e });
                        let u = !(0, tS.B5)(n) && !0 !== n.continued && (0, tS.BL)(n);
                        (("" !== n.content ||
                            (0, tS.B5)(n) ||
                            u ||
                            n.steps.some(rg.Gs) ||
                            null != (0, rg.lt)(n.steps)) &&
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
                : !eu.setupRequestCanceled && (0, tS.BL)(eu)
                  ? eu.awaitingUser
                  : null) ?? void 0,
        ec = (0, m.bG)([sC.A], () => sC.A.getSettings(t)?.secrets, [t]),
        ed = (0, dK.WT)(t),
        ef = o.useMemo(() => sI(n, ec), [n, ec]);
    if (!(0, tS.i_)(n)) {
        if ("loading" === l)
            return (0, u.jsx)("ol", {
                className: d()(dV.x7, dV.jH),
                "aria-busy": !0,
                children: (0, u.jsx)("li", { className: dV.Ub, children: (0, u.jsx)(tn.y, {}) }),
            });
        let e = "unavailable" === l ? ek.default.Td4Sf4 : ek.default.V1QiNz;
        return (0, u.jsx)("ol", {
            className: dV.x7,
            children: (0, u.jsx)(dY, { role: "assistant", children: (0, u.jsx)(mM, { content: eA.intl.string(e) }) }),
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
                                  children: eA.intl.string(ek.default.YR8A2v),
                              }),
                          }),
                      })
                    : null,
                en ? (0, u.jsx)(f_, { projectId: t, messages: n, draftHasText: !0 === a, onAskForIdeas: i }) : null,
            ],
        }),
    });
});
var m5 = n(731084),
    m3 = n(336288),
    m6 = n(966507),
    m7 = n(187447);
function m8(e) {
    let { activity: t, id: n } = e,
        l = (0, tk.j)(),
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
            children: (0, u.jsx)(rf.Ch, {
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
        y = (0, m5.xu)({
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
        A = (0, m5.e5)(y, l, w),
        I = y === m5.kx["0"],
        S = y === ek.default.rOmyii,
        [C, N] = o.useState(p ?? A),
        [E, _] = o.useState(S);
    E !== S && _(S);
    let M = (0, tk.j)();
    (r || S || E || (0, m5.E4)(A, C) || (!M && !I)) && C !== A && N(A);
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
        ((L.current = I), !I && (0, m5.E8)(T.current) && N(P.current));
    }, [I]),
        o.useEffect(() => {
            if (!M) return;
            let e = 0,
                t = 0;
            function n() {
                L.current
                    ? ((D.current = (0, m5.E8)(T.current) ? D.current + 1 : 0), N((0, m5.Ov)(D.current)))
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
    return (0, u.jsx)(nj.Y, {
        targetElementRef: x,
        position: "top",
        align: "left",
        shouldShow: q,
        onRequestClose: U,
        renderPopout: () => (0, u.jsx)(m8, { id: v, activity: t }),
        children: () =>
            (0, u.jsxs)(nX.D, {
                innerRef: x,
                className: d()(m9.hF, F && m9.Xd),
                "aria-label": eA.intl.string(
                    i
                        ? ek.default.qqlUiW
                        : y === ek.default.j8tmjK
                          ? ek.default.j8tmjK
                          : I
                            ? m5.kx["0"]
                            : ek.default["Uuj/gh"],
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
                    S && null != l ? (0, u.jsx)(ty.A, { children: (0, m5.FC)(l) }) : null,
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
        children: (0, rj.C7)(l),
    });
}
function hi(e) {
    let { startedAt: t } = e,
        n = hn(t, "minute");
    return (0, u.jsx)(ty.A, { role: "timer", children: (0, rj.Us)(n) });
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
        "aria-label": eA.intl.string(ek.default.p5EGzq),
        children: [
            (0, u.jsx)("div", {
                className: hu.Q$,
                children: (0, u.jsxs)("div", {
                    className: hu.mf,
                    children: [
                        (0, u.jsx)(k.E, {
                            variant: "body-md/semibold",
                            color: "text-default",
                            children: eA.intl.formatToPlainString(ek.default.gMuw5d, {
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
            (0, u.jsx)(hc, { label: eA.intl.string(ek.default["9Sj3SX"]), usage: i }),
            (0, u.jsx)(hc, { label: eA.intl.string(ek.default.ANCEo3), usage: n }),
            (0, u.jsx)(hc, { label: eA.intl.string(ek.default.ugL6D4), usage: l, cached: !1 }),
            (0, u.jsx)(hc, { label: eA.intl.string(ek.default.DHr5On), usage: r, cached: !1 }),
            (0, u.jsxs)("div", {
                className: hu.mf,
                children: [
                    (0, u.jsx)(k.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: eA.intl.string(ek.default["8OUg09"]),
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
    return (0, u.jsx)(nj.Y, {
        targetElementRef: n,
        position: "top",
        align: "right",
        renderPopout: () => (0, u.jsx)(hd, { project: t }),
        children: (e) =>
            (0, u.jsx)(nX.D, {
                innerRef: n,
                className: hu.Y$,
                "aria-label": eA.intl.string(ek.default.Z96gxQ),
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
        g = (0, ew.Zv)(t),
        x = (0, m.bG)([tr.A], () => tr.A.getPublishStatus(t)?.publishing === !0, [t]),
        v = (0, m.bG)([tr.A], () => (0, lu.fc)(tr.A.getPublishStatus(t), tr.A.getPublishAdds(t)), [t]),
        [b, j] = o.useState(null),
        y = o.useCallback(
            (e) =>
                j(
                    (0, m5.E8)(e) || e === eA.intl.string(ek.default.mKK6wB) || e === eA.intl.string(ek.default.j8tmjK)
                        ? null
                        : e,
                ),
            [],
        ),
        w = null == h ? null : (0, m5.uc)(h),
        A = null != i,
        I = i ?? (n ? l : void 0),
        S = n || r || A || !0 === f,
        C = a6(p);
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
                      "aria-label": eA.intl.formatToPlainString(ek.default["tCo+ZM"], { status: (0, m5.Db)(p) }),
                      "data-conjure-conn": !0,
                      "data-state": p,
                      className: hm.XF,
                      children: (0, m5.Db)(p),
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
        { projectId: d, restoreState: f, onRestoreVersion: p, visible: g = !0 } = e,
        x = (0, m.bG)([tI.A], () => tI.A.getMessages(d), [d]),
        v = (0, m.bG)([ep.Ay], () => ep.Ay.getConnState(d), [d]),
        b = (0, m.bG)([tI.A], () => tI.A.getProjectUsage(d), [d]),
        j = (0, m.bG)([tI.A], () => tI.A.getThinkingActivity(d), [d]),
        y = (0, m.bG)([tI.A], () => tI.A.isCompacting(d), [d]),
        w = (0, m.bG)([tI.A], () => tI.A.getModelRetry(d), [d]),
        k = (0, m.bG)([tI.A], () => tI.A.isSaving(d), [d]),
        A = (0, m.bG)([sr.A], () => sr.A.getModelSettings(d), [d]),
        I = o.useRef(null),
        S = o.useRef(null),
        C = o.useRef(null),
        N = o.useRef(null),
        {
            stickToBottomRef: E,
            pinned: _,
            atBottom: M,
            unpin: P,
            pinToBottom: R,
            scrollToBottom: T,
            releasePinHold: L,
            showsLatest: D,
            showsLatestRef: F,
            handleShowsLatestChange: O,
            updatePin: q,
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
        })(S),
        G = o.useCallback(() => {
            (R(), C.current?.showLatest(T));
        }, [R, T]),
        U = o.useCallback(() => {
            function e() {
                let e = I.current;
                if (null == e) return;
                let t = e.querySelector('[data-conjure-turn-status="true"][data-live="true"]'),
                    n = e.querySelectorAll('[data-conjure-turn-status="true"]'),
                    l = t ?? n[n.length - 1];
                if (null == l) return;
                let r = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === !0;
                l.scrollIntoView({ block: "center", behavior: r ? "auto" : "smooth" });
            }
            (L(), F.current ? e() : C.current?.showLatest(e));
        }, [L, F]),
        $ = o.useCallback(() => {
            (q(), C.current?.handleScroll());
            let e = N.current;
            null != e && (e.position = E.current ? null : (C.current?.snapshot() ?? null));
        }, [q, E]),
        B = o.useContext(eR.A) === d;
    o.useLayoutEffect(() => {
        if (!B) return;
        let e = { position: eL.A.getProjectView(d).chatScroll };
        return ((N.current = e), () => (0, eT.g7)(d, { chatScroll: e.position }));
    }, [B, d]);
    let z = o.useRef(!B);
    (o.useLayoutEffect(() => {
        if (z.current || !(0, tS.i_)(x)) return;
        z.current = !0;
        let e = eL.A.getProjectView(d).chatScroll;
        null != e && C.current?.restore(e) !== !0 && null != N.current && (N.current.position = null);
    }, [x, d]),
        o.useLayoutEffect(() => {
            let e = I.current;
            if (null == e) return;
            let t = S.current?.getScrollerNode(),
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
                    r && (E.current ? T() : C.current?.recordAnchor());
                });
            return (r.observe(e), null != t && r.observe(t), () => r.disconnect());
        }, [T, E]),
        o.useEffect(() => {
            (0, ep.ensureConnection)(d);
        }, [d]),
        (0, s0.E1)(d, (0, tk.j)()));
    let K = (function (e) {
            let t = (0, to.ss)(e),
                n = (0, eJ.Ay)(e),
                l = n?.guildId ?? null,
                r = (0, m.bG)([eX.A], () => (null == l ? null : (eX.A.getGuild(l)?.name ?? null))),
                [i, a] = o.useState(null),
                s = n?.missingSurface ?? null;
            return null == s || i === e || "settling" === t || ("settled" === t && n?.adds === !0)
                ? null
                : {
                      message: eA.intl.format("channel" === s ? ek.default["1cm4fj"] : ek.default.Lm7IRC, {
                          server: r ?? "",
                      }),
                      onDismiss: () => a(e),
                  };
        })(d),
        W = (function (e) {
            let t = (0, m.bG)([sV.A], () => sV.A.getSpendLimit(e), [e]);
            if (null == t) return null;
            let n = null == t.limitUsd ? null : sX.format(t.limitUsd);
            if ("blocked" === t.state) {
                let e = sH.A.getSubmitRequestURL();
                return {
                    blocked: !0,
                    message:
                        null == n
                            ? eA.intl.format(ek.default["bw/n4C"], { helpdeskURL: e })
                            : eA.intl.format(ek.default.GYqJXH, { limit: n, helpdeskURL: e }),
                };
            }
            if (null == t.limitUsd || null == n || t.limitUsd <= 0) return null;
            let l = Math.min(99, Math.floor((t.spentUsd / t.limitUsd) * 100));
            return { blocked: !1, message: eA.intl.formatToPlainString(ek.default.GHgG2B, { percent: l, limit: n }) };
        })(d),
        H =
            ((t = (0, m.bG)([ti.A], () => ti.A.getFailure(d))),
            (n = o.useCallback(() => (0, sk.CM)(d), [d])),
            null == t
                ? null
                : {
                      message: eA.intl.format(ek.default.Up6Ssw, { reason: t }),
                      retry: { text: eA.intl.string(ek.default["ywA+ET"]), onClick: n },
                  }),
        V = (0, m.bG)([ti.A], () => ti.A.getSetupStartedAt(d), [d]),
        [X, Y] = o.useState(null),
        Z = X?.projectId === d ? X.target : null,
        [Q, J] = o.useState(0),
        ee = o.useCallback(
            (e) => {
                (Y({ projectId: d, target: e }), J((e) => e + 1));
            },
            [d],
        ),
        et = o.useCallback(() => Y(null), []),
        en = o.useCallback(() => {
            null != Z && C.current?.jumpTo(Z.id);
        }, [Z]),
        el = o.useCallback(
            (e, t, n) => {
                (G(), (0, ep.dv)(d, e, t, null != n ? { inReplyTo: n } : void 0));
            },
            [G, d],
        ),
        er = o.useCallback(
            (e, t, n, l) => {
                if (null != n) {
                    (G(), n(e, t, l));
                    return;
                }
                el(e, t, l);
            },
            [G, el],
        ),
        ei = o.useCallback(
            (e) => {
                let t = a7.A.getCopy(d);
                if (null != t && !t.updatesPaused)
                    return void (
                        !sl &&
                        ((sl = !0),
                        (0, sn.A)({
                            title: eA.intl.string(ek.default["5+rrdk"]),
                            subtitle: eA.intl.string(ek.default.vroUpo),
                            confirmText: eA.intl.string(ek.default.m6iDSK),
                            cancelText: eA.intl.string(eA.t["ETE/oC"]),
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
        ea = o.useCallback(() => {
            (!(function (e) {
                let t = !1;
                for (let [n, l] of iS)
                    l.projectId === e &&
                        (l.job?.cancel(),
                        (0, ep.re)(e, l.nonce),
                        (function (e) {
                            let t = iS.get(e);
                            (iS.delete(e), iN(e, null), t?.thumbUrl != null && URL.revokeObjectURL(t.thumbUrl));
                        })(n),
                        (t = !0));
                return t;
            })(d) ||
                tI.A.isThinking(d)) &&
                (0, ep.fu)(d);
        }, [d]),
        es = o.useCallback(
            (e) => {
                (G(), (0, i_.RQ)(d, e.implementation_prompt));
            },
            [G, d],
        ),
        eu = o.useCallback(
            (e) => {
                (G(), (0, i_.RQ)(d, e));
            },
            [G, d],
        ),
        [eo, ec] = (function (e) {
            let [t, n] = o.useState(() => s2(e)),
                [l, r] = o.useState(e),
                i = l !== e,
                a = i ? s2(e) : t;
            return (i && (r(e), n(a)), [a, n]);
        })(d),
        ed = (function (e) {
            let t = (0, m.bG)([a7.A], () => a7.A.getCopy(e), [e]),
                { lastSync: n, checking: l, manualCheckedAtMs: r, manualPublish: i } = (0, a9.cg)(e),
                [a, s] = o.useState(() => Date.now()),
                u = n?.status === "updating";
            o.useEffect(() => {
                if (null == r) return;
                let e = setInterval(() => s(Date.now()), 3e4);
                return () => clearInterval(e);
            }, [r]);
            let c = o.useCallback(() => {
                (0, a8.PO)(e);
            }, [e]);
            return o.useMemo(() => {
                if (null == t) return null;
                let e = t.sourceName;
                return t.updatesPaused
                    ? {
                          tone: "neutral",
                          title: eA.intl.string(ek.default.afXzZ1),
                          subtitle:
                              null != e
                                  ? eA.intl.formatToPlainString(ek.default["+lAaTT"], { name: e })
                                  : eA.intl.string(ek.default["O/blcf"]),
                          action: null,
                          checking: !1,
                          onCheckNow: null,
                      }
                    : u || l
                      ? {
                            tone: "neutral",
                            title: eA.intl.string(ek.default["5/M5Gm"]),
                            subtitle: eA.intl.string(u ? ek.default.FbHw7C : ek.default.pNteZ7),
                            action: null,
                            checking: !0,
                            onCheckNow: c,
                        }
                      : n?.status === "held"
                        ? {
                              tone: "warning",
                              title: eA.intl.string(ek.default["VzGvA/"]),
                              subtitle: null,
                              action: {
                                  label: eA.intl.string(ek.default.tIYcrF),
                                  prompt: eA.intl.string(ek.default.setC1f),
                              },
                              checking: !1,
                              onCheckNow: null,
                          }
                        : i
                          ? null
                          : n?.status === "failed"
                            ? {
                                  tone: "critical",
                                  title: eA.intl.string(ek.default.H6hbWW),
                                  subtitle: null,
                                  action: {
                                      label: eA.intl.string(ek.default.sQQL6V),
                                      prompt: eA.intl.string(ek.default.WpSU8x),
                                  },
                                  checking: !1,
                                  onCheckNow: null,
                              }
                            : {
                                  tone: "neutral",
                                  title: eA.intl.string(ek.default["5/M5Gm"]),
                                  subtitle:
                                      null != r
                                          ? (function (e, t) {
                                                let n = Math.floor(Math.max(0, t - e) / 6e4);
                                                if (n < 1) return eA.intl.string(ek.default["6VNsHS"]);
                                                if (n < 60)
                                                    return eA.intl.formatToPlainString(ek.default.N3QD6W, {
                                                        minutes: n,
                                                    });
                                                let l = Math.floor(n / 60);
                                                return eA.intl.formatToPlainString(ek.default.KctnEC, { hours: l });
                                            })(r, Math.max(a, r))
                                          : null,
                                  action: null,
                                  checking: !1,
                                  onCheckNow: c,
                              };
            }, [t, n, u, l, i, r, a, c]);
        })(d),
        ef = o.useCallback(() => el(eA.intl.string(ek.default["t5CN3+"])), [el]),
        em = o.useCallback(
            (e, t, n) => {
                (G(), (0, i_.RQ)(d, e, { clarificationAnswers: t, attachments: n }));
            },
            [G, d],
        ),
        eh = o.useCallback((e) => (0, si.X)(d, e), [d]),
        eg = o.useCallback((e) => (0, lM.vX)(d, e), [d]),
        ex = o.useCallback((e) => (0, lT.gn)(d, "chat", Array.from(e), eg), [d, eg]),
        ev = a6(v),
        eb = f?.status === "restoring",
        ej = "open" === v && !eb,
        ey = x[x.length - 1],
        ew = ey?.render_id ?? null,
        eI = null != ey && "assistant" === ey.role && null != ey.proposal,
        eS = ey?.role === "assistant" ? (ey.proposal ?? null) : null,
        eC = null != eS ? ey.id : null,
        eN = o.useMemo(() => tC(x), [x]),
        eE = o.useRef(!1),
        e_ = o.useRef(null),
        eM = o.useRef(!0);
    (o.useEffect(
        () => (
            (eM.current = !0),
            () => {
                eM.current = !1;
            }
        ),
        [],
    ),
        o.useEffect(() => {
            e_.current = null;
        }, [d]),
        o.useEffect(() => {
            (ej && null != eN) || (e_.current = null);
        }, [ej, eN]));
    let eP = o.useRef({
        canSend: ej,
        pendingProposalMessageId: eC,
        pendingPlanId: eN,
        lastMessageKey: ew,
        projectId: d,
    });
    o.useLayoutEffect(() => {
        eP.current = { canSend: ej, pendingProposalMessageId: eC, pendingPlanId: eN, lastMessageKey: ew, projectId: d };
    }, [ej, eC, eN, ew, d]);
    let eD = o.useCallback(async () => {
            let e = eN ?? eC,
                t = null != e && e_.current?.key === e && e_.current.lastMessageKey === ew;
            if (!eE.current && ej && !t) {
                eE.current = !0;
                try {
                    if ((G(), null != eS && !(await sp(d, eS)))) return;
                    let e = eP.current;
                    if (!eM.current || !e.canSend || e.projectId !== d || e.pendingProposalMessageId !== eC) return;
                    let t = e.pendingPlanId ?? e.pendingProposalMessageId;
                    if (null != t && e_.current?.key === t && e_.current.lastMessageKey === e.lastMessageKey) return;
                    (null != t && (e_.current = { key: t, lastMessageKey: e.lastMessageKey }),
                        (0, i_.RQ)(d, eA.intl.string(ek.default.Zc7gML)));
                } finally {
                    eE.current = !1;
                }
            }
        }, [ej, G, d, eS, eC, eN, ew]),
        [eF, eO] = o.useState(null),
        eq = o.useMemo(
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
                                    !(0, tS.B5)(t) &&
                                    null == t.in_reply_to &&
                                    (!(0, tS.BL)(t) ||
                                        "plan_implemented" === t.kind ||
                                        null != t.proposal ||
                                        null != t.sourceSha))
                            )
                                return null;
                        }
                        return n.clarification;
                    }
                    return null;
                })(x),
            [x],
        ),
        eG = null != eq && eq.id !== eF ? eq : null,
        eU = o.useCallback(() => {
            null != eG && eO(eG.id);
        }, [eG]),
        [e$, eB] = o.useState(null),
        ez = (function (e) {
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
                                summary: eA.intl.string(ek.default["o2++BO"]),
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
        eK = ey?.appBuildRequest != null && (0, tS.BL)(ey) && ey.appBuildRequest.id !== e$ ? ey.appBuildRequest : null,
        eW = ez.request ?? (null == eG ? eK : null),
        eH = null == ez.request ? eG : null,
        eV = null != eW && eW === ez.request,
        { close: eY, sent: eZ } = ez,
        eQ = ez.request?.id,
        e0 = o.useCallback(() => {
            eV ? eY() : null != eW && eB(eW.id);
        }, [eW, eV, eY]),
        e1 = o.useCallback(
            (e) => {
                (null != eQ && eZ(eQ),
                    (0, h.P0)({
                        text: eA.intl.formatToPlainString(ek.default.RZO35O, {
                            names: e.map((e) => e.name).join(", "),
                        }),
                        variant: "success",
                    }));
            },
            [eQ, eZ],
        ),
        e2 =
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
                                let r = (0, tS.BL)(e) ? e.secretRequest : void 0;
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
                            if (null != r.turn_id && null == r.settled_at && !e[(0, tS.gi)(e, r.turn_id)]?.finished)
                                break;
                            let { needed: a, form: s } = s$(i, t);
                            return a > 0 ? { id: (0, tS.MI)(r), needed: a, form: s } : null;
                        }
                        return null;
                    })(x, l, r),
                [x, l, r],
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
                            (ta.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: d, id: a }),
                                sU.A.showToast({ text: eA.intl.string(ek.default["XXvWV+"]), variant: "success" }));
                        } catch {
                            sU.A.showToast({ text: eA.intl.string(ek.default.FFdCVj), variant: "critical" });
                        }
                }, [a, d]),
            }),
        [e4, e5] = o.useState(null),
        e3 = eH?.id ?? eW?.id,
        e6 = null != eG || null != eW;
    o.useLayoutEffect(() => {
        let e = S.current?.getScrollerNode(),
            t = e4?.firstElementChild;
        if (null == e4 || null == e || !(0, lS.vq)(t, HTMLElement) || null == e3) return;
        function n() {
            E.current && T();
        }
        let l = new ResizeObserver(() => {
            let l = e.getBoundingClientRect().bottom - e4.getBoundingClientRect().top - t.offsetTop;
            (e.style.setProperty("--custom-conjure-docked-card-inset", `${Math.max(0, Math.round(l))}px`), n());
        });
        return (
            l.observe(t),
            l.observe(e, { box: "border-box" }),
            () => {
                (l.disconnect(), e.style.removeProperty("--custom-conjure-docked-card-inset"), n());
            }
        );
    }, [e4, e3, S, T, E]);
    let e7 = tA({
            historyLoaded: (0, m.bG)([tI.A], () => tI.A.hasLoadedHistory(d), [d]),
            historyUnavailable: (0, m.bG)([tI.A], () => tI.A.isHistoryUnavailable(d), [d]),
            connState: v,
        }),
        e8 = !(0, tS.i_)(x),
        e9 = "loading" === e7 && e8,
        te = o.useMemo(() => {
            for (let e = x.length - 1; e >= 0; e--) {
                let t = x[e];
                if ("assistant" === t.role && !(0, tS.BL)(t)) return t;
            }
        }, [x]),
        tt = null != te,
        tn = (0, sg.XY)(d, g, tt, eo),
        tl =
            ((s = (0, m.bG)([tI.A], () => tI.A.getMessages(d), [d])),
            (c = (0, m.bG)([tI.A], () => tI.A.getQueuedMessages(d), [d])),
            o.useMemo(
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = e.filter((e) => "user" === e.role && "queued" === e.disposition);
                        return 0 === t.length ? n : [...n, ...t];
                    })(s, c),
                [s, c],
            )),
        tr = null != te ? (0, sY.S)(te) : void 0,
        ts = eI && ej ? eD : void 0,
        tu = o.useCallback(() => {
            let e = eP.current;
            eM.current &&
                e.canSend &&
                e.projectId === d &&
                null != e.pendingPlanId &&
                (e_.current?.key !== e.pendingPlanId || e_.current.lastMessageKey !== e.lastMessageKey) &&
                ((e_.current = { key: e.pendingPlanId, lastMessageKey: e.lastMessageKey }),
                G(),
                (0, i_.RQ)(d, eA.intl.string(ek.default.EMgIuY)));
        }, [G, d]),
        [tc, td] = o.useState(null),
        [tf, tm] = o.useState(tt);
    (tf !== tt && (tm(tt), tt || td(null)),
        o.useEffect(() => {
            if (!tt) return;
            let e = S.current?.getScrollerNode(),
                t = e?.querySelector('[data-conjure-turn-status="true"][data-live="true"]');
            if (null == e || null == t) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    null == t || t.isIntersecting || null == t.rootBounds
                        ? td(null)
                        : td(t.boundingClientRect.top < t.rootBounds.top ? "top" : "bottom");
                },
                { root: e, threshold: 0 },
            );
            return (n.observe(t), () => n.disconnect());
        }, [tt, te?.steps, D]));
    let th = D ? tc : "bottom",
        tp = o.useMemo(() => {
            var e;
            return null != te ? ((e = te.steps), (0, rg.w)(e) ?? eA.intl.string(ek.default.t8skVB)) : "";
        }, [te]),
        tg = o.useMemo(() => (null != te ? ((0, rg.lt)(te.steps) ?? te.todos) : void 0), [te]),
        tx = te?.provisionalTodo,
        tv = null != te && rx(te),
        tb = o.useMemo(() => {
            var e;
            return null != te ? ((e = te.steps), up((0, rg.Jf)(e, !0).tasks)) : void 0;
        }, [te]);
    return (0, u.jsxs)("section", {
        ref: I,
        "data-conjure-chat": !0,
        className: hg.TE,
        children: [
            ej
                ? (0, u.jsx)(rp.A, {
                      title: eA.intl.string(ek.default.gy7byi),
                      description: eA.intl.string(ek.default["dkv/WO"]),
                      icons: hp.ir,
                      onDrop: ex,
                  })
                : null,
            (0, u.jsx)(iI, {
                onJumpToActivity: U,
                line: tp,
                placement: tt && "top" === th ? "top" : null,
                todos: tg,
                todosLive: tv,
                provisionalTodo: tx,
                agents: tb,
            }),
            (0, u.jsxs)("div", {
                className: hg.JX,
                children: [
                    (0, u.jsx)(rf.Ch, {
                        ref: S,
                        onScroll: $,
                        scrollbarGutter: e9 ? "both-edges" : "stable",
                        className: M ? hg.N$ : `${hg.N$} ${hg.hB}`,
                        children: (0, u.jsx)(sZ.Fu.Provider, {
                            value: d,
                            children: (0, u.jsx)(m4, {
                                projectId: d,
                                messages: x,
                                emptyState: e7,
                                liveClarificationId: eH?.id,
                                onPickIdea: ej ? es : void 0,
                                onAskForIdeas: ej ? ef : void 0,
                                draftHasText: eo,
                                onApprovePlan: ej ? tu : void 0,
                                onRestoreVersion: eb || tt ? void 0 : p,
                                onCardReply: ej ? eu : void 0,
                                replyingToId: Z?.id ?? null,
                                onReply: ej ? ee : void 0,
                                scrollerRef: S,
                                stickToBottomRef: E,
                                pinned: _,
                                onUnpin: P,
                                onPinToBottom: R,
                                onScrollToBottom: T,
                                handleRef: C,
                                onShowsLatestChange: O,
                            }),
                        }),
                    }),
                    (0, u.jsx)("div", {
                        className: hg.NJ,
                        children: (0, u.jsx)(hh, {
                            projectId: d,
                            thinking: tt,
                            turnStartedAt: tr,
                            restoring: eb,
                            remixStartedAt: V,
                            recalling: e9,
                            thinkingActivity: j,
                            compacting: y,
                            retry: w,
                            saving: k,
                            projectUsage: b,
                            connState: v,
                        }),
                    }),
                    null == eH
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e5,
                              className: hg.B5,
                              children: (0, u.jsx)(
                                  a3,
                                  { projectId: d, clarification: eH, onSubmit: ej ? em : void 0, onDismiss: eU },
                                  eH.id,
                              ),
                          }),
                    null == eW
                        ? null
                        : (0, u.jsx)("div", {
                              ref: e5,
                              className: hg.B5,
                              children: (0, u.jsx)(
                                  iZ,
                                  { projectId: d, request: eW, canSend: ej, onDismiss: e0, onSent: eV ? e1 : void 0 },
                                  eW.id,
                              ),
                          }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: hg.Jx,
                children: [
                    (0, u.jsx)(iI, {
                        onJumpToActivity: U,
                        line: tp,
                        placement: tt && "bottom" === th ? "bottom" : null,
                        todos: tg,
                        todosLive: tv,
                        provisionalTodo: tx,
                        agents: tb,
                    }),
                    (0, u.jsx)(i$, { projectId: d }),
                    null == tn ? null : (0, u.jsx)(sw, { pending: tn }, tn.publishTurnId),
                    null == H
                        ? null
                        : (0, u.jsx)("div", {
                              className: hg.qB,
                              children: (0, u.jsx)(rm.w, {
                                  type: "critical",
                                  role: "alert",
                                  message: H.message,
                                  action: H.retry,
                              }),
                          }),
                    null == K
                        ? null
                        : (0, u.jsxs)("div", {
                              className: hg.Db,
                              children: [
                                  (0, u.jsx)(rm.w, { type: "warning", role: "status", message: K.message }),
                                  (0, u.jsx)("div", {
                                      className: hg.jU,
                                      children: (0, u.jsx)(nc.m, {
                                          text: eA.intl.string(eA.t.WAI6xu),
                                          asContainer: !0,
                                          children: (0, u.jsx)(nd.K, {
                                              "aria-label": eA.intl.string(eA.t.WAI6xu),
                                              icon: rh.XSmallIcon,
                                              variant: "color-mix",
                                              size: "md",
                                              onClick: K.onDismiss,
                                          }),
                                      }),
                                  }),
                              ],
                          }),
                    null == W
                        ? null
                        : (0, u.jsx)("div", {
                              className: hg.qB,
                              children: (0, u.jsx)(rm.w, {
                                  type: W.blocked ? "critical" : "warning",
                                  role: W.blocked ? "alert" : "status",
                                  message: W.message,
                              }),
                          }),
                    null == e2.ask ? null : (0, u.jsx)(sW, { projectId: d, ask: e2.ask, onDismiss: e2.dismiss }),
                    null == ed || e6 ? null : (0, u.jsx)(st, { bar: ed, canSend: ej && !tt, onSendPrompt: el }),
                    (0, u.jsx)(dO, {
                        projectId: d,
                        canSend: ej,
                        initialConnecting: "connecting" === v && !ev && tt && !eb,
                        running: tt,
                        restoring: eb,
                        onSend: er,
                        replyingTo: Z,
                        onCancelReply: et,
                        onJumpToReplying: en,
                        replyFocusNonce: Q,
                        confirmBeforeSend: ei,
                        onInterrupt: ej ? ea : void 0,
                        onUploadFile: eg,
                        onSendToOtherProjects: e6 ? void 0 : ez.open,
                        onApprove: ts,
                        questionOpen: e6,
                        secretPending: e2.ask?.form.kind === "keys",
                        modelSettings: A,
                        onModelSettingsChange: eh,
                        onDraftHasTextChange: ec,
                        queued: tl,
                        aiPaused: W?.blocked === !0,
                        visible: g,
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
                    [eZ.Ay, eX.A],
                    () => {
                        let t = eZ.Ay.getProject(e)?.guild_id;
                        if (null == t) return !1;
                        let n = eX.A.getGuild(t);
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
            return !t || n ? null : { message: eA.intl.string(ek.default.A1sdmJ), onDismiss: r };
        })(t);
    if (null == n) return null;
    let l = eA.intl.string(eA.t.WAI6xu);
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
                    color: tb.A.colors.ICON_FEEDBACK_INFO,
                    "aria-hidden": !0,
                }),
            }),
            (0, u.jsx)(k.E, { variant: "body-sm/normal", color: "text-strong", className: hb.iU, children: n.message }),
            (0, u.jsx)("div", {
                className: hb.VN,
                children: (0, u.jsx)(nc.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, u.jsx)(nd.K, {
                        "aria-label": l,
                        icon: rh.XSmallIcon,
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
            [eZ.Ay],
            () => {
                let e = eZ.Ay.getProject(t);
                return null != e && "guild" === e.install_scope && null != e.guild_id && (0, eZ.PV)(e)
                    ? e.guild_id
                    : null;
            },
            [t],
        ),
        r = o.useRef(null);
    if (null == l) return null;
    let i = eA.intl.string(ek.default["08CnFY"]);
    return (0, u.jsx)(nj.Q, {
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
            return (0, u.jsx)(lA.Ay.Icon, {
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
    return eA.intl.string("preview" === e ? ek.default["2yLYlG"] : ek.default.eiAi57);
}
let hP = ["all", "preview", "stable", "web"];
function hR(e) {
    switch (e.reason) {
        case "local":
            return eA.intl.string(ek.default.mUeKML);
        case "unconfigured":
            return eA.intl.string(ek.default.bGefb5);
        case "unauthorized":
            return eA.intl.string(ek.default.KLx6Bb);
        default:
            return null != e.detail
                ? eA.intl.formatToPlainString(ek.default.t09Q6q, { detail: e.detail })
                : eA.intl.string(ek.default["t+tG59"]);
    }
}
function hT(e) {
    return null == e.memory_p50_bytes && null == e.memory_p999_bytes
        ? null
        : eA.intl.formatToPlainString(ek.default["XO/bN4"], {
              p50: hS(e.memory_p50_bytes ?? 0),
              p999: hS(e.memory_p999_bytes ?? e.memory_p50_bytes ?? 0),
          });
}
let hL = {
    logs: () => ek.default.KtPwZU,
    db: () => ek.default["7l+DFG"],
    db_preview: () => ek.default.FAuffi,
    runtime: () => ek.default["Gkl+ab"],
    runtime_preview: () => ek.default.ynpJzv,
    bot: () => ek.default["5/i0cj"],
    bot_preview: () => ek.default.m2jsnw,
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
                        ? (0, u.jsx)(tn.y, { type: tn.t.PULSING_ELLIPSIS })
                        : "failed" === n
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-feedback-critical",
                                role: "alert",
                                children: eA.intl.string(ek.default.ZVByPX),
                            })
                          : null != t
                            ? (0, u.jsx)(k.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: eA.intl.formatToPlainString(ek.default.INVO50, { time: hE(t) }),
                              })
                            : null,
            }),
            (0, u.jsx)(A.$, { variant: "secondary", size: "sm", text: eA.intl.string(ek.default.oKEgiu), onClick: l }),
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
function hK(e) {
    let { analytics: t } = e;
    if ("ok" !== t.status)
        return (0, u.jsx)(hB, {
            label: eA.intl.string(ek.default.SXP7pD),
            value: eA.intl.string(ek.default.E5hKVi),
            hint: hR(t),
        });
    let n = t.objects?.find((e) => "agent" === e.role);
    if (null == n)
        return (0, u.jsx)(hB, {
            label: eA.intl.string(ek.default.SXP7pD),
            value: "\u2014",
            hint: eA.intl.string(ek.default.AGvoMJ),
        });
    let l = hT(n);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hB, { label: eA.intl.string(ek.default["H/X+FI"]), value: hC(n.cpu_ms) }),
            null != l ? (0, u.jsx)(hB, { label: eA.intl.string(ek.default.lmFmMO), value: l }) : null,
        ],
    });
}
function hW(e) {
    let { analytics: t } = e,
        n = eA.intl.string(ek.default.LoZwWn);
    if ("ok" !== t.status) return (0, u.jsx)(h$, { title: n, children: (0, u.jsx)(hU, { children: hR(t) }) });
    let l = (t.objects ?? [])
        .map((e) => {
            var t;
            let n;
            return {
                object: e,
                label: null != (n = "agent" !== (t = e.role) ? hL[t] : null) ? eA.intl.string(n()) : null,
            };
        })
        .filter((e) => null != e.label);
    return (0, u.jsx)(h$, {
        title: n,
        children:
            0 === l.length
                ? (0, u.jsx)(hU, { children: eA.intl.string(ek.default.AGvoMJ) })
                : l.map((e) => {
                      let { object: t, label: n } = e;
                      return (0, u.jsx)(
                          hB,
                          {
                              label: n,
                              value: eA.intl.formatToPlainString(ek.default["w/2voO"], { cpu: hC(t.cpu_ms) }),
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
            children: i.length > 0 ? i : (0, u.jsx)(hU, { children: eA.intl.string(ek.default.umcjif) }),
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
                      label: eA.intl.formatToPlainString(ek.default["01ZMS4"], { env: hM(n) }),
                      value: ((t = l.connected), eA.intl.string(t ? ek.default.Wv025I : ek.default["7/lsFY"])),
                      critical: !l.connected && null != l.fatal_reason,
                      hint: l.fatal_reason ?? (l.connected ? void 0 : (l.last_start_reason ?? void 0)),
                  }),
                  (0, u.jsx)(hB, {
                      label: eA.intl.string(ek.default["z1dh+F"]),
                      value: hN(l.events_received),
                      hint:
                          null != l.last_event_type && null != l.last_event_at
                              ? `${l.last_event_type} \xb7 ${hE(l.last_event_at)}`
                              : void 0,
                  }),
                  (0, u.jsx)(hB, { label: eA.intl.string(ek.default.Iz5GnJ), value: hN(l.guild_count) }),
                  (0, u.jsx)(hB, {
                      label: eA.intl.string(ek.default["7UqtNv"]),
                      value: hN(l.reconnects),
                      hint:
                          null != l.last_close_code && null != l.last_close_at
                              ? eA.intl.formatToPlainString(ek.default.MasSly, {
                                    code: l.last_close_code,
                                    time: hE(l.last_close_at),
                                })
                              : void 0,
                  }),
                  l.dispatch_errors > 0
                      ? (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default["x3+JXJ"]),
                            value: hN(l.dispatch_errors),
                            critical: !0,
                        })
                      : null,
              ],
          })
        : (0, u.jsx)(hB, { label: hM(n), value: eA.intl.string(ek.default.lTHQss) });
}
function hX(e) {
    let { env: t, metrics: n } = e,
        l = n.status_4xx + n.status_5xx;
    return (0, u.jsx)(hB, {
        label: hM(t),
        value: eA.intl.formatToPlainString(ek.default["Xq+wHT"], {
            requests: hN(n.requests),
            failures: hN(l + n.errors),
        }),
        critical: n.errors + n.status_5xx > 0,
        hint:
            null != n.last_failure
                ? eA.intl.formatToPlainString(ek.default["o/ZBm4"], {
                      host: n.last_failure.host,
                      status: n.last_failure.status ?? "network",
                      time: hE(n.last_failure.at),
                  })
                : eA.intl.formatToPlainString(ek.default["7KlGT6"], { time: hE(n.since) }),
    });
}
function hY(e) {
    let { env: t, runtime: n } = e;
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)(hB, {
                label: eA.intl.formatToPlainString(ek.default["92gVTm"], { env: hM(t) }),
                value: hN(n.connections),
            }),
            n.schedules.map((e) =>
                (0, u.jsx)(
                    hB,
                    {
                        label: eA.intl.formatToPlainString(ek.default.Dafaco, { id: e.id }),
                        value: e.trigger,
                        hint:
                            null != e.pending_state
                                ? eA.intl.formatToPlainString(ek.default.ologm6, {
                                      state: e.pending_state,
                                      attempt: e.pending_attempt ?? 1,
                                  })
                                : null != e.next_run_at
                                  ? eA.intl.formatToPlainString(ek.default.wxAWNv, { time: hE(e.next_run_at) })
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
        value: eA.intl.formatToPlainString(ek.default.suAOj9, { calls: hN(n.calls), errors: hN(n.errors) }),
        critical: n.errors > 0,
        hint: n.last_model,
    });
}
function hQ(e) {
    let { title: t, metrics: n, limits: l } = e;
    if (null == n || 0 === n.requests)
        return (0, u.jsx)(h$, {
            title: t,
            children: (0, u.jsx)(hU, { children: eA.intl.string(ek.default["Noami/"]) }),
        });
    let r = n.cpu_ms_total > 0;
    return (0, u.jsxs)(h$, {
        title: t,
        children: [
            (0, u.jsx)(hB, {
                label: eA.intl.string(ek.default.xtD4Zp),
                value: hN(n.requests),
                hint: eA.intl.formatToPlainString(ek.default["7KlGT6"], { time: hE(n.since) }),
            }),
            (0, u.jsx)(hB, { label: eA.intl.string(ek.default.gfRhR3), value: hN(n.errors), critical: n.errors > 0 }),
            r
                ? (0, u.jsxs)(u.Fragment, {
                      children: [
                          (0, u.jsx)(hz, {
                              label: eA.intl.string(ek.default.LEJ5r3),
                              used: n.cpu_ms_max,
                              max: l.cpu_ms_per_request,
                              formatValue: hC,
                          }),
                          (0, u.jsx)(hB, {
                              label: eA.intl.string(ek.default.mSKImM),
                              value: hC(n.cpu_ms_total / n.requests),
                              hint: eA.intl.formatToPlainString(ek.default.JqMU05, {
                                  total: hC(n.cpu_ms_total),
                                  wall: hC(n.wall_ms_total),
                              }),
                          }),
                      ],
                  })
                : (0, u.jsx)(hB, {
                      label: eA.intl.string(ek.default.LEJ5r3),
                      value: eA.intl.string(ek.default["2Ekb2b"]),
                      hint: eA.intl.string(ek.default.G0aq7i),
                  }),
            !r && n.wall_ms_total > 0
                ? (0, u.jsx)(hB, { label: eA.intl.string(ek.default.xvmL1D), value: hC(n.wall_ms_total) })
                : null,
            n.exceeded_cpu > 0
                ? (0, u.jsx)(hB, {
                      label: eA.intl.string(ek.default["4sQYwH"]),
                      value: hN(n.exceeded_cpu),
                      critical: !0,
                  })
                : null,
            (0, u.jsx)(hB, {
                label: eA.intl.string(ek.default.bQenOy),
                value: hN(n.exceeded_memory),
                critical: n.exceeded_memory > 0,
                hint: eA.intl.formatToPlainString(ek.default["5jIZwv"], { limit: `${l.memory_mb} MB` }),
            }),
            null != n.build ? (0, u.jsx)(hB, { label: eA.intl.string(ek.default.xgpn4Y), value: h_(n.build) }) : null,
        ],
    });
}
function hJ(e) {
    let { status: t } = e,
        { stable: n, preview: l, shared_data: r } = t.storage,
        i = t.worker.limits,
        a = r
            ? [{ key: "shared", label: eA.intl.string(ek.default.V5kbaH), metrics: n }]
            : [
                  { key: "preview", label: hM("preview"), metrics: l },
                  { key: "stable", label: hM("stable"), metrics: n },
              ];
    return (0, u.jsx)(h$, {
        title: eA.intl.string(ek.default.mRt7MW),
        children: a.map((e) => {
            let { key: t, label: n, metrics: l } = e;
            return null == l
                ? (0, u.jsx)(hB, { label: n, value: "\u2014" }, t)
                : (0, u.jsxs)(
                      o.Fragment,
                      {
                          children: [
                              (0, u.jsx)(hB, {
                                  label: eA.intl.formatToPlainString(ek.default.u7kJJ4, { env: n }),
                                  value: hS(l.r2_bytes),
                                  hint: eA.intl.formatToPlainString(
                                      l.r2_truncated ? ek.default.lH0oQw : ek.default.m9h02S,
                                      { count: hN(l.r2_objects) },
                                  ),
                              }),
                              null != l.db_bytes
                                  ? (0, u.jsx)(hz, {
                                        label: eA.intl.formatToPlainString(ek.default.mnbPqt, { env: n }),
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
                              title: eA.intl.string(ek.default.o5xzvl),
                              metrics: t.worker.preview,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hQ, {
                              title: eA.intl.string(ek.default.n2X3ZK),
                              metrics: t.worker.stable,
                              limits: t.worker.limits,
                          }),
                          (0, u.jsx)(hJ, { status: t }),
                          null != t.bot
                              ? (0, u.jsx)(hH, {
                                    title: eA.intl.string(ek.default["7mahem"]),
                                    preview: t.bot.preview,
                                    stable: t.bot.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hV, { env: e, bot: t }),
                                })
                              : null,
                          null != t.outbound
                              ? (0, u.jsx)(hH, {
                                    title: eA.intl.string(ek.default.THneIO),
                                    preview: t.outbound.preview,
                                    stable: t.outbound.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hX, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.runtime
                              ? (0, u.jsx)(hH, {
                                    title: eA.intl.string(ek.default.vboq04),
                                    preview: t.runtime.preview,
                                    stable: t.runtime.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hY, { env: e, runtime: t }),
                                })
                              : null,
                          null != t.ai
                              ? (0, u.jsx)(hH, {
                                    title: eA.intl.string(ek.default.UzhuEq),
                                    preview: t.ai.preview,
                                    stable: t.ai.stable,
                                    renderEnv: (e, t) => (0, u.jsx)(hZ, { env: e, metrics: t }),
                                })
                              : null,
                          null != t.analytics ? (0, u.jsx)(hW, { analytics: t.analytics }) : null,
                          (0, u.jsxs)(h$, {
                              title: eA.intl.string(ek.default.fQMpFp),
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
    h4 = n(683438),
    h5 = n(564218),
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
    (0, lC.mM)(async () => {
        let { default: l } = await n.e(510016).then(n.bind(n, 918723));
        return (n) => (0, u.jsx)(l, { ...n, projectId: e, traceId: t });
    });
}
function po(e) {
    let { trace: t, onOpen: n } = e,
        l = t.spans.find((e) => null != e.error)?.error;
    return (0, u.jsxs)(nX.D, {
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
            (0, h5.H)(new Blob([e], { type: "application/json" }), `conjure-traces-${t}.json`).catch((e) => {
                console.error("[conjure] trace export failed", t, e);
            });
        }, [t, n]);
    return (0, u.jsx)(nj.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-traces-${t}`,
                "aria-label": eA.intl.string(ek.default["g1c+yd"]),
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(nw.rX, {
                    children: (0, u.jsx)(nw.Dr, {
                        id: "export",
                        label: eA.intl.string(ek.default.Vfxk7i),
                        disabled: 0 === n.length,
                        action: r,
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, u.jsx)(nd.K, {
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
                [eZ.Ay],
                () => {
                    let e = eZ.Ay.getProject(f);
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
                      children: eA.intl.string(ek.default["25ufLG"]),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: eA.intl.string(ek.default.HEpbKX),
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
                              children: (0, u.jsx)(h4.I, {
                                  query: h,
                                  onChange: p,
                                  onClear: () => p(""),
                                  size: "sm",
                                  placeholder: eA.intl.string(ek.default.zNEBix),
                                  "aria-label": eA.intl.string(ek.default.zNEBix),
                              }),
                          }),
                          (0, u.jsx)(pl.y, {}),
                          (0, u.jsx)(pc, { projectId: f, traces: g.workerTraces }),
                      ],
                  }),
                  (0, u.jsxs)(rf.Ch, {
                      className: pi.XG,
                      children: [
                          (0, u.jsx)(pr.A, { stats: g.workerStats }),
                          0 === g.entries.length
                              ? (0, u.jsx)(k.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: eA.intl.string(ek.default.qr85rh),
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
                                                                (0, lC.mM)(async () => {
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
        edit: al.PencilIcon,
        remote: pm.CloudIcon,
        commits: ph.ListNumberedIcon,
        calendar: pp.CalendarIcon,
        save: pg.SaveIcon,
        objects: o4.ServerIcon,
        download: px.CloudDownloadIcon,
        size: pv.SpeedometerIcon,
        file: di.FileIcon,
    },
    pP = {
        ok: [cl.CircleCheckIcon, tb.A.colors.ICON_FEEDBACK_POSITIVE],
        warning: [rI.WarningIcon, tb.A.colors.ICON_FEEDBACK_WARNING],
        error: [cy.CircleXIcon, tb.A.colors.ICON_FEEDBACK_CRITICAL],
        ahead: [pb.ArrowSmallUpIcon, tb.A.colors.ICON_MUTED],
        behind: [pj.ArrowSmallDownIcon, tb.A.colors.ICON_MUTED],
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
        title: eA.intl.string(ek.default.yMn68a),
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
                            icon: (0, u.jsx)(a, { size: "xs", color: tb.A.colors.ICON_MUTED }),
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
                                ta.h.dispatch({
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
            (0, sn.A)({ title: a.title, subtitle: a.body, confirmText: a.confirm, variant: "critical", onConfirm: s });
        }, [a, s]);
    return (0, u.jsxs)("div", {
        className: hO.Lj,
        children: [
            (0, u.jsxs)("div", {
                className: hO.nM,
                children: [
                    (0, u.jsx)(iW.S, {
                        label: "Also Clear Alarm",
                        description: "Scheduled wakeups wait until something sets the alarm again.",
                        checked: r,
                        onChange: i,
                        disabled: l,
                    }),
                    (0, u.jsx)(A.$, {
                        variant: "critical-secondary",
                        size: "sm",
                        icon: nA.RetryIcon,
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
        value: eA.intl.formatToPlainString(ek.default.yHJxuP, { count: hN((0, hs.aM)(t)) }),
        hint: eA.intl.formatToPlainString(ek.default.yxj1Va, {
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
        (a = (0, m.bG)([tI.A], () => tI.A.isThinking(h), [h])),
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
                title: eA.intl.string(ek.default.JghNal),
                children:
                    null == E
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eA.intl.string(ek.default.s0U5Fv),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hB, {
                                      label: eA.intl.string(ek.default["9nqym2"]),
                                      value: hN((0, hs.a7)(E.cost_usd)),
                                      hint: eA.intl.formatToPlainString(ek.default.NCdUIh, { count: hN(E.turns) }),
                                  }),
                                  pL(eA.intl.string(ek.default.xtxP0e), E.orchestrator),
                                  pL(eA.intl.string(ek.default["9Sj3SX"]), E.codegen),
                                  pL(eA.intl.string(ek.default.ANCEo3), (0, hs.wU)(E.compaction)),
                                  p?.agent?.outcomes != null &&
                                      Object.keys(p.agent.outcomes).length > 0 &&
                                      (0, u.jsx)(hB, {
                                          label: eA.intl.string(ek.default.SQHm7C),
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
                title: eA.intl.string(ek.default.dZHPE5),
                children:
                    null == v
                        ? (0, u.jsx)(k.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: eA.intl.string(ek.default.DfVjal),
                          })
                        : (0, u.jsxs)(u.Fragment, {
                              children: [
                                  pL(eA.intl.string(ek.default["7X3i9d"]), v.total),
                                  (0, u.jsx)(hB, {
                                      label: eA.intl.string(ek.default["8OUg09"]),
                                      value: `${Math.round((v.cache_hit_rate ?? (0, hs.CA)(v.total)) * 100)}%`,
                                  }),
                              ],
                          }),
            }),
            (0, u.jsxs)(h$, {
                title: eA.intl.string(ek.default.NbRk9a),
                children: [
                    null != b && null != P
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  (0, u.jsx)(hz, {
                                      label: eA.intl.string(ek.default.Kw5wiQ),
                                      used: b.tokensAfter,
                                      max: P,
                                      formatValue: hN,
                                  }),
                                  (0, u.jsx)(hB, {
                                      label: eA.intl.string(ek.default.mRbSns),
                                      value: `${hN(b.tokensBefore)} \u{2192} ${hN(b.tokensAfter)}`,
                                      hint: eA.intl.formatToPlainString(ek.default.Vq3skS, {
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
                                      ? eA.intl.formatToPlainString(ek.default.GMLCNv, { ceiling: hN(P) })
                                      : eA.intl.string(ek.default.s0U5Fv),
                          }),
                    null != j &&
                        (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default["4BX5KK"]),
                            value: `${hN(j.projected)} / ${hN(j.threshold)}`,
                            critical: !0,
                            hint: eA.intl.formatToPlainString(ek.default["6ngCax"], { time: hE(j.observedAt) }),
                        }),
                    (0, u.jsxs)("div", {
                        className: hO.Lj,
                        children: [
                            (0, u.jsx)(A.$, {
                                variant: "secondary",
                                size: "sm",
                                text: eA.intl.string(ek.default["1EiJeb"]),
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
                                    if ("idle" === e) return eA.intl.string(ek.default.wox6Ev);
                                    if ("pending" === e) return eA.intl.string(ek.default.OcPHQ1);
                                    let t = hE(e.observedAt);
                                    if ("compacted" === e.outcome)
                                        return eA.intl.formatToPlainString(ek.default.BhRjZZ, { time: t });
                                    let n =
                                        "declined" === e.outcome
                                            ? ek.default["o/FKzF"]
                                            : "busy" === e.outcome
                                              ? ek.default.YZb4hK
                                              : ek.default.ZoUSVK;
                                    return eA.intl.formatToPlainString(n, {
                                        reason: e.reason ?? eA.intl.string(ek.default["8bqZ/R"]),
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
                                            text: eA.intl.string(ek.default.ZxG2AI),
                                            onClick: C,
                                        }),
                                        (0, u.jsx)(k.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: eA.intl.string(ek.default.V73vdN),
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
                                text: eA.intl.string(ek.default["5qCjBu"]),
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
                                    if ("idle" === e) return eA.intl.string(ek.default.mlok8D);
                                    if ("pending" === e) return eA.intl.string(ek.default["1ugSyK"]);
                                    let t = hE(e.observedAt);
                                    return eA.intl.formatToPlainString(
                                        "restarted" === e.outcome ? ek.default["76mfqO"] : ek.default.FiVRoT,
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
                    title: eA.intl.string(ek.default.EsSzCS),
                    children: [
                        null != M &&
                            (0, u.jsxs)(u.Fragment, {
                                children: [
                                    (0, u.jsx)(hB, {
                                        label: eA.intl.string(ek.default.CLXHAs),
                                        value: hE(M.instance_since),
                                        hint: eA.intl.string(ek.default.UCwUEX),
                                    }),
                                    (0, u.jsx)(hB, {
                                        label: eA.intl.string(ek.default["8V8e1Z"]),
                                        value: hN(M.sockets),
                                    }),
                                    (0, u.jsx)(hB, {
                                        label: eA.intl.string(ek.default["4pBzYW"]),
                                        value: M.turn_inflight
                                            ? eA.intl.string(ek.default.Wv025I)
                                            : eA.intl.string(ek.default["7/lsFY"]),
                                    }),
                                    M.queued_messages > 0 &&
                                        (0, u.jsx)(hB, {
                                            label: eA.intl.string(ek.default["3oUYnv"]),
                                            value: hN(M.queued_messages),
                                        }),
                                ],
                            }),
                        p?.analytics != null && (0, u.jsx)(hK, { analytics: p.analytics }),
                    ],
                }),
            null != _ &&
                (0, u.jsxs)(h$, {
                    title: eA.intl.string(ek.default["LEIhp/"]),
                    children: [
                        (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default.IlDBN3),
                            value: hN(_.max_subagent_iterations),
                        }),
                        (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default["ZdzKR+"]),
                            value: eA.intl.formatToPlainString(ek.default.yHJxuP, {
                                count: hN(_.context_window_tokens),
                            }),
                        }),
                        (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default.cIhN2W),
                            value: eA.intl.formatToPlainString(ek.default.yHJxuP, {
                                count: hN(_.per_turn_max_output_tokens),
                            }),
                        }),
                        (0, u.jsx)(hB, {
                            label: eA.intl.string(ek.default["+fOn/q"]),
                            value: hN(_.max_user_message_chars),
                        }),
                        (0, u.jsx)(hB, { label: eA.intl.string(ek.default.kIHga0), value: hN(_.max_build_attempts) }),
                        (0, u.jsx)(hB, { label: eA.intl.string(ek.default.Iw03yW), value: hN(_.max_session_attempts) }),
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
                  children: eA.intl.string(ek.default.h1SE6R),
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
                      children: eA.intl.string(ek.default.h1SE6R),
                  }),
                  (0, u.jsx)(k.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: eA.intl.string(ek.default["8SErdg"]),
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
                  children: eA.intl.string(ek.default.V7Ri8H),
              }),
          })
        : null;
}
var pz = n(109079);
let pK = o.memo(function (e) {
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
                                text: eA.intl.string(ek.default.TrC9c8),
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
                                  (0, u.jsxs)(nX.D, {
                                      className: pz.Pq,
                                      "aria-expanded": r,
                                      "aria-controls": a,
                                      "aria-label": eA.intl.string(ek.default["9CTzyV"]),
                                      onClick: () => i((e) => !e),
                                      children: [
                                          r
                                              ? (0, u.jsx)(ry.ChevronSmallDownIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    "aria-hidden": !0,
                                                })
                                              : (0, u.jsx)(nm.ChevronSmallRightIcon, {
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
                                                  eA.intl.formatToPlainString(
                                                      "[\u2026]" === s.marker
                                                          ? ek.default.kUhyUv
                                                          : ek.default["N+fphl"],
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
function pW(e) {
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
                                return eA.intl.string(ek.default.IVzfVV);
                            default:
                                return eA.intl.string(ek.default["Um1/8L"]);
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
                        "aria-label": eA.intl.string(ek.default.MhvyUU),
                        options: p,
                        value: r,
                        onChange: (e) => i(e.value),
                    }),
                    (0, u.jsx)("div", {
                        className: pz.KT,
                        children: (0, u.jsx)(h4.I, {
                            query: a,
                            onChange: s,
                            onClear: () => s(""),
                            size: "sm",
                            placeholder: eA.intl.string(ek.default["m2+37Y"]),
                            "aria-label": eA.intl.string(ek.default["m2+37Y"]),
                        }),
                    }),
                ],
            }),
            n.length > 0 && (0, u.jsx)(pU, { state: l }),
            (0, u.jsxs)(rf.Ch, {
                ref: d,
                onScroll: h,
                overflow: "auto",
                className: pz.sx,
                children: [
                    (0, u.jsx)(pB, { state: l }),
                    0 === n.length
                        ? (0, u.jsx)(p$, {
                              state: l,
                              emptyTitle: eA.intl.string(ek.default.S7qlPG),
                              emptyBody: eA.intl.string(ek.default.nD0S9z),
                          })
                        : 0 === c.length
                          ? (0, u.jsx)(k.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: eA.intl.string(ek.default["4SIdrX"]),
                            })
                          : c.map((e) => (0, u.jsx)(pK, { entry: e.log, showSource: "all" === r }, e.key)),
                ],
            }),
        ],
    });
}
var pH = n(592465);
function pV(e) {
    let { projectId: t, onClose: n } = e,
        l = ey(),
        [r, i] = o.useState(() => (l && ev?.projectId === t ? "trace" : "logs")),
        a = (0, m.bG)([mT.A], () => mT.A.getStatus(t), [t]),
        s = (0, m.bG)([mT.A], () => mT.A.getFetchState(t), [t]),
        c = o.useCallback(() => {
            ((0, h1.R7)(t), (0, h1.DK)(t));
        }, [t]);
    (o.useEffect(() => c(), [c]), o.useEffect(() => (0, ep.Rw)(t), [t]));
    let d = o.useCallback(() => {
        if (!l) return !1;
        let e = (function (e) {
            if (null == ev || ev.projectId !== e) return null;
            let { traceId: t } = ev;
            return ((ev = null), t);
        })(t);
        return null != e && (pu(t, e), !0);
    }, [t, l]);
    (o.useEffect(() => {
        d();
    }, [d]),
        eb(t, () => {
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
                () => (0, h.P0)({ text: eA.intl.string(ek.default.wI6fhl), variant: "success" }),
            );
        }, [t]),
        p = eA.intl.string(ek.default["Q4FN+H"]);
    return (0, u.jsxs)("section", {
        className: pH.nd,
        "aria-label": p,
        children: [
            (0, u.jsxs)(lA.Ay, {
                "aria-label": p,
                toolbar: (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(lA.Ay.Icon, {
                            icon: rN.CopyIcon,
                            tooltip: eA.intl.string(ek.default.TkHqy2),
                            onClick: f,
                        }),
                        (0, u.jsx)(lA.Ay.Icon, {
                            icon: rh.XSmallIcon,
                            tooltip: eA.intl.string(eA.t.cpT0Cq),
                            onClick: n,
                        }),
                    ],
                }),
                children: [
                    (0, u.jsx)(lA.Ay.ChannelIcon, { icon: mu.BugIcon, "aria-hidden": !0 }),
                    (0, u.jsx)(lA.Ay.Title, { children: p }),
                ],
            }),
            (0, u.jsxs)("div", {
                className: pH.rf,
                children: [
                    (0, u.jsxs)(hA.V, {
                        selectedItem: r,
                        type: "top",
                        onItemSelect: (e) => i(e),
                        "aria-label": eA.intl.string(ek.default.RvvWIh),
                        className: pH.vR,
                        children: [
                            (0, u.jsx)(hA.V.Item, { id: "logs", children: eA.intl.string(ek.default["+VRYCm"]) }),
                            (0, u.jsx)(hA.V.Item, { id: "worker", children: eA.intl.string(ek.default["50D0FZ"]) }),
                            (0, u.jsx)(hA.V.Item, { id: "agent", children: eA.intl.string(ek.default.UkbTK1) }),
                            l
                                ? (0, u.jsx)(hA.V.Item, { id: "trace", children: eA.intl.string(ek.default.O6nNjP) })
                                : null,
                        ],
                    }),
                    "logs" === r
                        ? (0, u.jsx)(pW, { projectId: t })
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
function p4(e) {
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
function p5(e) {
    let { projectId: t, applicationId: n, previewApplicationId: l, resolveIframe: r, toggleRef: i, onOpenChat: a } = e,
        s = null != n && n === l ? t : null,
        { active: c } = O(s),
        d = (0, m.bG)([ep.Ay], () => (null == s ? null : ep.Ay.getConnState(s)), [s]),
        f = o.useRef(null);
    o.useEffect(() => {
        f.current === s &&
            ("open" === d ? (f.current = null) : ("failed" === d || "closed" === d) && ((f.current = null), a?.()));
    }, [s, d, a]);
    let h = (0, ew.Zv)(s),
        p = (0, lC.Rv)(),
        g = (0, lC.Ry)(rS.K),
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
        z = (0, m.bG)([l_.A], () => l_.A.hasLayers()),
        K = c && !h && !p && !z,
        W = g && c && !h && !z;
    null == L || ((K || W) && L.projectId === s) || F(null);
    let H = L?.projectId ?? null;
    o.useEffect(() => {
        if (null != H) return () => (0, i_.xJ)(H, "design");
    }, [H]);
    let V = lq(r, K || W);
    o.useEffect(() => {
        if (!K || null == s) return;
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
                    let n = "completed" === t.status ? p4(t.response) : null;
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
    }, [K, r, s]);
    let X = o.useRef(null);
    o.useEffect(() => {
        if (!K || null == V || null == s) return;
        if (null == x) {
            X.current = V;
            return;
        }
        if (lO(X.current, V)) return;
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
                    let t = p4(e.response);
                    null != t && v(t);
                }));
        }, 200);
        return () => window.clearTimeout(e);
    }, [K, V, x, s, r]);
    let Y = !K && !W;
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
        ((et.current = K), K || ((Z.current = null), (Q.current = null), (_.current = null), C(!1)));
    }, [K]);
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
                                let e = dm(t.target);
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
                    ((0, i_.xJ)(s, "design"),
                    (U.current = !1),
                    F({ projectId: s, target: e, anchor: t, draft: "", at: n, label: dm(e) }));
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
                        let e = dm(n);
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
        em = K && (S || L?.target.marker != null);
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
        if (!K || !S || !ea || R || null != L) return;
        let e = _.current,
            { rect: t, scale: n } = eu.current;
        if (null == e || null == t) return;
        let l = { x: Math.round((e.x - t.left) / n), y: Math.round((e.y - t.top) / n) };
        ((Q.current = l), (Z.current = l), en());
    }, [K, S, ea, R, L, en]);
    let eg = o.useCallback(
            (e) => {
                if (null != L) return void el();
                if (null == A || null == V) return;
                let t = ec(e, V);
                eo(
                    A,
                    (function (e, t, n) {
                        let { x: l, y: r, width: i, height: a } = e.rect;
                        return i < 1 || a < 1
                            ? dd
                            : { x: Math.min(1, Math.max(0, (t - l) / i)), y: Math.min(1, Math.max(0, (n - r) / a)) };
                    })(A, t.x, t.y),
                    { x: e.clientX, y: e.clientY },
                );
            },
            [A, V, ec, L, eo, el],
        ),
        ex = o.useCallback(() => {
            null != s && (I(null), ee(s)?.active === !0 ? er(s) : D(s));
        }, [s]),
        ev = o.useCallback(() => {
            null != s && (null != L ? el() : ex());
        }, [s, L, el, ex]),
        eb = o.useRef(ev),
        ej = o.useRef(s),
        ey = o.useRef(ex);
    o.useLayoutEffect(() => {
        ((eb.current = ev), (ej.current = s), (ey.current = ex));
    });
    let eI = o.useRef(null);
    o.useEffect(() => {
        if (!K) return;
        let e = { QUICKSWITCHER_SHOW: lN.R };
        function t(e) {
            "Escape" === e.key && (e.preventDefault(), eb.current());
        }
        function n(e) {
            let t = e.target;
            !(0, lS.vq)(t) ||
                eI.current?.contains(t) === !0 ||
                i?.current?.contains(t) === !0 ||
                (function (e) {
                    try {
                        return ((0, pX.J$)(e), !0);
                    } catch {
                        return !1;
                    }
                })(t) ||
                ((null == ej.current || ee(ej.current)?.active !== !0) && ey.current());
        }
        return (
            lE.A.disable(),
            lE.A.enableTemp(e),
            window.addEventListener("keydown", t),
            document.addEventListener("mousedown", n),
            () => {
                (window.removeEventListener("keydown", t),
                    document.removeEventListener("mousedown", n),
                    lE.A.disableTemp(e));
            }
        );
    }, [K, i]);
    let eS = o.useCallback(
            (e) => {
                if (null == s) return;
                if ("Escape" === e.key) {
                    (e.preventDefault(), e.stopPropagation(), ev());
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
                    eo(A, dd, { x: (V?.left ?? 0) + A.rect.x * ei, y: (V?.top ?? 0) + A.rect.y * ei }));
            },
            [s, L, es, A, eo, ev, V, ei],
        ),
        eC = o.useCallback(
            (e) => {
                if (null == s || null == L || (!df(L.draft) && (e?.length ?? 0) === 0)) return;
                let t = (0, ep.dv)(
                    s,
                    (function (e, t) {
                        let n,
                            l,
                            { kind: r, name: i } = dm(e),
                            a = [r, i].filter((e) => "" !== e).join(": ");
                        return `${dh}${a}${dp}${((n = [`<${e.tag}>`]), "" !== e.role && n.push(`role=${e.role}`), "" !== (l = e.name.trim()) && n.push(`name="${l}"`), null != e.value && "" !== e.value && n.push(`value="${e.value}"`), null != e.path && "" !== e.path && n.push(`path="${e.path}"`), null != e.marker && n.push(`marker="${e.marker}"`), n.push(`at x=${e.rect.x} y=${e.rect.y}`), n.push(`size ${e.rect.width}x${e.rect.height}`), n.push(`ref=${e.ref}`), n.join(" "))}
${t.trim()}`;
                    })(L.target, L.draft),
                    e,
                );
                (el(), I(null), t ? "open" !== ep.Ay.getConnState(s) && (f.current = s) : ((f.current = null), a?.()));
            },
            [s, L, el, a],
        ),
        eN = o.useCallback((e) => (null == s ? Promise.reject(Error("no project")) : (0, lM.vX)(s, e)), [s]),
        eE = c
            ? b
                ? eA.intl.string(ek.default["Eb/YV9"])
                : y
                  ? eA.intl.string(ek.default.FD30bh)
                  : eA.intl.string(ek.default.dTSqLF)
            : "",
        e_ = K && null != V,
        eM = L?.target ?? null,
        eP = L ?? q,
        eR = L ?? (q?.instant === !0 ? null : q);
    return (0, nM.createPortal)(
        (0, u.jsxs)("div", {
            ref: eI,
            className: p1.Li,
            children: [
                (0, u.jsx)(ty.A, {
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
                                  "aria-label": eA.intl.string(ek.default["speb/9"]),
                                  tabIndex: 0,
                                  onMouseMove: ef,
                                  onMouseLeave: eh,
                                  onClick: eg,
                                  onKeyDown: eS,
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
                (e_ || (W && null != V)) && null != eP && null != s
                    ? (0, u.jsx)("div", {
                          hidden: !e_,
                          inert: !e_ || void 0,
                          children: (0, u.jsx)(lD, {
                              projectId: s,
                              at: { x: eP.at.x + 20, y: eP.at.y + 20 },
                              bounds: V,
                              kind: eP.label.kind,
                              value: eP.draft,
                              canSubmit: null != L && df(eP.draft),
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
            let l = (0, tk.j)();
            return (
                o.useEffect(() => {
                    if (!l) return;
                    let e = setInterval(t.onMouseEnter, 1500);
                    return () => clearInterval(e);
                }, [t, 1500, l]),
                e
            );
        })(),
        l = ej.Q_.useSetting();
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
        s = (0, la.A)(n, r)?.id ?? null,
        c = a?.phase ?? null,
        d = a?.background === !0,
        f = (function (e, t, n) {
            let l = (0, gr.dv)(e),
                [r, i] = o.useState(null),
                [a, s] = o.useState(l),
                [u, c] = o.useState(t);
            a !== l && (s(l), c(t), i(null != l || u ? null : (0, gr.QP)(e, a)));
            let d = (0, m.bG)(
                    [th.A],
                    () => {
                        let e = th.A.getFrame(n);
                        return (0, tH.x1)(e) && e.data.proxyTicketRefreshing;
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
            (0, u.jsx)(ty.A, { tag: "div", role: "status", "aria-live": "polite", children: h?.title ?? "" }),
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
            let t = (0, m.bG)([tI.A], () => null != e && tI.A.isThinking(e)),
                [n, l] = o.useState(!1),
                [r, i] = o.useState(t);
            (t !== r && (i(t), t || l(!1)),
                o.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => l(!1), 5e3);
                    return () => clearTimeout(e);
                }, [n]));
            let a = o.useCallback(() => {
                null != e && (l(!0), (0, ep.fu)(e));
            }, [e]);
            return { stop: t ? a : null, stopping: n };
        })(n),
        a = (0, ew.CU)(n),
        s = "controlling" === t,
        c = eA.intl.string(s ? (a ? ek.default["VJW/5P"] : ek.default["+hD2Iz"]) : ek.default["h+i1r9"]),
        f =
            null != r
                ? (0, u.jsx)(A.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: eA.intl.string(ek.default.oU59sU),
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
                  s ? (0, u.jsx)(ty.A, { children: eA.intl.string(ek.default.fg1sor) }) : null,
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
                                            children: eA.intl.string(ek.default.fg1sor),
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
        a = (0, ew.Zv)(null != n && n === l ? t : null),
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
        c = (0, lC.Rv)(),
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
            let e = lF(r());
            m((t) => (lO(t, e) ? t : e));
            let t = null == h ? null : lF(h);
            (x((e) => (lO(e, t) ? e : t)), null != h && (0, gf.C)(h.getBoundingClientRect().height));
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
            (0, nM.createPortal)(
                (0, u.jsx)(u.Fragment, {
                    children: (0, u.jsx)(ty.A, {
                        tag: "div",
                        role: "status",
                        "aria-live": "polite",
                        "data-testid": "conjure-control-announcer",
                        children:
                            "controlling" === s
                                ? eA.intl.string(ek.default.oWcemF)
                                : "handoff" === s
                                  ? eA.intl.string(ek.default["h+i1r9"])
                                  : "",
                    }),
                }),
                document.body,
            ),
            j
                ? (0, nM.createPortal)(
                      (0, u.jsxs)(u.Fragment, {
                          children: [
                              (0, u.jsx)("div", {
                                  className: gg.ys,
                                  style: k,
                                  "data-testid": "conjure-control-glow",
                                  "aria-hidden": !0,
                                  children: (0, u.jsx)(cU.A, {}),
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
    for (let t of new Set([...tI.A.getActivityOrderedProjectIds(), ...(0, ew.T7)()])) {
        if (!(0, gy.h)(t) || eO.A.isPaused(t)) continue;
        let n = (function (e) {
            let t = eZ.Ay.getProject(e)?.preview_application_id;
            if (null == t) return null;
            let n = [(0, e9.Rc)(t), (0, e9.Th)(t)].find(tH.x1);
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
            tF.A.removeFrameTarget(n.frameId, n.element),
            n.element.remove());
    }
    for (let [t, n] of e)
        gw.has(t) ||
            (function (e, t) {
                let n = document.createElement("div");
                ((n.className = nR.t),
                    n.setAttribute("inert", ""),
                    n.setAttribute("aria-hidden", "true"),
                    gI(n, e, t),
                    document.body.appendChild(n));
                let l = { frameId: t, element: n, unregisterLookup: () => {} };
                (gw.set(e, l),
                    (l.unregisterLookup = (0, gj.Ng)(e, () => (0, gt.n5)(n, t))),
                    tF.A.registerFrameTarget(t, n, tf.A.Backstage, void 0));
            })(t, n);
    for (let [e, t] of gw) gI(t.element, e, t.frameId);
}
function gI(e, t, n) {
    if (th.A.getFrame(n)?.surface.type === e2.U.OVERLAY) {
        let n = ez(eZ.Ay.getProject(t));
        (e.classList.remove(nR.L), (e.style.width = `${n.width}px`), (e.style.height = `${n.height}px`));
        return;
    }
    let l = tT.A.isBuilderPreviewMobile();
    e.classList.toggle(nR.L, !l);
    let r = l ? tL(tT.A.isBuilderPreviewLandscape()) : null;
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
        r = eA.intl.string(eA.t.h850Ss);
    return (0, u.jsx)(nj.Y, {
        targetElementRef: l,
        animation: nj.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, u.jsx)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-project-notifications-${t}`,
                "aria-label": r,
                onClose: l,
                onSelect: l,
                children: (0, u.jsx)(nw.rX, {
                    children: (0, u.jsx)(nw.Dr, {
                        id: n ? "unmute" : "mute",
                        label: eA.intl.string(n ? ek.default.s9rCuH : ek.default["a+i/As"]),
                        action: () => (0, gL.$L)(t, !n),
                    }),
                }),
            });
        },
        children: (e, t) => {
            let { onClick: i } = e,
                { isShown: a } = t;
            return (0, u.jsx)(lA.Ay.Icon, {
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
        S = (0, la.A)(l, i),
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
            } = (0, m.cf)([tw.Ay], () => ({
                reducedMotion: tw.Ay.useReducedMotion,
                fontScale: (0, gS.U0)(),
                highContrast: tw.Ay.isHighContrastModeEnabled,
                forcedColors: tw.Ay.useForcedColors,
                underlineLinks: tw.Ay.alwaysShowLinkDecorations,
            })),
            c = ej.hH.useSetting(),
            d = (0, m.bG)([c9.A], () => c9.A.hidePersonalInformation),
            f = (0, gN.C)(),
            h = (0, m.bG)(
                [th.A, tT.A],
                () => {
                    let e = th.A.getFrame(t);
                    return tT.A.isBuilderPreviewMobile() &&
                        null != e &&
                        e.surface.type !== e2.U.OVERLAY &&
                        e.applicationId === tT.A.getPhoneLensApplicationId()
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
                          (0, u.jsx)(p5, {
                              projectId: t ?? null,
                              applicationId: l,
                              previewApplicationId: r,
                              resolveIframe: N,
                              toggleRef: n,
                              onOpenChat: w,
                          }),
                          (0, u.jsx)(ro, { projectId: t, applicationId: l, previewApplicationId: r, resolveIframe: N }),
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
            debugOpen: P = !1,
            onCloseDebug: R,
            restoreState: T,
            previewReady: L,
            previewGate: D,
            availability: F,
            activeMode: O,
            widgetApplicationId: q,
            overlayWidgetSize: G,
            previewPaused: U = !1,
            onResumePreview: $,
        } = e;
    (0, gb.k)(w ? a : null, w ? q : null);
    let B = p.type === e2.U.MAIN || (0, e9.Q5)(p);
    !(function (e) {
        let { mobile: t, landscape: n } = (0, m.cf)([tT.A], () => ({
            mobile: tT.A.isBuilderPreviewMobile(),
            landscape: tT.A.isBuilderPreviewLandscape(),
        }));
        o.useEffect(() => {
            let l;
            if (null != e) {
                if (t) ((l = n ? gM.aX.LANDSCAPE : gM.aX.PORTRAIT), (gP = e));
                else {
                    if (gP !== e) return;
                    ((l = gM.aX.UNHANDLED), (gP = null));
                }
                ta.h.dispatch({ type: "ACTIVITY_SCREEN_ORIENTATION_UPDATE", screenOrientation: l, applicationId: e });
            }
        }, [e, t, n]);
    })(B ? f : null);
    let z = o.useRef(null),
        [K, W] = o.useState(0),
        [H] = o.useState(() => null != a && (0, dz.eg)(a));
    ((t = w ? a : null),
        o.useEffect(() => {
            if (null == t) return;
            (0, rd.T)(t);
            let e = setInterval(() => {
                "visible" === document.visibilityState && (0, rd.T)(t);
            }, 3e3);
            return () => clearInterval(e);
        }, [t]));
    let V = !w && A && null != k,
        X = (0, eH.yf)(F, O) || (V && I),
        Y = "overlay" === O && F.modes.includes("overlay") ? e9.p$ : p,
        Z = null != f && (0, e9.Q5)(p);
    ((n = Z ? f : null),
        (l = Z && X ? (0, tH.VA)(f, p) : null),
        (r = o.useRef(l)),
        o.useEffect(() => {
            r.current = l;
        }),
        o.useEffect(() => {
            if (null != n)
                return () => {
                    for (let e of (0, e9.Mm)(n)) e.id !== r.current && (0, e3.r)(e.id);
                };
        }, [n]),
        (i = o.useRef(0)),
        o.useLayoutEffect(() => {
            B && ((i.current = ++gu), (0, eF.HV)(f));
        }, [f, B]),
        o.useEffect(() => {
            if (!B) return;
            let e = i.current;
            return () => {
                e === gu && (0, eF.HV)(null);
            };
        }, [f, B]),
        o.useEffect(() => {
            if (null != a && w)
                return (
                    gk ||
                        ((gk = !0),
                        tI.A.addChangeListener(gA),
                        eZ.Ay.addChangeListener(gA),
                        th.A.addChangeListener(gA),
                        tT.A.addChangeListener(gA),
                        eO.A.addChangeListener(gA),
                        (0, ew.W3)(gA),
                        gA()),
                    (0, ep.y5)(a)
                );
        }, [a, w]),
        o.useLayoutEffect(() => {
            let e = z.current;
            if (null == e) return;
            function t() {
                null != e && W(e.getBoundingClientRect().width);
            }
            t();
            let n = new ResizeObserver(t);
            return (n.observe(e), () => n.disconnect());
        }, []));
    let Q = V ? (I ? 360 : 340) : 450,
        J = Math.max(Q, K - 320),
        ee = (0, lI.P)({ maxWidth: J, minWidth: Q }),
        et = (0, lk.f4)("ConjureBuilderView"),
        en = w && (N || B),
        el = V && et && !ee,
        er = !ee && ((w && N) || (V && !el)),
        ei = I ? Math.min(520, Math.max(400, Math.floor((K > 0 ? K : 960) * 0.48))) : 380;
    return (0, u.jsx)("div", {
        className: gF.cL,
        children: (0, u.jsx)("div", {
            ref: z,
            className: gF.LB,
            children: (0, u.jsx)(gO, {
                projectId: a,
                designFeedbackToggleRef: c,
                applicationId: f,
                previewApplicationId: h,
                surface: Y,
                header: v,
                controlBar: b,
                solidToolbar: j,
                fullBleedApp: y,
                connectBuilder: w,
                previewPanelId: S,
                previewPanelLabelledBy: C,
                showsFrame: X,
                paused: U,
                onOpenChat: E,
                animateLaunchEntrance: H,
                mainClassName: null == v ? void 0 : d()(gF.ez, { [gF.zt]: er }),
                content: (0, u.jsx)(nz, {
                    applicationId: f,
                    previewApplicationId: h,
                    surface: p,
                    frameLaunchParams: g,
                    backgroundPreviewSurfaces: x,
                    previewReady: L,
                    previewGate: D,
                    availability: F,
                    activeMode: O,
                    widgetApplicationId: q,
                    overlayWidgetSize: G,
                    projectId: a,
                    paused: U,
                    onResume: $,
                    plainLoading: y,
                    renderFrameOverlay: w
                        ? (e) => (0, u.jsx)(gs, { projectId: a, applicationId: f, previewApplicationId: h, surface: e })
                        : void 0,
                }),
                sidebar: V
                    ? (0, u.jsx)("div", {
                          className: d()(gF.v7, { [gF.z4]: ee }),
                          children: (0, u.jsx)(lw.A, {
                              sidebarType: lw.X.ThreadSidebar,
                              minWidth: Q,
                              maxWidth: J,
                              defaultWidth: ei,
                              persistOnResizeOnly: !0,
                              capturePointer: !0,
                              children: k,
                          }),
                      })
                    : null != a && en
                      ? (0, u.jsx)("div", {
                            "data-conjure-entrance": H ? "" : void 0,
                            className: N ? d()(gF.v7, { [gF.z4]: ee, [gF.iu]: ee && null != b, [gF.QW]: H }) : gF.LL,
                            children: (0, u.jsx)(lw.A, {
                                sidebarType: lw.X.CallChatSidebar,
                                maxWidth: J,
                                capturePointer: !0,
                                children: (0, u.jsx)("div", {
                                    className: gF.cO,
                                    children: P
                                        ? (0, u.jsx)(pV, { projectId: a, onClose: R ?? (() => {}) }, a)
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
                                                              restoreState: T,
                                                              onRestoreVersion: M,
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
        r = eA.intl.string(ek.default.vLoFRs),
        i = eA.intl.string(ek.default.JD6Oit);
    return (0, u.jsx)(lA.Ay, {
        "aria-label": r,
        toolbar: (0, u.jsxs)(u.Fragment, {
            children: [
                (0, u.jsx)(hy.A, { projectId: t, guildId: n }),
                (0, u.jsx)(hk, { projectId: t }),
                (0, u.jsx)(gD, { projectId: t }),
                (0, u.jsx)(lA.Ay.Icon, { icon: ly.PanelClosedIcon, tooltip: i, "aria-label": i, onClick: l }),
            ],
        }),
        children: (0, u.jsx)(lA.Ay.Title, { children: r }),
    });
}
var gU = n(609731),
    g$ = n(788120),
    gB = n(473935),
    gz = n(387758);
let gK = new Set([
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
var gW = n(421682);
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
            onImport: a,
            onHistory: s,
            onToggleDebug: c,
            debugOpen: d,
            onRemix: f,
            canPinToRail: h = !1,
            pinnedToRail: p = !1,
            onPinToRail: g,
            onUnpinFromRail: x,
            onCloseMenu: v,
        } = e,
        b = (0, gQ.A)(t, n),
        j = (0, oX.CU)(t),
        y = (0, oX.nO)(t),
        w = (0, gV.UC)(t),
        { pending: k, connect: A } = (function (e, t) {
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
                                                (e = "string" == typeof r && gK.has(r) ? r : null));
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
                                    ? (0, gW.h)({ href: l.url, trusted: !1 })
                                    : t(
                                          "setup" == ("not_configured" === l.error ? "setup" : "generic")
                                              ? eA.intl.string(ek.default["jCQ/1B"])
                                              : eA.intl.string(ek.default.POxkSh),
                                      );
                            })().catch(() => i(n.type)));
                    },
                    [t, e, i],
                ),
            };
        })(t, g0),
        I = (0, m.bG)([sC.A], () => sC.A.getDeclaredConnections(t), [t]),
        S = (function (e) {
            let { canRefresh: t, refreshPending: n, offers: l, connectPending: r } = e,
                i = [];
            for (let { connection: e, offer: a } of (t &&
                i.push({
                    id: "preview-refresh",
                    label: eA.intl.string(ek.default["/nOi5n"]),
                    kind: "refresh",
                    disabled: n,
                }),
            l))
                i.push(
                    "authorize" === a
                        ? {
                              id: `preview-connect-${e.type}`,
                              label: eA.intl.formatToPlainString(ek.default.DEwmI5, { label: e.label }),
                              kind: "connect",
                              connectionType: e.type,
                              disabled: r.has(e.type),
                          }
                        : {
                              id: `preview-connect-${e.type}`,
                              label: eA.intl.formatToPlainString(ek.default.GnHcWc, { label: e.label }),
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
                    })(I),
                [I],
            ),
            connectPending: k,
        }),
        C = o.useMemo(() => new Map(I.map((e) => [e.type, e])), [I]),
        N = (0, gj.UJ)(t),
        E = null != N ? (0, td.FO)(N) : null;
    return (0, u.jsxs)(ny.W, {
        "data-menu-migrated": !0,
        navId: `conjure-editor-actions-${t}`,
        "aria-label": eA.intl.string(eA.t.ogxXGq),
        onClose: v,
        onSelect: v,
        children: [
            h && (null != g || null != x)
                ? (0, u.jsx)(nw.rX, {
                      children:
                          p && null != x
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "unpin-from-rail",
                                    label: eA.intl.string(ek.default.fQk4Zq),
                                    icon: gU.PinUprightSlashIcon,
                                    leadingAccessory: { type: "icon", icon: gU.PinUprightSlashIcon },
                                    action: x,
                                })
                              : p || null == g
                                ? null
                                : (0, u.jsx)(nw.Dr, {
                                      id: "pin-to-rail",
                                      label: eA.intl.string(ek.default.ACVCM1),
                                      icon: g$.PinUprightIcon,
                                      leadingAccessory: { type: "icon", icon: g$.PinUprightIcon },
                                      action: g,
                                  }),
                  })
                : null,
            null != f
                ? (0, u.jsx)(nw.rX, {
                      children: (0, u.jsx)(nw.Dr, { id: "remix", label: eA.intl.string(ek.default.SKQZHi), action: f }),
                  })
                : null,
            (0, u.jsxs)(nw.rX, {
                children: [
                    r
                        ? (0, u.jsx)(nw.Dr, {
                              id: "move",
                              label: eA.intl.string(ek.default.J9OF2X),
                              action: () => (0, gJ.A)(t, l),
                          })
                        : null,
                    (0, u.jsx)(nw.Dr, { id: "export", label: eA.intl.string(ek.default.WsEEP7), action: i }),
                    r && null != a
                        ? (0, u.jsx)(nw.Dr, { id: "import", label: eA.intl.string(ek.default.rWGY3e), action: a })
                        : null,
                    (0, u.jsx)(nw.Dr, { id: "history", label: eA.intl.string(ek.default["3hIVou"]), action: s }),
                ],
            }),
            mo.p5 || null != c || null != E
                ? (0, u.jsxs)(nw.rX, {
                      children: [
                          mo.p5
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "copy-project-id",
                                    label: eA.intl.string(ek.default["nm/zuU"]),
                                    icon: gB.IdIcon,
                                    leadingAccessory: { type: "icon", icon: gB.IdIcon },
                                    action: () => (0, gX.o)(t),
                                })
                              : null,
                          null != c
                              ? (0, u.jsx)(nw.sL, {
                                    id: "debug",
                                    label: eA.intl.string(ek.default.Mt5k9d),
                                    leftIcon: mu.BugIcon,
                                    leadingAccessory: { type: "icon", icon: mu.BugIcon },
                                    checked: d,
                                    action: c,
                                })
                              : null,
                          null != E
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "open-devtools",
                                    label: eA.intl.string(ek.default.gQB2mY),
                                    icon: gz.AngleBracketsIcon,
                                    leadingAccessory: { type: "icon", icon: gz.AngleBracketsIcon },
                                    action: E,
                                })
                              : null,
                      ],
                  })
                : null,
            S.length > 0
                ? (0, u.jsx)(nw.rX, {
                      children: S.map((e) =>
                          (0, u.jsx)(
                              nw.Dr,
                              {
                                  id: e.id,
                                  label: e.label,
                                  disabled: e.disabled,
                                  dontCloseOnAction: !0,
                                  action: () => {
                                      let t = null == e.connectionType ? null : C.get(e.connectionType);
                                      null != t && A(t);
                                  },
                              },
                              e.id,
                          ),
                      ),
                  })
                : null,
            r
                ? (0, u.jsxs)(nw.rX, {
                      children: [
                          j
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "unpublish",
                                    label: eA.intl.string(ek.default.jYAR58),
                                    color: "danger",
                                    action: () => {
                                        let e = eZ.Ay.getProject(t);
                                        null != e && (0, gZ.A)({ project: e });
                                    },
                                })
                              : null,
                          y
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "unpublish-owned-server-app",
                                    label: eA.intl.string(ek.default.mS61Dm),
                                    color: "danger",
                                    action: () => {
                                        let e = eZ.Ay.getProject(t);
                                        null != e && (0, gZ.A)({ project: e });
                                    },
                                })
                              : null,
                          (0, u.jsx)(nw.Dr, {
                              id: "delete",
                              label: eA.intl.string(eA.t.oyYWHE),
                              color: "danger",
                              action: b,
                          }),
                      ],
                  })
                : null,
            null != w
                ? (0, u.jsx)(nw.rX, {
                      children: (0, u.jsx)(nw.Dr, {
                          id: "unpublish-from-server",
                          label: eA.intl.string(ek.default.mS61Dm),
                          color: "danger",
                          action: () => {
                              let e = eZ.Ay.getProject(t);
                              null != e && (0, gY.A)({ project: e, target: w, action: "remove" });
                          },
                      }),
                  })
                : null,
        ],
    });
}
function g2(e) {
    let t = o.useRef(null),
        n = eA.intl.string(eA.t["UKOtz+"]);
    return (0, u.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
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
var g4 = n(509434),
    g5 = n(358618),
    g3 = n(80291),
    g6 = n(152916),
    g7 = n(770689),
    g8 = n(342296),
    g9 = n(29630),
    xe = n(372423),
    xt = n(560094),
    xn = n(437093),
    xl = n(870857);
let xr = r1._3.SIZE_24;
function xi(e) {
    var t;
    let n,
        l,
        r,
        { project: i, previewApplicationId: a, previewFrameId: s, solid: c = !1 } = e;
    ((t = i.id),
        (n = (0, m.bG)([ep.Ay], () => (null != t ? ep.Ay.getConnState(t) : "closed"), [t])),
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
        k = v ? `${null != y && "" !== y ? `${y} ` : ""}${w}` : `${(0, r5.mG)(b)}: ${w}`,
        A = eA.intl.formatToPlainString(ek.default.kVsMwh, { summary: k });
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
            return (0, u.jsx)(nc.m, {
                text: n ? null : k,
                position: "bottom",
                ariaHidden: !0,
                children: (0, u.jsx)(nX.D, {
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
                            (0, u.jsx)(cQ.eu, {
                                src: b.getAvatarURL(i.guild_id, (0, r1.FT)(xr)),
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
    { id: "viewport-desktop", value: "desktop", icon: xm.ScreenIcon, label: ek.default.tKGF0Q },
    { id: "viewport-phone-portrait", value: "phone-portrait", icon: xh.MobilePhoneIcon, label: ek.default["5gZM91"] },
    { id: "viewport-phone-landscape", value: "phone-landscape", icon: xp.RotateIcon, label: ek.default.PybUqG },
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
                l = (0, ew.Zv)(t),
                r = (0, m.bG)(
                    [nP.A, th.A],
                    () => null != e && nP.A.getWindowOpen(e1.MLl.ACTIVITY_POPOUT) && th.A.getMainFrame()?.id === e.id,
                    [e],
                );
            if (!(0, tH.x1)(e) || r || l) return null;
            let i = (0, gc.fl)(e.id);
            return null != i && (0, xj.Ub)(i) ? { active: n, toggle: () => (0, gc.U8)(e.id) } : null;
        })(a, t),
        f = d?.active === !0 ? xg.FullscreenExitIcon : xx.FullscreenEnterIcon,
        h = o ? xv.WindowReturnIcon : xb.WindowLaunchIcon,
        p = eA.intl.string(ek.default.WjdaFw),
        g = r && o ? eA.intl.string(ek.default.C15c6F) : void 0;
    return (0, u.jsxs)(ny.W, {
        "data-menu-migrated": !0,
        navId: `conjure-frame-display-${t}`,
        "aria-label": eA.intl.string(ek.default["3UuiaD"]),
        onClose: c,
        onSelect: c,
        children: [
            (0, u.jsx)(nw.rX, {
                label: eA.intl.string(ek.default.BGoSKR),
                children: xy.map((e) => {
                    let { id: t, value: i, icon: a, label: s } = e;
                    return (0, u.jsx)(
                        nw.iD,
                        {
                            id: t,
                            group: "viewport",
                            leftIcon: a,
                            leadingAccessory: { type: "icon", icon: a },
                            label: eA.intl.string(s),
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
                ? (0, u.jsxs)(nw.rX, {
                      children: [
                          null != d
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "toggle-fullscreen",
                                    icon: f,
                                    leadingAccessory: { type: "icon", icon: f },
                                    label: eA.intl.string(d.active ? eA.t.Z7MyNB : eA.t.OIDkcp),
                                    action: d.toggle,
                                })
                              : null,
                          null != s
                              ? (0, u.jsx)(nw.Dr, {
                                    id: "toggle-popout",
                                    icon: h,
                                    leadingAccessory: { type: "icon", icon: h },
                                    label: eA.intl.string(o ? eA.t["NKV/MO"] : eA.t["3Zypbv"]),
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
        n = eA.intl.string(ek.default["3UuiaD"]),
        l = "desktop" === e.viewport ? xm.ScreenIcon : xh.MobilePhoneIcon,
        r = e.viewportDisabled && null == e.fullscreenFrame && null == e.onTogglePopout,
        i = r ? e.blockedLabel(n) : n;
    return (0, u.jsx)(nj.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, u.jsx)(xw, { ...e, onCloseMenu: n });
        },
        children: (e, n) => {
            let { onClick: a } = e,
                { isShown: s } = n;
            return (0, u.jsx)(lA.Ay.Icon, {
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
    return (0, u.jsx)(lA.Ay.Icon, { icon: t, tooltip: n, "aria-label": n, disabled: l, onClick: r });
}
function xC(e) {
    let { text: t, onClick: n } = e;
    return (0, u.jsx)(A.$, {
        variant: "secondary",
        size: "sm",
        icon: g4.LinkExternalSmallIcon,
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
            handleSelectPreviewTarget: K,
            handleReorderPreviewTargets: W,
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
            (s = null != (a = E?.mode === "frame" && E.surface === e2.U.APP_CHANNEL ? E : null)),
            (c = a?.view?.id ?? null),
            (f = a?.appChannel ?? null),
            (h = (0, m.bG)(
                [t3.A, eY.A, r4.default, iJ.A, tr.A],
                () => {
                    if (!n || !s || null == l || null == r || null == i) return null;
                    let e = tr.A.getPublishStatus(i)?.views?.mounts.appChannels ?? [],
                        t = Object.values(t3.A.getMutableGuildChannelsForGuild(l))
                            .filter(
                                (e) =>
                                    e.type === e1.rbe.GUILD_APP &&
                                    e.application_id === r &&
                                    eY.A.can(e1.xBc.VIEW_CHANNEL, e),
                            )
                            .sort((e, t) => e.position - t.position);
                    if (null != c) {
                        let n = e.filter((e) => e.view === c),
                            l = t.find((e) =>
                                n.some((t) => {
                                    let { id: n, name: l } = t;
                                    return e.id === n || (0, iQ.m1)(e, r4.default, iJ.A) === (0, xs.A)(l);
                                }),
                            );
                        return l?.id ?? null;
                    }
                    if (null != f) {
                        let e = (0, xs.A)(f);
                        return t.find((t) => (0, iQ.m1)(t, r4.default, iJ.A) === e)?.id ?? null;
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
            (v = (0, m.bG)([e7.default], () => e7.default.getId())),
            (b = t && ("guild" === S.install_scope || S.owner_user_id === v)),
            (j = x && S.supported_surfaces?.includes(eG.q7.PROFILE_WIDGET) === !0),
            (y = (0, m.bG)(
                [eZ.Ay, li.A],
                () =>
                    "user" === S.install_scope &&
                    (eZ.Ay.getIntegrationStatus(S.id) ?? li.A.getIntegrationStatus(S.id))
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
                (0, eI.D5)({
                    type: "profile_widget",
                    guildId: "guild" === S.install_scope ? (S.guild_id ?? void 0) : void 0,
                    applicationId: S.application_id,
                }),
            [S.application_id, S.guild_id, S.install_scope],
        ),
        ed = (0, xd.A)(S, ec, xf.A),
        ef = J ? (0, g6.A)(H) : null,
        em = (0, m.bG)([lc.A], () => lc.A.isPinned(S.id), [S.id]),
        eh = (J || "bot" === N) && (0, lf._I)(S, !0),
        ep = eA.intl.string(ek.default.B6hJQC),
        eg = null;
    if ("publish_first" === eu) {
        let e = eA.intl.string(ek.default.kDnsfQ);
        eg = (0, u.jsx)(nc.m, {
            text: e,
            position: "bottom",
            asContainer: !0,
            ariaHidden: !0,
            children: (0, u.jsx)(A.$, {
                variant: "secondary",
                size: "sm",
                text: ep,
                "aria-label": `${ep}, ${e}`,
                disabled: !0,
            }),
        });
    } else
        "add" === eu
            ? (eg = (0, u.jsx)(A.$, {
                  variant: "secondary",
                  size: "sm",
                  text: ep,
                  loading: ed.adding,
                  disabled: ed.disabled,
                  onClick: ed.add,
              }))
            : "open" === eu
              ? (eg = (0, u.jsx)(xC, { text: eA.intl.string(ek.default["+W6q0F"]), onClick: ec }))
              : es?.type === "app_channel"
                ? (eg = (0, u.jsx)(xC, { text: eA.intl.string(ek.default.BNaTA3), onClick: () => (0, eI.D5)(es) }))
                : eh &&
                  (eg = em
                      ? (0, u.jsx)(xC, { text: eA.intl.string(ek.default.g9lhyb), onClick: () => (0, lg.gD)(S.id) })
                      : (0, u.jsx)(A.$, {
                            variant: "secondary",
                            size: "sm",
                            icon: g$.PinUprightIcon,
                            text: eA.intl.string(ek.default.srLfk0),
                            onClick: () => (0, lg.x9)(S.id, S.name),
                        }));
    let ex = null;
    "widget" === N
        ? null != M &&
          (ex = (0, u.jsx)(xS, {
              icon: p.RefreshIcon,
              label: eA.intl.string(ek.default["/nOi5n"]),
              disabled: en,
              onClick: el,
          }))
        : (0, tH.x1)(V) &&
          (ex = (0, u.jsx)(xS, {
              icon: p.RefreshIcon,
              label: eA.intl.string(ek.default.FZIHQN),
              disabled: X,
              onClick: Y,
          }));
    let ev = null != U && (ee || er || ei),
        eb = ee || et,
        ej = P
            ? eA.intl.string(ek.default.ShwYoc)
            : ea
              ? `${eA.intl.string(ek.default.lrbh2R)} (${eA.intl.string(ek.default.WjdaFw)})`
              : eA.intl.string(ek.default.lrbh2R),
        ey =
            ev || eb || null != ex
                ? (0, u.jsxs)("div", {
                      className: $ ? xA.RL : xA.Io,
                      children: [
                          ev ? U : null,
                          ex,
                          null != ef
                              ? (0, u.jsx)(xS, {
                                    icon: ef.muted ? g5.VoiceXIcon : nQ.VoiceNormalIcon,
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
                          eb
                              ? (0, u.jsx)(xS, {
                                    icon: P ? tl.PlayIcon : s4.StopIcon,
                                    label: ej,
                                    disabled: !P && (D || ea),
                                    onClick: R,
                                })
                              : null,
                      ],
                  })
                : null;
    return (0, u.jsxs)("div", {
        "data-conjure-entrance": B ? "" : void 0,
        className: d()(xA.M0, { [xA.fR]: $, [lb.CI]: B }),
        onFocus: $ ? xI : void 0,
        children: [
            (0, u.jsx)(ll, {
                targets: z,
                activeTarget: E,
                projectName: S.name,
                onSelect: K,
                onReorder: W,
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
                        previewFrameId: (0, tH.x1)(H) ? H.id : null,
                        solid: $,
                    }),
                    eg,
                    $ && null != eg && null != ey ? (0, u.jsx)("div", { className: xA.yF, "aria-hidden": !0 }) : null,
                    ey,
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
        g = eA.intl.string(eA.t["UKOtz+"]),
        x = m ? xv.WindowReturnIcon : xb.WindowLaunchIcon,
        j = null != c || null != d;
    return (0, u.jsx)(nj.Y, {
        targetElementRef: p,
        position: "bottom",
        align: "right",
        animation: nj.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: o } = e;
            return (0, u.jsxs)(ny.W, {
                "data-menu-migrated": !0,
                navId: `conjure-pinned-app-header-${t}`,
                "aria-label": eA.intl.string(eA.t.ogxXGq),
                onClose: o,
                onSelect: o,
                children: [
                    j
                        ? (0, u.jsxs)(nw.rX, {
                              children: [
                                  null != c
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "open-profile-widget",
                                            label: eA.intl.string(ek.default["G1zp9+"]),
                                            icon: o1.UserIcon,
                                            leadingAccessory: { type: "icon", icon: o1.UserIcon },
                                            action: c,
                                        })
                                      : null,
                                  null != d
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "open-overlay-settings",
                                            label: eA.intl.string(ek.default.IkuBYe),
                                            icon: n1.GameControllerIcon,
                                            leadingAccessory: { type: "icon", icon: n1.GameControllerIcon },
                                            action: d,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != f || null != h
                        ? (0, u.jsxs)(nw.rX, {
                              children: [
                                  null != f
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "toggle-popout",
                                            label: eA.intl.string(m ? eA.t["NKV/MO"] : eA.t["3Zypbv"]),
                                            icon: x,
                                            leadingAccessory: { type: "icon", icon: x },
                                            action: f,
                                        })
                                      : null,
                                  null != h
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "close-app",
                                            label: eA.intl.string(ek.default["/TlGcK"]),
                                            icon: v.DoorExitIcon,
                                            leadingAccessory: { type: "icon", icon: v.DoorExitIcon },
                                            action: h,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    null != a || null != i || null != s
                        ? (0, u.jsxs)(nw.rX, {
                              children: [
                                  null != a
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "reorder-views",
                                            label: eA.intl.string(ek.default["i/26hH"]),
                                            icon: xE.ArrowsUpDownIcon,
                                            leadingAccessory: { type: "icon", icon: xE.ArrowsUpDownIcon },
                                            action: a,
                                        })
                                      : null,
                                  null != i
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "edit-app",
                                            label: eA.intl.string(ek.default.jMMrDM),
                                            icon: o2.MagicWandIcon,
                                            leadingAccessory: { type: "icon", icon: o2.MagicWandIcon },
                                            action: i,
                                        })
                                      : null,
                                  null != s
                                      ? (0, u.jsx)(nw.Dr, {
                                            id: "settings",
                                            label: eA.intl.string(ek.default.FzfmQ8),
                                            icon: b.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: b.SettingsIcon },
                                            action: s,
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    (0, u.jsx)(nw.rX, {
                        children: n
                            ? (0, u.jsx)(nw.Dr, {
                                  id: "unpin",
                                  label: eA.intl.string(ek.default.fQk4Zq),
                                  icon: gU.PinUprightSlashIcon,
                                  leadingAccessory: { type: "icon", icon: gU.PinUprightSlashIcon },
                                  action: r,
                              })
                            : (0, u.jsx)(nw.Dr, {
                                  id: "pin",
                                  label: eA.intl.string(ek.default.ACVCM1),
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
        { group: "added", label: () => eA.intl.string(ek.default.X26fLM), color: "text-feedback-positive" },
        { group: "modified", label: () => eA.intl.string(ek.default.A7KWfD), color: "text-subtle" },
        { group: "removed", label: () => eA.intl.string(ek.default.XhxiEn), color: "text-feedback-critical" },
        { group: "cant_add", label: () => eA.intl.string(ek.default.TK2mQq), color: "text-feedback-warning" },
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
        m = (0, eJ.Ay)(d, f),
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
                                children: eA.intl.string(ek.default.XhR1Pu),
                            }),
                            (0, u.jsx)(k.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: eA.intl.string(I ? ek.default.VkrhaO : ek.default.zujdWF),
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
                                                    children: eA.intl.string(ek.default.wwaNfN),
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
                                                              children: eA.intl.string(ek.default.aXnW9Z),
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
                                      children: eA.intl.string(ek.default.PG89Fd),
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
                                                                children: eA.intl.string(ek.default.A7KWfD),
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
                              children: eA.intl.formatToPlainString(ek.default.NuKw7I, { time: (0, xF.jb)(E) }),
                          }),
                      }),
                  }),
        ],
    });
}
let xK = (0, n(196765).v)(() => ({ request: null })),
    xW = new Map();
function xH(e) {
    xK.setState({ request: e });
}
function xV(e) {
    xK.setState((t) => (null == e || t.request?.projectId === e ? { request: null } : t));
}
function xX(e) {
    return xK.getState().request?.projectId === e;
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
                    xW.set(t, (xW.get(t) ?? 0) + 1),
                    () => {
                        let e = (xW.get(t) ?? 1) - 1;
                        e > 0 ? xW.set(t, e) : (xW.delete(t), xX(t) && xV(t));
                    }
                ),
                [t],
            ),
            xK((e) => (e.request?.projectId === t ? e.request : null))),
        h = o.useCallback(() => {
            xV(t);
        }, [t]);
    return (0, u.jsx)(nj.Y, {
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
                : ((0, lS.vq)(e?.target, Node) && n.current?.contains(e.target) === !0) || h();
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
    return (0, u.jsx)(tn.y, { type: tn.t.SPINNING_CIRCLE_SIMPLE, className: xZ.Hv, itemClassName: xZ.C5 });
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
        b = ((t = n.id), xK((e) => e.request?.projectId === t)),
        j = (0, gV.UC)(n.id),
        y = i?.guildId ?? null,
        w = (0, m.bG)([fG.A, xc.A], () => (0, aM.AS)(n, y), [n, y]),
        k = o.useRef(null),
        I = o.useRef(null),
        S = o.useRef(!1),
        C = o.useRef(!1),
        N = o.useRef(!1),
        E = o.useRef(null),
        _ = o.useRef(null),
        M = v || "publishing" === a,
        P = null != i && !i.disabled && !M && !p && (0, fn.SB)(i.status) && !(0, xR.Qg)(n.install_scope, i.status, w),
        R = f ?? ("up_to_date" !== a || P ? null : eA.intl.string(ek.default.fkonYz)),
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
                ((0, lS.vq)(t, Node) && (I.current?.contains(t) === !0 || k.current?.contains(t))) ||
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
    function K(e) {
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
    function W(e) {
        if (!xX(n.id)) return;
        let t = e.relatedTarget;
        ((0, lS.vq)(t, Node) && I.current?.contains(t) === !0) || S.current || C.current || xV(n.id);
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
        className: d()(xZ.As, { [lb.CI]: !L }),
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
                      (0, nY.jA)(e, () =>
                          (0, u.jsx)(ny.W, {
                              "data-menu-migrated": !0,
                              navId: `conjure-publish-actions-${n.id}`,
                              "aria-label": eA.intl.string(eA.t.ogxXGq),
                              onClose: nY.Z_,
                              onSelect: nY.Z_,
                              children: (0, u.jsx)(nw.Dr, {
                                  id: "unpublish-from-server",
                                  label: eA.intl.string(ek.default.mS61Dm),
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
                (0, u.jsx)(nc.m, {
                    text: e ? null : R,
                    targetElementRef: k,
                    children: (0, u.jsx)(A.$, {
                        buttonRef: k,
                        size: "sm",
                        variant: M ? "primary" : g,
                        icon: M ? xJ : void 0,
                        text:
                            v && "publishing" !== a
                                ? eA.intl.string(ek.default.Rhx0rn)
                                : "secondary" !== s || p
                                  ? c
                                  : eA.intl.string(ek.default["120EFN"]),
                        "aria-expanded": !!e || void 0,
                        "aria-busy": !!M || void 0,
                        "aria-disabled": !!M || void 0,
                        onFocus: K,
                        onBlur: W,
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
        n = eA.intl.string(ek.default.KxFFKT),
        l = eA.intl.string(ek.default["2OzS71"]),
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
        : (0, u.jsx)(nc.m, {
              asContainer: !0,
              text: l,
              position: "bottom",
              children: (0, u.jsx)(nX.D, { className: d()(x1.DL, x1.ZB), onClick: t, "aria-label": l, children: r }),
          });
}
function x4(e) {
    let {
            title: t,
            actions: n,
            viewSwitcher: l,
            breadcrumb: r,
            project: i,
            onOpenProjectSettings: a,
            draft: s = !1,
        } = e,
        o = eA.intl.string(ek.default.FzfmQ8),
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
                          color: tb.A.colors.ICON_STRONG,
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
                        ? (0, u.jsx)(nc.m, {
                              asContainer: !0,
                              text: o,
                              position: "bottom",
                              children: (0, u.jsx)(nX.D, {
                                  className: x1.FF,
                                  onClick: a,
                                  "aria-label": o,
                                  children: (0, u.jsx)(iV.A, { project: i, size: "title" }),
                              }),
                          })
                        : (0, u.jsx)(iV.A, { project: i, size: "title", className: x1.VJ })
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
                              (0, u.jsx)(al.PencilIcon, {
                                  size: "xxs",
                                  color: tb.A.colors.ICON_SUBTLE,
                                  "aria-hidden": !0,
                              }),
                              eA.intl.string(ek.default["2+GiMw"]),
                          ],
                      })
                    : null,
                l,
            ],
        }),
    });
}
function x5(e) {
    let t,
        n,
        l,
        { project: r, projectsLoaded: i, onBack: a, guildId: s, mode: c = "editor" } = e,
        E = "pinned" === c,
        [_, M] = o.useState(() => "u" < typeof window || window.innerWidth >= 1100),
        P = o.useContext(eR.A),
        [R] = o.useState(() => (null != P ? eL.A.getProjectView(P) : null)),
        [T, F] = o.useState(!E && (R?.chatOpen ?? !0)),
        [q, G] = o.useState(!E && (R?.debugOpen ?? !1));
    o.useEffect(() => {
        null != P && (0, eT.g7)(P, { chatOpen: T, debugOpen: q });
    }, [P, T, q]);
    let U = o.useCallback(
            (e) => {
                null != P && (0, eT.g7)(P, { previewSelection: e });
            },
            [P],
        ),
        $ = ey(),
        B = eC("ConjureSelectedProjectScreen"),
        z = o.useCallback(() => F(!0), []),
        K = o.useCallback(() => {
            (G(!1), F(!0));
        }, []),
        { restoreState: W, handleRestoreVersion: H } = (function (e, t) {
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
                                (0, eM.oB)(o, n.sha)
                                    .then(
                                        async () => {
                                            if (
                                                (u &&
                                                    c() &&
                                                    (0, h.P0)({
                                                        text: eA.intl.formatToPlainString(ek.default.Z4n6LX, {
                                                            title: (0, e_.T4)(n.subject).short,
                                                        }),
                                                        variant: "success",
                                                    }),
                                                null != r)
                                            ) {
                                                let e = await (0, eP.c)(o, r);
                                                null != e && (0, h.P0)({ text: e, variant: "critical" });
                                            }
                                            c() && l({ entry: n, status: "restored" });
                                        },
                                        (e) => {
                                            c() &&
                                                (l({ entry: n, status: "failed" }),
                                                console.error("[conjure] version restore failed", o, e),
                                                (0, h.P0)({
                                                    text: eA.intl.string(ek.default["PSdo+w"]),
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
        })(r, K),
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
                    [eZ.Ay, li.A],
                    () => (null == l ? null : (eZ.Ay.getIntegrationStatus(l) ?? li.A.getIntegrationStatus(l))),
                    [l],
                ),
                s = e?.preview_application_id ?? null,
                { isLoading: u } = (0, e5.YY)(s ?? void 0),
                c = null != l && t !== l,
                d = a?.preview_ready === !0,
                f = a?.has_activity === !0,
                h = a?.bot_permissions_changed === !0,
                p = (0, eH.Qg)({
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
                            await (0, e5.TA)(e);
                        } catch {}
                    })(s);
            }, [h, c, p, s]);
            let g = o.useCallback(async () => {
                if (null == l || r.current !== l) return;
                i.current?.abort();
                let e = new AbortController();
                ((i.current = e), n(null));
                try {
                    await ((0, tu.CG)(l)?.catch(() => (0, tu.U1)(l, e.signal)) ?? (0, tu.U1)(l, e.signal));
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
        es = (0, m.bG)([tr.A], () => (null == V ? null : tr.A.getPublishStatus(V)), [V]),
        eu = (0, m.bG)([ls.A], () => (null == V ? null : ls.A.getPublishStatus(V)), [V]),
        ex = (0, lu.YF)(es, eu, r, X),
        { showControls: ev, onPreviewShown: ej } = (0, tK.Sr)(r, X, ex),
        eS = es?.previewAppChannels ?? X?.preview_app_channels ?? eu?.previewAppChannels,
        eU = ex?.views?.views,
        e$ = ex?.publishState ?? null,
        eB = (0, f.zy)().state?.conjureEntryPoint,
        tn = (0, m.bG)(
            [ep.Ay],
            () => {
                if (null == V) return !1;
                let e = ep.Ay.getConnState(V);
                return "failed" === e || "closed" === e;
            },
            [V],
        ),
        tl = (function (e) {
            let {
                externalApp: t,
                externalAppDisabled: n,
                externalAppTitle: l,
                externalAppBody: r,
            } = (0, m.cf)(
                [tr.A],
                () => {
                    let t = null == e ? null : tr.A.getPublishStatus(e);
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
                              title: l ?? eA.intl.string(ek.default.sU2td9),
                              body: r ?? eA.intl.format(ek.default.BaALfi, { app: t }),
                              disabled: n,
                          },
                [t, n, l, r],
            );
        })(V),
        ti = (0, eg.A)(V),
        ta = (0, m.bG)([eq.A], () => (null == V ? null : eq.A.getOrder(V)), [V]),
        ts = (0, m.bG)([eq.A], () => null != V && eq.A.hasSynced(V), [V]),
        to = o.useCallback(
            (e) => {
                null != V && ((0, eK.No)(V, e), (0, ep.ensureConnection)(V));
            },
            [V],
        ),
        tc = E && !ts;
    o.useEffect(() => {
        tc && null != V && (0, ep.ensureConnection)(V);
    }, [tc, V]);
    let {
            availability: td,
            activeMode: tf,
            setMode: th,
            frameSurface: tp,
            frameSurfaceOptions: tg,
            setFrameSurface: tx,
            appChannel: tv,
            setAppChannel: tb,
            view: tj,
            setView: ty,
            frameLaunchParams: tw,
            widgetApplicationId: tk,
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
                    previewAppChannels: d = te,
                    previewViews: f = tt,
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
                R = (0, m.bG)([e7.default], () => e7.default.getId()),
                { applicationWidgetConfig: T } = (0, e4.A)(R, P ?? void 0),
                L = T?.surfaces,
                D = (0, eH.yZ)(L),
                F = null != P && (u ? D.hasMainCard : D.hasAny),
                { data: O } = (0, e5.YY)(n ?? void 0),
                q = null != n && O?.bot?.id != null,
                { data: G, isLoading: U } = (0, e5.YY)(t ?? void 0),
                $ = l || (0, e6.X)(G),
                B = null != t && U && null == G,
                z = (0, eH.P5)(r, {
                    legacy: { hasFrame: $, hasProfileWidget: F, hasBotDm: q },
                    widgetResolvable: null != P,
                    botDmResolvable: q,
                }),
                K = f.length > 0,
                W = (0, eH.Xm)({
                    installScope: i,
                    ...z,
                    hasFrame: z.hasFrame || K,
                    hasOverlay: c,
                    ownerAuthorizationRevoked: a,
                    testAppAuthorizationMissing: s,
                }),
                H = o.useMemo(() => (0, e8.ku)(r, f), [r, f]),
                V = E.appId === t ? E.order : h,
                X = o.useMemo(() => (0, eV.FO)((0, eV.Fd)(W.modes, H, d, f), V), [W.modes, H, d, f, V]),
                Y = o.useMemo(() => ({ ...W, defaultMode: X[0]?.mode ?? W.defaultMode }), [W, X]),
                Z = o.useMemo(() => (0, eV.n4)(X), [X]),
                {
                    frameSurface: Q,
                    view: J,
                    appChannel: ee,
                } = (0, e8.hv)({ frameSurface: y, appChannel: k, view: I }, H, d, f, Z),
                et = J?.id ?? ee,
                en = o.useMemo(() => (null == et ? void 0 : { customId: et }), [et]);
            return (
                o.useEffect(() => {
                    null != t && (0, e9.sY)(t, Q, et);
                }, [t, Q, et]),
                o.useEffect(() => {
                    if (null == t) return;
                    let e = K
                            ? f.map((e) => {
                                  let { id: t } = e;
                                  return t;
                              })
                            : d.length > 1
                              ? d
                              : [],
                        n = H.map(e8.BR),
                        l = !K && (0 === e.length || H.includes(e2.U.MAIN));
                    for (let r of (0, e9.Mm)(t)) {
                        let t = (0, e9._n)(r);
                        ((null != t ? e.includes(t) : r.surface.type === e2.U.APP_CHANNEL ? l : !K) &&
                            n.some((e) => e === r.surface.type)) ||
                            (0, e3.r)(r.id);
                    }
                }, [t, K, f, d, H]),
                {
                    availability: Y,
                    isResolving: B,
                    activeMode: B ? null : (0, eH.Qs)(b, Y),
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
            supportsOverlay: r?.preview_supported_surfaces?.includes(eG.q7.OVERLAY) === !0,
            previewAppChannels: eS,
            previewViews: eU,
            previewSurfaceOrder: ta,
            previewSurfaceOrderReady: ts,
            initialSelection: R?.previewSelection,
            onSelectionChange: U,
        }),
        tA = ez(r);
    ((0, eW.x)(V, (e) => {
        td.modes.includes(e) && th(e);
    }),
        eb(V, () => {
            (F(!0), G(!0));
        }));
    let tI = td.modes.includes("frame"),
        tS = td.modes.includes("bot"),
        tC = (0, lm.nC)(E ? r : null),
        tN = (0, m.bG)([eO.A], () => eO.A.isPaused(V), [V]),
        tE = (function (e) {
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
                x = o.useMemo(() => (0, eV.FO)((0, eV.Fd)(n, i, a, s), u), [n, i, a, s, u]),
                v = o.useCallback((e) => (0, eV.IU)(e, f, h, p, g), [p, h, f, g]),
                b = o.useMemo(() => (null == c ? void 0 : (e) => c((0, eV.aw)(u, e.map(eV.F_)))), [c, u]),
                j = (0, m.bG)([tT.A], () => tT.A.isBuilderPreviewMobile()),
                y = (0, m.bG)([tT.A], () => tT.A.isBuilderPreviewLandscape()),
                w = o.useCallback((e) => {
                    "desktop" === e ? (0, eF.GG)(!1) : ((0, eF.GG)(!0), (0, eF.Lw)("phone-landscape" === e));
                }, []),
                k = (0, e9.jS)(t),
                A = d?.customId,
                I = o.useMemo(() => (0, e9.Op)(k, r, A), [k, r, A]),
                S = o.useMemo(
                    () =>
                        x.flatMap((e) => {
                            if ("frame" !== e.mode) return [];
                            let t = e.view?.id ?? e.appChannel;
                            return null == t || t === A ? [] : [(0, e9.Op)(k, e.surface, t)];
                        }),
                    [x, k, A],
                ),
                C = (0, la.A)(t?.preview_application_id ?? null, I),
                N = (0, la.A)(t?.preview_application_id ?? null, e9.p$),
                E = "overlay" === l ? N : C,
                _ = (0, tH.x1)(E) && E.data.proxyTicketRefreshing,
                M = o.useCallback(() => {
                    if (null != E && !_)
                        for (let e of "overlay" === l ? [E] : (0, e9.Mm)(E.applicationId))
                            (0, tH.x1)(e) && !e.data.proxyTicketRefreshing && tm.A.refreshProxyTicket(e.id);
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
            modes: td.modes,
            activeMode: tf,
            frameSurface: tp,
            frameSurfaceOptions: tg,
            previewAppChannels: eS,
            previewViews: eU,
            previewSurfaceOrder: ta,
            onReorderPreviewTargets: null == tl ? to : void 0,
            frameLaunchParams: tw,
            setMode: th,
            setFrameSurface: tx,
            setAppChannel: tb,
            setView: ty,
        }),
        { previewSurface: t_, backgroundPreviewSurfaces: tM, previewFrame: tP } = tE,
        tR = o.useMemo(() => (0, lf.C6)(tE.previewTargetOptions, ta), [tE.previewTargetOptions, ta]),
        tL = o.useMemo(() => tE.previewTargetOptions.filter((e) => "frame" === e.mode), [tE.previewTargetOptions]),
        tD = o.useMemo(
            () => tE.previewTargetOptions.filter((e) => "frame" === e.mode || "bot" === e.mode).length,
            [tE.previewTargetOptions],
        ),
        tF = E && tI && tS,
        tO = tF && "bot" === tR,
        tq = tF && "frame" === tR;
    o.useEffect(() => {
        E &&
            (tI && tS
                ? tf !== tR && td.modes.includes(tR) && th(tR)
                : ("widget" === tf || "overlay" === tf) && td.modes.includes(tR) && th(tR));
    }, [E, tI, tS, tf, td.modes, tR, th]);
    let tG = r?.preview_application_id ?? null;
    o.useEffect(() => {
        null != tG &&
            (E && null != V && null != tP ? (0, em.EQ)(tG, { frameId: tP.id, projectId: V }) : (0, em.lw)(tG));
    }, [E, tG, tP, V]);
    let tU = (0, I.A)(tP?.id),
        t$ = (0, S.A)(tP),
        tB = tI && !tN,
        tz = eo(V),
        tW = Q.useState((e) => (null == V ? null : (e.byProject[V]?.keptStill ?? null))),
        tV = t$.isPoppedOut ? ek.default.pmkK8i : tN ? ek.default["2GWmY/"] : null,
        tX = null != tV;
    function tY(e) {
        return null == tV ? e : eA.intl.formatToPlainString(tV, { label: e });
    }
    let tZ = o.useCallback(() => F(!1), []),
        tQ = o.useCallback(() => {
            "bot" !== tR ? M(!0) : tS && th("bot");
        }, [tS, tR, th]);
    o.useEffect(() => {
        if (E) return (0, ld.rz)(V, tQ);
    }, [E, V, tQ]);
    let tJ = (0, m.bG)([lc.A], () => lc.A.isPinned(V), [V]),
        t0 = (0, lf._I)(r, tI || tS),
        t1 = o.useCallback(() => {
            null != r && (0, lg.x9)(r.id, r.name);
        }, [r]),
        t2 = o.useCallback(() => {
            null != r && (0, lg.Kv)(r.id);
        }, [r]),
        {
            designFeedbackActive: t4,
            designFeedbackToggleRef: t5,
            agentDrivingPreview: t3,
            designFeedbackLabel: t6,
            handleToggleDesignFeedback: t7,
        } = (function (e, t) {
            let { active: n } = O(e);
            o.useEffect(() => {
                null != e && n && !t && D(e);
            }, [e, n, t]);
            let l = o.useRef(null),
                r = (0, ew.Zv)(e),
                i = eA.intl.string(r ? ek.default.Sme0T0 : n ? ek.default.vn5Rzu : ek.default["cl/Jyl"]),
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
        })(V, tB && (!t$.isPoppedOut || tz)),
        [t8] = o.useState(() => N.isPlatformEmbedded && (0, lr.qM)());
    o.useEffect(() => {
        null != V && tz && !tB && ei(V);
    }, [V, tz, tB]);
    let t9 = o.useRef(null);
    o.useEffect(() => {
        let e = t9.current === V && !tz;
        if (((t9.current = tz ? V : null), !e || null == V || null == tW || E)) return;
        let t = !0;
        return (
            !(async function () {
                try {
                    await tW;
                } finally {
                    t && ee(V)?.keptStill === tW && K();
                }
            })(),
            () => {
                t = !1;
            }
        );
    }, [V, tz, tW, E, K]);
    let ne = o.useCallback(() => {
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
        nt = o.useCallback(
            (e) => {
                null != V && (K(), (0, eh.MP)(V, e));
            },
            [V, K],
        ),
        nn = o.useCallback(() => {
            null != V && er(V);
        }, [V]),
        nr =
            tX && !tz
                ? tY(eA.intl.string(ek.default["XWU+XF"]))
                : eA.intl.string(tz ? ek.default.tuQ5f3 : t3 ? ek.default.agwlrD : ek.default["XWU+XF"]),
        ni = tX ? tY(eA.intl.string(ek.default["cl/Jyl"])) : t6,
        na = o.useCallback(() => {
            G((e) => !e && (F(!0), !0));
        }, []),
        ns = o.useCallback(() => G(!1), []),
        nu = o.useCallback(() => {
            null != V && (0, eF._j)(V);
        }, [V]),
        no = o.useCallback(() => {
            null != V && (tN ? (0, eF._j)(V) : (0, eF.di)(V, tP?.id));
        }, [V, tN, tP?.id]),
        nc = o.useCallback(() => {
            var e, t;
            (null != r && ((e = r.id), (t = tP?.id), (0, ep.Bn)(e), (0, e3.r)(t), (0, eF.rO)(e)), a());
        }, [r, tP?.id, a]),
        nd =
            ((t = (0, ef.zU)(r)),
            (n = o.useCallback(
                (e) => {
                    null != r && (0, ef.qC)({ projectId: r.id, projectName: r.name, file: e, onBeforeImport: z });
                },
                [r, z],
            )),
            { onExport: t, onImport: (l = (0, ed.yN)(n)).open, importInput: l.input }),
        nf = o.useCallback(async () => {
            if (
                !(
                    null == V ||
                    (await (async function (e, t) {
                        return (0, eQ.Qq)(eZ.Ay.getIntegrationStatus(e))
                            ? (await (0, e0.b)(e), eZ.Ay.getIntegrationStatus(e)?.integration_installed === !0)
                            : (await (0, eJ.vL)(e, t)) !== "failed";
                    })(V, s))
                )
            ) {
                let e, t;
                (0, h.P0)({
                    text:
                        null !=
                            (t =
                                null != (e = (null != V ? eZ.Ay.getProject(V)?.guild_id : null) ?? s)
                                    ? eX.A.getGuild(e)
                                    : null) && eY.A.can(e1.xBc.MANAGE_GUILD, t)
                            ? eA.intl.string(ek.default.omAJZf)
                            : eA.intl.string(ek.default.ThLkCA),
                    variant: "critical",
                });
            }
        }, [V, s]),
        nm = !(function (e, t, n) {
            let l = e?.id ?? null,
                r = e?.install_scope === "guild" && null != e.guild_id && (0, eG._7)(e),
                i = "bot" === n || (t?.approvable_bot_permissions ?? "0") !== "0",
                a = r && i && t?.preview_ready === !0 && (0, eQ.Qq)(t),
                s = (0, m.bG)([ep.Ay], () => null != l && ep.Ay.isPreviewBotReady(l), [l]),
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
        })(r, X, tf)
            ? (0, eH.aN)(tf, {
                  installScope: r?.install_scope ?? null,
                  previewReady: en,
                  integrationInstalled: X?.integration_installed ?? null,
              })
                ? { type: "bot_install", onAddBot: nf, loading: Y }
                : Z && null == X && !(null != e$ ? "nothing_built" === e$ : "create" === eB || "remix" === eB)
                  ? { type: "checking" }
                  : void 0
            : { type: "checking" },
        nh = (0, m.bG)([eZ.Ay], () => null != V && eZ.Ay.isProjectDeleting(V), [V]);
    o.useEffect(() => {
        ((null == r && i) || nh) && a();
    }, [r, i, nh, a]);
    let np = (0, lo.A)(V, s, Z || Y),
        { publishOptions: ng, pendingChanges: nx } = np,
        nv = o.useCallback(() => {
            null != r && (0, lx.A)(r, s);
        }, [r, s]),
        nb = "frame" === tf || (tO && _),
        nj = nb && !tN && (0, tH.x1)(tP) && (t$.isPoppedOut || t$.canPopout),
        ny = o.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "versions";
                null != r &&
                    (0, eE.A)({
                        projectId: r.id,
                        initialTab: e,
                        restoreDisabled: W?.status === "restoring",
                        onRestoreVersion: (e, t) => H(e, t, !0),
                    });
            },
            [r, W?.status, H],
        );
    (0, eN.z)(V, ny);
    let nw =
            null == r || ti
                ? void 0
                : () =>
                      (0, lv.A)(r.id, {
                          guildId: s,
                          isPreview: !0,
                          onOpenChat: z,
                          onOpenDatabaseHistory: () => ny("database"),
                      }),
        nk = td.modes.includes("widget") && "available" === td.profileState ? tk : null,
        nA = null != tl,
        nI = eA.intl.string(ek.default.FzfmQ8),
        nS = eA.intl.string(ek.default.xjJAQm),
        nC = eA.intl.string(ek.default.FZIHQN),
        nN = eA.intl.string(ek.default["/TlGcK"]),
        nE = (0, eV.M1)(tf, tp, tv, tj),
        n_ = (0, eV.M1)("frame", tp, tv, tj),
        nM = null != n_ ? (0, eV.F_)(n_) : null,
        nP = o.useCallback(
            (e) => {
                tO ? (0, eV.IU)(e, () => {}, tx, tb, ty) : tE.handleSelectPreviewTarget(e);
            },
            [tO, tE, tb, tx, ty],
        ),
        nR = null != r && tD >= 2 ? () => (0, lp.A)(r) : void 0,
        nT =
            E && null != r && nb
                ? (0, u.jsx)(lh.A, {
                      projectName: r.name,
                      targets: tL,
                      activeKey: nM,
                      onSelect: nP,
                      onReorderViews: nR,
                  })
                : null,
        nL =
            tC.mentionCount > 0
                ? { type: "important", position: "bottom", text: String(tC.mentionCount) }
                : tC.hasUnread
                  ? { type: "unread", position: "bottom" }
                  : void 0,
        nD = eA.intl.string(_ ? ek.default.x4yeZg : ek.default.A7wAq0),
        nF = eA.intl.string(_ ? ek.default.dfMGct : ek.default["ph2/mo"]),
        nO = o.useCallback(() => M(!1), []),
        nq =
            null != r && (0, lf.i7)(r)
                ? () => (0, eI.D5)({ type: "profile_widget", applicationId: r.application_id })
                : void 0,
        nG = null != r && (0, lf.Xn)(r) && (0, eI.de)() ? () => (0, eI.D5)({ type: "overlay" }) : void 0,
        nU = (0, u.jsx)(x4, {
            title: r?.name ?? eA.intl.string(ek.default.G1WwgK),
            project: r,
            viewSwitcher: tO ? null : nT,
            onOpenProjectSettings: E ? void 0 : nw,
            draft: !E && nx && !nA,
            actions:
                null == r
                    ? null
                    : E
                      ? (0, u.jsxs)("div", {
                            className: xZ.FO,
                            children: [
                                "frame" === tf && (0, tH.x1)(tE.refreshFrame)
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: p.RefreshIcon,
                                          tooltip: nC,
                                          "aria-label": nC,
                                          disabled: tE.isRefreshing,
                                          onClick: tE.handleRefresh,
                                      })
                                    : null,
                                tq
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: g.ChatIcon,
                                          tooltip: nD,
                                          "aria-label": nD,
                                          selected: _,
                                          badge: _ ? void 0 : nL,
                                          onClick: () => M((e) => !e),
                                      })
                                    : null,
                                tO
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: x.AppsIcon,
                                          tooltip: nF,
                                          "aria-label": nF,
                                          selected: _,
                                          onClick: () => M((e) => !e),
                                      })
                                    : null,
                                nb && tU
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: v.DoorExitIcon,
                                          tooltip: nN,
                                          "aria-label": nN,
                                          onClick: nc,
                                      })
                                    : null,
                                (0, u.jsx)(x_, {
                                    projectId: r.id,
                                    pinned: tJ,
                                    onPin: t1,
                                    onUnpin: t2,
                                    onReorderViews: nR,
                                    onEdit: ti ? void 0 : () => (0, eD.A)(r.id, "app_channel"),
                                    onOpenSettings: nw,
                                    onOpenProfileWidget: nq,
                                    onOpenOverlaySettings: nG,
                                    onTogglePopout: nj ? (t$.isPoppedOut ? t$.popIn : t$.popOut) : void 0,
                                    poppedOut: t$.isPoppedOut,
                                    onCloseApp: nb && (0, tH.x1)(tP) ? nc : void 0,
                                }),
                            ],
                        })
                      : (0, u.jsxs)("div", {
                            className: xZ.FO,
                            children: [
                                null != nw
                                    ? (0, u.jsx)(C.A.Icon, {
                                          icon: b.SettingsIcon,
                                          tooltip: nI,
                                          "aria-label": nI,
                                          onClick: nw,
                                      })
                                    : null,
                                (0, u.jsx)(g2, {
                                    projectId: r.id,
                                    projectName: r.name,
                                    guildId: s,
                                    isOwner: (0, eZ.PV)(r),
                                    onExport: nd.onExport,
                                    onImport: (0, eZ.PV)(r) ? nd.onImport : void 0,
                                    onHistory: () => ny(),
                                    onToggleDebug: $ ? na : void 0,
                                    debugOpen: q,
                                    onRemix: (0, eZ.H_)(r) ? nv : void 0,
                                    canPinToRail: t0,
                                    pinnedToRail: tJ,
                                    onPinToRail: t1,
                                    onUnpinFromRail: t2,
                                }),
                                (0, u.jsx)("div", {
                                    className: xZ.Cl,
                                    children: ev
                                        ? (0, u.jsxs)(
                                              o.Fragment,
                                              {
                                                  children: [
                                                      (0, u.jsx)(lj, { projectId: r.id }),
                                                      nA ? null : (0, u.jsx)(x0, { project: r, button: np }),
                                                  ],
                                              },
                                              r.id,
                                          )
                                        : null,
                                }),
                                T || ti
                                    ? null
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)("div", { className: xZ.YJ, "aria-hidden": !0 }),
                                              (0, u.jsx)(C.A.Icon, {
                                                  icon: j.PanelOpenIcon,
                                                  tooltip: nS,
                                                  "aria-label": nS,
                                                  onClick: z,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
        }),
        n$ = o.useId(),
        nB = tI
            ? t8
                ? (0, u.jsx)(C.A.Icon, {
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: nr,
                      "aria-label": nr,
                      role: "switch",
                      "aria-checked": tz,
                      selected: tz,
                      disabled: (tX || t3) && !tz,
                      onClick: tz ? nn : ne,
                  })
                : (0, u.jsx)(C.A.Icon, {
                      ref: t5,
                      icon: y.ExperimentalDirectSelectIcon,
                      tooltip: ni,
                      "aria-label": ni,
                      role: "switch",
                      "aria-checked": t4,
                      selected: t4,
                      disabled: tX || t3,
                      onClick: t7,
                  })
            : null,
        nK = ev && !E && null != r && ((null == es && !!tn) || (null != e$ && "nothing_built" !== e$)),
        [nW, nH] = o.useState(() => ({ projectId: V, shown: nK }));
    nW.projectId !== V && nH({ projectId: V, shown: nK });
    let nV = nW.projectId === V ? nW.shown : nK,
        nX = nK
            ? (0, u.jsx)(xN, {
                  solid: B,
                  editToggle: nB,
                  project: r,
                  toolbar: tE,
                  activeMode: tf,
                  activeTarget: nE,
                  onAdd: nt,
                  widgetRefreshApplicationId: nk,
                  previewPaused: tN,
                  onTogglePreviewPaused: no,
                  onTogglePopout: nj ? (t$.isPoppedOut ? t$.popIn : t$.popOut) : void 0,
                  poppedOut: t$.isPoppedOut,
                  agentDrivingPreview: t3,
                  previewControlsBlocked: tX,
                  blockedPreviewControlLabel: tY,
                  previewPanelId: n$,
                  animateEntrance: !nV,
              })
            : null,
        nY = (0, u.jsxs)("div", {
            className: d()(xZ.nj, lb.TU),
            children: [
                nd.importInput,
                (0, u.jsx)("main", {
                    className: xZ.JX,
                    children:
                        null == r
                            ? (0, u.jsxs)("div", {
                                  className: xZ.j5,
                                  children: [
                                      nU,
                                      (0, u.jsxs)("div", {
                                          className: xZ.sD,
                                          children: [
                                              (0, u.jsx)(w.D, {
                                                  variant: "heading-lg/semibold",
                                                  children: eA.intl.string(ek.default.G1WwgK),
                                              }),
                                              (0, u.jsx)(k.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-muted",
                                                  children: eA.intl.string(ek.default.fINulo),
                                              }),
                                              (0, u.jsx)(A.$, {
                                                  variant: "secondary",
                                                  size: "sm",
                                                  text: eA.intl.string(ek.default["WFJ/vb"]),
                                                  onClick: () => (0, tu.EY)(s),
                                              }),
                                          ],
                                      }),
                                  ],
                              })
                            : ti
                              ? (0, u.jsxs)("div", {
                                    className: xZ.j5,
                                    children: [
                                        nU,
                                        (0, u.jsx)("div", {
                                            className: xZ.sD,
                                            children: (0, u.jsx)(w.D, {
                                                variant: "heading-lg/semibold",
                                                children: eA.intl.string(ek.default.Y2sGrh),
                                            }),
                                        }),
                                    ],
                                })
                              : null != tl
                                ? (0, u.jsx)(eJ.bI.Provider, {
                                      value: ng,
                                      children: (0, u.jsxs)("div", {
                                          className: xZ.j5,
                                          children: [
                                              nU,
                                              (0, u.jsxs)("div", {
                                                  className: xZ.$b,
                                                  children: [
                                                      (0, u.jsx)(w.D, {
                                                          variant: "heading-lg/semibold",
                                                          children: tl.title,
                                                      }),
                                                      (0, u.jsx)(k.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-muted",
                                                          children: tl.body,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  })
                                : (0, u.jsxs)(eJ.bI.Provider, {
                                      value: ng,
                                      children: [
                                          (0, u.jsx)(
                                              gq,
                                              {
                                                  projectId: r.id,
                                                  guildId: s,
                                                  designFeedbackToggleRef: t5,
                                                  applicationId: r.preview_application_id,
                                                  previewApplicationId: r.preview_application_id,
                                                  surface: t_,
                                                  frameLaunchParams: tw,
                                                  backgroundPreviewSurfaces: tM,
                                                  header: nU,
                                                  controlBar: nX,
                                                  solidToolbar: B,
                                                  fullBleedApp: E,
                                                  connectBuilder: !E,
                                                  pinnedSidebar:
                                                      tq && null != r.preview_application_id
                                                          ? (0, u.jsx)(xM.A, {
                                                                title: eA.intl.string(ek.default.aNGe6r),
                                                                icon: g.ChatIcon,
                                                                onClose: nO,
                                                                children: (0, u.jsx)(nl, {
                                                                    projectId: r.id,
                                                                    previewApplicationId: r.preview_application_id,
                                                                }),
                                                            })
                                                          : tO
                                                            ? (0, u.jsx)(xM.A, {
                                                                  title: eA.intl.string(ek.default.p2KoQE),
                                                                  icon: x.AppsIcon,
                                                                  viewSwitcher: nT,
                                                                  toolbarActions: (0, tH.x1)(tE.refreshFrame)
                                                                      ? (0, u.jsx)(C.A.Icon, {
                                                                            icon: p.RefreshIcon,
                                                                            tooltip: nC,
                                                                            "aria-label": nC,
                                                                            disabled: tE.isRefreshing,
                                                                            onClick: tE.handleRefresh,
                                                                        })
                                                                      : null,
                                                                  onClose: nO,
                                                                  children: (0, u.jsx)(nz, {
                                                                      applicationId: r.preview_application_id,
                                                                      previewApplicationId: r.preview_application_id,
                                                                      surface: t_,
                                                                      frameLaunchParams: tw,
                                                                      backgroundPreviewSurfaces: tM,
                                                                      previewReady: en,
                                                                      previewGate: nm,
                                                                      availability: td,
                                                                      activeMode: "frame",
                                                                      widgetApplicationId: tk,
                                                                      overlayWidgetSize: tA,
                                                                      projectId: r.id,
                                                                      paused: tN,
                                                                      onResume: nu,
                                                                      plainLoading: !0,
                                                                  }),
                                                              })
                                                            : null,
                                                  pinnedSidebarOpen: tF && _,
                                                  pinnedSidebarShowsFrame: tO,
                                                  previewPanelId: null == nX ? void 0 : n$,
                                                  previewPanelLabelledBy:
                                                      null == nX || null == nE ? void 0 : lt(n$, nE),
                                                  chatOpen: !E && T,
                                                  onOpenChat: K,
                                                  onCloseChat: tZ,
                                                  debugOpen: $ && q,
                                                  onCloseDebug: ns,
                                                  onRestoreVersion: H,
                                                  restoreState: W,
                                                  previewReady: en,
                                                  previewGate: nm,
                                                  availability: td,
                                                  activeMode: tf,
                                                  widgetApplicationId: tk,
                                                  overlayWidgetSize: tA,
                                                  previewPaused: tN,
                                                  onResumePreview: nu,
                                              },
                                              r.id,
                                          ),
                                          tq && !_ && null != tC.dmChannelId
                                              ? (0, u.jsx)(ec.A, {
                                                    channelId: tC.dmChannelId,
                                                    applicationId: r.preview_application_id,
                                                    surface: t_,
                                                    onOpenChat: () => M(!0),
                                                })
                                              : null,
                                      ],
                                  }),
                }),
            ],
        });
    return (0, u.jsx)(tK.gH.Provider, { value: ej, children: nY });
}
